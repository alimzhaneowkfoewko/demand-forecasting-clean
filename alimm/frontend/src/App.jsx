import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Methodology from './components/Methodology';
import Demo from './pages/Demo';    
import Cases from './pages/Cases';
import CaseDetail from './pages/CaseDetail';
import CaseDetail2 from './pages/CaseDetail2';
import CaseDetail3 from './pages/CaseDetail3';
import CaseDetail4 from './pages/CaseDetail4';
import CaseDetail5 from './pages/CaseDetail5';
import CaseDetail6 from './pages/CaseDetail6';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import FAQ from './components/FAQ';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import AuthCallback from './pages/AuthCallback';
import BlogPage2 from './pages/BlogPage2';
import BlogPage3 from './pages/BlogPage3';
import { useTranslation } from 'react-i18next';
import './i18n';


export default function App() {
  const { i18n } = useTranslation();
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/demo" element={<Demo />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/1" element={<CaseDetail />} />
            <Route path="/cases/2" element={<CaseDetail2 />} />
            <Route path="/cases/3" element={<CaseDetail3 />} />
            <Route path="/cases/4" element={<CaseDetail4 />} />
            <Route path="/cases/5" element={<CaseDetail5 />} />
            <Route path="/cases/6" element={<CaseDetail6 />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/blog/page/2" element={<BlogPage2 />} />
            <Route path="/blog/page/3" element={<BlogPage3 />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}