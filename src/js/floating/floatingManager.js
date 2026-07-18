/*==================================================
PIXER DX
FLOATING MANAGER
==================================================*/

import { loadFloatingPosition } from "./floatingPanelStorage.js";

export function centerFloatingPanels() {

    requestAnimationFrame(() => {

        const editor = document.getElementById("editorWorkspace");

        if (!editor) return;

        const toolbar = document.getElementById("floatingToolbar");
        const views = document.getElementById("floatingViews");
        const properties = document.getElementById("floatingProperties");

        if (!toolbar || !views || !properties) return;

        /*==========================================
        SI YA EXISTE POSICIÓN GUARDADA
        ==========================================*/

        const toolbarSaved = loadFloatingPosition("floatingToolbar");
        const viewsSaved = loadFloatingPosition("floatingViews");
        const propertiesSaved = loadFloatingPosition("floatingProperties");

        if (toolbarSaved && viewsSaved && propertiesSaved) {
            return;
        }

        const width = editor.clientWidth;
        const height = editor.clientHeight;

        /*==========================================
        TOOLBAR
        ==========================================*/

        toolbar.style.left = "2px";
        toolbar.style.top = "2px";

        /*==========================================
        PROPERTIES
        ==========================================*/

        const propWidth = properties.offsetWidth;
        const propHeight = properties.offsetHeight;

        // CENTRADO HORIZONTAL
        const propLeft = Math.round((width - propWidth) / 2);

        // DISTANCIA DESDE ABAJO
        const propTop = height - propHeight - 0;

        properties.style.left = `${propLeft}px`;
        properties.style.top = `${propTop}px`;

        /*==========================================
        VIEWS
        ==========================================*/

        const viewsWidth = views.offsetWidth;
        const viewsHeight = views.offsetHeight;

        // CENTRAR SOBRE PROPERTIES
        const viewsLeft = Math.round(
            propLeft + ((propWidth - viewsWidth) / 2)
        );

        // SEPARACIÓN ENTRE VIEWS Y PROPERTIES
        const viewsTop = propTop - viewsHeight - 2;

        views.style.left = `${viewsLeft}px`;
        views.style.top = `${viewsTop}px`;

    });

}