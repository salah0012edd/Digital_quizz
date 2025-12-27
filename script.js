// Hardcoded questions (fallback/seed data)
const defaultQuestions = [
    {
        question: "Quel est le composant central qui exécute les instructions d’un programme ?",
        answers: [
            { text: "Mémoire RAM", correct: false },
            { text: "Disque dur", correct: false },
            { text: "Carte mère", correct: false },
            { text: "Processeur", correct: true }
        ]
    },
    {
        question: "Quelle mémoire perd son contenu à l’extinction de l’ordinateur ?",
        answers: [
            { text: "ROM", correct: false },
            { text: "Mémoire cache", correct: false },
            { text: "RAM", correct: true },
            { text: "BIOS", correct: false }
        ]
    },
    {
        question: "Quel périphérique est exclusivement un périphérique de sortie ?",
        answers: [
            { text: "Clavier", correct: false },
            { text: "Disque SSD", correct: false },
            { text: "Écran", correct: true },
            { text: "Souris", correct: false }
        ]
    },
    {
        question: "L’architecture de base des ordinateurs modernes s’appelle :",
        answers: [
            { text: "Architecture Harvard", correct: false },
            { text: "Architecture de Turing", correct: false },
            { text: "Architecture de Babbage", correct: false },
            { text: "Architecture de Von Neumann", correct: true }
        ]
    },
    {
        question: "Dans l’architecture de Von Neumann, quelle unité effectue les opérations arithmétiques ?",
        answers: [
            { text: "Unité de contrôle (UC)", correct: false },
            { text: "Mémoire centrale", correct: false },
            { text: "Unité arithmétique et logique (UAL)", correct: true },
            { text: "Bus de données", correct: false }
        ]
    },
    {
        question: "Combien de bits composent un octet ?",
        answers: [
            { text: "4", correct: false },
            { text: "8", correct: true },
            { text: "16", correct: false },
            { text: "32", correct: false }
        ]
    },
    {
        question: "Quelle est la valeur décimale de l’entier binaire 1011 ?",
        answers: [
            { text: "9", correct: false },
            { text: "10", correct: false },
            { text: "11", correct: true },
            { text: "13", correct: false }
        ]
    },
    {
        question: "Quelle est la représentation binaire du nombre décimal 25 ?",
        answers: [
            { text: "10011", correct: false },
            { text: "11001", correct: true },
            { text: "11101", correct: false },
            { text: "10101", correct: false }
        ]
    },
    {
        question: "En notation complément à 2 sur 4 bits, comment code-t-on –5 ?",
        answers: [
            { text: "1101", correct: false },
            { text: "1011", correct: true },
            { text: "0101", correct: false },
            { text: "1010", correct: false }
        ]
    },
    {
        question: "Quel système de numération utilise les symboles de 0 à 7 ?",
        answers: [
            { text: "Binaire", correct: false },
            { text: "Hexadécimal", correct: false },
            { text: "Octal", correct: true },
            { text: "Décimal", correct: false }
        ]
    },
    {
        question: "Quel est le résultat de l’addition binaire 1101 + 1011 ?",
        answers: [
            { text: "10000", correct: false },
            { text: "11000", correct: true },
            { text: "10100", correct: false },
            { text: "11110", correct: false }
        ]
    },
    {
        question: "Dans la norme IEEE 754 simple précision, combien de bits sont réservés à la mantisse ?",
        answers: [
            { text: "8", correct: false },
            { text: "23", correct: true },
            { text: "32", correct: false },
            { text: "52", correct: false }
        ]
    },
    {
        question: "Quel encodage attribue un octet à chaque caractère (lettres, chiffres, symboles) ?",
        answers: [
            { text: "Unicode", correct: false },
            { text: "UTF-8", correct: false },
            { text: "ASCII", correct: true },
            { text: "Base64", correct: false }
        ]
    },
    {
        question: "Quel langage permet de structurer le contenu d’une page web ?",
        answers: [
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: false },
            { text: "PHP", correct: false },
            { text: "HTML", correct: true }
        ]
    },
    {
        question: "Quelle balise HTML définit un lien hypertexte ?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<href>", correct: false },
            { text: "<a>", correct: true },
            { text: "<url>", correct: false }
        ]
    },
    {
        question: "Quelle balise HTML insère une image ?",
        answers: [
            { text: "<img>", correct: true },
            { text: "<picture>", correct: false },
            { text: "<figure>", correct: false },
            { text: "<graphic>", correct: false }
        ]
    },
    {
        question: "Quel attribut de la balise <a> indique la destination du lien ?",
        answers: [
            { text: "src", correct: false },
            { text: "link", correct: false },
            { text: "target", correct: false },
            { text: "href", correct: true }
        ]
    },
    {
        question: "En CSS, comment sélectionne-t-on un élément par son identifiant ?",
        answers: [
            { text: ".nom", correct: false },
            { text: "#nom", correct: true },
            { text: "nom", correct: false },
            { text: "@nom", correct: false }
        ]
    },
    {
        question: "Quel sélecteur CSS s’applique à tous les éléments de la page ?",
        answers: [
            { text: "all", correct: false },
            { text: "*", correct: true },
            { text: "body", correct: false },
            { text: ".", correct: false }
        ]
    },
    {
        question: "Quel langage permet d’ajouter de l’interactivité côté client dans une page web ?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true }
        ]
    },
    {
        question: "Qu’est-ce qu’une URL ?",
        answers: [
            { text: "Un protocole de transfert de fichiers", correct: false },
            { text: "Une adresse de ressource sur le web", correct: true },
            { text: "Un serveur de noms de domaine", correct: false },
            { text: "Un langage de programmation", correct: false }
        ]
    },
    {
        question: "Quel protocole est utilisé pour transférer des pages web ?",
        answers: [
            { text: "FTP", correct: false },
            { text: "SMTP", correct: false },
            { text: "HTTP", correct: true },
            { text: "TCP", correct: false }
        ]
    },
    {
        question: "Que signifie l’acronyme DNS ?",
        answers: [
            { text: "Dynamic Name Server", correct: false },
            { text: "Domain Name System", correct: true },
            { text: "Data Naming Service", correct: false },
            { text: "Digital Network System", correct: false }
        ]
    },
    {
        question: "Quel protocole convertit un nom de domaine en adresse IP ?",
        answers: [
            { text: "HTTP", correct: false },
            { text: "FTP", correct: false },
            { text: "DNS", correct: true },
            { text: "TCP", correct: false }
        ]
    },
    {
        question: "Quelle commande permet de connaître l’adresse IP de sa machine sous Windows ?",
        answers: [
            { text: "ping", correct: false },
            { text: "netstat", correct: false },
            { text: "ipconfig", correct: true },
            { text: "ifconfig", correct: false }
        ]
    },
    {
        question: "Quelle topologie réseau est la moins vulnérable à une rupture de câble ?",
        answers: [
            { text: "Bus", correct: false },
            { text: "Anneau", correct: false },
            { text: "Étoile", correct: true },
            { text: "Maillée", correct: false }
        ]
    },
    {
        question: "Quel équipement centralise les connexions dans une topologie en étoile ?",
        answers: [
            { text: "Routeur", correct: false },
            { text: "Modem", correct: false },
            { text: "Switch", correct: true },
            { text: "Hub", correct: false }
        ]
    },
    {
        question: "Quel type de réseau couvre une ville entière ?",
        answers: [
            { text: "LAN", correct: false },
            { text: "PAN", correct: false },
            { text: "WAN", correct: false },
            { text: "MAN", correct: true }
        ]
    },
    {
        question: "Quelle classe d’adresse IP commence par le bit 110 ?",
        answers: [
            { text: "Classe A", correct: false },
            { text: "Classe B", correct: false },
            { text: "Classe C", correct: true },
            { text: "Classe D", correct: false }
        ]
    },
    {
        question: "Quelle plage d’adresses IPv4 est réservée aux réseaux privés en classe C ?",
        answers: [
            { text: "10.0.0.0 – 10.255.255.255", correct: false },
            { text: "172.16.0.0 – 172.31.255.255", correct: false },
            { text: "192.168.0.0 – 192.168.255.255", correct: true },
            { text: "169.254.0.0 – 169.254.255.255", correct: false }
        ]
    },
    {
        question: "Quelle adresse est privée ?",
        answers: [
            { text: "8.8.8.8", correct: false },
            { text: "192.168.1.10", correct: true },
            { text: "172.32.1.5", correct: false },
            { text: "203.0.113.1", correct: false }
        ]
    },
    {
        question: "Quel protocole gère l’acheminement des paquets entre réseaux ?",
        answers: [
            { text: "HTTP", correct: false },
            { text: "IP", correct: true },
            { text: "TCP", correct: false },
            { text: "UDP", correct: false }
        ]
    },
    {
        question: "Quel protocole garantit la livraison fiable des données ?",
        answers: [
            { text: "IP", correct: false },
            { text: "UDP", correct: false },
            { text: "HTTP", correct: false },
            { text: "TCP", correct: true }
        ]
    },
    {
        question: "Quel était le nom du premier réseau à l’origine d’Internet ?",
        answers: [
            { text: "NSFNET", correct: false },
            { text: "MILNET", correct: false },
            { text: "ARPANET", correct: true },
            { text: "CYCLADES", correct: false }
        ]
    },
    {
        question: "Quelle année marque l’adoption officielle de TCP/IP ?",
        answers: [
            { text: "1969", correct: false },
            { text: "1973", correct: false },
            { text: "1983", correct: true },
            { text: "1991", correct: false }
        ]
    },
    {
        question: "Quel composant contient le BIOS et la pile CMOS ?",
        answers: [
            { text: "Processeur", correct: false },
            { text: "Disque dur", correct: false },
            { text: "Carte mère", correct: true },
            { text: "Alimentation", correct: false }
        ]
    },
    {
        question: "Quel est le rôle principal du BIOS ?",
        answers: [
            { text: "Gérer les fichiers utilisateur", correct: false },
            { text: "Installer les logiciels", correct: false },
            { text: "Initialiser le matériel et charger l’OS", correct: true },
            { text: "Traduire les requêtes web", correct: false }
        ]
    },
    {
        question: "Quel type de partition peut être amorçable ?",
        answers: [
            { text: "Partition étendue", correct: false },
            { text: "Partition logique", correct: false },
            { text: "Partition principale", correct: true },
            { text: "Partition de récupération", correct: false }
        ]
    },
    {
        question: "Quel est l’objectif du formatage logique ?",
        answers: [
            { text: "Effacer physiquement les plateaux du disque", correct: false },
            { text: "Créer un système de fichiers reconnu par l’OS", correct: true },
            { text: "Réparer les secteurs défectueux", correct: false },
            { text: "Chiffrer les données", correct: false }
        ]
    },
    {
        question: "Quel système d’exploitation est mono-utilisateur et mono-tâche à l’origine ?",
        answers: [
            { text: "Windows 95", correct: false },
            { text: "Linux", correct: false },
            { text: "MS-DOS", correct: true },
            { text: "macOS", correct: false }
        ]
    },
    {
        question: "Quel OS a introduit le menu Démarrer ?",
        answers: [
            { text: "Windows 1.0", correct: false },
            { text: "Windows 3.1", correct: false },
            { text: "Windows 95", correct: true },
            { text: "Windows XP", correct: false }
        ]
    },
    {
        question: "Quel composant traduit les commandes de l’OS en instructions pour un périphérique ?",
        answers: [
            { text: "Noyau", correct: false },
            { text: "API", correct: false },
            { text: "Pilote (driver)", correct: true },
            { text: "Registre", correct: false }
        ]
    },
    {
        question: "Qu’est-ce un processus ?",
        answers: [
            { text: "Un fichier exécutable", correct: false },
            { text: "Un programme en cours d’exécution", correct: true },
            { text: "Une erreur système", correct: false },
            { text: "Une unité de stockage", correct: false }
        ]
    },
    {
        question: "Quelle extension correspond à un document Word moderne ?",
        answers: [
            { text: ".doc", correct: false },
            { text: ".txt", correct: false },
            { text: ".docx", correct: true },
            { text: ".rtf", correct: false }
        ]
    },
    {
        question: "Quelle extension désigne un fichier compressé ?",
        answers: [
            { text: ".exe", correct: false },
            { text: ".pdf", correct: false },
            { text: ".zip", correct: true },
            { text: ".mp3", correct: false }
        ]
    },
    {
        question: "Dans HTML5, quelle balise définit une entête de page ?",
        answers: [
            { text: "<head>", correct: false },
            { text: "<header>", correct: true },
            { text: "<top>", correct: false },
            { text: "<title>", correct: false }
        ]
    },
    {
        question: "Quel élément HTML est inline (n’entraîne pas de retour à la ligne) ?",
        answers: [
            { text: "<div>", correct: false },
            { text: "<p>", correct: false },
            { text: "<span>", correct: true },
            { text: "<h1>", correct: false }
        ]
    },
    {
        question: "Quel élément HTML est auto-fermant ?",
        answers: [
            { text: "<p>", correct: false },
            { text: "<a>", correct: false },
            { text: "<br>", correct: true },
            { text: "<div>", correct: false }
        ]
    },
    {
        question: "Quel attribut dans <img> est obligatoire ?",
        answers: [
            { text: "alt", correct: true },
            { text: "title", correct: false },
            { text: "class", correct: false },
            { text: "style", correct: false }
        ]
    },
    {
        question: "Quel protocole est sans état ?",
        answers: [
            { text: "FTP", correct: false },
            { text: "SMTP", correct: false },
            { text: "HTTP", correct: true },
            { text: "TCP", correct: false }
        ]
    },
    {
        question: "Quel est le but principal d’une sauvegarde ?",
        answers: [
            { text: "Accélérer l’ordinateur", correct: false },
            { text: "Mettre à jour les pilotes", correct: false },
            { text: "Restaurer les données en cas de perte", correct: true },
            { text: "Formater le disque", correct: false }
        ]
    },
    {
        question: "Quel langage permet de séparer contenu et mise en forme d’une page web ?",
        answers: [
            { text: "HTML", correct: false },
            { text: "JavaScript", correct: false },
            { text: "XML", correct: false },
            { text: "CSS", correct: true }
        ]
    }
];

