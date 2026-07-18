// ===============================
// IMPORTACIONES
// ===============================

import { EditorPanel } from "./ui/editor/editorPanel.js";
import { SceneManager } from "./three/SceneManager.js";
import { LeftPanel } from "./ui/sidebar/LeftPanel.js";
import { initLeftPanel } from "./ui/sidebar/initLeftPanel.js";

import { FloatingToolbar } from "./floating/FloatingToolbar.js";
import { FloatingViews } from "./floating/FloatingViews.js";
import { FloatingProperties } from "./floating/FloatingProperties.js";
import { initFloatingProperties } from "./floating/FloatingPropertiesLogic.js";
import { centerFloatingPanels } from "./floating/floatingManager.js";

import { FloatingWindow } from "./floating/FloatingWindow.js";


// ===============================
// FUNCIÓN PRINCIPAL DEL EDITOR
// ===============================

export function startApp() {

    // ===============================
    // CONTENEDOR PRINCIPAL
    // ===============================

    const app = document.querySelector("#app");

    app.innerHTML = "";

    app.append(
        EditorPanel()
    );

    // ===============================
    // THREE.JS
    // ===============================

    const canvas = document.getElementById("threeCanvas");

    new SceneManager(canvas);

    // ===============================
    // PANEL IZQUIERDO
    // ===============================

    LeftPanel();

    initLeftPanel();

    // ===============================
    // FLOATING TOOLBAR
    // ===============================

    document
        .getElementById("floatingToolbarContainer")
        .insertAdjacentHTML(
            "beforeend",
            FloatingToolbar()
        );

    // ===============================
    // FLOATING VIEWS
    // ===============================

    document
        .getElementById("floatingViewsContainer")
        .insertAdjacentHTML(
            "beforeend",
            FloatingViews()
        );

    // ===============================
    // FLOATING PROPERTIES
    // ===============================

    document
        .getElementById("floatingPropertiesContainer")
        .insertAdjacentHTML(
            "beforeend",
            FloatingProperties()
        );

    initFloatingProperties();

    // ===============================
    // ACTIVAR VENTANAS FLOTANTES
    // ===============================

    new FloatingWindow("floatingToolbar");

    new FloatingWindow("floatingViews");

    new FloatingWindow("floatingProperties");

    // ===============================
    // POSICIÓN INICIAL
    // ===============================

    centerFloatingPanels();

}