import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Analytics from '../pages/Analytics'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'
import Notifications from '../pages/Notifications'
import Orders from '../pages/Orders'
import Profile from '../pages/Profile'
import Projects from '../pages/Projects'
import Settings from '../pages/Settings'
import Users from '../pages/Users'

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<Orders />} />
          <Route path="projects" element={<Projects />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
