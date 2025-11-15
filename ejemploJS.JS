let nota1 = 4;
let nota2 = 5;
let nota3 = 4.5;
let promedio = nota1 + nota2 + nota3;
promedio/=3
console.log ("El promedio de las notas es: "+promedio)

let nombre = "Paula";
let edad = 33;
console.log ("Paula"+" "+"tiene "+ edad+" "+"años")

let pago = 150000;
let horasLaboradas= 30;
multiplicar= pago * horasLaboradas
console.log ("Paula gano"+" "+multiplicar+" "+"mil pesos")

let Balones = 10;
let pagobalones= 10000;
console.log ("el pago por"+" "+Balones+" "+"balones es"+" "+pagobalones)

// Ejercicios Condicionales 
//ejercicio 1

if (promedio>=4){
    console.log("PROMOCIONADO")
} else{
    console.log("NO FUE PROMOCIONADO")
}
//Ejercicio 2
if (multiplicar>=3000000){
    console.log("Debe pagar impuesto")
}else{
    console.log("No debe pagar impuesto")
}
//ejercicio 3
let precio=200
let descuento=precio*0.2
let pago2=precio-descuento
if(precio>=200){
    console.log("Debe pagar"+" "+pago2)
}
//ejercicio 1 Formulario
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Promedio de Notas</title>
    <link rel="stylesheet" href="CSSconJS.css">
</head>
<body>
    <h1>Formulario de Promedio de notas</h1>
    
    <!-- Formulario -->
    <form id="formulario">
        <label for="nota1">Nota 1:</label>
        <input type="text" id="nota1" required><br><br>

        <label for="nota2">Nota 2:</label>
        <input type="text" id="nota2" required><br><br>
        
        <label for="nota3">Nota 3:</label>
        <input type="text" id="nota3" required><br><br>
        
        <!-- Botón sin la llamada a función en el evento onclick -->
        <button type="button" id="verificarBtn">Promedio</button>
    </form>


    
    
    //Contenedor para mostrar el resultado
    <p id="resultado"></p>
    <p id="resultado2"></p>


    <script src="JS_Externo2.js" defer></script>
</body>
</html>

