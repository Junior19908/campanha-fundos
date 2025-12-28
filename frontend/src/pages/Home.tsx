import { useQuery } from 'react-query'
import { Link } from 'react-router-dom'
import { campaignService, Campaign } from '../services/campaign.service'
import { formatCurrency } from '../utils/format'
import { authService } from '../services/auth.service'

export default function Home() {
  const { data, isLoading } = useQuery('campaigns', () => campaignService.list({ status: 'ACTIVE' }))
  const isAuthenticated = authService.isAuthenticated()

  const calculateProgress = (campaign: Campaign) => {
    return Math.min((campaign.current / campaign.goal) * 100, 100)
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-accent-600 text-white pb-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
        <div className="relative container-custom section z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl mb-6 animate-scale-in">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 animate-slide-up">
              Faça a <span className="text-yellow-300">Diferença</span> com Sua Doação
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-2xl mx-auto animate-slide-up">
              Conecte-se com causas que importam e contribua para um mundo melhor. 
              Cada doação faz a diferença.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              <Link to="/campaigns" className="btn bg-white text-primary-700 hover:bg-gray-100 px-8 py-4 text-lg">
                Ver Campanhas
              </Link>
              {!isAuthenticated && (
                <Link to="/register" className="btn bg-white/10 backdrop-blur-lg text-white border-2 border-white/30 hover:bg-white/20 px-8 py-4 text-lg">
                  Criar Conta
                </Link>
              )}
            </div>
          </div>
        </div>
        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Campaigns Section */}
      <section className="section">
        <div className="container-custom">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-display font-bold text-gray-900 mb-4">
              Campanhas em Destaque
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubra causas incríveis e contribua para fazer a diferença
            </p>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="relative">
                <div className="spinner w-12 h-12"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-primary-300 border-t-primary-600 rounded-full animate-spin"></div>
                </div>
              </div>
            </div>
          ) : (
            <>
              {data && data.campaigns.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {data.campaigns.map((campaign, index) => (
                    <Link
                      key={campaign.id}
                      to={`/campaign/${campaign.id}`}
                      className="card card-hover group animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      {campaign.imageUrl ? (
                        <div className="relative overflow-hidden rounded-xl mb-4 -m-6 -mt-6">
                          <img
                            src={campaign.imageUrl}
                            alt={campaign.title}
                            className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                          <div className="absolute bottom-4 left-4 right-4">
                            <span className={`badge ${
                              campaign.status === 'ACTIVE' ? 'badge-success' : 
                              campaign.status === 'COMPLETED' ? 'badge-primary' : 
                              'badge-warning'
                            }`}>
                              {campaign.status === 'ACTIVE' ? 'Ativa' : 
                               campaign.status === 'COMPLETED' ? 'Concluída' : 
                               'Pausada'}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="relative overflow-hidden rounded-xl mb-4 -m-6 -mt-6 h-56 bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center">
                          <svg className="w-20 h-20 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                      )}
                      
                      <h3 className="text-xl font-display font-bold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">
                        {campaign.title}
                      </h3>
                      <p className="text-gray-600 mb-6 line-clamp-3 min-h-[4.5rem]">
                        {campaign.description}
                      </p>
                      
                      <div className="mb-6">
                        <div className="flex justify-between text-sm mb-3">
                          <span className="text-gray-600 font-medium">Arrecadado</span>
                          <span className="font-bold text-gray-900">
                            {formatCurrency(campaign.current)} / {formatCurrency(campaign.goal)}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{ width: `${calculateProgress(campaign)}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-xs text-gray-500 flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {campaign._count?.donations || 0} doações
                          </span>
                          <span className="text-sm font-bold text-primary-600">
                            {Math.round(calculateProgress(campaign))}%
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100">
                        <span className="text-primary-600 font-semibold group-hover:translate-x-2 inline-flex items-center transition-transform duration-200">
                          Ver detalhes
                          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                    Nenhuma campanha ativa
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Seja o primeiro a criar uma campanha e fazer a diferença!
                  </p>
                  {isAuthenticated && (
                    <Link to="/create-campaign" className="btn btn-primary">
                      Criar Primeira Campanha
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  )
}

