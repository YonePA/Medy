document.addEventListener("DOMContentLoaded", () => {

const questions = [
{ question: "Qual a principal função do cérebro?", options: ["Controlar movimentos", "Produzir hormônios", "Filtrar sangue", "Transportar oxigênio"], answer: 0 },
{ question: "Qual a célula principal do sistema nervoso?", options: ["Neurônio", "Glóbulo branco", "Hemácia", "Osteócito"], answer: 0 },
{ question: "Qual a função do cerebelo?", options: ["Equilíbrio e coordenação", "Produção de insulina", "Memória de longo prazo", "Filtração renal"], answer: 0 },
{ question: "Qual estrutura conecta os dois hemisférios cerebrais?", options: ["Corpo caloso", "Hipotálamo", "Medula espinhal", "Tronco encefálico"], answer: 0 },
{ question: "Qual a função do hipotálamo?", options: ["Regulação de funções vitais e hormonais", "Controle da visão", "Movimentos voluntários", "Produção de bile"], answer: 0 },
{ question: "Qual parte do neurônio recebe os estímulos?", options: ["Dendritos", "Axônio", "Corpo celular", "Mielina"], answer: 0 },
{ question: "Qual parte do neurônio transmite impulsos?", options: ["Axônio", "Dendrito", "Corpo celular", "Núcleo"], answer: 0 },
{ question: "O que é sinapse?", options: ["Conexão entre neurônios", "Divisão celular", "Transporte de sangue", "Armazenamento de energia"], answer: 0 },
{ question: "Qual neurotransmissor está relacionado ao prazer?", options: ["Dopamina", "Acetilcolina", "Serotonina", "GABA"], answer: 0 },
{ question: "Qual neurotransmissor está relacionado ao relaxamento?", options: ["GABA", "Dopamina", "Noradrenalina", "Acetilcolina"], answer: 0 },
{ question: "Qual a função da medula espinhal?", options: ["Transmitir impulsos entre corpo e cérebro", "Produzir hormônios", "Controlar a respiração", "Filtrar sangue"], answer: 0 },
{ question: "Qual sistema controla ações voluntárias?", options: ["Sistema nervoso somático", "Sistema nervoso autônomo", "Sistema límbico", "Sistema simpático"], answer: 0 },
{ question: "Qual sistema controla funções involuntárias?", options: ["Sistema nervoso autônomo", "Sistema somático", "Córtex cerebral", "Cerebelo"], answer: 0 },
{ question: "Qual subdivisão do autônomo prepara o corpo para ação?", options: ["Simpático", "Parassimpático", "Somático", "Límbico"], answer: 0 },
{ question: "Qual subdivisão do autônomo promove descanso e digestão?", options: ["Parassimpático", "Simpático", "Somático", "Córtex"], answer: 0 },
{ question: "Qual parte do cérebro está associada à memória?", options: ["Hipocampo", "Cerebelo", "Medula", "Bulbo"], answer: 0 },
{ question: "Qual lobo cerebral processa a visão?", options: ["Occipital", "Frontal", "Parietal", "Temporal"], answer: 0 },
{ question: "Qual lobo cerebral processa a audição?", options: ["Temporal", "Frontal", "Parietal", "Occipital"], answer: 0 },
{ question: "Qual lobo cerebral controla planejamento e raciocínio?", options: ["Frontal", "Occipital", "Temporal", "Parietal"], answer: 0 },
{ question: "Qual lobo cerebral processa sensações do corpo?", options: ["Parietal", "Frontal", "Temporal", "Occipital"], answer: 0 },
{ question: "Qual glia forma a bainha de mielina no SNC?", options: ["Oligodendrócitos", "Astrocitos", "Microglia", "Células de Schwann"], answer: 0 },
{ question: "Qual glia forma a mielina no SNP?", options: ["Células de Schwann", "Oligodendrócitos", "Astrocitos", "Microglia"], answer: 0 },
{ question: "Qual célula mantém o ambiente químico do neurônio?", options: ["Astrocitos", "Oligodendrócitos", "Microglia", "Neurônios"], answer: 0 },
{ question: "Qual célula atua como defesa do SNC?", options: ["Microglia", "Astrocitos", "Oligodendrócitos", "Schwann"], answer: 0 },
{ question: "Qual estrutura protege o cérebro de impactos?", options: ["Crânio", "Coluna vertebral", "Medula", "Meninges"], answer: 0 },
{ question: "Quais são as membranas que envolvem o SNC?", options: ["Meninges", "Pele", "Pericárdio", "Pleura"], answer: 0 },
{ question: "Qual líquido protege e nutre o SNC?", options: ["Líquido cerebrospinal", "Sangue", "Líquido sinovial", "Líquido intersticial"], answer: 0 },
{ question: "Onde se localiza o tronco encefálico?", options: ["Entre cérebro e medula", "Na medula espinhal", "No cerebelo", "No lobo frontal"], answer: 0 },
{ question: "Qual parte do tronco controla respiração e batimentos cardíacos?", options: ["Bulbo", "Ponte", "Mesencéfalo", "Cerebelo"], answer: 0 },
{ question: "Qual estrutura do tronco envia informações sensoriais ao cérebro?", options: ["Ponte", "Bulbo", "Mesencéfalo", "Hipotálamo"], answer: 0 },
{ question: "O que são nervos cranianos?", options: ["Nervos que saem do cérebro", "Nervos da medula", "Neurônios sensitivos da pele", "Sinapses químicas"], answer: 0 },
{ question: "O que são nervos espinhais?", options: ["Nervos que saem da medula", "Nervos do cérebro", "Neurônios da retina", "Axônios do cerebelo"], answer: 0 },
{ question: "Qual nervo craniano controla movimentos oculares?", options: ["Nervo oculomotor", "Vago", "Trigemio", "Facial"], answer: 0 },
{ question: "Qual nervo craniano controla músculos da face?", options: ["Facial", "Trigemio", "Hipoglosso", "Vago"], answer: 0 },
{ question: "Qual nervo craniano controla digestão e batimentos cardíacos?", options: ["Vago", "Facial", "Olftativo", "Trigemio"], answer: 0 },
{ question: "Qual é a unidade funcional do sistema nervoso?", options: ["Neurônio", "Osteócito", "Fibroblasto", "Glóbulo branco"], answer: 0 },
{ question: "Como se chama a parte do neurônio que contém o núcleo?", options: ["Corpo celular", "Axônio", "Dendrito", "Mielina"], answer: 0 },
{ question: "O que é potencial de ação?", options: ["Impulso elétrico do neurônio", "Produção de hormônio", "Contração muscular", "Atividade glial"], answer: 0 },
{ question: "Qual a velocidade aproximada do impulso nervoso?", options: ["até 120 m/s", "1 m/s", "10 km/h", "500 km/h"], answer: 0 },
{ question: "Qual a função da acetilcolina?", options: ["Contração muscular", "Memória", "Prazer", "Relaxamento"], answer: 0 },
{ question: "Qual a função da serotonina?", options: ["Humor e sono", "Movimento", "Pressão arterial", "Digestão"], answer: 0 },
{ question: "Qual área do cérebro é responsável pela linguagem?", options: ["Área de Broca", "Cerebelo", "Hipocampo", "Tronco"], answer: 0 },
{ question: "Qual área do cérebro compreende a compreensão da fala?", options: ["Área de Wernicke", "Córtex motor", "Hipotálamo", "Cerebelo"], answer: 0 },
{ question: "Qual nervo envia informações da retina para o cérebro?", options: ["Nervo óptico", "Nervo trigêmeo", "Nervo facial", "Nervo auditivo"], answer: 0 },
{ question: "Qual parte do cérebro controla reflexos automáticos?", options: ["Tronco encefálico", "Hipotálamo", "Cerebelo", "Córtex"], answer: 0 },
{ question: "O que é plasticidade neural?", options: ["Capacidade de reorganizar conexões", "Produção de mielina", "Transmissão de sangue", "Regeneração muscular"], answer: 0 },
{ question: "O que é reflexo?", options: ["Resposta automática a estímulo", "Aprendizado", "Movimento voluntário", "Processo hormonal"], answer: 0 },
{ question: "Qual substância envolve e isola os axônios?", options: ["Mielina", "Dendrito", "Astrocito", "Microglia"], answer: 0 },
{ question: "Qual a função do sistema límbico?", options: ["Emoções e memória", "Visão", "Equilíbrio", "Respiração"], answer: 0 },
{ question: "Qual estrutura é responsável pelo equilíbrio e postura?", options: ["Cerebelo", "Córtex", "Hipotálamo", "Bulbo"], answer: 0 },
{ question: "Qual sistema integra respostas rápidas a estímulos?", options: ["Reflexo", "Hormonal", "Digestivo", "Respiratório"], answer: 0 },
{ question: "Qual nervo craniano é responsável pelo olfato?", options: ["Olftativo", "Óptico", "Trigemio", "Facial"], answer: 0 },
{ question: "Qual nervo craniano é responsável pela audição?", options: ["Auditivo", "Olftativo", "Facial", "Hipoglosso"], answer: 0 },
{ question: "Qual nervo estimula músculos da língua?", options: ["Hipoglosso", "Trigemio", "Facial", "Vago"], answer: 0 },
{ question: "Qual sistema controla temperatura, fome e sede?", options: ["Hipotálamo", "Córtex", "Cerebelo", "Bulbo"], answer: 0 },
{ question: "Qual parte do SNC é essencial para consciência e atenção?", options: ["Córtex cerebral", "Hipotálamo", "Tronco", "Cerebelo"], answer: 0 },
{ question: "Qual sistema nervoso integra funções do corpo e cérebro?", options: ["Sistema nervoso central", "Sistema digestivo", "Sistema circulatório", "Sistema respiratório"], answer: 0 },
{ question: "Qual nervo controla movimentos voluntários do corpo?", options: ["Somático", "Autônomo", "Simpático", "Parassimpático"], answer: 0 },
{ question: "Qual nervo ativa resposta de fuga ou luta?", options: ["Simpático", "Parassimpático", "Somático", "Córtex"], answer: 0 },
{ question: "Qual nervo promove descanso e digestão?", options: ["Parassimpático", "Simpático", "Somático", "Hipotálamo"], answer: 0 }
];

let playerName = "";
let score = 0;
let currentQuestion = 0;
let selectedQuestions = [];
let timer;
let timeLeft = 20;

const startScreen = document.getElementById("startScreen");
const quizContainer = document.getElementById("quizContainer");
const resultContainer = document.getElementById("resultContainer");
const questionText = document.getElementById("questionText");
const answersDiv = document.getElementById("answers");
const timeLeftSpan = document.getElementById("timeLeft");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

document.getElementById("infoBtn").onclick = () => {
    document.getElementById("infoMessage").innerText = "Jogo desenvolvido para fins didáticos";
}

document.getElementById("startBtn").onclick = () => {
    const nameInput = document.getElementById("playerName").value.trim();
    if(!nameInput){
        alert("Qual seu nome?");
        return;
    }
    playerName = nameInput;
    startScreen.style.display = "none";
    quizContainer.style.display = "block";

    const questionCount = parseInt(document.getElementById("questionCount").value);
    selectedQuestions = shuffleArray(questions).slice(0, questionCount);

    timeLeft = parseInt(document.getElementById("timerSelect").value);
    showQuestion();
};

document.getElementById("restartBtn").onclick = () => {
    location.reload();
}

// =================== FUNÇÕES ===================
function showQuestion() {
    if(currentQuestion >= selectedQuestions.length){
        showResult();
        return;
    }

    const q = selectedQuestions[currentQuestion];
    questionText.innerText = q.question;

    const options = shuffleArray([...q.options]);
    answersDiv.innerHTML = "";
    options.forEach(option => {
        const btn = document.createElement("button");
        btn.className = "answer";
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option, q);
        answersDiv.appendChild(btn);
    });

    startTimer();
}

function checkAnswer(selectedOption, questionObj){
    stopTimer();
    const correctOption = questionObj.options[questionObj.answer];
    const soundEnabled = document.getElementById("soundToggle").checked;

    if(selectedOption === correctOption){
        score++;
        if(soundEnabled) correctSound.play();
    } else {
        if(soundEnabled) wrongSound.play();
        Array.from(answersDiv.children).forEach(btn => {
            if(btn.innerText === correctOption){
                btn.classList.add("wrong");
            }
        });
    }

    currentQuestion++;
    setTimeout(showQuestion, 1000);
}

function showResult(){
    quizContainer.style.display = "none";
    resultContainer.style.display = "block";
    const errors = selectedQuestions.length - score;
    document.getElementById("score").innerText = `${playerName}, você acertou ${score} e errou ${errors}. Deseja ser desafiado novamente?`;
}

// =================== AUXILIARES ===================
function shuffleArray(array){
    return array.sort(() => Math.random() - 0.5);
}

function startTimer(){
    timeLeftSpan.innerText = timeLeft;
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timeLeftSpan.innerText = timeLeft;
        if(timeLeft <= 0){
            stopTimer();
            checkAnswer("", selectedQuestions[currentQuestion]);
        }
    }, 1000);
}

function stopTimer(){
    clearInterval(timer);
}

});
