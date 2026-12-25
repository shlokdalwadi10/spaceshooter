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
const endTitleEl = document.getElementById('end-title');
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
const BOSS_MAX_HP = 180;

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
        subtitle: 'Easy - Deep Space Patrol'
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
        subtitle: 'Easy - Abyssal Current'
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
        subtitle: 'Progressive Hard - Solar Forge'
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
        subtitle: 'Progressive Hard - Scorched Dunes'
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
        subtitle: 'Progressive Hard - Petal Storm'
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
        subtitle: 'Hard - Glacial Blizzard'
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
        subtitle: 'Very Hard - Chitauri Breach'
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
        subtitle: 'Very Hard - Mecha Swarm'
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
        subtitle: 'Very Hard - Cursed Domain'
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
        subtitle: 'FINAL AURA - SURVIVE & DESTROY THE BOSS'
    }
};

function getDifficultyConfig(lvl) {
    if (lvl <= 2) {
        return {
            asteroidChance: lvl === 1 ? 0.015 : 0.02,
            enemyChance: lvl === 1 ? 0.01 : 0.014,
            asteroidSpeedMin: 1.2,
            asteroidSpeedRange: 0.9,
            enemySpeed: lvl === 1 ? 1.25 : 1.45,
            enemyHp: 1,
            aimSpread: 380
        };
    }
    if (lvl <= 5) {
        const step = (lvl - 3) / 2; // 0 -> 1 across levels 3-5
        return {
            asteroidChance: 0.028 + step * 0.012,
            enemyChance: 0.02 + step * 0.01,
            asteroidSpeedMin: 1.8 + step * 0.6,
            asteroidSpeedRange: 1.2 + step * 0.4,
            enemySpeed: 1.85 + step * 0.55,
            enemyHp: lvl >= 5 ? 2 : 1,
            aimSpread: 280 - step * 60
        };
    }
    if (lvl === 6) {
        return {
            asteroidChance: 0.048,
            enemyChance: 0.036,
            asteroidSpeedMin: 2.7,
            asteroidSpeedRange: 1.7,
            enemySpeed: 2.65,
            enemyHp: 2,
            aimSpread: 200
        };
    }
    if (lvl <= 9) {
        const step = (lvl - 7) / 2; // 0 -> 1 across levels 7-9
        return {
            asteroidChance: 0.056 + step * 0.014,
            enemyChance: 0.042 + step * 0.013,
            asteroidSpeedMin: 3.2 + step * 0.7,
            asteroidSpeedRange: 2.0 + step * 0.6,
            enemySpeed: 3.0 + step * 0.65,
            enemyHp: 3,
            aimSpread: 155 - step * 45
        };
    }
    // Level 10: Boss + Asteroids, no smaller alien ships
    return {
        asteroidChance: 0.045,
        enemyChance: 0,
        asteroidSpeedMin: 2.8,
        asteroidSpeedRange: 1.6,
        enemySpeed: 0,
        enemyHp: 1,
        aimSpread: 180
    };
}

function getTheme(lvl) {
    return LEVEL_THEMES[lvl] || LEVEL_THEMES[10];
}

function applyThemeToPage(lvl) {
    const theme = getTheme(lvl);
    document.body.style.color = theme.accent;
}

// Ambient theme particles/motifs
const ambientMotes = Array.from({ length: 48 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1.5 + Math.random() * 3.5,
    vx: (Math.random() - 0.5) * 1.2,
    vy: (Math.random() - 0.5) * 1.2,
    phase: Math.random() * Math.PI * 2
}));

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
    speed: 5.5,
    angle: 0,
    radius: 18
};

let bullets = [];
let enemyBullets = [];
let asteroids = [];
let enemies = [];
let healthBottles = [];
let particles = [];
let boss = null;
let lastShot = 0;
let lastBottleSpawn = Date.now();
let screenShake = 0;
let auraPulse = 0;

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
    }, 2300);
}

function spawnBoss() {
    boss = {
        x: canvas.width / 2,
        y: 135,
        vx: 2.5,
        vy: 0,
        radius: 58,
        angle: Math.PI / 2,
        hp: BOSS_MAX_HP,
        maxHp: BOSS_MAX_HP,
        bob: 0,
        shootTimer: 0,
        patternIndex: 0
    };
}

function handleLevelEnter(newLevel) {
    applyThemeToPage(newLevel);
    showLevelBanner(newLevel);

    if (newLevel === 10) {
        enemies = [];
        enemyBullets = [];
        if (!boss) spawnBoss();
    } else {
        boss = null;
        enemyBullets = [];
    }
}

