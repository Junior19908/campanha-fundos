import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import Stripe from 'stripe';
import { donationSchema } from '../utils/validation';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';

const router = Router();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16'
});

// Criar doação
router.post('/', async (req, res) => {
  try {
    const data = donationSchema.parse(req.body);

    // Verificar se campanha existe
    const campaign = await prisma.campaign.findUnique({
      where: { id: data.campaignId }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campanha não encontrada' });
    }

    if (campaign.status !== 'ACTIVE') {
      return res.status(400).json({ error: 'Campanha não está ativa' });
    }

    // Criar doação
    let donation = await prisma.donation.create({
      data: {
        amount: data.amount,
        paymentMethod: data.paymentMethod,
        campaignId: data.campaignId,
        userId: (req as AuthRequest).userId || undefined,
        donorName: data.donorName,
        donorEmail: data.donorEmail,
        message: data.message,
        status: 'PENDING'
      }
    });

    // Processar pagamento baseado no método
    if (data.paymentMethod === 'CREDIT_CARD' || data.paymentMethod === 'DEBIT_CARD') {
      // Criar payment intent no Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(data.amount * 100), // Converter para centavos
        currency: 'brl',
        metadata: {
          donationId: donation.id,
          campaignId: data.campaignId
        }
      });

      donation = await prisma.donation.update({
        where: { id: donation.id },
        data: { paymentId: paymentIntent.id }
      });

      return res.json({
        donation,
        clientSecret: paymentIntent.client_secret
      });
    } else if (data.paymentMethod === 'PIX') {
      // Gerar código PIX (simulado - integrar com API real)
      const pixCode = generatePixCode(donation.id, data.amount);
      
      donation = await prisma.donation.update({
        where: { id: donation.id },
        data: { pixCode }
      });

      return res.json({
        donation,
        pixCode,
        qrCode: `data:image/png;base64,${generateQRCodeBase64(pixCode)}` // Simulado
      });
    }

    res.json({ donation });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Dados inválidos', details: error.errors });
    }
    res.status(500).json({ error: 'Erro ao processar doação' });
  }
});

// Webhook do Stripe
router.post('/webhook/stripe', express.raw({ type: 'application/json' }), async (req: express.Request, res: express.Response) => {
  const sig = req.headers['stripe-signature'] as string;

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );

    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const donationId = paymentIntent.metadata.donationId;

      await prisma.$transaction(async (tx) => {
        const donation = await tx.donation.update({
          where: { id: donationId },
          data: { status: 'COMPLETED' }
        });

        await tx.campaign.update({
          where: { id: donation.campaignId },
          data: {
            current: {
              increment: donation.amount
            }
          }
        });
      });
    }

    res.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error.message);
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
});

// Confirmar pagamento PIX (simulado)
router.post('/pix/confirm/:donationId', async (req, res) => {
  try {
    const donation = await prisma.donation.findUnique({
      where: { id: req.params.donationId }
    });

    if (!donation) {
      return res.status(404).json({ error: 'Doação não encontrada' });
    }

    if (donation.status !== 'PENDING') {
      return res.status(400).json({ error: 'Doação já processada' });
    }

    await prisma.$transaction(async (tx) => {
      await tx.donation.update({
        where: { id: donation.id },
        data: { status: 'COMPLETED' }
      });

      await tx.campaign.update({
        where: { id: donation.campaignId },
        data: {
          current: {
            increment: donation.amount
          }
        }
      });
    });

    res.json({ message: 'Pagamento confirmado' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao confirmar pagamento' });
  }
});

// Listar doações de uma campanha (público)
router.get('/campaign/:campaignId', async (req, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        campaignId: req.params.campaignId,
        status: 'COMPLETED'
      },
      select: {
        id: true,
        amount: true,
        donorName: true,
        message: true,
        createdAt: true
      },
      orderBy: {
        createdAt: 'desc'
      },
      take: 50
    });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar doações' });
  }
});

// Listar minhas doações (autenticado)
router.get('/my', authenticate, async (req: AuthRequest, res) => {
  try {
    const donations = await prisma.donation.findMany({
      where: {
        userId: req.userId
      },
      include: {
        campaign: {
          select: {
            id: true,
            title: true,
            imageUrl: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json(donations);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar doações' });
  }
});

// Funções auxiliares
function generatePixCode(donationId: string, amount: number): string {
  // Simulação - integrar com API PIX real
  return `00020126580014BR.GOV.BCB.PIX0136${donationId}520400005303986540${amount.toFixed(2)}5802BR5925FUNDOS PLATAFORMA6009SAO PAULO62070503***6304`;
}

function generateQRCodeBase64(pixCode: string): string {
  // Simulação - usar biblioteca real de QR Code
  return 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
}

export default router;

