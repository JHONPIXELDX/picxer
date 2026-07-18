/*==========================================
GUARDAR POSICIÓN
==========================================*/

export function saveFloatingPosition(id, left, top){

    localStorage.setItem(`${id}-left`, left);
    localStorage.setItem(`${id}-top`, top);

}

/*==========================================
CARGAR POSICIÓN
==========================================*/

export function loadFloatingPosition(id){

    const left = localStorage.getItem(`${id}-left`);
    const top  = localStorage.getItem(`${id}-top`);

    if(left === null || top === null){
        return null;
    }

    return {
        left,
        top
    };

}

/*==========================================
BORRAR POSICIÓN
==========================================*/

export function clearFloatingPosition(id){

    localStorage.removeItem(`${id}-left`);
    localStorage.removeItem(`${id}-top`);

}