function checkLevelUp() {
    if (level >= 10) return;
    const calculatedLevel = Math.min(10, 1 + Math.floor(score / POINTS_PER_LEVEL));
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

function spawnSingleAsteroid(cfg) {
    const pos = getEdgeSpawn();
    const angle = Math.atan2(
        player.y - pos.y + (Math.random() - 0.5) * cfg.aimSpread,
        player.x - pos.x + (Math.random() - 0.5) * cfg.aimSpread
    );
    const speed = cfg.asteroidSpeedMin + Math.random() * cfg.asteroidSpeedRange;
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
        vertices,
        rot: 0,
        rotSpeed: (Math.random() - 0.5) * 0.045
    });
}

function spawnSingleEnemy(cfg) {
    const pos = getEdgeSpawn();
    enemies.push({
        x: pos.x,
        y: pos.y,
        speed: cfg.enemySpeed + Math.random() * 0.3,
        radius: 16,
        hp: cfg.enemyHp
    });
}

function seedInitialWave() {
    const cfg = getDifficultyConfig(level);
    if (level === 10) {
        if (!boss) spawnBoss();
        spawnSingleAsteroid(cfg);
    } else {
        spawnSingleAsteroid(cfg);
        spawnSingleEnemy(cfg);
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
    enemyBullets = [];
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
    if (gameOverEl) {
        gameOverEl.classList.remove('victory');
        gameOverEl.classList.add('hidden');
    }

    seedInitialWave();
}

function spawnEntities() {
    const cfg = getDifficultyConfig(level);

    if (Math.random() < cfg.asteroidChance) {
        spawnSingleAsteroid(cfg);
    }

    if (level < 10 && Math.random() < cfg.enemyChance) {
        spawnSingleEnemy(cfg);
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

function updateAmbientMotes() {
    ambientMotes.forEach(m => {
        m.phase += 0.04;
        if (level === 2) {
            // Water: rising bubbles with gentle wave sway
            m.x += Math.sin(m.phase) * 0.9;
            m.y -= 1.2 + m.r * 0.25;
        } else if (level === 3) {
            // Fire: rising embers flickering upward
            m.x += Math.cos(m.phase * 1.4) * 1.1;
            m.y -= 2.1 + m.r * 0.35;
        } else if (level === 4) {
            // Desert: windblown sand streaks across
            m.x += 3.2 + m.r * 0.5;
            m.y += Math.sin(m.phase) * 0.6;
        } else if (level === 5) {
            // Sakura: drifting petals swaying down
            m.x += Math.sin(m.phase) * 1.4 - 0.5;
            m.y += 1.1 + m.r * 0.2;
        } else if (level === 6) {
            // Snow: falling snowflakes
            m.x += Math.cos(m.phase) * 0.7;
            m.y += 1.6 + m.r * 0.3;
        } else if (level === 9) {
            // Jujutsu Kaisen: swirling cursed sparks
            m.x += Math.cos(m.phase * 2) * 1.8;
            m.y += Math.sin(m.phase * 2) * 1.8;
        } else if (level === 10) {
            // Final Boss: inward/outward aura motes
            m.x += Math.cos(m.phase) * 1.6;
            m.y += Math.sin(m.phase) * 1.6;
        } else {
            // Default / Avengers / Robots subtle drift
            m.x += m.vx * 0.4;
            m.y += m.vy * 0.4;
        }

        if (m.x < -30) m.x = canvas.width + 30;
        if (m.x > canvas.width + 30) m.x = -30;
        if (m.y < -30) m.y = canvas.height + 30;
        if (m.y > canvas.height + 30) m.y = -30;
    });
}

function fireBossPattern() {
    if (!boss) return;
    const baseAngle = Math.atan2(player.y - boss.y, player.x - boss.x);
    boss.patternIndex = (boss.patternIndex + 1) % 2;

    if (boss.patternIndex === 0) {
        // 3-shot aimed fan toward player
        const spread = [-0.22, 0, 0.22];
        spread.forEach(offset => {
            const ang = baseAngle + offset;
            const spd = 5.4;
            enemyBullets.push({
                x: boss.x + Math.cos(ang) * 44,
                y: boss.y + Math.sin(ang) * 44,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                radius: 7
            });
        });
    } else {
        // 6-orb radial aura burst
        const count = 6;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2 + boss.bob * 0.5;
            const spd = 4.3;
            enemyBullets.push({
                x: boss.x + Math.cos(ang) * 40,
                y: boss.y + Math.sin(ang) * 40,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                radius: 6.5
            });
        }
    }
}

function update() {
    auraPulse += 0.06;
    updateAmbientMotes();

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

    // Player bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            bullets.splice(i, 1);
        }
    }

    // Boss enemy bullets
    for (let i = enemyBullets.length - 1; i >= 0; i--) {
        const eb = enemyBullets[i];
        eb.x += eb.vx;
        eb.y += eb.vy;

        if (Math.hypot(player.x - eb.x, player.y - eb.y) < player.radius + eb.radius * 0.8) {
            health -= 16;
            if (healthEl) healthEl.innerText = Math.max(0, health);
            triggerShake(9);
            createExplosion(eb.x, eb.y, ['#ff2a55', '#ffb703', '#ffffff'], 12);
            enemyBullets.splice(i, 1);
            if (health <= 0) {
                endGame(false);
                return;
            }
            continue;
        }

        if (eb.x < -50 || eb.x > canvas.width + 50 || eb.y < -50 || eb.y > canvas.height + 50) {
            enemyBullets.splice(i, 1);
        }
    }

    // Health Bottles (shoot for +35 HP)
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

    // Asteroids: dodge-only obstacles (bullets spark off without breaking them)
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
                endGame(false);
                return;
            }
            continue;
        }

        for (let j = bullets.length - 1; j >= 0; j--) {
            const b = bullets[j];
            if (Math.hypot(b.x - a.x, b.y - a.y) < a.radius) {
                createExplosion(b.x, b.y, theme.accent, 4);
                bullets.splice(j, 1);
            }
        }

        if (a.x < -100 || a.x > canvas.width + 100 || a.y < -100 || a.y > canvas.height + 100) {
            asteroids.splice(i, 1);
        }
    }

    // Smaller Alien Ships (Levels 1-9)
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
                endGame(false);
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

    // Level 10 Final Boss
    if (level === 10 && boss) {
        boss.bob += 0.035;
        boss.shootTimer += 1;
        boss.x += boss.vx;
        const desiredY = 135 + Math.sin(boss.bob) * 38;
        boss.y += (desiredY - boss.y) * 0.05;

        if (boss.x < boss.radius + 36) {
            boss.x = boss.radius + 36;
            boss.vx = Math.abs(boss.vx);
        } else if (boss.x > canvas.width - boss.radius - 36) {
            boss.x = canvas.width - boss.radius - 36;
            boss.vx = -Math.abs(boss.vx);
        }

        boss.angle = Math.atan2(player.y - boss.y, player.x - boss.x);

        if (boss.shootTimer >= 68) {
            boss.shootTimer = 0;
            fireBossPattern();
        }

        if (Math.hypot(player.x - boss.x, player.y - boss.y) < player.radius + boss.radius * 0.85) {
            health -= 30;
            if (healthEl) healthEl.innerText = Math.max(0, health);
            triggerShake(12);
            createExplosion(player.x, player.y, theme.explosion, 20);
            if (health <= 0) {
                endGame(false);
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
                    triggerShake(20);
                    createExplosion(boss.x, boss.y, ['#ff2a55', '#ffb703', '#39ff14', '#ffffff'], 65);
                    boss = null;
                    enemyBullets = [];
                    endGame(true);
                    return;
                }
            }
        }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) particles.splice(i, 1);
    }

    spawnEntities();
}

