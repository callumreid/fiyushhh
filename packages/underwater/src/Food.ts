import { Scene, Vector3, MeshBuilder, StandardMaterial, Color3, Mesh } from "@babylonjs/core";

export class Food {
  private mesh: Mesh;

  constructor(scene: Scene, position: Vector3) {
    this.mesh = MeshBuilder.CreateSphere("food", { diameter: 0.2 }, scene);
    this.mesh.position = position;

    const material = new StandardMaterial("foodMat", scene);
    material.diffuseColor = new Color3(0, 1, 0);
    this.mesh.material = material;
  }

  public getMesh() {
    return this.mesh;
  }
}
