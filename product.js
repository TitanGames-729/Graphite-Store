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

// material calculator

const surface_area = document.getElementById("surface-area");
const depth = document.getElementById("depth");
const calculated_qtty = document.getElementById("result")
const use_qtty = document.getElementById("use-quantity");

function calculate_material(){
    let depth_num = depth.value;
    let surface_num = surface_area.value;
    const volume = surface_num * (depth_num / 100);
    const cement_kg = volume * 320;
    const bags = Math.ceil(cement_kg/25);
    calculated_qtty.textContent = bags + " bags";
    return bags;
}

surface_area.addEventListener('change', () => {
    calculate_material();
});

depth.addEventListener('change', () => {
    calculate_material();
});

// quantity

let quantity = 0;
let quant_price = 0;
const prod_count_span = document.getElementById("product-count");
const increment_button = document.getElementById("increment-button");
const decrement_button = document.getElementById("decrement-button");
const total_price_elem = document.getElementById("product-price");

prod_count_span.textContent = quantity;

function product_increment() {
    decrement_button.disabled = false;
    if (quantity < 999) {
        quantity++;
        // quant_price = (quantity * 12);
        total_price_elem.textContent = "$" + quant_price;
       prod_count_span.textContent = quantity;
    }
    if (quantity == 998) {
        increment_button.disabled = true;
    }
}

function product_decrement() {
    increment_button.disabled = false;
    if (quantity > 0) {
        quantity--;
        prod_count_span.textContent = quantity;
        // quant_price = (quantity * 12);
        total_price_elem.textContent = "$" + quant_price;
    }
    if (quantity == 0) {
        decrement_button.disabled = true;
    }
}

increment_button.addEventListener("click", function () {
    product_increment();
});


decrement_button.addEventListener("click", function () {
    product_decrement();
});

use_qtty.addEventListener("click", function () {
    prod_count_span.textContent = calculate_material();
});

addEventListener("keydown", function (e) {
    if (e.key == "+") {
        product_increment();
    }
    if (e.key == "-") {
        product_decrement();
    }
});


