// ============================================
// CONFIGURACIÓN Y VARIABLES GLOBALES
// ============================================
const CONFIG = {
    particleCount: 80,
    constellationStars: 50,
    heartbeatInterval: 80,
    sceneTransitionDuration: 1000,
    totalScenes: 6,
    fallingHeartsInterval: 3000
};

let currentScene = 1;
let particlesCanvas, particlesCtx;
let constellationCanvas, constellationCtx;
let particles = [];
let stars = [];
let animationFrameId = null;
let musicPlaying = false;
let discoveredLanguages = new Set();
let gameAttempts = 0;
let gamePairs = 0;
let flippedCards = [];
let matchedPairs = 0;
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;

// ============================================
// INICIALIZACIÓN
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initConstellation();
    initNavigation();
    initStartButton();
    initMusicToggle();
    createFloatingHearts();
    updateNavigationState();
    initFallingHearts();
    initSwipeNavigation();
    initInteractiveElements();
    initLanguageCards();
    initMemoryGame();
});

// ============================================
// CORAZONES CAYENDO CON "TE AMO"
// ============================================
function initFallingHearts() {
    const isMobile = window.innerWidth <= 768;
    const interval = isMobile ? 5000 : CONFIG.fallingHeartsInterval;
    setInterval(createFallingHeart, interval);
}

function createFallingHeart() {
    const container = document.getElementById('fallingHeartsContainer');
    if (!container) return;
    
    const heart = document.createElement('div');
    heart.className = 'falling-heart-with-text';
    heart.textContent = 'TE AMO';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 12000);
}

// ============================================
// NAVEGACIÓN CON SWIPE PARA MÓVIL
// ============================================
function initSwipeNavigation() {
    const container = document.querySelector('.container');
    let touchStartY = 0;
    let touchEndY = 0;
    
    container.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    container.addEventListener('touchmove', (e) => {
        // Prevenir scroll vertical durante swipe horizontal
        const touchMoveX = e.changedTouches[0].screenX;
        const diffX = Math.abs(touchStartX - touchMoveX);
        const diffY = Math.abs(touchStartY - e.changedTouches[0].screenY);
        
        if (diffX > diffY && diffX > 10) {
            e.preventDefault();
        }
    }, { passive: false });
    
    container.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    }, { passive: true });
}

function handleSwipe() {
    const swipeThreshold = 30;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && currentScene < CONFIG.totalScenes) {
            // Swipe left - siguiente escena
            goToScene(currentScene + 1);
        } else if (diff < 0 && currentScene > 1) {
            // Swipe right - escena anterior
            goToScene(currentScene - 1);
        }
    }
}

