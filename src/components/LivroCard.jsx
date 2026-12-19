import { useState } from "react";

export default function LivroCard({
  titulo,
  autor,
  categoria,
  ano,
  capa,
  disponivel
}) {
  const [favorito, setFavorito] = useState(false);

  return (
    <article className="livro-card">
      <div className="capa-container">
        <img
          src={capa}
          alt={`Capa de ${titulo}`}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.visibility = "hidden";
          }}
        />

        <button
          className={`favorito ${favorito ? "ativo" : ""}`}
          onClick={() => setFavorito(!favorito)}
          aria-label={`Favoritar ${titulo}`}
          aria-pressed={favorito}
        >
          {favorito ? "♥" : "♡"}
        </button>
      </div>

      <div className="livro-info">
        <span className="categoria">{categoria}</span>
        <h3>{titulo}</h3>
        <p className="autor">{autor}</p>
        <p className="ano">Publicação: {ano}</p>

        <span className={
          disponivel ? "status disponivel" : "status indisponivel"
        }>
          {disponivel ? "● Disponível" : "● Indisponível"}
        </span>
      </div>
    </article>
  );
}