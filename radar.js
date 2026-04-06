function verificarMulta() {

    const velocidadePermitida = parseFloat(document.getElementById('velocidadePermitida').value);
    const velocidadeCondutor = parseFloat(document.getElementById('velocidadeCondutor').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(velocidadePermitida) || isNaN(velocidadeCondutor)) {
        resultado.textContent = "Por favor, digite valores válidos para as velocidades.";
        return;
    }

    if (velocidadeCondutor <= velocidadePermitida) {
        resultado.textContent = 'Sem Multa';
    } else if (velocidadeCondutor <= velocidadePermitida * 1.2) {
        resultado.textContent = 'Multa Leve';
    } else {
        resultado.textContent = 'Multa Grave';
    }
}