// ============================================
// ELEMENTOS INTERACTIVOS
// ============================================
function initInteractiveElements() {
    // Botón de mensaje oculto (Escena 1)
    const revealBtn = document.getElementById('revealMessageBtn');
    const hiddenMessage = document.getElementById('hiddenMessage');
    
    if (revealBtn) {
        revealBtn.addEventListener('click', () => {
            hiddenMessage.classList.toggle('revealed');
            if (hiddenMessage.classList.contains('revealed')) {
                revealBtn.textContent = '✨ ¡Gracias por tocar! ✨';
                createHeartBurst(revealBtn);
            } else {
                revealBtn.textContent = '✨ Toca aquí para un mensaje especial ✨';
            }
        });
    }
    
    // Botón de sellar carta (Escena 3)
    const sealBtn = document.getElementById('sealButton');
    const heartSeal = document.getElementById('heartSeal');
    
    if (sealBtn) {
        sealBtn.addEventListener('click', () => {
            heartSeal.style.animation = 'heartBeat 0.5s ease 5';
            sealBtn.textContent = '💕 ¡Carta sellada con amor!';
            createHeartBurst(sealBtn);
            setTimeout(() => {
                sealBtn.textContent = '💌 Sellar de nuevo';
            }, 3000);
        });
    }
    
    // Botón de crear estrella (Escena 4)
    const createStarBtn = document.getElementById('createStarBtn');
    const starCount = document.getElementById('starCount');
    let starsCreated = 0;
    
    if (createStarBtn) {
        createStarBtn.addEventListener('click', () => {
            starsCreated++;
            starCount.textContent = starsCreated;
            addCustomStar();
            createHeartBurst(createStarBtn);
        });
    }
    
    // Botón de mensaje especial (Escena 6)
    const specialBtn = document.getElementById('specialBtn');
    const specialMessage = document.getElementById('specialMessage');
    
    if (specialBtn) {
        specialBtn.addEventListener('click', () => {
            specialMessage.classList.toggle('revealed');
            if (specialMessage.classList.contains('revealed')) {
                specialBtn.textContent = '💖 ¡Mensaje revelado!';
                createHeartBurst(specialBtn);
            } else {
                specialBtn.textContent = '💝 Un mensaje especial solo para ti';
            }
        });
    }
    
    // Corazón principal interactivo (Escena 6)
    const mainHeart = document.getElementById('mainHeart');
    if (mainHeart) {
        mainHeart.addEventListener('click', () => {
            createHeartExplosion();
        });
    }
    
    // Título final interactivo (Escena 6)
    const finalTitle = document.getElementById('finalTitle');
    if (finalTitle) {
        const messages = ['Te amo', 'Te adoro', 'Eres mi todo', 'Mi amor eterno', 'Te amo, Alejandra'];
        let messageIndex = 0;
        
        finalTitle.addEventListener('click', () => {
            messageIndex = (messageIndex + 1) % messages.length;
            finalTitle.style.animation = 'none';
            setTimeout(() => {
                finalTitle.textContent = messages[messageIndex];
                finalTitle.style.animation = 'scaleIn 0.8s ease both';
            }, 10);
        });
    }
}

// ============================================
// TARJETAS DE IDIOMAS
// ============================================
function initLanguageCards() {
    const languageCards = document.querySelectorAll('.language-card');
    const langCount = document.getElementById('langCount');
    
    languageCards.forEach(card => {
        card.addEventListener('click', function() {
            const lang = this.dataset.lang;
            
            if (!discoveredLanguages.has(lang)) {
                discoveredLanguages.add(lang);
                this.classList.add('discovered');
                langCount.textContent = discoveredLanguages.size;
                createHeartBurst(this);
                
                // Sonido de celebración (visual)
                this.style.animation = 'celebrate 0.6s ease';
            }
        });
    });
}

// ============================================
// JUEGO DE MEMORIA
// ============================================
function initMemoryGame() {
    const cardsGrid = document.getElementById('cardsGrid');
    const resetBtn = document.getElementById('resetGameBtn');
    
    if (cardsGrid) {
        createMemoryCards();
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetMemoryGame);
    }
}

function createMemoryCards() {
    const cardsGrid = document.getElementById('cardsGrid');
    const emojis = ['💕', '💖', '💗', '💝', '💓', '💞'];
    const cards = [...emojis, ...emojis]; // Duplicar para pares
    
    // Mezclar cartas
    cards.sort(() => Math.random() - 0.5);
    
    cards.forEach((emoji, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.emoji = emoji;
        card.dataset.index = index;
        
        card.innerHTML = `
            <div class="card-front">${emoji}</div>
            <div class="card-back">❤️</div>
        `;
        
        card.addEventListener('click', handleCardClick);
        cardsGrid.appendChild(card);
    });
}

