
import * as THREE from "three";

export class Universe3DView {

    constructor(containerId) {
        this.container = document.getElementById(containerId);

        this.scene = null;
        this.camera = null;
        this.renderer = null;

        this.cards = [];
        this.jokers = [];
        this.clock = new THREE.Clock();
    }

    initialize() {

        if (!this.container) {
            console.error("No se encontro el contenedor 3D");
            return;
        }

        this.scene = new THREE.Scene();

        this.scene.background = new THREE.Color(0x171020);

        // CAMARA
        this.camera = new THREE.PerspectiveCamera(
            45,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            100
        );

        this.camera.position.set(0, 9, 11);
        this.camera.lookAt(0, 0, 0);

        // RENDERIZADOR
        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });

        this.renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

        this.renderer.setSize(
            this.container.clientWidth,
            this.container.clientHeight
        );

        this.renderer.shadowMap.enabled = true;

        this.container.appendChild(this.renderer.domElement);

        // ILUMINACION
        this.createLights();

        // MESA
        this.createTable();

        // CARTAS
        this.createCards();

        // COMODINES
        this.createJokers();

        // AJUSTAR TAMANO
        window.addEventListener("resize", () => {
            this.resize();
        });

        this.animate();
    }

    // ILUMINACION DE LA MESA
    createLights() {

        const ambientLight = new THREE.AmbientLight(
            0xffffff,
            2
        );

        this.scene.add(ambientLight);

        const mainLight = new THREE.DirectionalLight(
            0xffd6f5,
            3
        );

        mainLight.position.set(3, 8, 5);
        mainLight.castShadow = true;

        this.scene.add(mainLight);

        const purpleLight = new THREE.PointLight(
            0xa64dff,
            35,
            15
        );

        purpleLight.position.set(-5, 3, -3);

        this.scene.add(purpleLight);
    }

    // CONSTRUCCION DE LA MESA
    createTable() {

        // Base exterior
        const baseGeometry = new THREE.CylinderGeometry(
            6.5,
            6.5,
            0.6,
            64
        );

        const baseMaterial = new THREE.MeshStandardMaterial({
            color: 0x392047,
            metalness: 0.6,
            roughness: 0.3
        });

        const base = new THREE.Mesh(
            baseGeometry,
            baseMaterial
        );

        base.scale.x = 1.35;
        base.position.y = -0.35;
        base.receiveShadow = true;

        this.scene.add(base);

        // Superficie morada
        const tableGeometry = new THREE.CylinderGeometry(
            6.3,
            6.3,
            0.12,
            64
        );

        const tableMaterial = new THREE.MeshStandardMaterial({
            color: 0x542b70,
            roughness: 0.85,
            metalness: 0.05
        });

        const table = new THREE.Mesh(
            tableGeometry,
            tableMaterial
        );

        table.scale.x = 1.35;
        table.position.y = 0;
        table.receiveShadow = true;

        this.scene.add(table);

        // Borde dorado
        const borderGeometry = new THREE.TorusGeometry(
            6.35,
            0.12,
            16,
            100
        );

        const borderMaterial = new THREE.MeshStandardMaterial({
            color: 0xe4b84e,
            metalness: 0.8,
            roughness: 0.25
        });

        const border = new THREE.Mesh(
            borderGeometry,
            borderMaterial
        );

        border.rotation.x = Math.PI / 2;
        border.scale.x = 1.35;
        border.position.y = 0.08;

        this.scene.add(border);

        // Decoracion central
        const centerGeometry = new THREE.CircleGeometry(
            2.2,
            64
        );

        const centerMaterial = new THREE.MeshStandardMaterial({
            color: 0x713b8f,
            roughness: 0.8
        });

        const center = new THREE.Mesh(
            centerGeometry,
            centerMaterial
        );

        center.rotation.x = -Math.PI / 2;
        center.position.y = 0.07;

        this.scene.add(center);
    }

    // CREAR TEXTURA DE UNA CARTA
    createCardTexture(rank, suit, joker = false) {

        const canvas = document.createElement("canvas");

        canvas.width = 256;
        canvas.height = 384;

        const ctx = canvas.getContext("2d");

        // Fondo
        ctx.fillStyle = joker ? "#321c45" : "#fff8ed";

        ctx.fillRect(0, 0, 256, 384);

        // Borde
        ctx.strokeStyle = joker ? "#e8bd56" : "#c6a56a";
        ctx.lineWidth = 12;

        ctx.strokeRect(6, 6, 244, 372);

        // Valor
        ctx.fillStyle = joker ? "#ffd66b" : "#24202a";

        ctx.font = "bold 65px Arial";
        ctx.fillText(rank, 25, 85);

        // Palo o simbolo
        ctx.font = "bold 105px Arial";
        ctx.textAlign = "center";

        ctx.fillText(suit, 128, 245);

        // Nombre
        ctx.font = "bold 22px Arial";

        ctx.fillText(
            joker ? "JOKER" : "BALATRO",
            128,
            330
        );

        const texture = new THREE.CanvasTexture(canvas);

        return texture;
    }

    // CREAR UNA CARTA 3D
    createCard(rank, suit, position, joker = false) {

        const group = new THREE.Group();

        const width = joker ? 0.95 : 0.85;
        const height = joker ? 1.35 : 1.25;
        const depth = 0.06;

        // Volumen de la carta
        const geometry = new THREE.BoxGeometry(
            width,
            height,
            depth
        );

        const material = new THREE.MeshStandardMaterial({
            color: joker ? 0xe4bd58 : 0xffffff,
            roughness: 0.4,
            metalness: joker ? 0.5 : 0.1
        });

        const cardBody = new THREE.Mesh(
            geometry,
            material
        );

        group.add(cardBody);

        // Cara frontal
        const faceGeometry = new THREE.PlaneGeometry(
            width - 0.06,
            height - 0.06
        );

        const texture = this.createCardTexture(
            rank,
            suit,
            joker
        );

        const faceMaterial = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.6,
            side: THREE.DoubleSide
        });

        const face = new THREE.Mesh(
            faceGeometry,
            faceMaterial
        );

        face.position.z = depth / 2 + 0.002;

        group.add(face);

        // Colocar carta sobre la mesa
        group.rotation.x = -Math.PI / 2;

        group.position.set(
            position.x,
            0.18,
            position.z
        );

        group.rotation.z = position.rotation || 0;

        group.userData = {
            rank: rank,
            suit: suit,
            joker: joker
        };

        group.traverse((object) => {
            if (object.isMesh) {
                object.castShadow = true;
            }
        });

        this.scene.add(group);

        return group;
    }

    // CARTAS PRINCIPALES
    createCards() {

        const cards = [
            ["K", "♠"],
            ["3", "♦"],
            ["J", "♣"],
            ["9", "♥"],
            ["7", "♣"],
            ["3", "♣"],
            ["A", "♠"],
            ["8", "♥"]
        ];

        cards.forEach((card, index) => {

            const x = (index - 3.5) * 1.05;

            const position = {
                x: x,
                z: 0.8,
                rotation: (index - 3.5) * 0.035
            };

            const object = this.createCard(
                card[0],
                card[1],
                position
            );

            this.cards.push(object);
        });
    }

    // COMODINES
    createJokers() {

        const joker1 = this.createCard(
            "J",
            "★",
            {
                x: -3,
                z: -2.5,
                rotation: -0.12
            },
            true
        );

        const joker2 = this.createCard(
            "Q",
            "♦",
            {
                x: 3,
                z: -2.5,
                rotation: 0.12
            },
            true
        );

        this.jokers.push(joker1);
        this.jokers.push(joker2);
    }

    // ANIMACION
    animate() {

        requestAnimationFrame(() => this.animate());

        const time = this.clock.getElapsedTime();

        // Movimiento suave de las cartas
        this.cards.forEach((card, index) => {

            card.position.y =
                0.18 + Math.sin(time * 1.5 + index) * 0.025;

        });

        this.jokers.forEach((joker, index) => {

            joker.position.y =
                0.18 + Math.sin(time * 1.2 + index) * 0.04;

        });

        this.renderer.render(
            this.scene,
            this.camera
        );
    }

    // AJUSTAR CAMARA Y RENDERIZADOR
    resize() {

        if (!this.container || !this.camera || !this.renderer) {
            return;
        }

        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        if (width === 0 || height === 0) {
            return;
        }

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }
}
