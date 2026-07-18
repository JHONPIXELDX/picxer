

export function FloatingProperties() {

    return `

<div id="floatingProperties" class="floating-properties">

    <!-- HEADER -->
       

    <div class="floating-properties-header floating-header">

        <div class="properties-tabs">

            <button class="prop-tab active">PICXER V26</button>

            <button class="prop-tab">GRÁFICOS</button>

            <button class="prop-tab">TEXTURAS</button>

            <button class="prop-tab">PATRONES</button>

            <button class="prop-tab">MIS ELEMENTOS</button>

        </div>

        <div class="properties-actions">

            <button class="floating-toggle">

                <i class="fa-solid fa-minus"></i>

            </button>

            <div class="properties-search">

                <i class="fa-solid fa-magnifying-glass"></i>

                <input
                    id="propertiesSearch"
                    type="text"
                    placeholder="Buscar diseños..."
                >

            </div>

        </div>

    </div>
     <div class="floating-properties-mini">

        <img
        src="/assets/logos/svg/picxer-logo-one.svg"
        alt="PICXER"
        >

    </div>

    <div class="properties-content">

        <div
            id="propertiesGrid"
            class="properties-grid">

        </div>

    </div>

</div>

`;

}