function handleCardClick(e) {
    const card = e.currentTarget;
    
    if (card.classList.contains('flipped') || 
        card.classList.contains('matched') || 
        flippedCards.length >= 2) {
        return;
    }
    
    card.classList.add('flipped');
    flippedCards.push(card);
    
    if (flippedCards.length === 2) {
        gameAttempts++;
        document.getElementById('attempts').textContent = gameAttempts;
        
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (card1.dataset.emoji === card2.dataset.emoji) {
        // ¡Coincidencia!
        setTimeout(() => {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            gamePairs = matchedPairs;
            document.getElementById('pairs').textContent = gamePairs;
            
            flippedCards = [];
            
            if (matchedPairs === 6) {
                setTimeout(() => {
                    alert('¡Felicidades Alejandra! Encontraste todos los corazones 💕');
                    createHeartExplosion();
                }, 500);
            }
        }, 600);
    } else {
        // No coinciden
        setTimeout(() => {
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function resetMemoryGame() {
    const cardsGrid = document.getElementById('cardsGrid');
    cardsGrid.innerHTML = '';
    flippedCards = [];
    matchedPairs = 0;
    gameAttempts = 0;
    gamePairs = 0;
    document.getElementById('attempts').textContent = 0;
    document.getElementById('pairs').textContent = 0;
    createMemoryCards();
}

// ============================================
// EFECTOS VISUALES
// ============================================
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = ['💕', '💖', '💗'][Math.floor(Math.random() * 3)];
            heart.style.position = 'fixed';
            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.fontSize = '1.5rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10000';
            
            const angle = (i / 10) * Math.PI * 2;
            const distance = 100;
            const targetX = centerX + Math.cos(angle) * distance;
            const targetY = centerY + Math.sin(angle) * distance;
            
            heart.style.transition = 'all 1s ease-out';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.style.left = targetX + 'px';
                heart.style.top = targetY + 'px';
                heart.style.opacity = '0';
                heart.style.transform = 'scale(0)';
            }, 10);
            
            setTimeout(() => heart.remove(), 1000);
        }, i * 50);
    }
}

function createHeartExplosion() {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = centerX + 'px';
            heart.style.top = centerY + 'px';
            heart.style.fontSize = '2rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10000';
            
            const angle = (i / 30) * Math.PI * 2;
            const distance = 200 + Math.random() * 100;
            const targetX = centerX + Math.cos(angle) * distance;
            const targetY = centerY + Math.sin(angle) * distance;
            
            heart.style.transition = 'all 1.5s ease-out';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.style.left = targetX + 'px';
                heart.style.top = targetY + 'px';
                heart.style.opacity = '0';
                heart.style.transform = `scale(0) rotate(${Math.random() * 720}deg)`;
            }, 10);
            
            setTimeout(() => heart.remove(), 1500);
        }, i * 30);
    }
}

function addCustomStar() {
    if (stars.length < 100) {
        stars.push({
            x: Math.random() * constellationCanvas.width,
            y: Math.random() * constellationCanvas.height,
            radius: Math.random() * 3 + 2,
            opacity: 1,
            twinkleSpeed: Math.random() * 0.02 + 0.01
        });
    }
}

// ============================================
// SISTEMA DE PARTÍCULAS DE FONDO
// ============================================
function initParticles() {
    particlesCanvas = document.getElementById('particlesCanvas');
    particlesCtx = particlesCanvas.getContext('2d');
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Reducir partículas en móvil para mejor rendimiento
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 40 : CONFIG.particleCount;
    
    // Crear partículas
    for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
    }
    
    animateParticles();
}

function resizeCanvas() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
    
    // Recrear partículas si cambia el tamaño
    if (particles.length === 0) {
        const isMobile = window.innerWidth <= 768;
        const particleCount = isMobile ? 40 : CONFIG.particleCount;
        for (let i = 0; i < particleCount; i++) {
            particles.push(createParticle());
        }
    }
}

