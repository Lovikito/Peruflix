import { Header } from "./components/Header.jsx"
import { Footer } from "./components/Footer.jsx"
import { useState, useEffect } from "react"
import { Reloj } from "./components/Reloj.jsx"
import { Carrusel } from "./components/Carrusel.jsx"
import { Home } from "./pages/Home.jsx"

function App() {
  const [tema, setTema] = useState(() => {
    const temaGuardado = localStorage.getItem('orbit-tema')
    return temaGuardado === 'light' ? 'light' : 'dark'
  })
  useEffect(()=>{
    document.documentElement.dataset.theme = tema
    localStorage.setItem('orbit-tema', tema)
  }, [tema])

  function alternarTema() {
    setTema(actual => actual === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
    <Header tema={tema} onAlternarTema={alternarTema}/>
    <main>
      <Reloj/>
      <Carrusel/>
      <Home/>
    </main>
    <Footer/>
    </>
  )
}

export default App
