/**
 * BlochSphereController
 * 3D Bloch sphere visualization using Three.js
 */
class BlochSphereController {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!canvas) {
            console.error('Canvas element not found:', canvasId);
            return;
        }

        // Three.js setup
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.canvas.clientWidth / this.canvas.clientHeight,
            0.1,
            1000
        );
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: this.canvas, 
            antialias: true, 
            alpha: true 
        });

        this.camera.position.z = 2.5;
        this.renderer.setSize(this.canvas.clientWidth, this.canvas.clientHeight);
        this.renderer.setClearColor(0xf0f4f8, 1);

        // State
        this.theta = Math.PI / 2;
        this.phi = 0;
        this.autoRotate = false;
        this.animationId = null;

        // Create Bloch sphere elements
        this.createBlochSphere();
        this.createStateVector();
        this.createAxes();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());

        // Start animation loop
        this.animate();
    }

    /**
     * Create the Bloch sphere (wireframe)
     */
    createBlochSphere() {
        const geometry = new THREE.IcosahedronGeometry(1, 4);
        const material = new THREE.MeshBasicMaterial({
            color: 0xe0e0e0,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });

        this.sphere = new THREE.Mesh(geometry, material);
        this.scene.add(this.sphere);

        // Equator line
        const equatorGeometry = new THREE.BufferGeometry();
        const equatorPoints = [];
        for (let i = 0; i <= 64; i++) {
            const angle = (i / 64) * Math.PI * 2;
            equatorPoints.push(
                Math.cos(angle),
                0,
                Math.sin(angle)
            );
        }
        equatorGeometry.setAttribute('position', 
            new THREE.BufferAttribute(new Float32Array(equatorPoints), 3));
        const equatorMaterial = new THREE.LineBasicMaterial({ 
            color: 0xcccccc,
            opacity: 0.5,
            transparent: true
        });
        const equator = new THREE.Line(equatorGeometry, equatorMaterial);
        this.scene.add(equator);
    }

    /**
     * Create the state vector (arrow pointing to state on sphere)
     */
    createStateVector() {
        // Arrow geometry
        const arrowLength = 1.2;
        const arrowHeadLength = 0.2;
        const arrowHeadWidth = 0.15;

        const arrowGeometry = new THREE.BufferGeometry();
        const arrowPoints = [
            0, 0, 0, // Start
            0, 0, arrowLength // End (pointing up initially)
        ];
        arrowGeometry.setAttribute('position', 
            new THREE.BufferAttribute(new Float32Array(arrowPoints), 3));

        const arrowMaterial = new THREE.LineBasicMaterial({ color: 0xff6b6b, linewidth: 3 });
        this.stateVector = new THREE.Line(arrowGeometry, arrowMaterial);
        this.scene.add(this.stateVector);

        // Arrow head (cone)
        const headGeometry = new THREE.ConeGeometry(arrowHeadWidth, arrowHeadLength, 8);
        const headMaterial = new THREE.MeshBasicMaterial({ color: 0xff6b6b });
        this.arrowHead = new THREE.Mesh(headGeometry, headMaterial);
        this.arrowHead.position.z = arrowLength;
        this.scene.add(this.arrowHead);
    }

    /**
     * Create coordinate axes
     */
    createAxes() {
        const axisLength = 1.5;

        // X-axis (red)
        const xGeometry = new THREE.BufferGeometry();
        xGeometry.setAttribute('position', 
            new THREE.BufferAttribute(new Float32Array([0, 0, 0, axisLength, 0, 0]), 3));
        const xMaterial = new THREE.LineBasicMaterial({ color: 0xff0000 });
        const xAxis = new THREE.Line(xGeometry, xMaterial);
        this.scene.add(xAxis);

        // Y-axis (green)
        const yGeometry = new THREE.BufferGeometry();
        yGeometry.setAttribute('position', 
            new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0, axisLength, 0]), 3));
        const yMaterial = new THREE.LineBasicMaterial({ color: 0x00bb00 });
        const yAxis = new THREE.Line(yGeometry, yMaterial);
        this.scene.add(yAxis);

        // Z-axis (blue)
        const zGeometry = new THREE.BufferGeometry();
        zGeometry.setAttribute('position', 
            new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0, 0, axisLength]), 3));
        const zMaterial = new THREE.LineBasicMaterial({ color: 0x0066ff });
        const zAxis = new THREE.Line(zGeometry, zMaterial);
        this.scene.add(zAxis);

        // Labels would go here (using sprite text or canvas texture)
    }

    /**
     * Update state vector position based on theta and phi
     */
    updateStateVector() {
        // Convert spherical to Cartesian
        const x = Math.sin(this.theta) * Math.cos(this.phi);
        const y = Math.sin(this.theta) * Math.sin(this.phi);
        const z = Math.cos(this.theta);

        // Update vector line
        const positions = this.stateVector.geometry.attributes.position;
        positions.array[3] = x * 1.2; // End X
        positions.array[4] = y * 1.2; // End Y
        positions.array[5] = z * 1.2; // End Z
        positions.needsUpdate = true;

        // Update arrow head position
        this.arrowHead.position.set(x * 1.2, y * 1.2, z * 1.2);

        // Update arrow head direction to point along vector
        const direction = new THREE.Vector3(x, y, z);
        const up = new THREE.Vector3(0, 0, 1);
        this.arrowHead.lookAt(this.arrowHead.position.clone().add(direction));
    }

    /**
     * Set angles and update display
     * @param {number} thetaDeg - Polar angle in degrees (0-180)
     * @param {number} phiDeg - Azimuthal angle in degrees (0-360)
     */
    setAngles(thetaDeg, phiDeg) {
        this.theta = (thetaDeg * Math.PI) / 180;
        this.phi = (phiDeg * Math.PI) / 180;
        this.updateStateVector();
    }

    /**
     * Get current Bloch coordinates
     * @returns {object} { theta, phi, x, y, z }
     */
    getCoordinates() {
        const x = Math.sin(this.theta) * Math.cos(this.phi);
        const y = Math.sin(this.theta) * Math.sin(this.phi);
        const z = Math.cos(this.theta);

        return {
            theta: (this.theta * 180) / Math.PI,
            phi: (this.phi * 180) / Math.PI,
            x: x,
            y: y,
            z: z
        };
    }

    /**
     * Get state from Bloch coordinates
     * @returns {object} State information
     */
    getStateFromCoordinates() {
        const coords = this.getCoordinates();
        const theta = this.theta;
        const phi = this.phi;

        // Convert to amplitudes
        const alpha_real = Math.cos(theta / 2);
        const beta_real = Math.sin(theta / 2) * Math.cos(phi);
        const beta_imag = Math.sin(theta / 2) * Math.sin(phi);

        return {
            theta_deg: coords.theta,
            phi_deg: coords.phi,
            alpha: alpha_real,
            beta_real: beta_real,
            beta_imag: beta_imag,
            prob0: Math.pow(Math.cos(theta / 2), 2),
            prob1: Math.pow(Math.sin(theta / 2), 2)
        };
    }

    /**
     * Set state from amplitudes
     * @param {number} alpha - Real amplitude for |0⟩
     * @param {number} beta_real - Real part of |1⟩ amplitude
     * @param {number} beta_imag - Imaginary part of |1⟩ amplitude (optional, default 0)
     */
    setStateFromAmplitudes(alpha, beta_real, beta_imag = 0) {
        // Calculate theta and phi from amplitudes
        const betaMag = Math.sqrt(beta_real * beta_real + beta_imag * beta_imag);
        
        this.theta = 2 * Math.atan2(betaMag, alpha);
        this.phi = Math.atan2(beta_imag, beta_real);
        
        // Normalize to [0, 2π)
        if (this.phi < 0) this.phi += 2 * Math.PI;

        this.updateStateVector();
    }

    /**
     * Toggle auto-rotation
     */
    toggleAutoRotate() {
        this.autoRotate = !this.autoRotate;
        return this.autoRotate;
    }

    /**
     * Rotate camera around sphere
     * @param {number} deltaX - Change in X rotation
     * @param {number} deltaY - Change in Y rotation
     */
    rotateCamera(deltaX, deltaY) {
        // Implement mouse drag rotation if needed
        // This would update camera position
    }

    /**
     * Animation loop
     */
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());

        // Auto-rotate if enabled
        if (this.autoRotate) {
            this.sphere.rotation.x += 0.005;
            this.sphere.rotation.y += 0.01;
        }

        this.renderer.render(this.scene, this.camera);
    }

    /**
     * Handle window resize
     */
    onWindowResize() {
        if (!this.canvas) return;

        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    /**
     * Reset view
     */
    reset() {
        this.theta = Math.PI / 2;
        this.phi = 0;
        this.autoRotate = false;
        this.sphere.rotation.set(0, 0, 0);
        this.updateStateVector();
    }

    /**
     * Dispose of resources
     */
    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        this.renderer.dispose();
    }
}

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = BlochSphereController;
}
