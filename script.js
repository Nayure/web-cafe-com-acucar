/* ==========================================================
   SCRIPT.JS
   Café com Açúcar
========================================================== */

// Menu responsivo
const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuBtn && menu) {
    menuBtn.addEventListener("click", () => {
        menu.classList.toggle("ativo");

        const icon = menuBtn.querySelector("i");

        if (menu.classList.contains("ativo")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");
        } else {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });
}

// Fecha o menu ao clicar em um link no celular
const linksMenu = document.querySelectorAll("#menu a");

linksMenu.forEach(link => {
    link.addEventListener("click", () => {
        if (menu && menu.classList.contains("ativo")) {
            menu.classList.remove("ativo");

            const icon = menuBtn.querySelector("i");
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });
});

// Botão voltar ao topo
const topoBtn = document.createElement("button");
topoBtn.id = "topo-btn";
topoBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
topoBtn.setAttribute("aria-label", "Voltar ao topo");
document.body.appendChild(topoBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topoBtn.style.display = "flex";
    } else {
        topoBtn.style.display = "none";
    }
});

topoBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Filtro do cardápio
const botoesFiltro = document.querySelectorAll(".filtro-btn");
const produtos = document.querySelectorAll(".produto");

botoesFiltro.forEach(botao => {
    botao.addEventListener("click", () => {
        botoesFiltro.forEach(btn => btn.classList.remove("ativo"));
        botao.classList.add("ativo");

        const categoria = botao.getAttribute("data-categoria");

        produtos.forEach(produto => {
            const categoriaProduto = produto.getAttribute("data-categoria");

            if (categoria === "todos" || categoria === categoriaProduto) {
                produto.style.display = "block";
            } else {
                produto.style.display = "none";
            }
        });
    });
});