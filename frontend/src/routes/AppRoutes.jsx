import { Route, Routes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import HomePage from '../pages/HomePage'
import Mp3DownloaderPage from '../pages/Mp3DownloaderPage'
import PhotoDownloaderPage from '../pages/PhotoDownloaderPage'
import SlideshowDownloaderPage from '../pages/SlideshowDownloaderPage'
import AboutPage from '../pages/AboutPage'
import FAQPage from '../pages/FAQPage'
import ContactPage from '../pages/ContactPage'
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage'
import TermsPage from '../pages/TermsPage'
import DmcaPage from '../pages/DmcaPage'
import BlogPage from '../pages/BlogPage'
import BlogPostPage from '../pages/BlogPostPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="tiktok-mp3-downloader" element={<Mp3DownloaderPage />} />
        <Route path="tiktok-photo-downloader" element={<PhotoDownloaderPage />} />
        <Route path="tiktok-slideshow-downloader" element={<SlideshowDownloaderPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="faq" element={<FAQPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="terms" element={<TermsPage />} />
        <Route path="dmca" element={<DmcaPage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  )
}
