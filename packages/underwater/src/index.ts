import { Scene, Vector3, MeshBuilder, StandardMaterial, Color3 } from "@babylonjs/core";
export { Food } from "./Food";

export class Stream {
  constructor(scene: Scene) {
    const ground = MeshBuilder.CreateGround("ground", { width: 40, height: 20 }, scene);
    const groundMaterial = new StandardMaterial("groundMat", scene);
    groundMaterial.diffuseColor = new Color3(0.5, 0.8, 0.5);
    ground.material = groundMaterial;
  }
}
