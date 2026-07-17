import { Globe, MessageSquare, Mail, Users, Zap, CheckCircle, Clock } from 'lucide-react'

function IntegrationSettings() {
  const integrations = [
    {
      id: 1,
      name: 'GitHub',
      description: 'Connect your GitHub account',
      icon: Globe,
      status: 'connected',
      lastSync: '2 hours ago',
    },
    {
      id: 2,
      name: 'Slack',
      description: 'Get notifications in Slack',
      icon: MessageSquare,
      status: 'connected',
      lastSync: '30 minutes ago',
    },
    {
      id: 3,
      name: 'Google Workspace',
      description: 'Sync your calendar and email',
      icon: Mail,
      status: 'disconnected',
      lastSync: null,
    },
    {
      id: 4,
      name: 'Microsoft Teams',
      description: 'Collaborate with Teams',
      icon: Users,
      status: 'connected',
      lastSync: '1 day ago',
    },
    {
      id: 5,
      name: 'Jira',
      description: 'Track project issues',
      icon: Zap,
      status: 'disconnected',
      lastSync: null,
    },
  ]

  return (
    <div className="space-y-4">
      {integrations.map((integration) => {
        const Icon = integration.icon
        const isConnected = integration.status === 'connected'

        return (
          <div
            key={integration.id}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-slate-100 p-3">
                <Icon className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">{integration.name}</h4>
                <p className="text-sm text-slate-600">{integration.description}</p>
                {isConnected && integration.lastSync && (
                  <div className="mt-2 flex items-center gap-1">
                    <Clock className="h-3 w-3 text-slate-500" />
                    <span className="text-xs text-slate-500">Synced {integration.lastSync}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {isConnected && (
                <div className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-xs font-medium text-green-700">Connected</span>
                </div>
              )}

              <button
                className={`rounded-xl px-5 py-2 text-sm font-medium transition-all duration-200 ${
                  isConnected
                    ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    : 'bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 text-white shadow-md hover:shadow-lg'
                }`}
              >
                {isConnected ? 'Manage' : 'Connect'}
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default IntegrationSettings
