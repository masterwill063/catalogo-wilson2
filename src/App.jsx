import { useState } from "react";
import Cabecalho from "./componentes/cabecalho";
import Celulares from "./paginas/celulares";
import Computadores from "./paginas/computadores";
import Videogames from "./paginas/videogames";
import Home from "./paginas/home"; 
import "./css/App.css";
import Rodape from "./componentes/rodape";
import Promocoes from "./paginas/promocoes";

function App() {
  const [aba, setAba] = useState("home");

function renderizarConteudo() {
  if (aba === "home") return <Home setAba={setAba} />;
  if (aba === "celulares") return <Celulares setAba={setAba} />;
  if (aba === "computadores") return <Computadores setAba={setAba} />;
  if (aba === "videogames") return <Videogames setAba={setAba} />;
  if (aba === "promocoes") return <Promocoes setAba={setAba} />;
}

  return (
    <div className="container">
      <Cabecalho setAba={setAba} abaAtual={aba} />

      <main style={{ flex: 1 }}>
        {renderizarConteudo()}
      </main>

      <Rodape />
    </div>
  );
}

export default App;