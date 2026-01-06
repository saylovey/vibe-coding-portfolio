// 타이핑 효과를 위한 텍스트 배열
const TYPING_TEXTS = [
    'Marketing Consultant',
    'Developer',
    'Freelancer',
   
];

// 타이핑 효과 설정
const TYPING_SPEED = 100; // 타이핑 속도 (ms)
const DELETING_SPEED = 50; // 삭제 속도 (ms)
const PAUSE_TIME = 2000; // 텍스트 간 대기 시간 (ms)

let currentTextIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
let typingElement = null;

/**
 * 타이핑 효과 초기화 및 실행
 */
function initTypingEffect() {
    typingElement = document.getElementById('typing-text');
    
    if (!typingElement) {
        return;
    }

    typeText();
}

/**
 * 타이핑 효과를 구현하는 함수
 */
function typeText() {
    const currentText = TYPING_TEXTS[currentTextIndex];
    const currentSpeed = isDeleting ? DELETING_SPEED : TYPING_SPEED;

    if (isDeleting) {
        // 텍스트 삭제 중
        typingElement.textContent = currentText.substring(0, currentCharIndex - 1);
        currentCharIndex--;

        if (currentCharIndex === 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % TYPING_TEXTS.length;
            setTimeout(typeText, PAUSE_TIME);
            return;
        }
    } else {
        // 텍스트 입력 중
        typingElement.textContent = currentText.substring(0, currentCharIndex + 1);
        currentCharIndex++;

        if (currentCharIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeText, PAUSE_TIME);
            return;
        }
    }

    setTimeout(typeText, currentSpeed);
}

// DOM 로드 완료 후 타이핑 효과 시작
document.addEventListener('DOMContentLoaded', initTypingEffect);
