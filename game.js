const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const levelEl = document.getElementById('level');
const themeNameEl = document.getElementById('theme-name');
const scoreEl = document.getElementById('score');
const healthEl = document.getElementById('health');
const levelBannerEl = document.getElementById('level-banner');
const bannerTitleEl = document.getElementById('banner-title');
const bannerUnlockEl = document.getElementById('banner-unlock');
const hotbarEl = document.getElementById('hotbar');
const gameOverEl = document.getElementById('game-over');
const endTitleEl = document.getElementById('end-title');
const endSubtitleEl = document.getElementById('end-subtitle');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

// Admin Elements
const adminPanelEl = document.getElementById('admin-panel');
const adminAuthEl = document.getElementById('admin-auth');
const adminControlsEl = document.getElementById('admin-controls');
const adminPassInputEl = document.getElementById('admin-pass-input');
const adminUnlockBtn = document.getElementById('admin-unlock-btn');
const adminErrorEl = document.getElementById('admin-error');
const adminLevelButtonsEl = document.getElementById('admin-level-buttons');
const adminAllWeaponsBtn = document.getElementById('admin-all-weapons-btn');
const adminHealBtn = document.getElementById('admin-heal-btn');
const adminCloseBtn = document.getElementById('admin-close-btn');

// Secret Admin Passcode (Change this to whatever code you want!)
const ADMIN_PASSCODE = 'ITCLUB10';

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// 10 Levels: Each level brings a visual theme + unlocks its signature weapon
const THEMES = [
    {
        level: 1,
        name: 'ELECTRIC CYBER',
        bgClear: 'rgba(2, 8, 19, 0.35)',
        bgSolid: '#020813',
        accent: '#00f3ff',
        secondary: '#0077ff',
        starColor: '#7ae7ff',
        ambientType: 'grid',
        weapon: {
            id: 'pulse',
            key: '1',
            name: 'Pulse Blaster',
            icon: '⚡',
            color: '#00f3ff',
            cooldown: 150,
            lastUsed: 0
        }
    },
    {
        level: 2,
        name: 'SAKURA BLOSSOM',
        bgClear: 'rgba(26, 10, 22, 0.35)',
        bgSolid: '#1a0a16',
        accent: '#ff7eb9',
        secondary: '#ff2a85',
        starColor: '#ffc2df',
        ambientType: 'sakura',
        weapon: {
            id: 'sakura',
            key: '2',
            name: 'Petal Fan',
            icon: '🌸',
            color: '#ff7eb9',
            cooldown: 650,
            lastUsed: 0
        }
    },
    {
        level: 3,
        name: 'ELEMENTAL INFERNO',
        bgClear: 'rgba(28, 9, 4, 0.35)',
        bgSolid: '#1c0904',
        accent: '#ff6a00',
        secondary: '#ff2200',
        starColor: '#ffae42',
        ambientType: 'embers',
        weapon: {
            id: 'fireblast',
            key: '3',
            name: 'Fire Blast',
            icon: '🔥',
            color: '#ff6a00',
            cooldown: 1150,
            lastUsed: 0
        }
    },
    {
        level: 4,
        name: 'JUJUTSU KAISEN',
        bgClear: 'rgba(15, 5, 28, 0.35)',
        bgSolid: '#0f051c',
        accent: '#c77dff',
        secondary: '#7b2cbf',
        starColor: '#e0aaff',
        ambientType: 'cursed',
        weapon: {
            id: 'hollowpurple',
            key: '4',
            name: 'Hollow Purple',
            icon: '🟣',
            color: '#c77dff',
            cooldown: 2600,
            lastUsed: 0
        }
    },
    {
        level: 5,
        name: 'GLACIAL FROST',
        bgClear: 'rgba(5, 22, 34, 0.35)',
        bgSolid: '#051622',
        accent: '#80ffdb',
        secondary: '#48bfe3',
        starColor: '#caf0f8',
        ambientType: 'snow',
        weapon: {
            id: 'cryo',
            key: '5',
            name: 'Cryo Shatter',
            icon: '❄️',
            color: '#80ffdb',
            cooldown: 950,
            lastUsed: 0
        }
    },
    {
        level: 6,
        name: 'SOLAR FLARE',
        bgClear: 'rgba(28, 20, 4, 0.35)',
        bgSolid: '#1c1404',
        accent: '#ffd166',
        secondary: '#f77f00',
        starColor: '#fff3b0',
        ambientType: 'solar',
        weapon: {
            id: 'sunbeam',
            key: '6',
            name: 'Sunbeam Rail',
            icon: '☀️',
            color: '#ffd166',
            cooldown: 1700,
            lastUsed: 0
        }
    },
    {
        level: 7,
        name: 'THUNDER GOD',
        bgClear: 'rgba(10, 12, 34, 0.35)',
        bgSolid: '#0a0c22',
        accent: '#4cc9f0',
        secondary: '#4361ee',
        starColor: '#bde0fe',
        ambientType: 'sparks',
        weapon: {
            id: 'lightning',
            key: '7',
            name: 'Chain Bolt',
            icon: '🌩️',
            color: '#4cc9f0',
            cooldown: 1400,
            lastUsed: 0
        }
    },
    {
        level: 8,
        name: 'VOID ECLIPSE',
        bgClear: 'rgba(12, 4, 18, 0.38)',
        bgSolid: '#0c0412',
        accent: '#f72585',
        secondary: '#3a0ca3',
        starColor: '#b5179e',
        ambientType: 'void',
        weapon: {
            id: 'singularity',
            key: '8',
            name: 'Black Hole',
            icon: '🕳️',
            color: '#f72585',
            cooldown: 3000,
            lastUsed: 0
        }
    },
    {
        level: 9,
        name: 'MECHA OVERDRIVE',
        bgClear: 'rgba(6, 24, 16, 0.35)',
        bgSolid: '#061810',
        accent: '#06d6a0',
        secondary: '#118ab2',
        starColor: '#8ac926',
        ambientType: 'matrix',
        weapon: {
            id: 'missiles',
            key: '9',
            name: 'Homing Swarm',
            icon: '🚀',
            color: '#06d6a0',
            cooldown: 2100,
            lastUsed: 0
        }
    },
    {
        level: 10,
        name: 'CELESTIAL APEX',
        bgClear: 'rgba(20, 14, 32, 0.35)',
        bgSolid: '#140e20',
        accent: '#ffffff',
        secondary: '#ffbe0b',
        starColor: '#ffd6ff',
        ambientType: 'celestial',
        weapon: {
            id: 'starfall',
            key: '0',
            name: 'Starfall Nova',
            icon: '✨',
            color: '#ffbe0b',
            cooldown: 2300,
            lastUsed: 0
        }
    }
];

