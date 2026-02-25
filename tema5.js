
let numeroSecreto;
let chances;
let jogoAtivo;

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 10) + 1;
    chances = 3;
    jogoAtivo = true;

    document.getElementById('mensagem').innerText = "O jogo começou! Qual o seu chute?";
    document.getElementById('tentativas-texto').innerText = "Chances restantes: 3";
    document.getElementById('btn-jogar').disabled = false;
    document.getElementById('chute').value = "";
    document.getElementById('chute').focus();
}
iniciarJogo();

function verificarChute() {
    if (!jogoAtivo) return;

    const campoChute = document.getElementById('chute');
    const msg = document.getElementById('mensagem');
    const txtChances = document.getElementById('tentativas-texto');
    
    const chute = parseInt(campoChute.value);

    if (isNaN(chute) || chute < 1 || chute > 10) {
        msg.innerText = "⚠️ Por favor, digite um número de 1 a 10.";
        return;
    }

    if (chute === numeroSecreto) {
        msg.innerText = `✅ ACERTOU! O número era ${numeroSecreto}.`;
        finalizar();
    } else {
        chances--;
        
        if (chances > 0) {
            const dica = chute > numeroSecreto ? "MENOR" : "MAIOR";
            msg.innerText = `❌ Errou! O número secreto é ${dica} que ${chute}.`;
            txtChances.innerText = `Chances restantes: ${chances}`;
        } else {
            msg.innerText = `💀 GAME OVER! O número era ${numeroSecreto}.`;
            txtChances.innerText = "Chances restantes: 0";
            finalizar();
        }
    }

    campoChute.value = ""; 
    campoChute.focus();    
}

function finalizar() {
    jogoAtivo = false;
    document.getElementById('btn-jogar').disabled = true;
}

function reiniciarJogo() {
    iniciarJogo();
}

document.getElementById('chute').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        verificarChute();
    }
});