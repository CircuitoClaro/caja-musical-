/* ============================================================
   LA CAJITA DE MÚSICA & CARRUSEL DE CRISTAL • PARA MI NIÑA HERMOSA ❤️🎠
   Escena 3D en Three.js: Base de Terciopelo Burdeos, Llave Dorada 3D,
   Cilindro Musical, Cúpula de Cristal, 8 Joyas de Carrusel Subiendo y Bajando,
   Corazón Central, Mariposas 3D Aleteando, Libro Pop-Up & Melodía Real
   ============================================================ */

/* ============================================================
   1. CONFIGURACIÓN Y MENSAJES ROMÁNTICOS
   ============================================================ */
const CONFIG = {
  girlName: "Mi Niña Hermosa",
  yourName: "Jose",

  // 8 Joyas del Carrusel con sus ilustraciones generadas (0.png .. 7.png)
  scenes: [
    {
      roman: "I",
      era: "Joya I • La Primera Nota",
      symbol: "🗝️",
      color: "#f3cf85",
      accent: "#ff9ebb",
      img: "./0.png",
      title: "Cuando Empezaste a Iluminar Mis Días",
      desc: "Todo empezó con una nota suave en medio de mi rutina. Bastó conocerte un poquito para saber que tenías algo mágico, pero nunca imaginé cuánto llegarías a iluminar mi vida entera."
    },
    {
      roman: "II",
      era: "Joya II • Alitas De Cristal",
      symbol: "🦋",
      color: "#ffb3c6",
      accent: "#f3cf85",
      img: "./1.png",
      title: "Tu Sonrisa Se Quedó En Mi Mente",
      desc: "Tu risa y tus ocurrencias tienen el poder de alegrarme cualquier día. Cuando sonríes siento que todo alrededor florece y que no hay lugar más bonito que estar cerca de ti."
    },
    {
      roman: "III",
      era: "Joya III • El Baile Del Carrusel",
      symbol: "🎠",
      color: "#fff0cf",
      accent: "#ff85a6",
      img: "./2.png",
      title: "Cómo Cambias Mi Día Con Un Mensaje",
      desc: "Cada vez que llega un mensaje tuyo mi mundo da una vuelta bonita. Me encanta hablar contigo sin mirar la hora, reírme de todo y quedarme siempre con ganas de seguir escuchándote."
    },
    {
      roman: "IV",
      era: "Joya IV • Bajo Nuestra Cúpula",
      symbol: "🌹",
      color: "#ff6b8b",
      accent: "#f3cf85",
      img: "./3.png",
      title: "La Paz Que Siento Contigo",
      desc: "Me enamora tu ternura, tu esencia tan genuina y la calma tan bonita que transmites. Contigo siento un refugio hermoso donde solo quiero cuidarte y hacerte feliz."
    },
    {
      roman: "V",
      era: "Joya V • Corazón En Compás",
      symbol: "💎",
      color: "#ff4d79",
      accent: "#fff0cf",
      img: "./4.png",
      title: "El Instante En Que Lo Supe Todo",
      desc: "Hubo un momento en el que entendí que lo nuestro no era algo pasajero: mi corazón ya late a tu compás y eres lo primero bonito en lo que pienso al despertar y antes de dormir."
    },
    {
      roman: "VI",
      era: "Joya VI • Luna Nacarada",
      symbol: "🌙",
      color: "#ffd9e6",
      accent: "#f3cf85",
      img: "./5.png",
      title: "Mi Pensamiento Favorito Cada Noche",
      desc: "Hasta cuando termina el día sigues aquí en mi mente. Deseo que cada noche descanses sabiendo que tienes a alguien que te piensa bonito y te quiere con todo el corazón."
    },
    {
      roman: "VII",
      era: "Joya VII • Cisnes De Oro Rosa",
      symbol: "🦢",
      color: "#f3cf85",
      accent: "#ffb3c6",
      img: "./6.png",
      title: "Todos Los Sueños Que Quiero Contigo",
      desc: "Sueño con mil citas hermosas, paseos de la mano, abrazos largos, miradas cómplices y recuerdos nuevos a tu lado. Quiero seguir construyendo momentos inolvidables contigo."
    },
    {
      roman: "VIII",
      era: "Joya VIII • El Cofre De Mi Promesa",
      symbol: "❤️",
      color: "#ff4d79",
      accent: "#f3cf85",
      img: "./7.png",
      title: "Cada Día Te Amo Muchísimo Más",
      desc: "Si guardé todo esto en una cajita de música es para que nunca lo dudes, mi niña hermosa: hoy te amo muchísimo más que ayer, y mañana te amaré aún más."
    }
  ],

  // Etapas al dar cuerda con la Llave Dorada (0 a 100)
  windupStages: [
    {
      min: 0,
      pill: "Melodía Suave",
      title: "El primer giro de la llave",
      quote: "«Una sola nota bastó para que mi corazón supiera que tú eras especial, mi niña hermosa.»"
    },
    {
      min: 30,
      pill: "Vals De Cristal",
      title: "Tu sonrisa en cada vuelta",
      quote: "«Con cada giro recuerdo lo mucho que me encanta verte feliz y escuchar tu voz.»"
    },
    {
      min: 65,
      pill: "Encanto Dorado",
      title: "Enamorándome más de ti",
      quote: "«La música suena más fuerte porque lo que siento por ti crece sin detenerse cada día.»"
    },
    {
      min: 92,
      pill: "Cuerda Infinita ∞",
      title: "Te amo muchísimo más",
      quote: "«¡Cuerda al máximo! Mientras esta cajita gire, mi promesa es cuidarte, consentirte y amarte siempre más.»"
    }
  ],

  // 12 Razones liberadas por las Mariposas de Cristal
  butterflyReasons: [
    "«Porque tu sonrisa tiene la magia de arreglar hasta el día más cansado.»",
    "«Porque tu voz y tu ternura me dan una paz que no encuentro en ningún otro lugar.»",
    "«Porque me encanta cómo eres: auténtica, dulce, preciosa y única.»",
    "«Porque cada conversación contigo se vuelve mi momento favorito del día.»",
    "«Porque tus ojos y tu forma de mirar me tienen completamente enamorado.»",
    "«Porque contigo aprendí que querer bonito se siente ligero, cálido y hermoso.»",
    "«Porque siempre me haces sonreír incluso cuando no estás físicamente al lado mío.»",
    "«Porque quiero celebrar tus logros, abrazar tus días difíciles y cuidarte siempre.»",
    "«Porque cada detalle tuyo —grande o chiquito— me enamora un poquito más.»",
    "«Porque eres mi niña hermosa y no cambio un segundo contigo por nada del mundo.»",
    "«Porque quiero mil abrazos, mil besos y mil aventuras de la mano contigo.»",
    "«❤️ ¡Todas las mariposas llevan el mismo mensaje: te amo muchísimo más de lo que imaginas!»"
  ],

  loveRainPhrases: [
    "❤️ Te amo muchísimo, mi niña hermosa",
    "🦋 Eres lo más bonito de mi vida",
    "🎠 Cada vuelta contigo es mágica",
    "🌹 Quiero consentirte todos los días",
    "💎 Mi corazón es tuyo por completo",
    "🗝️ Hoy te amo más que ayer"
  ],

  // Notas de una melodía romántica de cajita musical (Frecuencias en Hz)
  musicBoxMelody: [
    523.25, 659.25, 783.99, 1046.50, 987.77, 783.99,
    659.25, 698.46, 880.00, 783.99, 659.25, 587.33,
    523.25, 659.25, 783.99, 1046.50, 1174.66, 1046.50,
    987.77, 880.00, 783.99, 659.25, 587.33, 523.25
  ]
};

