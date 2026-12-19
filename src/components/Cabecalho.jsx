import { BookOpen, ArrowRight, LibraryBig } from "lucide-react";

export default function Cabecalho() {
  return (
    <header className="novo-cabecalho" id="inicio">
      <nav className="nova-navbar">
        <a href="#inicio" className="nova-logo">
          <BookOpen size={32} />
          <span>LibManager<span className="logo-ponto">.</span></span>
        </a>

        <div className="novo-menu">
          <a href="#inicio">Início</a>
          <a href="#acervo">Acervo</a>
          <a href="#sobre">Sobre</a>
        </div>
      </nav>

      <section className="novo-banner">
        <div className="banner-conteudo">
          <div className="banner-etiqueta">
            <LibraryBig size={16} />
            SUA BIBLIOTECA DIGITAL
          </div>

          <h1>
            Grandes histórias.
            <br />
            <span>Novas descobertas.</span>
          </h1>

          <p>
            Descubra novos mundos, explore grandes clássicos
            e encontre o livro perfeito para sua próxima leitura.
          </p>

          <a href="#acervo" className="novo-botao">
            Explorar acervo
            <ArrowRight size={20} />
          </a>
        </div>

        <div className="banner-imagem">
          <img
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85"
            alt="Biblioteca com estantes de livros"
          />

          <div className="banner-frase">
            <BookOpen size={24} />
            <span>Uma nova história espera por você.</span>
          </div>
        </div>
      </section>
    </header>
  );
}