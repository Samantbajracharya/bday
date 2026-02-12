document.addEventListener('DOMContentLoaded', () => {
    const celebrateBtn = document.getElementById('celebrateBtn');
    const envelope = document.getElementById('envelope');

    // Only run if elements exist (i.e., we are on the celebration page)
    if (celebrateBtn && envelope) {

        // Confetti Function
        const toggleConfetti = () => {
            const duration = 3000;
            const animationEnd = Date.now() + duration;
            const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

            const randomInRange = (min, max) => Math.random() * (max - min) + min;

            const interval = setInterval(function () {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    return clearInterval(interval);
                }

                const particleCount = 50 * (timeLeft / duration);
                // distinct particles
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: randomInRange(0.9, 0.9) } }));
                confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: randomInRange(0.9, 0.9) } }));
            }, 250);
        };

        // Button Interaction
        celebrateBtn.addEventListener('click', () => {
            toggleConfetti();
            celebrateBtn.textContent = "Yay! Happy Birthday! 🥳";

            // Slight bounce effect manually or just rely on CSS hover
        });

        // Envelope Interaction
        envelope.addEventListener('click', () => {
            if (!envelope.classList.contains('open')) {
                envelope.classList.add('open');
                // Play a soft sound if we had one, or more confetti
                confetti({
                    particleCount: 100,
                    spread: 70,
                    origin: { y: 0.6 }
                });
            } else {
                envelope.classList.remove('open');
            }
        });

        // Auto-trigger confetti on load after a slight delay
        setTimeout(() => {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }, 1000);
    } // End of page check

    // Sparkle Trail Effect
    document.addEventListener('mousemove', (e) => {
        // Create sparkle every few pixels to avoid too many DOM elements
        if (Math.random() < 0.3) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');

            // Randomize position slightly around the cursor
            const x = e.pageX + (Math.random() * 20 - 10);
            const y = e.pageY + (Math.random() * 20 - 10);

            sparkle.style.left = `${x}px`;
            sparkle.style.top = `${y}px`;

            // Randomize size
            const size = Math.random() * 10 + 5;
            sparkle.style.width = `${size}px`;
            sparkle.style.height = `${size}px`;

            document.body.appendChild(sparkle);

            // Remove after animation
            setTimeout(() => {
                sparkle.remove();
            }, 800);
        }
    });

    // Flip Card Interaction
    const photoWrappers = document.querySelectorAll('.photo-wrapper');
    photoWrappers.forEach(wrapper => {
        wrapper.addEventListener('click', () => {
            wrapper.classList.toggle('flipped');
        });
    });

});
