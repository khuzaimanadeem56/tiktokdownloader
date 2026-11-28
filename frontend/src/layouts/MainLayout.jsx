import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BackToTopButton from '../components/BackToTopButton'

export default function MainLayout() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#FAFAFB] text-zinc-900 transition-colors duration-300 dark:bg-[#09090B] dark:text-zinc-100">
      {/* Subtle ambient Vercel-style TikTok cyan & pink glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="bg-grid-pattern absolute inset-x-0 top-0 h-[560px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_45%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#00F2EA]/20 via-transparent to-[#FF0050]/12 blur-[120px] dark:from-[#00F2EA]/12 dark:via-transparent dark:to-[#FF0050]/14" />
        <div className="absolute top-[28rem] -left-40 h-80 w-80 rounded-full bg-[#00F2EA]/10 blur-[120px] dark:bg-[#00F2EA]/[0.06]" />
        <div className="absolute top-[32rem] -right-40 h-80 w-80 rounded-full bg-[#FF0050]/[0.08] blur-[120px] dark:bg-[#FF0050]/[0.07]" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
        <Outlet />
      </main>

      <Footer />
      <BackToTopButton />
    </div>
  )
}
