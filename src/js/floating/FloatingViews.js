export function FloatingViews(){

return `

<div id="floatingViews" class="floating-views">

    <!-- HEADER -->

    <div class="floating-views-header floating-header">

        <div class="floating-dots">

            <i></i>
            <i></i>
            <i></i>
            <i></i>
            <i></i>

        </div>

        <button class="floating-toggle">

            <i class="fa-solid fa-minus"></i>

        </button>

    </div>


    <!-- BODY -->

    <div class="floating-views-body">

        <button class="view-title">

            <i class="fa-regular fa-eye"></i>

            <span>VISTAS</span>

        </button>

        <div class="views-buttons">

            <button class="view-btn">

                <i class="fa-solid fa-shirt"></i>

                <span>Frente</span>

            </button>

            <button class="view-btn active">

                <i class="fa-solid fa-shirt"></i>

                <span>Espalda</span>

            </button>

            <button class="view-btn">

                <i class="fa-solid fa-shirt"></i>

                <span>Izquierda</span>

            </button>

            <button class="view-btn">

                <i class="fa-solid fa-shirt"></i>

                <span>Derecha</span>

            </button>

        </div>

    </div>

</div>

`;

}