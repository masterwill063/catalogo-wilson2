import CartaoProduto from "../componentes/cartaoproduto";

function Promocoes({ setAba }) {
  const produtosPromocao = [
    {
    id: 1,
    nome:"S26 Ultra 5G",
    imagem: "/imagens/s26.webp",
    descricao: "512GB, 12GB RAM, Câmera Quádrupla",
    preco: 10000
  },
  {
    id: 2,
    nome: "PC Gamer",
    imagem: "/imagens/pcgamer.webp",
    descricao: "Ryzen 5 + GTX 1660 S + 16GB DDR4 + SSD 480GB + Fonte 500W",
    preco: 3000
  }
  ];

  return (
    <div>
      <button onClick={() => setAba("home")}>
        ⬅ Voltar
      </button>

      <h2>🔥 Promoções</h2>

      <div className="grid">
        {produtosPromocao.map(p => (
          <CartaoProduto key={p.id} produto={p} />
        ))}
      </div>
    </div>
  );
}

export default Promocoes;