let gCelsius = document.getElementById("celsius");
let boton = document.getElementById("convertir");
let resultado = document.getElementById("resultado");

boton.addEventListener("click", function() {
    let valorCelsius = parseFloat(gCelsius.value);

    let gFahrenheit = ((valorCelsius * 9) / 5) + 32;
    let gKelvin = valorCelsius + 273.15;

    resultado.innerHTML = `Grados Fahrenheit: ${gFahrenheit} <br>
        Grados Kelvin: ${gKelvin}`;
});
