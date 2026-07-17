import { Edit2 } from 'lucide-react'
import ProfileHeader from '../components/profile/ProfileHeader'
import ProfileStats from '../components/profile/ProfileStats'
import PersonalInfo from '../components/profile/PersonalInfo'
import SkillsCard from '../components/profile/SkillsCard'
import ActivityTimeline from '../components/profile/ActivityTimeline'
import PerformanceCard from '../components/profile/PerformanceCard'

function Profile() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Profile
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Profile</h1>
            <p className="mt-2 text-base text-slate-600">Manage your personal information and account details.</p>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 lg:w-auto inline-flex items-center justify-center gap-2"
          >
            <Edit2 className="h-4 w-4" />
            Edit Profile
          </button>
        </div>

        {/* Profile Header */}
        <div className="mt-8">
          <ProfileHeader />
        </div>

        {/* Profile Statistics */}
        <section className="mt-8">
          <ProfileStats />
        </section>

        {/* Main Content Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Left Column - Personal Info, Skills */}
          <div className="lg:col-span-2 space-y-6">
            <PersonalInfo />
            <SkillsCard />
          </div>

          {/* Right Column - Performance */}
          <div>
            <PerformanceCard />
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="mt-8">
          <ActivityTimeline />
        </div>
      </div>
    </main>
  )
}

export default Profile
