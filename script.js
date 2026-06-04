// Smooth scrolling for navigation links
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

// Reveal elements on scroll
function reveal() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

// Add reveal class to elements
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('.section, .card, .quiz-container, .hero-content').forEach(el => {
        el.classList.add('reveal');
    });
    // Trigger once on load
    reveal();
});

window.addEventListener('scroll', reveal);

// Quiz Logic
document.querySelectorAll('.quiz-container').forEach(quiz => {
    const buttons = quiz.querySelectorAll('.option-btn');
    const feedback = quiz.querySelector('.feedback');
    let answered = false;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (answered) return; // Prevent multiple answers
            answered = true;

            const isCorrect = btn.getAttribute('data-correct') === 'true';
            
            // Disable hover effects
            buttons.forEach(b => {
                b.style.cursor = 'default';
                b.style.pointerEvents = 'none';
            });

            if (isCorrect) {
                btn.classList.add('correct');
                feedback.innerHTML = '✨ 答對了！機轉完全正確。';
                feedback.style.color = '#10B981';
            } else {
                btn.classList.add('wrong');
                feedback.innerHTML = '❌ 答錯囉！請參考上方機轉說明。正確答案已標示為綠色。';
                feedback.style.color = '#EF4444';
                // Highlight correct answer
                buttons.forEach(b => {
                    if (b.getAttribute('data-correct') === 'true') {
                        b.classList.add('correct');
                    }
                });
            }
        });
    });
});
