export const hideMenu=()=> {
    const menu = document.getElementById("menu");
    menu.style.display = 'none';
}
export const showMenu=()=> {
    const menu = document.getElementById("menu");
    menu.style.display = 'block';
}

export const startXP=(controls)=> {
    controls.lock();
    hideMenu();
}

export const setupButton=(controls)=>{
    const playButton = document.getElementById("play_button");
playButton.addEventListener('click', ()=>startXP(controls));
}

