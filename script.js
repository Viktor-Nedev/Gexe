// Data Models
const level0Data = [
    { word: 'klein', comp: 'kleiner' },
    { word: 'langsam', comp: 'langsamer' },
    { word: 'interessant', comp: 'interessanter' },
    { word: 'schlecht', comp: 'schlechter' },
    { word: 'alt', comp: "älter" },
    { word: 'gesund', comp: "gesünder" },
    { word: 'groß', comp: "größer" },
    { word: 'hoch', comp: "höher" },
    { word: 'gut', comp: 'besser' },
    { word: 'viel', comp: 'mehr' },
    { word: 'gern', comp: 'lieber' },
    { word: 'teuer', comp: 'teurer' }
];

// Confetti Effect
function launchConfetti() {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '9999';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const pieces = [];
    const colors = ['#f9e75c', '#ffb347', '#ff7f7f', '#cfe7ff', '#4ade80'];

    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * width,
            y: Math.random() * height - height,
            size: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 10 - 5
        });
    }

    function update() {
        ctx.clearRect(0, 0, width, height);
        pieces.forEach(p => {
            p.y += p.speed;
            p.rotation += p.rotationSpeed;
            if (p.y > height) p.y = -20;
            
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rotation * Math.PI / 180);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
            ctx.restore();
        });

        if (Date.now() < animationEnd) {
            requestAnimationFrame(update);
        } else {
            canvas.remove();
        }
    }
    update();
}

const level1Data = [
    { start: 'Ich trinke lieber Kaffee', end: 'als Tee.', id: 1 },
    { start: 'Meine Tochter liebe ich genauso sehr', end: 'wie meinen Sohn.', id: 2 },
    { start: 'Deutsch lernen macht so viel Spaß', end: 'wie surfen, eine Party machen, Sport treiben.', id: 3 },
    { start: 'Ich kann das genauso gut', end: 'wie du.', id: 4 },
    { start: 'Ich kenne den Sohn besser', end: 'als den Vater.', id: 5 },
    { start: 'Sie geht öfter ins Kino', end: 'als ins Theater.', id: 6 },
    { start: 'Sie sprechen fast so gut Deutsch', end: 'wie ein Deutscher.', id: 7 },
    { start: 'Der Film heute war besser', end: 'als der Film letzte Woche.', id: 8 }
];

const level2Data = [
    { text: 'Месут и Сами laufen <span class="placeholder">genauso</span> schnell.', isExample: true },
    { text: 'Марко läuft <span class="placeholder">schneller als</span> Месут и Сами.', isExample: true },
    { text: 'In meiner Tasse ist so viel Kaffee [wie] in deiner Tasse.', correct: 'wie' },
    { text: 'In Marias Tasse ist mehr Kaffee [als] in meiner und deiner Tasse.', correct: 'als' },
    { text: 'Lena schläft so lange [wie] Jonas.', correct: 'wie' },
    { text: 'Mia schläft länger [als] Lena und Jonas.', correct: 'als' },
    { text: 'In Frankfurt ist der Kirchturm so groß [wie] das Hochhaus.', correct: 'wie' },
    { text: 'Der Messeturm ist größer [als] der Kirchturm.', correct: 'als' }
];

const level3Data = [
    { q: 'Schmeckt dir mein Kuchen?', pre: 'Ja, ', post: ' als dein Pudding.', options: ['besser', 'lieber'], correct: 'besser' },
    { q: 'Möchtest du einen Kaffee?', pre: 'Ja, ', post: ' als einen Tee.', options: ['besser', 'lieber'], correct: 'lieber' },
    { q: 'Ist das Brötchen gut?', pre: 'Ja, ', post: ' als das Brot.', options: ['besser', 'lieber'], correct: 'besser' },
    { q: 'Trinkst du Saft?', pre: 'Ja, ', post: ' als Milch.', options: ['besser', 'lieber'], correct: 'lieber' },
    { q: 'Spielst du Tennis?', pre: 'Ja, ', post: ' als Fußball.', options: ['besser', 'lieber'], correct: 'lieber' },
    { q: 'Gefällt dir der Rock?', pre: 'Ja, ', post: ' als die Hose.', options: ['besser', 'lieber'], correct: 'besser' }
];

