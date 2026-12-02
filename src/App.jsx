import './App.css'
import Hero from './Components/Hero'
import Projects from './Pages/Projects'
import About from './Pages/About'
import Stack from './Pages/Stack'
import Contact from './Pages/Contact'

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <Hero />
      <Projects />
      <About  />
      <Stack />
      <Contact />
    </main>
  )
}



export default App;
