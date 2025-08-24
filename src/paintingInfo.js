export const display = (info) =>{
    const infoelem = document.getElementById('painting-info');
    infoelem.innerHTML=`
    <h3>${info.title}</h3>
    <p>Artist: ${info.artist}</p>`;
    infoelem.classList.add('show');
}
export const hide = () => {
    const infoelem = document.getElementById('painting-info');
    infoelem.classList.remove('show');
}