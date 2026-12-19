import { useEffect, useRef, useState } from "react";

import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Heart,
  X
} from "lucide-react";

/* LINKS DE LEITURA */

const leituras = {
  "O Pequeno Príncipe": {
    url: "https://books.google.com/books?id=o_tgEQAAQBAJ",
    rotulo: "Consultar prévia"
  },

  "Dom Casmurro": {
    url: "https://pt.wikisource.org/wiki/Dom_Casmurro/I",
    rotulo: "Ler online em português",
    formatos: "https://www.gutenberg.org/ebooks/55752"
  },

  "1984": {
    url: "https://books.google.com/books?id=eEETEAAAQBAJ",
    rotulo: "Consultar prévia"
  },

  "Orgulho e Preconceito": {
    url: "https://www.gutenberg.org/cache/epub/1342/pg1342-images.html",
    rotulo: "Ler online em inglês",
    formatos: "https://www.gutenberg.org/ebooks/1342"
  },

  "O Hobbit": {
    url: "https://books.google.com/books?id=2LeZDwAAQBAJ",
    rotulo: "Consultar edição"
  },

  "A Revolução dos Bichos": {
    url: "https://books.google.com/books?id=c706EAAAQBAJ",
    rotulo: "Consultar prévia"
  },

  "O Alquimista": {
    url: "https://books.google.com/books?id=CEbeAQAACAAJ",
    rotulo: "Consultar edição"
  },

  "A Metamorfose": {
    url: "https://www.gutenberg.org/ebooks/5200",
    rotulo: "Ler online em inglês",
    formatos: "https://www.gutenberg.org/ebooks/5200"
  }
};

/* COMPONENTE DA CAPA */

export function CapaLivro({ capa, titulo, autor }) {
  const [erro, setErro] = useState(false);

  if (!capa || erro) {
    return (
      <div
        className="capa-reserva"
        role="img"
        aria-label={`Capa ilustrativa de ${titulo}`}
      >
        <BookOpen size={30} />

        <strong>{titulo}</strong>

        <span>{autor}</span>
      </div>
    );
  }

  return (
    <img
      src={capa}
      alt={`Capa de ${titulo}`}
      loading="lazy"
      onError={() => setErro(true)}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 2) {
          setErro(true);
        }
      }}
    />
  );
}

/* DISPONIBILIDADE DO LIVRO */

export function StatusLivro({ disponivel }) {
  return (
    <span
      className={`status ${
        disponivel ? "disponivel" : "indisponivel"
      }`}
    >
      <span className="ponto" />

      {disponivel ? "Disponível" : "Indisponível"}
    </span>
  );
}

/* OPÇÕES DE LEITURA */

