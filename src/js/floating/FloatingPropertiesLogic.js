/*==================================================
BASES DE DATOS
==================================================*/

let designCollection = [];
let graphicCollection = [];
let textureCollection = [];
let patternCollection = [];
let userCollection = [];

let currentCollection = [];

/*==================================================
INICIALIZAR
==================================================*/

export async function initFloatingProperties() {

    await loadDatabase();

    currentCollection = designCollection;

    const grid = document.getElementById("propertiesGrid");
    const input = document.getElementById("propertiesSearch");

    if (!grid) return;

    render(currentCollection);

    /*==========================================
    CAMBIO DE PESTAÑAS
    ==========================================*/

    document.querySelectorAll(".prop-tab").forEach(tab => {

        tab.addEventListener("click", () => {

            document
                .querySelectorAll(".prop-tab")
                .forEach(t => t.classList.remove("active"));

            tab.classList.add("active");

            const title = tab.textContent.trim().toUpperCase();

            switch (title) {

                case "PICXER V26":
                    currentCollection = designCollection;
                    break;

                case "GRÁFICOS":
                    currentCollection = graphicCollection;
                    break;

                case "TEXTURAS":
                    currentCollection = textureCollection;
                    break;

                case "PATRONES":
                    currentCollection = patternCollection;
                    break;

                case "MIS ELEMENTOS":
                    currentCollection = userCollection;
                    break;

            }

            render(currentCollection, input.value);

        });

    });

    /*==========================================
    BUSCADOR
    ==========================================*/

    input.addEventListener("input", () => {

        render(currentCollection, input.value);

    });

}

/*==================================================
CARGAR BASES DE DATOS
==================================================*/

async function loadDatabase() {

    try {

        designCollection =
            await fetch("/database/designs.json")
                .then(r => r.json());

        console.log("✅ design OK");

        graphicCollection =
            await fetch("/database/graphics.json")
                .then(r => r.json());

        console.log("✅ graphics OK");

        textureCollection =
            await fetch("/database/textures.json")
                .then(r => r.json());

        console.log("✅ textures OK");

        patternCollection =
            await fetch("/database/patterns.json")
                .then(r => r.json());

        console.log("✅ patterns OK");

        userCollection =
            await fetch("/database/user-elements.json")
                .then(r => r.json());

        console.log("✅ user OK");

    }
    catch (error) {

        console.error("ERROR AL CARGAR JSON:", error);

    }

}

/*==================================================
RENDER
==================================================*/

function render(collection, text = "") {

    const grid = document.getElementById("propertiesGrid");

    if (!grid) return;

    grid.innerHTML = "";

    const search = text.toLowerCase();

    collection

        .filter(item =>

            item.name.toLowerCase().includes(search) ||

            item.id.toLowerCase().includes(search) ||

            (item.tags || []).some(tag =>
                tag.toLowerCase().includes(search)
            ) ||

            (item.keywords || []).some(keyword =>
                keyword.toLowerCase().includes(search)
            )

        )

        .forEach(item => {

            grid.insertAdjacentHTML("beforeend",

                `
                <div class="property-card" data-id="${item.id}"
                data-file="${item.file}"
                     data-image="${item.image}"
                                                >

                    <img
                        src="${item.image}"
                        loading="lazy"
                        draggable="false"
                    >

                    <span>${item.name}</span>

                    ${item.favorite
                    ? `
                        <div class="favorite">
                            <i class="fa-solid fa-star"></i>
                        </div>
                        `
                    : ""
                }

                </div>
                `

            );

        });

    /*==========================================
    EVENTOS
    ==========================================*/

    document
        .querySelectorAll(".property-card")
        .forEach(card => {
            card.onclick = () => {

                document
                    .querySelectorAll(".property-card")
                    .forEach(c => c.classList.remove("active"));

                card.classList.add("active");

                const item = {

                    id: card.dataset.id,

                    file: card.dataset.file,

                    image: card.dataset.image

                };

                console.log(item);

            };

        });

}