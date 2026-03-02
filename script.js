console.log(`teste`)

const BASE_API = `https://pokeapi.co/api/v2/`;

async function paginasInicial() {

    try {   

        const resposta = await fetch(`${BASE_API}pokemon`);
        const dados = await resposta.json();
        const dadosDestaque = dados.results.slice(0, 4);

        const gridDestaque = document.getElementById('featured-pokemon');

        let cardHTML = "";

        dadosDestaque.forEach(pokemon => {
            cardHTML = cardHTML + `
            <article class="pokemon-card placeholder-card">
          <div class="card-img-wrapper">
            <img src="./no-img.jpg" alt="Loading" class="card-img">
          </div>
          <div class="card-content">
            <h3 class="card-title">${pokemon.name}</h3>
            <p class="pokemon-type">Tipo:${pokemon.type}</p>
            <a href="#" class="btn-primary btn-small">Ver Detalhes</a>
          </div>
        </article>
            `;
        });
        gridDestaque.innerHTML = cardHTML;

    } catch (error) {
        console.error("ERRO");
    }
}

async function catalogo() {
    try{
        const resposta = await fetch (`${BASE_API}pokemon?limit=20`);
        const dados = await resposta.json();
        const gridCatalogo = document.getElementById('pokemon-list')

        lista = dados.results;

        let cardHTML = '';
        
        lista.forEach(pokemon =>{
            cardHTML += `
            <article class="pokemon-card placeholder-card">
          <div class="card-img-wrapper">
            <img src="./no-img.jpg" alt="Loading" class="card-img">
          </div>
          <div class="card-content">
            <h3 class="card-title">${pokemon.name}</h3>
            <p class="pokemon-type">Tipo:${pokemon.type}</p>
            <a href="#" class="btn-primary btn-small">Ver Detalhes</a>
          </div>
        </article>
            `;

        })
        gridCatalogo.innerHTML = cardHTML;


    } catch(error){
        console.log('DEU RED')

    }
    
}

function selecionarTema(){
  const botaoTema = document.getElementById('theme-toggle')

  if(!botaoTema) return;

  botaoTema.addEventListener('click', () =>{
    const html = document.documentElement;

    const temaAtual = html.getAttribute('data-theme') || 'dark';

    const novoTema = temaAtual === 'dark' ? 'light' : 'dark';

    html.setAttribute('data-theme', novoTema);
    
    localStorage.setItem('theme', novoTema);
  });
}
selecionarTema()

if(window.location.pathname.includes('index.html')){
paginasInicial();
} else if(
    window.location.pathname.includes('catalogo.html')){
        catalogo();
    }