const MAX_LEVEL = 10;
const POINTS_PER_LEVEL = 500;
const VICTORY_SCORE = MAX_LEVEL * POINTS_PER_LEVEL; // 5000 points completes Level 10

let level = 1;
let score = 0;
let health = 100;
let unlockedCount = 1;
let equippedIndex = 0;
let isGameOver = false;
let isAdminAuthenticated = false;
let isAdminModalOpen = false;
let bannerTimeout = null;
let animFrameId = null;
let keys = {};
let mouse = { x: canvas.width / 2, y: canvas.height / 2, down: false };

const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    speed: 5.2,
    angle: 0,
    radius: 18,
    invulnUntil: 0
};

let bullets = [];
let beams = [];
let singularities = [];
let asteroids = [];
let enemies = [];
let particles = [];
let ambientItems = [];

function initAmbient() {
    ambientItems = [];
    for (let i = 0; i < 45; i++) {
        ambientItems.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 1.2,
            vy: 0.4 + Math.random() * 1.5,
            size: 2 + Math.random() * 4,
            rot: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.04
        });
    }
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    player.x = Math.max(player.radius, Math.min(canvas.width - player.radius, player.x));
    player.y = Math.max(player.radius, Math.min(canvas.height - player.radius, player.y));
});

function buildHotbar() {
    hotbarEl.innerHTML = '';
    THEMES.forEach((theme, idx) => {
        const w = theme.weapon;
        const slot = document.createElement('div');
        slot.className = 'slot ' + (idx < unlockedCount ? 'unlocked' : 'locked') + (idx === equippedIndex ? ' active' : '');
        slot.style.setProperty('--slot-color', w.color);
        slot.dataset.index = idx;

        slot.innerHTML = `
            <span class="slot-key">${w.key}</span>
            <span class="slot-icon">${w.icon}</span>
            <span class="slot-name">${w.name}</span>
            <div class="slot-cd" id="cd-${idx}"></div>
        `;

        slot.addEventListener('click', () => {
            if (idx < unlockedCount) equipWeapon(idx);
        });

        hotbarEl.appendChild(slot);
    });
}

