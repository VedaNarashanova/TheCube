import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js'
import assetStore from './AssetStore.js'   // <-- include .js here

export default class AssetLoader {
  constructor() {
    this.assetStore = assetStore
    const state = this.assetStore.getState()
    this.assetsToLoad = state.assetsToLoad
    this.addLoadedAsset = state.addLoadedAsset
    this.instantiateLoaders()
    this.startLoading()
  }

  instantiateLoaders() {
    this.dracoLoader = new DRACOLoader()
    this.dracoLoader.setDecoderPath("/draco/")  // folder where draco decoder is located

    this.gltfLoader = new GLTFLoader()
    this.gltfLoader.setDRACOLoader(this.dracoLoader)

    this.textureLoader = new THREE.TextureLoader()
  }

  startLoading() {
    this.assetsToLoad.forEach((asset) => {
        if(asset.type==='texture'){
            this.textureLoader.load(asset.path, (loadedAsset) =>{
                this.addLoadedAsset(loadedAsset,asset.id)
            })
        }
        if(asset.type==='model'){
            this.gltfLoader.load(asset.path, (loadedAsset) =>{
                this.addLoadedAsset(loadedAsset,asset.id)
            })
        }
    });
  }
}