function drawThemeBackdrop(theme) {
    ctx.fillStyle = theme.bgClear;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (level === 2) {
        // Water: horizontal wave ripples + bubbles
        ctx.strokeStyle = 'rgba(72, 202, 228, 0.14)';
        ctx.lineWidth = 1.5;
        for (let y = 90; y < canvas.height; y += 85) {
            ctx.beginPath();
            for (let x = 0; x <= canvas.width; x += 36) {
                const wy = y + Math.sin(x * 0.015 + auraPulse + y) * 7;
                if (x === 0) ctx.moveTo(x, wy);
                else ctx.lineTo(x, wy);
            }
            ctx.stroke();
        }
        ambientMotes.forEach(m => {
            ctx.strokeStyle = 'rgba(144, 224, 239, 0.45)';
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r + 1.5, 0, Math.PI * 2);
            ctx.stroke();
        });
    } else if (level === 3) {
        // Fire: rising embers
        ambientMotes.forEach(m => {
            ctx.fillStyle = m.phase % 2 > 1 ? 'rgba(255, 158, 0, 0.65)' : 'rgba(255, 61, 0, 0.65)';
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 0.8, 0, Math.PI * 2);
            ctx.fill();
        });
    } else if (level === 4) {
        // Desert: wind streaks & low dune silhouette
        ctx.strokeStyle = 'rgba(255, 209, 102, 0.25)';
        ctx.lineWidth = 1.5;
        ambientMotes.forEach(m => {
            ctx.beginPath();
            ctx.moveTo(m.x - 16, m.y);
            ctx.lineTo(m.x + 16, m.y + 2);
            ctx.stroke();
        });
    } else if (level === 5) {
        // Sakura: falling blossom petals
        ambientMotes.forEach(m => {
            ctx.save();
            ctx.translate(m.x, m.y);
            ctx.rotate(m.phase);
            ctx.fillStyle = 'rgba(255, 194, 226, 0.75)';
            ctx.beginPath();
            ctx.ellipse(0, 0, m.r * 1.4, m.r * 0.75, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    } else if (level === 6) {
        // Snow: snowflakes
        ctx.fillStyle = 'rgba(224, 251, 252, 0.8)';
        ambientMotes.forEach(m => {
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 0.9, 0, Math.PI * 2);
            ctx.fill();
        });
    } else if (level === 7) {
        // 2012 Avengers: faint cosmic portal rings
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, canvas.height * 0.5, 130 + Math.sin(auraPulse) * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.14)';
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, canvas.height * 0.5, 210 - Math.cos(auraPulse) * 12, 0, Math.PI * 2);
        ctx.stroke();
    } else if (level === 8) {
        // Robots: subtle tactical grid
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.08)';
        ctx.lineWidth = 1;
        const step = 64;
        for (let x = 0; x < canvas.width; x += step) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += step) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }
    } else if (level === 9) {
        // Jujutsu Kaisen: cursed energy domain ring
        ctx.strokeStyle = 'rgba(199, 125, 255, 0.22)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, canvas.height * 0.5, 165 + Math.sin(auraPulse * 1.3) * 18, 0, Math.PI * 2);
        ctx.stroke();
        ambientMotes.forEach(m => {
            ctx.fillStyle = m.phase % 2 > 1 ? 'rgba(255, 42, 85, 0.55)' : 'rgba(56, 189, 248, 0.55)';
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 0.7, 0, Math.PI * 2);
            ctx.fill();
        });
    } else if (level === 10) {
        // Final Boss: menacing crimson aura pulse across arena
        const ringR = 90 + ((auraPulse * 35) % 240);
        ctx.strokeStyle = 'rgba(255, 42, 85, 0.22)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(canvas.width * 0.5, 135, ringR, 0, Math.PI * 2);
        ctx.stroke();
    } else {
        // Level 1 Default: starfield dots
        ctx.fillStyle = 'rgba(0, 243, 255, 0.45)';
        ambientMotes.forEach(m => {
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.r * 0.55, 0, Math.PI * 2);
            ctx.fill();
        });
    }
    ctx.restore();
}

