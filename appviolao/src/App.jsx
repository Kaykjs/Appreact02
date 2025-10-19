import './App.css'

function App() {
  return (
    <main>
      <header>
        <nav>
          <a href="#">Home</a>
          <a href="#">Quem Somos</a>
          <a href="#">Instrumentos</a>
          <a href="#">Endereço</a>
          <a href="#">Contato</a>
        </nav>
      </header>

      <section id="quadradoinformacao">
        <div id="quadradotexto">
          <h1>Nossa Loja - Instrumentos Musicais</h1>
          <p>Se você é um amante da música, está em busca de um novo instrumento musical e não abre mão da qualidade, chegou ao lugar certo! Aqui em nossa loja você encontra os melhores itens, como: teclado, piano (digital e acústico), contrabaixo, bateria, guitarra, violão, sopro e muito mais! Nossos instrumentos possuem o selo de qualidade das melhores marcas do mercado! Escolha os seus favoritos e os receba em casa com toda a comodidade que você precisa. Confira nossas opções dispositivos e tenha em mãos instrumentos de ponta!</p>
        </div>
        <div id="quadradoloja"></div>
      </section>

      <section id="quadradoimagem">
        <div id="quadrado_section2">
          <div id="quadrados2">
            <div id='guitarrinha'></div>
            VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE
            <p>R$ 989,50</p>
          </div>
          <div id="quadrados2">
            <div id='guitarrinha'></div>
            VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE
            <p>R$ 989,50</p>
          </div>
          <div id="quadrados2">
            <div id='guitarrinha'></div>
            VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE
            <p>R$ 989,50</p>
          </div>
          <div id="quadrados2">
            <div id='guitarrinha'></div>
            VIOLÃO YAMAHA C70 II CLÁSSICO NYLON ACÚSTICO NATURAL BRILHANTE
            <p>R$ 989,50</p>
          </div>
        </div>
      </section>

      <section id="quadradomapa">
        <div id="imagemmapa"></div>
        <div id="textoloja">
          <h1>Nossa Loja - Instrumentos Musicais</h1>
          <p>Está situada na Rua Tito, 54 - Pompeia, próxmo ao teatro Cacilda Becker, em uma construção do século XIX, numa área de 500m2, com uma variada gama de instrumentos, em um ambiente agradavel para toda família!</p>
        </div>
      </section>

      <section id="quadradoform">
        <div id="divform">
          <form>
            <label>Entre com o seu nome:</label>
            <input type="text" placeholder="Digite seu nome aqui:" /><br />
            <label>Entre com o seu e-mail:</label>
            <input type="text" placeholder="Digite seu email aqui:" /><br />
            <label>Faça seu pedido por aqui:</label>
            <textarea placeholder="Digite seu pedido aqui:"></textarea><br />
            <button type="submit">Enviar</button>
          </form>
        </div>

        <div id="publicidade">
          <h1>Acesse também nossas redes sociais:</h1>
          <div id="redessociais">
            <div id="iconered1"></div>
            <div id="iconered2"></div>
            <div id="iconered3"></div>
          </div>
        </div>
      </section>

      <footer>
        <h1>Nossa Loja - Instrumentos Musicais</h1>
        <p>Rua Tito, 54 - Lapa</p>
        <p>São Paulo - Brasil</p>
        <div id="redefooter">
          <div id="iconefooter1"></div>
          <div id="iconefooter2"></div>
          <div id="iconefooter3"></div>
        </div>
      </footer>
    </main>
  );
}

export default App;