const level4Data = [
    {
        html: `Anna ist Sofias <input type="text" class="chat-input" data-ans="ältere, ältere"> Schwester und Leonie ist ihre Freundin. Leonie ist genauso alt wie Anna. Sie hat einen <input type="text" class="chat-input" data-ans="jüngeren"> Bruder und einen <input type="text" class="chat-input" data-ans="älteren"> Bruder.`
    },
    {
        html: `Max kauft lieber <input type="text" class="chat-input" data-ans="teure"> Sachen. Elena findet das nicht gut. Sie sagt: Die <input type="text" class="chat-input" data-ans="teureren"> Sachen sind oft nicht besser <input type="text" class="chat-input" data-ans="als"> die <input type="text" class="chat-input" data-ans="billigeren"> Sachen.`
    },
    {
        html: `Der <input type="text" class="chat-input" data-ans="ältere"> Bruder meines Vaters wohnt in Chicago, der <input type="text" class="chat-input" data-ans="jüngere"> Bruder wohnt in unserer Stadt.`
    }
];

// App State
let soundEnabled = true;
let currentLevelContext = null;

// Audio Context Setup
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

function playSound(type) {
    if (!soundEnabled) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    if (type === 'correct') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.1); // A5
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    }
}

// Reporter
const reporter = document.getElementById('reporter');
const reporterMsg = document.getElementById('reporter-msg');
function showFeedback(isCorrect, customMsg) {
    if (isCorrect) {
        playSound('correct');
        reporter.style.backgroundColor = '#166534';
        reporterMsg.textContent = customMsg || 'Bravo! Чудесна работа!';
    } else {
        playSound('wrong');
        reporter.style.backgroundColor = '#991b1b';
        reporterMsg.textContent = customMsg || 'Fast richtig, versuch\'s noch mal!';
    }
    
    reporter.classList.add('show');
    setTimeout(() => {
        reporter.classList.remove('show');
    }, 3000);
}

// Next Button Handler
document.querySelectorAll('.next-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const nextId = e.target.getAttribute('data-next');
        document.querySelector('.screen.active').classList.remove('active');
        
        if (nextId === 'end') {
            document.getElementById('end-screen').classList.add('active');
            updateProgress(100);
        } else {
            document.getElementById(`level-${nextId}`).classList.add('active');
            updateProgress(nextId * 20);
            if (nextId === '4') initLevel4();
        }
    });
});

function updateProgress(percent) {
    document.getElementById('progress-bar').style.width = `${percent}%`;
}
updateProgress(0);

// Sound Toggle
document.getElementById('sound-toggle').addEventListener('click', (e) => {
    soundEnabled = !soundEnabled;
    e.target.textContent = soundEnabled ? '🔊' : '🔇';
});

// Level Initialization
document.getElementById('start-btn').addEventListener('click', () => {
    document.querySelector('.screen.active').classList.remove('active');
    document.getElementById('level-0').classList.add('active');
    initLevel0();
});

