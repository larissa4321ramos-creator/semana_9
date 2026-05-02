const btn = document.getElementById("btnRender");
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");

const products = [
    { name: "Donut", category: "doces", price: 5 },
    { name: "Coxinha", category: "salgados", price: 7 },
    { name: "Trufa", category: "doces", price: 4 }
];

btn.addEventListener("click", function() {

    // limpa lista antes de renderizar
    productList.innerHTML = "";

    // pega valores dos filtros
    const search = searchInput.value.toLowerCase();
    const category = categorySelect.value;

    // filtra produtos
    const filtered = products.filter(function(product) {
        const matchName = product.name.toLowerCase().includes(search);
        const matchCategory = category === "all" || product.category === category;

        return matchName && matchCategory;
    });

    // renderiza produtos
    filtered.forEach(function(product) {
        const div = document.createElement("div");

        div.innerHTML = product.name + " - R$ " + product.price;

        // evento de clique para mostrar detalhes
        div.addEventListener("click", function() {
            productDetails.innerHTML = `
                <h2>${product.name}</h2>
                <p>Categoria: ${product.category}</p>
                <p>Preço: R$ ${product.price}</p>
            `;
        });

        productList.appendChild(div);
    });

});