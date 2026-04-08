import Slideshow from "../componentes/slideshow";

export default function Home({ setAba }) {
  return (
    <div className="home">
      <h1>Bem vindo á W-TECH</h1>

      <Slideshow />

      <p>Escolha uma categoria</p>

      <div className="home-botoes">
               <button onClick={() => setAba("promocoes")}>🔥 Ver Promoções</button>
      </div>
    </div>
  );
}