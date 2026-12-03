const formPokedex = document.getElementById('form-pokedex');
const areaResultado = document.getElementById('resultado');

formPokedex.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  // A PokéAPI exige identificadores em letras minúsculas
  const termo = document.getElementById('busca-pokemon').value.toLowerCase().trim();
  const url = `https://pokeapi.co/api/v2/pokemon/${termo}`;

  areaResultado.innerHTML = '<p>Consultando base de dados...</p>';

  try {
    // O Axios já entrega o JSON convertido dentro de resposta.data
    const resposta = await axios.get(url);
    const pokemon = resposta.data;

    const nome = pokemon.name.toUpperCase();
    const numero = pokemon.id;
    const imagem = pokemon.sprites.other['official-artwork'].front_default;
    const alturaMetros = pokemon.height / 10;
    const pesoKg = pokemon.weight / 10;

    // Percorre o array de tipos e gera os elementos HTML correspondentes
    const etiquetasTipos = pokemon.types
      .map(item => `<span class="badge">${item.type.name}</span>`)
      .join('');

    areaResultado.innerHTML = `
      <div class="card">
        <img src="${imagem}" alt="${nome}">
        <h2>#${numero} - ${nome}</h2>
        <div>${etiquetasTipos}</div>
        <p><strong>Altura:</strong> ${alturaMetros} m | <strong>Peso:</strong> ${pesoKg} kg</p>
      </div>
    `;

  } catch (erro) {
    // Qualquer resposta 404 da API cai diretamente neste bloco catch
    if (erro.response && erro.response.status === 404) {
      areaResultado.innerHTML = `<div class="erro">Pokémon "${termo}" não encontrado.</div>`;
    } else {
      areaResultado.innerHTML = `<div class="erro">Falha de comunicação com a PokéAPI.</div>`;
    }
  }
});