function createParticle() {
    return {
        x: Math.random() * particlesCanvas.width,
        y: Math.random() * particlesCanvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 60 + 300}, 70%, 70%)`
    };
}

function animateParticles() {
    particlesCtx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    // Actualizar y dibujar partículas
    particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // Rebote en los bordes
        if (particle.x < 0 || particle.x > particlesCanvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > particlesCanvas.height) particle.vy *= -1;
        
        // Dibujar partícula
        particlesCtx.beginPath();
        particlesCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        particlesCtx.fillStyle = particle.color;
        particlesCtx.globalAlpha = particle.opacity;
        particlesCtx.fill();
    });
    
    // Conectar partículas cercanas
    connectParticles();
    
    particlesCtx.globalAlpha = 1;
    animationFrameId = requestAnimationFrame(animateParticles);
}

function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 120) {
                particlesCtx.beginPath();
                particlesCtx.strokeStyle = `rgba(255, 107, 157, ${0.2 * (1 - distance / 120)})`;
                particlesCtx.lineWidth = 1;
                particlesCtx.moveTo(particles[i].x, particles[i].y);
                particlesCtx.lineTo(particles[j].x, particles[j].y);
                particlesCtx.stroke();
            }
        }
    }
}

// ============================================
// CORAZONES FLOTANTES DINÁMICOS
// ============================================
function createFloatingHearts() {
    const container = document.querySelector('.floating-hearts');
    if (!container) return;
    
    setInterval(() => {
        if (currentScene === 1) {
            const heart = document.createElement('div');
            heart.className = 'dynamic-heart';
            heart.textContent = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
            heart.style.position = 'absolute';
            heart.style.animation = `floatUp ${Math.random() * 4 + 6}s ease-in forwards`;
            heart.style.opacity = '0';
            
            container.appendChild(heart);
            
            setTimeout(() => heart.remove(), 10000);
        }
    }, 2000);
}

// ============================================
// CONSTELACIÓN DEL AMOR
// ============================================
function initConstellation() {
    constellationCanvas = document.getElementById('constellationCanvas');
    if (!constellationCanvas) return;
    
    constellationCtx = constellationCanvas.getContext('2d');
    constellationCanvas.width = constellationCanvas.offsetWidth;
    constellationCanvas.height = constellationCanvas.offsetHeight;
    
    // Crear estrellas
    for (let i = 0; i < CONFIG.constellationStars; i++) {
        stars.push({
            x: Math.random() * constellationCanvas.width,
            y: Math.random() * constellationCanvas.height,
            radius: Math.random() * 2 + 1,
            opacity: Math.random(),
            twinkleSpeed: Math.random() * 0.02 + 0.01
        });
    }
    
    animateConstellation();
}

function animateConstellation() {
    if (!constellationCanvas || currentScene !== 4) return;
    
    constellationCtx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);
    
    // Dibujar estrellas
    stars.forEach(star => {
        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0) {
            star.twinkleSpeed *= -1;
        }
        
        constellationCtx.beginPath();
        constellationCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        constellationCtx.fillStyle = `rgba(255, 215, 0, ${star.opacity})`;
        constellationCtx.shadowBlur = 10;
        constellationCtx.shadowColor = 'rgba(255, 215, 0, 0.8)';
        constellationCtx.fill();
    });
    
    // Conectar algunas estrellas para formar constelaciones
    constellationCtx.shadowBlur = 0;
    for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
            const dx = stars[i].x - stars[j].x;
            const dy = stars[i].y - stars[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                constellationCtx.beginPath();
                constellationCtx.strokeStyle = `rgba(255, 215, 0, ${0.3 * (1 - distance / 100)})`;
                constellationCtx.lineWidth = 1;
                constellationCtx.moveTo(stars[i].x, stars[i].y);
                constellationCtx.lineTo(stars[j].x, stars[j].y);
                constellationCtx.stroke();
            }
        }
    }
    
    requestAnimationFrame(animateConstellation);
}

// ============================================
// NAVEGACIÓN ENTRE ESCENAS
// ============================================
function initNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const sceneNum = parseInt(btn.dataset.scene);
            goToScene(sceneNum);
        });
    });
    
    // Navegación con teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && currentScene < CONFIG.totalScenes) {
            goToScene(currentScene + 1);
        } else if (e.key === 'ArrowLeft' && currentScene > 1) {
            goToScene(currentScene - 1);
        }
    });
}

function goToScene(sceneNum) {
    if (sceneNum === currentScene || sceneNum < 1 || sceneNum > CONFIG.totalScenes) return;
    
    const scenes = document.querySelectorAll('.scene');
    
    // Remover clase active de la escena actual
    scenes[currentScene - 1].classList.remove('active');
    
    // Agregar clase active a la nueva escena
    setTimeout(() => {
        scenes[sceneNum - 1].classList.add('active');
        currentScene = sceneNum;
        updateNavigationState();
        
        // Iniciar animación de constelación si es la escena 4
        if (sceneNum === 4) {
            setTimeout(animateConstellation, 500);
        }
        
        // Actualizar botón de inicio
        updateStartButton();
    }, CONFIG.sceneTransitionDuration);
}

function updateNavigationState() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach((btn, index) => {
        btn.classList.toggle('active', index + 1 === currentScene);
    });
}

// ============================================
// BOTÓN DE INICIO/CONTINUAR
// ============================================
function initStartButton() {
    const startBtn = document.getElementById('startBtn');
    
    startBtn.addEventListener('click', () => {
        if (currentScene < CONFIG.totalScenes) {
            goToScene(currentScene + 1);
        } else {
            // Reiniciar desde el principio
            goToScene(1);
        }
    });
}

function updateStartButton() {
    const startBtn = document.getElementById('startBtn');
    const btnText = startBtn.querySelector('.btn-text');
    
    if (currentScene < CONFIG.totalScenes) {
        btnText.textContent = 'Continuar';
    } else {
        btnText.textContent = 'Reiniciar';
    }
}

// ============================================
// CONTROL DE MÚSICA
// ============================================
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const backgroundMusic = document.getElementById('backgroundMusic');
    const musicIcon = musicToggle.querySelector('.music-icon');
    const musicStatus = musicToggle.querySelector('.music-status');
    
    // Configurar volumen inicial
    backgroundMusic.volume = 0.5;
    
    musicToggle.addEventListener('click', () => {
        if (musicPlaying) {
            // Pausar música
            backgroundMusic.pause();
            musicPlaying = false;
            musicToggle.classList.remove('playing');
            musicIcon.textContent = '🎵';
            musicStatus.textContent = 'Play';
            musicToggle.style.animation = '';
        } else {
            // Reproducir música
            backgroundMusic.play().then(() => {
                musicPlaying = true;
                musicToggle.classList.add('playing');
                musicIcon.textContent = '🎶';
                musicStatus.textContent = 'Pause';
                createMusicVisualizer();
            }).catch(error => {
                console.log('La música se reproducirá después de la primera interacción');
            });
        }
    });
    
    // Mostrar indicador de que hay música disponible
    backgroundMusic.addEventListener('loadeddata', () => {
        musicToggle.style.boxShadow = '0 0 20px rgba(255, 107, 157, 0.5)';
    });
}

function createMusicVisualizer() {
    const musicToggle = document.getElementById('musicToggle');
    
    if (musicPlaying) {
        musicToggle.style.animation = 'musicPulse 1s ease infinite';
    } else {
        musicToggle.style.animation = '';
    }
}

// ============================================
// EFECTOS INTERACTIVOS ADICIONALES
// ============================================

// Crear efecto de estela del cursor
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.borderRadius = '50%';
    sparkle.style.background = 'linear-gradient(135deg, #ff6b9d, #ffa36c)';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '9999';
    sparkle.style.animation = 'sparkle 1s ease-out forwards';
    sparkle.style.boxShadow = '0 0 10px rgba(255, 107, 157, 0.8)';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 1000);
}

// ============================================
// ANIMACIONES DE ENTRADA SECUENCIALES
// ============================================
function animateElements(selector, delay = 100) {
    const elements = document.querySelectorAll(selector);
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * delay);
    });
}

// ============================================
// EFECTOS DE PERFORMANCE
// ============================================

// Pausar animaciones cuando la página no está visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    } else {
        animateParticles();
        if (currentScene === 4) {
            animateConstellation();
        }
    }
});

// ============================================
// EFECTOS ESPECIALES PARA CADA ESCENA
// ============================================

// Escena 1: Efecto de latido en los puntos de ubicación
function animateLocationDots() {
    const dots = document.querySelectorAll('.dot');
    let scale = 1;
    let growing = true;
    
    setInterval(() => {
        if (growing) {
            scale += 0.02;
            if (scale >= 1.2) growing = false;
        } else {
            scale -= 0.02;
            if (scale <= 1) growing = true;
        }
        
        dots.forEach(dot => {
            dot.style.transform = `scale(${scale})`;
        });
    }, CONFIG.heartbeatInterval);
}

// Iniciar animación de puntos de ubicación
setTimeout(animateLocationDots, 2000);

// Escena 6: Crear corazones que caen alrededor del corazón pulsante
function createFallingHearts() {
    if (currentScene !== 6) return;
    
    const container = document.querySelector('#scene6');
    if (!container) return;
    
    const heart = document.createElement('div');
    heart.textContent = '💕';
    heart.style.position = 'absolute';
    heart.style.fontSize = Math.random() * 1 + 0.5 + 'rem';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '-50px';
    heart.style.opacity = '0.6';
    heart.style.animation = 'fall 4s linear forwards';
    
    container.appendChild(heart);
    
    setTimeout(() => heart.remove(), 4000);
}

// CSS para la animación de caída (agregado dinámicamente)
const fallAnimation = document.createElement('style');
fallAnimation.textContent = `
    @keyframes fall {
        to {
            top: 100%;
            transform: translateY(100px) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(fallAnimation);

// Generar corazones cayendo periódicamente en la escena 6
setInterval(() => {
    if (currentScene === 6) {
        createFallingHearts();
    }
}, 800);

// ============================================
// EASTER EGGS Y DETALLES ESPECIALES
// ============================================

// Doble clic en el título para crear explosión de corazones
document.querySelector('.main-title')?.addEventListener('dblclick', () => {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = '2rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10000';
            heart.style.animation = `explode${i} 2s ease-out forwards`;
            
            const angle = (i / 20) * Math.PI * 2;
            const distance = 200;
            
            const keyframes = `
                @keyframes explode${i} {
                    to {
                        transform: translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(720deg) scale(0);
                        opacity: 0;
                    }
                }
            `;
            
            const style = document.createElement('style');
            style.textContent = keyframes;
            document.head.appendChild(style);
            
            document.body.appendChild(heart);
            setTimeout(() => {
                heart.remove();
                style.remove();
            }, 2000);
        }, i * 50);
    }
});

