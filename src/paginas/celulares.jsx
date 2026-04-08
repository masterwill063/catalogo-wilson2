import celulares from "../dados/dadoscelulares";
import CartaoProduto from "../componentes/cartaoproduto";

function Celulares({ setAba }) {
  return (
    <div>
      <button onClick={() => setAba("home")}>
        ⬅ Voltar
      </button>

      <h2>📱 Celulares</h2>

      <div className="grid">
        {celulares.map(p => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </div>
    </div>
  );
}

export default Celulares;