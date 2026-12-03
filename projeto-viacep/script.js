
// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-endereco');
const campoCep = document.getElementById('campo-cep');
const mensagemStatus = document.getElementById('mensagem-status');
const campoLogradouro = document.getElementById('campo-logradouro');
const campoBairro = document.getElementById('campo-bairro');
const campoCidade = document.getElementById('campo-cidade');
const campoEstado = document.getElementById('campo-estado');
const campoNumero = document.getElementById('campo-numero');

// 2. ESCUTA DO EVENTO DE SUBMISSÃO
form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    mensagemStatus.textContent = '';
    mensagemStatus.className = 'mensagem';

    // Remove caracteres que não são números
    const cepLimpo = campoCep.value.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        exibirMensagem('O CEP informado deve conter exatamente 8 dígitos.', 'erro');
        limparCamposEndereco();
        return;
    }

    const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

    try {
        exibirMensagem('Consultando CEP nos servidores...', 'carregando');

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error(`HTTP ${resposta.status}`);
        }

        const dados = await resposta.json();

        if (dados.erro) {
            exibirMensagem('CEP não encontrado na base de dados nacional.', 'erro');
            limparCamposEndereco();
            return;
        }

        // Preenche os campos com os dados da API
        campoLogradouro.value = dados.logradouro;
        campoBairro.value = dados.bairro;
        campoCidade.value = dados.localidade;
        campoEstado.value = dados.uf;

        mensagemStatus.textContent = '';
        campoNumero.focus();

    } catch (erro) {
        console.error('Falha de conexão com a API:', erro);

        exibirMensagem('Não foi possível consultar o CEP. Verifique sua conexão e tente novamente.', 'erro');

        limparCamposEndereco();
    }
});

// Limpa os campos de endereço
function limparCamposEndereco() {
    campoLogradouro.value = '';
    campoBairro.value = '';
    campoCidade.value = '';
    campoEstado.value = '';
}

// Exibe mensagens na tela
function exibirMensagem(texto, tipo) {
    mensagemStatus.textContent = texto;
    mensagemStatus.className = `mensagem ${tipo}`;
}
