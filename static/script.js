// Typing animation index
const subtitle = document.getElementById('subtitle')

if (subtitle) {
    const text = "We have MIRRORS of ourselves but what's our TRUE reflection?";
    let index = 0;

    function type() {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index++;
            setTimeout(type, 60);
        } else {
            const aboutBtn = document.querySelector('.about_link');
            if (aboutBtn) {
                aboutBtn.style.transition = "opacity 1s ease";
                aboutBtn.style.opacity = "0.6";
            }
        }
    }
    setTimeout(type, 1200);
}



// Floating particles
function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
    particle.style.animationDelay = (Math.random() * 5) + 's';
    particle.style.width = (Math.random() * 3 + 1) + 'px';
    particle.style.height = particle.style.width;
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 15000);
}

setInterval(createParticle, 600);

// ===== SHARED STATE (user answers collected across the flow) =====
let userName = ""; let userAge = "";

// ===== NAME QUESTION: type "What is your name?" then reveal input =====
function typeQuestion() {
    const question = document.getElementById('subtitle_Q');
    const questionText = "What is your name?";
    let questionIndex = 0;
    question.textContent = "";

    function innerType() {
        if (questionIndex < questionText.length) {
            question.textContent += questionText.charAt(questionIndex);
            questionIndex++;
            setTimeout(innerType, 60);
        } else {
            setTimeout(() => {
                document.getElementById('nameInput').style.opacity = "1";
                setTimeout(() => {
                    document.getElementById('enterBtn').style.display = "block";
                    setTimeout(() => {
                        document.getElementById('enterBtn').style.opacity = "1";
                    }, 100);
                }, 500);
            }, 300);
        }
    }
    innerType(); 
}




//Button function
function begin() {
    window.location.href='/question';
}

// ===== SAVE NAME: store name, show acknowledgement, move to age =====
function saveName() {
    userName = document.getElementById('nameInput').value;
    document.getElementById('Acknowledgement').style.opacity = "0";
    setTimeout(() => {
        document.getElementById('name_Section').style.display = "none";
        document.getElementById('Acknowledgement').style.display = "block";
        document.getElementById('Acknowledgement').style.opacity = "0";
        document.getElementById('Acknowledgement').innerHTML = `Nice to meet you, ${userName}! Let's begin our journey of self-discovery.`;
        setTimeout(() => {
            document.getElementById('Acknowledgement').style.opacity = "1";
            setTimeout(() => {
                document.getElementById('Acknowledgement').style.opacity = "0";
                setTimeout(() => {
                    document.getElementById('Acknowledgement').style.display = "none";
                    document.getElementById('age_section').style.display = "flex";
                    document.getElementById('age_section').style.opacity = "1";
                    typeAgeQuestion();
                }, 1500);
            }, 2500);
        }, 100);
    }, 1000);
}

// ===== AGE QUESTION: type "How old are you?" then reveal buttons =====
function typeAgeQuestion() {
    const question = document.getElementById('age_Q');
    const AgequestionText = "How old are you?";
    let AgequestionIndex = 0;
    question.textContent = "";

    function innerType() {
        if (AgequestionIndex < AgequestionText.length) {
            question.textContent += AgequestionText.charAt(AgequestionIndex);
            AgequestionIndex++;
            setTimeout(innerType, 60);
        } else {
            const buttons = document.querySelectorAll('#age_section button');
            buttons.forEach(( btn, i) => {
                setTimeout(() => {
                    btn.style.transition = "opacity 0.5s ease";
                    btn.style.opacity = "1";
                }, i * 500);  
            });  
        }
    }
    innerType();
}

// ===== AGE SELECTION: store age, move to life stage =====
function selectAge(age) {
    userAge = age;
    document.getElementById('age_section').style.opacity = "0";
    setTimeout(() => {
        document.getElementById('age_section').style.display = "none";
        document.getElementById('life_stage_section').style.display = "flex";
        document.getElementById('life_stage_section').style.opacity = "1";
        typeLifeStageQuestion();

    }, 1000);
}

// ===== LIFE STAGE QUESTION: type personalized prompt, then build buttons =====
function typeLifeStageQuestion() {
    const question = document.getElementById('life_stage_Q');
    const questionText = `${userName}, where are you in life right now?`;
    let questionIndex = 0;
    question.textContent = "";

    function innerType() {
        if (questionIndex < questionText.length) {
            question.textContent += questionText.charAt(questionIndex);
            questionIndex++;
            setTimeout(innerType, 60);
        } else {
            populateLifeStageButtons();
        }
    }
    innerType();
}

