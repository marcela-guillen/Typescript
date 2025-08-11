
/* EJERCICIO 1. Crear una clase Cabecera Pagina, que contenga 3 métodos, el primer método que
obtenga el título, color y fuente de la página, el segundo método que indique como desea que
aparezca el título si centrado, derecha o izquierda y el tercer método que imprima todas las
propiedades.*/

type Alineacion = "izquierda" | "centro" | "derecha";

class CabeceraPagina {
  // Propiedades 
  private titulo: string;
  private color: string;
  private fuente: string;
  private alineacion: Alineacion;

  constructor(
    titulo: string = "Título por defecto",
    color: string = "#000000",
    fuente: string = "Arial",
    alineacion: Alineacion = "centro"
  ) {
    this.titulo = titulo;
    this.color = color;
    this.fuente = fuente;
    this.alineacion = alineacion;
  }

  // 1) Método que obtiene  título, color y fuente
  //    Aquí lo implemento como getter que devuelve un objeto con esos valores.
  obtenerPropiedades(): { titulo: string; color: string; fuente: string } {
    return {
      titulo: this.titulo,
      color: this.color,
      fuente: this.fuente,
    };
  }

  // También puedes crear setters si quieres permitir cambios:
  actualizarPropiedades(p: { titulo?: string; color?: string; fuente?: string }) {
    if (p.titulo !== undefined) this.titulo = p.titulo;
    if (p.color !== undefined) this.color = p.color;
    if (p.fuente !== undefined) this.fuente = p.fuente;
  }

  // 2) Método que indica cómo desea que aparezca el título (izquierda/centro/derecha)
  establecerAlineacion(a: Alineacion) {
    this.alineacion = a;
  }

  obtenerAlineacion(): Alineacion {
    return this.alineacion;
  }

  // 3) Método que imprime todas las propiedades 
  imprimirTodo(): string {
    const info = `Título: ${this.titulo}\nColor: ${this.color}\nFuente: ${this.fuente}\nAlineación: ${this.alineacion}`;
    console.log(info);
    return info;
  }
}

const cab = new CabeceraPagina("Mi Página", "#1a73e8", "Helvetica", "izquierda");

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

class Calculadora {
   
    private ultimoResultado: number;

    // Constructor inicializa el último resultado
    constructor() {
        this.ultimoResultado = 0; // Por defecto
    }

    // Método para sumar
    sumar(a: number, b: number): number {
        let r = a + b;
        this.ultimoResultado = r;
        return r;
    }

    // Método para restar
    restar(a: number, b: number): number {
        let r = a - b;
        this.ultimoResultado = r;
        return r;
    }

    // Multiplicar
    multiplicar(a: number, b: number): number {
        let r = a * b;
        this.ultimoResultado = r;
        return r;
    }

    // Dividir
    dividir(a: number, b: number): number {
        if (b === 0) {
            console.log("No se puede dividir entre 0");
            return NaN; // Esto devuelve Not-a-Number
        }
        let r = a / b;
        this.ultimoResultado = r;
        return r;
    }

    // Potencia
    potencia(base: number, exponente: number): number {
        let r = Math.pow(base, exponente);
        this.ultimoResultado = r;
        return r;
    }

    // Factorial (versión iterativa)
    factorial(n: number): number {
        if (n < 0) {
            console.log("El factorial no existe para números negativos");
            return NaN;
        }
        let r = 1;
        for (let i = 2; i <= n; i++) {
            r *= i;
        }
        this.ultimoResultado = r;
        return r;
    }

    // Método para obtener el último resultado
    getUltimoResultado(): number {
        return this.ultimoResultado;
    }
}

// Ejemplo de uso (esto sería como las pruebas)
let calc = new Calculadora();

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

class Cancion {
    // Atributos públicos
    public titulo: string;
    public genero: string;

    // Atributo privado

    private autor: string;

    // Constructor
    constructor(tituloParam: string, generoParam: string) {
        this.titulo = tituloParam;
        this.genero = generoParam;
        this.autor = ""; // Por defecto vacío
    }

    // Getter para autor
    getAutor(): string {
        return this.autor;
    }

    // Setter para autor
    setAutor(autorParam: string): void {
        this.autor = autorParam;
    }

