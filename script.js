window.onload = () => {
    const letras = ['T', 'R', 'W', 'A', 'G', 'M', 'Y', 'F', 'P', 'D', 'X', 'B', 'N', 'J', 'Z', 'S', 'Q', 'V', 'H', 'L', 'C', 'K', 'E', 'T'];
    let numeroDNI = parseInt(prompt("Introduce el número de tu DNI (sin letra):"));
    let letraUsuario = prompt("Introduce la letra de tu DNI:").toUpperCase();

    if (numeroDNI < 0 || numeroDNI > 99999999 || isNaN(numeroDNI)) {
        console.error("Error: El número introducido no es válido.");
        alert("Error: El número introducido no es válido.");
    } else {
        let resto = numeroDNI % 23;
        let letraCalculada = letras[resto];

        console.log(`DNI: ${numeroDNI}  ·  Letra indicada: ${letraUsuario}`);
        console.log(`Resto de la división: ${resto}`);
        console.log(`Letra calculada: ${letraCalculada}`);

        if (letraCalculada === letraUsuario) {
            console.log("El número y la letra del DNI son correctos.");
            alert("¡Perfecto! El número y la letra del DNI son correctos.");
        } else {
            console.log("La letra indicada no es correcta. La letra real es: " + letraCalculada);
            alert("La letra indicada no es correcta. Debería ser: " + letraCalculada);
        }
    }
}