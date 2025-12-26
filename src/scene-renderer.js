// Scene Renderer for RuFas - Creates isometric 3D farm visualization
class SceneRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.objects = [];
        this.animationFrame = null;

        // Isometric projection constants
        this.iso = {
            angle: Math.PI / 6, // 30 degrees
            scale: 1
        };

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
    }

    // Convert 3D coordinates to 2D isometric
    toIso(x, y, z) {
        const isoX = (x - y) * Math.cos(this.iso.angle);
        const isoY = (x + y) * Math.sin(this.iso.angle) - z;
        return {
            x: this.centerX + isoX,
            y: this.centerY + isoY
        };
    }

    // Draw a cube (building, container, etc.)
    drawCube(x, y, z, width, height, depth, colors) {
        const { top = '#90CAF9', left = '#64B5F6', right = '#42A5F5' } = colors;

        // Define the 8 vertices of the cube
        const vertices = [
            this.toIso(x, y, z),
            this.toIso(x + width, y, z),
            this.toIso(x + width, y + depth, z),
            this.toIso(x, y + depth, z),
            this.toIso(x, y, z + height),
            this.toIso(x + width, y, z + height),
            this.toIso(x + width, y + depth, z + height),
            this.toIso(x, y + depth, z + height)
        ];

        // Draw right face
        this.ctx.fillStyle = right;
        this.ctx.beginPath();
        this.ctx.moveTo(vertices[1].x, vertices[1].y);
        this.ctx.lineTo(vertices[2].x, vertices[2].y);
        this.ctx.lineTo(vertices[6].x, vertices[6].y);
        this.ctx.lineTo(vertices[5].x, vertices[5].y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(0,0,0,0.2)';
        this.ctx.stroke();

        // Draw left face
        this.ctx.fillStyle = left;
        this.ctx.beginPath();
        this.ctx.moveTo(vertices[0].x, vertices[0].y);
        this.ctx.lineTo(vertices[3].x, vertices[3].y);
        this.ctx.lineTo(vertices[7].x, vertices[7].y);
        this.ctx.lineTo(vertices[4].x, vertices[4].y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();

        // Draw top face
        this.ctx.fillStyle = top;
        this.ctx.beginPath();
        this.ctx.moveTo(vertices[4].x, vertices[4].y);
        this.ctx.lineTo(vertices[5].x, vertices[5].y);
        this.ctx.lineTo(vertices[6].x, vertices[6].y);
        this.ctx.lineTo(vertices[7].x, vertices[7].y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    // Draw a barn/building
    drawBarn(x, y, z, scale = 1) {
        const width = 80 * scale;
        const depth = 60 * scale;
        const height = 50 * scale;
        const roofHeight = 30 * scale;

        // Main building
        this.drawCube(x, y, z, width, height, depth, {
            top: '#C62828',
            left: '#B71C1C',
            right: '#D32F2F'
        });

        // Roof
        const p1 = this.toIso(x, y, z + height);
        const p2 = this.toIso(x + width, y, z + height);
        const p3 = this.toIso(x + width, y + depth, z + height);
        const p4 = this.toIso(x, y + depth, z + height);
        const peak1 = this.toIso(x + width / 2, y, z + height + roofHeight);
        const peak2 = this.toIso(x + width / 2, y + depth, z + height + roofHeight);

        // Front roof face
        this.ctx.fillStyle = '#8B4513';
        this.ctx.beginPath();
        this.ctx.moveTo(p1.x, p1.y);
        this.ctx.lineTo(peak1.x, peak1.y);
        this.ctx.lineTo(p2.x, p2.y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        this.ctx.stroke();

        // Right roof face
        this.ctx.fillStyle = '#A0522D';
        this.ctx.beginPath();
        this.ctx.moveTo(p2.x, p2.y);
        this.ctx.lineTo(peak1.x, peak1.y);
        this.ctx.lineTo(peak2.x, peak2.y);
        this.ctx.lineTo(p3.x, p3.y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    // Draw an animal (simplified)
    drawAnimal(x, y, z, type = 'cattle', scale = 1) {
        const size = 15 * scale;
        const colors = {
            cattle: { body: '#6D4C41', spots: '#4E342E' },
            pig: { body: '#F8BBD0', spots: '#F48FB1' },
            chicken: { body: '#FFFFFF', spots: '#FFC107' }
        };

        const color = colors[type] || colors.cattle;

        // Body
        this.drawCube(x, y, z, size, size * 0.8, size, {
            top: color.body,
            left: color.spots,
            right: color.body
        });

        // Head
        this.drawCube(x + size, y + size * 0.3, z + size * 0.4, size * 0.6, size * 0.6, size * 0.6, {
            top: color.body,
            left: color.body,
            right: color.spots
        });
    }

    // Draw a tree
    drawTree(x, y, z, scale = 1) {
        const trunkWidth = 8 * scale;
        const trunkHeight = 25 * scale;
        const foliageSize = 25 * scale;

        // Trunk
        this.drawCube(x, y, z, trunkWidth, trunkHeight, trunkWidth, {
            top: '#6D4C41',
            left: '#5D4037',
            right: '#4E342E'
        });

        // Foliage (as a cube for simplicity)
        this.drawCube(
            x - foliageSize / 2 + trunkWidth / 2,
            y - foliageSize / 2 + trunkWidth / 2,
            z + trunkHeight,
            foliageSize,
            foliageSize,
            foliageSize,
            {
                top: '#66BB6A',
                left: '#4CAF50',
                right: '#43A047'
            }
        );
    }

    // Draw a crop field
    drawField(x, y, z, width, depth, cropType = 'cassava') {
        const colors = {
            cassava: '#FDD835',
            rice: '#9CCC65',
            corn: '#FFB300'
        };

        const color = colors[cropType] || colors.cassava;

        // Ground
        this.drawCube(x, y, z, width, 2, depth, {
            top: '#8D6E63',
            left: '#6D4C41',
            right: '#5D4037'
        });

        // Crops (simple representation)
        const cropSpacing = 15;
        for (let cx = x + 10; cx < x + width - 10; cx += cropSpacing) {
            for (let cy = y + 10; cy < y + depth - 10; cy += cropSpacing) {
                const p = this.toIso(cx, cy, z + 2);
                this.ctx.fillStyle = color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }
    }

    // Draw a fence pen
    drawPen(x, y, z, width, depth) {
        const fenceHeight = 15;
        const postSize = 3;

        // Draw fence posts
        const posts = [
            [x, y],
            [x + width, y],
            [x + width, y + depth],
            [x, y + depth]
        ];

        posts.forEach(([px, py]) => {
            this.drawCube(px, py, z, postSize, fenceHeight, postSize, {
                top: '#8D6E63',
                left: '#6D4C41',
                right: '#5D4037'
            });
        });

        // Draw fence lines
        this.ctx.strokeStyle = '#8D6E63';
        this.ctx.lineWidth = 2;

        for (let h = 5; h < fenceHeight; h += 5) {
            const corners = posts.map(([px, py]) => this.toIso(px, py, z + h));
            this.ctx.beginPath();
            this.ctx.moveTo(corners[0].x, corners[0].y);
            corners.forEach(corner => this.ctx.lineTo(corner.x, corner.y));
            this.ctx.closePath();
            this.ctx.stroke();
        }
    }

    // Draw a silo/storage
    drawSilo(x, y, z, scale = 1) {
        const radius = 20 * scale;
        const height = 60 * scale;

        this.drawCube(x, y, z, radius * 2, height, radius * 2, {
            top: '#BDBDBD',
            left: '#9E9E9E',
            right: '#757575'
        });

        // Top cap
        this.drawCube(x - 5, y - 5, z + height, radius * 2 + 10, 8, radius * 2 + 10, {
            top: '#E0E0E0',
            left: '#BDBDBD',
            right: '#9E9E9E'
        });
    }

    // Draw a tractor/vehicle
    drawTractor(x, y, z, scale = 1) {
        const width = 30 * scale;
        const height = 20 * scale;
        const depth = 20 * scale;

        // Body
        this.drawCube(x, y, z, width, height, depth, {
            top: '#FDD835',
            left: '#FBC02D',
            right: '#F9A825'
        });

        // Cabin
        this.drawCube(x + width * 0.3, y + depth * 0.2, z + height, width * 0.5, height * 0.6, depth * 0.6, {
            top: '#FFE082',
            left: '#FDD835',
            right: '#FBC02D'
        });

        // Wheels (simple circles)
        const wheel1 = this.toIso(x + 5, y + depth / 2, z - 5);
        const wheel2 = this.toIso(x + width - 5, y + depth / 2, z - 5);

        this.ctx.fillStyle = '#424242';
        [wheel1, wheel2].forEach(wheel => {
            this.ctx.beginPath();
            this.ctx.arc(wheel.x, wheel.y, 8 * scale, 0, Math.PI * 2);
            this.ctx.fill();
        });
    }

    // Clear and redraw the entire scene
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // Render all objects
    render() {
        this.clear();

        // Sort objects by depth for proper rendering
        this.objects.sort((a, b) => {
            const depthA = a.x + a.y + a.z;
            const depthB = b.x + b.y + b.z;
            return depthA - depthB;
        });

        // Render each object
        this.objects.forEach(obj => {
            switch (obj.type) {
                case 'barn':
                    this.drawBarn(obj.x, obj.y, obj.z, obj.scale);
                    break;
                case 'animal':
                    this.drawAnimal(obj.x, obj.y, obj.z, obj.animalType, obj.scale);
                    break;
                case 'tree':
                    this.drawTree(obj.x, obj.y, obj.z, obj.scale);
                    break;
                case 'field':
                    this.drawField(obj.x, obj.y, obj.z, obj.width, obj.depth, obj.cropType);
                    break;
                case 'pen':
                    this.drawPen(obj.x, obj.y, obj.z, obj.width, obj.depth);
                    break;
                case 'silo':
                    this.drawSilo(obj.x, obj.y, obj.z, obj.scale);
                    break;
                case 'tractor':
                    this.drawTractor(obj.x, obj.y, obj.z, obj.scale);
                    break;
            }
        });
    }

    // Add an object to the scene
    addObject(object) {
        this.objects.push(object);
    }

    // Clear all objects
    clearObjects() {
        this.objects = [];
    }

    // Start animation loop
    startAnimation() {
        const animate = () => {
            this.render();
            this.animationFrame = requestAnimationFrame(animate);
        };
        animate();
    }

    // Stop animation
    stopAnimation() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}