// Shuffle Array
function shuffle(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex != 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

// ======== LEVEL 0: Warm-up ========
function initLevel0() {
    const container = document.getElementById('l0-cards');
    container.innerHTML = '';
    
    level0Data.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'adj-card';
        el.innerHTML = `
            <span>${item.word}</span>
            <input type="text" class="adj-input" data-idx="${index}" autocomplete="off">
        `;
        container.appendChild(el);
    });

    document.querySelector('.check-btn[data-level="0"]').onclick = function() {
        let allCorrect = true;
        document.querySelectorAll('#l0-cards .adj-input').forEach(input => {
            if(input.disabled) return;
            
            const idx = input.getAttribute('data-idx');
            const expected = level0Data[idx].comp.toLowerCase();
            const val = input.value.trim().toLowerCase();
            
            if (val === expected) {
                input.classList.add('correct-anim');
                input.disabled = true;
            } else {
                allCorrect = false;
                input.parentElement.classList.add('shake', 'incorrect-bg');
                setTimeout(() => input.parentElement.classList.remove('shake', 'incorrect-bg'), 400);
            }
        });
        
        if (allCorrect) {
            showFeedback(true);
            launchConfetti();
            this.classList.add('hidden');
            document.querySelector('#level-0 .next-btn').classList.remove('hidden');
            initLevel1(); // prepare next
        } else {
            showFeedback(false);
        }
    };
}

// ======== LEVEL 1: Matching ========
function initLevel1() {
    const leftCol = document.getElementById('l1-left');
    const rightCol = document.getElementById('l1-right');
    leftCol.innerHTML = ''; rightCol.innerHTML = '';
    
    const leftData = shuffle([...level1Data]);
    const rightData = shuffle([...level1Data]);
    
    let selectedLeft = null;
    let selectedRight = null;
    let matchedCount = 0;

    leftData.forEach(item => {
        const el = document.createElement('div');
        el.className = 'match-item l-item';
        el.textContent = item.start;
        el.dataset.id = item.id;
        el.onclick = () => {
            document.querySelectorAll('.l-item').forEach(i => i.classList.remove('selected'));
            el.classList.add('selected');
            selectedLeft = el;
            checkMatch();
        };
        leftCol.appendChild(el);
    });

    rightData.forEach(item => {
        const el = document.createElement('div');
        el.className = 'match-item r-item';
        el.textContent = item.end;
        el.dataset.id = item.id;
        el.onclick = () => {
            document.querySelectorAll('.r-item').forEach(i => i.classList.remove('selected'));
            el.classList.add('selected');
            selectedRight = el;
            checkMatch();
        };
        rightCol.appendChild(el);
    });

    function checkMatch() {
        if (selectedLeft && selectedRight) {
            if (selectedLeft.dataset.id === selectedRight.dataset.id) {
                // Match!
                selectedLeft.classList.add('matched', 'correct-anim');
                selectedRight.classList.add('matched', 'correct-anim');
                playSound('correct');
                selectedLeft = null;
                selectedRight = null;
                matchedCount++;
                if (matchedCount === level1Data.length) {
                    showFeedback(true, 'Блестящо! Всички са свързани!');
                    launchConfetti();
                    document.querySelector('#level-1 .next-btn').classList.remove('hidden');
                    initLevel2();
                }
            } else {
                // Wrong
                selectedLeft.classList.add('shake', 'incorrect-bg');
                selectedRight.classList.add('shake', 'incorrect-bg');
                playSound('wrong');
                setTimeout(() => {
                    selectedLeft.classList.remove('shake', 'incorrect-bg', 'selected');
                    selectedRight.classList.remove('shake', 'incorrect-bg', 'selected');
                    selectedLeft = null;
                    selectedRight = null;
                }, 500);
            }
        }
    }
}

// ======== LEVEL 2: Fill in ========
function initLevel2() {
    const container = document.getElementById('l2-sentences');
    container.innerHTML = '';
    
    level2Data.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'sentence-card' + (item.isExample ? ' example' : '');
        
        if (item.isExample) {
            el.innerHTML = item.text;
        } else {
            let selectHtml = `<select class="select-input" data-idx="${index}">
                <option value="">---</option>
                <option value="als">als</option>
                <option value="wie">wie</option>
                <option value="genauso">genauso</option>
            </select>`;
            el.innerHTML = item.text.replace('[wie]', selectHtml).replace('[als]', selectHtml);
        }
        
        container.appendChild(el);
    });

    document.querySelector('.check-btn[data-level="2"]').onclick = function() {
        let allCorrect = true;
        document.querySelectorAll('#l2-sentences .select-input').forEach(select => {
            if(select.disabled) return;
            const idx = select.getAttribute('data-idx');
            const expected = level2Data[idx].correct;
            const val = select.value;
            
            if (val === expected) {
                select.classList.add('correct-anim');
                select.disabled = true;
            } else {
                allCorrect = false;
                select.parentElement.classList.add('shake', 'incorrect-bg');
                setTimeout(() => select.parentElement.classList.remove('shake', 'incorrect-bg'), 400);
            }
        });
        
        if (allCorrect) {
            showFeedback(true);
            launchConfetti();
            this.classList.add('hidden');
            document.querySelector('#level-2 .next-btn').classList.remove('hidden');
            initLevel3();
        } else {
            showFeedback(false);
        }
    };
}

