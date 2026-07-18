import * as THREE from "three";
import { Loader } from "./Loader.js";
import { on } from "../core/events.js";

export class SceneManager {

    constructor(canvas){

        this.canvas = canvas;

        // ==========================
        // ESCENA
        // ==========================

        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x1a1d24);

        // ==========================
        // CÁMARA
        // ==========================

        this.camera = new THREE.PerspectiveCamera(
            45,
            canvas.clientWidth / canvas.clientHeight,
            0.1,
            1000
        );

        this.camera.position.set(0, 1.4, 3);

        // ==========================
        // RENDER
        // ==========================

        this.renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true
        });

        this.renderer.setPixelRatio(window.devicePixelRatio);

        this.renderer.setSize(
            canvas.clientWidth,
            canvas.clientHeight
        );

        this.renderer.shadowMap.enabled = true;

        // ==========================
        // LUCES
        // ==========================

        const ambient = new THREE.AmbientLight(0xffffff, 2);
        this.scene.add(ambient);

        const dir = new THREE.DirectionalLight(0xffffff, 3);

        dir.position.set(3, 5, 4);
        dir.castShadow = true;

        this.scene.add(dir);

        // ==========================
        // PISO
        // ==========================

        const floor = new THREE.Mesh(

            new THREE.PlaneGeometry(20,20),

            new THREE.MeshStandardMaterial({
                color:0x2d3138
            })

        );

        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;

        this.scene.add(floor);

        // ==========================
        // LOADER
        // ==========================

        this.loader = new Loader(this.scene);

        // Modelo inicial
        this.loader.load("/models/tshirt-picxerdx.glb");

        // Escuchar cambios de producto
        on("changeModel",(data)=>{

            this.loader.load(data.model);

        });

        // ==========================
        // RESIZE
        // ==========================

        window.addEventListener("resize",()=>this.resize());

        // ==========================
        // LOOP
        // ==========================

        this.animate();

    }

    resize(){

        this.camera.aspect =
            this.canvas.clientWidth / this.canvas.clientHeight;

        this.camera.updateProjectionMatrix();

        this.renderer.setSize(
            this.canvas.clientWidth,
            this.canvas.clientHeight
        );

    }

    animate = ()=>{

        requestAnimationFrame(this.animate);

        this.renderer.render(
            this.scene,
            this.camera
        );

    }

}