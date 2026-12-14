
const botaoContato = document.getElementById('botao-contato');
const paragrafoContato = document.getElementById('contato');

botaoContato.addEventListener('click', () => {
    paragrafoContato.textContent = "lz.jrm13@gmail.com";
});

const campoNota1 = document.getElementById('nota1');
const campoNota2 = document.getElementById('nota2');
const botaoCalcular = document.getElementById('botao-calcular');
const paragrafoResultado = document.getElementById('resultado');

botaoCalcular.addEventListener('click', () => {
    const nota1 = parseFloat(campoNota1.value);
    const nota2 = parseFloat(campoNota2.value);

    if (isNaN(nota1) || isNaN(nota2)) {
        paragrafoResultado.textContent = "Digite as duas notas!";
        return;
    }

    const media = (nota1 + nota2) / 2;

    if (media >= 6) {
        paragrafoResultado.textContent = `Aprovado! Média: ${media.toFixed(2)}`;
    } else {
        paragrafoResultado.textContent = `Reprovado! Média: ${media.toFixed(2)}`;
    }
});
