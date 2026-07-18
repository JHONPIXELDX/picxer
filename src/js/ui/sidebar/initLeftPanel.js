import { emit } from "../../core/events.js";

export function initLeftPanel(){

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card=>{

        card.addEventListener("click",()=>{

            document.querySelectorAll(".product-card")

            .forEach(c=>c.classList.remove("active"));

            card.classList.add("active");

            emit("changeModel",{

                model: card.dataset.model,

                id: card.dataset.id

            });

        });

    });

}