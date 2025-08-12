let gCelsius = document.getElementById("celsius");
let boton = document.getElementById("convertir");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
    let valorCelsius = parseFloat(gCelsius.value);

    if (isNaN(valorCelsius) || valorCelsius < 0) {
        resultado.innerHTML = "Ingresa un número válido mayor o igual a 0.";
        return; 
    }

    let gFahrenheit = ((valorCelsius * 9) / 5) + 32;
    let gKelvin = valorCelsius + 273.15;

    resultado.innerHTML = `
        ✅ Grados Fahrenheit: ${gFahrenheit.toFixed(2)} <br>
        ✅ Grados Kelvin: ${gKelvin.toFixed(2)}
    `;
});