function OpcoesLeitura({ titulo, autor }) {
  const leitura = leituras[titulo];

  const busca = encodeURIComponent(
    `${titulo} ${autor}`
  );

  return (
    <section className="opcoes-leitura">
      <h3>Opções de leitura</h3>

      {leitura && (
        <a
          className="leitura-link principal"
          href={leitura.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <BookOpen size={18} />

          <span>{leitura.rotulo}</span>

          <ExternalLink size={15} />
        </a>
      )}

      {leitura?.formatos && (
        <a
          className="leitura-link"
          href={leitura.formatos}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Download size={18} />

          <span>
            Escolher EPUB ou outro formato
          </span>

          <ExternalLink size={15} />
        </a>
      )}

      <a
        className="leitura-link"
        href={`https://play.google.com/store/search?q=${busca}&c=books`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ExternalLink size={18} />

        <span>Encontrar edição digital</span>
      </a>

      <small>
        Os links abrem em outra aba. O acesso à edição
        digital pode variar.
      </small>
    </section>
  );
}

/* CARD PRINCIPAL */

export default function LivroCard({
  titulo,
  autor,
  categoria,
  ano,
  capa,
  disponivel,
  sinopse,
  favorito: favoritoControlado,
  onFavoritar
}) {
  const chave = `favorito-${titulo}`;

  const [favoritoLocal, setFavoritoLocal] = useState(
    () => {
      try {
        return localStorage.getItem(chave) === "true";
      } catch {
        return false;
      }
    }
  );

  const favorito = favoritoControlado ?? favoritoLocal;

  const [detalhes, setDetalhes] = useState(false);

  const dialogRef = useRef(null);

  /* FAVORITOS */

  function alternarFavorito() {
    if (onFavoritar) {
      onFavoritar();
      return;
    }

    const novo = !favorito;

    setFavoritoLocal(novo);

    try {
      localStorage.setItem(chave, String(novo));
    } catch {
      // Favorito continua disponível na sessão.
    }
  }

  /* ABERTURA E FECHAMENTO DO MODAL */

  useEffect(() => {
    if (!detalhes) return;

    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, [detalhes]);

  return (
    <>
      <article className="card-moderno">
        <div className="capa-moderna">

          <button
            className="capa-botao"
            onClick={() => setDetalhes(true)}
            aria-label={`Ver detalhes de ${titulo}`}
          >
            <CapaLivro
              capa={capa}
              titulo={titulo}
              autor={autor}
            />
          </button>

          <button
            className={`botao-coracao ${
              favorito ? "favoritado" : ""
            }`}
            onClick={alternarFavorito}
            aria-pressed={favorito}
            aria-label={
              favorito
                ? `Remover ${titulo} dos favoritos`
                : `Favoritar ${titulo}`
            }
          >
            <Heart
              size={20}
              fill={favorito ? "currentColor" : "none"}
            />
          </button>

          <span className="categoria-moderna">
            {categoria}
          </span>

        </div>

        <div className="conteudo-livro">

          <h3>{titulo}</h3>

          <p>{autor}</p>

          <div className="ano-livro">
            <Calendar size={15} />
            Publicado em {ano}
          </div>

          <div className="situacao-livro">
            <StatusLivro disponivel={disponivel} />
          </div>

          <button
            className="botao-detalhes"
            onClick={() => setDetalhes(true)}
            aria-label={`Detalhes de ${titulo}`}
          >
            <BookOpen size={17} />

            Ver livro

            <ArrowUpRight size={15} />
          </button>

        </div>
      </article>

      {/* JANELA DE DETALHES */}

      {detalhes && (
        <dialog
          ref={dialogRef}
          className="modal-livro modal-leitura"
          aria-label={`Detalhes de ${titulo}`}
          onCancel={(e) => {
            e.preventDefault();
            setDetalhes(false);
          }}
          onClick={(e) => {
            if (e.target === dialogRef.current) {
              setDetalhes(false);
            }
          }}
        >
          <div className="modal-conteudo">

            <button
              className="fechar-modal"
              aria-label="Fechar detalhes"
              onClick={() => setDetalhes(false)}
              autoFocus
            >
              <X size={22} />
            </button>

            <div className="modal-capa">
              <CapaLivro
                capa={capa}
                titulo={titulo}
                autor={autor}
              />
            </div>

            <div className="modal-info">

              <div className="livro-meta">
                <span>{categoria}</span>
                <span>{ano}</span>
              </div>

              <h2>{titulo}</h2>

              <p className="modal-autor">
                {autor}
              </p>

              <StatusLivro disponivel={disponivel} />

              {sinopse && (
                <div className="modal-sinopse">

                  <h3>Sinopse</h3>

                  <p>{sinopse}</p>

                </div>
              )}

              <OpcoesLeitura
                titulo={titulo}
                autor={autor}
              />

              <button
                className="modal-favorito"
                onClick={alternarFavorito}
                aria-pressed={favorito}
              >
                <Heart
                  size={18}
                  fill={
                    favorito ? "currentColor" : "none"
                  }
                />

                {favorito
                  ? "Remover dos favoritos"
                  : "Adicionar aos favoritos"}

              </button>

            </div>
          </div>
        </dialog>
      )}
    </>
  );
}