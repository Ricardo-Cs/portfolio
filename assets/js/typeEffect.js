const textElement = document.getElementById('author-dev-area');
const text = ['Desenvolvedor Full-Stack', 'Graduando em Sistemas para Internet', 'Técnico em Informática para Internet'];
let cout = 0;
let cycleDone = false;
const typingSpeed = 100;
const eraseSpeed = 50;

function typeAndErase() {
    textElement.textContent = '';

    function type() {
        if (charIndex < text[cout].length) {
            textElement.textContent += text[cout].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else if (cycleDone) {
            // Após mostrar todas as frases, para na primeira
            textElement.classList.add('typing-done');
        } else {
            setTimeout(erase, 2000);
        }
    }

    function erase() {
        if (charIndex > 0) {
            textElement.textContent = textElement.textContent.slice(0, -1);
            charIndex--;
            setTimeout(erase, eraseSpeed);
        } else {
            charIndex = 0;
            cout = (cout + 1) % text.length;
            cycleDone = cout === 0;
            setTimeout(type, typingSpeed);
        }
    }

    let charIndex = 0;
    type();
}

// Quem pediu ao sistema para reduzir animações vê só a primeira frase, sem digitação
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    textElement.textContent = text[0];
} else {
    typeAndErase();
}
