export function EditorPanel() {

    const panel = document.createElement("section");

    panel.className = "workspace";

    panel.innerHTML = `

        <!-- =========================
             PANEL IZQUIERDO
        ========================== -->
        <aside id="leftPanel"></aside>


        <!-- =========================
             PANEL CENTRAL
        ========================== -->
        <section id="centerPanel">

            <!-- =========================
                 BARRA SUPERIOR
            ========================== -->

            <div class="editor-toolbar">

                <div class="toolbar-group">

                    <button class="toolbar-btn active">
                        <i class="fa-solid fa-shirt"></i>
                        <span>Producto</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-rotate-left"></i>
                        <span>Deshacer</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-rotate-right"></i>
                        <span>Rehacer</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-regular fa-copy"></i>
                        <span>Duplicar</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-regular fa-trash-can"></i>
                        <span>Eliminar</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-align-center"></i>
                        <span>Alinear</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-layer-group"></i>
                        <span>Capas</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-grip-lines"></i>
                        <span>Guías</span>
                    </button>

                    <button class="toolbar-btn">
                        <i class="fa-solid fa-border-all"></i>
                        <span>Rejilla</span>
                    </button>

                </div>

                <div class="toolbar-actions">

                    <button class="toolbar-btn view">
                        <i class="fa-solid fa-eye"></i>
                    </button>

                    <button class="save-btn">
                        GUARDAR
                    </button>

                </div>

            </div>


            <!-- =========================
                 WORKSPACE DEL EDITOR
            ========================== -->

            <div id="editorWorkspace" class="canvas-area">

                <!-- Canvas Three.js -->
                <canvas id="threeCanvas"></canvas>

                <!-- Canvas Fabric.js -->
                <canvas id="fabricCanvas"></canvas>

                <!-- Floating Toolbar -->
                <div id="floatingToolbarContainer"></div>

                <!-- Floating Views -->
                <div id="floatingViewsContainer"></div>

                <!-- Floating Properties -->
                <div id="floatingPropertiesContainer"></div>

            </div>

        </section>


        <!-- =========================
             PANEL DERECHO
        ========================== -->

        <aside id="rightPanel"></aside>


        <!-- =========================
             PANEL INFERIOR
        ========================== -->

        <section id="bottomPanel"></section>

    `;

    return panel;

}