// Current Version of Data
const DATA_VERSION = "v_custom_02";

// Helper to get questions
function getStoredQuestions() {
    // Check version
    const storedVersion = localStorage.getItem('quizDataVersion');

    // If version mismatch or no data, re-seed
    if (storedVersion !== DATA_VERSION) {
        localStorage.setItem('quizQuestions', JSON.stringify(defaultQuestions));
        localStorage.setItem('quizDataVersion', DATA_VERSION);
        return defaultQuestions;
    }

    const stored = localStorage.getItem('quizQuestions');
    if (stored) {
        return JSON.parse(stored);
    }

    // Fallback
    localStorage.setItem('quizQuestions', JSON.stringify(defaultQuestions));
    localStorage.setItem('quizDataVersion', DATA_VERSION);
    return defaultQuestions;
}

class QuizApp {
    constructor() {
        this.homeScreen = document.getElementById('home-screen');
        this.quizScreen = document.getElementById('quiz-screen');
        this.resultsScreen = document.getElementById('results-screen');
        this.questionElement = document.getElementById('question');
        this.answerButtons = document.getElementById('answer-buttons');
        this.timeElement = document.getElementById('time');
        this.progressBar = document.getElementById('progress-bar');
        this.currentQuestionElement = document.getElementById('current-question');

        // Results/Analysis Elements
        this.correctAnswersEl = document.getElementById('correct-answers');
        this.incorrectAnswersEl = document.getElementById('incorrect-answers');
        this.scoreEl = document.getElementById('score');
        this.progressMessageEl = document.getElementById('progress-message');
        this.analysisContainer = document.getElementById('analysis-container');
        this.toggleAnalysisBtn = document.getElementById('toggle-analysis-btn');

        this.currentQuestionIndex = 0;
        this.score = 0; // Raw count of correct answers
        this.timer = null;
        this.timeLeft = 0;
        this.selectedQuestions = []; // The subset for this run
        this.userAnswers = []; // Store { question, userAnswer, correctAnswer, isCorrect }

        this.init();
    }

