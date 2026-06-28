// --- REJIM ALMASHTIRGICH (DARK/LIGHT MODE) ---
const themeBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
if(themeBtn) themeBtn.textContent = currentTheme === 'light' ? '🌙 Dark' : '☀️ Light';

if(themeBtn) {
    themeBtn.addEventListener('click', () => {
        let theme = document.documentElement.getAttribute('data-theme');
        let newTheme = theme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeBtn.textContent = newTheme === 'light' ? '🌙 Dark' : '☀️ Light';
    });
}

// ================= 1-SAHIFA O'YINLARI =================

// 1. Tic-Tac-Toe
let tttBoard = ['', '', '', '', '', '', '', '', ''];
let tttPlayer = 'X';
function makeTTTMove(index) {
    if (tttBoard[index] === '') {
        tttBoard[index] = tttPlayer;
        document.getElementsByClassName('ttt-cell')[index].textContent = tttPlayer;
        if (checkTTTWin()) {
            document.getElementById('ttt-status').textContent = tttPlayer + " yutdi! 🎉";
            resetTTT();
            return;
        }
        tttPlayer = tttPlayer === 'X' ? 'O' : 'X';
        document.getElementById('ttt-status').textContent = `Navbat: ${tttPlayer}`;
    }
}
function checkTTTWin() {
    const winPatterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
    return winPatterns.some(p => tttBoard[p[0]] && tttBoard[p[0]] === tttBoard[p[1]] && tttBoard[p[0]] === tttBoard[p[2]]);
}
function resetTTT() {
    tttBoard = ['', '', '', '', '', '', '', '', ''];
    setTimeout(() => {
        Array.from(document.getElementsByClassName('ttt-cell')).forEach(c => c.textContent = '');
        document.getElementById('ttt-status').textContent = "Navbat: X";
    }, 1500);
}

// 2. Memory Game
let memIcons = ['🍎', '🍌', '🍇', '🍒', '🍎', '🍌', '🍇', '🍒'];
let chosenCards = [], chosenCardIds = [];
function initMemory() {
    const grid = document.getElementById('mem-grid');
    if(!grid) return;
    grid.innerHTML = '';
    memIcons.sort(() => 0.5 - Math.random());
    for(let i=0; i<8; i++) {
        let card = document.createElement('div');
        card.className = 'mem-card';
        card.dataset.id = i;
        card.textContent = '?';
        card.addEventListener('click', flipCard);
        grid.appendChild(card);
    }
}
function flipCard() {
    let id = this.dataset.id;
    if(chosenCardIds.length < 2 && !chosenCardIds.includes(id)) {
        this.textContent = memIcons[id];
        this.classList.add('flipped');
        chosenCards.push(memIcons[id]);
        chosenCardIds.push(id);
        if(chosenCards.length === 2) setTimeout(checkMatch, 600);
    }
}
function checkMatch() {
    let cards = document.getElementsByClassName('mem-card');
    if(chosenCards[0] === chosenCards[1]) {
        cards[chosenCardIds[0]].style.visibility = 'hidden';
        cards[chosenCardIds[1]].style.visibility = 'hidden';
    } else {
        cards[chosenCardIds[0]].textContent = '?';
        cards[chosenCardIds[1]].textContent = '?';
        cards[chosenCardIds[0]].classList.remove('flipped');
        cards[chosenCardIds[1]].classList.remove('flipped');
    }
    chosenCards = []; chosenCardIds = [];
}

// 3. Rock Paper Scissors
function playRPS(user) {
    const items = ['tosh', 'qaychi', 'qogoz'];
    const comp = items[Math.floor(Math.random() * 3)];
    let res = user === comp ? "Durrang!" : 
              ((user==='tosh' && comp==='qaychi') || (user==='qaychi' && comp==='qogoz') || (user==='qogoz' && comp==='tosh')) 
              ? "Siz yutdingiz! 🎉" : "Kompyuter yutdi! 🤖";
    document.getElementById('rps-res').textContent = `Siz: ${user} | Bot: ${comp}. ${res}`;
}

