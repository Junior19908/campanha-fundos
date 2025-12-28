import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { campaignService } from '../services/campaign.service'
import { formatCurrency } from '../utils/format'

export default function MyCampaigns() {
  const { data: userData } = useQuery('user-profile', async () => {
    const response = await fetch('/api/users/me', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    return response.json()
  })

  const calculateProgress = (campaign: any) => {
    return Math.min((campaign.current / campaign.goal) * 100, 100)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Minhas Campanhas</h1>
        <Link to="/create-campaign" className="btn btn-primary">
          Criar Nova Campanha
        </Link>
      </div>

      {userData?.campaigns && userData.campaigns.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userData.campaigns.map((campaign: any) => (
            <div key={campaign.id} className="card">
              <h3 className="text-xl font-semibold mb-2">{campaign.title}</h3>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Arrecadado</span>
                  <span className="font-semibold">
                    {formatCurrency(campaign.current)} de {formatCurrency(campaign.goal)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full"
                    style={{ width: `${calculateProgress(campaign)}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <span className={`px-2 py-1 rounded text-xs ${
                  campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                  campaign.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {campaign.status}
                </span>
                <span className="text-primary-600 font-semibold">
                  {Math.round(calculateProgress(campaign))}%
                </span>
              </div>

              <Link
                to={`/campaign/${campaign.id}`}
                className="btn btn-outline w-full text-center block"
              >
                Ver Detalhes
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <p className="text-gray-600 mb-4">Você ainda não criou nenhuma campanha.</p>
          <Link to="/create-campaign" className="btn btn-primary">
            Criar Primeira Campanha
          </Link>
        </div>
      )}
    </div>
  )
}

