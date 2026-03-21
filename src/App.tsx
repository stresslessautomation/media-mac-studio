import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Stories from './pages/Stories'
import About from './pages/About'
import Membership from './pages/Membership'
import Shop from './pages/Shop'
import Listen from './pages/Listen'
import Dashboard from './pages/dashboard/Dashboard'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import DashboardAnalytics from './pages/dashboard/DashboardAnalytics'
import DashboardContent from './pages/dashboard/DashboardContent'
import DashboardCommunity from './pages/dashboard/DashboardCommunity'
import DashboardProducts from './pages/dashboard/DashboardProducts'
import DashboardSettings from './pages/dashboard/DashboardSettings'

function App() {
  return (
    <Routes>
      {/* Public Site */}
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/about" element={<About />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/listen" element={<Listen />} />
      </Route>

      {/* Creator Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="analytics" element={<DashboardAnalytics />} />
        <Route path="content" element={<DashboardContent />} />
        <Route path="community" element={<DashboardCommunity />} />
        <Route path="products" element={<DashboardProducts />} />
        <Route path="settings" element={<DashboardSettings />} />
      </Route>
    </Routes>
  )
}

export default App
