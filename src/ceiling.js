import * as THREE from 'three';

export const createCeiling = (scene, textureLoader) => {
    const ceilingTexture = new THREE.TextureLoader().load('images/ceilingtexture.jpg');
    const ceilingGeometry = new THREE.PlaneGeometry(50, 50);
    const ceilingMaterial = new THREE.MeshBasicMaterial({ map: ceilingTexture });
    const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = 10;
    scene.add(ceiling);
};