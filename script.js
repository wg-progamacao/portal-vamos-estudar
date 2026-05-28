// EXECUTA AO CARREGAR A PÁGINA: Resgata configurações de acessibilidade salvas
document.addEventListener("DOMContentLoaded", () => {
    const modoSalvo = localStorage.getItem("modoDaltonismo");
    if (modoSalvo && modoSalvo !== 'padrao') {
        document.body.classList.add(modoSalvo);
    }
});

// ALTERNAR DALTONISMO
function mudarDaltonismo(tipo) {
    document.body.classList.remove('protanopia', 'deuteranopia');
    if (tipo !== 'padrao') {
        document.body.classList.add(tipo);
        localStorage.setItem("modoDaltonismo", tipo);
    } else {
        localStorage.setItem("modoDaltonismo", 'padrao');
    }
}

// SÍNTESE DE VOZ (TEXT-TO-SPEECH)
function ouvirTexto() {
    const conteudoCard = document.querySelector('.card-duo').innerText;
    window.speechSynthesis.cancel(); 

    const emissorVoz = new SpeechSynthesisUtterance(conteudoCard);
    emissorVoz.lang = 'pt-BR';
    emissorVoz.rate = 1.0; 
    window.speechSynthesis.speak(emissorVoz);
}

// BOTÃO GERADOR DA HOME
function revelarSurpresa() {
    const input = document.getElementById('materia-input');
    const mensagem = document.getElementById('mensagem-revelada');
    if(!input || !mensagem) return;

    const materia = input.value.trim();
    if (materia === "") return;

    // Enviando o dado para o seu servidor Node.js
    fetch('/api/missao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ materia: materia })
    })
    .then(resposta => resposta.json())
    .then(dados => {
        mensagem.style.display = "block";
        mensagem.innerHTML = `<strong>${dados.mensagem}</strong>`;
        input.value = "";
    });
}

function verificarEnter(event) {
    if (event.key === "Enter") {
        revelarSurpresa();
    }
}