import "../css/rodape.css";

function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape-container">

        <div>
          <h2>👨‍💻 W-TECH</h2>
          <p>Sua loja de eletrônicos favorita!</p>
        </div>

        <div>
          <h3>Contato</h3>
          <p>Email: wtech@gmail.com</p>
          <p>Telefone: (75) 99999-9999</p>
        </div>

        <div>
          <h3>Redes</h3>
          <p>📸 Instagram</p>
          <p>💬 WhatsApp</p>
          <p>👍 Facebook</p>
        </div>

      </div>

      <div className="rodape-bottom">
        <p>© 2026 W-TECH - Todos os direitos reservados</p>
      </div>
    </footer>
  );
}

export default Rodape;