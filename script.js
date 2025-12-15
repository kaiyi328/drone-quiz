// 全域變數，用來記錄現在的狀態
let currentPool = [];     // 目前這個章節還沒做過的題目
let currentQuestion = null; // 現在正在做的這一題

// 1. 開始測驗 (當你點選章節按鈕時觸發)
function startQuiz(chapterKey) {
    // 從 questions.js 裡面的 database 取得該章節的所有題目
    // 我們使用 [... ] 是為了複製一份，不要改到原始題庫
    const chapterData = database[chapterKey];

    if (!chapterData || chapterData.length === 0) {
        alert("這個章節目前沒有題目！");
        return;
    }

    // 將題目放入 currentPool
    currentPool = [...chapterData];

    // 設定標題
    const titles = {
        'chapter1': '第一章 民用航空法',
        'chapter2': '第二章 基礎飛行原理',
        'chapter3': '第三章 氣象',
        'chapter4': '第四章 緊急處置與飛行決策'
    };
    document.getElementById('chapter-title').innerText = titles[chapterKey];

    // 切換畫面：隱藏選單，顯示答題區
    document.getElementById('menu-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';

    // 直接開始第一題
    nextQuestion();
}

// 2. 顯示下一題 (隨機抽選)
function nextQuestion() {
    // 隱藏控制區(下一題按鈕)
    document.getElementById('control-area').style.display = 'none';
    
    // 清空選項區
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    // 檢查是否還有題目
    if (currentPool.length === 0) {
        alert("恭喜！這個章節的題目已經全部練習完畢！");
        showMenu();
        return;
    }

    // 更新剩餘題數
    document.getElementById('progress').innerText = `剩餘題數: ${currentPool.length}`;

    // --- 隨機抽選核心邏輯 ---
    // 產生一個 0 到 (剩餘題數-1) 的隨機數字
    const randomIndex = Math.floor(Math.random() * currentPool.length);
    // 取出題目
    currentQuestion = currentPool[randomIndex];
    // 從池子裡移除這題，避免重複出現
    currentPool.splice(randomIndex, 1);

    // 顯示題目文字
    document.getElementById('question-text').innerText = currentQuestion.q;

    // 產生四個選項按鈕
    currentQuestion.o.forEach((optionText, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        // 在選項前加上 (A), (B) 等
        const labels = ["(A)", "(B)", "(C)", "(D)"];
        btn.innerText = labels[index] + " " + optionText;
        
        // 設定點擊事件：傳入 "點了第幾個" 和 "按鈕本身"
        btn.onclick = () => checkAnswer(index, btn);
        
        container.appendChild(btn);
    });
}

// 3. 檢查答案
function checkAnswer(selectedIndex, clickedBtn) {
    // 正確答案的索引 (0=A, 1=B, 2=C, 3=D)
    // 我們的題庫裡的 a 是 "A","B"等，要轉成數字
    const answerMap = { "A": 0, "B": 1, "C": 2, "D": 3 };
    const correctIndex = answerMap[currentQuestion.a];

    const allButtons = document.querySelectorAll('.option-btn');

    // 1. 鎖定所有按鈕，不能再按
    allButtons.forEach(btn => btn.disabled = true);

    // 2. 公布答案
    // 把正確的那一個變成綠色
    allButtons[correctIndex].classList.add('correct');

    // 如果使用者選錯了，把他選的那個變成紅色
    if (selectedIndex !== correctIndex) {
        clickedBtn.classList.add('wrong');
    }

    // 3. 顯示「下一題」按鈕區
    document.getElementById('control-area').style.display = 'block';
}

// 4. 回到主選單
function showMenu() {
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('menu-screen').style.display = 'block';
    currentPool = []; // 清空題庫狀態
}