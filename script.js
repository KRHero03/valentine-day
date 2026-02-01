// ============================================
// Bubu Dudu Valentine's Day Website JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const questionPage = document.getElementById('questionPage');
    const successPage = document.getElementById('successPage');
    const heartsContainer = document.getElementById('heartsContainer');
    const confettiCanvas = document.getElementById('confettiCanvas');
    const ctx = confettiCanvas.getContext('2d');
    const bgMusic = document.getElementById('bgMusic');
    const startOverlay = document.getElementById('startOverlay');

    // Set canvas size
    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // ============================================
    // Start Overlay - Click to begin & play music
    // ============================================
    startOverlay.addEventListener('click', () => {
        startOverlay.classList.add('hidden');
        // Start playing background music
        bgMusic.volume = 0.5;
        bgMusic.play().catch(e => console.log('Audio play failed:', e));
    });

    // ============================================
    // Floating Hearts Generator
    // ============================================
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '💘', '❤️', '🩷', '🌸', '✨', '💐', '🌹'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 12000);
    }

    // Create hearts periodically
    setInterval(createHeart, 600);
    // Create initial hearts
    for (let i = 0; i < 12; i++) {
        setTimeout(createHeart, i * 200);
    }

    // ============================================
    // No Button Evasion Logic - SMOOTH MOVEMENT
    // Button moves slightly away when cursor is nearby
    // ============================================
    let noBtnRect = noBtn.getBoundingClientRect();
    const detectionRadius = 150; // Distance at which button detects cursor
    const moveSpeed = 0.15; // How much the button moves (0-1, lower = smoother)
    const minDistance = 80; // Minimum distance to maintain from cursor
    const buttonPadding = 20; // Padding from screen edges

    function updateNoBtnRect() {
        noBtnRect = noBtn.getBoundingClientRect();
    }

    // Current button position (starts at original position)
    let currentBtnX = null;
    let currentBtnY = null;
    let isPositioned = false;

    function initButtonPosition() {
        if (!isPositioned) {
            updateNoBtnRect();
            currentBtnX = noBtnRect.left;
            currentBtnY = noBtnRect.top;
            isPositioned = true;
        }
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    function moveNoButtonSmoothly(mouseX, mouseY) {
        initButtonPosition();
        
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;
        
        // Button center
        const btnCenterX = currentBtnX + btnWidth / 2;
        const btnCenterY = currentBtnY + btnHeight / 2;
        
        // Calculate distance from mouse to button center
        const distX = mouseX - btnCenterX;
        const distY = mouseY - btnCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        // Only move if cursor is within detection radius
        if (distance < detectionRadius && distance > 0) {
            // Calculate how much to move (more when closer)
            const pushStrength = (detectionRadius - distance) / detectionRadius;
            
            // Direction away from mouse (normalized)
            const dirX = -distX / distance;
            const dirY = -distY / distance;
            
            // Calculate movement amount
            const moveAmount = pushStrength * minDistance * moveSpeed;
            
            // Calculate target position
            let targetX = currentBtnX + dirX * moveAmount;
            let targetY = currentBtnY + dirY * moveAmount;
            
            // Screen bounds
            const maxX = window.innerWidth - btnWidth - buttonPadding;
            const maxY = window.innerHeight - btnHeight - buttonPadding;
            
            // Clamp to screen bounds
            targetX = clamp(targetX, buttonPadding, maxX);
            targetY = clamp(targetY, buttonPadding, maxY);
            
            // Update current position
            currentBtnX = targetX;
            currentBtnY = targetY;
            
            // Apply position
            noBtn.style.position = 'fixed';
            noBtn.style.left = currentBtnX + 'px';
            noBtn.style.top = currentBtnY + 'px';
            noBtn.style.transform = 'none';
            noBtn.style.margin = '0';
            noBtn.style.zIndex = '50';
            noBtn.style.transition = 'left 0.1s ease-out, top 0.1s ease-out';
        }
    }

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        if (!questionPage.classList.contains('hidden')) {
            moveNoButtonSmoothly(e.clientX, e.clientY);
        }
    });

    // Also handle touch events for mobile
    document.addEventListener('touchmove', (e) => {
        if (!questionPage.classList.contains('hidden') && e.touches.length > 0) {
            moveNoButtonSmoothly(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    // Handle touch start for mobile
    document.addEventListener('touchstart', (e) => {
        if (!questionPage.classList.contains('hidden') && e.touches.length > 0) {
            moveNoButtonSmoothly(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    // ============================================
    // Yes Button Click Handler
    // ============================================
    yesBtn.addEventListener('click', () => {
        // Pause background music so user can watch video
        bgMusic.pause();
        
        // Hide question page, show success page
        questionPage.classList.add('hidden');
        successPage.classList.remove('hidden');
        
        // Start confetti celebration
        startConfetti();
        
        // Create extra hearts for celebration
        for (let i = 0; i < 40; i++) {
            setTimeout(createHeart, i * 80);
        }
    });

    // ============================================
    // Confetti Animation
    // ============================================
    const confettiColors = ['#FF69B4', '#FF1493', '#C2185B', '#880E4F', '#E91E63', '#FF4D6D', '#FFB6C1', '#DDA0DD', '#FFD700', '#FF6B6B'];
    const confettiPieces = [];

    class ConfettiPiece {
        constructor() {
            this.x = Math.random() * confettiCanvas.width;
            this.y = Math.random() * confettiCanvas.height - confettiCanvas.height;
            this.size = Math.random() * 12 + 5;
            this.speedY = Math.random() * 3 + 2;
            this.speedX = Math.random() * 4 - 2;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 10 - 5;
            this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
            this.shape = Math.random() > 0.5 ? 'circle' : 'rect';
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            
            // Reset if off screen
            if (this.y > confettiCanvas.height) {
                this.y = -this.size;
                this.x = Math.random() * confettiCanvas.width;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            
            if (this.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
            }
            
            ctx.restore();
        }
    }

    let confettiAnimationId;
    let confettiRunning = false;

    function startConfetti() {
        if (confettiRunning) return;
        confettiRunning = true;
        
        // Create confetti pieces
        for (let i = 0; i < 200; i++) {
            confettiPieces.push(new ConfettiPiece());
        }
        
        animateConfetti();
        
        // Stop confetti after 10 seconds
        setTimeout(() => {
            confettiRunning = false;
            cancelAnimationFrame(confettiAnimationId);
            ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            confettiPieces.length = 0;
        }, 10000);
    }

    function animateConfetti() {
        if (!confettiRunning) return;
        
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        
        confettiPieces.forEach(piece => {
            piece.update();
            piece.draw();
        });
        
        confettiAnimationId = requestAnimationFrame(animateConfetti);
    }

    // ============================================
    // Prevent No Button from being clicked (extra safety)
    // ============================================
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Just move slightly when clicked
        initButtonPosition();
        const angle = Math.random() * Math.PI * 2;
        const moveAmount = 50;
        currentBtnX = clamp(currentBtnX + Math.cos(angle) * moveAmount, buttonPadding, window.innerWidth - noBtn.offsetWidth - buttonPadding);
        currentBtnY = clamp(currentBtnY + Math.sin(angle) * moveAmount, buttonPadding, window.innerHeight - noBtn.offsetHeight - buttonPadding);
        noBtn.style.left = currentBtnX + 'px';
        noBtn.style.top = currentBtnY + 'px';
    });

    // Also prevent touch on No button
    noBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        initButtonPosition();
        const angle = Math.random() * Math.PI * 2;
        const moveAmount = 50;
        currentBtnX = clamp(currentBtnX + Math.cos(angle) * moveAmount, buttonPadding, window.innerWidth - noBtn.offsetWidth - buttonPadding);
        currentBtnY = clamp(currentBtnY + Math.sin(angle) * moveAmount, buttonPadding, window.innerHeight - noBtn.offsetHeight - buttonPadding);
        noBtn.style.left = currentBtnX + 'px';
        noBtn.style.top = currentBtnY + 'px';
    });

    // ============================================
    // Window resize handler
    // ============================================
    window.addEventListener('resize', () => {
        if (isPositioned) {
            const maxX = window.innerWidth - noBtn.offsetWidth - buttonPadding;
            const maxY = window.innerHeight - noBtn.offsetHeight - buttonPadding;
            
            currentBtnX = clamp(currentBtnX, buttonPadding, maxX);
            currentBtnY = clamp(currentBtnY, buttonPadding, maxY);
            
            noBtn.style.left = currentBtnX + 'px';
            noBtn.style.top = currentBtnY + 'px';
        }
    });

    // ============================================
    // Add sparkle effect on mouse move
    // ============================================
    let lastSparkleTime = 0;
    const sparkleDelay = 100;
    
    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastSparkleTime > sparkleDelay) {
            lastSparkleTime = now;
            createSparkle(e.clientX, e.clientY);
        }
    });

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        const sparkleEmojis = ['✨', '💖', '💕', '⭐', '🌟'];
        sparkle.textContent = sparkleEmojis[Math.floor(Math.random() * sparkleEmojis.length)];
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;
        sparkle.style.cssText = `
            position: fixed;
            left: ${x + offsetX}px;
            top: ${y + offsetY}px;
            pointer-events: none;
            font-size: ${10 + Math.random() * 8}px;
            z-index: 1000;
            animation: sparkleAnim 0.6s ease-out forwards;
        `;
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 600);
    }

    // Add sparkle animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleAnim {
            0% {
                opacity: 1;
                transform: scale(1) translate(0, 0) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: scale(0.3) translate(${Math.random() * 40 - 20}px, -30px) rotate(${Math.random() * 180}deg);
            }
        }
    `;
    document.head.appendChild(style);
});
