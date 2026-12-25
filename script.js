const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const levelEl = document.getElementById('level');
const scoreEl = document.getElementById('score');
const healthEl = document.getElementById('health');
const levelBannerEl = document.getElementById('level-banner');
const bannerLevelEl = document.getElementById('banner-level');
const bannerTitleEl = document.getElementById('banner-title');
const bannerUnlockEl = document.getElementById('banner-unlock');
const gameOverEl = document.getElementById('game-over');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

function resizeCanvas() {
    canvas.width = Math.max(300, window.innerWidth);
    canvas.height = Math.max(200, window.innerHeight);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Game Constants
const POINTS_PER_LEVEL = 500;
const HEALTH_BOTTLE_HEAL = 35;
const BOTTLE_SPAWN_MS = 12500;
const BOSS_MAX_HP = 120;

const LEVEL_THEMES = {
    1: {
        name: 'DEFAULT',
        accent: '#00f3ff',
        bgClear: 'rgba(2, 8, 19, 0.35)',
        asteroidFill: '#031226',
        asteroidStroke: '#0066cc',
        asteroidGlow: '#0055ff',
        enemyFill: '#5a189a',
        enemyStroke: '#d580ff',
        enemyGlow: '#b5179e',
        explosion: ['#ff7b00', '#111111', '#ff5500'],
        subtitle: 'Sector 01 - Standard Patrol'
    },
    2: {
        name: 'WATER',
        accent: '#00e5ff',
        bgClear: 'rgba(1, 16, 32, 0.35)',
        asteroidFill: '#042336',
        asteroidStroke: '#00b4d8',
        asteroidGlow: '#0096c7',
        enemyFill: '#005f73',
        enemyStroke: '#48cae4',
        enemyGlow: '#00b4d8',
        explosion: ['#48cae4', '#0077b6', '#caf0f8'],
        subtitle: 'Tidal Abyss - Deep Current'
    },
    3: {
        name: 'FIRE',
        accent: '#ff6d00',
        bgClear: 'rgba(24, 5, 2, 0.35)',
        asteroidFill: '#290805',
        asteroidStroke: '#ff5400',
        asteroidGlow: '#ff3d00',
        enemyFill: '#7a0c0c',
        enemyStroke: '#ff9e00',
        enemyGlow: '#ff5400',
        explosion: ['#ffbd00', '#ff4800', '#1a0505'],
        subtitle: 'Solar Forge - Magma Surge'
    },
    4: {
        name: 'DESERT',
        accent: '#ffb703',
        bgClear: 'rgba(26, 16, 4, 0.35)',
        asteroidFill: '#2b1906',
        asteroidStroke: '#e09f3e',
        asteroidGlow: '#ffb703',
        enemyFill: '#7f4f24',
        enemyStroke: '#ffd166',
        enemyGlow: '#f4a261',
        explosion: ['#ffd166', '#c68b59', '#1f1206'],
        subtitle: 'Dune Wasteland - Sandstorm Drift'
    },
    5: {
        name: 'SAKURA',
        accent: '#ff85c0',
        bgClear: 'rgba(26, 8, 28, 0.35)',
        asteroidFill: '#290b2d',
        asteroidStroke: '#ff70a6',
        asteroidGlow: '#ff5d8f',
        enemyFill: '#7b2cbf',
        enemyStroke: '#ffc2e2',
        enemyGlow: '#ff70a6',
        explosion: ['#ffc2e2', '#ff70a6', '#ffffff'],
        subtitle: 'Blossom Eclipse - Petal Tempest'
    },
    6: {
        name: 'SNOW',
        accent: '#caf0f8',
        bgClear: 'rgba(6, 20, 34, 0.35)',
        asteroidFill: '#0c2236',
        asteroidStroke: '#90e0ef',
        asteroidGlow: '#ade8f4',
        enemyFill: '#1d4e89',
        enemyStroke: '#e0fbfc',
        enemyGlow: '#90e0ef',
        explosion: ['#ffffff', '#90e0ef', '#48cae4'],
        subtitle: 'Glacial Expanse - Cryo Front'
    },
    7: {
        name: '2012 AVENGERS',
        accent: '#38bdf8',
        bgClear: 'rgba(7, 15, 36, 0.35)',
        asteroidFill: '#101b38',
        asteroidStroke: '#60a5fa',
        asteroidGlow: '#3b82f6',
        enemyFill: '#1e3a8a',
        enemyStroke: '#fbbf24',
        enemyGlow: '#38bdf8',
        explosion: ['#fbbf24', '#38bdf8', '#f8fafc'],
        subtitle: 'Battle of New York - Tesseract Rift'
    },
    8: {
        name: 'ROBOTS',
        accent: '#39ff14',
        bgClear: 'rgba(5, 18, 14, 0.35)',
        asteroidFill: '#0a1f1b',
        asteroidStroke: '#00f5d4',
        asteroidGlow: '#39ff14',
        enemyFill: '#1b263b',
        enemyStroke: '#39ff14',
        enemyGlow: '#00f5d4',
        explosion: ['#39ff14', '#00f5d4', '#111827'],
        subtitle: 'Mecha Core - Autonomous Swarm'
    },
    9: {
        name: 'JUJUTSU KAISEN',
        accent: '#c77dff',
        bgClear: 'rgba(16, 5, 30, 0.35)',
        asteroidFill: '#1a0633',
        asteroidStroke: '#9d4edd',
        asteroidGlow: '#7b2cbf',
        enemyFill: '#3c096c',
        enemyStroke: '#ff2a55',
        enemyGlow: '#c77dff',
        explosion: ['#ff2a55', '#38bdf8', '#e0aaff'],
        subtitle: 'Shibuya Domain - Cursed Energy'
    },
    10: {
        name: 'FINAL BOSS',
        accent: '#ff2a55',
        bgClear: 'rgba(26, 4, 14, 0.35)',
        asteroidFill: '#260412',
        asteroidStroke: '#ff4d6d',
        asteroidGlow: '#ff2a55',
        enemyFill: '#590d22',
        enemyStroke: '#ff758f',
        enemyGlow: '#ff2a55',
        explosion: ['#ff4d6d', '#ffb703', '#ffffff'],
        subtitle: 'WARNING: DREADNOUGHT DETECTED'
    }
};

function getTheme(lvl) {
    return LEVEL_THEMES[lvl] || LEVEL_THEMES[10];
}

function applyThemeToPage(lvl) {
    const theme = getTheme(lvl);
    document.body.style.color = theme.accent;
}

// Game State
let level = 1;
let score = 0;
let health = 100;
let isGameOver = false;
let bannerTimeout = null;
let keys = {};
let mouse = { x: canvas.width / 2, y: canvas.height / 2, down: false };

const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    speed: 5.2,
    angle: 0,
    radius: 18
};

