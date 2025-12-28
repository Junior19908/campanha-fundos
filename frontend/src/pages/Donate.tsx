import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation } from 'react-query'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { campaignService } from '../services/campaign.service'
import { donationService } from '../services/donation.service'
import { formatCurrency } from '../utils/format'
import toast from 'react-hot-toast'

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '')

const PRESET_AMOUNTS = [25, 50, 100, 250, 500]

function DonateForm() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const stripe = useStripe()
  const elements = useElements()

  const [amount, setAmount] = useState<number | ''>('')
  const [paymentMethod, setPaymentMethod] = useState<'PIX' | 'CREDIT_CARD'>('PIX')
  const [donorName, setDonorName] = useState('')
  const [donorEmail, setDonorEmail] = useState('')
  const [message, setMessage] = useState('')
  const [pixCode, setPixCode] = useState<string | null>(null)

  const { data: campaign } = useQuery(
    ['campaign', id],
    () => campaignService.getById(id!),
    { enabled: !!id }
  )

  const createDonationMutation = useMutation(
    (data: any) => donationService.create(data),
    {
      onSuccess: async (data) => {
        if (paymentMethod === 'PIX') {
          setPixCode(data.pixCode || null)
          toast.success('Código PIX gerado!')
        } else if (paymentMethod === 'CREDIT_CARD' && data.clientSecret && stripe) {
          const cardElement = elements?.getElement(CardElement)
          if (!cardElement) return

          const { error, paymentIntent } = await stripe.confirmCardPayment(data.clientSecret, {
            payment_method: {
              card: cardElement,
            },
          })

          if (error) {
            toast.error(error.message || 'Erro ao processar pagamento')
          } else if (paymentIntent?.status === 'succeeded') {
            toast.success('Doação realizada com sucesso!')
            navigate(`/campaign/${id}`)
          }
        }
      },
      onError: () => {
        toast.error('Erro ao processar doação')
      },
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!amount || amount <= 0) {
      toast.error('Por favor, informe um valor válido')
      return
    }

    if (paymentMethod === 'CREDIT_CARD' && (!donorName || !donorEmail)) {
      toast.error('Por favor, preencha nome e email para pagamento com cartão')
      return
    }

    createDonationMutation.mutate({
      amount: Number(amount),
      paymentMethod,
      campaignId: id,
      donorName: donorName || undefined,
      donorEmail: donorEmail || undefined,
      message: message || undefined,
    })
  }

  if (pixCode) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card text-center">
          <h2 className="text-2xl font-bold mb-4">Código PIX Gerado</h2>
          <p className="text-gray-600 mb-6">
            Escaneie o QR Code ou copie o código para fazer o pagamento
          </p>
          
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <code className="text-sm break-all">{pixCode}</code>
          </div>

          <button
            onClick={() => navigator.clipboard.writeText(pixCode)}
            className="btn btn-primary mb-4"
          >
            Copiar Código
          </button>

          <p className="text-sm text-gray-500">
            Após o pagamento, sua doação será confirmada automaticamente.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card">
        <h2 className="text-2xl font-bold mb-6">Fazer Doação</h2>
        
        {campaign && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="font-semibold mb-2">{campaign.title}</p>
            <p className="text-sm text-gray-600">
              Meta: {formatCurrency(campaign.goal)} | 
              Arrecadado: {formatCurrency(campaign.current)}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Valor da Doação
            </label>
            <div className="grid grid-cols-5 gap-2 mb-2">
              {PRESET_AMOUNTS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmount(preset)}
                  className={`btn ${amount === preset ? 'btn-primary' : 'btn-secondary'}`}
                >
                  R$ {preset}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              step="0.01"
              placeholder="Ou digite um valor personalizado"
              value={amount}
              onChange={(e) => setAmount(e.target.value ? parseFloat(e.target.value) : '')}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Método de Pagamento
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setPaymentMethod('PIX')}
                className={`btn ${paymentMethod === 'PIX' ? 'btn-primary' : 'btn-outline'}`}
              >
                PIX
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('CREDIT_CARD')}
                className={`btn ${paymentMethod === 'CREDIT_CARD' ? 'btn-primary' : 'btn-outline'}`}
              >
                Cartão de Crédito
              </button>
            </div>
          </div>

          {paymentMethod === 'CREDIT_CARD' && (
            <div className="p-4 border border-gray-300 rounded-lg">
              <CardElement
                options={{
                  style: {
                    base: {
                      fontSize: '16px',
                      color: '#424770',
                      '::placeholder': {
                        color: '#aab7c4',
                      },
                    },
                  },
                }}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Seu Nome (opcional)
            </label>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              className="input"
              placeholder="Como você gostaria de aparecer?"
            />
          </div>

          {paymentMethod === 'CREDIT_CARD' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                required
                value={donorEmail}
                onChange={(e) => setDonorEmail(e.target.value)}
                className="input"
                placeholder="seu@email.com"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mensagem (opcional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="input"
              rows={3}
              placeholder="Deixe uma mensagem de apoio..."
              maxLength={500}
            />
            <p className="text-xs text-gray-500 mt-1">{message.length}/500</p>
          </div>

          <button
            type="submit"
            disabled={createDonationMutation.isLoading || !amount}
            className="btn btn-primary w-full"
          >
            {createDonationMutation.isLoading ? 'Processando...' : `Doar ${amount ? formatCurrency(Number(amount)) : ''}`}
          </button>
        </form>
      </div>
    </div>
  )
}

export default function Donate() {
  return (
    <Elements stripe={stripePromise}>
      <DonateForm />
    </Elements>
  )
}