/* ============================================================
   2. ESTADO GLOBAL
   ============================================================ */
const state = {
  entered: false,
  isPlayingMusic: false,
  sfxEnabled: true,
  seenScenes: new Set(),
  activeSceneIdx: 0,
  tourActive: false,
  tourTimer: null,
  windupPower: 28,       // 0..100
  windupBoost: 0,        // impulso extra al girar llave
  keyRotation: 0,        // ángulo acumulado de la llave 3D
  melodyNoteIdx: 0,
  autoMelodyPlaying: false,
  butterflyCount: 0,
  shyClicks: 0,
  cameraMode: "carousel"
};

let scene, camera, renderer, raycaster, pointerVec;
let carouselRoot, carouselSpinGroup, windupKey3D, musicCylinder3D, centralHeartMesh, centralHeartHalo;
let sceneNodes = [];
let butterflies3D = [];
let champagneDustField, petalField;
let overlayParticles = [];
let audioCtx = null;
let portalAnimId = null;

// Cámara esférica suave
const camState = {
  theta: 0.35,
  phi: 1.14,
  radius: 54,
  targetTheta: 0.35,
  targetPhi: 1.14,
  targetRadius: 54,
  lookAt: new THREE.Vector3(0, 2.2, 0),
  targetLookAt: new THREE.Vector3(0, 2.2, 0),
  autoRotate: true,
  isDragging: false,
  dragMoved: false,
  lastX: 0,
  lastY: 0,
  pinchDist: 0
};

/* ============================================================
   3. INICIALIZACIÓN PRINCIPAL
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initPortalBackground();
  initThreeCarousel();
  initOverlayCanvas();
  buildDrawerScenesList();
  bindUIEvents();
  updateWindupUI(false);
});

/* ============================================================
   4. PORTAL INICIAL (PARTÍCULAS Y PÉTALOS SUAVES 2D)
   ============================================================ */
function initPortalBackground() {
  const canvas = document.getElementById("portalCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const motes = Array.from({ length: 72 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 2.2 + 0.7,
    speed: Math.random() * 0.00032 + 0.00012,
    drift: (Math.random() - 0.5) * 0.00015,
    alpha: Math.random() * 0.6 + 0.2,
    rose: Math.random() > 0.55
  }));

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const m of motes) {
      m.y -= m.speed;
      m.x += m.drift;
      if (m.y < -0.02) {
        m.y = 1.02;
        m.x = Math.random();
      }
      ctx.beginPath();
      ctx.arc(m.x * canvas.width, m.y * canvas.height, m.r, 0, Math.PI * 2);
      ctx.fillStyle = m.rose
        ? `rgba(255, 158, 187, ${m.alpha})`
        : `rgba(243, 207, 133, ${m.alpha})`;
      ctx.fill();
    }

    portalAnimId = requestAnimationFrame(loop);
  }
  loop();
}

/* ============================================================
   5. SINTETIZADOR DE CAJITA DE MÚSICA REAL (WEB AUDIO API)
   ============================================================ */
function ensureAudioCtx() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playMusicBoxNote(freq = 783.99, duration = 0.85, gainLevel = 0.08) {
  if (!state.sfxEnabled) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Tono fundamental cristalino + armónico agudo tipo púa metálica
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "sine";
  osc1.frequency.setValueAtTime(freq, now);

  osc2.type = "triangle";
  osc2.frequency.setValueAtTime(freq * 2, now);

  const overtoneGain = ctx.createGain();
  overtoneGain.gain.setValueAtTime(0.16, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainLevel, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(gain);
  osc2.connect(overtoneGain);
  overtoneGain.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration);
  osc2.stop(now + duration);
}

function playNextMelodyNote() {
  const notes = CONFIG.musicBoxMelody;
  const freq = notes[state.melodyNoteIdx % notes.length];
  state.melodyNoteIdx = (state.melodyNoteIdx + 1) % notes.length;
  playMusicBoxNote(freq, 0.95, 0.085);
}

function playChordSparkle() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    setTimeout(() => playMusicBoxNote(f, 0.9, 0.055), i * 85);
  });
}

function playFullMusicBoxSequence() {
  if (state.autoMelodyPlaying) return;
  state.autoMelodyPlaying = true;
  showToast("🎶 Escuchando la melodía de nuestra cajita musical...");

  const notes = CONFIG.musicBoxMelody;
  notes.forEach((freq, i) => {
    setTimeout(() => {
      playMusicBoxNote(freq, 0.78, 0.075);
      state.windupBoost = Math.min(1.8, state.windupBoost + 0.14);
      state.keyRotation += 0.35;
      if (i === notes.length - 1) {
        state.autoMelodyPlaying = false;
      }
    }, i * 240);
  });
}

/* ============================================================
   6. TEXTURAS PROCEDURALES Y ARTE DE RESPALDO
   ============================================================ */
function createGlowTexture(innerColor, outerColor) {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.24, innerColor);
  g.addColorStop(0.6, outerColor);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function generateFallbackArtwork(sceneItem) {
  const c = document.createElement("canvas");
  c.width = 520;
  c.height = 520;
  const ctx = c.getContext("2d");

  const bg = ctx.createRadialGradient(260, 230, 20, 260, 260, 320);
  bg.addColorStop(0, "#461126");
  bg.addColorStop(0.6, "#210712");
  bg.addColorStop(1, "#0d0308");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 520, 520);

  ctx.strokeStyle = sceneItem.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(260, 245, 130, 0, Math.PI * 2);
  ctx.stroke();

  ctx.font = "86px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(sceneItem.symbol, 260, 245);
  return c.toDataURL("image/png");
}

/* ============================================================
   7. CONSTRUCCIÓN DEL CARRUSEL & CAJITA DE MÚSICA 3D
   ============================================================ */
function buildHeartGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.65);
  s.bezierCurveTo(0.55, 1.7, 1.95, 1.45, 1.95, 0.3);
  s.bezierCurveTo(1.95, -0.65, 0.9, -1.25, 0, -1.95);
  s.bezierCurveTo(-0.9, -1.25, -1.95, -0.65, -1.95, 0.3);
  s.bezierCurveTo(-1.95, 1.45, -0.55, 1.7, 0, 0.65);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.72,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 2,
    bevelSize: 0.28,
    bevelThickness: 0.32
  });
  geo.center();
  return geo;
}

