import './App.css'
import Hero from './Components/Hero'
import Projects from './Pages/Projects'
import About from './Pages/About'

function App() {
  return (
    <main className="mx-auto max-w-6xl p-4">
      <Hero />
      <Projects />
      <About  />
    </main>
  )
}



export default App;
