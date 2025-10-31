import { Outlet, Route, Routes } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Dashboard } from './pages/Dashboard'
import { Quests } from './pages/Quests'
import { WorldMap } from './pages/WorldMap'
import { Leaderboard } from './pages/Leaderboard'
import { Profile } from './pages/Profile'
import { SignIn } from './pages/SignIn'
import { SignUp } from './pages/SignUp'

function Layout() {
  return (
    <div className="min-h-dvh flex flex-col">
      <Navbar />
      <motion.main
        className="flex-1 container mx-auto px-4 py-6"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Outlet />
      </motion.main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route element={<Layout />}> 
        <Route index element={<Dashboard />} />
        <Route path="quests" element={<Quests />} />
        <Route path="map" element={<WorldMap />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  )
}