function buildCarouselFigure(typeIdx, accentHex) {
  const group = new THREE.Group();

  const pearlMat = new THREE.MeshPhongMaterial({
    color: 0xfff5ee,
    emissive: 0x522138,
    emissiveIntensity: 0.25,
    shininess: 115,
    specular: 0xffe4b8
  });

  const goldMat = new THREE.MeshPhongMaterial({
    color: 0xf3cf85,
    emissive: 0x6b4710,
    emissiveIntensity: 0.35,
    shininess: 120,
    specular: 0xffffff
  });

  const gemMat = new THREE.MeshPhongMaterial({
    color: new THREE.Color(accentHex),
    emissive: new THREE.Color(accentHex),
    emissiveIntensity: 0.5,
    shininess: 130,
    transparent: true,
    opacity: 0.9
  });

  const variant = typeIdx % 3;

  if (variant === 0) {
    // Caballito estilizado de porcelana nacarada y oro
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.15, 20, 16), pearlMat);
    body.scale.set(1.45, 0.85, 0.78);
    group.add(body);

    const saddle = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 10, 22), gemMat);
    saddle.rotation.y = Math.PI / 2;
    saddle.position.y = 0.15;
    group.add(saddle);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.45, 1.45, 14), pearlMat);
    neck.position.set(1.05, 0.92, 0);
    neck.rotation.z = -0.45;
    group.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 14), pearlMat);
    head.scale.set(1.35, 0.88, 0.8);
    head.position.set(1.52, 1.56, 0);
    head.rotation.z = -0.35;
    group.add(head);

    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.65, 10), goldMat);
    crest.position.set(1.55, 2.02, 0);
    crest.rotation.z = -0.3;
    group.add(crest);

    // Patitas elegantes
    [[-0.85, -0.78, 0.28], [-0.85, -0.78, -0.28], [0.85, -0.65, 0.28], [0.85, -0.65, -0.28]].forEach(([lx, ly, lz], i) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 1.15, 10), goldMat);
      leg.position.set(lx, ly, lz);
      leg.rotation.z = i >= 2 ? 0.38 : -0.26;
      group.add(leg);
    });
  } else if (variant === 1) {
    // Cisne de Cristal Nacarado
    const body = new THREE.Mesh(new THREE.SphereGeometry(1.18, 22, 18), pearlMat);
    body.scale.set(1.38, 0.78, 0.92);
    group.add(body);

    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 14), gemMat);
      wing.scale.set(1.25, 0.62, 0.22);
      wing.position.set(-0.25, 0.42, side * 0.72);
      wing.rotation.set(side * 0.35, 0, -0.2);
      group.add(wing);
    }

    const neck = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.16, 12, 22, Math.PI * 1.15), pearlMat);
    neck.position.set(1.0, 0.78, 0);
    neck.rotation.z = -0.2;
    group.add(neck);

    const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
    crown.position.set(1.48, 1.66, 0);
    group.add(crown);
  } else {
    // Corazón Alado de Cristal
    const miniHeart = new THREE.Mesh(buildHeartGeometry(), gemMat);
    miniHeart.scale.set(0.62, 0.62, 0.62);
    group.add(miniHeart);

    const halo = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.07, 10, 28), goldMat);
    halo.rotation.x = 0.45;
    group.add(halo);

    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.4, 8), pearlMat);
      wing.scale.set(0.4, 1, 0.25);
      wing.position.set(side * 1.15, 0.25, 0);
      wing.rotation.z = -side * 1.05;
      group.add(wing);
    }
  }

  return group;
}

function buildButterfly3DMesh(colorHex) {
  const group = new THREE.Group();
  const wingMat = new THREE.MeshPhongMaterial({
    color: new THREE.Color(colorHex),
    emissive: new THREE.Color(colorHex),
    emissiveIntensity: 0.65,
    shininess: 110,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide
  });

  const bodyMat = new THREE.MeshBasicMaterial({ color: 0xffe6b3 });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.75, 8), bodyMat);
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0);
  wingShape.bezierCurveTo(0.45, 0.68, 1.05, 0.48, 0.82, 0.05);
  wingShape.bezierCurveTo(0.95, -0.35, 0.42, -0.68, 0, -0.15);
  const wingGeo = new THREE.ShapeGeometry(wingShape);

  const leftWing = new THREE.Mesh(wingGeo, wingMat);
  const rightWing = new THREE.Mesh(wingGeo, wingMat);
  rightWing.scale.x = -1;

  group.add(leftWing, rightWing);
  group.userData.leftWing = leftWing;
  group.userData.rightWing = rightWing;
  return group;
}

