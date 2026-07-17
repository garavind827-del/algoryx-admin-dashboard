'use client'

import { useState } from 'react'
import { Save, RotateCcw } from 'lucide-react'
import SettingsSidebar from '../components/settings/SettingsSidebar'
import GeneralSettings from '../components/settings/GeneralSettings'
import AccountSettings from '../components/settings/AccountSettings'
import SecuritySettings from '../components/settings/SecuritySettings'
import NotificationSettings from '../components/settings/NotificationSettings'
import AppearanceSettings from '../components/settings/AppearanceSettings'
import IntegrationSettings from '../components/settings/IntegrationSettings'
import PrivacySettings from '../components/settings/PrivacySettings'
import SupportCard from '../components/settings/SupportCard'

function Settings() {
  const [activeSection, setActiveSection] = useState('general')

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return <GeneralSettings />
      case 'account':
        return <AccountSettings />
      case 'security':
        return <SecuritySettings />
      case 'notifications':
        return <NotificationSettings />
      case 'appearance':
        return <AppearanceSettings />
      case 'integrations':
        return <IntegrationSettings />
      case 'privacy':
        return <PrivacySettings />
      case 'support':
        return <SupportCard />
      default:
        return <GeneralSettings />
    }
  }

  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div>
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
            Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Settings
          </nav>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">Settings</h1>
          <p className="mt-2 text-base text-slate-600">Manage application preferences and account settings.</p>
        </div>

        {/* Settings Layout */}
        <div className="mt-8 grid gap-6 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <SettingsSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          </div>

          {/* Content Area */}
          <div className="lg:col-span-3">
            {renderContent()}

            {/* Action Buttons - Only show for editable sections */}
            {activeSection !== 'integrations' && activeSection !== 'support' && (
              <div className="mt-8 flex gap-3 justify-end">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-6 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition hover:shadow-lg"
                >
                  <Save className="h-4 w-4" />
                  Save Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Settings
