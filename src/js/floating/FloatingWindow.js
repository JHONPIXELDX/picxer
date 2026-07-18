/*==========================================
CONFIGURACIÓN
==========================================*/

import {
    saveFloatingPosition,
    loadFloatingPosition
} from "./floatingPanelStorage.js";

const SNAP_DISTANCE = 12;
const SAFE = 10; // antes estaba definida solo DENTRO de move(), por eso snapToBorders() la rompía

export class FloatingWindow {

    static z = 1000;

    constructor(id) {

        this.box = document.getElementById(id);

        if (!this.box) return;

        this.header = this.box.querySelector(".floating-header");
        this.toggle = this.box.querySelector(".floating-toggle");

        this.drag = false;

        this.offsetX = 0;
        this.offsetY = 0;

        this.workspace = document.getElementById("editorWorkspace");

        this.restorePosition();

        this.createSnapLines();

        this.events();

        this.box.style.zIndex = ++FloatingWindow.z;

    }

    /*==========================================
    SNAP LINES
    ==========================================*/

    createSnapLines() {

        this.topLine = document.createElement("div");
        this.bottomLine = document.createElement("div");
        this.leftLine = document.createElement("div");
        this.rightLine = document.createElement("div");

        this.topLine.className = "snap-line horizontal";
        this.bottomLine.className = "snap-line horizontal";

        this.leftLine.className = "snap-line vertical";
        this.rightLine.className = "snap-line vertical";

        this.topLine.style.top = "0";
        this.topLine.style.left = "0";

        this.bottomLine.style.bottom = "0";
        this.bottomLine.style.left = "0";

        this.leftLine.style.left = "0";
        this.leftLine.style.top = "0";

        this.rightLine.style.right = "0";
        this.rightLine.style.top = "0";

        this.workspace.append(

            this.topLine,
            this.bottomLine,
            this.leftLine,
            this.rightLine

        );

    }

    /*==========================================
    EFECTO SNAP
    ==========================================*/

    playSnapFX(side) {

        clearTimeout(this.snapTimer);

        this.snapTimer = setTimeout(() => {

            this.box.classList.remove("snap-bounce");

            void this.box.offsetWidth;

            this.box.classList.add("snap-bounce");

            let line = null;

            switch (side) {

                case "top":
                    line = this.topLine;
                    break;

                case "bottom":
                    line = this.bottomLine;
                    break;

                case "left":
                    line = this.leftLine;
                    break;

                case "right":
                    line = this.rightLine;
                    break;

            }

            if (!line) return;

            line.classList.remove("show");

            void line.offsetWidth;

            line.classList.add("show");

        }, 500);

    }

    /*==========================================
EVENTOS
==========================================*/

    events() {

        if (this.header) {

            this.header.addEventListener("mousedown", (e) => {

                if (e.target.closest(".floating-toggle")) return;

                e.preventDefault();

                this.drag = true;

                this.box.classList.add("dragging");

                this.workspaceRect = this.workspace.getBoundingClientRect();

                const rect = this.box.getBoundingClientRect();

                // Offset del cursor respecto al panel, en píxeles reales
                // de pantalla. NO se divide por ningún scale: el ancla de
                // la posición (left/top) se mueve 1:1 con la pantalla,
                // sin importar el transform:scale que tenga el panel.
                this.offsetX = e.clientX - rect.left;
                this.offsetY = e.clientY - rect.top;

                // Guardamos el tamaño visual UNA sola vez al empezar a
                // arrastrar, en vez de recalcularlo en cada mousemove.
                this.visualWidth = rect.width;
                this.visualHeight = rect.height;

                this.box.style.zIndex = ++FloatingWindow.z;

                document.addEventListener("mousemove", this.move);
                document.addEventListener("mouseup", this.up);

            });

        }

        this.box.addEventListener("mousedown", () => {

            this.box.style.zIndex = ++FloatingWindow.z;

            if (this.box.classList.contains("minimized")) {

                this.restore();

            }

        });

        if (this.toggle) {

            this.toggle.addEventListener("click", (e) => {

                e.stopPropagation();

                this.minimize();

            });

        }

    }

    /*==========================================
MOVER
==========================================*/

    move = (e) => {

        if (!this.drag) return;

        const visualWidth = this.visualWidth;
        const visualHeight = this.visualHeight;

        let x =
            e.clientX
            - this.workspaceRect.left
            - this.offsetX;

        let y =
            e.clientY
            - this.workspaceRect.top
            - this.offsetY;

        const maxX =
            this.workspace.clientWidth
            - visualWidth;

        const maxY =
            this.workspace.clientHeight
            - visualHeight;

        x = Math.max(0, Math.min(x, maxX));
        y = Math.max(0, Math.min(y, maxY));

        // antes: se calculaba "snap" pero nunca se usaba
        const snap = this.snapToBorders(
            x,
            y,
            visualWidth,
            visualHeight
        );

        x = snap.x;
        y = snap.y;

        x = Math.max(SAFE, Math.min(x, maxX));
        y = Math.max(SAFE, Math.min(y, maxY));

        // esto es lo que faltaba: aplicar la posición calculada a la caja
        this.box.style.left = x + "px";
        this.box.style.top = y + "px";

    }

    /*==========================================
    MOUSE UP
    ==========================================*/

    up = () => {

        if (!this.drag) return;

        this.drag = false;

        this.box.classList.remove("dragging");

        saveFloatingPosition(

            this.box.id,

            this.box.style.left,

            this.box.style.top

        );

        document.removeEventListener(
            "mousemove",
            this.move
        );

        document.removeEventListener(
            "mouseup",
            this.up
        );

    }

    /*==========================================
    RESTAURAR POSICIÓN
    ==========================================*/

    restorePosition() {

        const saved = loadFloatingPosition(this.box.id);

        if (saved) {

            this.box.style.left = saved.left;
            this.box.style.top = saved.top;

            this.restoreLeft = saved.left;
            this.restoreTop = saved.top;

            return;

        }

    }
    /*==========================================
SNAP MAGNÉTICO
==========================================*/

    snapToBorders(x, y, width, height) {

        const maxX = this.workspace.clientWidth - width;
        const maxY = this.workspace.clientHeight - height;

        if (x <= SNAP_DISTANCE) {

            x = SAFE;
            this.playSnapFX("left");

        }

        if (y <= SNAP_DISTANCE) {

            y = SAFE;
            this.playSnapFX("top");

        }

        if (Math.abs(x - maxX) <= SNAP_DISTANCE) {

            x = maxX;
            this.playSnapFX("right");

        }

        if (Math.abs(y - maxY) <= SNAP_DISTANCE) {

            y = maxY;
            this.playSnapFX("bottom");

        }

        return { x, y };

    }

    /*==========================================
    MINIMIZAR
    ==========================================*/

    minimize() {

        // Guardar posición actual
        this.restoreLeft = this.box.style.left;
        this.restoreTop = this.box.style.top;

        this.box.classList.add("minimized");

        switch (this.box.id) {

            case "floatingToolbar":

                this.box.style.left = "0px";
                this.box.style.top = "18px";
                break;

            case "floatingViews":

                this.box.style.left = "0px";
                this.box.style.top = "365px";
                break;

            case "floatingProperties":

                this.box.style.left = "10px";
                this.box.style.top = "455px";
                break;

        }

    }

    /*==========================================
    RESTAURAR
    ==========================================*/

    restore() {

        this.box.classList.remove("minimized");

        if (this.restoreLeft) {

            this.box.style.left = this.restoreLeft;
            this.box.style.top = this.restoreTop;

        }

    }

}