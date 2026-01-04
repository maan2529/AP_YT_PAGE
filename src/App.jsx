import { Routes, Route } from 'react-router-dom'
import YouTubePage from './components/YouTubePage/YouTubePage'
import VideoDetailPage from './components/VideoDetailPage/VideoDetailPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<YouTubePage />} />
      <Route path="/:language" element={<YouTubePage />} />
      <Route path="/:language/:categoryId" element={<YouTubePage />} />
      <Route path="/video/:videoId" element={<VideoDetailPage />} />
    </Routes>
  )
}

export default App
