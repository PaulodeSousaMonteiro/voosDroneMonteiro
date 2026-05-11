import { ThemeProvider } from './contexts/ThemeContext'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Services } from './components/Services'
import { Equipment } from './components/Equipment'
import { CallToAction } from './components/CallToAction'
import { Footer } from './components/Footer'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans selection:bg-brand-500/30 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Equipment />
          <CallToAction />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App
