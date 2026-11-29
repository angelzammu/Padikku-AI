
// ========================================
// PADIKKU AI - MAIN JAVASCRIPT
// ========================================


// ========================================
// 1. GET HTML ELEMENTS
// ========================================

const voiceButton = document.getElementById("voiceButton");
const dictionaryButton = document.getElementById("dictionaryButton");
const quizButton = document.getElementById("quizButton");
const wordsButton = document.getElementById("wordsButton");

const voiceSection = document.getElementById("voiceSection");
const dictionarySection = document.getElementById("dictionarySection");
const quizSection = document.getElementById("quizSection");
const wordsSection = document.getElementById("wordsSection");

const startVoiceButton = document.getElementById("startVoiceButton");
const voiceResult = document.getElementById("voiceResult");
const speakButton = document.getElementById("speakButton");

const dictionaryInput = document.getElementById("dictionaryInput");
const searchWordButton = document.getElementById("searchWordButton");
const dictionaryResult = document.getElementById("dictionaryResult");

const startQuizButton = document.getElementById("startQuizButton");
const quizResult = document.getElementById("quizResult");

const savedWordsContainer = document.getElementById("savedWords");


// ========================================
// 2. SECTION NAVIGATION
// ========================================

function openSection(section) {

    const sections = [
        voiceSection,
        dictionarySection,
        quizSection,
        wordsSection
    ];

    sections.forEach(item => {
        item.hidden = true;
    });

    section.hidden = false;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

voiceButton.addEventListener("click", () => {
    openSection(voiceSection);
});

dictionaryButton.addEventListener("click", () => {
    openSection(dictionarySection);
});

quizButton.addEventListener("click", () => {
    openSection(quizSection);
});

wordsButton.addEventListener("click", () => {
    displaySavedWords();
    openSection(wordsSection);
});


// ========================================
// 3. VOICE LEARNING
// ========================================

// Language selector

const languageSelect = document.createElement("select");

languageSelect.id = "voiceLanguage";

languageSelect.innerHTML = `
    <option value="ml-IN">Malayalam</option>
    <option value="en-IN">English</option>
`;

languageSelect.style.padding = "10px";
languageSelect.style.marginRight = "10px";
languageSelect.style.marginBottom = "15px";

startVoiceButton.before(languageSelect);


let currentAnswer = "";


// Generate simple educational explanations

function getAnswer(question) {

    const text = question.toLowerCase();

    if (
        text.includes("photosynthesis") ||
        text.includes("ഫോട്ടോസിന്തസിസ്") ||
        text.includes("പ്രകാശസംശ്ലേഷണം")
    ) {
        return "Photosynthesis is the process by which green plants use sunlight, water and carbon dioxide to make their food. മലയാളത്തിൽ, സസ്യങ്ങൾ സൂര്യപ്രകാശം, വെള്ളം, കാർബൺ ഡൈഓക്സൈഡ് എന്നിവ ഉപയോഗിച്ച് സ്വന്തം ആഹാരം നിർമ്മിക്കുന്ന പ്രക്രിയയാണിത്.";
    }

    if (
        text.includes("gravity") ||
        text.includes("ഗുരുത്വാകർഷണം")
    ) {
        return "Gravity is a force that pulls objects towards each other. It is why things fall towards the Earth. മലയാളത്തിൽ, വസ്തുക്കളെ ഭൂമിയിലേക്ക് ആകർഷിക്കുന്ന ബലമാണ് ഗുരുത്വാകർഷണം.";
    }

    if (
        text.includes("democracy") ||
        text.includes("ജനാധിപത്യം")
    ) {
        return "Democracy is a form of government in which people choose their leaders by voting. മലയാളത്തിൽ, ജനങ്ങൾ വോട്ട് ചെയ്ത് നേതാക്കളെ തിരഞ്ഞെടുക്കുന്ന ഭരണരീതിയാണ് ജനാധിപത്യം.";
    }

    if (
        text.includes("environment") ||
        text.includes("പരിസ്ഥിതി")
    ) {
        return "Environment means the surroundings in which living things exist. It includes air, water, land, plants and animals. മലയാളത്തിൽ, നമുക്ക് ചുറ്റുമുള്ള പ്രകൃതിയും സാഹചര്യങ്ങളുമാണ് പരിസ്ഥിതി.";
    }

    if (
        text.includes("computer") ||
        text.includes("കമ്പ്യൂട്ടർ")
    ) {
        return "A computer is an electronic device that processes information and performs tasks. മലയാളത്തിൽ, വിവരങ്ങൾ സ്വീകരിച്ച് അവ പ്രോസസ്സ് ചെയ്ത് ഫലങ്ങൾ നൽകുന്ന ഒരു ഇലക്ട്രോണിക് ഉപകരണമാണ് കമ്പ്യൂട്ടർ.";
    }

    if (
        text.includes("inflation") ||
        text.includes("പണപ്പെരുപ്പം")
    ) {
        return "Inflation is the increase in the general prices of goods and services over time. മലയാളത്തിൽ, സാധനങ്ങളുടെയും സേവനങ്ങളുടെയും വില പൊതുവെ ഉയരുന്നതിനെയാണ് പണപ്പെരുപ്പം എന്ന് പറയുന്നത്.";
    }

    return "That's a good question! This is a sample learning assistant. Currently, try asking about photosynthesis, gravity, democracy, environment, computer or inflation.";
}


// Start voice recognition

startVoiceButton.addEventListener("click", function () {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {

        voiceResult.textContent =
            "Speech recognition is not supported in this browser. Please try Google Chrome.";

        return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = languageSelect.value;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    speakButton.hidden = true;

    currentAnswer = "";

    voiceResult.textContent = "Listening... Speak now!";

    startVoiceButton.disabled = true;

    recognition.onresult = function (event) {

        const question = event.results[0][0].transcript;

        const answer = getAnswer(question);

        currentAnswer = answer;

        voiceResult.textContent = "";

        const questionText = document.createElement("p");

        questionText.textContent =
            "You asked: " + question;

        const answerText = document.createElement("p");

        answerText.textContent =
            "Padikku AI: " + answer;

        voiceResult.append(questionText, answerText);

        speakButton.hidden = false;
    };

    recognition.onerror = function (event) {

        voiceResult.textContent =
            "Unable to recognise your speech. Please check microphone permission and try again. Error: " +
            event.error;
    };

    recognition.onend = function () {

        startVoiceButton.disabled = false;
    };

    try {

        recognition.start();

    } catch (error) {

        voiceResult.textContent =
            "Please wait a moment and try again.";

        startVoiceButton.disabled = false;
    }

});


// Listen to the answer

speakButton.addEventListener("click", function () {

    if (!currentAnswer) {
        return;
    }

    if (!("speechSynthesis" in window)) {

        voiceResult.textContent +=
            " Speech playback is not supported in this browser.";

        return;
    }

    window.speechSynthesis.cancel();

    const speech =
        new SpeechSynthesisUtterance(currentAnswer);

    speech.lang = "en-IN";
    speech.rate = 0.9;

    window.speechSynthesis.speak(speech);

});


// ========================================
// 4. SMART DICTIONARY
// ========================================

const dictionary = {

    "abundant": {
        meaning: "Available in large quantities.",
        malayalam: "ധാരാളമായി ലഭ്യമായത്.",
        example: "The region has abundant natural resources."
    },

    "analyze": {
        meaning: "To examine something carefully.",
        malayalam: "ഒരു കാര്യം സൂക്ഷ്മമായി പരിശോധിക്കുക.",
        example: "Students analyze the information."
    },

    "democracy": {
        meaning: "A system where people elect their leaders.",
        malayalam: "ജനങ്ങൾ നേതാക്കളെ തിരഞ്ഞെടുക്കുന്ന ഭരണരീതി.",
        example: "India is the world's largest democracy."
    },

    "environment": {
        meaning: "The surroundings in which we live.",
        malayalam: "നാം ജീവിക്കുന്ന ചുറ്റുപാടുകൾ.",
        example: "We must protect our environment."
    },

    "significant": {
        meaning: "Important or meaningful.",
        malayalam: "പ്രധാനപ്പെട്ടത് അല്ലെങ്കിൽ അർത്ഥവത്തായത്.",
        example: "Education plays a significant role in society."
    },

    "resilient": {
        meaning: "Able to recover from difficulties.",
        malayalam: "പ്രതിസന്ധികളിൽ നിന്ന് തിരിച്ചുവരാൻ കഴിവുള്ളത്.",
        example: "Resilient people learn from challenges."
    },

    "curiosity": {
        meaning: "A strong desire to learn or know something.",
        malayalam: "പുതിയ കാര്യങ്ങൾ അറിയാനുള്ള ആഗ്രഹം.",
        example: "Curiosity helps students discover new ideas."
    },

    "photosynthesis": {
        meaning: "The process by which plants make their food using sunlight.",
        malayalam: "സസ്യങ്ങൾ സൂര്യപ്രകാശം ഉപയോഗിച്ച് ആഹാരം നിർമ്മിക്കുന്ന പ്രക്രിയ.",
        example: "Photosynthesis takes place in green plants."
    },

    "gravity": {
        meaning: "The force that attracts objects towards each other.",
        malayalam: "വസ്തുക്കളെ പരസ്പരം ആകർഷിക്കുന്ന ബലം.",
        example: "Gravity keeps us on the surface of the Earth."
    },

    "innovation": {
        meaning: "The introduction of new ideas or methods.",
        malayalam: "പുതിയ ആശയങ്ങളോ രീതികളോ അവതരിപ്പിക്കൽ.",
        example: "Innovation can improve education."
    },

    "essential": {
        meaning: "Absolutely necessary or very important.",
        malayalam: "അത്യാവശ്യമായ അല്ലെങ്കിൽ വളരെ പ്രധാനപ്പെട്ട.",
        example: "Water is essential for life."
    },

    "communication": {
        meaning: "The process of sharing information or ideas.",
        malayalam: "വിവരങ്ങളോ ആശയങ്ങളോ പങ്കുവെക്കുന്ന പ്രക്രിയ.",
        example: "Good communication helps students work together."
    },

    "diversity": {
        meaning: "The presence of different types of people or things.",
        malayalam: "വ്യത്യസ്ത തരത്തിലുള്ള ആളുകളുടെയോ കാര്യങ്ങളുടെയോ സാന്നിധ്യം.",
        example: "India is known for its cultural diversity."
    },

    "consequence": {
        meaning: "A result or effect of an action.",
        malayalam: "ഒരു പ്രവർത്തനത്തിന്റെ ഫലം അല്ലെങ്കിൽ പരിണതഫലം.",
        example: "Every action has a consequence."
    },

    "determination": {
        meaning: "The ability to continue trying despite difficulties.",
        malayalam: "പ്രതിസന്ധികൾക്കിടയിലും ശ്രമം തുടരാനുള്ള മനക്കരുത്ത്.",
        example: "Determination helps us achieve our goals."
    }

};


// Search dictionary

searchWordButton.addEventListener("click", searchWord);

dictionaryInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchWord();
    }

});


