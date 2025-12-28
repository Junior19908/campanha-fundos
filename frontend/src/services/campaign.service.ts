import api from './api'

export interface CampaignUpdate {
  id: string
  title: string
  content: string
  campaignId: string
  createdAt: string
  updatedAt: string
}

export interface Campaign {
  id: string
  title: string
  description: string
  goal: number
  current: number
  imageUrl?: string
  status: 'ACTIVE' | 'PAUSED' | 'COMPLETED' | 'CANCELLED'
  userId: string
  createdAt: string
  updatedAt: string
  user?: {
    id: string
    name: string
    email: string
  }
  updates?: CampaignUpdate[]
  _count?: {
    donations: number
  }
}

export interface CampaignListResponse {
  campaigns: Campaign[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export const campaignService = {
  async list(params?: { status?: string; page?: number; limit?: number }): Promise<CampaignListResponse> {
    const { data } = await api.get<CampaignListResponse>('/campaigns', { params })
    return data
  },

  async getById(id: string): Promise<Campaign> {
    const { data } = await api.get<Campaign>(`/campaigns/${id}`)
    return data
  },

  async create(campaign: {
    title: string
    description: string
    goal: number
    imageUrl?: string
  }): Promise<Campaign> {
    const { data } = await api.post<Campaign>('/campaigns', campaign)
    return data
  },

  async update(id: string, campaign: Partial<Campaign>): Promise<Campaign> {
    const { data } = await api.put<Campaign>(`/campaigns/${id}`, campaign)
    return data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/campaigns/${id}`)
  },
}