let bullets = [];
let asteroids = [];
let enemies = [];
let healthBottles = [];
let particles = [];
let boss = null;
let lastShot = 0;
let lastBottleSpawn = Date.now();
let screenShake = 0;

window.addEventListener('keydown', e => {
    keys[e.key.toLowerCase()] = true;
});
window.addEventListener('keyup', e => {
    keys[e.key.toLowerCase()] = false;
});
window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener('mousedown', () => {
    mouse.down = true;
});
window.addEventListener('mouseup', () => {
    mouse.down = false;
});

if (restartBtn) {
    restartBtn.addEventListener('click', resetGame);
}

function triggerShake(amount = 7) {
    screenShake = Math.max(screenShake, amount);
}

function showLevelBanner(newLevel) {
    const theme = getTheme(newLevel);
    if (bannerLevelEl) bannerLevelEl.innerText = newLevel;
    if (bannerTitleEl) bannerTitleEl.innerText = `LEVEL ${newLevel} - ${theme.name}`;
    if (bannerUnlockEl) bannerUnlockEl.innerText = theme.subtitle;
    if (!levelBannerEl) return;

    levelBannerEl.classList.remove('hidden');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => {
        levelBannerEl.classList.add('hidden');
    }, 2200);
}

function spawnBoss() {
    boss = {
        x: canvas.width / 2,
        y: 120,
        vx: 2.2,
        vy: 0,
        radius: 56,
        angle: Math.PI / 2,
        hp: BOSS_MAX_HP,
        maxHp: BOSS_MAX_HP,
        bob: 0
    };
}