function equipWeapon(idx) {
    if (idx < 0 || idx >= unlockedCount) return;
    equippedIndex = idx;
    buildHotbar();
}

function applyThemeUI() {
    const currentTheme = THEMES[level - 1];
    document.body.style.color = currentTheme.accent;
    document.body.style.backgroundColor = currentTheme.bgSolid;
    themeNameEl.innerText = currentTheme.name;
    levelEl.innerText = level;
}

// Build Admin Level Buttons (1-10)
THEMES.forEach(t => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.innerText = `L${t.level}`;
    btn.title = `${t.name} (${t.weapon.name})`;
    btn.addEventListener('click', () => {
        jumpToLevel(t.level);
        closeAdminPanel();
    });
    adminLevelButtonsEl.appendChild(btn);
});

function openAdminPanel() {
    if (isGameOver) return;
    isAdminModalOpen = true;
    mouse.down = false;
    keys = {};
    adminErrorEl.classList.add('hidden');
    adminPassInputEl.value = '';
    adminPanelEl.classList.remove('hidden');

    if (isAdminAuthenticated) {
        adminAuthEl.classList.add('hidden');
        adminControlsEl.classList.remove('hidden');
    } else {
        adminAuthEl.classList.remove('hidden');
        adminControlsEl.classList.add('hidden');
        setTimeout(() => adminPassInputEl.focus(), 50);
    }
}

function closeAdminPanel() {
    isAdminModalOpen = false;
    adminPanelEl.classList.add('hidden');
}

function verifyAdminPasscode() {
    if (adminPassInputEl.value.trim() === ADMIN_PASSCODE) {
        isAdminAuthenticated = true;
        adminErrorEl.classList.add('hidden');
        adminAuthEl.classList.add('hidden');
        adminControlsEl.classList.remove('hidden');
    } else {
        adminErrorEl.classList.remove('hidden');
    }
}

function jumpToLevel(targetLevel) {
    level = Math.max(1, Math.min(MAX_LEVEL, targetLevel));
    score = (level - 1) * POINTS_PER_LEVEL;
    scoreEl.innerText = score;
    unlockedCount = Math.max(unlockedCount, level);
    applyThemeUI();
    buildHotbar();
    equipWeapon(level - 1);
    showLevelBanner(THEMES[level - 1]);
}

adminUnlockBtn.addEventListener('click', verifyAdminPasscode);
adminPassInputEl.addEventListener('keydown', e => {
    if (e.key === 'Enter') verifyAdminPasscode();
});

adminAllWeaponsBtn.addEventListener('click', () => {
    unlockedCount = MAX_LEVEL;
    buildHotbar();
    closeAdminPanel();
});

adminHealBtn.addEventListener('click', () => {
    health = 100;
    healthEl.innerText = health;
    closeAdminPanel();
});

adminCloseBtn.addEventListener('click', closeAdminPanel);

// Input Listeners
window.addEventListener('keydown', e => {
    // Secret Admin Trigger: Control + Shift + A
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (isAdminModalOpen) closeAdminPanel();
        else openAdminPanel();
        return;
    }

    if (e.key === 'Escape' && isAdminModalOpen) {
        closeAdminPanel();
        return;
    }

    // Ignore game controls while admin modal is open
    if (isAdminModalOpen) return;

    const k = e.key.toLowerCase();
    keys[k] = true;

    // Weapon hotbar switching: 1-9 for slots 0-8, 0 for slot 9
    if (k >= '1' && k <= '9') {
        equipWeapon(parseInt(k, 10) - 1);
    } else if (k === '0') {
        equipWeapon(9);
    }
});

window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});

window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener('mousedown', e => {
    if (isAdminModalOpen) return;
    if (e.button === 0) mouse.down = true;
});

window.addEventListener('mouseup', e => {
    if (e.button === 0) mouse.down = false;
});

