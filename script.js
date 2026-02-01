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
    // No Button Evasion Logic
    // - Moves only a few pixels in opposite direction
    // - Wraps around screen edges (Pac-Man style)
    // ============================================
    const detectionRadius = 100; // Distance at which button detects cursor
    const movePixels = 25; // How many pixels to move each time (small amount!)
    
    // Current button position
    let currentBtnX = null;
    let currentBtnY = null;
    let isPositioned = false;
    let lastMoveTime = 0;
    const moveDelay = 50; // Minimum ms between moves for smooth animation

    function initButtonPosition() {
        if (!isPositioned) {
            const rect = noBtn.getBoundingClientRect();
            currentBtnX = rect.left;
            currentBtnY = rect.top;
            isPositioned = true;
            
            // Set initial position
            noBtn.style.position = 'fixed';
            noBtn.style.left = currentBtnX + 'px';
            noBtn.style.top = currentBtnY + 'px';
            noBtn.style.margin = '0';
            noBtn.style.zIndex = '50';
        }
    }

    // Wrap position around screen edges (Pac-Man style)
    function wrapPosition(x, y, btnWidth, btnHeight) {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        
        // Wrap horizontally
        if (x < -btnWidth) {
            x = screenWidth; // Come from right side
        } else if (x > screenWidth) {
            x = -btnWidth; // Come from left side
        }
        
        // Wrap vertically
        if (y < -btnHeight) {
            y = screenHeight; // Come from bottom
        } else if (y > screenHeight) {
            y = -btnHeight; // Come from top
        }
        
        return { x, y };
    }

    function moveNoButton(mouseX, mouseY) {
        // Throttle movement for smoother animation
        const now = Date.now();
        if (now - lastMoveTime < moveDelay) return;
        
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
            lastMoveTime = now;
            
            // Normalize direction (away from mouse)
            const dirX = -distX / distance;
            const dirY = -distY / distance;
            
            // Move by a few pixels in the opposite direction
            let newX = currentBtnX + dirX * movePixels;
            let newY = currentBtnY + dirY * movePixels;
            
            // Wrap around screen edges
            const wrapped = wrapPosition(newX, newY, btnWidth, btnHeight);
            newX = wrapped.x;
            newY = wrapped.y;
            
            // Update current position
            currentBtnX = newX;
            currentBtnY = newY;
            
            // Apply position with smooth transition
            noBtn.style.transition = 'left 0.15s ease-out, top 0.15s ease-out';
            noBtn.style.left = currentBtnX + 'px';
            noBtn.style.top = currentBtnY + 'px';
        }
    }

    // Track mouse movement
    document.addEventListener('mousemove', (e) => {
        if (!questionPage.classList.contains('hidden')) {
            moveNoButton(e.clientX, e.clientY);
        }
    });

    // Also handle touch events for mobile
    document.addEventListener('touchmove', (e) => {
        if (!questionPage.classList.contains('hidden') && e.touches.length > 0) {
            moveNoButton(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    // Handle touch start for mobile
    document.addEventListener('touchstart', (e) => {
        if (!questionPage.classList.contains('hidden') && e.touches.length > 0) {
            moveNoButton(e.touches[0].clientX, e.touches[0].clientY);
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
    // Prevent No Button from being clicked
    // ============================================
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Move slightly when clicked
        initButtonPosition();
        const angle = Math.random() * Math.PI * 2;
        currentBtnX += Math.cos(angle) * movePixels;
        currentBtnY += Math.sin(angle) * movePixels;
        
        const wrapped = wrapPosition(currentBtnX, currentBtnY, noBtn.offsetWidth, noBtn.offsetHeight);
        currentBtnX = wrapped.x;
        currentBtnY = wrapped.y;
        
        noBtn.style.left = currentBtnX + 'px';
        noBtn.style.top = currentBtnY + 'px';
    });

    // Also prevent touch on No button
    noBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        initButtonPosition();
        const angle = Math.random() * Math.PI * 2;
        currentBtnX += Math.cos(angle) * movePixels;
        currentBtnY += Math.sin(angle) * movePixels;
        
        const wrapped = wrapPosition(currentBtnX, currentBtnY, noBtn.offsetWidth, noBtn.offsetHeight);
        currentBtnX = wrapped.x;
        currentBtnY = wrapped.y;
        
        noBtn.style.left = currentBtnX + 'px';
        noBtn.style.top = currentBtnY + 'px';
    });

    // ============================================
    // Window resize handler
    // ============================================
    window.addEventListener('resize', () => {
        resizeCanvas();
        // Keep button position valid after resize
        if (isPositioned) {
            const wrapped = wrapPosition(currentBtnX, currentBtnY, noBtn.offsetWidth, noBtn.offsetHeight);
            currentBtnX = wrapped.x;
            currentBtnY = wrapped.y;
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
