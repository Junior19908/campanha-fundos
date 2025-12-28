import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  name: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres')
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória')
});

export const campaignSchema = z.object({
  title: z.string().min(5, 'Título deve ter pelo menos 5 caracteres'),
  description: z.string().min(20, 'Descrição deve ter pelo menos 20 caracteres'),
  goal: z.number().positive('Meta deve ser um valor positivo'),
  imageUrl: z.string().url('URL da imagem inválida').optional().or(z.literal(''))
});

export const donationSchema = z.object({
  amount: z.number().positive('Valor deve ser positivo'),
  paymentMethod: z.enum(['PIX', 'CREDIT_CARD', 'DEBIT_CARD']),
  campaignId: z.string().min(1, 'ID da campanha é obrigatório'),
  donorName: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres').optional(),
  donorEmail: z.string().email('Email inválido').optional(),
  message: z.string().max(500, 'Mensagem muito longa').optional()
});

export const updateCampaignSchema = campaignSchema.partial();