// 4. Guess Number
let secNum = Math.floor(Math.random() * 20) + 1;
function guessNum() {
    let input = document.getElementById('guess-in').value;
    let text = document.getElementById('guess-res');
    if(input == secNum) {
        text.textContent = "To'g'ri topdingiz! 🎯 Yangilandi.";
        secNum = Math.floor(Math.random() * 20) + 1;
    } else {
        text.textContent = input < secNum ? "Kattaroq son ayting 📈" : "Kichikroq son ayting 📉";
    }
}

// ================= 2-SAHIFA O'YINLARI =================

// 5. Clicker
let clicks = 0;
function doClick() { clicks++; document.getElementById('click-count').textContent = clicks; }

// 6. Math Quiz
let num1, num2, ans;
function genMath() {
    num1 = Math.floor(Math.random() * 10) + 2;
    num2 = Math.floor(Math.random() * 10) + 2;
    ans = num1 * num2;
    if(document.getElementById('math-q')) document.getElementById('math-q').textContent = `${num1} * ${num2} = ?`;
}
function checkMath() {
    let userAns = document.getElementById('math-in').value;
    let res = document.getElementById('math-res');
    if(userAns == ans) { res.textContent = "To'g'ri! 🌟"; genMath(); document.getElementById('math-in').value = ''; }
    else res.textContent = "Xato, qayta urining ❌";
}

// 7. RGB Color Picker
let targetColor;
function genColor() {
    let r = Math.floor(Math.random()*256), g = Math.floor(Math.random()*256), b = Math.floor(Math.random()*256);
    targetColor = `rgb(${r}, ${g}, ${b})`;
    if(document.getElementById('color-box')) document.getElementById('color-box').style.backgroundColor = targetColor;
    let options = [targetColor, `rgb(${g},${r},${b})`, `rgb(${b},${g},${r})`].sort(() => 0.5-Math.random());
    for(let i=1; i<=3; i++) {
        let btn = document.getElementById('c-btn'+i);
        if(btn) {
            btn.textContent = options[i-1];
            btn.onclick = function() {
                document.getElementById('color-res').textContent = options[i-1] === targetColor ? "To'g'ri! 🎨" : "Noto'g'ri! 😢";
                setTimeout(genColor, 1000);
            }
        }
    }
}

// ================= 3-SAHIFA O'YINLARI =================

// 8. Typing Game
const words = ["dasturchi", "nizom", "kompyuter", "internet", "ustoz", "telefon", "klaviatura"];
let targetWord = "";
function genWord() {
    targetWord = words[Math.floor(Math.random()*words.length)];
    if(document.getElementById('target-word')) document.getElementById('target-word').textContent = targetWord;
}
function checkWord() {
    let input = document.getElementById('word-in').value;
    if(input.trim().toLowerCase() === targetWord) {
        document.getElementById('word-res').textContent = "Ajoyib! 🔥";
        document.getElementById('word-in').value = '';
        genWord();
    }
}

// 9. Reaction Time
let startTime, timeoutId;
function startReaction() {
    let area = document.getElementById('react-box');
    if(!area) return;
    area.textContent = "Kuting..."; area.style.backgroundColor = "red";
    timeoutId = setTimeout(() => {
        area.textContent = "BOSING!!!"; area.style.backgroundColor = "green";
        startTime = Date.now();
    }, Math.floor(Math.random() * 3000) + 1500);
}
function triggerClick() {
    let area = document.getElementById('react-box');
    if(area.style.backgroundColor === "green") {
        document.getElementById('react-res').textContent = `Tezlik: ${Date.now() - startTime} ms`;
        area.style.backgroundColor = "transparent"; area.textContent = "Boshlash";
    } else if(area.style.backgroundColor === "red") {
        clearTimeout(timeoutId); area.textContent = "Erta bosdingiz!"; area.style.backgroundColor = "transparent";
    }
}

// 10. Coin Flip
function flipCoin() {
    document.getElementById('coin-res').textContent = `Natija: ${Math.random() < 0.5 ? "Burgut (Obyekt) 🦅" : "Panjara (Raqam) 🪙"}`;
}

// Barcha o'yinlarni ishga tushirish
window.onload = function() {
    initMemory(); genMath(); genColor(); genWord();
}