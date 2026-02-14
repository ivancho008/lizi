// Archivo principal de comportamiento: contador, tipo máquina de escribir, y animación de hojas

// ---------- CONFIGURACIÓN ----------
// Establece aquí la fecha/hora de inicio para que el contador muestre el tiempo real que llevan juntos.
// Formato aceptado: 'YYYY-MM-DDTHH:mm:ss' (por ejemplo: '2025-02-14T18:30:00')
let START_DATE = '2025-07-23T20:09:00';

// Mensaje que se escribirá poco a poco (reemplazado por el texto proporcionado)
const MENSAJE = `Hoy eres mi San Valentín y la mejor mujer del mundo.\nCuanto más tiempo paso contigo más te amo, eres el camino que finalmente le dio un propósito a mi vida.\nNunca olvides que en mi memoria siempre vivirás y espero que el día que falte en tu vida nunca llegue.`;

// ---------- ELEMENTOS ----------
const elMensaje = document.getElementById('mensaje');
const elContador = document.getElementById('contador');
const copa = document.getElementById('copa');
const lluvia = document.getElementById('lluvia');

// ---------- MÁQUINA DE ESCRIBIR ----------
function typeWriter(text, el, speed = 30) {
    el.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
        if (i >= text.length) { clearInterval(interval); return; }
        const char = text[i++];
        // preservar saltos de línea como <br>
        if (char === '\n') el.innerHTML += '<br>'; else el.innerHTML += char;
    }, speed);
}

// ---------- CONTADOR ----------
function updateCountdown() {
    const start = new Date(START_DATE);
    // Usar la hora de Colombia (America/Bogota) como referencia de "ahora"
    // Esto fuerza el cálculo del contador a la zona horaria colombiana.
    const nowBogota = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Bogota' }));
    let diff = Math.max(0, nowBogota - start); // ms

    const segundos = Math.floor(diff / 1000) % 60;
    const minutos = Math.floor(diff / (1000 * 60)) % 60;
    const horas = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));

    elContador.textContent = `${dias} días ${horas} horas ${minutos} minutos ${segundos} segundos`;
}

// NOTA: la fecha de inicio está fijada en el código (variable START_DATE). La edición por UI se ha desactivado.

// ---------- CREAR COPA (corazones estáticos) ----------
function crearCopa(cantidad = 120) {
    // limpiar
    copa.innerHTML = '';
    const ancho = copa.clientWidth || 420;
    const alto = copa.clientHeight || 260;
    for (let i = 0; i < cantidad; i++) {
    const hoja = document.createElement('div');
    hoja.className = 'hoja';
        // Posicionar en área oval
        const rx = ancho/2;
        const ry = alto/2;
        const t = Math.random() * Math.PI * 2;
        const r = Math.sqrt(Math.random()) * Math.min(rx,ry);
        const x = rx + Math.cos(t) * r - 11; // centrar
        const y = ry + Math.sin(t) * r - 11 - 10; // elevar un poco
        hoja.style.left = `${x}px`;
        hoja.style.top = `${y}px`;
        const scale = 0.9 + Math.random() * 1.2;
        const size = Math.round(18 * scale + 6);
        hoja.style.width = `${size}px`;
        hoja.style.height = `${size}px`;
        hoja.style.opacity = 0.8 + Math.random()*0.2;
        hoja.style.animationDelay = `${Math.random()*2}s`;
        // usar SVG para forma de corazón clara
        hoja.innerHTML = `<svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg"><path fill="url(#g)" d="M23.6,0c-2.9,0-5.6,1.4-7.6,3.6C13.9,1.4,11.2,0,8.3,0C3.7,0,0,3.7,0,8.3c0,4.8,3.6,8.7,11.1,14.6l2.9,2.4c0.7,0.6,1.7,0.6,2.3,0l2.9-2.4C28.4,17,32,13.1,32,8.3C32,3.7,28.3,0,23.6,0z"/></svg>`;
        // aplicar un degradado dinámico dentro del SVG
        const svg = hoja.querySelector('svg');
        const ns = 'http://www.w3.org/2000/svg';
        const grad = document.createElementNS(ns,'linearGradient'); grad.setAttribute('id','g'); grad.setAttribute('x1','0'); grad.setAttribute('x2','1');
        const stop1 = document.createElementNS(ns,'stop'); stop1.setAttribute('offset','0%'); stop1.setAttribute('stop-color','#ff7b94');
        const stop2 = document.createElementNS(ns,'stop'); stop2.setAttribute('offset','100%'); stop2.setAttribute('stop-color','#ff4d6d');
        grad.appendChild(stop1); grad.appendChild(stop2);
        const defs = document.createElementNS(ns,'defs'); defs.appendChild(grad);
        svg.insertBefore(defs, svg.firstChild);
        copa.appendChild(hoja);
    }
}

// ---------- CORAZONES EN CAÍDA ----------
function crearCorazonCaida(fromX) {
    const c = document.createElement('div');
    c.className = 'corazon-caida';
    const size = (Math.random()*20)+14;
    c.style.width = `${size}px`; c.style.height = `${size}px`;
    const left = (fromX !== undefined) ? fromX : (Math.random() * window.innerWidth);
    c.style.left = `${left}px`;
    const duration = 4 + Math.random()*6;
    c.style.animationDuration = `${duration}s`;
    // rotación inicial
    c.style.transform = `rotate(${Math.random()*40-20}deg)`;
    // insertar SVG corazón
    c.innerHTML = `<svg viewBox="0 0 32 29" xmlns="http://www.w3.org/2000/svg"><path fill="${'#ff6b85'}" d="M23.6,0c-2.9,0-5.6,1.4-7.6,3.6C13.9,1.4,11.2,0,8.3,0C3.7,0,0,3.7,0,8.3c0,4.8,3.6,8.7,11.1,14.6l2.9,2.4c0.7,0.6,1.7,0.6,2.3,0l2.9-2.4C28.4,17,32,13.1,32,8.3C32,3.7,28.3,0,23.6,0z"/></svg>`;
    lluvia.appendChild(c);
    // eliminar después
    setTimeout(()=> { c.remove(); }, (duration+0.2)*1000);
}

