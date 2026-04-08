import computadores from "../dados/dadoscomputadores";
import CartaoProduto from "../componentes/cartaoproduto";

function Computadores({ setAba }) {
  return (
    <div>
      <button onClick={() => setAba("home")}>
        ⬅ Voltar
      </button>

      <h2>💻 Computadores</h2>

      <div className="grid">
        {computadores.map(p => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </div>
    </div>
  );
}

export default Computadores;