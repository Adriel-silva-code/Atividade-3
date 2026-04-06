function verificarTriangulo() {

    const lado1 = parseFloat(document.getElementById('lado1').value);
    const lado2 = parseFloat(document.getElementById('lado2').value);
    const lado3 = parseFloat(document.getElementById('lado3').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(lado1) || isNaN(lado2) || isNaN(lado3)) {
        resultado.textContent = "Por favor, digite valores válidos para os lados.";
        return;
    }
    if (lado1 < lado2 + lado3 && lado2 < lado1 + lado3 && lado3 < lado1 + lado2) {
        if (lado1 === lado2 && lado2 === lado3) {
            resultado.textContent = 'Os lados formam um triângulo Equilátero.';
        } else if (lado1 === lado2 || lado1 === lado3 || lado2 === lado3) {
            resultado.textContent = 'Os lados formam um triângulo Isósceles.';
        } else {
            resultado.textContent = 'Os lados formam um triângulo Escaleno.';
        }
    } else {
        resultado.textContent = 'Os lados não formam um triângulo.';
    }

}

    