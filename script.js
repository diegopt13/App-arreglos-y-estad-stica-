// ====================== DEFINICIÓN DE DATOS ======================

const arregloUnicos = [4, 7, 4, 9, 2, 7, 5, 1, 1, 8];
const arrUnion1 = [12, 5, 8, 3];
const arrUnion2 = [7, 1, 9, 4];
const arregloModa = [3, 5, 2, 3, 8, 3, 5, 5, 7, 5];
const arrMin1 = [10, 25, 18, 30];
const arrMin2 = [15, 20, 22, 28];
const matrizCuadrada = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

// Funciones de ayuda visual
function formatearArreglo(arr) {
    return `[${arr.join(', ')}]`;
}

function actualizarResultado(elementId, contenidoHTML) {
    const elemento = document.getElementById(elementId);
    elemento.innerHTML = contenidoHTML;
    // Animación sutil
    elemento.style.transform = 'scale(0.98)';
    setTimeout(() => {
        elemento.style.transform = 'scale(1)';
    }, 150);
}

// 1. Valores únicos
function obtenerUnicos(arr) {
    let unicos = [];
    for (let i = 0; i < arr.length; i++) {
        let valor = arr[i];
        if (arr.indexOf(valor) === arr.lastIndexOf(valor)) {
            unicos.push(valor);
        }
    }
    return unicos;
}

// 2. Unión ordenada ascendente
function unionAscendente(arr1, arr2) {
    let union = [...arr1, ...arr2];
    union.sort((a, b) => a - b);
    return union;
}

// 3. Moda
function calcularModa(arr) {
    let frecuencias = {};
    for (let num of arr) {
        frecuencias[num] = (frecuencias[num] || 0) + 1;
    }
    
    let maxFrec = 0;
    for (let num in frecuencias) {
        if (frecuencias[num] > maxFrec) {
            maxFrec = frecuencias[num];
        }
    }
    
    let modas = [];
    for (let num in frecuencias) {
        if (frecuencias[num] === maxFrec) {
            modas.push(Number(num));
        }
    }
    return { modas, repeticiones: maxFrec };
}

// 4. Mínimos por posición y orden descendente
function minimosPorPosicionDesc(arr1, arr2) {
    let minimos = [];
    for (let i = 0; i < arr1.length; i++) {
        minimos.push(Math.min(arr1[i], arr2[i]));
    }
    minimos.sort((a, b) => b - a);
    return minimos;
}

// 5. Diagonal principal
function diagonalPrincipal(matriz) {
    let diagonal = [];
    for (let i = 0; i < matriz.length; i++) {
        diagonal.push(matriz[i][i]);
    }
    return diagonal;
}

// ====================== EVENTOS ======================

document.getElementById('btnUnicos').addEventListener('click', () => {
    const unicos = obtenerUnicos(arregloUnicos);
    actualizarResultado('resultUnicos', `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><i class="fas fa-database"></i> <strong>Original:</strong> ${formatearArreglo(arregloUnicos)}</div>
            <div><i class="fas fa-gem" style="color: #fbbf24;"></i> <strong>Únicos:</strong> ${formatearArreglo(unicos)}</div>
            <div style="font-size: 0.85rem; color: #a0aec0; margin-top: 8px;">
                <i class="fas fa-info-circle"></i> Elementos con frecuencia = 1
            </div>
        </div>
    `);
});

document.getElementById('btnUnionAsc').addEventListener('click', () => {
    const union = unionAscendente(arrUnion1, arrUnion2);
    actualizarResultado('resultUnionAsc', `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><i class="fas fa-layer-group"></i> <strong>Arreglo A:</strong> ${formatearArreglo(arrUnion1)}</div>
            <div><i class="fas fa-layer-group"></i> <strong>Arreglo B:</strong> ${formatearArreglo(arrUnion2)}</div>
            <div><i class="fas fa-arrow-up"></i> <strong>Unión ascendente:</strong> ${formatearArreglo(union)}</div>
        </div>
    `);
});

document.getElementById('btnModa').addEventListener('click', () => {
    const { modas, repeticiones } = calcularModa(arregloModa);
    actualizarResultado('resultModa', `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><i class="fas fa-chart-simple"></i> <strong>Datos:</strong> ${formatearArreglo(arregloModa)}</div>
            <div><i class="fas fa-trophy" style="color: #fbbf24;"></i> <strong>Moda(s):</strong> ${formatearArreglo(modas)}</div>
            <div><i class="fas fa-repeat"></i> <strong>Frecuencia:</strong> ${repeticiones} vez/veces</div>
        </div>
    `);
});

document.getElementById('btnMinimosDesc').addEventListener('click', () => {
    const minimosDesc = minimosPorPosicionDesc(arrMin1, arrMin2);
    actualizarResultado('resultMinimosDesc', `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><i class="fas fa-list"></i> <strong>Arreglo X:</strong> ${formatearArreglo(arrMin1)}</div>
            <div><i class="fas fa-list"></i> <strong>Arreglo Y:</strong> ${formatearArreglo(arrMin2)}</div>
            <div><i class="fas fa-arrow-down"></i> <strong>Mínimos descendente:</strong> ${formatearArreglo(minimosDesc)}</div>
        </div>
    `);
});

document.getElementById('btnDiagonal').addEventListener('click', () => {
    const diag = diagonalPrincipal(matrizCuadrada);
    const matrizFormateada = matrizCuadrada.map(fila => `  ${formatearArreglo(fila)}`).join('<br>');
    actualizarResultado('resultDiagonal', `
        <div style="display: flex; flex-direction: column; gap: 8px;">
            <div><i class="fas fa-border-all"></i> <strong>Matriz (3x3):</strong><br>${matrizFormateada}</div>
            <div><i class="fas fa-arrow-right"></i> <strong>Diagonal principal:</strong> ${formatearArreglo(diag)}</div>
            <div style="font-size: 0.85rem; color: #a0aec0;">
                <i class="fas fa-lightbulb"></i> Posiciones: (0,0), (1,1), (2,2)
            </div>
        </div>
    `);
});