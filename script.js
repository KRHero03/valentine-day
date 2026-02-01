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

    // Set canvas size
    function resizeCanvas() {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // ============================================
    // YouTube Video Error Handling
    // ============================================
    const youtubeVideo = document.getElementById('youtubeVideo');
    const videoFallback = document.getElementById('videoFallback');
    
    // Check if video loads properly
    if (youtubeVideo) {
        youtubeVideo.addEventListener('error', () => {
            showVideoFallback();
        });
        
        // Also check after a timeout in case iframe doesn't trigger error event
        setTimeout(() => {
            // If video might have failed silently, user can click to see fallback
            youtubeVideo.addEventListener('click', () => {
                // Allow interaction
            });
        }, 3000);
    }
    
    function showVideoFallback() {
        if (videoFallback) {
            videoFallback.classList.add('show');
            if (youtubeVideo) {
                youtubeVideo.style.display = 'none';
            }
        }
    }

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
    setInterval(createHeart, 500);
    // Create initial hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, i * 150);
    }

    // ============================================
    // No Button Evasion Logic
    // ============================================
    let noBtnRect = noBtn.getBoundingClientRect();
    const evasionDistance = 120; // Distance at which the button starts evading
    const buttonPadding = 30; // Padding from screen edges

    function updateNoBtnRect() {
        noBtnRect = noBtn.getBoundingClientRect();
    }

    function getRandomPosition() {
        const maxX = window.innerWidth - noBtn.offsetWidth - buttonPadding;
        const maxY = window.innerHeight - noBtn.offsetHeight - buttonPadding;
        return {
            x: Math.random() * (maxX - buttonPadding) + buttonPadding,
            y: Math.random() * (maxY - buttonPadding) + buttonPadding
        };
    }

    function isValidPosition(x, y) {
        // Check if position is within screen bounds
        const width = noBtn.offsetWidth;
        const height = noBtn.offsetHeight;
        return (
            x >= buttonPadding &&
            x <= window.innerWidth - width - buttonPadding &&
            y >= buttonPadding &&
            y <= window.innerHeight - height - buttonPadding
        );
    }

    function moveNoButton(mouseX, mouseY) {
        updateNoBtnRect();
        
        const btnCenterX = noBtnRect.left + noBtnRect.width / 2;
        const btnCenterY = noBtnRect.top + noBtnRect.height / 2;
        
        // Calculate distance from mouse to button center
        const distX = mouseX - btnCenterX;
        const distY = mouseY - btnCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        // If mouse is close enough, move the button away
        if (distance < evasionDistance) {
            // Calculate the direction to move (away from mouse)
            const angle = Math.atan2(distY, distX);
            const moveDistance = 180; // How far to move
            
            // Calculate new position (opposite direction from mouse)
            let newX = btnCenterX - Math.cos(angle) * moveDistance - noBtnRect.width / 2;
            let newY = btnCenterY - Math.sin(angle) * moveDistance - noBtnRect.height / 2;
            
            // Ensure button stays within screen bounds
            const maxX = window.innerWidth - noBtnRect.width - buttonPadding;
            const maxY = window.innerHeight - noBtnRect.height - buttonPadding;
            
            // If the calculated position is out of bounds, find a valid position
            if (!isValidPosition(newX, newY)) {
                // Try to keep the button on screen by bouncing off edges
                if (newX < buttonPadding) newX = buttonPadding + Math.random() * 80;
                if (newX > maxX) newX = maxX - Math.random() * 80;
                if (newY < buttonPadding) newY = buttonPadding + Math.random() * 80;
                if (newY > maxY) newY = maxY - Math.random() * 80;
                
                // If still not valid (corner case), teleport to random valid position
                if (!isValidPosition(newX, newY)) {
                    const randomPos = getRandomPosition();
                    newX = randomPos.x;
                    newY = randomPos.y;
                }
            }
            
            // Apply the new position with smooth transition
            noBtn.style.position = 'fixed';
            noBtn.style.left = newX + 'px';
            noBtn.style.top = newY + 'px';
            noBtn.style.transform = 'none';
            noBtn.style.margin = '0';
            noBtn.style.zIndex = '100';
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
            e.preventDefault();
            moveNoButton(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: false });

    // Handle touch start for mobile
    document.addEventListener('touchstart', (e) => {
        if (!questionPage.classList.contains('hidden') && e.touches.length > 0) {
            moveNoButton(e.touches[0].clientX, e.touches[0].clientY);
        }
    });

    // ============================================
    // Yes Button Click Handler
    // ============================================
    yesBtn.addEventListener('click', () => {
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
        // Move button away when clicked (in case they somehow click it)
        const randomPos = getRandomPosition();
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomPos.x + 'px';
        noBtn.style.top = randomPos.y + 'px';
        noBtn.style.zIndex = '100';
    });

    // Also prevent touch on No button
    noBtn.addEventListener('touchend', (e) => {
        e.preventDefault();
        const randomPos = getRandomPosition();
        noBtn.style.position = 'fixed';
        noBtn.style.left = randomPos.x + 'px';
        noBtn.style.top = randomPos.y + 'px';
        noBtn.style.zIndex = '100';
    });

    // ============================================
    // Window resize handler
    // ============================================
    window.addEventListener('resize', () => {
        updateNoBtnRect();
        // Make sure No button is still on screen after resize
        const currentLeft = parseFloat(noBtn.style.left);
        const currentTop = parseFloat(noBtn.style.top);
        
        if (currentLeft && currentTop) {
            const maxX = window.innerWidth - noBtn.offsetWidth - buttonPadding;
            const maxY = window.innerHeight - noBtn.offsetHeight - buttonPadding;
            
            if (currentLeft > maxX || currentTop > maxY || currentLeft < buttonPadding || currentTop < buttonPadding) {
                const randomPos = getRandomPosition();
                noBtn.style.left = randomPos.x + 'px';
                noBtn.style.top = randomPos.y + 'px';
            }
        }
    });

    // ============================================
    // Add sparkle effect on mouse move
    // ============================================
    let sparkleTimeout;
    let lastSparkleTime = 0;
    const sparkleDelay = 80; // Minimum time between sparkles
    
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
        sparkle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            font-size: ${12 + Math.random() * 8}px;
            z-index: 1000;
            animation: sparkleAnim 0.7s ease-out forwards;
        `;
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 700);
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
                transform: scale(0.5) translate(${Math.random() * 60 - 30}px, -40px) rotate(${Math.random() * 180}deg);
            }
        }
    `;
    document.head.appendChild(style);
});
