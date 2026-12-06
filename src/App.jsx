import { useState, useEffect } from "react";
import { Header } from "./components/Header.jsx";
import { Footer } from "./components/Footer.jsx";
import { Home } from "./pages/Home.jsx";
import Series from "./components/Series.jsx";
import { Soporte } from "./components/Soporte.jsx";

const hashesSoporte = new Set([
  "#soporte",
  "#reproduccion",
  "#cuenta",
  "#dispositivos",
  "#planes",
  "#contacto",
  "#asistente",
]);

function App() {
  const [hash, setHash] = useState(() =>
    typeof window === "undefined" ? "" : window.location.hash
  );

  useEffect(() => {
    function actualizarHash() {
      setHash(window.location.hash);
    }

    window.addEventListener("hashchange", actualizarHash);
    return () => window.removeEventListener("hashchange", actualizarHash);
  }, []);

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

  const enSoporte = hashesSoporte.has(hash);

  return (
    <>
      <Header tema={tema} onAlternarTema={alternarTema} />
      {enSoporte ? (
        <Soporte />
      ) : (
        <>
          <Home />
          <Series />
        </>
      )}
      <Footer />
    </>
  );
}

export default App;
