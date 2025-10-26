import { HelixCurve } from "three/examples/jsm/curves/CurveExtras.js"
import { sizesStore } from "./Store"


export default class Resize{
    constructor(){

        // this.setState=this.sizesStore.setState
        const {setState} = sizesStore
        window.addEventListener("resize",() =>{
           setState({
            width:window.innerWidth,
            height:window.innerHeight,
            pixelRatio:Math.min(window.devicePixelRatio,2)
           })
        })
    }
}