import videogames from "../dados/dadosvideogames";
import CartaoProduto from "../componentes/cartaoproduto";

function Videogames({ setAba }) {
  return (
    <div>
      <button onClick={() => setAba("home")}>
        ⬅ Voltar
      </button>

      <h2>🎮 Videogames</h2>

      <div className="grid">
        {videogames.map(p => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </div>
    </div>
  );
}

export default Videogames;