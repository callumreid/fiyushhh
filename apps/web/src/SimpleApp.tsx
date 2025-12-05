import React, { useEffect, useRef, useState } from 'react';
import { Engine, Scene, FreeCamera, Vector3, HemisphericLight, ActionManager, ExecuteCodeAction } from '@babylonjs/core';
import { Fish } from '@lunchtime-smash/fish';
import { Stream, Food } from '@lunchtime-smash/underwater';

const SimpleApp: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<Engine | null>(null);
  const [fps, setFps] = useState(0);
  const [fishSize, setFishSize] = useState(0);

  useEffect(() => {
    if (!canvasRef.current) return;

    const engine = new Engine(canvasRef.current, true, {
      preserveDrawingBuffer: true,
      stencil: true,
      antialias: true,
    });
    engineRef.current = engine;

    const scene = new Scene(engine);

    const camera = new FreeCamera('camera1', new Vector3(0, 5, -10), scene);
    camera.setTarget(Vector3.Zero());

    const light = new HemisphericLight('light1', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

    new Stream(scene);

    const fish = new Fish(scene);
    const foods: Food[] = [];
    for (let i = 0; i < 10; i++) {
      foods.push(new Food(scene, new Vector3(Math.random() * 20 - 10, 1, Math.random() * 10 - 5)));
    }

    const inputMap: { [key: string]: boolean } = {};
    scene.actionManager = new ActionManager(scene);
    scene.actionManager.registerAction(
      new ExecuteCodeAction(ActionManager.OnKeyDownTrigger, (evt) => {
        inputMap[evt.sourceEvent.key] = evt.sourceEvent.type === 'keydown';
      })
    );
    scene.actionManager.registerAction(
      new ExecuteCodeAction(ActionManager.OnKeyUpTrigger, (evt) => {
        inputMap[evt.sourceEvent.key] = evt.sourceEvent.type === 'keydown';
      })
    );

    engine.runRenderLoop(() => {
      if (inputMap['w']) {
        fish.getMesh().position.z += 0.1;
      }
      if (inputMap['s']) {
        fish.getMesh().position.z -= 0.1;
      }
      if (inputMap['a']) {
        fish.getMesh().position.x -= 0.1;
      }
      if (inputMap['d']) {
        fish.getMesh().position.x += 0.1;
      }

      foods.forEach((food, index) => {
        if (fish.getMesh().intersectsMesh(food.getMesh(), false)) {
          fish.grow();
          food.getMesh().dispose();
          foods.splice(index, 1);
        }
      });
      setFishSize(fish.getSize());
      scene.render();
      setFps(Math.round(engine.getFps()));
    });

    const handleResize = () => {
      engine.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      engine.dispose();
    };
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', background: '#87CEEB' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
      <div style={{
        position: 'absolute',
        top: '10px',
        left: '10px',
        background: 'rgba(0, 0, 0, 0.7)',
        color: 'white',
        padding: '8px 12px',
        borderRadius: '4px',
        fontFamily: 'monospace',
        fontSize: '12px',
        zIndex: 1000,
      }}>
        FPS: {fps} | Size: {fishSize.toFixed(2)}
      </div>
    </div>
  );
};

export default SimpleApp;
