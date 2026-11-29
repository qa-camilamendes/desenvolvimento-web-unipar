
import "./App.css"

export default function App() {
  const qtdPosts = 16;
  const possuiAssinatura = false;
  return (
    <main id="container">
      <Header 
        habilitado={possuiAssinatura} 
        quantidadePosts={qtdPosts} />

      <section>
        <h1>Nossos ultimos posts</h1>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
        <article>
          <h1>Curintia 0 x 1 Indepiendente</h1>
          <p>Depay melhor batetor de penalti do BR</p>
        </article>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
        <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
         <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
         <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>
         <article>
          <h1>Flamengo 2 x 1 Curintia</h1>
          <p>Nos 45 do segundo tempo a lenda NH mata o jogo</p>
        </article>

      </section>
    </main>
  )
}