function searchWord() {

    const word =
        dictionaryInput.value.trim().toLowerCase();

    dictionaryResult.textContent = "";

    if (!word) {

        dictionaryResult.textContent =
            "Please enter an English word to search.";

        return;
    }

    const entry = dictionary[word];

    if (!entry) {

        dictionaryResult.textContent =
            "This sample dictionary does not have that word yet. Try abundant, resilient, curiosity, photosynthesis or innovation.";

        return;
    }

    const heading = document.createElement("h3");
    heading.textContent = word;

    const meaning = document.createElement("p");
    meaning.textContent = "Meaning: " + entry.meaning;

    const malayalam = document.createElement("p");
    malayalam.textContent = "Malayalam: " + entry.malayalam;

    const example = document.createElement("p");
    example.textContent = "Example: " + entry.example;

    const saveButton = document.createElement("button");

    saveButton.textContent =
        savedWords.includes(word) ? "⭐ Saved" : "⭐ Save Word";

    saveButton.disabled = savedWords.includes(word);

    saveButton.addEventListener("click", function () {

        saveWord(word);

        saveButton.textContent = "⭐ Saved";

        saveButton.disabled = true;

    });

    dictionaryResult.append(
        heading,
        meaning,
        malayalam,
        example,
        saveButton
    );

}


