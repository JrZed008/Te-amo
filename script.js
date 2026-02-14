/* ============================================
   CORAZONES CAYENDO CON "TE AMO"
   ============================================ */
#fallingHeartsContainer {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: -1;
    overflow: hidden;
}

.falling-heart-with-text {
    position: absolute;
    font-size: 2.5rem;
    color: var(--color-primary);
    opacity: 0.8;
    animation: fallDown 8s linear forwards;
    filter: drop-shadow(0 0 10px rgba(255, 107, 157, 0.6));
    font-family: var(--font-script);
    font-weight: bold;
    text-align: center;
    line-height: 1;
}

.falling-heart-with-text::before {
    content: '💕';
    display: block;
    font-size: 3rem;
    margin-bottom: 0.2rem;
}

@keyframes fallDown {
    0% {
        top: -100px;
        transform: translateX(0) rotate(0deg);
        opacity: 0;
    }
    10% {
        opacity: 0.8;
    }
    90% {
        opacity: 0.8;
    }
    100% {
        top: 110%;
        transform: translateX(100px) rotate(360deg);
        opacity: 0;
    }
}

/* ============================================
   VARIABLES Y CONFIGURACIÓN GLOBAL
   ============================================ */
:root {
    /* Colores románticos sofisticados */
    --color-primary: #ff6b9d;
    --color-secondary: #c44569;
    --color-accent: #ffa36c;
    --color-dark: #2d1b3d;
    --color-darker: #1a0f28;
    --color-light: #fff5f7;
    --color-gold: #ffd700;
    
    /* Gradientes */
    --gradient-romantic: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    --gradient-sunset: linear-gradient(to bottom, #ff9a56, #ff6b9d, #c44569);
    --gradient-night: linear-gradient(to bottom, #0f0c29, #302b63, #24243e);
    
    /* Tipografía */
    --font-display: 'Playfair Display', serif;
    --font-body: 'Cormorant Garamond', serif;
    --font-script: 'Dancing Script', cursive;
    
    /* Espaciado */
    --spacing-unit: 1rem;
    
    /* Transiciones */
    --transition-smooth: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-bounce: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* ============================================
   RESET Y BASE
   ============================================ */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    overflow-x: hidden;
    width: 100%;
}

body {
    font-family: var(--font-body);
    background: var(--gradient-night);
    color: var(--color-light);
    overflow-x: hidden;
    min-height: 100vh;
    position: relative;
    width: 100%;
    max-width: 100vw;
}

/* Prevenir scroll horizontal en móvil */
body, html {
    overscroll-behavior-x: none;
}

/* Mejorar el scroll en iOS */
* {
    -webkit-overflow-scrolling: touch;
}

/* ============================================
   CANVAS DE PARTÍCULAS
   ============================================ */
#particlesCanvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
}

/* ============================================
   CONTENEDOR PRINCIPAL
   ============================================ */
.container {
    position: relative;
    z-index: 1;
    width: 100%;
    min-height: 100vh;
}

/* ============================================
   ESCENAS
   ============================================ */
.scene {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    opacity: 0;
    visibility: hidden;
    transition: opacity 1s ease, visibility 1s ease;
}

.scene.active {
    opacity: 1;
    visibility: visible;
    position: relative;
}

/* ============================================
   ESCENA 1: INTRO
   ============================================ */
.intro-content {
    text-align: center;
    max-width: 900px;
}

.main-title {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 8vw, 6rem);
    font-weight: 700;
    margin-bottom: 3rem;
    line-height: 1.2;
}

.main-title .word {
    display: inline-block;
    opacity: 0;
    transform: translateY(50px) rotateX(-90deg);
    animation: wordReveal 1s ease forwards;
}

.main-title .word:nth-child(1) { animation-delay: 0.2s; }
.main-title .word:nth-child(2) { animation-delay: 0.4s; }
.main-title .word:nth-child(3) { animation-delay: 0.6s; }
.main-title .word:nth-child(4) { animation-delay: 0.8s; }
.main-title .word:nth-child(5) { animation-delay: 1s; }

@keyframes wordReveal {
    to {
        opacity: 1;
        transform: translateY(0) rotateX(0);
    }
}

/* Corazones flotantes */
.floating-hearts {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: hidden;
}

