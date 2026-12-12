import './style.css';

// ==========================================
// 1. ENLACES REALES
// ==========================================
const PROFILE_CONFIG = {
  githubUrl: 'https://github.com/RocketDev-TV',
  repoUrl: 'https://github.com/RocketDev-TV/tux-NFC',
  portfolioUrl: 'https://rocket-dev-portfolio.vercel.app',
  socialTitle: 'Instagram',
  socialHandle: '@rocketdev.tv',
  socialUrl: 'https://www.instagram.com/rocketdev.tv/',
  musicUrl: 'https://open.spotify.com/playlist/2dFC5RvWvmsRPHdv4iaw8t?si=KooBOIRrQe-_70oL9vllyw',
};

// ==========================================
// 2. DEFINICIÓN DE MODOS CAMALEÓNICOS
// ==========================================
const MODES = {
  dev: {
    label: 'MODE // DEV_DAY',
    subtitle: 'Backend & Data Dev • Linux Enthusiast',
    bio: 'Construyendo APIs robustas, arquitecturas en la nube y soluciones reales entre código, terminales y café.',
    kicker: 'ACTIVE_MODULE // ENGINEERING',
    title: 'Backend, Cloud & Systems',
    desc: 'Desarrollo enfocado en rendimiento, datos limpios y despliegue en entornos Linux.',
    badges: ['Java / Spring Boot', 'Python', 'PostgreSQL', 'Docker', 'Debian / Zsh'],
    primaryKicker: 'WEB // DEPLOY',
    primaryTitle: 'Portafolio',
    primaryHandle: 'rocket-dev ↗',
    primaryUrl: PROFILE_CONFIG.portfolioUrl,
  },
  music: {
    label: 'MODE // POST_ROCK_NIGHT',
    subtitle: 'Músico & Bajista • Indie / Post-Rock',
    bio: 'Tu cara no importa, importas tú. Cuando cae la tarde entra el mood instrumental, el bajo y las rolas de Austin TV.',
    kicker: 'ACTIVE_MODULE // ROTATION',
    title: 'Austin TV • Sesión Nocturna',
    desc: 'Post-rock instrumental, atmósferas densas, líneas de bajo y música para desconectar o programar.',
    badges: ['Austin TV', 'Post-Rock', 'Bajo Eléctrico', 'Instrumental', 'Spotify'],
    primaryKicker: 'SPOTIFY // PLAYLIST',
    primaryTitle: 'Abrir Playlist',
    primaryHandle: 'Austin TV Mix ↗',
    primaryUrl: PROFILE_CONFIG.musicUrl,
  },
  afterhours: {
    label: 'MODE // 0x00_CYBERPUNK',
    subtitle: 'Night Owl • Code, IoT & Late Sessions',
    bio: 'Escaneo nocturno detectado. A esta hora salen los mejores commits, experimentos con hardware y sesiones largas.',
    kicker: 'EASTER_EGG // LATE_SHIFT',
    title: 'Bitácora Cyberpunk',
    desc: 'Entre hardware tinkering, proyectos personales en Linux y música de fondo antes de dormir.',
    badges: ['IoT / ESP32', 'Linux Rice', 'Late Commits', 'Nocturno'],
    primaryKicker: 'WEB // LAB',
    primaryTitle: 'Rocket Lab',
    primaryHandle: 'Explorar ↗',
    primaryUrl: PROFILE_CONFIG.portfolioUrl,
  },
};

const MODE_ORDER = ['dev', 'music', 'afterhours'];
let currentMode = 'dev';

// ==========================================
// 3. LÓGICA CAMALEÓNICA POR HORA
// ==========================================
function detectModeByHour() {
  const hour = new Date().getHours();
  if (hour >= 6 && hour < 18) return 'dev';
  if (hour >= 18 && hour <= 23) return 'music';
  return 'afterhours';
}

function applyMode(modeKey) {
  currentMode = modeKey;
  const data = MODES[modeKey];
  document.body.setAttribute('data-mode', modeKey);

  document.getElementById('mode-indicator').textContent = data.label;
  document.getElementById('hero-subtitle').textContent = data.subtitle;
  document.getElementById('hero-bio').textContent = data.bio;
  document.getElementById('panel-kicker').textContent = data.kicker;
  document.getElementById('panel-title').textContent = data.title;
  document.getElementById('panel-desc').textContent = data.desc;

  const badgesContainer = document.getElementById('panel-badges');
  badgesContainer.innerHTML = data.badges
    .map((badge) => `<span class="cartridge">${badge}</span>`)
    .join('');

  const primaryLink = document.getElementById('link-primary');
  primaryLink.href = data.primaryUrl;
  document.getElementById('primary-kicker').textContent = data.primaryKicker;
  document.getElementById('primary-title').textContent = data.primaryTitle;
  document.getElementById('primary-handle').textContent = data.primaryHandle;
}

function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('live-clock').textContent = `${hh}:${mm} CST`;
}

// ==========================================
// 4. TERMINAL INTERACTIVA Y VALIDACIÓN (ACTO I)
// ==========================================
const bootLog = document.getElementById('boot-log');
const terminalView = document.getElementById('terminal-view');
const cardView = document.getElementById('card-view');
const cmdForm = document.getElementById('cmd-form');
const cmdInput = document.getElementById('cmd-input');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function appendLog(htmlText) {
  const p = document.createElement('p');
  p.innerHTML = htmlText;
  bootLog.appendChild(p);
  bootLog.scrollTop = bootLog.scrollHeight;
}

