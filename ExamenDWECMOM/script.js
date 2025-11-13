let activoPorDefecto = true;           
let opcionesEdad = { min: 18, max: 50 };

class Usuario {
    constructor(nombre, edad, email, activo) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.activo = activo;
    }

    presentar() {
        return `
            Email: ${this.email}<br>
            Edad: ${this.edad} años<br>
            Estado: ${this.activo ? "Activo" : "Inactivo"}
        `;
    }
}


function generarValorAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


function generarUsuarios(n) {
    const usuarios = [];

    for (let i = 0; i < n; i++) {
        const edad = generarValorAleatorio(opcionesEdad.min, opcionesEdad.max);

        let nombre;
        switch (generarValorAleatorio(1, 4)) {
            case 1: nombre = "Carlos"; break;
            case 2: nombre = "Ana"; break;
            case 3: nombre = "Lucía"; break;
            default: nombre = "Mauri"; break;
        }

        const email = nombre.toLowerCase() + "@mail.com";

        const user = new Usuario(
            nombre,
            edad,
            email,
            activoPorDefecto
        );

        usuarios.push(user);
    }

    return usuarios;
}


function mostrarUsuarios(listaUsuarios) {
    const contenedor = document.getElementById("contenedor-tarjetas");
    contenedor.innerHTML = "";

    listaUsuarios.forEach(usuario => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");

        tarjeta.innerHTML = `
            <h2>${usuario.nombre}</h2>
            <p>${usuario.presentar()}</p>
            <p><strong>Fecha:</strong> ${new Date().toLocaleDateString()}</p>
        `;

        contenedor.appendChild(tarjeta);
    });
}



document.getElementById("generar-btn").addEventListener("click", () => {
    let cantidad = prompt("¿Cuántas tarjetas quieres que te muestre?");
    cantidad = Number(cantidad);

    if (isNaN(cantidad) || cantidad <= 0) {
        alert("Por favor introduce un número válido mayor que 0.");
        return;
    }

    const usuarios = generarUsuarios(cantidad);
    mostrarUsuarios(usuarios);
});