function initThreeCarousel() {
  const canvas = document.getElementById("carouselCanvas");
  if (!canvas || typeof THREE === "undefined") {
    init2DFallback();
    return;
  }

  try {
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x11040b, 0.0046);

    const isPortrait = window.innerHeight > window.innerWidth;
    camState.radius = camState.targetRadius = isPortrait ? 72 : 52;

    camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 700);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x11040b, 1);

    raycaster = new THREE.Raycaster();
    pointerVec = new THREE.Vector2();

    // Iluminación Cálida Champagne & Rosa Cuarzo
    scene.add(new THREE.AmbientLight(0xf6d8e4, 0.72));

    const keyLight = new THREE.PointLight(0xffe0a3, 2.3, 180);
    keyLight.position.set(18, 28, 26);

    const roseLight = new THREE.PointLight(0xff7aa8, 2.1, 180);
    roseLight.position.set(-22, 12, 20);

    const rimLight = new THREE.DirectionalLight(0xfff4df, 0.95);
    rimLight.position.set(0, 24, -28);

    const innerDomeLight = new THREE.PointLight(0xffb3c6, 1.7, 50);
    innerDomeLight.position.set(0, 3.5, 0);

    scene.add(keyLight, roseLight, rimLight, innerDomeLight);

    const goldGlowTex = createGlowTexture("rgba(255, 232, 180, 0.95)", "rgba(243, 207, 133, 0.25)");
    const roseGlowTex = createGlowTexture("rgba(255, 175, 202, 0.95)", "rgba(255, 77, 121, 0.24)");

    carouselRoot = new THREE.Group();
    scene.add(carouselRoot);

    const goldMat = new THREE.MeshPhongMaterial({
      color: 0xf3cf85,
      emissive: 0x6b450f,
      emissiveIntensity: 0.38,
      shininess: 120,
      specular: 0xffffff
    });

    const velvetMat = new THREE.MeshPhongMaterial({
      color: 0x4d1026,
      emissive: 0x22040f,
      emissiveIntensity: 0.35,
      shininess: 35,
      specular: 0x883252
    });

    const pearlMat = new THREE.MeshPhongMaterial({
      color: 0xfff6f0,
      emissive: 0x4a2334,
      emissiveIntensity: 0.22,
      shininess: 110,
      specular: 0xffe9c8
    });

    // ------------------------------------------------------------
    // A) BASE DE CAJITA DE MÚSICA (TERCIOPELO BURDEOS + ORO)
    // ------------------------------------------------------------
    const baseGroup = new THREE.Group();
    baseGroup.position.y = -7.2;
    carouselRoot.add(baseGroup);

    const lowerBase = new THREE.Mesh(new THREE.CylinderGeometry(16.8, 18.2, 4.2, 48), velvetMat);
    baseGroup.add(lowerBase);

    const topTrimRing = new THREE.Mesh(new THREE.TorusGeometry(16.7, 0.38, 14, 64), goldMat);
    topTrimRing.rotation.x = Math.PI / 2;
    topTrimRing.position.y = 2.05;
    baseGroup.add(topTrimRing);

    const bottomTrimRing = new THREE.Mesh(new THREE.TorusGeometry(18.2, 0.45, 14, 64), goldMat);
    bottomTrimRing.rotation.x = Math.PI / 2;
    bottomTrimRing.position.y = -2.0;
    baseGroup.add(bottomTrimRing);

    // 6 patitas doradas torneadas
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 14), goldMat);
      foot.position.set(Math.cos(a) * 16.4, -2.55, Math.sin(a) * 16.4);
      baseGroup.add(foot);
    }

    // Ventana frontal con Cilindro Musical de Púas Giratorio
    const nicheFrame = new THREE.Mesh(new THREE.BoxGeometry(7.2, 2.3, 1.4), goldMat);
    nicheFrame.position.set(0, 0, 17.0);
    baseGroup.add(nicheFrame);

    const nicheBackdrop = new THREE.Mesh(
      new THREE.BoxGeometry(6.4, 1.75, 1.5),
      new THREE.MeshPhongMaterial({ color: 0x1a050d, shininess: 80 })
    );
    nicheBackdrop.position.set(0, 0, 17.02);
    baseGroup.add(nicheBackdrop);

    musicCylinder3D = new THREE.Group();
    musicCylinder3D.position.set(0, 0, 17.55);
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 5.2, 20), goldMat);
    drum.rotation.z = Math.PI / 2;
    musicCylinder3D.add(drum);
    for (let p = 0; p < 24; p++) {
      const pin = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 6), pearlMat);
      const px = -2.2 + (p / 23) * 4.4;
      const pa = p * 1.15;
      pin.position.set(px, Math.cos(pa) * 0.6, Math.sin(pa) * 0.6);
      musicCylinder3D.add(pin);
    }
    baseGroup.add(musicCylinder3D);

    // Llave Dorada de Cuerda 3D (visible girando detrás/costado)
    windupKey3D = new THREE.Group();
    windupKey3D.position.set(0, 0, -18.5);

    const keyStem = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 3.2, 12), goldMat);
    keyStem.rotation.x = Math.PI / 2;
    keyStem.position.z = -1.2;
    windupKey3D.add(keyStem);

    const keyBowL = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.22, 12, 28), goldMat);
    keyBowL.position.set(-1.1, 0, -2.9);
    const keyBowR = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.22, 12, 28), goldMat);
    keyBowR.position.set(1.1, 0, -2.9);
    const keyTip = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), pearlMat);
    keyTip.position.set(0, 0, -2.9);
    windupKey3D.add(keyBowL, keyBowR, keyTip);
    baseGroup.add(windupKey3D);

    // ------------------------------------------------------------
    // B) CARRUSEL GIRATORIO (PLATAFORMA, COLUMNA, CORAZÓN, CÚPULA)
    // ------------------------------------------------------------
    carouselSpinGroup = new THREE.Group();
    carouselRoot.add(carouselSpinGroup);

    // Plataforma espejo rosa-champagne
    const platform = new THREE.Mesh(
      new THREE.CylinderGeometry(15.2, 15.6, 0.7, 48),
      new THREE.MeshPhongMaterial({
        color: 0x3b0e20,
        emissive: 0x1c050f,
        shininess: 140,
        specular: 0xffe4c4
      })
    );
    platform.position.y = -4.75;
    carouselSpinGroup.add(platform);

    // 24 Perlas luminosas alrededor de la plataforma
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), pearlMat);
      pearl.position.set(Math.cos(a) * 15.1, -4.3, Math.sin(a) * 15.1);
      carouselSpinGroup.add(pearl);
    }

    // Columna Central de Cristal Facetado
    const pillarMat = new THREE.MeshPhongMaterial({
      color: 0xffd7e5,
      emissive: 0x6e2444,
      emissiveIntensity: 0.35,
      shininess: 140,
      transparent: true,
      opacity: 0.58
    });
    const centerPillar = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.55, 16.5, 12), pillarMat);
    centerPillar.position.y = 3.8;
    carouselSpinGroup.add(centerPillar);

    // Corazón de Cristal Rosa-Rubí latiendo en el centro del carrusel
    const heartMat = new THREE.MeshPhongMaterial({
      color: 0xff3b72,
      emissive: 0xb50e42,
      emissiveIntensity: 0.72,
      shininess: 130,
      specular: 0xffe0eb
    });
    centralHeartMesh = new THREE.Mesh(buildHeartGeometry(), heartMat);
    centralHeartMesh.scale.set(1.65, 1.65, 1.65);
    centralHeartMesh.position.y = 3.6;
    carouselSpinGroup.add(centralHeartMesh);

    centralHeartHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: roseGlowTex,
        color: 0xff9ebb,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending
      })
    );
    centralHeartHalo.scale.set(11, 11, 1);
    centralHeartHalo.position.y = 3.6;
    carouselSpinGroup.add(centralHeartHalo);

    // Marquesina Superior / Cúpula del Carrusel
    const canopyGroup = new THREE.Group();
    canopyGroup.position.y = 12.2;
    carouselSpinGroup.add(canopyGroup);

    const canopyCone = new THREE.Mesh(
      new THREE.ConeGeometry(16.2, 5.8, 32, 1, false),
      new THREE.MeshPhongMaterial({
        color: 0x5c112d,
        emissive: 0x260512,
        shininess: 85,
        specular: 0xf3cf85
      })
    );
    canopyCone.position.y = 2.9;
    canopyGroup.add(canopyCone);

    // Costillas doradas sobre el techo del carrusel
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 16.5, 8), goldMat);
      rib.position.set(Math.cos(a) * 8.1, 2.9, Math.sin(a) * 8.1);
      rib.rotation.z = Math.PI / 2 - 0.34;
      rib.rotation.y = -a;
      canopyGroup.add(rib);
    }

    const canopyRim = new THREE.Mesh(new THREE.TorusGeometry(15.9, 0.42, 14, 64), goldMat);
    canopyRim.rotation.x = Math.PI / 2;
    canopyGroup.add(canopyRim);

    // Festones de perlas doradas colgando del borde del techo
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 10), goldMat);
      drop.position.set(Math.cos(a) * 15.8, -0.55 - Math.abs(Math.sin(i * 0.8)) * 0.45, Math.sin(a) * 15.8);
      canopyGroup.add(drop);
    }

    // Corona superior de estrella / diamante
    const finialBase = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 1.3, 1.5, 16), goldMat);
    finialBase.position.y = 6.2;
    const finialDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), pearlMat);
    finialDiamond.position.y = 7.7;
    canopyGroup.add(finialBase, finialDiamond);

    // Cúpula transparente de cristal envolviendo suavemente todo el carrusel
    const glassDomeMat = new THREE.MeshPhongMaterial({
      color: 0xffeef6,
      emissive: 0x290b19,
      shininess: 150,
      specular: 0xffffff,
      transparent: true,
      opacity: 0.08,
      depthWrite: false
    });
    const glassDome = new THREE.Mesh(new THREE.SphereGeometry(18.5, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.62), glassDomeMat);
    glassDome.position.y = 2.0;
    carouselRoot.add(glassDome);

    // ------------------------------------------------------------
    // C) LAS 8 JOYAS Y FIGURAS DEL CARRUSEL EN VARILLAS DORADAS
    // ------------------------------------------------------------
    CONFIG.scenes.forEach((sc, idx) => {
      const angle = (idx / CONFIG.scenes.length) * Math.PI * 2;
      const orbitR = 11.4;
      const x = Math.cos(angle) * orbitR;
      const z = Math.sin(angle) * orbitR;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(x, 0, z);

      // Varilla dorada vertical desde la plataforma hasta la marquesina
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 16.6, 12), goldMat);
      pole.position.y = 3.8;
      slotGroup.add(pole);

      // Figura de carrusel (caballito, cisne o corazón alado) mirando tangencialmente
      const figureGroup = buildCarouselFigure(idx, sc.color);
      figureGroup.rotation.y = -angle;
      figureGroup.position.y = 2.6;
      slotGroup.add(figureGroup);

      // Medallón joya brillante interactivo encima/al frente de la figura
      const jewelGeo = new THREE.OctahedronGeometry(1.05, 1);
      const jewelMat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(sc.color),
        emissive: new THREE.Color(sc.accent),
        emissiveIntensity: 0.45,
        shininess: 130,
        specular: 0xffffff
      });
      const jewelMesh = new THREE.Mesh(jewelGeo, jewelMat);
      jewelMesh.position.y = 6.2;
      jewelMesh.userData.sceneIdx = idx;

      // Halo suave en la joya
      const jewelHalo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: goldGlowTex,
          color: new THREE.Color(sc.color),
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending
        })
      );
      jewelHalo.scale.set(4.5, 4.5, 1);
      jewelMesh.add(jewelHalo);

      // Collider invisible generoso para que sea súper fácil tocar en celular o PC
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(2.6, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.y = 4.2;
      hitMesh.userData.sceneIdx = idx;

      slotGroup.add(jewelMesh, hitMesh);

      slotGroup.userData = {
        sceneIdx: idx,
        angle,
        figureGroup,
        jewelMesh,
        hitMesh,
        phase: idx * (Math.PI / 4)
      };

      carouselSpinGroup.add(slotGroup);
      sceneNodes.push(slotGroup);
    });

    // ------------------------------------------------------------
    // D) MARIPOSAS 3D CON ALAS ALETEANDO ALREDEDOR DE LA CÚPULA
    // ------------------------------------------------------------
    const bfColors = ["#ff9ebb", "#f3cf85", "#ffd6e5", "#ff6b98"];
    for (let i = 0; i < 18; i++) {
      spawnButterfly3D(bfColors[i % bfColors.length], i);
    }

    // ------------------------------------------------------------
    // E) POLVO CHAMPAGNE & PÉTALOS ROSA CUARZO FLOTANDO
    // ------------------------------------------------------------
    champagneDustField = buildFloatingField(620, 95, 1.35, 0xffe2a8, goldGlowTex);
    petalField = buildFloatingField(180, 65, 1.75, 0xff9ebb, roseGlowTex);
    scene.add(champagneDustField, petalField);

    // Loop 3D
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Velocidad del carrusel según cuerda + impulso
      state.windupBoost *= 0.965;
      const baseSpeed = 0.0028 + (state.windupPower / 100) * 0.0085 + state.windupBoost * 0.015;
      carouselSpinGroup.rotation.y += baseSpeed;

      // Cilindro musical y llave dorada girando
      musicCylinder3D.rotation.x += baseSpeed * 5.2;
      state.keyRotation += baseSpeed * 1.4;
      windupKey3D.rotation.z = state.keyRotation;

      // Latido cálido del corazón central
      const beat = Math.pow(Math.max(0, Math.sin(t * 2.8)), 6);
      const heartScale = 1.65 + beat * 0.22;
      centralHeartMesh.scale.set(heartScale, heartScale, heartScale);
      centralHeartHalo.scale.set(10.5 + beat * 3.5, 10.5 + beat * 3.5, 1);

      // Subida y bajada sinusoidal de cada figura y joya del carrusel
      sceneNodes.forEach((slot) => {
        const bob = Math.sin(t * 2.1 + slot.userData.phase) * 1.35;
        slot.userData.figureGroup.position.y = 2.6 + bob;
        slot.userData.jewelMesh.position.y = 6.2 + bob * 0.85;
        slot.userData.jewelMesh.rotation.y += 0.024;
      });

      // Vuelo y aleteo de las mariposas 3D
      butterflies3D.forEach((bf) => {
        const d = bf.userData;
        d.angle += d.speed;
        const r = d.radius + Math.sin(t * 0.9 + d.phase) * 1.8;
        bf.position.set(
          Math.cos(d.angle) * r,
          d.yBase + Math.sin(t * 1.6 + d.phase) * 2.4,
          Math.sin(d.angle) * r
        );
        bf.rotation.y = -d.angle + Math.PI / 2;
        const flap = Math.sin(t * 11 + d.phase) * 0.78;
        d.leftWing.rotation.y = flap;
        d.rightWing.rotation.y = -flap;
      });

      // Rotación suave de polvo de oro y pétalos
      champagneDustField.rotation.y += 0.0005;
      petalField.rotation.y -= 0.0007;

      // Cámara esférica suave
      if (camState.autoRotate && !camState.isDragging && !state.tourActive) {
        camState.targetTheta += 0.0014;
      }

      camState.theta += (camState.targetTheta - camState.theta) * 0.07;
      camState.phi += (camState.targetPhi - camState.phi) * 0.07;
      camState.radius += (camState.targetRadius - camState.radius) * 0.07;
      camState.lookAt.lerp(camState.targetLookAt, 0.08);

      const sinPhi = Math.sin(camState.phi);
      camera.position.set(
        camState.lookAt.x + camState.radius * sinPhi * Math.sin(camState.theta),
        camState.lookAt.y + camState.radius * Math.cos(camState.phi),
        camState.lookAt.z + camState.radius * sinPhi * Math.cos(camState.theta)
      );
      camera.lookAt(camState.lookAt);

      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  } catch (err) {
    console.warn("WebGL no disponible, usando modo 2D:", err);
    init2DFallback();
  }
}