function triggerTerminalError(message) {
  appendLog(`<span class="log-err">${message}</span>`);

  terminalView.classList.remove('error-shake');
  cmdForm.classList.remove('cmd-error');
  void terminalView.offsetWidth;

  terminalView.classList.add('error-shake');
  cmdForm.classList.add('cmd-error');

  setTimeout(() => {
    terminalView.classList.remove('error-shake');
    cmdForm.classList.remove('cmd-error');
  }, 450);
}

function runBootSequence() {
  bootLog.innerHTML = '';
  const initialMode = detectModeByHour();
  const lines = [
    `> NFC handshake OK [<span class="log-accent">MIFARE_ULTRALIGHT</span>]`,
    `> Perfil contextual detectado: <span class="log-accent">${initialMode.toUpperCase()}</span>`,
    `> Ejecuta <span class="log-accent">sudo unlock --tux</span> o <span class="log-accent">mood --austintv</span>.`,
  ];

  lines.forEach((line, idx) => {
    setTimeout(() => appendLog(line), idx * 320);
  });
}

function unlockCard(statusMsg = '[OK] Autenticación concedida. Cargando interfaz...') {
  appendLog(`<span class="log-accent">${statusMsg}</span>`);
  setTimeout(() => {
    terminalView.classList.add('hidden');
    cardView.classList.remove('hidden');
  }, 450);
}

const COMMAND_HANDLERS = {
  'sudo unlock --tux': () => unlockCard(),
  'sudo unlock': () => unlockCard(),
  unlock: () => unlockCard(),

  'mood --austintv': () => {
    applyMode('music');
    unlockCard('[OK] Cargando vibe Austin TV // Post-Rock...');
  },
  austintv: () => {
    applyMode('music');
    unlockCard('[OK] Cargando vibe Austin TV // Post-Rock...');
  },
  spotify: () => {
    applyMode('music');
    unlockCard('[OK] Cargando vibe Austin TV // Post-Rock...');
  },

  cyberpunk: () => {
    applyMode('afterhours');
    unlockCard('[OK] Activando protocolo 0x00_CYBERPUNK...');
  },
  afterhours: () => {
    applyMode('afterhours');
    unlockCard('[OK] Activando protocolo 0x00_CYBERPUNK...');
  },

  whoami: () => {
    appendLog(
      `Rocket // Backend Dev de día, bajista & fan de Austin TV. Ejecuta <span class="log-accent">sudo unlock --tux</span> para entrar.`
    );
  },

  repo: () => {
    appendLog(
      `Repo: <a class="log-accent" href="${PROFILE_CONFIG.repoUrl}" target="_blank" rel="noopener noreferrer">${PROFILE_CONFIG.repoUrl}</a>`
    );
  },

  help: () => {
    appendLog(
      `Comandos válidos: <span class="log-accent">sudo unlock --tux</span>, <span class="log-accent">mood --austintv</span>, <span class="log-accent">cyberpunk</span>, <span class="log-accent">whoami</span>, <span class="log-accent">repo</span>, <span class="log-accent">clear</span>`
    );
  },

  clear: () => {
    bootLog.innerHTML = '';
  },
};

function handleCommand(rawCmd) {
  const cleanCmd = rawCmd.trim();

  if (!cleanCmd) {
    triggerTerminalError(`[ERR 400] Entrada vacía. Escribe un comando o toca un botón.`);
    return;
  }

  const normalized = cleanCmd.toLowerCase();
  const safeDisplay = escapeHtml(cleanCmd);
  appendLog(`<span class="log-accent">$</span> ${safeDisplay}`);

  const action = COMMAND_HANDLERS[normalized];
  if (action) {
    action();
  } else {
    triggerTerminalError(
      `[ERR 403] ACCESO DENEGADO: '${safeDisplay}' no es un comando válido. Escribe 'help'.`
    );
  }
}

// ==========================================
// 5. INICIALIZACIÓN Y EVENTOS
// ==========================================
function init() {
  document.getElementById('link-github').href = PROFILE_CONFIG.githubUrl;
  document.getElementById('btn-repo').href = PROFILE_CONFIG.repoUrl;
  document.getElementById('link-social').href = PROFILE_CONFIG.socialUrl;
  document.getElementById('social-title').textContent = PROFILE_CONFIG.socialTitle;
  document.getElementById('social-handle').textContent = PROFILE_CONFIG.socialHandle;
  document.getElementById('link-music').href = PROFILE_CONFIG.musicUrl;
  document.getElementById('btn-spotify-badge').href = PROFILE_CONFIG.musicUrl;

  applyMode(detectModeByHour());
  updateClock();
  setInterval(updateClock, 15000);
  runBootSequence();

  cmdForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleCommand(cmdInput.value);
    cmdInput.value = '';
  });

  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      handleCommand(cmd);
    });
  });

  document.getElementById('btn-cycle-mode').addEventListener('click', () => {
    const nextIdx = (MODE_ORDER.indexOf(currentMode) + 1) % MODE_ORDER.length;
    applyMode(MODE_ORDER[nextIdx]);
  });

  document.getElementById('btn-back-term').addEventListener('click', () => {
    cardView.classList.add('hidden');
    terminalView.classList.remove('hidden');
    runBootSequence();
  });
}

init();