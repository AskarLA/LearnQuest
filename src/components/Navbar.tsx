import { Link, NavLink, useLocation } from 'react-router-dom'
import { Map, Trophy, User, ListChecks, Home } from 'lucide-react'
import { motion } from 'framer-motion'

export function Navbar() {
	const location = useLocation()
	return (
		<header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/5 border-b border-white/10">
			<div className="container mx-auto px-4 h-14 flex items-center justify-between">
				<Link to="/" className="inline-flex items-center gap-2">
					<motion.div
						className="h-8 w-8 rounded-lg bg-primary-600 shadow-glow"
						animate={{ rotate: location.pathname === '/' ? 360 : 0 }}
						transition={{ type: 'spring', stiffness: 120, damping: 18 }}
					/>
					<span className="font-extrabold tracking-wide">LearnQuest</span>
				</Link>
				<nav className="hidden md:flex items-center gap-1 text-sm">
					<Tab to="/" icon={<Home size={18} />} label="Dashboard" />
					<Tab to="/quests" icon={<ListChecks size={18} />} label="Quests" />
					<Tab to="/map" icon={<Map size={18} />} label="Map" />
					<Tab to="/leaderboard" icon={<Trophy size={18} />} label="Leaderboard" />
					<Tab to="/profile" icon={<User size={18} />} label="Profile" />
				</nav>
			</div>
		</header>
	)
}

function Tab({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
	return (
		<NavLink
			to={to}
			className={({ isActive }) => `inline-flex items-center gap-2 px-3 py-2 rounded-lg transition ${isActive ? 'bg-white/10 text-white' : 'text-white/70 hover:text-white hover:bg-white/5'}`}
		>
			{icon}
			<span>{label}</span>
		</NavLink>
	)
}
