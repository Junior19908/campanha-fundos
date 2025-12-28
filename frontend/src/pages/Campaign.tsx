import { useParams, Link } from 'react-router-dom'
import { useQuery } from 'react-query'
import { campaignService } from '../services/campaign.service'
import { donationService } from '../services/donation.service'
import { formatCurrency } from '../utils/format'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export default function Campaign() {
  const { id } = useParams<{ id: string }>()

  const { data: campaign, isLoading } = useQuery(
    ['campaign', id],
    () => campaignService.getById(id!),
    { enabled: !!id }
  )

  const { data: donations } = useQuery(
    ['donations', id],
    () => donationService.listByCampaign(id!),
    { enabled: !!id }
  )

  const calculateProgress = () => {
    if (!campaign) return 0
    return Math.min((campaign.current / campaign.goal) * 100, 100)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="relative">
          <div className="spinner w-16 h-16"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 border-3 border-primary-300 border-t-primary-600 rounded-full animate-spin"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-2">Campanha não encontrada</h2>
          <p className="text-gray-600 mb-6">A campanha que você está procurando não existe ou foi removida.</p>
          <Link to="/" className="btn btn-primary">
            Voltar para Campanhas
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      {/* Hero Image Section */}
      {campaign.imageUrl && (
        <div className="relative h-96 md:h-[500px] overflow-hidden">
          <img
            src={campaign.imageUrl}
            alt={campaign.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="max-w-7xl mx-auto">
              <span className={`badge badge-success mb-4`}>
                {campaign.status === 'ACTIVE' ? 'Campanha Ativa' : 
                 campaign.status === 'COMPLETED' ? 'Campanha Concluída' : 
                 'Campanha Pausada'}
              </span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
                {campaign.title}
              </h1>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {!campaign.imageUrl && (
              <div className="mb-8">
                <span className={`badge badge-success mb-4`}>
                  {campaign.status === 'ACTIVE' ? 'Campanha Ativa' : 
                   campaign.status === 'COMPLETED' ? 'Campanha Concluída' : 
                   'Campanha Pausada'}
                </span>
                <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
                  {campaign.title}
                </h1>
              </div>
            )}
            
            <div className="card card-gradient">
              <h2 className="text-2xl font-display font-bold mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Sobre a Campanha
              </h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-line leading-relaxed text-lg">
                  {campaign.description}
                </p>
              </div>
            </div>

            {campaign.updates && campaign.updates.length > 0 && (
              <div className="card">
                <h2 className="text-2xl font-display font-bold mb-6 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Atualizações
                </h2>
                <div className="space-y-6">
                  {campaign.updates.map((update: any, index: number) => (
                    <div 
                      key={update.id} 
                      className="relative pl-8 pb-6 border-l-2 border-primary-200 last:border-0 last:pb-0 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="absolute left-0 top-0 w-4 h-4 bg-primary-600 rounded-full -ml-[9px] border-4 border-white"></div>
                      <div className="bg-gray-50 rounded-xl p-5">
                        <h3 className="font-display font-bold text-lg mb-2 text-gray-900">{update.title}</h3>
                        <p className="text-gray-600 mb-3 leading-relaxed">{update.content}</p>
                        <span className="text-sm text-gray-500 flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          {format(new Date(update.createdAt), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {donations && donations.length > 0 && (
              <div className="card">
                <h2 className="text-2xl font-display font-bold mb-6 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Últimas Doações
                </h2>
                <div className="space-y-4">
                  {donations.map((donation, index) => (
                    <div 
                      key={donation.id} 
                      className="flex justify-between items-start p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-soft transition-all duration-200 animate-fade-in"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-lg">
                            {(donation.donorName || 'A')[0].toUpperCase()}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-display font-semibold text-gray-900 mb-1">
                            {donation.donorName || 'Anônimo'}
                          </p>
                          {donation.message && (
                            <p className="text-sm text-gray-600 italic">"{donation.message}"</p>
                          )}
                          <p className="text-xs text-gray-500 mt-2 flex items-center">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {format(new Date(donation.createdAt), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                          </p>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <p className="text-xl font-display font-bold text-primary-600">
                          {formatCurrency(donation.amount)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24 space-y-6">
              {/* Progress Section */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-semibold text-gray-600">Arrecadado</span>
                  <span className="text-lg font-display font-bold text-gray-900">
                    {formatCurrency(campaign.current)}
                  </span>
                </div>
                <div className="progress-bar mb-4">
                  <div
                    className="progress-fill"
                    style={{ width: `${calculateProgress()}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500">Meta</span>
                  <span className="text-sm font-semibold text-gray-700">
                    {formatCurrency(campaign.goal)}
                  </span>
                </div>
                <div className="text-center pt-4 border-t border-gray-100">
                  <p className="text-4xl font-display font-bold gradient-text mb-1">
                    {Math.round(calculateProgress())}%
                  </p>
                  <p className="text-xs text-gray-500">concluído</p>
                </div>
              </div>

              {/* CTA Button */}
              <Link
                to={`/campaign/${campaign.id}/donate`}
                className="btn btn-primary w-full text-center block text-lg py-4"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Fazer Doação
                </span>
              </Link>

              {/* Campaign Info */}
              <div className="pt-6 border-t border-gray-100">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">
                      {campaign.user?.name[0].toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Criado por</p>
                    <p className="font-semibold text-gray-900">{campaign.user?.name}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {format(new Date(campaign.createdAt), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                </p>
              </div>

              {/* Share Section */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm font-semibold text-gray-700 mb-3">Compartilhar</p>
                <div className="grid grid-cols-3 gap-2">
                  <button className="btn btn-secondary text-sm py-2 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </button>
                  <button className="btn btn-secondary text-sm py-2 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </button>
                  <button className="btn btn-secondary text-sm py-2 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
