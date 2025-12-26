// Animation Controller for RuFas
class AnimationController {
    constructor(renderer) {
        this.renderer = renderer;
        this.animatedObjects = new Map();
        this.time = 0;
    }

    // Add an animated object
    addAnimatedObject(id, object, animations) {
        this.animatedObjects.set(id, {
            object: object,
            animations: animations,
            baseX: object.x,
            baseY: object.y,
            baseZ: object.z
        });
    }

    // Update animations
    update(deltaTime) {
        this.time += deltaTime;

        this.animatedObjects.forEach((data, id) => {
            const { object, animations, baseX, baseY, baseZ } = data;

            // Apply float animation
            if (animations.float) {
                object.z = baseZ + Math.sin(this.time * 0.002 + animations.float.offset) * animations.float.amplitude;
            }

            // Apply horizontal movement
            if (animations.moveX) {
                object.x = baseX + Math.sin(this.time * 0.001 + animations.moveX.offset) * animations.moveX.distance;
            }

            // Apply vertical movement
            if (animations.moveY) {
                object.y = baseY + Math.sin(this.time * 0.001 + animations.moveY.offset) * animations.moveY.distance;
            }

            // Apply scale pulse
            if (animations.pulse) {
                const pulseFactor = 1 + Math.sin(this.time * 0.003 + animations.pulse.offset) * 0.1;
                object.scale = (animations.pulse.baseScale || 1) * pulseFactor;
            }
        });
    }

    // Remove animated object
    removeAnimatedObject(id) {
        this.animatedObjects.delete(id);
    }

    // Clear all animations
    clearAll() {
        this.animatedObjects.clear();
    }
}

// Particle system for visual effects
class ParticleSystem {
    constructor(ctx) {
        this.ctx = ctx;
        this.particles = [];
    }

    // Add a particle
    addParticle(x, y, config = {}) {
        this.particles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * (config.speed || 2),
            vy: (Math.random() - 0.5) * (config.speed || 2) - 1,
            life: config.life || 60,
            maxLife: config.life || 60,
            color: config.color || '#66BB6A',
            size: config.size || 3
        });
    }

    // Emit multiple particles
    emit(x, y, count, config) {
        for (let i = 0; i < count; i++) {
            this.addParticle(x, y, config);
        }
    }

    // Update all particles
    update() {
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.1; // Gravity
            p.life--;
            return p.life > 0;
        });
    }

    // Draw all particles
    draw() {
        this.particles.forEach(p => {
            const alpha = p.life / p.maxLife;
            this.ctx.fillStyle = p.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }
}

// Scene transition effects
class TransitionEffects {
    static fadeIn(element, duration = 500) {
        element.style.opacity = '0';
        element.style.transition = `opacity ${duration}ms ease-in-out`;

        setTimeout(() => {
            element.style.opacity = '1';
        }, 10);
    }

    static slideIn(element, direction = 'up', duration = 500) {
        const transforms = {
            up: 'translateY(30px)',
            down: 'translateY(-30px)',
            left: 'translateX(30px)',
            right: 'translateX(-30px)'
        };

        element.style.transform = transforms[direction];
        element.style.opacity = '0';
        element.style.transition = `all ${duration}ms ease-out`;

        setTimeout(() => {
            element.style.transform = 'translateY(0) translateX(0)';
            element.style.opacity = '1';
        }, 10);
    }

    static pulse(element, duration = 300) {
        element.style.transition = `transform ${duration}ms ease-in-out`;
        element.style.transform = 'scale(1.05)';

        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, duration);
    }

    static shake(element, duration = 500) {
        const keyframes = [
            { transform: 'translateX(0)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(0)' }
        ];

        element.animate(keyframes, {
            duration: duration,
            easing: 'ease-in-out'
        });
    }
}

// Loading animation
class LoadingAnimation {
    constructor(container) {
        this.container = container;
        this.dots = 3;
        this.currentDot = 0;
    }

    start(message = 'Loading') {
        this.loadingEl = document.createElement('div');
        this.loadingEl.className = 'loading-overlay';
        this.loadingEl.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>${message}<span class="dots"></span></p>
            </div>
        `;

        this.container.appendChild(this.loadingEl);

        this.interval = setInterval(() => {
            const dotsEl = this.loadingEl.querySelector('.dots');
            if (dotsEl) {
                this.currentDot = (this.currentDot + 1) % 4;
                dotsEl.textContent = '.'.repeat(this.currentDot);
            }
        }, 500);
    }

    stop() {
        if (this.interval) {
            clearInterval(this.interval);
        }
        if (this.loadingEl) {
            this.loadingEl.style.opacity = '0';
            setTimeout(() => {
                if (this.loadingEl.parentNode) {
                    this.loadingEl.parentNode.removeChild(this.loadingEl);
                }
            }, 300);
        }
    }
}

// Notification system
class NotificationSystem {
    static show(message, type = 'info', duration = 3000) {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;

        const colors = {
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FF9800',
            error: '#F44336'
        };

        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${colors[type] || colors.info};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            font-weight: 500;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, duration);
    }
}

// Add CSS for notifications and loading
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        transition: opacity 0.3s ease;
    }

    .loading-spinner {
        text-align: center;
        color: white;
    }

    .spinner {
        width: 50px;
        height: 50px;
        border: 4px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 1rem;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .loading-spinner p {
        font-size: 1.2rem;
        font-weight: 500;
    }

    .dots {
        display: inline-block;
        width: 20px;
        text-align: left;
    }
`;
document.head.appendChild(style);

// Export classes for use in main app
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AnimationController,
        ParticleSystem,
        TransitionEffects,
        LoadingAnimation,
        NotificationSystem
    };
}
