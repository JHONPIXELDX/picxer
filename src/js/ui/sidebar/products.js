import { products } from "../../data/products.js";
import { ProductCard } from "./productCard.js";

export function Products(){

    let html="";

    products.forEach((product,index)=>{

        html+=ProductCard(product,index===0);

    });

    return `

        <div class="product-area">

            <div class="products-header">

                <h3>TODOS LOS PRODUCTOS</h3>

                <a href="#">Ver todos</a>

            </div>

            <div class="products-grid">

                ${html}

            </div>

        </div>

    `;

}