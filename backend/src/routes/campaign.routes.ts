import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { campaignSchema, updateCampaignSchema } from '../utils/validation';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Listar todas as campanhas (público)
router.get('/', async (req, res) => {
  try {
    const { status, page = '1', limit = '10' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const [campaigns, total] = await Promise.all([
      prisma.campaign.findMany({
        where,
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true
            }
          },
          _count: {
            select: {
              donations: true
            }
          }
        },
        orderBy: {
          createdAt: 'desc'
        },
        skip,
        take: parseInt(limit as string)
      }),
      prisma.campaign.count({ where })
    ]);

    res.json({
      campaigns,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar campanhas' });
  }
});

// Buscar campanha por ID (público)
router.get('/:id', async (req, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        donations: {
          where: {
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
          take: 10
        },
        updates: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 5
        },
        _count: {
          select: {
            donations: true
          }
        }
      }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campanha não encontrada' });
    }

    res.json(campaign);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar campanha' });
  }
});

// Criar campanha (autenticado)
router.post('/', authenticate, async (req: AuthRequest, res) => {
  try {
    const data = campaignSchema.parse(req.body);

    const campaign = await prisma.campaign.create({
      data: {
        ...data,
        userId: req.userId!
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        }
      }
    });

    res.status(201).json(campaign);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Dados inválidos', details: error.errors });
    }
    res.status(500).json({ error: 'Erro ao criar campanha' });
  }
});

// Atualizar campanha (apenas dono)
router.put('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campanha não encontrada' });
    }

    if (campaign.userId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Você não tem permissão para editar esta campanha' });
    }

    const data = updateCampaignSchema.parse(req.body);

    const updated = await prisma.campaign.update({
      where: { id: req.params.id },
      data
    });

    res.json(updated);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ error: 'Dados inválidos', details: error.errors });
    }
    res.status(500).json({ error: 'Erro ao atualizar campanha' });
  }
});

// Deletar campanha (apenas dono ou admin)
router.delete('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const campaign = await prisma.campaign.findUnique({
      where: { id: req.params.id }
    });

    if (!campaign) {
      return res.status(404).json({ error: 'Campanha não encontrada' });
    }

    if (campaign.userId !== req.userId && req.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Você não tem permissão para deletar esta campanha' });
    }

    await prisma.campaign.delete({
      where: { id: req.params.id }
    });

    res.json({ message: 'Campanha deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar campanha' });
  }
});

export default router;

