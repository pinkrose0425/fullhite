document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const themeToggle = document.getElementById('theme-toggle');
    const numbersContainer = document.getElementById('lotto-numbers');

    // 테마 토글 기능
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // 저장된 테마 불러오기
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
    }

    // 로또 번호 생성 기능
    generateBtn.addEventListener('click', () => {
        const numbers = generateLottoNumbers();
        renderNumbers(numbers);
    });

    function generateLottoNumbers() {
        const nums = [];
        while (nums.length < 6) {
            const randomNum = Math.floor(Math.random() * 45) + 1;
            if (!nums.includes(randomNum)) {
                nums.push(randomNum);
            }
        }
        return nums.sort((a, b) => a - b);
    }

    function renderNumbers(nums) {
        numbersContainer.innerHTML = '';
        nums.forEach(num => {
            const ball = document.createElement('div');
            ball.className = 'ball';
            ball.textContent = num;
            
            // 색상 클래스 추가
            if (num <= 10) ball.classList.add('num-10');
            else if (num <= 20) ball.classList.add('num-20');
            else if (num <= 30) ball.classList.add('num-30');
            else if (num <= 40) ball.classList.add('num-40');
            else ball.classList.add('num-45');
            
            numbersContainer.appendChild(ball);
        });
    }
});