.floating-hearts::before,
.floating-hearts::after {
    content: '❤️';
    position: absolute;
    font-size: 2rem;
    animation: floatUp 8s infinite ease-in;
    opacity: 0;
}

.floating-hearts::before {
    left: 20%;
    animation-delay: 1s;
}

.floating-hearts::after {
    left: 80%;
    animation-delay: 3s;
}

@keyframes floatUp {
    0% {
        bottom: -10%;
        opacity: 0;
        transform: translateX(0) rotate(0deg) scale(0.5);
    }
    50% {
        opacity: 0.8;
    }
    100% {
        bottom: 110%;
        opacity: 0;
        transform: translateX(50px) rotate(360deg) scale(1.2);
    }
}

/* Indicador de distancia */
.distance-indicator {
    margin-top: 4rem;
    animation: fadeInUp 1s ease 1.5s both;
}

.location-dots {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 3rem;
    margin-bottom: 2rem;
    position: relative;
}

.dot {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--gradient-romantic);
    box-shadow: 0 0 20px var(--color-primary);
    position: relative;
    animation: pulse 2s infinite;
}

.dot::after {
    content: attr(data-label);
    position: absolute;
    top: -30px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 0.9rem;
    white-space: nowrap;
    color: var(--color-light);
    font-family: var(--font-script);
}

.connection-line {
    flex: 1;
    height: 2px;
    background: linear-gradient(to right, var(--color-primary), var(--color-accent));
    position: relative;
    overflow: hidden;
}

.connection-line::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, transparent, white, transparent);
    animation: shine 3s infinite;
}

@keyframes shine {
    to {
        left: 100%;
    }
}

.distance-text {
    font-size: 1.5rem;
    font-family: var(--font-script);
    color: var(--color-accent);
}

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
        box-shadow: 0 0 20px var(--color-primary);
    }
    50% {
        transform: scale(1.2);
        box-shadow: 0 0 40px var(--color-primary);
    }
}

/* ============================================
   ESCENA 2: CARTA
   ============================================ */
.letter-container {
    position: relative;
    perspective: 1000px;
}

.envelope {
    width: 400px;
    height: 250px;
    background: linear-gradient(135deg, #8e44ad, #c44569);
    border-radius: 10px;
    position: relative;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    animation: envelopeFloat 3s ease-in-out infinite;
}

@keyframes envelopeFloat {
    0%, 100% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-20px);
    }
}

.envelope-flap {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 50%;
    background: linear-gradient(135deg, #9b59b6, #d45a7f);
    border-radius: 10px 10px 0 0;
    transform-origin: top center;
    animation: flapOpen 2s ease 1s forwards;
    clip-path: polygon(0 0, 100% 0, 50% 100%);
}

@keyframes flapOpen {
    to {
        transform: rotateX(-180deg);
    }
}

.letter {
    width: 380px;
    background: #fff9f0;
    border-radius: 8px;
    padding: 3rem;
    box-shadow: 0 30px 80px rgba(0, 0, 0, 0.4);
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, 50%) translateY(0);
    color: var(--color-dark);
    animation: letterSlideOut 2s ease 1.5s forwards;
}

@keyframes letterSlideOut {
    to {
        transform: translate(-50%, -50%) translateY(-50px);
    }
}

.letter-header {
    text-align: center;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-accent);
}

.letter-header h2 {
    font-family: var(--font-display);
    font-size: 2rem;
    color: var(--color-secondary);
    margin-bottom: 0.5rem;
}

.date {
    font-family: var(--font-script);
    color: var(--color-primary);
    font-size: 1.1rem;
}

.letter-content {
    line-height: 1.8;
    font-size: 1.1rem;
}

.letter-line {
    opacity: 0;
    transform: translateX(-20px);
    animation: lineReveal 0.8s ease forwards;
    margin-bottom: 0.8rem;
}

.letter-line:nth-child(1) { animation-delay: 2.5s; }
.letter-line:nth-child(2) { animation-delay: 2.8s; }
.letter-line:nth-child(3) { animation-delay: 3.1s; }
.letter-line:nth-child(4) { animation-delay: 3.4s; }
.letter-line:nth-child(5) { animation-delay: 3.7s; }
.letter-line:nth-child(6) { animation-delay: 4s; }
.letter-line.signature { 
    animation-delay: 4.5s;
    font-family: var(--font-script);
    font-size: 1.3rem;
    text-align: right;
    color: var(--color-secondary);
    margin-top: 2rem;
}

