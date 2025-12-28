import api from './api'

export interface Donation {
  id: string
  amount: number
  paymentMethod: 'PIX' | 'CREDIT_CARD' | 'DEBIT_CARD'
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
  campaignId: string
  userId?: string
  donorName?: string
  donorEmail?: string
  message?: string
  paymentId?: string
  pixCode?: string
  createdAt: string
  campaign?: {
    id: string
    title: string
    imageUrl?: string
  }
}

export interface CreateDonationResponse {
  donation: Donation
  clientSecret?: string
  pixCode?: string
  qrCode?: string
}

export const donationService = {
  async create(donation: {
    amount: number
    paymentMethod: 'PIX' | 'CREDIT_CARD' | 'DEBIT_CARD'
    campaignId: string
    donorName?: string
    donorEmail?: string
    message?: string
  }): Promise<CreateDonationResponse> {
    const { data } = await api.post<CreateDonationResponse>('/donations', donation)
    return data
  },

  async listByCampaign(campaignId: string): Promise<Donation[]> {
    const { data } = await api.get<Donation[]>(`/donations/campaign/${campaignId}`)
    return data
  },

  async listMy(): Promise<Donation[]> {
    const { data } = await api.get<Donation[]>('/donations/my')
    return data
  },

  async confirmPix(donationId: string): Promise<void> {
    await api.post(`/donations/pix/confirm/${donationId}`)
  },
}

