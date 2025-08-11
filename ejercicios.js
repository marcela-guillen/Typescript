/* EJERCICIO 1. Crear una clase Cabecera Pagina, que contenga 3 métodos, el primer método que
obtenga el título, color y fuente de la página, el segundo método que indique como desea que
aparezca el título si centrado, derecha o izquierda y el tercer método que imprima todas las
propiedades.*/
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var CabeceraPagina = /** @class */ (function () {
    function CabeceraPagina(titulo, color, fuente, alineacion) {
        if (titulo === void 0) { titulo = "Título por defecto"; }
        if (color === void 0) { color = "#000000"; }
        if (fuente === void 0) { fuente = "Arial"; }
        if (alineacion === void 0) { alineacion = "centro"; }
        this.titulo = titulo;
        this.color = color;
        this.fuente = fuente;
        this.alineacion = alineacion;
    }
    // 1) Método que obtiene  título, color y fuente
    //    Aquí lo implemento como getter que devuelve un objeto con esos valores.
    CabeceraPagina.prototype.obtenerPropiedades = function () {
        return {
            titulo: this.titulo,
            color: this.color,
            fuente: this.fuente,
        };
    };
    // También puedes crear setters si quieres permitir cambios:
    CabeceraPagina.prototype.actualizarPropiedades = function (p) {
        if (p.titulo !== undefined)
            this.titulo = p.titulo;
        if (p.color !== undefined)
            this.color = p.color;
        if (p.fuente !== undefined)
            this.fuente = p.fuente;
    };
    // 2) Método que indica cómo desea que aparezca el título (izquierda/centro/derecha)
    CabeceraPagina.prototype.establecerAlineacion = function (a) {
        this.alineacion = a;
    };
    CabeceraPagina.prototype.obtenerAlineacion = function () {
        return this.alineacion;
    };
    // 3) Método que imprime todas las propiedades 
    CabeceraPagina.prototype.imprimirTodo = function () {
        var info = "T\u00EDtulo: ".concat(this.titulo, "\nColor: ").concat(this.color, "\nFuente: ").concat(this.fuente, "\nAlineaci\u00F3n: ").concat(this.alineacion);
        console.log(info);
        return info;
    };
    return CabeceraPagina;
}());
var cab = new CabeceraPagina("Mi Página", "#1a73e8", "Helvetica", "izquierda");
console.log(cab.obtenerPropiedades());
cab.establecerAlineacion("centro");
console.log("Alineación actual:", cab.obtenerAlineacion());
cab.imprimirTodo();
cab.actualizarPropiedades({ titulo: "Nuevo título", color: "#ff0000" });
cab.imprimirTodo();
/*EJERCICIO 2: Crear una clase Calculadora que contendrá los siguientes métodos:
• Sumar
• Restar
• Multiplicar
• Dividir
• Potencia
• Factorial*/
var Calculadora = /** @class */ (function () {
    // Constructor inicializa el último resultado
    function Calculadora() {
        this.ultimoResultado = 0; // Por defecto
    }
    // Método para sumar
    Calculadora.prototype.sumar = function (a, b) {
        var r = a + b;
        this.ultimoResultado = r;
        return r;
    };
    // Método para restar
    Calculadora.prototype.restar = function (a, b) {
        var r = a - b;
        this.ultimoResultado = r;
        return r;
    };
    // Multiplicar
    Calculadora.prototype.multiplicar = function (a, b) {
        var r = a * b;
        this.ultimoResultado = r;
        return r;
    };
    // Dividir
    Calculadora.prototype.dividir = function (a, b) {
        if (b === 0) {
            console.log("No se puede dividir entre 0");
            return NaN; // Esto devuelve Not-a-Number
        }
        var r = a / b;
        this.ultimoResultado = r;
        return r;
    };
    // Potencia
    Calculadora.prototype.potencia = function (base, exponente) {
        var r = Math.pow(base, exponente);
        this.ultimoResultado = r;
        return r;
    };
    // Factorial (versión iterativa)
    Calculadora.prototype.factorial = function (n) {
        if (n < 0) {
            console.log("El factorial no existe para números negativos");
            return NaN;
        }
        var r = 1;
        for (var i = 2; i <= n; i++) {
            r *= i;
        }
        this.ultimoResultado = r;
        return r;
    };
    // Método para obtener el último resultado
    Calculadora.prototype.getUltimoResultado = function () {
        return this.ultimoResultado;
    };
    return Calculadora;
}());
// Ejemplo de uso (esto sería como las pruebas)
var calc = new Calculadora();
console.log("Suma:", calc.sumar(4, 6));
console.log("Resta:", calc.restar(10, 5));
console.log("Multiplicación:", calc.multiplicar(3, 4));
console.log("División:", calc.dividir(15, 3));
console.log("Potencia:", calc.potencia(2, 4));
console.log("Factorial:", calc.factorial(5));
console.log("Último resultado guardado:", calc.getUltimoResultado());
/*EJERCICIO 3. Crea una clase llamada Canción:
Atributos: título, género de la canción y un atributo privado que se llame autor.
Métodos:
• Crear un constructor que reciba como parámetros el título y género de la canción.
• Utiliza los métodos get y set para recibir e imprimir la propiedad autor.
• Crea un método para mostrar los datos de la canción.*/
var Cancion = /** @class */ (function () {
    // Constructor
    function Cancion(tituloParam, generoParam) {
        this.titulo = tituloParam;
        this.genero = generoParam;
        this.autor = ""; // Por defecto vacío
    }
    // Getter para autor
    Cancion.prototype.getAutor = function () {
        return this.autor;
    };
    // Setter para autor
    Cancion.prototype.setAutor = function (autorParam) {
        this.autor = autorParam;
    };
    // Método para mostrar datos de la canción
    Cancion.prototype.mostrarDatos = function () {
        console.log("T\u00EDtulo: ".concat(this.titulo));
        console.log("G\u00E9nero: ".concat(this.genero));
        console.log("Autor: ".concat(this.autor ? this.autor : "Desconocido"));
    };
    return Cancion;
}());
// Pruebas rápidas 
var cancion1 = new Cancion("Bohemian Rhapsody", "Rock");
cancion1.setAutor("Queen");
cancion1.mostrarDatos();
var cancion2 = new Cancion("Shape of You", "Pop");
cancion2.mostrarDatos();
/*EJERCICIO 4. Crea una clase llamada Cuenta y va contener lo siguiente:

Atributos: nombre, cantidad, tipo de cuenta y número de cuenta.
Métodos:
• Crear un constructor que reciba como parámetros el nombre, cantidad, tipo de cuenta y
número de cuenta.
• Crea un método llamado depositar y en base a la cantidad ingresada en el constructor haz una
condición de que si la cantidad es menor a $5.00 que se imprima un mensaje que el valor a
depositar debe ser mayor a $5.00 y sino solo imprima un mensaje de que se ha depositado
correctamente y la cantidad depositada.
• Crea un método llamado retirar, que reciba un parámetro llamado valor y en base a eso tienes
que restar la cantidad menos el valor ingresado e imprimir un mensaje de lo que ha retirado y
cuanto le queda en su cuenta.
Nota: Para el método retirar debes de validar que lo que se retire sea mayor de $5.00 ya que
si no hay efectivo debes de tirar un mensaje que no hay nada en la cuenta.
• Crea un método para mostrar los datos de su nombre, tipo de cuenta y número de cuenta.
• Define un objeto de la clase Cuenta y llama sus métodos.*/
var Cuenta = /** @class */ (function () {
    function Cuenta(nombreParam, cantidadParam, tipoCuentaParam, numeroCuentaParam) {
        this.nombre = nombreParam;
        this.cantidad = cantidadParam;
        this.tipoCuenta = tipoCuentaParam;
        this.numeroCuenta = numeroCuentaParam;
    }
    Cuenta.prototype.depositar = function () {
        if (this.cantidad < 5) {
            console.log(" El valor a depositar debe ser mayor a $5.00");
        }
        else {
            console.log(" Se ha depositado correctamente: $".concat(this.cantidad.toFixed(2)));
        }
    };
    Cuenta.prototype.retirar = function (valor) {
        if (valor < 5) {
            console.log(" El retiro debe ser mayor a $5.00");
        }
        else if (this.cantidad <= 0) {
            console.log(" No hay fondos en la cuenta");
        }
        else if (valor > this.cantidad) {
            console.log(" No puedes retirar $".concat(valor.toFixed(2), " porque solo tienes $").concat(this.cantidad.toFixed(2)));
        }
        else {
            this.cantidad -= valor;
            console.log(" Has retirado: $".concat(valor.toFixed(2), ". Saldo restante: $").concat(this.cantidad.toFixed(2)));
        }
    };
    Cuenta.prototype.mostrarDatos = function () {
        console.log(" Nombre: ".concat(this.nombre));
        console.log(" Tipo de cuenta: ".concat(this.tipoCuenta));
        console.log(" N\u00FAmero de cuenta: ".concat(this.numeroCuenta));
    };
    return Cuenta;
}());
var cuenta1 = new Cuenta("Juan Pérez", 10, "Ahorro", "1234567890");
cuenta1.mostrarDatos();
cuenta1.depositar();
cuenta1.retirar(3); // No cumple la condición mínima
cuenta1.retirar(8); // Retiro válido
cuenta1.retirar(10); // Intento retirar más de lo que hay
/*EJERCICIO 5. Crear una clase abstracta Persona y va contener lo siguiente:
Atributos: nombre, apellido, dirección, teléfono y edad.
Métodos:
• Crear un método constructor para recibir los datos.
• Crea un método que en base a la edad imprima un mensaje si es mayor de edad o no.
• Crea un método para mostrar todos los datos personales (será el método abstracto).
• Crea una clase extra llamada Empleado y va contener un atributo llamado sueldo.
• En la clase Empleado añade los métodos cargar sueldo e imprimir sueldo.
• La clase Empleado va heredar de la clase Persona.
• Define un objeto de la clase Empleado y que se imprima los datos del empleado y su sueldo.*/
// Clase abstracta Persona
// Tiene datos personales y un método para saber si es mayor de edad
var Persona = /** @class */ (function () {
    function Persona(nombreP, apellidoP, direccionP, telefonoP, edadP) {
        this.nombre = nombreP;
        this.apellido = apellidoP;
        this.direccion = direccionP;
        this.telefono = telefonoP;
        this.edad = edadP;
    }
    // Método normal para validar la edad
    Persona.prototype.esMayorEdad = function () {
        if (this.edad >= 18) {
            console.log("".concat(this.nombre, " es mayor de edad "));
        }
        else {
            console.log("".concat(this.nombre, " es menor de edad "));
        }
    };
    return Persona;
}());
// Clase Empleado que hereda de Persona
var Empleado = /** @class */ (function (_super) {
    __extends(Empleado, _super);
    function Empleado() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.sueldo = 0;
        return _this;
    }
    Empleado.prototype.cargarSueldo = function (sueldoP) {
        if (sueldoP > 0) {
            this.sueldo = sueldoP;
        }
        else {
            console.log("El sueldo no puede ser negativo o cero.");
        }
    };
    Empleado.prototype.imprimirSueldo = function () {
        console.log(" Sueldo: $".concat(this.sueldo.toFixed(2)));
    };
    // Implementación obligatoria del método abstracto
    Empleado.prototype.mostrarDatos = function () {
        console.log("----- DATOS DEL EMPLEADO -----");
        console.log("Nombre: ".concat(this.nombre));
        console.log("Apellido: ".concat(this.apellido));
        console.log("Direcci\u00F3n: ".concat(this.direccion));
        console.log("Tel\u00E9fono: ".concat(this.telefono));
        console.log("Edad: ".concat(this.edad));
    };
    return Empleado;
}(Persona));
// Ejemplo de uso
var empleado1 = new Empleado("Carlos", "Ramírez", "Calle Falsa 123", "7777-8888", 25);
empleado1.esMayorEdad();
empleado1.cargarSueldo(850.75);
empleado1.mostrarDatos();
empleado1.imprimirSueldo();
