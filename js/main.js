import * as THREE from 'three';
import { setupRendering } from '../src/renderer';
import { scene,setupScene } from '../src/scene';
import { createWalls } from '../src/createWalls';
import { createFloor } from '../src/createFloor';
import { setupLighting } from '../src/lighting';
import { createBoundingBoxes } from '../src/boundingBoxes';
import { createCeiling } from '../src/ceiling';
import { addObjectsToScene } from '../src/addObjects';
import { createPaintings } from '../src/createPaintings';
import { setupButton } from '../src/playButton';
import { setupEventListener } from '../src/setupEventListener';

const {camera, controls, renderer} = setupScene();
const textureLoader = new THREE.TextureLoader().load();

const floor = createFloor(scene);
const ceiling = createCeiling(scene,textureLoader);
const walls = createWalls(scene,textureLoader);
const paintings = createPaintings(scene);
//const light = setupLighting(scene,paintings);

createBoundingBoxes(walls);
createBoundingBoxes(paintings);

addObjectsToScene(scene,paintings);

setupButton(controls);
setupEventListener(controls);

// for (let i = 0; i < wallGroup.children.lenght; i++) {
//     wallGroup.children[i].BBox = new THREE.Box3();
//     wallGroup.children[i].BBox.setFromObject(wallGroup.children[i]);
// }
//document.addEventListener("keydown", onKeyDown, false);

// renderer.shadowMap.enabled = false;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// floor.receiveShadow = true;
// rightWall.receiveShadow = true;
// leftWall.receiveShadow = true;
// frontWall.receiveShadow = true;
// backWall.receiveShadow = true;
// ceiling.receiveShadow = true;

// function creatPainting(imageurl, width, height, position) {
//     const textureLoader = new THREE.TextureLoader();
//     const paintingTexture = textureLoader.load(imageurl);
//     const paintingMaterial = new THREE.MeshBasicMaterial({ map: paintingTexture });
//     const paintingGeometry = new THREE.PlaneGeometry(width, height);
//     const painting = new THREE.Mesh(paintingGeometry, paintingMaterial);
//     painting.position.set(position.x, position.y, position.z);
//     return painting;
// }

// const paint1 = creatPainting("images/1.jpg", 8, 6, new THREE.Vector3(-10, 3, -19.99));
// const paint2 = creatPainting("images/2.jpg", 7, 6, new THREE.Vector3(0, 3, -19.99));
// const paint3 = creatPainting("images/3.jpg", 7, 6, new THREE.Vector3(10, 3, -19.99));
// const paint4 = creatPainting("images/4.jpg", 7, 6, new THREE.Vector3(-19.99, 3, -10));
// paint4.rotation.y = Math.PI / 2;
// const paint5 = creatPainting("images/5.jpg", 7, 6, new THREE.Vector3(-19.99, 3, 0));
// paint5.rotation.y = Math.PI / 2;
// const paint6 = creatPainting("images/6.jpg", 7, 6, new THREE.Vector3(-19.99, 3, 10));
// paint6.rotation.y = Math.PI / 2;
// scene.add(paint1, paint2, paint3, paint4, paint5, paint6);


// function onKeyDown(event) {
//     let keycode = event.which;

//     if (keycode == 39 || keycode == 68) {
//         controls.moveRight(0.08);
//     }
//     else if (keycode == 37 || keycode == 65) {
//         controls.moveRight(-0.08);
//     }
//     if (keycode == 38 || keycode == 87) {
//         controls.moveForward(0.08);
//     }
//     if (keycode == 40 || keycode == 83) {
//         controls.moveForward(-0.08);
//     }
// }

setupRendering(scene, camera, renderer, paintings, walls, controls);
