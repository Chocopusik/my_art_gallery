import * as THREE from 'three';

export const createFloor = (scene) => {
    //const textureLoader = new THREE.TextureLoader();
        if (!scene || !scene.add) {
        console.error('Invalid scene parameter:', scene);
        throw new Error('Scene is not defined or invalid');
    }
    const floorTexture = new THREE.TextureLoader().load('images/floor.jpg');
    floorTexture.wrapS = THREE.RepeatWrapping;
    floorTexture.wrapT = THREE.RepeatWrapping;
    floorTexture.repeat.set(20, 20);

    const planeGeometry = new THREE.PlaneGeometry(50, 50);
    const planeMaterial = new THREE.MeshBasicMaterial({ map: floorTexture, side: THREE.DoubleSide });
    const floor = new THREE.Mesh(planeGeometry, planeMaterial);
    floor.rotation.x = Math.PI / 2;
    floor.position.y = -Math.PI;
    scene.add(floor);
    return floor;
}