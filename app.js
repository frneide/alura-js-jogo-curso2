let lista_n_sorteado = [];
let numero_limite = 10;
let numero_secreto = gerar_num_aleatorio();
let tentativas = 1;

function exibir_texto(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate:1.2});
}

texto_inicial();

function texto_inicial() {
    exibir_texto('h1', 'Jogo do nº secreto');
    exibir_texto('p', 'Digite um nº de 1 a 10.');
}

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numero_secreto) {
        exibir_texto('h1', 'Parabéns!');

        let palavra_tentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let qnt_tentativas = `Você descobriu com ${tentativas} ${palavra_tentativa}`;

        exibir_texto('p', qnt_tentativas);

        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
        if (chute > numero_secreto) {
            exibir_texto('p', 'o nº é menor!');
        }
        else {
            exibir_texto('p', 'o nº é maior!');
        }
        tentativas++;
        limpar_chute();
    }
}

function gerar_num_aleatorio() {
    let numero_escolhido = parseInt(Math.random() *numero_limite +1);
    let qnt_de_numeros = lista_n_sorteado.length;

    if (qnt_de_numeros == numero_limite) {
        lista_n_sorteado = [];
    }
    if (lista_n_sorteado.includes(numero_escolhido)) {
        return gerar_num_aleatorio();
    } else {
        lista_n_sorteado.push(numero_escolhido);
        console.log(lista_n_sorteado)
        return numero_escolhido;
    }
}

function limpar_chute() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciar_jogo() {
    numero_secreto = gerar_num_aleatorio;
    limpar_chute();
    tentativas = 1;
    texto_inicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}