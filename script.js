// Letter content (exact text as provided)
const letterText = `Hey ! thangoooo 🤗💖  
Happyy propose dayy chellakuttyy maaa 🌹💝  
 
Unna romba love panrenn (di) Chellooo 😘  
Enaku un mela endha vidhamavum kaadhal kammi aagadhu en chellameyyy 💕  
 
You're my cutessttt 😍  
sweetestttt 🥰  
hottesstt penkuttyyy 🔥❤️  
 
marandhadhuku sorry thangooooo 🥺  
manichiruuu 🤍  
 
ummahhh ummmahhhhh 😘😘  
kissss youuuuu 💋💋  
 
I lovee youu baby 💖💞  
 
Will you marry me? 🥹💍🌹  
 
— Your Hubbyyyyyyyyyy 💘👑`;

// DOM Elements
const envelope = document.getElementById('envelope');
const envelopeFlap = document.getElementById('envelopeFlap');
const envelopeContainer = document.getElementById('envelopeContainer');
const letterSection = document.getElementById('letterSection');
const letterContent = document.getElementById('letterContent');
const endingSection = document.getElementById('endingSection');
const sayYesBtn = document.getElementById('sayYesBtn');
const foreverText = document.getElementById('foreverText');
const particleContainer = document.getElementById('particleContainer');
const cursorTrail = document.querySelector('.cursor-trail');
const navArrowLeft = document.getElementById('navArrowLeft');
const navArrowRight = document.getElementById('navArrowRight');
const heroSection = document.getElementById('hero');

// State
let letterOpened = false;
let letterFinished = false;
let currentPage = 0; // 0: hero, 1: letter, 2: ending
const totalPages = 3;

// Cursor Trail Effect
let mouseX = 0;
let mouseY = 0;
let trailX = 0;
let trailY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateCursorTrail() {
    trailX += (mouseX - trailX) * 0.1;
    trailY += (mouseY - trailY) * 0.1;
    cursorTrail.style.left = trailX - 10 + 'px';
    cursorTrail.style.top = trailY - 10 + 'px';
    requestAnimationFrame(updateCursorTrail);
}
updateCursorTrail();

// Create heart particles on hover
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createHeartParticle(e.clientX, e.clientY);
    }
});

function createHeartParticle(x, y) {
    const hearts = ['💖', '💕', '💝', '💗', '💞', '❤️'];
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.position = 'fixed';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    heart.style.fontSize = '1.5rem';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9998';
    heart.style.animation = 'particleFloat 1.5s ease-out forwards';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 1500);
}

// Envelope Opening Animation
envelopeContainer.addEventListener('click', () => {
    if (letterOpened) return;
    letterOpened = true;
    
    // Shake animation
    envelope.classList.add('shaking');
    
    setTimeout(() => {
        envelope.classList.remove('shaking');
        
        // Open flap
        envelopeFlap.classList.add('open');
        
        // Create particles
        createEnvelopeParticles();
        
        // Show letter after delay
        setTimeout(() => {
            showPage(1);
            displayLetter();
        }, 1000);
    }, 500);
});

function createEnvelopeParticles() {
    const rect = envelopeContainer.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createParticle(centerX, centerY, ['💖', '💕', '💝', '💗', '💞', '❤️']);
        }, i * 50);
    }
    
    // Roses
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
            createParticle(centerX, centerY, ['🌹']);
        }, i * 80);
    }
    
    // Sparkles
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createParticle(centerX, centerY, ['✨', '💫']);
        }, i * 60);
    }
}

function createParticle(x, y, emojis) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    const angle = (Math.random() * 360) * Math.PI / 180;
    const velocity = 50 + Math.random() * 100;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity - 50; // Slight upward bias
    
    // Animate using transform
    particle.animate([
        { 
            transform: `translate(0, 0) rotate(0deg) scale(1)`,
            opacity: 1
        },
        { 
            transform: `translate(${vx}px, ${vy}px) rotate(360deg) scale(0.3)`,
            opacity: 0
        }
    ], {
        duration: 3000,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    particleContainer.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 3000);
}

// Display Letter with Typewriter Effect
function displayLetter() {
    const lines = letterText.split('\n');
    letterContent.innerHTML = '';
    
    lines.forEach((line, index) => {
        const lineDiv = document.createElement('div');
        lineDiv.className = 'line';
        lineDiv.textContent = line.trim() || ' '; // Preserve empty lines
        letterContent.appendChild(lineDiv);
        
        setTimeout(() => {
            lineDiv.classList.add('visible');
        }, index * 200);
    });
    
    // Show ending section after letter finishes
    const totalTime = lines.length * 200 + 1000;
    setTimeout(() => {
        letterFinished = true;
        setTimeout(() => {
            showPage(2);
        }, 500);
    }, totalTime);
}

// Say Yes Button Interaction
sayYesBtn.addEventListener('click', () => {
    createFireworks();
    foreverText.classList.add('show');
    
    // Play celebration sound (optional - using Web Audio API for a simple beep)
    playCelebrationSound();
});

