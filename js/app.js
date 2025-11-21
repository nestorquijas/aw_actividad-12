
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];
let saldo = parseInt(localStorage.getItem("saldo")) || 0;
const saldoSpan = document.getElementById("saldo");
const historial = document.getElementById("historial");
const btnAgregar = document.getElementById("btnAgregar");
const btnRetirar = document.getElementById("btnRetirar");

saldoSpan.textContent = "$" + saldo;

function mostrarHistorial() {
historial.innerHTML = "";
movimientos.forEach(mov => {
const li = document.createElement("li");
li.textContent = `${mov.tipo}: $${mov.cantidad}`;
historial.appendChild(li);
    });
}
mostrarHistorial();
btnAgregar.addEventListener("click", () => {
const cantidad = parseInt(document.getElementById("cantidad").value);
saldo += cantidad;
movimientos.push({ tipo: "Ahorro", cantidad});

    localStorage.setItem("saldo", saldo);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    saldoSpan.textContent = "$" + saldo;
    mostrarHistorial();
});

btnRetirar.addEventListener("click", () => {
const cantidad = parseInt(document.getElementById("retiro").value);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Ingresa una cantidad válida");
        return;
    }

    if (cantidad > saldo) {
        alert("No puedes retirar más de lo que tienes en la alcancía.");
        return;
    }

    saldo -= cantidad;

    movimientos.push({ tipo: "Retiro", cantidad });

    localStorage.setItem("saldo", saldo);
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    saldoSpan.textContent = "$" + saldo;
    mostrarHistorial();
});
