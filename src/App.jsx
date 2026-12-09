import { useState, useEffect } from "react";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Home } from "./pages/Home.jsx";
import { Soporte } from "./pages/Soporte.jsx";
import { Login } from "./pages/Login.jsx";
import   Series   from "./pages/Series.jsx";
import   Shop from "./pages/Shop.jsx";

function App() {
  const [tema, setTema] = useState(() => {
    const temaGuardado = localStorage.getItem("orbit-tema");
    return temaGuardado === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    localStorage.setItem("orbit-tema", tema);
  }, [tema]);

  function alternarTema() {
    setTema((actual) => (actual === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <Header tema={tema} onAlternarTema={alternarTema} />
      <Home />
      <Shop />
      <Series />
      <Soporte />
      <Login/>
      <Footer />
    </>
  );
}

export default App;
