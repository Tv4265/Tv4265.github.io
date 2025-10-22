// ========== Quiz Data ==========
const quizData = [
    {
        question: "HTML ย่อมาจากอะไร?",
        options: [
            "HyperText Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language",
            "High Tech Markup Language"
        ],
        correct: 0
    },
    {
        question: "CSS ใช้สำหรับอะไร?",
        options: [
            "สร้างโครงสร้างของเว็บ",
            "ออกแบบและจัดรูปแบบของเว็บ",
            "ทำให้เว็บมีความสามารถแบบ interactive",
            "จัดเก็บข้อมูล"
        ],
        correct: 1
    },
    {
        question: "JavaScript ใช้สำหรับอะไร?",
        options: [
            "สร้างโครงสร้างของเว็บ",
            "ออกแบบและจัดรูปแบบของเว็บ",
            "ทำให้เว็บมีความสามารถแบบ interactive",
            "จัดเก็บข้อมูลในเซิร์ฟเวอร์"
        ],
        correct: 2
    },
    {
        question: "ฐานข้อมูล SQL เหมาะสำหรับ?",
        options: [
            "ข้อมูลที่ไม่มีโครงสร้างตายตัว",
            "ข้อมูลที่มีโครงสร้างชัดเจน",
            "ข้อมูลขนาดเล็กเท่านั้น",
            "ข้อมูลแบบ JSON"
        ],
        correct: 1
    },
    {
        question: "Visual Studio Code เป็นอะไร?",
        options: [
            "ฐานข้อมูล",
            "Text Editor / IDE",
            "Web Browser",
            "Framework"
        ],
        correct: 1
    },
    {
        question: "Git ใช้สำหรับอะไร?",
        options: [
            "จัดการเวอร์ชันของโค้ด",
            "ออกแบบเว็บ",
            "จัดเก็บข้อมูล",
            "ทำให้เว็บ responsive"
        ],
        correct: 0
    },
    {
        question: "Bootstrap เป็นอะไร?",
        options: [
            "ภาษาโปรแกรมมิ่ง",
            "ฐานข้อมูล",
            "CSS Framework",
            "Web Server"
        ],
        correct: 2
    },
    {
        question: "npm ย่อมาจากอะไร?",
        options: [
            "Node Package Manager",
            "New Programming Module",
            "Network Package Manager",
            "Node Programming Module"
        ],
        correct: 0
    },
    {
        question: "MongoDB เป็นประเภทฐานข้อมูลอะไร?",
        options: [
            "SQL Database",
            "NoSQL Database",
            "Relational Database",
            "Key-Value Database"
        ],
        correct: 1
    },
    {
        question: "ขั้นตอนแรกในการเขียนเว็บคืออะไร?",
        options: [
            "ติดตั้งฐานข้อมูล",
            "เลือกเครื่องมือ",
            "เรียนรู้ HTML",
            "สร้างโปรเจกต์"
        ],
        correct: 2
    }
];

// ========== Global Variables ==========
let currentSection = 'intro';
let quizAnswers = [];
let quizStarted = false;

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeTheme();
    initializeQuiz();
    updateProgressBar();
});

// ========== Navigation ==========
function initializeNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            switchSection(sectionId);
        });
    });
}

function switchSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        currentSection = sectionId;
        updateProgressBar();
        window.scrollTo(0, 0);
    }
}

function scrollToSection(sectionId) {
    switchSection(sectionId);
}

// ========== Progress Bar ==========
function updateProgressBar() {
    const sections = ['intro', 'start', 'database', 'tools', 'quiz'];
    const currentIndex = sections.indexOf(currentSection);
    const progress = ((currentIndex + 1) / sections.length) * 100;
    
    const progressBar = document.getElementById('progressBar');
    progressBar.style.width = progress + '%';
}

// ========== Theme Toggle ==========
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.textContent = '☀️';
    }

    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
        themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
    });
}

// ========== Copy Code ==========
function copyCode(button) {
    const codeBlock = button.closest('.code-header').nextElementSibling;
    const code = codeBlock.textContent;
    
    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✅ คัดลอกแล้ว';
        setTimeout(() => {
            button.textContent = originalText;
        }, 2000);
    }).catch(() => {
        alert('ไม่สามารถคัดลอกได้');
    });
}

// ========== Quiz ==========
function initializeQuiz() {
    renderQuiz();
}