@keyframes lineReveal {
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.heart-seal {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    font-size: 2rem;
    animation: heartBeat 1.5s ease infinite 5s;
}

@keyframes heartBeat {
    0%, 100% {
        transform: scale(1);
    }
    25% {
        transform: scale(1.2);
    }
    50% {
        transform: scale(1);
    }
}

/* ============================================
   ESCENA 3: CONSTELACIÓN
   ============================================ */
.constellation-container {
    width: 100%;
    max-width: 1000px;
    text-align: center;
}

.constellation-title {
    font-family: var(--font-display);
    font-size: 3rem;
    margin-bottom: 2rem;
    background: var(--gradient-romantic);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeInUp 1s ease both;
}

#constellationCanvas {
    width: 100%;
    height: 500px;
    border-radius: 20px;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(10px);
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.constellation-text {
    margin-top: 2rem;
    font-size: 1.3rem;
    font-family: var(--font-script);
    animation: fadeInUp 1s ease 0.5s both;
}

.constellation-text p {
    margin-bottom: 0.5rem;
    opacity: 0;
    animation: fadeIn 1s ease forwards;
}

.constellation-text p:nth-child(1) { animation-delay: 1s; }
.constellation-text p:nth-child(2) { animation-delay: 1.5s; }
.constellation-text p:nth-child(3) { animation-delay: 2s; }

@keyframes fadeIn {
    to {
        opacity: 1;
    }
}

/* ============================================
   ESCENA 4: MENSAJE FINAL
   ============================================ */
.final-message {
    text-align: center;
    max-width: 700px;
}

.infinity-symbol {
    font-size: 8rem;
    background: var(--gradient-romantic);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: rotate3D 4s ease-in-out infinite;
    margin-bottom: 2rem;
}

@keyframes rotate3D {
    0%, 100% {
        transform: rotateY(0deg);
    }
    50% {
        transform: rotateY(180deg);
    }
}

.final-title {
    font-family: var(--font-display);
    font-size: clamp(3rem, 10vw, 7rem);
    margin-bottom: 1rem;
    animation: scaleIn 1.5s ease both;
    text-shadow: 0 0 40px rgba(255, 107, 157, 0.5);
}

@keyframes scaleIn {
    0% {
        opacity: 0;
        transform: scale(0.5);
    }
    100% {
        opacity: 1;
        transform: scale(1);
    }
}

.final-text {
    font-size: 1.8rem;
    font-family: var(--font-script);
    margin-bottom: 3rem;
    animation: fadeInUp 1s ease 0.5s both;
}

.pulse-heart {
    width: 150px;
    height: 150px;
    margin: 0 auto 2rem;
    color: var(--color-primary);
    animation: heartPulse 1.5s ease infinite;
    filter: drop-shadow(0 0 30px var(--color-primary));
}

@keyframes heartPulse {
    0%, 100% {
        transform: scale(1);
    }
    25%, 75% {
        transform: scale(1.1);
    }
    50% {
        transform: scale(0.95);
    }
}

.final-subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
    animation: fadeInUp 1s ease 1s both;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* ============================================
   BOTONES INTERACTIVOS
   ============================================ */
.interactive-btn {
    background: var(--gradient-romantic);
    color: white;
    border: none;
    padding: 1rem 2.5rem;
    font-size: 1.1rem;
    font-family: var(--font-body);
    font-weight: 600;
    border-radius: 50px;
    cursor: pointer;
    transition: var(--transition-bounce);
    box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
    margin: 2rem auto;
    display: block;
    animation: fadeInUp 1s ease 2s both;
}

.interactive-btn:hover,
.interactive-btn:active {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(255, 107, 157, 0.6);
}

.pulse-btn {
    animation: fadeInUp 1s ease 2s both, pulsate 2s ease infinite 3s;
}

@keyframes pulsate {
    0%, 100% {
        box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
    }
    50% {
        box-shadow: 0 10px 30px rgba(255, 107, 157, 0.8), 0 0 0 10px rgba(255, 107, 157, 0.3);
    }
}

.hidden-message {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.8s ease, opacity 0.8s ease, margin 0.8s ease;
    opacity: 0;
    margin-top: 0;
}

.hidden-message.revealed {
    max-height: 200px;
    opacity: 1;
    margin-top: 2rem;
}

.hidden-message p {
    font-family: var(--font-script);
    font-size: 1.8rem;
    color: var(--color-accent);
    text-align: center;
    text-shadow: 0 0 20px rgba(255, 163, 108, 0.5);
}

/* ============================================
   ESCENA 2: TE AMO EN IDIOMAS
   ============================================ */
.languages-container {
    text-align: center;
    max-width: 1000px;
    padding: 2rem;
}

.languages-title {
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3rem);
    margin-bottom: 0.5rem;
    background: var(--gradient-romantic);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeInUp 1s ease both;
}