function handleLevelEnter(newLevel) {
    applyThemeToPage(newLevel);
    showLevelBanner(newLevel);

    if (newLevel === 10) {
        enemies = [];
        if (!boss) spawnBoss();
    } else {
        boss = null;
    }
}

function checkLevelUp() {
    const calculatedLevel = 1 + Math.floor(score / POINTS_PER_LEVEL);
    if (calculatedLevel > level) {
        level = calculatedLevel;
        if (levelEl) levelEl.innerText = level;
        health = Math.min(100, health + 15);
        if (healthEl) healthEl.innerText = health;
        handleLevelEnter(level);
    }
}

function getEdgeSpawn() {
    const edge = Math.floor(Math.random() * 4);
    if (edge === 0) return { x: Math.random() * canvas.width, y: -35 };
    if (edge === 1) return { x: canvas.width + 35, y: Math.random() * canvas.height };
    if (edge === 2) return { x: Math.random() * canvas.width, y: canvas.height + 35 };
    return { x: -35, y: Math.random() * canvas.height };
}

function spawnSingleAsteroid(t) {
    const pos = getEdgeSpawn();
    const aimSpread = 340 - t * 140;
    const angle = Math.atan2(
        player.y - pos.y + (Math.random() - 0.5) * aimSpread,
        player.x - pos.x + (Math.random() - 0.5) * aimSpread
    );
    const speed = 1.45 + t * 2.3 + Math.random() * (1.0 + t * 1.1);
    const radius = 16 + Math.random() * 18;

    const vertices = [];
    const points = 8;
    for (let i = 0; i < points; i++) {
        const a = (i / points) * Math.PI * 2;
        const r = radius * (0.72 + Math.random() * 0.45);
        vertices.push({ x: Math.cos(a) * r, y: Math.sin(a) * r });
    }

    asteroids.push({
        x: pos.x,
        y: pos.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius,
        hp: Math.max(1, Math.round(radius / 12)),
        vertices,
        rot: 0,
        rotSpeed: (Math.random() - 0.5) * (0.03 + t * 0.03)
    });
}

function spawnSingleEnemy(t) {
    const pos = getEdgeSpawn();
    const speed = 1.4 + t * 1.8 + Math.random() * 0.35;
    enemies.push({
        x: pos.x,
        y: pos.y,
        speed,
        radius: 16,
        hp: level >= 6 ? 2 : 1
    });
}

function seedInitialWave() {
    const t = Math.min(Math.max((level - 1) / 9, 0), 1);
    if (level === 10) {
        if (!boss) spawnBoss();
        spawnSingleAsteroid(t);
        spawnSingleAsteroid(t);
    } else {
        spawnSingleAsteroid(t);
        spawnSingleAsteroid(t);
        spawnSingleEnemy(t);
    }
}

function resetGame() {
    level = 1;
    score = 0;
    health = 100;
    isGameOver = false;
    screenShake = 0;
    clearTimeout(bannerTimeout);
    if (levelBannerEl) levelBannerEl.classList.add('hidden');

    player.x = canvas.width / 2;
    player.y = canvas.height / 2;
    bullets = [];
    asteroids = [];
    enemies = [];
    healthBottles = [];
    particles = [];
    boss = null;
    lastBottleSpawn = Date.now();

    applyThemeToPage(1);
    if (levelEl) levelEl.innerText = level;
    if (scoreEl) scoreEl.innerText = score;
    if (healthEl) healthEl.innerText = health;
    if (gameOverEl) gameOverEl.classList.add('hidden');

    seedInitialWave();
}

