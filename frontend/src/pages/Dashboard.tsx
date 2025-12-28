import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { authService } from '../services/auth.service'
import { campaignService } from '../services/campaign.service'
import { donationService } from '../services/donation.service'
import { formatCurrency } from '../utils/format'

export default function Dashboard() {
  const user = authService.getCurrentUser()

  const { data: userData } = useQuery('user-profile', async () => {
    const response = await fetch('/api/users/me', {
      headers: {
        Authorization: `Bearer ${authService.getToken()}`,
      },
    })
    return response.json()
  })

  const { data: myDonations } = useQuery('my-donations', () => donationService.listMy())

  const totalDonated = myDonations?.reduce((sum, donation) => {
    return sum + (donation.status === 'COMPLETED' ? donation.amount : 0)
  }, 0) || 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Minhas Campanhas</h3>
          <p className="text-3xl font-bold text-primary-600">
            {userData?.campaigns?.length || 0}
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Doado</h3>
          <p className="text-3xl font-bold text-primary-600">
            {formatCurrency(totalDonated)}
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-600 mb-2">Doações Realizadas</h3>
          <p className="text-3xl font-bold text-primary-600">
            {myDonations?.length || 0}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Minhas Campanhas</h2>
          {userData?.campaigns && userData.campaigns.length > 0 ? (
            <div className="space-y-4">
              {userData.campaigns.map((campaign: any) => (
                <Link
                  key={campaign.id}
                  to={`/campaign/${campaign.id}`}
                  className="block p-4 border rounded-lg hover:bg-gray-50"
                >
                  <h3 className="font-semibold mb-2">{campaign.title}</h3>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {formatCurrency(campaign.current)} / {formatCurrency(campaign.goal)}
                    </span>
                    <span className={`px-2 py-1 rounded ${
                      campaign.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      campaign.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Você ainda não criou nenhuma campanha.</p>
          )}
          <Link to="/create-campaign" className="btn btn-primary mt-4 inline-block">
            Criar Nova Campanha
          </Link>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Minhas Doações</h2>
          {myDonations && myDonations.length > 0 ? (
            <div className="space-y-4">
              {myDonations.map((donation) => (
                <div key={donation.id} className="p-4 border rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <Link
                        to={`/campaign/${donation.campaignId}`}
                        className="font-semibold hover:text-primary-600"
                      >
                        {donation.campaign?.title || 'Campanha'}
                      </Link>
                      <p className="text-sm text-gray-600">
                        {new Date(donation.createdAt).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-primary-600">
                        {formatCurrency(donation.amount)}
                      </p>
                      <span className={`text-xs px-2 py-1 rounded ${
                        donation.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                        donation.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {donation.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Você ainda não fez nenhuma doação.</p>
          )}
        </div>
      </div>
    </div>
  )
}