function renderQuiz() {
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    
    if (quizStarted) {
        return;
    }

    quizContent.innerHTML = '';
    
    quizData.forEach((q, index) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        
        let optionsHTML = '';
        q.options.forEach((option, optIndex) => {
            optionsHTML += `
                <label class="quiz-option">
                    <input type="radio" name="question-${index}" value="${optIndex}" onchange="updateAnswer(${index}, ${optIndex})">
                    ${option}
                </label>
            `;
        });

        questionDiv.innerHTML = `
            <h4>คำถามที่ ${index + 1}: ${q.question}</h4>
            <div class="quiz-options">
                ${optionsHTML}
            </div>
        `;
        
        quizContent.appendChild(questionDiv);
    });

    const submitBtn = document.createElement('div');
    submitBtn.className = 'quiz-submit';
    submitBtn.innerHTML = '<button class="btn btn-primary" onclick="submitQuiz()">ส่งคำตอบ</button>';
    quizContent.appendChild(submitBtn);
}

function updateAnswer(questionIndex, optionIndex) {
    quizAnswers[questionIndex] = optionIndex;
}

function submitQuiz() {
    if (quizAnswers.length < quizData.length) {
        alert('กรุณาตอบคำถามทั้งหมด');
        return;
    }

    quizStarted = true;
    let correctCount = 0;

    quizData.forEach((q, index) => {
        if (quizAnswers[index] === q.correct) {
            correctCount++;
        }
    });

    showQuizResult(correctCount);
}

function showQuizResult(correctCount) {
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    
    quizContent.style.display = 'none';
    quizResult.style.display = 'block';

    const score = Math.round((correctCount / quizData.length) * 100);
    document.getElementById('scoreText').textContent = `${correctCount} / ${quizData.length} (${score}%)`;

    let message = '';
    if (score === 100) {
        message = '🎉 ยอดเยี่ยม! คุณเข้าใจบทเรียนได้อย่างลึกซึ้ง';
    } else if (score >= 80) {
        message = '👏 ดีมาก! คุณเข้าใจบทเรียนเป็นส่วนใหญ่';
    } else if (score >= 60) {
        message = '😊 ดี! แต่ลองทบทวนบทเรียนอีกครั้ง';
    } else {
        message = '📚 ลองศึกษาบทเรียนอีกครั้งและทำแบบทดสอบใหม่';
    }

    document.getElementById('resultMessage').innerHTML = `<p>${message}</p>`;
}

function retakeQuiz() {
    quizAnswers = [];
    quizStarted = false;
    
    const quizContent = document.getElementById('quizContent');
    const quizResult = document.getElementById('quizResult');
    
    quizContent.style.display = 'block';
    quizResult.style.display = 'none';
    
    renderQuiz();
}

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========== Keyboard Navigation ==========
document.addEventListener('keydown', function(event) {
    const sections = ['intro', 'start', 'database', 'tools', 'quiz'];
    const currentIndex = sections.indexOf(currentSection);

    if (event.key === 'ArrowRight' && currentIndex < sections.length - 1) {
        switchSection(sections[currentIndex + 1]);
    } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        switchSection(sections[currentIndex - 1]);
    }
});

// ========== Intersection Observer for Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideIn 0.5s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.card, .step-card, .tool-card, .db-card').forEach(el => {
    observer.observe(el);
});

// ========== Scroll to Top Button (Optional) ==========
window.addEventListener('scroll', function() {
    const progressBar = document.getElementById('progressBar');
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = Math.min(scrollPercentage, 100) + '%';
});

// ========== Print Support ==========
window.addEventListener('beforeprint', function() {
    document.body.classList.remove('dark-mode');
});

// ========== Accessibility ==========
document.addEventListener('keydown', function(event) {
    // Skip to main content (Alt + M)
    if (event.altKey && event.key === 'm') {
        document.querySelector('.main-content').focus();
    }
});

// ========== Mobile Menu (if needed) ==========
function toggleMobileMenu() {
    const nav = document.querySelector('.nav');
    nav.style.display = nav.style.display === 'none' ? 'flex' : 'none';
}

// ========== Responsive Check ==========
function isSmallScreen() {
    return window.innerWidth < 768;
}

// ========== Performance Optimization ==========
// Lazy load images if needed
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img.lazy').forEach(img => imageObserver.observe(img));
}

// ========== Console Message ==========
console.log('%c🎓 ยินดีต้อนรับสู่บทเรียนเขียนเว็บ!', 'font-size: 20px; color: #2563eb; font-weight: bold;');
console.log('%cหากคุณสนใจในการพัฒนาเว็บ ลองศึกษาบทเรียนนี้และทำแบบทดสอบ', 'font-size: 14px; color: #7c3aed;');