// ===== LIFE STAGE BUTTONS: choices depend on the selected age range =====
function populateLifeStageButtons() {
    const buttonsDiv = document.getElementById('life_stage_buttons');
    let stages = [];

    if (userAge === '18-29') {
        stages = ['Studying or in school', 'Looking for direction', 'Building a career', 'Starting a family', 'Something else'];
    } else if (userAge === '30-40') {
        stages = ['Building a career', 'Raising a family', 'Searching for purpose', 'Reinventing myself', 'Something else'];
    } else if (userAge === '41-50') {
        stages = ['Established and steady', 'Going through change', 'Helping others grow', 'Searching for meaning', 'Something else'];
    } else if (userAge === '51-60') {
        stages = ['Approaching a new chapter', 'Reflecting on my journey', 'Still building', 'Caring for loved ones', 'Something else'];
    } else if (userAge === '60+') {
        stages = ['Enjoying my season', 'Reflecting and sharing wisdom', 'Still discovering', 'Navigating change', 'Something else'];
    }

    buttonsDiv.innerHTML = '';
    stages.forEach(stage => {
        const btn = document.createElement('button');
        btn.textContent = stage;
        btn.onclick = () => selectLifeStage(stage);
        buttonsDiv.appendChild(btn);
    });

    const buttons = buttonsDiv.querySelectorAll('button');
    buttons.forEach(( btn, i) => {
        setTimeout(() => {
            btn.style.transition = "opacity 0.5s ease";
            btn.style.opacity = "1";
        }, i * 500);
    });
}

let userLifeStage = "";

// ===== LIFE STAGE SELECTION: branch to free-text or send to Claude =====
function selectLifeStage(stage) {
    userLifeStage = stage;
    document.getElementById('life_stage_section').style.opacity = "0";

    setTimeout(() => {
        document.getElementById('life_stage_section').style.display = "none";

        if (stage === 'Something else') {
            document.getElementById('something_else_section').style.display = "flex";
            document.getElementById('something_else_section').style.opacity = "1";
            typeSomethingElseQuestion();
        } else {
            sendToClaude();
        }
    }, 1000);
}

// ===== "SOMETHING ELSE" QUESTION: free-text prompt =====
function typeSomethingElseQuestion() {
    const question = document.getElementById('something_else_Q');
    const questionText = `Tell me where you are right now, ${userName}`;
    let questionIndex = 0;
    question.textContent = "";

    function innerType() {
        if (questionIndex < questionText.length) {
            question.textContent += questionText.charAt(questionIndex);
            questionIndex++;
            setTimeout(innerType, 60);
        } else {
            setTimeout(() => {
                document.getElementById('elseInput').style.opacity = "1";
                setTimeout(() => {
                    document.getElementById('elseBtn').style.display = "block";
                    document.getElementById('elseBtn').style.opacity = "1";
                }, 500);
            }, 300);
        }
    }
    innerType();
}

// ===== SUBMIT "SOMETHING ELSE": store free text, send to Claude =====
function submitSomethingElse() {
    userLifeStage = document.getElementById('elseInput').value;
    document.getElementById('something_else_section').style.opacity = "0";
    setTimeout(() => {
        document.getElementById('something_else_section').style.display = "none";
        sendToClaude();
    }, 1000);
}

// ===== SEND TO CLAUDE: POST answers to /get_followup, log the reply =====
function sendToClaude() {
    fetch('/get_followup', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({name: userName, age: userAge, life_stage: userLifeStage})
        })
        .then(response => response.json())
        .then(data => {
            console.log("Claude says:", data.question);
        });
}

// ===== KEYBOARD: let Enter submit the text inputs (Shift+Enter = new line) =====
document.addEventListener('DOMContentLoaded', function() {
    const nameBox = document.getElementById('nameInput');
    if (nameBox) {
        nameBox.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault(); // stop the textarea from adding a new line
                saveName();
            }
        });
    }

    const elseBox = document.getElementById('elseInput');
    if (elseBox) {
        elseBox.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault(); // stop the textarea from adding a new line
                submitSomethingElse();
            }
        });
    }
});

// ===== PAGE LOAD SEQUENCE (question.html): title -> "let's begin" -> name =====
window.onload = function() {
    if (document.getElementById('mirror_title')) {
        document.getElementById('mirror_title').style.opacity = "1";
        setTimeout(() => {
            document.getElementById('mirror_title').style.opacity = "0";
            setTimeout(() => {
                document.getElementById('mirror_title').style.display = "none";
                document.getElementById('lets_begin').style.display = "block";
                setTimeout(() => {
                    document.getElementById('lets_begin').style.opacity = "1";
                    setTimeout(() => {
                        document.getElementById('lets_begin').style.opacity = "0";
                        setTimeout(() => {
                            document.getElementById('lets_begin').style.display = "none";
                            document.getElementById('name_Section').style.display = "block";
                            typeQuestion();
                        }, 3000);
                    }, 6000);
                }, 100);
            }, 3000);
        }, 4000);
    }
};

// ===== ABOUT POPUP: open / close =====
function openAbout() {
    document.getElementById('about_popup').style.display = "flex";
}

function closeAbout() {
    document.getElementById('about_popup').style.display = "none";
}