restartBtn.addEventListener('click', resetGame);

function showLevelBanner(themeObj) {
    bannerTitleEl.innerText = `LEVEL ${themeObj.level} — ${themeObj.name}`;
    bannerUnlockEl.innerText = `UNLOCKED: ${themeObj.weapon.name.toUpperCase()} [${themeObj.weapon.key}]`;
    levelBannerEl.classList.remove('hidden');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => {
        levelBannerEl.classList.add('hidden');
    }, 2400);
}

function checkProgress() {
    if (score >= VICTORY_SCORE) {
        endGame(true);
        return;
    }

    const calculatedLevel = Math.min(MAX_LEVEL, 1 + Math.floor(score / POINTS_PER_LEVEL));
    if (calculatedLevel > level) {
        level = calculatedLevel;
        unlockedCount = Math.max(unlockedCount, level);
        health = Math.min(100, health + 20);
        healthEl.innerText = health;
        applyThemeUI();
        equipWeapon(level - 1);
        showLevelBanner(THEMES[level - 1]);
    }
}

function resetGame() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    level = 1;
    score = 0;
    health = 100;
    unlockedCount = 1;
    equippedIndex = 0;
    isGameOver = false;
    isAdminModalOpen = false;
    clearTimeout(bannerTimeout);
    levelBannerEl.classList.add('hidden');
    adminPanelEl.classList.add('hidden');
    player.x = canvas.width / 2;
    player.y = canvas.height / 2;
    player.invulnUntil = 0;
    bullets = [];
    beams = [];
    singularities = [];
    asteroids = [];
    enemies = [];
    particles = [];
    THEMES.forEach(t => t.weapon.lastUsed = 0);
    scoreEl.innerText = score;
    healthEl.innerText = health;
    applyThemeUI();
    buildHotbar();
    initAmbient();
    gameOverEl.classList.add('hidden');
    animFrameId = requestAnimationFrame(gameLoop);
}

function createExplosion(x, y, colors, count = 16) {
    const palette = Array.isArray(colors) ? colors : [colors];
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4.8;
        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            size: 2.5 + Math.random() * 3,
            color: palette[i % palette.length]
        });
    }
}

