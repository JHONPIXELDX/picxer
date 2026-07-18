import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export class Loader{

    constructor(scene){

        this.scene = scene;

        this.loader = new GLTFLoader();

        this.currentModel = null;

    }

    load(url){

        if(this.currentModel){

            this.scene.remove(this.currentModel);

        }

        this.loader.load(

            url,

            (gltf)=>{

                this.currentModel = gltf.scene;

                this.currentModel.position.set(0,0,0);

                this.currentModel.scale.set(1,1,1);

                this.currentModel.traverse(obj=>{

                    if(obj.isMesh){

                        obj.castShadow = true;

                        obj.receiveShadow = true;

                    }

                });

                this.scene.add(this.currentModel);

            }

        );

    }

}