import './App.css'
import Hero from './Components/Hero'
import Projects from './Pages/Projects'
import About from './Pages/About'
import Stack from './Pages/Stack'
import Contact from './Pages/Contact'
import Nav from './Components/Nav'

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4 pb-28" id="top">
      <Hero />
      <Projects />
      <About  />
      <Stack />
      <Contact />
      <Nav />
    </main>
  )
}



export default App;