function fireEquippedWeapon() {
    const now = Date.now();
    const weapon = THEMES[equippedIndex].weapon;
    if (now - weapon.lastUsed < weapon.cooldown) return;
    weapon.lastUsed = now;

    const noseX = player.x + Math.cos(player.angle) * 22;
    const noseY = player.y + Math.sin(player.angle) * 22;

    switch (weapon.id) {
        case 'pulse':
            bullets.push({
                type: 'pulse', x: noseX, y: noseY,
                vx: Math.cos(player.angle) * 11, vy: Math.sin(player.angle) * 11,
                radius: 4, damage: 1, color: weapon.color, pierce: false
            });
            break;

        case 'sakura':
            for (let i = -2; i <= 2; i++) {
                const spread = player.angle + i * 0.14;
                bullets.push({
                    type: 'sakura', x: noseX, y: noseY,
                    vx: Math.cos(spread) * 9.5, vy: Math.sin(spread) * 9.5,
                    radius: 5, damage: 1, color: weapon.color, pierce: false
                });
            }
            break;

        case 'fireblast':
            bullets.push({
                type: 'fireblast', x: noseX, y: noseY,
                vx: Math.cos(player.angle) * 8.5, vy: Math.sin(player.angle) * 8.5,
                radius: 9, damage: 2, color: '#ff6a00', splashRadius: 120, pierce: false
            });
            break;

        case 'hollowpurple':
            bullets.push({
                type: 'hollowpurple', x: noseX, y: noseY,
                vx: Math.cos(player.angle) * 6.5, vy: Math.sin(player.angle) * 6.5,
                radius: 24, damage: 5, color: '#c77dff', pierce: true, destroysAsteroids: true
            });
            break;

        case 'cryo':
            for (let i = -1; i <= 1; i++) {
                const spread = player.angle + i * 0.18;
                bullets.push({
                    type: 'cryo', x: noseX, y: noseY,
                    vx: Math.cos(spread) * 10, vy: Math.sin(spread) * 10,
                    radius: 6, damage: 1, color: '#80ffdb', freeze: true, pierce: false
                });
            }
            break;

        case 'sunbeam': {
            const endX = noseX + Math.cos(player.angle) * 1600;
            const endY = noseY + Math.sin(player.angle) * 1600;
            beams.push({ x1: noseX, y1: noseY, x2: endX, y2: endY, life: 1, color: '#ffd166' });
            for (let i = enemies.length - 1; i >= 0; i--) {
                const e = enemies[i];
                const dist = pointToSegmentDistance(e.x, e.y, noseX, noseY, endX, endY);
                if (dist < e.radius + 14) {
                    destroyEnemy(i, ['#ffd166', '#ffffff', '#f77f00']);
                }
            }
            break;
        }

        case 'lightning': {
            let targets = [...enemies].sort((a, b) =>
                Math.hypot(a.x - mouse.x, a.y - mouse.y) - Math.hypot(b.x - mouse.x, b.y - mouse.y)
            ).slice(0, 4);

            let prevX = noseX;
            let prevY = noseY;
            targets.forEach(t => {
                beams.push({ x1: prevX, y1: prevY, x2: t.x, y2: t.y, life: 1, color: '#4cc9f0', jagged: true });
                prevX = t.x;
                prevY = t.y;
                const idx = enemies.indexOf(t);
                if (idx !== -1) destroyEnemy(idx, ['#4cc9f0', '#ffffff']);
            });
            if (targets.length === 0) {
                beams.push({
                    x1: noseX, y1: noseY,
                    x2: noseX + Math.cos(player.angle) * 260,
                    y2: noseY + Math.sin(player.angle) * 260,
                    life: 0.7, color: '#4cc9f0', jagged: true
                });
            }
            break;
        }

        case 'singularity':
            singularities.push({
                x: mouse.x,
                y: mouse.y,
                radius: 18,
                pullRadius: 210,
                life: 160
            });
            break;

        case 'missiles':
            for (let i = 0; i < 6; i++) {
                const offsetAngle = player.angle + (i - 2.5) * 0.25;
                bullets.push({
                    type: 'missile', x: noseX, y: noseY,
                    vx: Math.cos(offsetAngle) * 7, vy: Math.sin(offsetAngle) * 7,
                    radius: 5, damage: 2, color: '#06d6a0', homing: true, pierce: false
                });
            }
            break;

        case 'starfall':
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2 + player.angle;
                bullets.push({
                    type: 'starfall', x: player.x + Math.cos(a) * 20, y: player.y + Math.sin(a) * 20,
                    vx: Math.cos(a) * 10.5, vy: Math.sin(a) * 10.5,
                    radius: 6, damage: 2, color: '#ffbe0b', pierce: true
                });
            }
            break;
    }
}

function pointToSegmentDistance(px, py, x1, y1, x2, y2) {
    const l2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
    if (l2 === 0) return Math.hypot(px - x1, py - y1);
    let t = ((px - x1) * (x2 - x1) + (py - y1) * (y2 - y1)) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (x1 + t * (x2 - x1)), py - (y1 + t * (y2 - y1)));
}

function destroyEnemy(index, colors) {
    const e = enemies[index];
    if (!e) return;
    score += 100;
    scoreEl.innerText = score;
    createExplosion(e.x, e.y, colors || ['#ff7b00', '#0b0b0d', '#ff5500'], 22);
    enemies.splice(index, 1);
    checkProgress();
}

function damagePlayer(amount, explosionColor) {
    if (Date.now() < player.invulnUntil) return;
    health -= amount;
    player.invulnUntil = Date.now() + 700;
    healthEl.innerText = Math.max(0, health);
    createExplosion(player.x, player.y, explosionColor, 16);
    if (health <= 0) endGame(false);
}

