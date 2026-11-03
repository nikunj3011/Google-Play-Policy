import { Navigate, Route, Routes } from 'react-router-dom'
import { apps } from './apps'
import Home from './pages/Home'
import PrivacyPolicy from './pages/PrivacyPolicy'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {apps.map((app) => (
        <Route
          key={app.slug}
          path={`/privacy/${app.slug}`}
          element={<PrivacyPolicy app={app} />}
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