.languages-subtitle {
    font-family: var(--font-script);
    font-size: 1.3rem;
    color: var(--color-accent);
    margin-bottom: 2rem;
    animation: fadeInUp 1s ease 0.3s both;
}

.languages-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
    margin-bottom: 2rem;
}

.language-card {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    padding: 1.5rem;
    cursor: pointer;
    transition: var(--transition-smooth);
    opacity: 0;
    transform: scale(0.8);
    animation: cardAppear 0.6s ease forwards;
}

.language-card:nth-child(1) { animation-delay: 0.1s; }
.language-card:nth-child(2) { animation-delay: 0.2s; }
.language-card:nth-child(3) { animation-delay: 0.3s; }
.language-card:nth-child(4) { animation-delay: 0.4s; }
.language-card:nth-child(5) { animation-delay: 0.5s; }
.language-card:nth-child(6) { animation-delay: 0.6s; }
.language-card:nth-child(7) { animation-delay: 0.7s; }
.language-card:nth-child(8) { animation-delay: 0.8s; }
.language-card:nth-child(9) { animation-delay: 0.9s; }
.language-card:nth-child(10) { animation-delay: 1s; }
.language-card:nth-child(11) { animation-delay: 1.1s; }
.language-card:nth-child(12) { animation-delay: 1.2s; }

@keyframes cardAppear {
    to {
        opacity: 1;
        transform: scale(1);
    }
}

.language-card:hover,
.language-card:active {
    background: rgba(255, 107, 157, 0.2);
    border-color: var(--color-primary);
    transform: translateY(-10px) scale(1.05);
    box-shadow: 0 20px 40px rgba(255, 107, 157, 0.4);
}

.language-card.discovered {
    background: var(--gradient-romantic);
    border-color: var(--color-gold);
    animation: celebrate 0.6s ease;
}

@keyframes celebrate {
    0%, 100% {
        transform: scale(1);
    }
    25% {
        transform: scale(1.2) rotate(5deg);
    }
    75% {
        transform: scale(1.2) rotate(-5deg);
    }
}

.lang-heart {
    font-size: 3rem;
    margin-bottom: 0.5rem;
    animation: heartBounce 2s ease infinite;
}

@keyframes heartBounce {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.1);
    }
}

.lang-text {
    font-family: var(--font-script);
    font-size: 1.5rem;
    color: white;
    margin-bottom: 0.5rem;
    font-weight: 600;
}

.lang-name {
    font-size: 0.9rem;
    color: var(--color-accent);
    opacity: 0.8;
}

.language-counter {
    font-family: var(--font-display);
    font-size: 1.5rem;
    color: var(--color-gold);
    padding: 1rem 2rem;
    background: rgba(255, 215, 0, 0.1);
    border-radius: 50px;
    display: inline-block;
    animation: fadeInUp 1s ease 1.5s both;
}

#langCount {
    font-size: 2rem;
    font-weight: bold;
    color: var(--color-primary);
}

/* ============================================
   ESCENA 3: CARTA (actualizada)
   ============================================ */
.seal-btn {
    animation: fadeInUp 1s ease 5s both;
}

/* ============================================
   ESCENA 4: CONSTELACIÓN (actualizada)
   ============================================ */
.star-counter {
    margin-top: 1.5rem;
    font-family: var(--font-display);
    font-size: 1.3rem;
    color: var(--color-gold);
    animation: fadeInUp 1s ease 2s both;
}

#starCount {
    font-size: 1.8rem;
    font-weight: bold;
}

/* ============================================
   ESCENA 5: JUEGO DE CARTAS
   ============================================ */
