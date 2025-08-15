// ==== Gráfico de energías en Colombia ====
const ctx = document.getElementById('graficoEnergias').getContext('2d');
const grafico = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Hidroeléctrica', 'Solar', 'Eólica'],
        datasets: [{
            label: 'Producción (%)',
            data: [70, 15, 15], // Datos aproximados para ejemplo
            backgroundColor: ['#0077be', '#f9d71c', '#77dd77']
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { display: false },
            title: {
                display: true,
                text: 'Porcentaje de uso de energías renovables en Colombia'
            }
        }
    }
});

// ==== Calculadora de Consumo y Emisiones ====
function calcular() {
    let consumoMensual = parseFloat(document.getElementById('consumoMensual').value);

    if (isNaN(consumoMensual) || consumoMensual <= 0) {
        document.getElementById('resultado').innerText = "Por favor, ingresa un valor válido.";
        return;
    }

    let consumoAnual = consumoMensual * 12;
    let emisionesCO2 = consumoAnual * 0.4; // Factor estimado: 0.4 kg CO₂ por kWh

    document.getElementById('resultado').innerText =
        `Tu consumo anual sería de ${consumoAnual.toFixed(2)} kWh 
        y producirías aproximadamente ${emisionesCO2.toFixed(2)} kg de CO₂.`;
}
