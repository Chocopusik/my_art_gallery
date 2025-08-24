import * as THREE from 'three';

export function createWalls(scene, textureLoader) {
    const wallGroup = new THREE.Group();
    scene.add(wallGroup);

    const wallTexture = new THREE.TextureLoader().load('../images/walltexture.jpg');
    wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(50, 20, 0.001), new THREE.MeshBasicMaterial({ map: wallTexture }));
    frontWall.position.z = -20;
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(50, 20, 0.001), new THREE.MeshBasicMaterial({ map: wallTexture }));
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.x = -20;
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(50, 20, 0.001), new THREE.MeshBasicMaterial({ map: wallTexture }));
    rightWall.rotation.y = Math.PI / 2;
    rightWall.position.x = 20;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(50, 20, 0.001), new THREE.MeshBasicMaterial({ map: wallTexture }));
    backWall.position.z = 20;
    wallGroup.add(frontWall, leftWall, rightWall, backWall);

    return wallGroup;

}