.game-container {
    max-width: 600px;
    text-align: center;
    padding: 2rem;
}

.game-title {
    font-family: var(--font-display);
    font-size: clamp(1.8rem, 5vw, 2.5rem);
    margin-bottom: 0.5rem;
    background: var(--gradient-romantic);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeInUp 1s ease both;
}

.game-instructions {
    font-family: var(--font-script);
    font-size: 1.2rem;
    color: var(--color-accent);
    margin-bottom: 2rem;
    animation: fadeInUp 1s ease 0.3s both;
}

.cards-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
    animation: fadeInUp 1s ease 0.6s both;
}

.memory-card {
    aspect-ratio: 1;
    background: var(--gradient-romantic);
    border-radius: 15px;
    cursor: pointer;
    transition: var(--transition-smooth);
    position: relative;
    transform-style: preserve-3d;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.memory-card:hover {
    transform: scale(1.05);
}

.memory-card.flipped {
    transform: rotateY(180deg);
}

.memory-card.matched {
    opacity: 0.6;
    cursor: default;
    animation: matchPulse 0.6s ease;
}

@keyframes matchPulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.2);
    }
}

.card-front,
.card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 3rem;
    border-radius: 15px;
}

.card-front {
    background: var(--gradient-romantic);
    transform: rotateY(180deg);
}

.card-back {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(255, 255, 255, 0.2);
}

.game-score {
    display: flex;
    justify-content: space-around;
    margin-bottom: 2rem;
    animation: fadeInUp 1s ease 0.9s both;
}

.score-item {
    font-family: var(--font-body);
    font-size: 1.2rem;
    color: var(--color-light);
}

.score-item span {
    font-weight: bold;
    color: var(--color-accent);
    font-size: 1.5rem;
}

/* ============================================
   ESCENA 6: MENSAJE FINAL (actualizada)
   ============================================ */
.love-intensity {
    margin: 3rem 0;
    animation: fadeInUp 1s ease 1.5s both;
}

.love-intensity label {
    display: block;
    font-family: var(--font-body);
    font-size: 1.2rem;
    margin-bottom: 1rem;
}

#loveSlider {
    width: 80%;
    max-width: 400px;
    height: 10px;
    background: var(--gradient-romantic);
    border-radius: 10px;
    outline: none;
    -webkit-appearance: none;
    appearance: none;
    cursor: not-allowed;
}

#loveSlider::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: white;
    cursor: not-allowed;
    box-shadow: 0 0 20px rgba(255, 107, 157, 0.8);
}

#loveSlider::-moz-range-thumb {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: white;
    cursor: not-allowed;
    box-shadow: 0 0 20px rgba(255, 107, 157, 0.8);
}

.love-level {
    margin-top: 1rem;
    font-family: var(--font-display);
    font-size: 2rem;
    font-weight: bold;
    color: var(--color-gold);
    text-shadow: 0 0 30px rgba(255, 215, 0, 0.8);
    animation: glow 2s ease infinite;
}

@keyframes glow {
    0%, 100% {
        text-shadow: 0 0 30px rgba(255, 215, 0, 0.8);
    }
    50% {
        text-shadow: 0 0 50px rgba(255, 215, 0, 1), 0 0 70px rgba(255, 215, 0, 0.5);
    }
}

.special-btn {
    animation: fadeInUp 1s ease 2s both, pulsate 2s ease infinite 3s;
}

.special-message {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.8s ease, opacity 0.8s ease, margin 0.8s ease;
    opacity: 0;
    margin-top: 0;
    background: rgba(255, 107, 157, 0.1);
    backdrop-filter: blur(10px);
    border: 2px solid var(--color-primary);
    border-radius: 20px;
    padding: 0 2rem;
}

.special-message.revealed {
    max-height: 300px;
    opacity: 1;
    margin-top: 2rem;
    padding: 2rem;
}

.special-message p {
    font-family: var(--font-body);
    font-size: 1.3rem;
    line-height: 1.8;
    color: var(--color-light);
}

/* ============================================
   INDICADOR DE DESLIZAR
   ============================================ */
.swipe-indicator {
    position: fixed;
    bottom: 10rem;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--font-script);
    font-size: 1.2rem;
    color: var(--color-accent);
    opacity: 0.7;
    animation: fadeInOut 3s ease infinite;
    z-index: 999;
}