function spawnEntities() {
    const lvlScale = level - 1;
    const asteroidSpawnChance = Math.min(0.025 + lvlScale * 0.0055, 0.08);
    const enemySpawnChance = Math.min(0.015 + lvlScale * 0.004, 0.055);

    if (Math.random() < asteroidSpawnChance) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;
        if (edge === 0) { x = Math.random() * canvas.width; y = -30; }
        else if (edge === 1) { x = canvas.width + 30; y = Math.random() * canvas.height; }
        else if (edge === 2) { x = Math.random() * canvas.width; y = canvas.height + 30; }
        else { x = -30; y = Math.random() * canvas.height; }

        const angle = Math.atan2(player.y - y + (Math.random() - 0.5) * 280, player.x - x + (Math.random() - 0.5) * 280);
        const speed = 2 + Math.random() * 2.4 + lvlScale * 0.28;
        const radius = 15 + Math.random() * 20;

        const vertices = [];
        const points = 8;
        for (let i = 0; i < points; i++) {
            const a = (i / points) * Math.PI * 2;
            const r = radius * (0.7 + Math.random() * 0.5);
            vertices.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
        }

        asteroids.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius,
            vertices,
            rot: 0,
            rotSpeed: (Math.random() - 0.5) * 0.05
        });
    }

    if (Math.random() < enemySpawnChance) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;
        if (edge === 0) { x = Math.random() * canvas.width; y = -30; }
        else if (edge === 1) { x = canvas.width + 30; y = Math.random() * canvas.height; }
        else if (edge === 2) { x = Math.random() * canvas.width; y = canvas.height + 30; }
        else { x = -30; y = Math.random() * canvas.height; }

        const isArmored = level >= 4 && Math.random() < (level - 3) * 0.08;
        enemies.push({
            x, y,
            speed: 2.1 + lvlScale * 0.24,
            radius: isArmored ? 21 : 16,
            hp: isArmored ? 2 : 1,
            frozenUntil: 0
        });
    }
}

function updateCooldownUI() {
    const now = Date.now();
    THEMES.forEach((t, idx) => {
        const cdEl = document.getElementById(`cd-${idx}`);
        if (!cdEl) return;
        const elapsed = now - t.weapon.lastUsed;
        if (elapsed >= t.weapon.cooldown) {
            cdEl.style.height = '0%';
        } else {
            const pct = 100 - (elapsed / t.weapon.cooldown) * 100;
            cdEl.style.height = `${pct}%`;
        }
    });
}

