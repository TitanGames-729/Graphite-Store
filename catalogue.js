

/* for (const p of products) {
    const price = p.querySelector(".item-price");
    console.log("Price: ", price.textContent);
    } */

const products_db = [
    {
        id: 1,
        img: './img/graphite-rods.jpg',
        title: "Graphite Rods",
        description: "High-quality graphite rods for various applications.",
        price: "$19.99",
        category: "rods",
        src: 'products/rods.html'
    },
    {
        id: 2,
        img: './img/graph-steel.jpg',
        title: "Graphite Steel",
        description: "High-quality graphite sheets for various applications.",
        price: "$29.99",
        category: "sheets",
        src: 'products/sheets.html'
    },
    {
        id: 3,
        img: './img/graf-powder.jpg',
        title: "Graphite Powder",
        description: "Premium graphite powder for industrial use.",
        price: "$24.99",
        category: "powder",
        src: 'products/powder.html'
    },
    {
        id: 4,
        img: './img/cement.jpg',
        title: "Cement",
        description: "High-quality cement for various construction applications.",
        price: "$26.97",
        category: "cement",
        src: 'products/cement.html'
    },
    {
        id: 5,
        img: './img/glued-timber.jpg',
        title: "Glued Timber",
        description: "High-quality glued timber for various construction applications.",
        price: "$16.99",
        category: "timber",
        src: 'products/timber.html'
    },
    {
        id: 6,
        img: './img/binding wire.jpg',
        title: "Binding Wire",
        description: "High-quality binding wire for various applications.",
        price: "$19.99",
        category: "wire",
        src: 'products/wire.html'
    }

];

const productContainer = document.getElementById("filter-products");

function displayProducts(productDB) {
    productContainer.innerHTML = "";

    productDB.forEach(product => {
        productContainer.innerHTML +=
            `
            <div class="product-item">
            <div id="image">
            <img src="${product.img}" alt="${product.title}">
            </div>
            <h3>${product.title}</h3>
            <p>${product.description}</p>
            <div id="price">
            <p class="item-price">${product.price}</p>
            <a href="product.html?id=${product.id}" class="btn">Buy</a>
            </div>
            </div>
            `;
        // console.log(product.img);
    });

    const product_counter = document.getElementById("product-count");
    const products = document.querySelectorAll(".product-item");
    product_counter.textContent = products.length;
}

displayProducts(products_db);

const checkboxFilter = document.querySelectorAll(".checkbox-filter");


function getCheckedFilters() {
    return Array.from(checkboxFilter).filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);

}
function filterProducts(filters) {
    if (filters.length === 0) {
        return products_db;
    } else {
        return products_db.filter((product) => filters.includes(product.category))
    }

}

for (const checkbox of checkboxFilter) {
    checkbox.addEventListener('change', () => {
        const filter = getCheckedFilters();
        // console.log();
        displayProducts(filterProducts(filter));
    });
}


// console.log(products.length)