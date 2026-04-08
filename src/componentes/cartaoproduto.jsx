import "../css/cartaoproduto.css";

function CartaoProduto({produto}) {
  return (
    <div className="card">
      <img src={produto.imagem} />
      <h3>{produto.nome}</h3>
      <p>{produto.descricao}</p>
      <strong>
  {produto.preco.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })}
</strong>
    </div>
  );
}

export default CartaoProduto;