function update() {
    const now = Date.now();

    if ((keys['w'] || keys['arrowup']) && player.y > player.radius) player.y -= player.speed;
    if ((keys['s'] || keys['arrowdown']) && player.y < canvas.height - player.radius) player.y += player.speed;
    if ((keys['a'] || keys['arrowleft']) && player.x > player.radius) player.x -= player.speed;
    if ((keys['d'] || keys['arrowright']) && player.x < canvas.width - player.radius) player.x += player.speed;

    player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

    if (mouse.down) fireEquippedWeapon();

    ambientItems.forEach(item => {
        item.x += item.vx;
        item.y += item.vy;
        item.rot += item.rotSpeed;
        if (item.y > canvas.height + 10) { item.y = -10; item.x = Math.random() * canvas.width; }
        if (item.x > canvas.width + 10) item.x = -10;
        if (item.x < -10) item.x = canvas.width + 10;
    });

    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];

        if (b.homing && enemies.length > 0) {
            let nearest = enemies[0];
            let bestDist = Infinity;
            enemies.forEach(e => {
                const d = Math.hypot(e.x - b.x, e.y - b.y);
                if (d < bestDist) { bestDist = d; nearest = e; }
            });
            const desired = Math.atan2(nearest.y - b.y, nearest.x - b.x);
            b.vx = b.vx * 0.9 + Math.cos(desired) * 1.1;
            b.vy = b.vy * 0.9 + Math.sin(desired) * 1.1;
        }

        b.x += b.vx;
        b.y += b.vy;

        if (b.x < -40 || b.x > canvas.width + 40 || b.y < -40 || b.y > canvas.height + 40) {
            bullets.splice(i, 1);
        }
    }

    for (let i = beams.length - 1; i >= 0; i--) {
        beams[i].life -= 0.08;
        if (beams[i].life <= 0) beams.splice(i, 1);
    }

    for (let i = singularities.length - 1; i >= 0; i--) {
        const s = singularities[i];
        s.life--;
        for (let j = enemies.length - 1; j >= 0; j--) {
            const e = enemies[j];
            const dist = Math.hypot(s.x - e.x, s.y - e.y);
            if (dist < s.pullRadius) {
                const pullAngle = Math.atan2(s.y - e.y, s.x - e.x);
                e.x += Math.cos(pullAngle) * 4.5;
                e.y += Math.sin(pullAngle) * 4.5;
                if (dist < s.radius + 10) {
                    destroyEnemy(j, ['#f72585', '#3a0ca3', '#ffffff']);
                }
            }
        }
        if (s.life <= 0) singularities.splice(i, 1);
    }

    for (let i = asteroids.length - 1; i >= 0; i--) {
        const a = asteroids[i];
        a.x += a.vx;
        a.y += a.vy;
        a.rot += a.rotSpeed;

        if (Math.hypot(player.x - a.x, player.y - a.y) < player.radius + a.radius * 0.8) {
            damagePlayer(25, THEMES[level - 1].secondary);
            asteroids.splice(i, 1);
            continue;
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - a.x, b.y - a.y) < a.radius + b.radius) {
                if (b.destroysAsteroids) {
                    createExplosion(a.x, a.y, ['#c77dff', '#7b2cbf'], 18);
                    asteroids.splice(i, 1);
                    break;
                } else {
                    createExplosion(b.x, b.y, b.color, 5);
                    if (!b.pierce) bullets.splice(j, 1);
                }
            }
        }

        if (a && (a.x < -100 || a.x > canvas.width + 100 || a.y < -100 || a.y > canvas.height + 100)) {
            asteroids.splice(i, 1);
        }
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        const speedMult = now < e.frozenUntil ? 0.35 : 1;
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        e.x += Math.cos(angle) * e.speed * speedMult;
        e.y += Math.sin(angle) * e.speed * speedMult;

        if (Math.hypot(player.x - e.x, player.y - e.y) < player.radius + e.radius) {
            damagePlayer(20, ['#ff7b00', '#111111']);
            enemies.splice(i, 1);
            continue;
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - e.x, b.y - e.y) < e.radius + b.radius) {
                if (b.freeze) e.frozenUntil = now + 2500;

                if (b.splashRadius) {
                    createExplosion(b.x, b.y, ['#ff6a00', '#ff2200', '#ffd166'], 26);
                    for (let k = enemies.length - 1; k >= 0; k--) {
                        if (Math.hypot(enemies[k].x - b.x, enemies[k].y - b.y) <= b.splashRadius) {
                            destroyEnemy(k, ['#ff6a00', '#ff2200']);
                        }
                    }
                    bullets.splice(j, 1);
                    break;
                }

                e.hp -= b.damage;
                if (!b.pierce) bullets.splice(j, 1);

                if (e.hp <= 0) {
                    destroyEnemy(i, [b.color, '#0b0b0d', '#ff7b00']);
                } else {
                    createExplosion(e.x, e.y, b.color, 6);
                }
                break;
            }
        }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) particles.splice(i, 1);
    }

    spawnEntities();
    updateCooldownUI();
}

function drawBackgroundTheme(theme) {
    ctx.fillStyle = theme.bgClear;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (theme.ambientType === 'grid') {
        ctx.strokeStyle = 'rgba(0, 243, 255, 0.05)';
        ctx.lineWidth = 1;
        const step = 60;
        for (let x = 0; x < canvas.width; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
        }
    }

    ambientItems.forEach(item => {
        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rot);
        ctx.fillStyle = theme.starColor;
        ctx.globalAlpha = 0.28;

        if (theme.ambientType === 'sakura') {
            ctx.beginPath();
            ctx.ellipse(0, 0, item.size * 1.4, item.size * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
        } else if (theme.ambientType === 'cursed') {
            ctx.strokeStyle = theme.accent;
            ctx.beginPath();
            ctx.arc(0, 0, item.size * 1.5, 0, Math.PI * 2);
            ctx.stroke();
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, item.size * 0.6, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    });
    ctx.restore();
}

function draw() {
    const activeTheme = THEMES[level - 1];
    const equippedWeapon = THEMES[equippedIndex].weapon;

    drawBackgroundTheme(activeTheme);

    singularities.forEach(s => {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.strokeStyle = '#f72585';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, s.pullRadius * 0.35, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#05000a';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#f72585';
        ctx.beginPath();
        ctx.arc(0, 0, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    });

    beams.forEach(b => {
        ctx.save();
        ctx.
