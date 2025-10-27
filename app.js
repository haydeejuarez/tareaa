let contador = 0;

const contadorElemento = document.getElementById("contador");
const botonSumar = document.getElementById("sumar");
const botonRestar = document.getElementById("restar");
const botonResetear = document.getElementById("resetear");

botonSumar.addEventListener("click", () => {
    contador++;
    contadorElemento.textContent = contador;
});

botonRestar.addEventListener("click", () => {
    contador--;
    contadorElemento.textContent = contador;
});

botonResetear.addEventListener("click", () => {
    contador = 0;
    contadorElemento.textContent = contador;
});