// ========================================
// 5. MY WORDS
// ========================================

// Load saved words from browser storage

let savedWords = [];

try {

    const storedWords =
        JSON.parse(localStorage.getItem("padikkuWords"));

    savedWords = Array.isArray(storedWords)
        ? storedWords
        : [];

} catch (error) {

    savedWords = [];

}


// Save a word

function saveWord(word) {

    if (savedWords.includes(word)) {
        return;
    }

    savedWords.push(word);

    localStorage.setItem(
        "padikkuWords",
        JSON.stringify(savedWords)
    );

    displaySavedWords();

}


// Display saved words

function displaySavedWords() {

    savedWordsContainer.textContent = "";

    if (savedWords.length === 0) {

        savedWordsContainer.textContent =
            "No saved words yet. Visit Smart Dictionary and save a new word!";

        return;
    }

    savedWords.forEach(word => {

        const item = document.createElement("div");

        item.style.marginBottom = "15px";

        const wordText = document.createElement("strong");

        wordText.textContent = word + " ";

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function () {

            savedWords = savedWords.filter(
                savedWord => savedWord !== word
            );

            localStorage.setItem(
                "padikkuWords",
                JSON.stringify(savedWords)
            );

            displaySavedWords();

        });

        item.append(wordText, removeButton);

        savedWordsContainer.appendChild(item);

    });

}


