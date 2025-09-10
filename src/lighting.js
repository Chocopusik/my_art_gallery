//import { GUI } from "three/examples/jsm/libs/lil-gui.module.min.js";
import * as THREE from 'three';

export const setupLighting = (scene, paintings) => {
    //const gui = new GUI();
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // const ambientFolder = gui.addFolder("Ambient Light");
    // ambientFolder.add(ambientLight, "intensity", 0, 2);

    function createSpotlight(x, y, z, intensity, targetPosition) {
        const spotlight = new THREE.SpotLight(0xffffff, intensity);
        spotlight.position.set(x, y, z);
        spotlight.target.position.copy(targetPosition);
        spotlight.castShadow = true;
        spotlight.angle = Math.PI / 3;
        spotlight.penumbra = 1;
        spotlight.decay = 1.5;
        spotlight.distance = 40;
        spotlight.shadow.mapSize.width = 1024;
        spotlight.shadow.mapSize.height = 1024;

        // scene.add(spotlight);
        // scene.add(spotlight.target);

        // const folder = gui.addFolder(`Spotlight (${x}, ${y}, ${z})`);
        // folder.add(spotlight, "intensity", 0, 4);
        // folder.add(spotlight, "angle", 0, Math.PI / 2).name("Angle");
        // folder.add(spotlight, "penumbra", 0, 1).name("Penumbra");
        // folder.add(spotlight, "decay", 0, 2).name("Decay");
        // folder.add(spotlight, "distance", 0, 100).name("Distance");
        // folder.add(spotlight.position, "x", -50, 50);
        // folder.add(spotlight.position, "y", -50, 50);
        // folder.add(spotlight.position, "z", -50, 50);
        // folder.add(spotlight.target.position, "x", -50, 50);
        // folder.add(spotlight.target.position, "y", -50, 50);
        // folder.add(spotlight.target.position, "z", -50, 50);

        return spotlight;
    }

    const frontWallSpotlight = createSpotlight(0, 20, 10, 2, new THREE.Vector3(0, 2, -20));
    const backWallSpotlight = createSpotlight(0, 20, 10, 2, new THREE.Vector3(0, 2, 20));
    const leftWallSpotlight = createSpotlight(-10, 20, 0, 2, new THREE.Vector3(-20, 2, 0));
    const rightWallSpotlight = createSpotlight(-10, 20, 0, 2, new THREE.Vector3(20, 2, 0));
    // const statueSpotlight = createSpotlight(0, 10, 0, 0.948, new THREE.Vector3(0, -4.2, 0));
    // statueSpotlight.angle = 0.75084;
    // statueSpotlight.decay = 1;
    // statueSpotlight.penumbra = 1;
    // statueSpotlight.distance = 0;

    // const statueSpotlightFolder = gui.addFolder("Statue Light");
    // statueSpotlightFolder.add(statueSpotlight, "intensity", 0, 4);
    // statueSpotlightFolder
    //     .add(statueSpotlight, "angle", 0, Math.PI / 2)
    //     .name("Angle");
    // statueSpotlightFolder.add(statueSpotlight, "penumbra", 0, 1).name("Penumbra");
    // statueSpotlightFolder.add(statueSpotlight, "decay", 0, 2).name("Decay");
    scene.add(frontWallSpotlight,backWallSpotlight,leftWallSpotlight,rightWallSpotlight);
    scene.add(frontWallSpotlight.target,backWallSpotlight.target,leftWallSpotlight.target,rightWallSpotlight.target);
}