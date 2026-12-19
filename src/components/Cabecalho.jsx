export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <nav className="navbar">
        <a className="logo" href="#">LibManager.</a>

        <div className="menu">
          <a href="#">Início</a>
          <a href="#acervo">Acervo</a>
          <a href="#sobre">Sobre</a>
        </div>
      </nav>

      <section className="banner">
        <span className="etiqueta">BIBLIOTECA DIGITAL</span>

        <h1>Grandes histórias.<br />Novas descobertas.</h1>

        <p>
          Explore nosso acervo, descubra novos autores
          e encontre sua próxima leitura.
        </p>

        <a className="botao-banner" href="#acervo">
          Explorar acervo →
        </a>
      </section>
    </header>
  );
}