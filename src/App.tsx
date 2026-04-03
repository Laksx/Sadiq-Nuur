import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import VideoLibrary from './pages/VideoLibrary';
import VideoDetail from './pages/VideoDetail';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lessons" element={<VideoLibrary />} />
          <Route path="/lessons/:id" element={<VideoDetail />} />
          <Route path="/subjects" element={<VideoLibrary />} />
          <Route path="/about" element={<div className="container mx-auto py-24 px-4 text-center"><h1 className="text-4xl font-black">About Sadiq Nuur</h1><p className="mt-4 text-slate-500">Coming soon...</p></div>} />
          <Route path="/community" element={<div className="container mx-auto py-24 px-4 text-center"><h1 className="text-4xl font-black">Join Our Community</h1><p className="mt-4 text-slate-500">Coming soon...</p></div>} />
          <Route path="/contact" element={<div className="container mx-auto py-24 px-4 text-center"><h1 className="text-4xl font-black">Contact Us</h1><p className="mt-4 text-slate-500">Coming soon...</p></div>} />
        </Routes>
      </Layout>
    </Router>
  );
}