function spawnEntities() {
    const t = Math.min(Math.max((level - 1) / 9, 0), 1);

    const asteroidSpawnChance = level === 10
        ? 0.038
        : 0.022 + t * 0.042;

    const enemySpawnChance = level === 10
        ? 0
        : 0.015 + t * 0.028;

    if (Math.random() < asteroidSpawnChance) {
        spawnSingleAsteroid(t);
    }

    if (level < 10 && Math.random() < enemySpawnChance) {
        spawnSingleEnemy(t);
    }

    if (Date.now() - lastBottleSpawn >= BOTTLE_SPAWN_MS && healthBottles.length === 0) {
        const pos = getEdgeSpawn();
        const targetX = canvas.width * (0.25 + Math.random() * 0.5);
        const targetY = canvas.height * (0.25 + Math.random() * 0.5);
        const angle = Math.atan2(targetY - pos.y, targetX - pos.x);
        const speed = 1.65;

        healthBottles.push({
            x: pos.x,
            y: pos.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            radius: 15,
            bob: 0
        });
        lastBottleSpawn = Date.now();
    }
}

function createExplosion(x, y, colors, count = 16) {
    const palette = Array.isArray(colors) ? colors : [colors];
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 4.5;
        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            size: 2.5 + Math.random() * 2.5,
            color: palette[i % palette.length]
        });
    }
}

