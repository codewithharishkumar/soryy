document.addEventListener("DOMContentLoaded", () => {
    // 1. Loading Screen
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            typeWriter(); // Start typewriter after loading
        }, 500);
    }, 1500);

    // 2. Custom Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    // Only apply custom cursor on desktop
    if (window.matchMedia("(pointer: fine)").matches) {
        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Add a little delay for the outline for a smooth effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add hover effects for buttons and links
        const hoverElements = document.querySelectorAll('button, a, .music-btn');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.backgroundColor = 'rgba(255, 77, 109, 0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }

    // 3. Typewriter Effect
    const typeText = "You deserve love, respect, kindness, and my patience—not my loud voice.";
    const typewriterElement = document.getElementById('typewriter-text');
    let i = 0;

    function typeWriter() {
        if (i < typeText.length) {
            typewriterElement.innerHTML += typeText.charAt(i);
            i++;
            setTimeout(typeWriter, 50); // Speed of typing
        }
    }

    // 4. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // If it's the promises section, animate list items sequentially
                if (entry.target.classList.contains('promises-section')) {
                    const listItems = entry.target.querySelectorAll('.promise-list li');
                    listItems.forEach((li, index) => {
                        setTimeout(() => {
                            li.classList.add('show');
                        }, index * 200);
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // 5. Music Player
    const musicUpload = document.getElementById('music-upload');
    const audioPlayer = document.getElementById('bg-music');
    
    musicUpload.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const url = URL.createObjectURL(file);
            audioPlayer.src = url;
            audioPlayer.play().catch(err => console.log("Audio play failed:", err));
            // Change icon to playing state
            document.querySelector('.music-btn').innerHTML = '🎶';
        }
    });

    // 6. Background Particles (Hearts & Petals)
    const particlesContainer = document.getElementById('particles');
    const particleColors = ['#ffb6c1', '#ff69b4', '#ff1493', '#fff0f5', '#e6e6fa'];
    const particleSymbols = ['❤️', '💖', '🌸', '✨', '🤍'];

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize properties
        const size = Math.random() * 20 + 10; // 10px to 30px
        const color = particleColors[Math.floor(Math.random() * particleColors.length)];
        const symbol = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
        const left = Math.random() * 100; // 0% to 100%
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const delay = Math.random() * 5; // 0s to 5s
        
        // Either use symbol or simple colored circle
        if (Math.random() > 0.5) {
            particle.innerText = symbol;
            particle.style.fontSize = `${size}px`;
            particle.style.background = 'transparent';
        } else {
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.background = color;
        }

        particle.style.left = `${left}vw`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(particle);

        // Remove particle after animation ends to prevent DOM overload
        setTimeout(() => {
            particle.remove();
        }, (duration + delay) * 1000);
    }

    // Create initial particles and keep spawning
    for (let j = 0; j < 30; j++) {
        createParticle();
    }
    setInterval(createParticle, 500);

    // 7. Buttons Logic
    const btnYes = document.getElementById('btn-yes');
    const btnWait = document.getElementById('btn-wait');
    const responseMessage = document.getElementById('response-message');
    const buttonGroup = document.getElementById('decision-buttons');
    const glowingHeartContainer = document.querySelector('.glowing-heart-container h2');

    btnYes.addEventListener('click', () => {
        // Exploding hearts & confetti
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // Confetti
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
        
        // Shoot heart shapes if browser supports it
        var scalar = 2;
        var heart = confetti.shapeFromPath({ path: 'M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z', matrix: [0.03333333333333333, 0, 0, 0.03333333333333333, -5.566666666666666, -5.533333333333333] });

        confetti({
            shapes: [heart],
            colors: ['#ff4d6d', '#ff758c', '#ffb6c1'],
            scalar: scalar,
            particleCount: 50,
            spread: 90,
            origin: { y: 0.8 }
        });

        buttonGroup.style.display = 'none';
        glowingHeartContainer.style.display = 'none';
        
        responseMessage.innerHTML = "Thank you for giving us another chance. I promise I'll never take your love for granted again. ❤️";
        responseMessage.classList.remove('hidden');
    });

    btnWait.addEventListener('click', () => {
        buttonGroup.style.display = 'none';
        glowingHeartContainer.style.display = 'none';
        
        responseMessage.innerHTML = "I'll wait patiently because you're worth every second.";
        responseMessage.classList.remove('hidden');
    });
});
