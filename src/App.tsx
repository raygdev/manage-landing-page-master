import './App.css'
import Features from './components/features/features'
import Footer from './components/footer/footer'
import Header from './components/header/header'
import Hero from './components/hero/hero'
import Simplify from './components/simplify/simplify'
import Testimonials from './components/testimonials/testimonail-section'

function App() {

  return (
    <div className='app'>
      <Header />
      <main>
        <Hero />
        <Features />
        <Testimonials />
        <Simplify />
      </main>
      <Footer />
    </div>
  )
}

export default App