function update() {
    const theme = getTheme(level);

    if ((keys['w'] || keys['arrowup']) && player.y > player.radius) player.y -= player.speed;
    if ((keys['s'] || keys['arrowdown']) && player.y < canvas.height - player.radius) player.y += player.speed;
    if ((keys['a'] || keys['arrowleft']) && player.x > player.radius) player.x -= player.speed;
    if ((keys['d'] || keys['arrowright']) && player.x < canvas.width - player.radius) player.x += player.speed;

    player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

    if (mouse.down && Date.now() - lastShot > 150) {
        bullets.push({
            x: player.x + Math.cos(player.angle) * 20,
            y: player.y + Math.sin(player.angle) * 20,
            vx: Math.cos(player.angle) * 10.5,
            vy: Math.sin(player.angle) * 10.5
        });
        lastShot = Date.now();
    }

    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            bullets.splice(i, 1);
        }
    }

    for (let i = healthBottles.length - 1; i >= 0; i--) {
        const hb = healthBottles[i];
        hb.x += hb.vx;
        hb.y += hb.vy;
        hb.bob += 0.08;

        let shot = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - hb.x, b.y - hb.y) < hb.radius + 6) {
                health = Math.min(100, health + HEALTH_BOTTLE_HEAL);
                if (healthEl) healthEl.innerText = health;
                createExplosion(hb.x, hb.y, ['#00ff88', '#80ffdb', '#ffffff'], 18);
                bullets.splice(j, 1);
                healthBottles.splice(i, 1);
                shot = true;
                break;
            }
        }
        if (shot) continue;

        if (hb.x < -80 || hb.x > canvas.width + 80 || hb.y < -80 || hb.y > canvas.height + 80) {
            healthBottles.splice(i, 1);
        }
    }

    for (let i = asteroids.length - 1; i >= 0; i--) {
        const a = asteroids[i];
        a.x += a.vx;
        a.y += a.vy;
        a.rot += a.rotSpeed;

        if (Math.hypot(player.x - a.x, player.y - a.y) < player.radius + a.radius * 0.8) {
            health -= 20;
            if (healthEl) healthEl.innerText = Math.max(0, health);
            triggerShake(8);
            createExplosion(a.x, a.y, theme.explosion, 16);
            asteroids.splice(i, 1);
            if (health <= 0) {
                endGame();
                return;
            }
            continue;
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - a.x, b.y - a.y) < a.radius) {
                a.hp -= 1;
                bullets.splice(j, 1);
                if (a.hp <= 0) {
                    score += 25;
                    if (scoreEl) scoreEl.innerText = score;
                    checkLevelUp();
                    createExplosion(a.x, a.y, [theme.accent, theme.asteroidStroke, '#ffffff'], 12);
                    asteroids.splice(i, 1);
                    break;
                } else {
                    createExplosion(b.x, b.y, theme.accent, 4);
                }
            }
        }

        if (asteroids[i] && (a.x < -100 || a.x > canvas.width + 100 || a.y < -100 || a.y > canvas.height + 100)) {
            asteroids.splice(i, 1);
        }
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        e.x += Math.cos(angle) * e.speed;
        e.y += Math.sin(angle) * e.speed;

        if (Math.hypot(player.x - e.x, player.y - e.y) < player.radius + e.radius) {
            health -= 18;
            if (healthEl) healthEl.innerText = Math.max(0, health);
            triggerShake(8);
            createExplosion(e.x, e.y, theme.explosion, 18);
            enemies.splice(i, 1);
            if (health <= 0) {
                endGame();
                return;
            }
            continue;
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - e.x, b.y - e.y) < e.radius + 4) {
                e.hp -= 1;
                bullets.splice(j, 1);
                if (e.hp <= 0) {
                    score += 100;
                    if (scoreEl) scoreEl.innerText = score;
                    checkLevelUp();
                    createExplosion(e.x, e.y, theme.explosion, 22);
                    enemies.splice(i, 1);
                } else {
                    createExplosion(b.x, b.y, theme.enemyStroke, 5);
                }
                break;
            }
        }
    }

    if (level === 10 && boss) {
        boss.bob += 0.03;
        boss.x += boss.vx;
        const desiredY = 120 + Math.sin(boss.bob) * 35;
        boss.y += (desiredY - boss.y) * 0.05;

        if (boss.x < boss.radius + 30) {
            boss.x = boss.radius + 30;
            boss.vx = Math.abs(boss.vx);
        } else if (boss.x > canvas.width - boss.radius - 30) {
            boss.x = canvas.width - boss.radius - 30;
            boss.vx = -Math.abs(boss.vx);
        }

        boss.angle = Math.atan2(player.y - boss.y, player.x - boss.x);

        if (Math.hypot(player.x - boss.x, player.y - boss.y) < player.radius + boss.radius * 0.85) {
            health -= 30;
            if (healthEl) healthEl.innerText = Math.max(0, health);
            triggerShake(12);
            createExplosion(player.x, player.y, theme.explosion, 20);
            if (health <= 0) {
                endGame();
                return;
            }
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - boss.x, b.y - boss.y) < boss.radius + 4) {
                boss.hp -= 1;
                bullets.splice(j, 1);
                createExplosion(b.x, b.y, [theme.accent, '#ffffff'], 4);

                if (boss.hp <= 0) {
                    score += 1000;
                    if (scoreEl) scoreEl.innerText = score;
                    triggerShake(18);
                    createExplosion(boss.x, boss.y, ['#ff2a55', '#ffb703', '#38bdf8', '#ffffff'], 55);
                    boss = null;
                    level += 1;
                    if (levelEl) levelEl.innerText = level;
                    handleLevelEnter(level);
                    break;
                }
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
}

