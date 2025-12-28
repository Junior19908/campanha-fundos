import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation } from 'react-query'
import { campaignService } from '../services/campaign.service'
import { formatCurrency } from '../utils/format'
import toast from 'react-hot-toast'

export default function CreateCampaign() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [goal, setGoal] = useState<number | ''>('')
  const [imageUrl, setImageUrl] = useState('')

  const createMutation = useMutation(
    (data: any) => campaignService.create(data),
    {
      onSuccess: (campaign) => {
        toast.success('Campanha criada com sucesso!')
        navigate(`/campaign/${campaign.id}`)
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.error || 'Erro ao criar campanha')
      },
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!title || !description || !goal) {
      toast.error('Por favor, preencha todos os campos obrigatórios')
      return
    }

    createMutation.mutate({
      title,
      description,
      goal: Number(goal),
      imageUrl: imageUrl || undefined,
    })
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Criar Nova Campanha</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título da Campanha *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
              placeholder="Ex: Ajude crianças carentes"
              maxLength={100}
            />
            <p className="text-xs text-gray-500 mt-1">{title.length}/100</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descrição *
            </label>
            <textarea
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input"
              rows={8}
              placeholder="Descreva sua campanha em detalhes..."
              minLength={20}
            />
            <p className="text-xs text-gray-500 mt-1">
              {description.length} caracteres (mínimo 20)
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Meta de Arrecadação (R$) *
            </label>
            <input
              type="number"
              required
              min="1"
              step="0.01"
              value={goal}
              onChange={(e) => setGoal(e.target.value ? parseFloat(e.target.value) : '')}
              className="input"
              placeholder="1000.00"
            />
            {goal && (
              <p className="text-sm text-gray-600 mt-1">
                Meta: {formatCurrency(Number(goal))}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL da Imagem (opcional)
            </label>
            <input
              type="url"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="input"
              placeholder="https://exemplo.com/imagem.jpg"
            />
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Preview"
                className="mt-2 w-full h-48 object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            )}
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={createMutation.isLoading}
              className="btn btn-primary flex-1"
            >
              {createMutation.isLoading ? 'Criando...' : 'Criar Campanha'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn btn-secondary"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

