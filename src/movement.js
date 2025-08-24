import * as THREE from 'three';

export const keyPressed = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    w: false,
    a: false,
    s: false,
    d: false

};

export const updateMovement = (delta, controls, camera, walls) => {
    const speed = 5 * delta;
    const preposition = camera.position.clone();

    if (keyPressed.ArrowRight || keyPressed.d) {
        controls.moveRight(speed);
    }
    else if (keyPressed.ArrowLeft || keyPressed.a) {
        controls.moveRight(-speed);
    }
    else if (keyPressed.ArrowUp || keyPressed.w) {
        controls.moveForward(speed);
    }
    else if (keyPressed.ArrowDown || keyPressed.s) {
        controls.moveForward(-speed);
    }
    if (checkCollision(camera,walls)) {
        camera.position.copy(preposition);
    }
};

export const checkCollision = (camera, walls) =>{
        const playerBox = new THREE.Box3();
        const cameraPosition = new THREE.Vector3();
        camera.getWorldPosition(cameraPosition);
        playerBox.setFromCenterAndSize(cameraPosition, new THREE.Vector3(1, 1, 1));
    
        for (let i = 0; i < walls.children.lenght; i++) {
            const wall = walls.children[i];
            if (playerBox.intersectsBox(wall.BoundingBox)) {
                return true
            }
        }
        return false;
};