// Click en el sello de corazón de la carta
document.querySelector('.heart-seal')?.addEventListener('click', function() {
    this.style.animation = 'heartBeat 0.5s ease 3';
});

// Hover en el símbolo de infinito
document.querySelector('.infinity-symbol')?.addEventListener('mouseenter', function() {
    this.style.animation = 'rotate3D 1s ease-in-out';
});

// ============================================
// MENSAJES DE CONSOLA ROMÁNTICOS
// ============================================
console.log('%c💕 Para Alejandra, con todo mi amor 💕', 'color: #ff6b9d; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%c✨ La distancia no es nada cuando alguien lo significa todo ✨', 'color: #ffa36c; font-size: 16px; font-style: italic;');
console.log('%c🌟 Cada línea de código aquí fue escrita pensando en ti 🌟', 'color: #c44569; font-size: 14px;');
console.log('%c❤️ TE AMO INFINITAMENTE ❤️', 'color: #ff6b9d; font-size: 18px; font-weight: bold;');

// ============================================
// FUNCIÓN DE EXPORTACIÓN (OPCIONAL)
// ============================================
window.romanticApp = {
    goToScene,
    currentScene: () => currentScene,
    toggleMusic: () => document.getElementById('musicToggle').click(),
    createHeartExplosion: () => createHeartExplosion(),
    createHeartBurst: (element) => createHeartBurst(element || document.body),
    discoveredLanguages: () => discoveredLanguages.size,
    gameScore: () => ({ attempts: gameAttempts, pairs: gamePairs })
};

console.log('%cUsa romanticApp en la consola para controlar la experiencia:', 'color: #667eea; font-size: 14px; font-weight: bold;');
console.log('%cromanticApp.goToScene(n) - Ir a escena n (1-6)', 'color: #888; font-size: 12px;');
console.log('%cromanticApp.toggleMusic() - Toggle música', 'color: #888; font-size: 12px;');
console.log('%cromanticApp.createHeartExplosion() - Explosión de corazones ❤️', 'color: #888; font-size: 12px;');
console.log('%cromanticApp.discoveredLanguages() - Idiomas descubiertos', 'color: #888; font-size: 12px;');
console.log('%cromanticApp.gameScore() - Puntuación del juego', 'color: #888; font-size: 12px;');
