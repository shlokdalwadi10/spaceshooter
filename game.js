const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const levelEl = document.getElementById('level');
const scoreEl = document.getElementById('score');
const healthEl = document.getElementById('health');
const levelBannerEl = document.getElementById('level-banner');
const bannerLevelEl = document.getElementById('banner-level');
const gameOverEl = document.getElementById('game-over');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Game State
const POINTS_PER_LEVEL = 500;
const HEALTH_BOTTLE_HEAL = 35;
let level = 1;
let score = 0;
let health = 100;
let isGameOver = false;
let bannerTimeout = null;
let keys = {};
let mouse = { x: canvas.width / 2, y: canvas.height / 2, down: false };

// Player Craft (Plane style)
const player = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    speed: 5,
    angle: 0,
    radius: 18
};

let bullets = [];
let asteroids = [];
let enemies = [];
let healthBottles = [];
let particles = [];
let lastShot = 0;
let lastBottleSpawn = Date.now();

// Input Listeners
window.addEventListener('keydown', e => keys[e.key.toLowerCase()] = true);
window.addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);
window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener('mousedown', () => mouse.down = true);
window.addEventListener('mouseup', () => mouse.down = false);

restartBtn.addEventListener('click', resetGame);

function showLevelBanner(newLevel) {
    bannerLevelEl.innerText = newLevel;
    levelBannerEl.classList.remove('hidden');
    clearTimeout(bannerTimeout);
    bannerTimeout = setTimeout(() => {
        levelBannerEl.classList.add('hidden');
    }, 1600);
}

function checkLevelUp() {
    const calculatedLevel = 1 + Math.floor(score / POINTS_PER_LEVEL);
    if (calculatedLevel > level) {
        level = calculatedLevel;
        levelEl.innerText = level;
        health = Math.min(100, health + 15);
        healthEl.innerText = health;
        showLevelBanner(level);
    }
}

function resetGame() {
    level = 1;
    score = 0;
    health = 100;
    isGameOver = false;
    clearTimeout(bannerTimeout);
    levelBannerEl.classList.add('hidden');
    player.x = canvas.width / 2;
    player.y = canvas.height / 2;
    bullets = [];
    asteroids = [];
    enemies = [];
    healthBottles = [];
    particles = [];
    lastBottleSpawn = Date.now();
    levelEl.innerText = level;
    scoreEl.innerText = score;
    healthEl.innerText = health;
    gameOverEl.classList.add('hidden');
    requestAnimationFrame(gameLoop);
}

function spawnEntities() {
    // Difficulty scales smoothly with each level (capped so it stays playable)
    const difficultyBoost = Math.min(level - 1, 8);
    const asteroidSpawnChance = Math.min(0.03 + difficultyBoost * 0.005, 0.07);
    const enemySpawnChance = Math.min(0.015 + difficultyBoost * 0.003, 0.04);

    // Spawn Asteroids from any edge (must dodge)
    if (Math.random() < asteroidSpawnChance) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;
        if (edge === 0) { x = Math.random() * canvas.width; y = -30; }
        else if (edge === 1) { x = canvas.width + 30; y = Math.random() * canvas.height; }
        else if (edge === 2) { x = Math.random() * canvas.width; y = canvas.height + 30; }
        else { x = -30; y = Math.random() * canvas.height; }

        const angle = Math.atan2(player.y - y + (Math.random() - 0.5) * 300, player.x - x + (Math.random() - 0.5) * 300);
        const speed = 2 + Math.random() * 2.5 + difficultyBoost * 0.25;
        const radius = 15 + Math.random() * 20;

        // Generate jagged polygon shape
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

    // Spawn Alien Ships (shoot to destroy)
    if (Math.random() < enemySpawnChance) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;
        if (edge === 0) { x = Math.random() * canvas.width; y = -30; }
        else if (edge === 1) { x = canvas.width + 30; y = Math.random() * canvas.height; }
        else if (edge === 2) { x = Math.random() * canvas.width; y = canvas.height + 30; }
        else { x = -30; y = Math.random() * canvas.height; }

        enemies.push({
            x, y,
            speed: 2.2 + difficultyBoost * 0.2,
            radius: 16
        });
    }

    // Spawn a Green Health Bottle roughly every 12.5 seconds (shoot it for +35 HP)
    if (Date.now() - lastBottleSpawn > 12500 && healthBottles.length === 0) {
        const edge = Math.floor(Math.random() * 4);
        let x, y;
        if (edge === 0) { x = Math.random() * canvas.width; y = -30; }
        else if (edge === 1) { x = canvas.width + 30; y = Math.random() * canvas.height; }
        else if (edge === 2) { x = Math.random() * canvas.width; y = canvas.height + 30; }
        else { x = -30; y = Math.random() * canvas.height; }

        const targetX = canvas.width * (0.25 + Math.random() * 0.5);
        const targetY = canvas.height * (0.25 + Math.random() * 0.5);
        const angle = Math.atan2(targetY - y, targetX - x);
        const speed = 1.6;

        healthBottles.push({
            x, y,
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
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            size: 2.5 + Math.random() * 2.5,
            color: palette[i % palette.length]
        });
    }
}

