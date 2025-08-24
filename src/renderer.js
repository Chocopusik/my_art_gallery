import * as THREE from 'three';
import { hide, display } from "./paintingInfo.js";
import { updateMovement } from './movement.js';

export const setupRendering = (scene, camera, renderer, paintings, walls, controls) => {
    const clock = new THREE.Clock();
    let render = function () {
        const delta = clock.getDelta();
        updateMovement(delta, controls, camera, walls);

        const distanceToThreshold = 8;
        let paintToShow;
        paintings.forEach((painting) => {
            const distanceToPaint = camera.position.distanceTo(painting.position);
            if (distanceToPaint < distanceToThreshold) {
                paintToShow = painting;
            }
        });
        if (paintToShow) {
            display(paintToShow.userData.info);
        }
        else {
            hide();
        }
        renderer.render(scene, camera);
        requestAnimationFrame(render);
    };
    render();
};