@keyframes fadeInOut {
    0%, 100% {
        opacity: 0.3;
    }
    50% {
        opacity: 0.8;
    }
}

/* ============================================
   NAVEGACIÓN
   ============================================ */
.navigation {
    position: fixed;
    bottom: 3rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 1rem;
    z-index: 1000;
    background: rgba(0, 0, 0, 0.3);
    padding: 1rem 2rem;
    border-radius: 50px;
    backdrop-filter: blur(10px);
}

.nav-btn {
    width: 12px;
    height: 12px;
    border: 2px solid var(--color-light);
    background: transparent;
    border-radius: 50%;
    cursor: pointer;
    transition: var(--transition-smooth);
    padding: 0;
    font-size: 0;
}

.nav-btn:hover {
    background: var(--color-accent);
    transform: scale(1.3);
    box-shadow: 0 0 15px var(--color-accent);
}

.nav-btn.active {
    background: var(--gradient-romantic);
    transform: scale(1.2);
    box-shadow: 0 0 20px var(--color-primary);
}

/* ============================================
   BOTÓN DE INICIO
   ============================================ */
.start-btn {
    position: fixed;
    bottom: 3rem;
    right: 3rem;
    background: var(--gradient-romantic);
    color: white;
    border: none;
    padding: 1.2rem 2.5rem;
    font-size: 1.2rem;
    font-family: var(--font-body);
    font-weight: 600;
    border-radius: 50px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: var(--transition-bounce);
    box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
    z-index: 1000;
}

.start-btn:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 15px 40px rgba(255, 107, 157, 0.6);
}

.start-btn:active {
    transform: translateY(-2px) scale(1.02);
}

.btn-icon {
    font-size: 1.5rem;
    transition: transform 0.3s ease;
}

.start-btn:hover .btn-icon {
    transform: translateX(5px);
}

/* ============================================
   BOTÓN DE MÚSICA
   ============================================ */
.music-toggle {
    position: fixed;
    top: 2rem;
    right: 2rem;
    min-width: 70px;
    height: 60px;
    padding: 0.5rem 1rem;
    border-radius: 30px;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 2px solid rgba(255, 255, 255, 0.2);
    cursor: pointer;
    transition: var(--transition-smooth);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.2rem;
}

.music-icon {
    font-size: 1.5rem;
    display: block;
}

.music-status {
    font-size: 0.7rem;
    color: white;
    font-family: var(--font-body);
    font-weight: 600;
}

.music-toggle:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
}

.music-toggle.playing {
    animation: musicPulse 1s ease infinite;
    background: rgba(255, 107, 157, 0.3);
    border-color: var(--color-primary);
}

@keyframes musicPulse {
    0%, 100% {
        box-shadow: 0 0 0 0 rgba(255, 107, 157, 0.7);
    }
    50% {
        box-shadow: 0 0 0 20px rgba(255, 107, 157, 0);
    }
}

/* ============================================
   RESPONSIVE - OPTIMIZADO PARA MÓVIL
   ============================================ */
