// Dimensiones de la sala
const filas: number = 8;
const columnas: number = 10;

// PASO 1: Crear la sala vacía
let sala: number[][] = [];
for (let i = 0; i < filas; i++) {
  let fila: number[] = [];
  for (let j = 0; j < columnas; j++) {
    fila.push(0);
  }
  sala.push(fila);
}

// PASO 2: Mostrar la sala
function mostrarSala(matriz: number[][]): void {
  let encabezado = "    ";
  for (let c = 0; c < columnas; c++) {
    encabezado = encabezado + c + " ";
  }
  let resultado = encabezado + "\n";
  for (let fila = 0; fila < filas; fila++) {
    let lineaFila = " " + fila + "  ";
    for (let col = 0; col < columnas; col++) {
      if (matriz[fila][col] === 1) {
        lineaFila = lineaFila + "X ";
      } else {
        lineaFila = lineaFila + "L ";
      }
    }
    resultado = resultado + lineaFila + "\n";
  }
  console.log(resultado);
}

// PASO 3: Reservar asiento
function reservarAsiento(fila: number, columna: number): boolean {
  if (sala[fila][columna] === 1) {
    console.log("El asiento ya está ocupado");
    return false;
  }
  sala[fila][columna] = 1;
  console.log("Asiento reservado con éxito");
  return true;
}

// PASO 4: Contar asientos
function contarAsientos(): void {
  let ocupados: number = 0;
  let disponibles: number = 0;
  for (let fila = 0; fila < filas; fila++) {
    for (let col = 0; col < columnas; col++) {
      if (sala[fila][col] === 1) {
        ocupados = ocupados + 1;
      } else {
        disponibles = disponibles + 1;
      }
    }
  }
  console.log("Asientos ocupados: " + ocupados);
  console.log("Asientos disponibles: " + disponibles);
}

// PASO 5: Buscar asientos contiguos
function buscarContiguos(): void {
  for (let fila = 0; fila < filas; fila++) {
    for (let col = 0; col < columnas - 1; col++) {
      if (sala[fila][col] === 0 && sala[fila][col + 1] === 0) {
        console.log("Asientos contiguos encontrados en fila " + fila + ", columnas " + col + " y " + (col + 1));
        return;
      }
    }
  }
  console.log("No hay asientos contiguos disponibles");
}

// PRUEBAS
console.log("--- SALA VACÍA ---");
mostrarSala(sala);
contarAsientos();
buscarContiguos();

console.log("--- RESERVANDO ASIENTOS ---");
reservarAsiento(2, 3);
reservarAsiento(0, 0);
reservarAsiento(5, 7);
reservarAsiento(2, 3);

console.log("--- SALA ACTUALIZADA ---");
mostrarSala(sala);
contarAsientos();
buscarContiguos();

export {};