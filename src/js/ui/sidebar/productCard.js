export function ProductCard(product, active=false){

    return `

        <div

            class="product-card ${active ? "active" : ""}"

            data-model="${product.model}"

            data-id="${product.id}"

        >

            <img src="${product.image}">

            <span>${product.name}</span>

        </div>

    `;

}