@media (max-width: 768px) {
    body {
        font-size: 14px;
    }
    
    .scene {
        padding: 0.5rem;
    }
    
    /* Escena 1 - Intro */
    .intro-content {
        padding: 1rem;
    }
    
    .main-title {
        font-size: 1.8rem !important;
        line-height: 1.3;
        margin-bottom: 2rem;
    }
    
    .main-title .word {
        font-size: 1.8rem !important;
    }
    
    .distance-indicator {
        margin-top: 2rem;
    }
    
    .location-dots {
        gap: 1.5rem;
        flex-wrap: nowrap;
    }
    
    .dot {
        width: 15px;
        height: 15px;
    }
    
    .dot::after {
        font-size: 0.8rem;
        top: -25px;
    }
    
    .distance-text {
        font-size: 1rem;
    }
    
    /* Escena 2 - Idiomas */
    .languages-container {
        padding: 1rem;
    }
    
    .languages-title {
        font-size: 1.5rem !important;
        margin-bottom: 0.5rem;
    }
    
    .languages-subtitle {
        font-size: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .languages-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.8rem;
    }
    
    .language-card {
        padding: 0.8rem;
        border-radius: 15px;
    }
    
    .lang-heart {
        font-size: 1.8rem;
        margin-bottom: 0.3rem;
    }
    
    .lang-text {
        font-size: 1rem;
        margin-bottom: 0.3rem;
    }
    
    .lang-name {
        font-size: 0.75rem;
    }
    
    .language-counter {
        font-size: 1.1rem;
        padding: 0.8rem 1.5rem;
    }
    
    #langCount {
        font-size: 1.5rem;
    }
    
    /* Escena 3 - Carta */
    .letter-container {
        transform: scale(0.85);
    }
    
    .letter {
        width: 90%;
        padding: 1.5rem;
        font-size: 0.9rem;
    }
    
    .letter-header h2 {
        font-size: 1.5rem;
    }
    
    .date {
        font-size: 0.9rem;
    }
    
    .letter-content {
        font-size: 0.95rem;
        line-height: 1.6;
    }
    
    .letter-line {
        margin-bottom: 0.5rem;
    }
    
    .letter-line.signature {
        font-size: 1.1rem;
        margin-top: 1.5rem;
    }
    
    .envelope {
        width: 90%;
        height: 150px;
    }
    
    .heart-seal {
        font-size: 1.5rem;
    }
    
    /* Escena 4 - Constelación */
    .constellation-container {
        padding: 1rem;
    }
    
    .constellation-title {
        font-size: 1.8rem !important;
        margin-bottom: 1rem;
    }
    
    #constellationCanvas {
        height: 300px;
        border-radius: 15px;
    }
    
    .constellation-text {
        margin-top: 1rem;
        font-size: 1rem;
    }
    
    .star-counter {
        font-size: 1rem;
        margin-top: 1rem;
    }
    
    #starCount {
        font-size: 1.3rem;
    }
    
    /* Escena 5 - Juego */
    .game-container {
        padding: 1rem;
        max-width: 100%;
    }
    
    .game-title {
        font-size: 1.4rem !important;
        margin-bottom: 0.5rem;
    }
    
    .game-instructions {
        font-size: 1rem;
        margin-bottom: 1.5rem;
    }
    
    .cards-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 0.6rem;
        margin-bottom: 1.5rem;
    }
    
    .card-front,
    .card-back {
        font-size: 1.8rem;
        border-radius: 12px;
    }
    
    .game-score {
        margin-bottom: 1.5rem;
        flex-direction: column;
        gap: 0.5rem;
    }
    
    .score-item {
        font-size: 1rem;
    }
    
    .score-item span {
        font-size: 1.2rem;
    }
    
    /* Escena 6 - Final */
    .final-message {
        padding: 1rem;
    }
    
    .infinity-symbol {
        font-size: 4rem;
        margin-bottom: 1rem;
    }
    
    .final-title {
        font-size: 2.5rem !important;
    }
    
    .final-text {
        font-size: 1.2rem;
        margin-bottom: 2rem;
    }
    
    .pulse-heart {
        width: 100px;
        height: 100px;
        margin: 0 auto 1.5rem;
    }
    
    .final-subtitle {
        font-size: 1rem;
    }
    
    .love-intensity {
        margin: 2rem 0;
    }
    
    .love-intensity label {
        font-size: 1rem;
        margin-bottom: 0.8rem;
    }
    
    #loveSlider {
        width: 90%;
        height: 8px;
    }
    
    #loveSlider::-webkit-slider-thumb {
        width: 25px;
        height: 25px;
    }
    
    #loveSlider::-moz-range-thumb {
        width: 25px;
        height: 25px;
    }
    
    .love-level {
        font-size: 1.5rem;
        margin-top: 0.8rem;
    }
    
    .special-message p {
        font-size: 1rem;
        line-height: 1.6;
    }
    
    /* Botones interactivos */
    .interactive-btn {
        padding: 0.8rem 1.5rem;
        font-size: 0.95rem;
        width: 90%;
        max-width: 320px;
        margin: 1.5rem auto;
    }
    
    /* Navegación */
    .start-btn {
        bottom: 0.8rem;
        right: 0.8rem;
        padding: 0.7rem 1.3rem;
        font-size: 0.9rem;
        border-radius: 30px;
    }
    
    .btn-icon {
        font-size: 1.2rem;
    }
    
    .navigation {
        bottom: 0.8rem;
        padding: 0.6rem 1.2rem;
        gap: 0.6rem;
        border-radius: 30px;
    }
    
    .nav-btn {
        width: 9px;
        height: 9px;
    }
    
    .music-toggle {
        top: 0.8rem;
        right: 0.8rem;
        min-width: 55px;
        height: 50px;
        padding: 0.4rem 0.7rem;
    }
    
    .music-icon {
        font-size: 1.2rem;
    }
    
    .music-status {
        font-size: 0.6rem;
    }
    
    .swipe-indicator {
        bottom: 6rem;
        font-size: 0.9rem;
    }
    
    /* Corazones cayendo */
    .falling-heart-with-text {
        font-size: 1.2rem;
    }
    
    .falling-heart-with-text::before {
        font-size: 1.5rem;
    }
    
    /* Mensajes ocultos */
    .hidden-message p,
    .special-message p {
        font-size: 1.1rem;
    }
    
    .hidden-message.revealed,
    .special-message.revealed {
        padding: 1.5rem;
    }
}