function createFireworks() {
    const rect = sayYesBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Multiple bursts
    for (let burst = 0; burst < 5; burst++) {
        setTimeout(() => {
            // Hearts burst
            for (let i = 0; i < 30; i++) {
                createFireworkParticle(centerX, centerY, ['💖', '💕', '💝', '💗', '💞', '❤️', '💘']);
            }
            
            // Roses burst
            for (let i = 0; i < 15; i++) {
                createFireworkParticle(centerX, centerY, ['🌹']);
            }
            
            // Sparkles burst
            for (let i = 0; i < 20; i++) {
                createFireworkParticle(centerX, centerY, ['✨', '💫', '⭐']);
            }
        }, burst * 300);
    }
}

function createFireworkParticle(x, y, emojis) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.fontSize = (1.5 + Math.random() * 1) + 'rem';
    
    const angle = (Math.random() * 360) * Math.PI / 180;
    const velocity = 100 + Math.random() * 150;
    const vx = Math.cos(angle) * velocity;
    const vy = Math.sin(angle) * velocity;
    
    // Animate using transform
    particle.animate([
        { 
            transform: `translate(0, 0) rotate(0deg) scale(1)`,
            opacity: 1
        },
        { 
            transform: `translate(${vx}px, ${vy}px) rotate(720deg) scale(0.2)`,
            opacity: 0
        }
    ], {
        duration: 2500,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    particleContainer.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 2500);
}

// Celebration Sound (simple beep using Web Audio API)
function playCelebrationSound() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 523.25; // C5 note
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
        
        // Second beep
        setTimeout(() => {
            const oscillator2 = audioContext.createOscillator();
            const gainNode2 = audioContext.createGain();
            
            oscillator2.connect(gainNode2);
            gainNode2.connect(audioContext.destination);
            
            oscillator2.frequency.value = 659.25; // E5 note
            oscillator2.type = 'sine';
            
            gainNode2.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            
            oscillator2.start(audioContext.currentTime);
            oscillator2.stop(audioContext.currentTime + 0.5);
        }, 200);
    } catch (e) {
        // Silently fail if audio context is not available
        console.log('Audio not available');
    }
}

// Touch support for mobile
envelopeContainer.addEventListener('touchstart', (e) => {
    e.preventDefault();
    if (!letterOpened) {
        envelopeContainer.click();
    }
});

sayYesBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    sayYesBtn.click();
});

navArrowLeft.addEventListener('touchstart', (e) => {
    e.preventDefault();
    goToPreviousPage();
});

navArrowRight.addEventListener('touchstart', (e) => {
    e.preventDefault();
    goToNextPage();
});

// Prevent text selection during interactions
document.addEventListener('selectstart', (e) => {
    if (e.target.closest('.envelope-container, .say-yes-btn')) {
        e.preventDefault();
    }
});

// Navigation Functions
function showPage(pageIndex) {
    // Hide all sections
    heroSection.style.display = 'none';
    letterSection.classList.remove('show');
    endingSection.classList.remove('show');
    
    // Show the requested page
    switch(pageIndex) {
        case 0:
            heroSection.style.display = 'flex';
            break;
        case 1:
            letterSection.classList.add('show');
            // Ensure letter is displayed if we navigate to it
            if (letterContent.children.length === 0 && letterOpened) {
                displayLetter();
            } else if (letterContent.children.length === 0 && !letterOpened) {
                // If letter hasn't been opened yet, show empty letter container
                letterContent.innerHTML = '<div class="line visible" style="text-align: center; opacity: 0.5;">Open the envelope first! 💌</div>';
            }
            break;
        case 2:
            endingSection.classList.add('show');
            break;
    }
    
    currentPage = pageIndex;
    updateArrowVisibility();
}

function updateArrowVisibility() {
    // Show left arrow if not on first page
    if (currentPage > 0) {
        navArrowLeft.classList.add('show');
    } else {
        navArrowLeft.classList.remove('show');
    }
    
    // Show right arrow if not on last page
    if (currentPage < totalPages - 1) {
        navArrowRight.classList.add('show');
    } else {
        navArrowRight.classList.remove('show');
    }
}

function goToNextPage() {
    if (currentPage < totalPages - 1) {
        // If going to letter page and envelope hasn't been opened, open it first
        if (currentPage === 0 && !letterOpened) {
            envelopeContainer.click();
            setTimeout(() => {
                showPage(1);
            }, 1500);
        } else {
            showPage(currentPage + 1);
        }
    }
}

function goToPreviousPage() {
    if (currentPage > 0) {
        showPage(currentPage - 1);
    }
}

// Arrow button event listeners
navArrowLeft.addEventListener('click', goToPreviousPage);
navArrowRight.addEventListener('click', goToNextPage);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        goToPreviousPage();
    } else if (e.key === 'ArrowRight') {
        goToNextPage();
    }
});

// Initialize arrow visibility
updateArrowVisibility();

// Navigation is automatically updated when pages change

// Update navigation when letter finishes
// This is already handled in displayLetter function, but we'll ensure arrows show
// Particles are animated using Web Animations API in the functions above

