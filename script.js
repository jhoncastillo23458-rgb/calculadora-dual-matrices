const pantalla = document.getElementById('pantalla');
const menuModos = document.getElementById('menu-modos');
const submenuMatrices = document.getElementById('submenu-matrices');
const btnM = document.getElementById('btn-modo-m');
let operacionMatrizActual = '';

// CONTROL DE MENÚS
btnM.addEventListener('click', (e) => {
    e.stopPropagation();
    menuModos.classList.toggle('show');
    submenuMatrices.classList.remove('show');
});

document.getElementById('trigger-matrices').addEventListener('click', (e) => {
    e.stopPropagation();
    submenuMatrices.classList.toggle('show');
});

document.addEventListener('click', () => {
    menuModos.classList.remove('show');
    submenuMatrices.classList.remove('show');
});

// ENTRAR AL MODO MATRICES
document.querySelectorAll('#submenu-matrices .item-menu').forEach(item => {
    item.addEventListener('click', () => {
        operacionMatrizActual = item.getAttribute('data-op');
        document.getElementById('seccion-normal').style.display = 'none';
        document.getElementById('seccion-matrices').style.display = 'block';
        document.getElementById('titulo-operacion').innerText = item.innerText;

        // Ocultar matriz B si es transpuesta
        document.getElementById('box-matriz-b').style.display = 
            (operacionMatrizActual === 'transpuesta') ? 'none' : 'block';

        generateMatrixInputs('A');
        if(operacionMatrizActual !== 'transpuesta') generateMatrixInputs('B');
    });
});

// LÓGICA DE CÁLCULO DE MATRICES (=)
document.getElementById('btn-ejecutar-op').addEventListener('click', () => {
    const A = getMatrix('A');
    let res = [];
    try {
        if (operacionMatrizActual === 'suma') {
            const B = getMatrix('B');
            res = A.map((r, i) => r.map((v, j) => v + B[i][j]));
        } else if (operacionMatrizActual === 'resta') {
            const B = getMatrix('B');
            res = A.map((r, i) => r.map((v, j) => v - B[i][j]));
        } else if (operacionMatrizActual === 'multiplicacion') {
            const B = getMatrix('B');
            res = A.map(row => B[0].map((_, i) => row.reduce((acc, _, j) => acc + row[j] * B[j][i], 0)));
        } else if (operacionMatrizActual === 'transpuesta') {
            res = A[0].map((_, c) => A.map(r => r[c]));
        }
        showResult(res);
    } catch (e) { alert("Error en dimensiones"); }
});

// FUNCIONES AUXILIARES
function generateMatrixInputs(id) {
    const rows = document.getElementById(`rows${id}`).value;
    const cols = document.getElementById(`cols${id}`).value;
    const grid = document.getElementById(`matrix${id}`);
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${cols}, auto)`;
    for (let i = 0; i < rows * cols; i++) {
        const input = document.createElement('input');
        input.type = 'number'; input.value = '0'; input.className = `cell-${id}`;
        grid.appendChild(input);
    }
}

function getMatrix(id) {
    const rows = parseInt(document.getElementById(`rows${id}`).value);
    const cols = parseInt(document.getElementById(`cols${id}`).value);
    const inputs = document.getElementsByClassName(`cell-${id}`);
    let m = [];
    for (let i = 0; i < rows; i++) {
        m[i] = [];
        for (let j = 0; j < cols; j++) { m[i][j] = Number(inputs[i * cols + j].value); }
    }
    return m;
}

function showResult(m) {
    const grid = document.getElementById('resultMatrix');
    grid.innerHTML = '';
    grid.style.gridTemplateColumns = `repeat(${m[0].length}, auto)`;
    m.flat().forEach(v => {
        const d = document.createElement('div');
        d.style.cssText = "width:40px; height:30px; background:#1a1a2e; border:1px solid #4ecca3; color:#4ecca3; text-align:center; line-height:30px; border-radius:4px;";
        d.innerText = v;
        grid.appendChild(d);
    });
}

// VOLVER Y CALC NORMAL
document.getElementById('btn-volver').addEventListener('click', () => {
    document.getElementById('seccion-matrices').style.display = 'none';
    document.getElementById('seccion-normal').style.display = 'block';
});

document.querySelectorAll('.btn-calc').forEach(boton => {
    boton.addEventListener('click', () => {
        const texto = boton.innerText;
        if (boton.id === 'c') { pantalla.innerText = '0'; return; }
        if (boton.id === 'borrar') { pantalla.innerText = pantalla.innerText.slice(0, -1) || '0'; return; }
        if (boton.id === 'igual') { try { pantalla.innerText = eval(pantalla.innerText); } catch { pantalla.innerText = 'Error'; } return; }
        pantalla.innerText = (pantalla.innerText === '0') ? texto : pantalla.innerText + texto;
    });
});