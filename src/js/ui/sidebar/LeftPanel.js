import { Categories } from "./categories.js";
import { Products } from "./products.js";
import { Colors } from "./colors.js";
import { ProductInfo } from "./productInfo.js";
import { CatalogBanner } from "./catalogBanner.js";

export function LeftPanel(){

    const panel = document.getElementById("leftPanel");

    panel.innerHTML = `

        <div class="left-wrapper">

            ${Categories()}

            <div class="left-content">

                <div class="products-scroll">

                    ${Products()}

                </div>

                ${Colors()}

                ${ProductInfo()}

                ${CatalogBanner()}

            </div>

        </div>

    `;

}