function draw() {
    const theme = getTheme(level);
    ctx.fillStyle = theme.bgClear;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (screenShake > 0) {
        ctx.translate(
            (Math.random() - 0.5) * screenShake,
            (Math.random() - 0.5) * screenShake
        );
        screenShake = Math.max(0, screenShake - 0.6);
    }

    // Bullets
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = theme.accent;
    bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.shadowBlur = 0;

    // Green Health Bottles
    healthBottles.forEach(hb => {
        ctx.save();
        ctx.translate(hb.x, hb.y + Math.sin(hb.bob) * 3);
        ctx.strokeStyle = '#66ffaa';
        ctx.fillStyle = '#0b5d2b';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#00ff88';

        ctx.fillRect(-4, -15, 8, 5);
        ctx.strokeRect(-4, -15, 8, 5);

        ctx.beginPath();
        ctx.rect(-9, -10, 18, 22);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(0, 6);
        ctx.moveTo(-5, 1);
        ctx.lineTo(5, 1);
        ctx.stroke();
        ctx.restore();
    });

    // Player Spacecraft
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);
    ctx.strokeStyle = '#00f3ff';
    ctx.fillStyle = '#041e3a';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f3ff';

    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(-10, -16);
    ctx.lineTo(-6, -4);
    ctx.lineTo(-18, -8);
    ctx.lineTo(-14, 0);
    ctx.lineTo(-18, 8);
    ctx.lineTo(-6, 4);
    ctx.lineTo(-10, 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Asteroids
    asteroids.forEach(a => {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.strokeStyle = theme.asteroidStroke;
        ctx.fillStyle = theme.asteroidFill;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = theme.asteroidGlow;

        ctx.beginPath();
        a.vertices.forEach((v, idx) => {
            if (idx === 0) ctx.moveTo(v.x, v.y);
            else ctx.lineTo(v.x, v.y);
        });
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    });

    // Smaller Alien Ships
    enemies.forEach(e => {
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(angle);
        ctx.strokeStyle = theme.enemyStroke;
        ctx.fillStyle = theme.enemyFill;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 12;
        ctx.shadowColor = theme.enemyGlow;

        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(-12, -12);
        ctx.lineTo(-6, 0);
        ctx.lineTo(-12, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    });

    // Level 10 Final Boss + HP Bar
    if (level === 10 && boss) {
        ctx.save();
        ctx.translate(boss.x, boss.y);
        ctx.rotate(boss.angle);
        ctx.strokeStyle = theme.enemyStroke;
        ctx.fillStyle = theme.enemyFill;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 22;
        ctx.shadowColor = theme.enemyGlow;

        ctx.beginPath();
        ctx.moveTo(58, 0);
        ctx.lineTo(14, -44);
        ctx.lineTo(-38, -50);
        ctx.lineTo(-22, -18);
        ctx.lineTo(-48, 0);
        ctx.lineTo(-22, 18);
        ctx.lineTo(-38, 50);
        ctx.lineTo(14, 44);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = theme.accent;
        ctx.beginPath();
        ctx.arc(4, 0, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const barW = Math.min(360, canvas.width * 0.6);
        const barH = 12;
        const barX = (canvas.width - barW) / 2;
        const barY = 64;
        const hpRatio = Math.max(0, boss.hp / boss.maxHp);

        ctx.fillStyle = 'rgba(10, 5, 15, 0.8)';
        ctx.fillRect(barX, barY, barW, barH);
        ctx.fillStyle = theme.accent;
        ctx.fillRect(barX, barY, barW * hpRatio, barH);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(barX, barY, barW, barH);
    }

    // Particles
    particles.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.color === '#0b0b0d' || p.color === '#111111' || p.color === '#1a0505' ? 0 : 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size || 2.5, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    ctx.restore();
}

function endGame() {
    isGameOver = true;
    if (finalScoreEl) finalScoreEl.innerText = score;
    if (gameOverEl) gameOverEl.classList.remove('hidden');
}

function gameLoop() {
    if (!isGameOver) {
        update();
        draw();
    }
    requestAnimationFrame(gameLoop);
}

applyThemeToPage(level);
seedInitialWave();
gameLoop();
