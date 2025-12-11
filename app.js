(function setupDOM() {
    const container = document.createElement('div');
    container.style.padding = "20px";
    container.style.fontFamily = "Arial, sans-serif";
    container.innerHTML = `
        <h2>Pruebas de AJAX (Ejercicios 7 y 8)</h2>
        <div id="info-usuario" style="border: 1px solid #ccc; padding: 10px; margin-bottom: 10px; min-height: 50px;">
            Los datos del usuario aparecerán aquí...
        </div>
        <button id="btn-promesa">Cargar Usuario (Promesa)</button>
        <button id="btn-async">Cargar Usuario (Async/Await)</button>
        <hr>
        <p><em>Abre la consola del navegador (F12) para ver el resto de los ejercicios.</em></p>
    `;
    document.body.prepend(container);
})();

// 3. FETCH: USUARIO 10 (Promesas)
function ex4_CargarUsuarioPromesa() {
    console.group("Ejercicio 3: Fetch Usuario 10 (Promesas)");
    fetch('https://jsonplaceholder.typicode.com/users/10')
        .then(res => res.json())
        .then(user => {
            console.log(`Nombre: ${user.name}, User: ${user.username}, Email: ${user.email}`);
            console.groupEnd();
        })
        .catch(err => console.error(err));
}
// 3. FETCH: USUARIO 10 (Async)
async function ex4_CargarUsuarioAsync() {
    console.group("Ejercicio 4: Fetch Usuario 10 (Async/Await)");
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/10');
        const user = await res.json();
        console.log(`Nombre: ${user.name}, User: ${user.username}, Email: ${user.email}`);
    } catch (err) {
        console.error(err);
    }
    console.groupEnd();
}
// Ejercicio 5: Promesas
function ex5_MostrarNombresPromesa() {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(users => {
            console.group("Ejercicio 5: Nombres de todos (Promesas)");
            users.forEach(u => console.log(u.name));
            console.groupEnd();
        });
}  
// Ejercicio 6: Async/Await
async function ex6_MostrarNombresAsync() {
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await res.json();
        console.group("Ejercicio 6: Nombres de todos (Async/Await)");
        users.forEach(u => console.log(u.name));
        console.groupEnd();
    } catch (err) {
        console.error(err);
    }
}

const infoDiv = document.getElementById('info-usuario');

// Ejercicio 7: DOM con Promesas
function ex7_DOMPromesa() {
    infoDiv.innerHTML = "Cargando (Promesa)...";
    fetch('https://jsonplaceholder.typicode.com/users/2')
        .then(res => res.json())
        .then(user => {
            infoDiv.innerHTML = `
                <strong>(Promesa) Nombre:</strong> ${user.name}<br>
                <strong>Email:</strong> ${user.email}<br>
                <strong>Ciudad:</strong> ${user.address.city}
            `;
        })
        .catch(err => infoDiv.innerHTML = "Error al cargar");
}
// Ejercicio 8: DOM con Async/Await
async function ex8_DOMAsync() {
    infoDiv.innerHTML = "Cargando (Async)...";
    try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users/2');
        const user = await res.json();
        infoDiv.innerHTML = `
            <strong>(Async) Nombre:</strong> ${user.name}<br>
            <strong>Email:</strong> ${user.email}<br>
            <strong>Ciudad:</strong> ${user.address.city}
        `;
    } catch (err) {
        infoDiv.innerHTML = "Error al cargar";
    }
}
// Asignar eventos a los botones creados
document.getElementById('btn-promesa').addEventListener('click', ex7_DOMPromesa);
document.getElementById('btn-async').addEventListener('click', ex8_DOMAsync);

// 9. SISTEMA MODULAR

// Archivo simulado: sumaResta.js
const SumaRestaModule = {
    sumar: (a, b) => a + b,
    restar: (a, b) => a - b
};
// Archivo simulado: multiplicacionDivision.js
const MultDivModule = {
    multiplicar: (a, b) => a * b, // Exportación por defecto simulada
    dividir: (a, b) => {
        if (b === 0) throw new Error("No se puede dividir entre cero");
        return a / b;
    }
};
// Archivo simulado: app.js (Función principal)
function ex9_EjecutarSistemaModular() {
    console.group("Ejercicio 9: Sistema Modular");
    
    const n1 = 10, n2 = 5, n3 = 0;

    // Usando las "importaciones"
    console.log(`Suma (10+5): ${SumaRestaModule.sumar(n1, n2)}`);
    console.log(`Resta (10-5): ${SumaRestaModule.restar(n1, n2)}`);
    console.log(`Multiplicación (10*5): ${MultDivModule.multiplicar(n1, n2)}`);

    try {
        console.log(`División (10/5): ${MultDivModule.dividir(n1, n2)}`);
        // Probando error
        console.log(`División Error (10/0): ${MultDivModule.dividir(n1, n3)}`);
    } catch (error) {
        console.error(`Error capturado en división: "${error.message}"`);
    }
    console.groupEnd();
}

// 11 a 15. EXPRESIONES REGULARES

function ex11_to_15_RegexTests() {
    console.group("Ejercicios 11-15: Expresiones Regulares");
    // 11. Contraseña Fuerte
    const regexPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    console.log("11. Pass 'StrongPass1' válida?:", regexPass.test("StrongPass1")); 
    console.log("11. Pass 'debil' válida?:", regexPass.test("debil"));
    // 12. URL Segura (https)
    const regexURL = /^https:\/\/[a-zA-Z0-9\-\.]+\.[a-zA-Z]{2,}(\/\S*)?$/;
    console.log("12. URL 'https://google.com' segura?:", regexURL.test("https://google.com"));
    console.log("12. URL 'http://inseguro.com' segura?:", regexURL.test("http://inseguro.com"));
    // 13. Quitar HTML
    const htmlString = "<div>Hola <b>Mundo</b></div>";
    const regexTags = /<[^>]+>/g;
    console.log(`13. Quitar etiquetas de '${htmlString}':`, htmlString.replace(regexTags, ""));
    // 14. Dividir oraciones
    const textoOraciones = "Hola. Cómo estás? Bien!";
    // Usamos split con lookbehind o simplemente separando por puntuación
    // Una forma simple de obtener el array limpio:
    const oraciones = textoOraciones.split(/[.?!]\s*/).filter(Boolean);
    console.log("14. Dividir oraciones:", oraciones);
    // 15. Formato Fecha dd/mm/yyyy
    const regexFecha = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/\d{4}$/;
    console.log("15. Fecha '25/12/2023' válida?:", regexFecha.test("25/12/2023"));
    console.log("15. Fecha '99/99/2023' válida?:", regexFecha.test("99/99/2023"));
    console.groupEnd();
}

setTimeout(() => {
    console.log("--- INICIANDO PRUEBAS ---");
    ex9_EjecutarSistemaModular();
    ex11_to_15_RegexTests();

    ex4_CargarUsuarioPromesa();
    ex4_CargarUsuarioAsync();
    ex5_MostrarNombresPromesa();
    ex6_MostrarNombresAsync();
}, 1000);