import { useState } from "react";
import Cabecalho from "./components/Cabecalho";
import LivroCard from "./components/LivroCard";
import Rodape from "./components/Rodape";
import livros from "./data/livros";
import "./App.css";

export default function App() {
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todos");
  const [status, setStatus] = useState("Todos");

  const categorias = [
    "Todos",
    ...new Set(livros.map((livro) => livro.categoria))
  ];

  const disponiveis = livros.filter(
    (livro) => livro.disponivel
  ).length;

  const livrosFiltrados = livros.filter((livro) => {
    const texto = `${livro.titulo} ${livro.autor}`
      .toLowerCase();

    const correspondeBusca = texto.includes(
      busca.toLowerCase()
    );

    const correspondeCategoria =
      categoria === "Todos" ||
      livro.categoria === categoria;

    const correspondeStatus =
      status === "Todos" ||
      (status === "Disponíveis" && livro.disponivel) ||
      (status === "Indisponíveis" && !livro.disponivel);

    return (
      correspondeBusca &&
      correspondeCategoria &&
      correspondeStatus
    );
  });

  return (
    <>
      <Cabecalho />

      <main className="container">
        <section className="estatisticas">
          <div className="estatistica">
            <strong>{livros.length}</strong>
            <span>Livros no acervo</span>
          </div>

          <div className="estatistica">
            <strong>{disponiveis}</strong>
            <span>Disponíveis</span>
          </div>

          <div className="estatistica">
            <strong>{livros.length - disponiveis}</strong>
            <span>Indisponíveis</span>
          </div>

          <div className="estatistica">
            <strong>{categorias.length - 1}</strong>
            <span>Categorias</span>
          </div>
        </section>

        <section id="acervo">
          <div className="titulo-secao">
            <span>EXPLORE NOSSA COLEÇÃO</span>
            <h2>Nosso acervo</h2>
            <p>Encontre o livro ideal para sua próxima leitura.</p>
          </div>

          <div className="filtros">
            <input
              type="search"
              placeholder="Pesquisar título ou autor..."
              aria-label="Pesquisar livros"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />

            <select
              aria-label="Filtrar categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              {categorias.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <select
              aria-label="Filtrar disponibilidade"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Todos</option>
              <option>Disponíveis</option>
              <option>Indisponíveis</option>
            </select>
          </div>

          <p className="resultados">
            {livrosFiltrados.length} livros encontrados
          </p>

          <div className="grid-livros">
            {livrosFiltrados.map((livro) => (
              <LivroCard key={livro.id} {...livro} />
            ))}
          </div>

          {livrosFiltrados.length === 0 && (
            <div className="sem-resultados">
              Nenhum livro encontrado.
            </div>
          )}
        </section>
      </main>

      <Rodape />
    </>
  );
}