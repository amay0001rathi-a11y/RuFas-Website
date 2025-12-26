// Main Application for RuFas Website
class RuFasApp {
    constructor() {
        this.renderer = null;
        this.animationController = null;
        this.particleSystem = null;
        this.sceneConfig = {
            animalCount: 10,
            animalType: 'cattle',
            cropType: 'cassava',
            fieldSize: 5,
            feedAmount: 100,
            soilType: 'loam',
            soilPH: 6.5,
            healthMonitoring: true,
            manureCollection: true,
            fertilizerSchedule: 'weekly'
        };

        this.init();
    }

    init() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }

    setup() {
        // Initialize renderer
        this.renderer = new SceneRenderer('scene-canvas');
        this.animationController = new AnimationController(this.renderer);
        this.particleSystem = new ParticleSystem(this.renderer.ctx);

        // Setup event listeners
        this.setupEventListeners();

        // Create initial scene
        this.createInitialScene();

        // Start animation loop
        this.startAnimation();

        // Show welcome notification
        NotificationSystem.show('Welcome to RuFas! Configure your farm below.', 'info', 4000);
    }

    setupEventListeners() {
        // Update Scene button
        const updateBtn = document.getElementById('update-scene');
        if (updateBtn) {
            updateBtn.addEventListener('click', () => this.updateScene());
        }

        // Reset Inputs button
        const resetBtn = document.getElementById('reset-inputs');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => this.resetInputs());
        }

        // Real-time input listeners for dynamic updates
        const inputs = {
            'animal-count': (e) => this.sceneConfig.animalCount = parseInt(e.target.value) || 0,
            'animal-type': (e) => this.sceneConfig.animalType = e.target.value,
            'crop-type': (e) => this.sceneConfig.cropType = e.target.value,
            'field-size': (e) => this.sceneConfig.fieldSize = parseInt(e.target.value) || 0,
            'feed-amount': (e) => this.sceneConfig.feedAmount = parseInt(e.target.value) || 0,
            'soil-type': (e) => this.sceneConfig.soilType = e.target.value,
            'soil-ph': (e) => this.sceneConfig.soilPH = parseFloat(e.target.value) || 6.5,
            'health-monitoring': (e) => this.sceneConfig.healthMonitoring = e.target.checked,
            'manure-collection': (e) => this.sceneConfig.manureCollection = e.target.checked,
            'fertilizer-schedule': (e) => this.sceneConfig.fertilizerSchedule = e.target.value
        };

        Object.entries(inputs).forEach(([id, handler]) => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', handler);
            }
        });

        // Add hover effects to input cards
        document.querySelectorAll('.input-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                TransitionEffects.pulse(card, 200);
            });
        });
    }

    createInitialScene() {
        // Clear existing objects
        this.renderer.clearObjects();
        this.animationController.clearAll();

        // Add barn
        const barn = {
            type: 'barn',
            x: -100,
            y: -50,
            z: 0,
            scale: 1
        };
        this.renderer.addObject(barn);

        // Add silos
        this.renderer.addObject({
            type: 'silo',
            x: 100,
            y: -80,
            z: 0,
            scale: 0.8
        });

        this.renderer.addObject({
            type: 'silo',
            x: 140,
            y: -80,
            z: 0,
            scale: 0.8
        });

        // Add animal pen
        const penWidth = 120;
        const penDepth = 100;
        this.renderer.addObject({
            type: 'pen',
            x: -150,
            y: 80,
            z: 0,
            width: penWidth,
            depth: penDepth
        });

        // Add animals in the pen
        for (let i = 0; i < 6; i++) {
            const animalX = -140 + (i % 3) * 35;
            const animalY = 90 + Math.floor(i / 3) * 35;
            const animal = {
                type: 'animal',
                x: animalX,
                y: animalY,
                z: 0,
                animalType: 'cattle',
                scale: 1
            };
            this.renderer.addObject(animal);

            // Add subtle animation to animals
            this.animationController.addAnimatedObject(`animal-${i}`, animal, {
                float: { amplitude: 2, offset: i * 0.5 }
            });
        }

        // Add crop field
        const fieldWidth = this.sceneConfig.fieldSize * 20;
        const fieldDepth = this.sceneConfig.fieldSize * 15;
        this.renderer.addObject({
            type: 'field',
            x: 50,
            y: 80,
            z: 0,
            width: fieldWidth,
            depth: fieldDepth,
            cropType: this.sceneConfig.cropType
        });

        // Add trees for decoration
        const treePositions = [
            [-180, -100],
            [180, -120],
            [200, 100],
            [-200, 120]
        ];

        treePositions.forEach((pos, i) => {
            const tree = {
                type: 'tree',
                x: pos[0],
                y: pos[1],
                z: 0,
                scale: 1
            };
            this.renderer.addObject(tree);

            // Add gentle sway to trees
            this.animationController.addAnimatedObject(`tree-${i}`, tree, {
                float: { amplitude: 1, offset: i * 1.2 },
                moveX: { distance: 2, offset: i * 0.8 }
            });
        });

        // Add tractor
        const tractor = {
            type: 'tractor',
            x: 0,
            y: 0,
            z: 0,
            scale: 1
        };
        this.renderer.addObject(tractor);

        // Animate tractor moving
        this.animationController.addAnimatedObject('tractor', tractor, {
            moveX: { distance: 30, offset: 0 },
            moveY: { distance: 20, offset: 0.5 }
        });

        // Initial render
        this.renderer.render();
    }

    updateScene() {
        const loader = new LoadingAnimation(document.body);
        loader.start('Updating Farm Scene');

        // Simulate loading time for effect
        setTimeout(() => {
            // Clear and rebuild scene based on current config
            this.renderer.clearObjects();
            this.animationController.clearAll();

            // Add barn
            this.renderer.addObject({
                type: 'barn',
                x: -100,
                y: -50,
                z: 0,
                scale: 1
            });

            // Add silos
            this.renderer.addObject({
                type: 'silo',
                x: 100,
                y: -80,
                z: 0,
                scale: 0.8
            });

            this.renderer.addObject({
                type: 'silo',
                x: 140,
                y: -80,
                z: 0,
                scale: 0.8
            });

            // Add animal pen if there are animals
            if (this.sceneConfig.animalCount > 0) {
                const penWidth = Math.min(150, 80 + this.sceneConfig.animalCount * 5);
                const penDepth = Math.min(120, 70 + this.sceneConfig.animalCount * 3);

                this.renderer.addObject({
                    type: 'pen',
                    x: -150,
                    y: 80,
                    z: 0,
                    width: penWidth,
                    depth: penDepth
                });

                // Add animals
                const animalsPerRow = Math.ceil(Math.sqrt(this.sceneConfig.animalCount));
                for (let i = 0; i < this.sceneConfig.animalCount; i++) {
                    const row = Math.floor(i / animalsPerRow);
                    const col = i % animalsPerRow;
                    const spacing = 30;

                    const animalX = -140 + col * spacing;
                    const animalY = 90 + row * spacing;

                    const animal = {
                        type: 'animal',
                        x: animalX,
                        y: animalY,
                        z: 0,
                        animalType: this.sceneConfig.animalType,
                        scale: 1
                    };
                    this.renderer.addObject(animal);

                    this.animationController.addAnimatedObject(`animal-${i}`, animal, {
                        float: { amplitude: 2, offset: i * 0.5 }
                    });
                }
            }

            // Add crop field
            const fieldWidth = Math.max(50, this.sceneConfig.fieldSize * 20);
            const fieldDepth = Math.max(50, this.sceneConfig.fieldSize * 15);
            this.renderer.addObject({
                type: 'field',
                x: 50,
                y: 80,
                z: 0,
                width: fieldWidth,
                depth: fieldDepth,
                cropType: this.sceneConfig.cropType
            });

            // Add trees
            const treePositions = [
                [-180, -100],
                [180, -120],
                [200, 100],
                [-200, 120]
            ];

            treePositions.forEach((pos, i) => {
                const tree = {
                    type: 'tree',
                    x: pos[0],
                    y: pos[1],
                    z: 0,
                    scale: 1
                };
                this.renderer.addObject(tree);

                this.animationController.addAnimatedObject(`tree-${i}`, tree, {
                    float: { amplitude: 1, offset: i * 1.2 },
                    moveX: { distance: 2, offset: i * 0.8 }
                });
            });

            // Add tractor
            const tractor = {
                type: 'tractor',
                x: 0,
                y: 0,
                z: 0,
                scale: 1
            };
            this.renderer.addObject(tractor);

            this.animationController.addAnimatedObject('tractor', tractor, {
                moveX: { distance: 30, offset: 0 },
                moveY: { distance: 20, offset: 0.5 }
            });

            this.renderer.render();
            loader.stop();

            NotificationSystem.show('Farm scene updated successfully!', 'success');

            // Scroll to scene
            document.getElementById('farm-scene').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }, 800);
    }

    resetInputs() {
        // Reset all input values to defaults
        const defaults = {
            'animal-count': 10,
            'animal-type': 'cattle',
            'crop-type': 'cassava',
            'field-size': 5,
            'feed-amount': 100,
            'soil-type': 'loam',
            'soil-ph': 6.5,
            'health-monitoring': true,
            'manure-collection': true,
            'fertilizer-schedule': 'weekly'
        };

        Object.entries(defaults).forEach(([id, value]) => {
            const element = document.getElementById(id);
            if (element) {
                if (element.type === 'checkbox') {
                    element.checked = value;
                } else {
                    element.value = value;
                }
            }
        });

        // Reset config
        this.sceneConfig = { ...defaults };

        // Update scene
        this.createInitialScene();

        NotificationSystem.show('Inputs reset to defaults', 'info');
    }

    startAnimation() {
        let lastTime = Date.now();

        const animate = () => {
            const currentTime = Date.now();
            const deltaTime = currentTime - lastTime;
            lastTime = currentTime;

            // Update animations
            this.animationController.update(deltaTime);

            // Update particles
            this.particleSystem.update();

            // Render scene
            this.renderer.render();

            // Draw particles on top
            this.particleSystem.draw();

            requestAnimationFrame(animate);
        };

        animate();
    }
}

// Initialize the app when the page loads
const app = new RuFasApp();
