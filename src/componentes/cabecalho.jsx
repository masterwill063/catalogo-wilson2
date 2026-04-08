import "../css/cabecalho.css";

function Cabecalho({ setAba, abaAtual }) {
  return (
    <header className="cabecalho">
      <h1>👨‍💻 W-TECH</h1>

      <nav>
        <button
          className={abaAtual === "celulares" ? "ativo" : ""}
          onClick={() => setAba("celulares")}
        >
          Celulares
        </button>

        <button
          className={abaAtual === "computadores" ? "ativo" : ""}
          onClick={() => setAba("computadores")}
        >
          Computadores
        </button>

        <button
          className={abaAtual === "videogames" ? "ativo" : ""}
          onClick={() => setAba("videogames")}
        >
          Videogames
        </button>
      </nav>
    </header>
  );
}

export default Cabecalho;