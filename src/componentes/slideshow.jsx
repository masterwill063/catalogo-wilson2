import { useState, useEffect } from "react";

function Slideshow() {
  const imagens = [
    "/imagens/ps5.webp",
    "/imagens/pcgamer.webp",
   "/imagens/ns2.webp"
  ];

  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndice((prev) => (prev + 1) % imagens.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="slideshow">
      <img src={imagens[indice]} alt="Produto" />
    </div>
  );
}

export default Slideshow;