function spawnButterfly3D(colorHex, idxSeed = Math.random() * 10) {
  if (!scene) return;
  const bf = buildButterfly3DMesh(colorHex);
  const scale = 0.65 + Math.random() * 0.5;
  bf.scale.set(scale, scale, scale);
  bf.userData.angle = Math.random() * Math.PI * 2;
  bf.userData.radius = 18.5 + Math.random() * 11;
  bf.userData.yBase = -2 + Math.random() * 16;
  bf.userData.speed = 0.006 + Math.random() * 0.009;
  bf.userData.phase = idxSeed * 1.4;
  scene.add(bf);
  butterflies3D.push(bf);
}

function buildFloatingField(count, spread, size, colorHex, tex) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.65 + 4;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    size,
    map: tex,
    color: colorHex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  return new THREE.Points(geo, mat);
}

function init2DFallback() {
  const canvas = document.getElementById("carouselCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  let ang = 0;
  function draw() {
    ctx.fillStyle = "#11040b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ang += 0.01;
    ctx.strokeStyle = "rgba(243, 207, 133, 0.35)";
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 130, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = ang + (i / 8) * Math.PI * 2;
      ctx.fillStyle = CONFIG.scenes[i].color;
      ctx.beginPath();
      ctx.arc(canvas.width / 2 + Math.cos(a) * 130, canvas.height / 2 + Math.sin(a) * 65, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

/* ============================================================
   8. LIENZO 2D OVERLAY (MARIPOSAS, PÉTALOS Y DESEOS)
   ============================================================ */
function initOverlayCanvas() {
  const canvas = document.getElementById("overlayCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = overlayParticles.length - 1; i >= 0; i--) {
      const p = overlayParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        overlayParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      if (p.text) {
        ctx.font = `600 ${p.size}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = "center";
        ctx.fillStyle = p.color;
        ctx.shadowColor = "rgba(255, 158, 187, 0.7)";
        ctx.shadowBlur = 12;
        ctx.fillText(p.text, p.x, p.y);
      } else {
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(p.emoji || "✨", p.x, p.y);
      }
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }
  loop();
}

function spawnOverlayBurst(emoji = "🦋", count = 12) {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 1.4 + Math.random() * 3.4;
    overlayParticles.push({
      x: cx + (Math.random() - 0.5) * 90,
      y: cy + (Math.random() - 0.5) * 90,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.2,
      size: 16 + Math.random() * 14,
      emoji,
      alpha: 1,
      decay: 0.012 + Math.random() * 0.008
    });
  }
}

function triggerLoveRain() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const phrase = CONFIG.loveRainPhrases[i % CONFIG.loveRainPhrases.length];
      overlayParticles.push({
        x: window.innerWidth * (0.14 + Math.random() * 0.72),
        y: window.innerHeight + 20,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -(1.7 + Math.random() * 1.1),
        size: window.innerWidth < 600 ? 14 : 18,
        text: phrase,
        color: i % 2 === 0 ? "#fff0cf" : "#ff9ebb",
        alpha: 1,
        decay: 0.0046
      });
      if (i % 3 === 0) playNextMelodyNote();
    }, i * 210);
  }
}

/* ============================================================
   9. INTERACCIÓN CON EL CARRUSEL 3D (ORBITAR, ZOOM Y CLICS)
   ============================================================ */
function bindCanvasInteractions() {
  const canvas = document.getElementById("carouselCanvas");
  if (!canvas) return;

  canvas.addEventListener("pointerdown", (e) => {
    camState.isDragging = true;
    camState.dragMoved = false;
    camState.lastX = e.clientX;
    camState.lastY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!camState.isDragging) return;
    const dx = e.clientX - camState.lastX;
    const dy = e.clientY - camState.lastY;
    if (Math.abs(dx) + Math.abs(dy) > 4) {
      camState.dragMoved = true;
      stopTour(false);
    }
    camState.targetTheta -= dx * 0.007;
    camState.targetPhi = Math.max(0.45, Math.min(1.65, camState.targetPhi - dy * 0.006));
    camState.lastX = e.clientX;
    camState.lastY = e.clientY;
  });

  window.addEventListener("pointerup", (e) => {
    if (!camState.isDragging) return;
    const wasClick = !camState.dragMoved;
    camState.isDragging = false;
    if (wasClick && state.entered) handleCanvasClick(e.clientX, e.clientY);
  });

  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    camState.targetRadius = Math.max(24, Math.min(86, camState.targetRadius + e.deltaY * 0.03));
  }, { passive: false });

  // Pinch zoom móvil
  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      camState.pinchDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
    }
  }, { passive: true });

  canvas.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const delta = camState.pinchDist - dist;
      camState.targetRadius = Math.max(24, Math.min(86, camState.targetRadius + delta * 0.14));
      camState.pinchDist = dist;
    }
  }, { passive: true });
}

function handleCanvasClick(clientX, clientY) {
  if (!raycaster || !camera) return;
  pointerVec.x = (clientX / window.innerWidth) * 2 - 1;
  pointerVec.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointerVec, camera);

  // 1. Revisar si tocó alguna de las 8 joyas
  const targets = [];
  sceneNodes.forEach((n) => targets.push(n.userData.jewelMesh, n.userData.hitMesh));
  const hits = raycaster.intersectObjects(targets, false);

  if (hits.length > 0) {
    const idx = hits[0].object.userData.sceneIdx;
    if (typeof idx === "number") {
      openSceneModal(idx);
      return;
    }
  }

  // 2. Revisar si tocó el corazón central
  if (centralHeartMesh) {
    const heartHits = raycaster.intersectObject(centralHeartMesh, false);
    if (heartHits.length > 0) {
      playChordSparkle();
      spawnOverlayBurst("❤️", 14);
      state.windupBoost = Math.min(1.8, state.windupBoost + 0.7);
      showToast("❤️ El corazón de nuestra cajita late por ti, mi niña hermosa");
    }
  }
}

/* ============================================================
   10. EXPERIENCIAS: 8 JOYAS, TOUR, LLAVE, MARIPOSAS, LIBRO, DESEOS
   ============================================================ */
function buildDrawerScenesList() {
  const list = document.getElementById("scenes-list");
  if (!list) return;
  list.innerHTML = "";

  CONFIG.scenes.forEach((sc, idx) => {
    const btn = document.createElement("button");
    btn.className = "scene-item-btn";
    btn.dataset.idx = idx;
    btn.innerHTML = `
      <span class="scene-roman-badge">${sc.roman}</span>
      <div class="scene-item-info">
        <strong>${sc.symbol} ${sc.title}</strong>
        <span>${sc.era}</span>
      </div>
    `;
    btn.addEventListener("click", () => {
      closeDrawer();
      focusOnScene(idx);
      setTimeout(() => openSceneModal(idx), 450);
    });
    list.appendChild(btn);
  });
}

function focusOnScene(idx) {
  const slot = sceneNodes[idx];
  if (!slot || !carouselSpinGroup) return;

  const worldAngle = slot.userData.angle + carouselSpinGroup.rotation.y;
  camState.targetTheta = Math.atan2(Math.sin(worldAngle), Math.cos(worldAngle));
  camState.targetPhi = 1.15;
  camState.targetRadius = window.innerHeight > window.innerWidth ? 46 : 36;
  camState.targetLookAt.set(0, 3.2, 0);
}

function openSceneModal(idx) {
  state.activeSceneIdx = (idx + CONFIG.scenes.length) % CONFIG.scenes.length;
  const sc = CONFIG.scenes[state.activeSceneIdx];

  state.seenScenes.add(state.activeSceneIdx);
  document.getElementById("scenes-found-count").textContent = state.seenScenes.size;
  document.querySelectorAll(".scene-item-btn").forEach((el) => {
    if (state.seenScenes.has(Number(el.dataset.idx))) el.classList.add("seen");
  });

  document.getElementById("scene-modal-tag").textContent = `${sc.symbol} Joya ${sc.roman} de VIII`;
  document.getElementById("scene-modal-era").textContent = sc.era;
  document.getElementById("scene-modal-title").textContent = sc.title;
  document.getElementById("scene-modal-desc").textContent = sc.desc;

  const imgEl = document.getElementById("scene-modal-img");
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = generateFallbackArtwork(sc);
  };
  imgEl.src = sc.img;

  playNextMelodyNote();
  openModal("scene-modal");
}

function startTour() {
  if (state.tourActive) {
    stopTour(true);
    return;
  }
  state.tourActive = true;
  document.getElementById("btn-tour").classList.add("active");
  showToast("🎠 Paseo musical por las 8 Joyas de nuestro amor...");

  let step = 0;
  function nextStop() {
    if (!state.tourActive) return;
    focusOnScene(step % CONFIG.scenes.length);
    playNextMelodyNote();
    showToast(`💎 ${CONFIG.scenes[step % CONFIG.scenes.length].title}`);
    step++;
    state.tourTimer = setTimeout(nextStop, 3400);
  }
  nextStop();
}

function stopTour(notify = false) {
  if (!state.tourActive) return;
  state.tourActive = false;
  clearTimeout(state.tourTimer);
  document.getElementById("btn-tour").classList.remove("active");
  if (notify) showToast("Paseo detenido — puedes girar el carrusel libremente ✨");
}

function turnWindupKey(amount = 9) {
  state.windupPower = Math.min(100, state.windupPower + amount);
  state.windupBoost = Math.min(1.9, state.windupBoost + 0.45);
  state.keyRotation += 0.85;

  const icon = document.getElementById("windup-key-icon");
  if (icon) icon.style.transform = `rotate(${Math.round((state.keyRotation * 180) / Math.PI)}deg)`;

  playNextMelodyNote();
  spawnOverlayBurst("🎵", 4);
  updateWindupUI(true);
}

function updateWindupUI(showMilestoneToast = false) {
  const pct = Math.round(state.windupPower);
  const pctEl = document.getElementById("windup-percent");
  if (pctEl) pctEl.textContent = `${pct}%`;

  const circle = document.getElementById("windup-progress-circle");
  if (circle) {
    const circ = 603.19;
    circle.style.strokeDashoffset = circ - (pct / 100) * circ;
  }

  let stage = CONFIG.windupStages[0];
  for (const s of CONFIG.windupStages) {
    if (pct >= s.min) stage = s;
  }

  document.getElementById("windup-stage-pill").textContent = stage.pill;
  document.getElementById("windup-stage-title").textContent = stage.title;
  document.getElementById("windup-stage-quote").textContent = stage.quote;

  if (showMilestoneToast && pct === 100) {
    playChordSparkle();
    showToast("🗝️✨ ¡Cuerda al 100%! El carrusel gira al ritmo de todo mi amor ❤️");
  }
}

function releaseButterfly(isSwarm = false) {
  state.butterflyCount++;
  const idx = (state.butterflyCount - 1) % CONFIG.butterflyReasons.length;
  const msg = CONFIG.butterflyReasons[idx];

  document.getElementById("butterfly-count").textContent = state.butterflyCount;
  document.getElementById("bf-note-badge").textContent = `Nota #${idx + 1} de ${CONFIG.butterflyReasons.length}`;
  document.getElementById("butterfly-message").textContent = msg;

  const palette = ["#ff9ebb", "#f3cf85", "#ffd6e5", "#ff6b98"];
  spawnButterfly3D(palette[state.butterflyCount % palette.length]);
  spawnOverlayBurst("🦋", isSwarm ? 20 : 10);
  playNextMelodyNote();
}

/* ============================================================
   11. MODALES, LIBRO POP-UP, AUDIO Y EVENTOS DE UI
   ============================================================ */
function openModal(id) {
  closeAllModals();
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }
}

function closeAllModals() {
  document.querySelectorAll(".music-modal.open").forEach((m) => {
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
  });
}

function openDrawer() {
  document.getElementById("scenes-drawer").classList.add("open");
}

function closeDrawer() {
  document.getElementById("scenes-drawer").classList.remove("open");
}

function switchBookPage(pageIdx) {
  document.querySelectorAll(".book-tab").forEach((tab) => {
    tab.classList.toggle("active", Number(tab.dataset.page) === pageIdx);
  });
  document.querySelectorAll(".book-page").forEach((page) => {
    page.classList.toggle("active", Number(page.dataset.pageIdx) === pageIdx);
  });
  playNextMelodyNote();
}

function setCameraMode(mode) {
  stopTour(false);
  state.cameraMode = mode;
  document.querySelectorAll(".cam-mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.mode === mode);
  });

  const isPortrait = window.innerHeight > window.innerWidth;
  if (mode === "carousel") {
    camState.targetPhi = 1.14;
    camState.targetRadius = isPortrait ? 72 : 52;
    camState.targetLookAt.set(0, 2.2, 0);
  } else if (mode === "heart") {
    camState.targetPhi = 1.38;
    camState.targetRadius = isPortrait ? 34 : 26;
    camState.targetLookAt.set(0, 3.6, 0);
  } else if (mode === "dome") {
    camState.targetPhi = 0.72;
    camState.targetRadius = isPortrait ? 66 : 48;
    camState.targetLookAt.set(0, 6.2, 0);
  }
}

function toggleMusic(forcePlay = false) {
  const audio = document.getElementById("bg-music");
  const icon = document.getElementById("music-icon");
  const wave = document.getElementById("waveform");
  const status = document.getElementById("audio-status-text");
  if (!audio) return;

  if (forcePlay || audio.paused) {
    audio.volume = 0.55;
    audio.play().then(() => {
      state.isPlayingMusic = true;
      icon.textContent = "❚❚";
      wave.classList.add("playing");
      status.textContent = "Sonando";
    }).catch(() => {
      showToast("🎵 Toca ▶ para activar la música de fondo");
    });
  } else {
    audio.pause();
    state.isPlayingMusic = false;
    icon.textContent = "▶";
    wave.classList.remove("playing");
    status.textContent = "Pausada";
  }
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("music-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3300);
}

function bindUIEvents() {
  bindCanvasInteractions();

  // Botón de entrada del Portal
  document.getElementById("enter-box-btn").addEventListener("click", () => {
    state.entered = true;
    ensureAudioCtx();
    playChordSparkle();
    toggleMusic(true);

    const portal = document.getElementById("intro-portal");
    portal.classList.add("leaving");
    setTimeout(() => {
      portal.style.display = "none";
      if (portalAnimId) cancelAnimationFrame(portalAnimId);
    }, 900);

    spawnOverlayBurst("🦋", 14);
    showToast("🎠 ¡Bienvenida a nuestra Cajita de Música, mi niña hermosa! ❤️");
  });

  // Música y efectos
  document.getElementById("music-toggle-btn").addEventListener("click", () => toggleMusic(false));
  document.getElementById("sfx-toggle-btn").addEventListener("click", (e) => {
    state.sfxEnabled = !state.sfxEnabled;
    e.currentTarget.classList.toggle("active", state.sfxEnabled);
    showToast(state.sfxEnabled ? "🔔 Notas musicales activadas" : "🔕 Notas musicales silenciadas");
  });

  // Modos de cámara
  document.querySelectorAll(".cam-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCameraMode(btn.dataset.mode));
  });

  // Drawer de las 8 joyas
  document.getElementById("open-scenes-drawer-btn").addEventListener("click", openDrawer);
  document.getElementById("close-drawer-btn").addEventListener("click", closeDrawer);
  document.getElementById("drawer-autotour-btn").addEventListener("click", () => {
    closeDrawer();
    startTour();
  });

  // Dock inferior
  document.getElementById("btn-tour").addEventListener("click", startTour);
  document.getElementById("btn-windup").addEventListener("click", () => openModal("windup-modal"));
  document.getElementById("btn-butterflies").addEventListener("click", () => openModal("butterflies-modal"));
  document.getElementById("btn-book").addEventListener("click", () => openModal("book-modal"));
  document.getElementById("btn-wish").addEventListener("click", () => openModal("wish-modal"));

  // Cerrar modales
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.close));
  });

  // Modal de Joyas (Navegación)
  document.getElementById("prev-scene-btn").addEventListener("click", () => openSceneModal(state.activeSceneIdx - 1));
  document.getElementById("next-scene-btn").addEventListener("click", () => openSceneModal(state.activeSceneIdx + 1));
  document.getElementById("chime-scene-btn").addEventListener("click", () => {
    playChordSparkle();
    spawnOverlayBurst("✨", 10);
    state.windupBoost = Math.min(1.8, state.windupBoost + 0.5);
  });

  // Modal Dar Cuerda
  document.getElementById("windup-key-btn").addEventListener("click", () => turnWindupKey(10));
  document.getElementById("windup-auto-melody-btn").addEventListener("click", playFullMusicBoxSequence);
  document.getElementById("windup-max-btn").addEventListener("click", () => {
    state.windupPower = 100;
    state.windupBoost = 1.8;
    updateWindupUI(true);
    spawnOverlayBurst("🗝️", 10);
  });

  // Modal Mariposas
  document.getElementById("release-butterfly-btn").addEventListener("click", () => releaseButterfly(false));
  document.getElementById("release-swarm-btn").addEventListener("click", () => {
    releaseButterfly(true);
    for (let i = 0; i < 4; i++) {
      setTimeout(() => spawnButterfly3D(["#ff9ebb", "#f3cf85", "#ffd6e5"][i % 3]), i * 110);
    }
    showToast("🦋✨ ¡Enjambre de mariposas de amor liberado!");
  });

  // Modal Libro Pop-Up
  document.querySelectorAll(".book-tab").forEach((tab) => {
    tab.addEventListener("click", () => switchBookPage(Number(tab.dataset.page)));
  });
  document.querySelectorAll(".book-next-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchBookPage(Number(btn.dataset.next)));
  });
  document.querySelectorAll(".book-prev-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchBookPage(Number(btn.dataset.prev)));
  });

  // Promesa interactiva
  document.getElementById("promise-yes-btn").addEventListener("click", () => {
    document.getElementById("promise-btns").classList.add("hidden");
    document.getElementById("promise-confirmed").classList.remove("hidden");
    playChordSparkle();
    spawnOverlayBurst("❤️", 18);
    triggerLoveRain();
  });

  document.getElementById("promise-shy-btn").addEventListener("click", (e) => {
    state.shyClicks++;
    const msgs = [
      "¡Prometido! Todos los abrazos del mundo serán para ti 🥰",
      "¡También habrá besitos y consentimientos diarios! 😘",
      "¡Ya di que sí, mi niña hermosa! 🦋❤️"
    ];
    e.currentTarget.textContent = msgs[Math.min(state.shyClicks - 1, msgs.length - 1)];
    if (state.shyClicks >= 3) {
      document.getElementById("promise-yes-btn").click();
    }
  });

  // Modal Deseos & Lluvia
  document.querySelectorAll(".wish-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.getElementById("wish-input").value = chip.dataset.wish;
    });
  });

  document.getElementById("send-wish-btn").addEventListener("click", () => {
    const input = document.getElementById("wish-input");
    const text = input.value.trim() || "❤️ Te amo muchísimo más cada día, mi niña hermosa";
    input.value = "";
    closeModal("wish-modal");

    playChordSparkle();
    spawnOverlayBurst("🌸", 18);
    overlayParticles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.65,
      vx: 0,
      vy: -1.4,
      size: window.innerWidth < 600 ? 15 : 20,
      text,
      color: "#fff0cf",
      alpha: 1,
      decay: 0.0042
    });
    showToast("🌸✨ ¡Deseo guardado en nuestra Cajita de Cristal!");
  });

  document.getElementById("trigger-love-rain-btn").addEventListener("click", () => {
    closeModal("wish-modal");
    triggerLoveRain();
    spawnOverlayBurst("🦋", 16);
    showToast("✨ Lluvia de «Te Amo Mucho» activada ❤️");
  });
}
