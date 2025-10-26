import * as THREE from 'three'
import App from './App'
import { sizesStore } from '../Utils/Store'

export default class Renderer{
    constructor(){
        this.app=new App()
        this.canvas=this.app.canvas
        this.scene=this.app.scene
        this.camera=this.app.camera
        this.sizesStore=sizesStore
        this.sizes=this.sizesStore.getState()

        this.setInstance()
        this.setResizeListener()
    }

    setInstance(){
        this.renderer=new THREE.WebGLRenderer({
            canvas:this.canvas,
            antialias:true
        })
        this.renderer.setSize(this.sizes.width,this.sizes.height)
        this.renderer.setPixelRatio(this.sizes.pixelRatio)
    }

    setResizeListener(){
        this.sizesStore.subscribe((sizes) =>{
            // fix typo: use this.renderer
            this.renderer.setSize(sizes.width, sizes.height)
            this.renderer.setPixelRatio(sizes.pixelRatio)

            // update camera, not renderer
            this.camera.instance.updateProjectionMatrix()
        })
    }

    loop(){
        this.renderer.render(this.scene,this.camera.instance)
    }
}