    init() {
        document.getElementById('start-btn').addEventListener('click', () => this.startQuiz());
        document.getElementById('restart-btn').addEventListener('click', () => {
            this.resultsScreen.classList.remove('active');
            this.homeScreen.classList.add('active');
        });

        if (this.toggleAnalysisBtn) {
            this.toggleAnalysisBtn.addEventListener('click', () => {
                const isHidden = this.analysisContainer.style.display === 'none';
                this.analysisContainer.style.display = isHidden ? 'block' : 'none';
                this.toggleAnalysisBtn.innerHTML = isHidden ?
                    '<i class="fas fa-chevron-up"></i> Hide Analysis' :
                    '<i class="fas fa-list"></i> View Detailed Analysis';
            });
        }
    }

    startQuiz() {
        const allQuestions = getStoredQuestions();

        if (allQuestions.length === 0) {
            alert("No questions found! Please go to Manage Questions and add some.");
            return;
        }

        // Shuffle and use 30 questions
        this.selectedQuestions = [...allQuestions]
            .sort(() => Math.random() - 0.5)
            .slice(0, 30);

        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];

        this.homeScreen.classList.remove('active');
        this.quizScreen.classList.add('active');

        this.showQuestion();
    }

    showQuestion() {
        this.resetState();
        const question = this.selectedQuestions[this.currentQuestionIndex];

        this.currentQuestionElement.textContent = this.currentQuestionIndex + 1;
        // Update progress bar based on total SELECTED questions, not always 20
        const total = this.selectedQuestions.length;
        this.progressBar.style.width = `${((this.currentQuestionIndex) / total) * 100}%`;

        // Update "Question X/Y" text
        const countDisplay = document.querySelector('.question-count');
        if (countDisplay) {
            countDisplay.innerHTML = `Question <span id="current-question">${this.currentQuestionIndex + 1}</span>/${total}`;
        }

        this.questionElement.textContent = question.question;

        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.textContent = answer.text;
            button.classList.add('answer-btn', 'btn');
            if (answer.correct) {
                button.dataset.correct = answer.correct;
            }
            button.dataset.index = index; // Store index for tracking
            button.addEventListener('click', (e) => this.selectAnswer(e, answer));
            this.answerButtons.appendChild(button);
        });

        this.startTimer();
    }

    resetState() {
        clearInterval(this.timer);
        this.timeElement.parentElement.classList.remove('danger'); // specific style removal if any
        while (this.answerButtons.firstChild) {
            this.answerButtons.removeChild(this.answerButtons.firstChild);
        }
    }

    startTimer() {
        this.timeLeft = 30;
        this.timeElement.textContent = this.timeLeft;

        this.timer = setInterval(() => {
            this.timeLeft--;
            this.timeElement.textContent = this.timeLeft;

            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                this.handleTimeOut();
            }
        }, 1000);
    }

    handleTimeOut() {
        // Record as wrong (null answer)
        this.recordAnswer(null, false);

        Array.from(this.answerButtons.children).forEach(button => {
            button.disabled = true;
            if (button.dataset.correct === 'true') {
                button.classList.add('correct');
            }
        });
        setTimeout(() => this.nextQuestion(), 1500);
    }

    selectAnswer(e, selectedAnswer) {
        clearInterval(this.timer);
        const selectedButton = e.target;
        const correct = selectedButton.dataset.correct === 'true';

        this.recordAnswer(selectedAnswer, correct);

        if (correct) {
            selectedButton.classList.add('correct');
            this.score++;
        } else {
            selectedButton.classList.add('wrong');
        }

        Array.from(this.answerButtons.children).forEach(button => {
            button.disabled = true; // disable all
            if (button.dataset.correct === 'true') {
                button.classList.add('correct'); // show correct one
            }
        });

        setTimeout(() => this.nextQuestion(), 1500);
    }

    recordAnswer(selectedAnswerObj, isCorrect) {
        const currentQ = this.selectedQuestions[this.currentQuestionIndex];
        const correctAnsObj = currentQ.answers.find(a => a.correct);

        this.userAnswers.push({
            question: currentQ.question,
            userAnswer: selectedAnswerObj ? selectedAnswerObj.text : "Time Out",
            correctAnswer: correctAnsObj.text,
            isCorrect: isCorrect
        });
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        if (this.currentQuestionIndex < this.selectedQuestions.length) {
            this.showQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.quizScreen.classList.remove('active');
        this.resultsScreen.classList.add('active');

        const total = this.selectedQuestions.length;
        const percentage = Math.round((this.score / total) * 100);

        this.correctAnswersEl.textContent = this.score;
        this.incorrectAnswersEl.textContent = total - this.score;
        this.scoreEl.textContent = percentage;

        this.saveAndCompareProgress(percentage);
        this.generateAnalysis();
    }

    saveAndCompareProgress(currentPercentage) {
        const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');

        let message = "First attempt! Keep going.";
        if (history.length > 0) {
            const lastScore = history[history.length - 1].score;
            if (currentPercentage > lastScore) {
                message = `Great job! You improved by ${currentPercentage - lastScore}% from last time.`;
            } else if (currentPercentage < lastScore) {
                message = `You dropped by ${lastScore - currentPercentage}% from last time. Keep practicing!`;
            } else {
                message = "Consistent performance. Same score as last time.";
            }
        }

        this.progressMessageEl.textContent = message;

        // Save headers
        history.push({
            date: new Date().toISOString(),
            score: currentPercentage,
            total: this.selectedQuestions.length,
            correct: this.score
        });
        localStorage.setItem('quizHistory', JSON.stringify(history));
    }

    generateAnalysis() {
        this.analysisContainer.innerHTML = '';
        this.analysisContainer.style.display = 'none'; // reset to hidden
        this.toggleAnalysisBtn.innerHTML = '<i class="fas fa-list"></i> View Detailed Analysis'; // reset button text

        this.userAnswers.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'analysis-item';
            div.style.padding = '1rem';
            div.style.marginBottom = '0.5rem';
            div.style.background = 'var(--surface)';
            div.style.borderLeft = item.isCorrect ? '4px solid var(--success)' : '4px solid var(--error)';
            div.style.borderRadius = '4px';

            div.innerHTML = `
                <p style="margin-bottom:0.5rem; font-weight:bold;">${index + 1}. ${item.question}</p>
                <div style="font-size:0.9rem; display:flex; gap:1rem; flex-wrap:wrap;">
                    <span style="color: ${item.isCorrect ? 'var(--success)' : 'var(--error)'}">
                        Your Answer: ${item.userAnswer}
                    </span>
                    ${!item.isCorrect ? `<span style="color: var(--success)">Correct Answer: ${item.correctAnswer}</span>` : ''}
                </div>
            `;
            this.analysisContainer.appendChild(div);
        });
    }
}

// Start the app
const app = new QuizApp();