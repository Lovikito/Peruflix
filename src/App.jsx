
import { useState, useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Home } from "./pages/Home.jsx";
import { Soporte } from "./pages/Soporte.jsx";
import { Login } from "./pages/Login.jsx";
import { Series } from "./pages/Series.jsx";
import Peliculas from "./pages/Peliculas.jsx";
import Shop from "./pages/Shop.jsx";

function App() {
  const { pathname, hash } = useLocation();
  const [tema, setTema] = useState(() => {
    const temaGuardado = localStorage.getItem("orbit-tema");
    return temaGuardado === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    localStorage.setItem("orbit-tema", tema);
  }, [tema]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  function alternarTema() {
    setTema((actual) => (actual === "dark" ? "light" : "dark"));
  }

  return (
    <>
      <Header tema={tema} onAlternarTema={alternarTema} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/series" element={<Series />} />
        <Route path="/soporte" element={<Soporte />} />
        <Route path="/login" element={<Login />} />
        <Route path="/peliculas" element={<Peliculas/>}/>
        <Route path="/tienda" element={<Shop/>}/>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
