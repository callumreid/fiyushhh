import { Scene, Vector3, MeshBuilder, StandardMaterial, Color3, Mesh } from "@babylonjs/core";

export class Fish {
  private mesh: Mesh;
  private size = 1;

  constructor(scene: Scene) {
    this.mesh = MeshBuilder.CreateSphere("fish", { diameter: this.size * 0.5 }, scene);
    this.mesh.position = new Vector3(0, 1, 0);

    const material = new StandardMaterial("fishMat", scene);
    material.diffuseColor = new Color3(1, 0.5, 0);
    this.mesh.material = material;
  }

  public grow() {
    this.size += 0.1;
    this.mesh.scaling.x = this.size;
    this.mesh.scaling.y = this.size;
    this.mesh.scaling.z = this.size;
  }

  public getMesh() {
    return this.mesh;
  }

  public getSize() {
    return this.size;
  }
}