function draw() {
    const theme = getTheme(level);
    drawThemeBackdrop(theme);

    ctx.save();
    if (screenShake > 0) {
        ctx.translate(
            (Math.random() - 0.5) * screenShake,
            (Math.random() - 0.5) * screenShake
        );
        screenShake = Math.max(0, screenShake - 0.6);
    }

    // Player Bullets
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = theme.accent;
    bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.shadowBlur = 0;

    // Boss Enemy Bullets
    enemyBullets.forEach(eb => {
        ctx.save();
        ctx.fillStyle = '#ff2a55';
        ctx.strokeStyle = '#ffd166';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#ff2a55';
        ctx.beginPath();
        ctx.arc(eb.x, eb.y, eb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
    });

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

    // Level 10 Final Boss + Menacing Aura + HP Bar
    if (level === 10 && boss) {
        const auraScale = 1 + Math.sin(auraPulse * 1.6) * 0.12;

        // Outer aura ring
        ctx.save();
        ctx.translate(boss.x, boss.y);
        ctx.strokeStyle = 'rgba(255, 42, 85, 0.55)';
        ctx.lineWidth = 3;
        ctx.shadowBlur = 28;
        ctx.shadowColor = '#ff2a55';
        ctx.beginPath();
        ctx.arc(0, 0, (boss.radius + 22) * auraScale, 0, Math.PI * 2);
        ctx.stroke();

        // Inner aura field
        const auraGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, (boss.radius + 28) * auraScale);
        auraGrad.addColorStop(0, 'rgba(255, 42, 85, 0.35)');
        auraGrad.addColorStop(1, 'rgba(255, 42, 85, 0)');
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(0, 0, (boss.radius + 28) * auraScale, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Boss hull
        ctx.save();
        ctx.translate(boss.x, boss.y);
        ctx.rotate(boss.angle);
        ctx.strokeStyle = theme.enemyStroke;
        ctx.fillStyle = theme.enemyFill;
        ctx.lineWidth = 3;
        ctx.shadowBlur = 24;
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

        // Boss HP bar
        const barW = Math.min(360, canvas.width * 0.6);
        const barH = 12;
        const barX = (canvas.width - barW) / 2;
        const barY = 64;
        const hpRatio = Math.max(0, boss.hp / boss.maxHp);

        ctx.fillStyle = 'rgba(10, 5, 15, 0.85)';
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

function endGame(isVictory = false) {
    isGameOver = true;
    if (finalScoreEl) finalScoreEl.innerText = score;
    if (endTitleEl) {
        endTitleEl.innerText = isVictory ? 'VICTORY' : 'SYSTEM FAILURE';
    }
    if (gameOverEl) {
        gameOverEl.classList.toggle('victory', isVictory);
        gameOverEl.classList.remove('hidden');
    }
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
