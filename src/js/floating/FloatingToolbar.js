export function FloatingToolbar() {

return `

<div id="floatingToolbar" class="floating-toolbar">

    <!-- HEADER -->
    <div class="toolbar-header floating-header">

        <div class="toolbar-dots">

            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>

        </div>

        <button id="minToolbar" class="floating-toggle">

            <i class="fa-solid fa-minus"></i>

        </button>

    </div>

    <!-- CUERPO -->

    <div class="toolbar-body">

        <!-- ICONO MINI -->

        <div class="toolbar-mini">

            <i class="fa-solid fa-bezier-curve"></i>

        </div>

        <!-- HERRAMIENTAS -->

        <button class="tool active">
            <i class="fa-solid fa-t"></i>
            <span>Texto</span>
        </button>

        <button class="tool">
            <i class="fa-regular fa-image"></i>
            <span>Imagen</span>
        </button>

        <button class="tool">
            <i class="fa-regular fa-star"></i>
            <span>Logo</span>
        </button>

        <button class="tool">
            <i class="fa-regular fa-square"></i>
            <span>Forma</span>
        </button>

        <button class="tool">
            <i class="fa-solid fa-wand-magic-sparkles"></i>
            <span>IA</span>
        </button>

        <button class="tool">
            <i class="fa-solid fa-sliders"></i>
            <span>Filtros</span>
        </button>

        <button class="tool">
            <i class="fa-solid fa-layer-group"></i>
            <span>Capas</span>
        </button>

    </div>

</div>

<div id="toolbarSnap"></div>

`;

}