    // Método para mostrar datos de la canción
    mostrarDatos(): void {
        console.log(`Título: ${this.titulo}`);
        console.log(`Género: ${this.genero}`);
        console.log(`Autor: ${this.autor ? this.autor : "Desconocido"}`);
    }
}

// Pruebas rápidas 
let cancion1 = new Cancion("Bohemian Rhapsody", "Rock");
cancion1.setAutor("Queen");
cancion1.mostrarDatos();

let cancion2 = new Cancion("Shape of You", "Pop");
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

class Cuenta {
    public nombre: string;
    public cantidad: number;
    public tipoCuenta: string;
    public numeroCuenta: string;

    constructor(nombreParam: string, cantidadParam: number, tipoCuentaParam: string, numeroCuentaParam: string) {
        this.nombre = nombreParam;
        this.cantidad = cantidadParam;
        this.tipoCuenta = tipoCuentaParam;
        this.numeroCuenta = numeroCuentaParam;
    }

    depositar(): void {
        if (this.cantidad < 5) {
            console.log(" El valor a depositar debe ser mayor a $5.00");
        } else {
            console.log(` Se ha depositado correctamente: $${this.cantidad.toFixed(2)}`);
        }
    }

    retirar(valor: number): void {
        if (valor < 5) {
            console.log(" El retiro debe ser mayor a $5.00");
        } else if (this.cantidad <= 0) {
            console.log(" No hay fondos en la cuenta");
        } else if (valor > this.cantidad) {
            console.log(` No puedes retirar $${valor.toFixed(2)} porque solo tienes $${this.cantidad.toFixed(2)}`);
        } else {
            this.cantidad -= valor;
            console.log(` Has retirado: $${valor.toFixed(2)}. Saldo restante: $${this.cantidad.toFixed(2)}`);
        }
    }

    mostrarDatos(): void {
        console.log(` Nombre: ${this.nombre}`);
        console.log(` Tipo de cuenta: ${this.tipoCuenta}`);
        console.log(` Número de cuenta: ${this.numeroCuenta}`);
    }
}


let cuenta1 = new Cuenta("Juan Pérez", 10, "Ahorro", "1234567890");

cuenta1.mostrarDatos();
cuenta1.depositar();
cuenta1.retirar(3);  // No cumple la condición mínima
cuenta1.retirar(8);  // Retiro válido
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

abstract class Persona {
    public nombre: string;
    public apellido: string;
    public direccion: string;
    public telefono: string;
    public edad: number;

    constructor(nombreP: string, apellidoP: string, direccionP: string, telefonoP: string, edadP: number) {
        this.nombre = nombreP;
        this.apellido = apellidoP;
        this.direccion = direccionP;
        this.telefono = telefonoP;
        this.edad = edadP;
    }

    // Método normal para validar la edad
    esMayorEdad(): void {
        if (this.edad >= 18) {
            console.log(`${this.nombre} es mayor de edad `);
        } else {
            console.log(`${this.nombre} es menor de edad `);
        }
    }

    // Método abstracto que obligará a las clases hijas a implementarlo
    abstract mostrarDatos(): void;
}

// Clase Empleado que hereda de Persona
class Empleado extends Persona {
    private sueldo: number = 0;

    cargarSueldo(sueldoP: number): void {
        if (sueldoP > 0) {
            this.sueldo = sueldoP;
        } else {
            console.log("El sueldo no puede ser negativo o cero.");
        }
    }

    imprimirSueldo(): void {
        console.log(` Sueldo: $${this.sueldo.toFixed(2)}`);
    }

    // Implementación obligatoria del método abstracto
    mostrarDatos(): void {
        console.log("----- DATOS DEL EMPLEADO -----");
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Apellido: ${this.apellido}`);
        console.log(`Dirección: ${this.direccion}`);
        console.log(`Teléfono: ${this.telefono}`);
        console.log(`Edad: ${this.edad}`);
    }
}

// Ejemplo de uso
let empleado1 = new Empleado("Carlos", "Ramírez", "Calle Falsa 123", "7777-8888", 25);
empleado1.esMayorEdad();
empleado1.cargarSueldo(850.75);
empleado1.mostrarDatos();
empleado1.imprimirSueldo();
