const display = document.getElementById('result');

// Funções dos botões
function appendValue(value) {
    display.value += value;
}

// Funcão do botão de limpar
function clearDisplay() {
    display.value = '';
}

// Funcão do botão delete
function deleteChar() {
    display.value = display.value.toString().slice(0, -1);
}

// Funcão do botão de resultado
function calculateResult() {
    try {
        // A função eval() é usada aqui por simplicidade
        // Para uma aplicação de produção, considere criar seu próprio parser de expressões
        const result = eval(display.value.replace('×', '*').replace('÷', '/').replace('%', '/100*'));
        display.value = result;
    } catch (error) {
        display.value = 'Erro';
    }
}

// Registro do Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/calculadora-pwa/sw.js')
            .then(registration => {
                console.log('Service Worker registrado com sucesso:', registration);
            })
            .catch(error => {
                console.log('Falha no registro do Service Worker:', error);
            });
    });
}