@media (max-width: 480px) {
    .main-title {
        font-size: 1.5rem !important;
    }
    
    .main-title .word {
        font-size: 1.5rem !important;
    }
    
    .languages-title {
        font-size: 1.3rem !important;
    }
    
    .languages-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0.6rem;
    }
    
    .language-card {
        padding: 0.6rem;
    }
    
    .lang-heart {
        font-size: 1.5rem;
    }
    
    .lang-text {
        font-size: 0.9rem;
    }
    
    .cards-grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 0.4rem;
    }
    
    .card-front,
    .card-back {
        font-size: 1.5rem;
    }
    
    .game-title {
        font-size: 1.2rem !important;
    }
    
    .letter-content {
        font-size: 0.85rem;
    }
    
    .letter {
        padding: 1.2rem;
    }
    
    .navigation {
        gap: 0.4rem;
        padding: 0.5rem 1rem;
    }
    
    .nav-btn {
        width: 8px;
        height: 8px;
    }
    
    .start-btn {
        padding: 0.6rem 1.1rem;
        font-size: 0.85rem;
    }
    
    .final-title {
        font-size: 2rem !important;
    }
    
    .interactive-btn {
        font-size: 0.9rem;
        padding: 0.7rem 1.2rem;
    }
}

@media (max-width: 360px) {
    .main-title {
        font-size: 1.3rem !important;
    }
    
    .main-title .word {
        font-size: 1.3rem !important;
    }
    
    .languages-grid {
        gap: 0.5rem;
    }
    
    .language-card {
        padding: 0.5rem;
    }
    
    .interactive-btn {
        font-size: 0.85rem;
        padding: 0.6rem 1rem;
    }
    
    .final-title {
        font-size: 1.8rem !important;
    }
}

/* Mejoras táctiles para móvil */
@media (hover: none) and (pointer: coarse) {
    * {
        -webkit-tap-highlight-color: transparent;
    }
    
    .interactive-btn,
    .language-card,
    .memory-card,
    .nav-btn,
    .start-btn,
    .music-toggle {
        touch-action: manipulation;
        -webkit-user-select: none;
        user-select: none;
    }
    
    .interactive-btn:active {
        transform: scale(0.95);
    }
    
    .language-card:active {
        transform: scale(0.95);
    }
    
    .memory-card:active {
        transform: scale(0.95);
    }
    
    /* Evitar zoom en inputs en iOS */
    input, select, textarea {
        font-size: 16px !important;
    }
}

/* Orientación horizontal en móvil */
@media (max-width: 768px) and (orientation: landscape) {
    .scene {
        min-height: 100vh;
        display: flex;
        align-items: center;
    }
    
    .main-title {
        font-size: 1.5rem !important;
        margin-bottom: 1rem;
    }
    
    .navigation {
        bottom: 0.5rem;
    }
    
    .start-btn {
        bottom: 0.5rem;
        right: 0.5rem;
    }
    
    .music-toggle {
        top: 0.5rem;
        right: 0.5rem;
    }
}

/* ============================================
   UTILIDADES
   ============================================ */
.hidden {
    display: none !important;
}

/* Efectos adicionales de partículas */
@keyframes sparkle {
    0%, 100% {
        opacity: 0;
        transform: scale(0);
    }
    50% {
        opacity: 1;
        transform: scale(1);
    }
}