// Crear caídas periódicas desde la copa
function iniciarLluvia() {
    // cada X ms lanzar 1-3 corazones desde posiciones aleatorias dentro de la copa
    setInterval(()=>{
        const n = 1 + Math.floor(Math.random()*3);
        for (let i=0;i<n;i++){
            // calcular una X relativa a la copa
            const rect = copa.getBoundingClientRect();
            const x = rect.left + Math.random()*rect.width;
            crearCorazonCaida(x);
        }
    }, 600);
}

// ---------- HOJAS DE OTOÑO (caída por toda la pantalla) ----------
function crearHojaOtono() {
    const leaf = document.createElement('div');
    leaf.className = 'leaf-autumn fall wobble';
    // colores otoñales posibles
    const colors = ['#d97a2b','#c44d12','#f4a261','#a34b2a','#e07a5f','#b56d2a'];
    const color = colors[Math.floor(Math.random()*colors.length)];
    // tamaño aleatorio
    const scale = 0.8 + Math.random()*1.4;
    const w = Math.round(22*scale + 6);
    const h = Math.round(14*scale + 6);
    leaf.style.width = `${w}px`;
    leaf.style.height = `${h}px`;
    // posición inicial (puede comenzar ligeramente fuera de pantalla)
    const startX = Math.random() * window.innerWidth;
    leaf.style.left = `${startX}px`;
    leaf.style.top = `${-30 - Math.random()*40}px`;
    // duración y retraso
    const duration = 6 + Math.random()*9; // segundos
    const delay = Math.random()*2;
    leaf.style.animationDuration = `${duration}s`;
    leaf.style.animationDelay = `${delay}s`;
    // pequeña rotación inicial
    leaf.style.transform = `rotate(${Math.random()*80-40}deg)`;
    // insertar SVG hoja tipo arce (maple) para parecerse a la imagen adjunta
    // path diseñado para una silueta de hoja de arce; se rellena con el color seleccionado
    leaf.innerHTML = `
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
            <path d="M497.6 179.7c-15.6-10.6-78.5-49.9-106.6-57.6-17-5-65.3-13.8-83.5-14.9-12.3-0.8-27.8 0.7-39.5 5.2-12.5 4.9-31 16.1-44.9 23.7-7.3 4-18.2 8-26.1 7.5-9.8-0.7-32.8-6.9-45.4-10.2-15.8-4.1-42.9-7.7-58.2-3.8-10.2 2.6-23.6 10.9-28.7 19.1-5.6 9.1-4.9 23.9-7.6 34.9-3.7 15.2-14.6 36.8-22.6 52.8-8.4 16.6-18.1 32.5-25.7 49.2-6.9 15-11.4 30.3-13 46.7-1.2 12.7 0.5 25.7 5.5 37.4 4.2 9.8 10.6 18.6 14.4 28.6 6.8 18.5 5.4 37.7 5.7 56.9 0.2 13.7 2.2 27.6 6.7 40.6 4 12 11.2 22.9 19.6 32.6 7.8 9.1 16.7 17.6 27.4 23.3 8.7 4.6 19.3 7.2 28.9 6.1 10.5-1.2 18.8-7.9 27.6-13.1 9.4-5.6 19.4-10.2 29.6-14.4 33.6-13.4 68.8-21.7 103.4-33.1 36.9-12 75.7-28 112.3-43.6 11.7-4.7 23.6-9.1 33.7-16.3 9.1-6.5 16.2-15.4 20.9-25.2 5.6-11.2 7.6-23.9 6.6-36.3-1-13.3-6.5-28-14.3-39.7-5.8-8.8-13.4-16.5-20.8-24.2-9.6-10.2-19.4-20-28.8-30.6-8.1-9.1-14.3-19.3-20.1-29.6-5.6-9.7-11.2-19.5-17.1-29.1-3.9-6.3-15.2-21.4-18.8-28.2z" fill="${color}"/>
        </svg>`;
    // añadir y limpiar cuando termine
    lluvia.appendChild(leaf);
    const remover = () => { leaf.remove(); };
    leaf.addEventListener('animationend', remover, {once:true});
    // fallback
    setTimeout(remover, (duration+delay+0.5)*1000);
}

function iniciarOtono(freq = 600) {
    // frecuencia en ms: cada X ms lanzamos 1-2 hojas otoñales
    // lanzar una pequeña ráfaga inicial para que se vean hojas desde el principio
    for (let i=0;i<12;i++) {
        setTimeout(() => { createBurst(1 + Math.floor(Math.random()*3)); }, i*120);
    }
    setInterval(()=>{
        const n = 1 + Math.floor(Math.random()*2);
        for (let i=0;i<n;i++) crearHojaOtono();
    }, freq);

    function createBurst(count){
        for (let j=0;j<count;j++) crearHojaOtono();
    }
}

// ---------- INICIALIZACIÓN ----------
function iniciar() {
    // mostrar mensaje con efecto
    typeWriter(MENSAJE, elMensaje, 25);

    // crear copa y empezar la lluvia
    crearCopa(140);
    iniciarLluvia();
    // iniciar hojas otoñales por toda la pantalla
    iniciarOtono(900);

    // contador
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// arrancar cuando DOM listo
window.addEventListener('load', iniciar);
