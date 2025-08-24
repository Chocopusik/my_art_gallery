import { keyPressed } from "./movement.js";
import { showMenu, hideMenu } from "./playButton.js";
//import { startAudio, stopAudio } from "./audioGuide.js";

let lockPointer = true;
let showMenuOnUnlock = false;

export const setupEventListener = (controls, camera, scene) => {
    document.addEventListener('keydown', (event) =>
        onKeyDown(event, controls),
        false
    );
    document.addEventListener('keyup', (event) =>
        onKeyUp(event, controls),
        false
    );
    controls.addEventListener('unlock', () => {
        if (showMenuOnUnlock) {
            showMenu();
        }
        showMenuOnUnlock = false;
    });
    //   document.getElementById("start_audio").addEventListener("click", startAudio);
    //   document.getElementById("stop_audio").addEventListener("click", stopAudio);
};

function togglePointerLock(controls) {
    if (lockPointer) {
        controls.lock();
    } else {
        showMenuOnUnlock = false;
        controls.unlock();
    }
    lockPointer = !lockPointer;
}

function onKeyDown(event, controls) {
    if (event.key in keyPressed) {
        keyPressed[event.key] = true;
    }
    if (event.key === "Escape" || event.key == "m") {
        showMenu();
        showMenuOnUnlock = true;
        controls.unlock();
        lockPointer = false;
    }
    if (event.key === "p") {
        controls.unlock();
        lockPointer = false;
    }
    if (event.key === "Enter" || event.key === "Return") {
        hideMenu();
        controls.lock();
        lockPointer = true;
    }
    if (event.key === " ") {
        togglePointerLock(controls);
    }
    //   if (event.key === "g") {
    //     startAudio();
    //   }

    //   if (event.key === "p") {
    //     stopAudio();
    //   }

    if (event.key === "r") {
        location.reload();
    }
}

function onKeyUp(event, controls) {
  if (event.key in keysPressed) {
    keyPressed[event.key] = false;
  }
}

document.getElementById("toggle-info").addEventListener("click", () => {
  document.getElementById("info-panel").classList.toggle("collapsed");
  document.getElementById("toggle-info").innerText = document
    .getElementById("info-panel")
    .classList.contains("collapsed")
    ? "Show"
    : "Hide";
});

document.getElementById("about_button").addEventListener("click", function () {
  document.getElementById("about-overlay").classList.add("show");
});

document.getElementById("close-about").addEventListener("click", function () {
  document.getElementById("about-overlay").classList.remove("show");
});