import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Section from './pages/Section.jsx'
import Lesson from './pages/Lesson.jsx'
import Interview from './pages/Interview.jsx'
import Glossary from './pages/Glossary.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="interview" element={<Interview />} />
        <Route path="glossary" element={<Glossary />} />
        <Route path=":sectionId" element={<Section />} />
        <Route path=":sectionId/:lessonId" element={<Lesson />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
