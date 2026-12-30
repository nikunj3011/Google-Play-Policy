import { Navigate, Route, Routes } from 'react-router-dom'
import { apps } from './apps'
import Home from './pages/Home'
import PaperLedgerPolicy from './pages/PaperLedgerPolicy'
import SpaceInfinityPolicy from './pages/SpaceInfinityPolicy'
import StickerPolicy from './pages/StickerPolicy'

const policies = { stickers: StickerPolicy, paperledger: PaperLedgerPolicy, spaceinfinity: SpaceInfinityPolicy }

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {apps.map((app) => {
        const Policy = policies[app.policy]
        return <Route key={app.slug} path={`/privacy/${app.slug}`} element={<Policy app={app} />} />
      })}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