function update() {
    // Player Movement (WASD or Arrow Keys)
    if ((keys['w'] || keys['arrowup']) && player.y > player.radius) player.y -= player.speed;
    if ((keys['s'] || keys['arrowdown']) && player.y < canvas.height - player.radius) player.y += player.speed;
    if ((keys['a'] || keys['arrowleft']) && player.x > player.radius) player.x -= player.speed;
    if ((keys['d'] || keys['arrowright']) && player.x < canvas.width - player.radius) player.x += player.speed;

    // Aim with mouse
    player.angle = Math.atan2(mouse.y - player.y, mouse.x - player.x);

    // Shoot with mouse
    if (mouse.down && Date.now() - lastShot > 150) {
        bullets.push({
            x: player.x + Math.cos(player.angle) * 20,
            y: player.y + Math.sin(player.angle) * 20,
            vx: Math.cos(player.angle) * 10,
            vy: Math.sin(player.angle) * 10
        });
        lastShot = Date.now();
    }

    // Update Bullets
    for (let i = bullets.length - 1; i >= 0; i--) {
        let b = bullets[i];
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < 0 || b.x > canvas.width || b.y < 0 || b.y > canvas.height) {
            bullets.splice(i, 1);
        }
    }

    // Update Green Health Bottles (Shoot to get +35 HP)
    for (let i = healthBottles.length - 1; i >= 0; i--) {
        let hb = healthBottles[i];
        hb.x += hb.vx;
        hb.y += hb.vy;
        hb.bob += 0.08;

        let shot = false;
        for (let j = bullets.length - 1; j >= 0; j--) {
            let b = bullets[j];
            if (Math.hypot(b.x - hb.x, b.y - hb.y) < hb.radius + 6) {
                health = Math.min(100, health + HEALTH_BOTTLE_HEAL);
                healthEl.innerText = health;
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

    // Update Asteroids (Indestructible hazards to dodge)
    for (let i = asteroids.length - 1; i >= 0; i--) {
        let a = asteroids[i];
        a.x += a.vx;
        a.y += a.vy;
        a.rot += a.rotSpeed;

        // Player collision
        if (Math.hypot(player.x - a.x, player.y - a.y) < player.radius + a.radius * 0.8) {
            health -= 25;
            healthEl.innerText = Math.max(0, health);
            createExplosion(a.x, a.y, '#0077ff', 15);
            asteroids.splice(i, 1);
            if (health <= 0) endGame();
            continue;
        }

        // Bullet deflects off asteroids
        for (let j = bullets.length - 1; j >= 0; j--) {
            let b = bullets[j];
            if (Math.hypot(b.x - a.x, b.y - a.y) < a.radius) {
                createExplosion(b.x, b.y, '#00f3ff', 4);
                bullets.splice(j, 1);
            }
        }

        // Remove if far off-screen
        if (a.x < -100 || a.x > canvas.width + 100 || a.y < -100 || a.y > canvas.height + 100) {
            asteroids.splice(i, 1);
        }
    }

    // Update Alien Ships (Chase player, can be shot down)
    for (let i = enemies.length - 1; i >= 0; i--) {
        let e = enemies[i];
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        e.x += Math.cos(angle) * e.speed;
        e.y += Math.sin(angle) * e.speed;

        // Player collision
        if (Math.hypot(player.x - e.x, player.y - e.y) < player.radius + e.radius) {
            health -= 20;
            healthEl.innerText = Math.max(0, health);
            createExplosion(e.x, e.y, ['#ff7b00', '#111111'], 18);
            enemies.splice(i, 1);
            if (health <= 0) endGame();
            continue;
        }

        // Bullet hits alien ship -> orange and black explosion
        for (let j = bullets.length - 1; j >= 0; j--) {
            let b = bullets[j];
            if (Math.hypot(b.x - e.x, b.y - e.y) < e.radius + 4) {
                score += 100;
                scoreEl.innerText = score;
                checkLevelUp();
                createExplosion(e.x, e.y, ['#ff7b00', '#0b0b0d', '#ff5500'], 22);
                enemies.splice(i, 1);
                bullets.splice(j, 1);
                break;
            }
        }
    }

    // Update Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
        if (p.life <= 0) particles.splice(i, 1);
    }

    spawnEntities();
}

function draw() {
    // Trail effect background
    ctx.fillStyle = 'rgba(2, 8, 19, 0.35)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Bullets
    ctx.fillStyle = '#ffffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00f3ff';
    bullets.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    // Draw Green Health Bottles
    healthBottles.forEach(hb => {
        ctx.save();
        ctx.translate(hb.x, hb.y + Math.sin(hb.bob) * 3);
        ctx.strokeStyle = '#66ffaa';
        ctx.fillStyle = '#0b5d2b';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#00ff88';

        // Bottle neck
        ctx.fillRect(-4, -15, 8, 5);
        ctx.strokeRect(-4, -15, 8, 5);

        // Bottle body (compatible with all browsers)
        ctx.beginPath();
        ctx.rect(-9, -10, 18, 22);
        ctx.fill();
        ctx.stroke();

        // Plus sign on the bottle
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

    // Draw Player Spacecraft (Sleek Jet/Plane Silhouette)
    ctx.save();
    ctx.translate(player.x, player.y);
    ctx.rotate(player.angle);
    ctx.strokeStyle = '#00f3ff';
    ctx.fillStyle = '#041e3a';
    ctx.lineWidth = 2;
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#00f3ff';

    ctx.beginPath();
    ctx.moveTo(22, 0);          // Nose
    ctx.lineTo(-10, -16);       // Left Wingtip
    ctx.lineTo(-6, -4);         // Left Inner Wing
    ctx.lineTo(-18, -8);        // Left Tailfin
    ctx.lineTo(-14, 0);         // Exhaust Center
    ctx.lineTo(-18, 8);         // Right Tailfin
    ctx.lineTo(-6, 4);          // Right Inner Wing
    ctx.lineTo(-10, 16);        // Right Wingtip
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Draw Asteroids (Dark blue rock outlines)
    asteroids.forEach(a => {
        ctx.save();
        ctx.translate(a.x, a.y);
        ctx.rotate(a.rot);
        ctx.strokeStyle = '#0066cc';
        ctx.fillStyle = '#031226';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#0055ff';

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

    // Draw Alien Ships (Purple interceptors)
    enemies.forEach(e => {
        const angle = Math.atan2(player.y - e.y, player.x - e.x);
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(angle);
        ctx.strokeStyle = '#d580ff';
        ctx.fillStyle = '#5a189a';
        ctx.lineWidth = 2;
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#b5179e';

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

    // Draw Particles
    particles.forEach(p => {
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.color === '#0b0b0d' || p.color === '#111111' ? 0 : 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size || 2.5, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}

function endGame() {
    isGameOver