// ========================================
// 6. QUICK QUIZ
// ========================================

const quizQuestions = [

    {
        question: "What does 'Abundant' mean?",

        options: [
            "Very little",
            "Available in large quantities",
            "Unimportant"
        ],

        answer: "Available in large quantities"
    },

    {
        question: "What is the meaning of 'Resilient'?",

        options: [
            "Easily broken",
            "Able to recover from difficulties",
            "Very expensive"
        ],

        answer: "Able to recover from difficulties"
    },

    {
        question: "Which process allows plants to make their food?",

        options: [
            "Photosynthesis",
            "Gravity",
            "Democracy"
        ],

        answer: "Photosynthesis"
    }

];


let currentQuiz = 0;
let quizScore = 0;


// Start quiz

startQuizButton.addEventListener("click", startQuiz);


function startQuiz() {

    currentQuiz = 0;

    quizScore = 0;

    showQuestion();

}


// Display each question

function showQuestion() {

    quizResult.textContent = "";

    // Quiz completion

    if (currentQuiz >= quizQuestions.length) {

        const result = document.createElement("h3");

        result.textContent =
            "Quiz completed! Your score: " +
            quizScore + "/" + quizQuestions.length;

        const message = document.createElement("p");

        if (quizScore === quizQuestions.length) {

            message.textContent =
                "Excellent! You got all the answers correct!";

        } else if (quizScore >= 2) {

            message.textContent =
                "Great effort! Keep learning!";

        } else {

            message.textContent =
                "Good try! Practise and try again.";

        }

        const restart = document.createElement("button");

        restart.textContent = "Try Again";

        restart.addEventListener("click", startQuiz);

        quizResult.append(result, message, restart);

        return;
    }


    const item = quizQuestions[currentQuiz];

    const question = document.createElement("h3");

    question.textContent =
        (currentQuiz + 1) + ". " + item.question;

    quizResult.appendChild(question);


    // Feedback area

    const feedback = document.createElement("p");

    feedback.style.margin = "15px 0";

    quizResult.appendChild(feedback);


    // Next question button

    const nextButton = document.createElement("button");

    nextButton.textContent = "Next Question";

    nextButton.hidden = true;

    nextButton.addEventListener("click", function () {

        currentQuiz++;

        showQuestion();

    });


    // Answer options

    item.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.style.margin = "8px";

        button.addEventListener("click", function () {

            // Prevent answering more than once

            if (nextButton.hidden === false) {
                return;
            }


            // Check answer

            if (option === item.answer) {

                quizScore++;

                feedback.textContent =
                    "Correct! Well done! 🎉";

            } else {

                feedback.textContent =
                    "Not quite! Correct answer: " + item.answer;

            }


            // Disable answer options only

            quizResult.querySelectorAll("button").forEach(btn => {

                if (btn !== nextButton) {

                    btn.disabled = true;

                }

            });


            // Show next question button

            nextButton.hidden = false;

        });


        quizResult.appendChild(button);

    });


    quizResult.appendChild(nextButton);

}


// ========================================
// 7. INITIAL SETUP
// ========================================

displaySavedWords();