// ======== LEVEL 3: Dialogue ========
function initLevel3() {
    const container = document.getElementById('l3-dialogues');
    container.innerHTML = '';
    
    let answersCorrect = 0;

    level3Data.forEach((item, index) => {
        const el = document.createElement('div');
        el.className = 'dialogue-item';
        
        const qBubble = document.createElement('div');
        qBubble.className = 'bubble bubble-q';
        qBubble.textContent = item.q;
        
        const aBubble = document.createElement('div');
        aBubble.className = 'bubble bubble-a';
        
        const preSpan = document.createElement('span');
        preSpan.textContent = item.pre;
        aBubble.appendChild(preSpan);
        
        item.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.textContent = opt;
            btn.onclick = () => {
                if(btn.parentElement.classList.contains('locked')) return;
                
                if (opt === item.correct) {
                    btn.classList.add('selected');
                    btn.parentElement.classList.add('locked');
                    Array.from(btn.parentElement.children).forEach(child => {
                        if(child !== btn && child.tagName === 'BUTTON') child.style.display = 'none';
                    });
                    answersCorrect++;
                    playSound('correct');
                    if(answersCorrect === level3Data.length) {
                        showFeedback(true);
                        launchConfetti();
                        document.querySelector('#level-3 .next-btn').classList.remove('hidden');
                    }
                } else {
                    btn.parentElement.parentElement.classList.add('shake');
                    playSound('wrong');
                    setTimeout(() => btn.parentElement.parentElement.classList.remove('shake'), 400);
                }
            };
            aBubble.appendChild(btn);
        });
        
        const postSpan = document.createElement('span');
        postSpan.textContent = item.post;
        aBubble.appendChild(postSpan);
        
        el.appendChild(qBubble);
        el.appendChild(aBubble);
        container.appendChild(el);
    });
}

// ======== LEVEL 4: Chat ========
function initLevel4() {
    const container = document.getElementById('l4-chats');
    container.innerHTML = '';
    
    level4Data.forEach((item) => {
        const msg = document.createElement('div');
        msg.className = 'chat-msg';
        msg.innerHTML = item.html;
        container.appendChild(msg);
    });

    document.querySelector('.check-btn[data-level="4"]').onclick = function() {
        let allCorrect = true;
        document.querySelectorAll('#l4-chats .chat-input').forEach(input => {
            if(input.disabled) return;
            const expectedStr = input.getAttribute('data-ans').toLowerCase();
            const val = input.value.trim().toLowerCase();
            const expectedValid = expectedStr.split(',').map(s => s.trim());
            
            if (expectedValid.includes(val)) {
                input.classList.add('correct-anim');
                input.disabled = true;
            } else {
                allCorrect = false;
                input.classList.add('shake', 'incorrect-bg');
                setTimeout(() => input.classList.remove('shake', 'incorrect-bg'), 400);
            }
        });
        
        if (allCorrect) {
            showFeedback(true, 'Перфектно! Ти си истински граматически експерт!');
            launchConfetti();
            this.classList.add('hidden');
            document.querySelector('#level-4 .next-btn').classList.remove('hidden');
        } else {
            showFeedback(false);
        }
    };
}
