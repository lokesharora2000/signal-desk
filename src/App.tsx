import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Watchlist from './pages/Watchlist'
import Positions from './pages/Positions'
import Journal from './pages/Journal'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="watchlist" element={<Watchlist />} />
        <Route path="positions" element={<Positions />} />
        <Route path="journal" element={<Journal />} />
      </Route>
    </Routes>
  )
}
