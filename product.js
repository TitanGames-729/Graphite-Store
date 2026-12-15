const products_db = [
    {
        id: 1,
        img: './img/graphite-rods.jpg',
        title: "Graphite Rods",
        description: "High-quality graphite rods for various applications.",
        price: "19.99",
        category: "rods",
        src: 'products/rods.html',
        spec1: "Diameter",
        spec2: "Length",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "10mm",
        val2: "1000mm",
        val3: "Grade A",
        val4: "Matte",
        val5: "Electrode Manufacturing",
        install: "To install the graphite rods, ensure that the surface is clean and free of debris. Insert the rods into the designated slots and secure them in place using the provided clamps. Follow the manufacturer's guidelines for proper installation and safety precautions."
    },
    {
        id: 2,
        img: './img/graph-steel.jpg',
        title: "Graphite Steel",
        description: "High-quality graphite sheets for various applications.",
        price: "29.99",
        category: "sheets",
        src: 'products/sheets.html',
        spec1: "Thickness",
        spec2: "Width",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "1.5mm",
        val2: "1000mm",
        val3: "Grade A",
        val4: "Matte",
        val5: "Electrode Manufacturing",
        install: "To install the graphite sheets, ensure that the surface is clean and free of debris. Place the sheets on the designated area and secure them using the provided fasteners. Follow the manufacturer's guidelines for proper installation and safety precautions."
    },
    {
        id: 3,
        img: './img/graf-powder.jpg',
        title: "Graphite Powder",
        description: "Premium graphite powder for industrial use.",
        price: "24.99",
        category: "powder",
        src: 'products/powder.html',
        spec1: "Particle Size",
        spec2: "Purity",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "100 mesh",
        val2: "99.5%",
        val3: "Grade A",
        val4: "Matte",
        val5: "Electrode Manufacturing",
        install: "To install the graphite powder, ensure that the surface is clean and free of debris. Apply the powder evenly across the designated area and compact it as needed. Follow the manufacturer's guidelines for proper installation and safety precautions."
    },
    {
        id: 4,
        img: './img/cement.jpg',
        title: "Cement",
        description: "High-quality cement for various construction applications.",
        price: "26.97",
        category: "cement",
        src: 'products/cement.html',
        spec1: "Strength",
        spec2: "Setting Time",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "4000 psi",
        val2: "30 minutes",
        val3: "Grade A",
        val4: "Matte",
        val5: "Concrete Mixing",
        install: "To install the cement, ensure that the surface is clean and free of debris. Mix the cement with the required amount of water and apply it to the designated area. Follow the manufacturer's guidelines for proper installation and safety precautions."
    },
    {
        id: 5,
        img: './img/glued-timber.jpg',
        title: "Glued Timber",
        description: "High-quality glued timber for various construction applications.",
        price: "16.99",
        category: "timber",
        src: 'products/timber.html',
        spec1: "Thickness",
        spec2: "Width",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "1.5mm",
        val2: "1000mm",
        val3: "Grade A",
        val4: "Matte",
        val5: "Construction",
        install: "To install the glued timber, ensure that the surface is clean and free of debris. Place the timber pieces together and secure them using the provided fasteners. Follow the manufacturer's guidelines for proper installation and safety precautions."
    },
    {
        id: 6,
        img: './img/binding wire.jpg',
        title: "Binding Wire",
        description: "High-quality binding wire for various applications.",
        price: "19.99",
        category: "wire",
        src: 'products/wire.html',
        spec1: "Diameter",
        spec2: "Length",
        spec3: "Grade",
        spec4: "Finish",
        spec5: "Application",
        val1: "2mm",
        val2: "1000mm",
        val3: "Grade A",
        val4: "Matte",
        val5: "Electrode Manufacturing",
        install: "To install the binding wire, ensure that the surface is clean and free of debris. Secure the wire in place using the provided fasteners. Follow the manufacturer's guidelines for proper installation and safety precautions."
    }

];

//loading the product info

const params = new URLSearchParams(window.location.search);
const productID = Number(params.get("id"));

const product = products_db.find((item) => item.id === productID);

if (!product) {
    document.getElementById("product-page").innerHTML = `<p id="product-description">Product with this id does not exist</p>`
} else {
    document.getElementById("category").textContent = product.category;
    document.getElementById("active").textContent = product.title;
    const img = document.getElementById("product-image");
    img.src = product.img;
    document.getElementById("product-title").textContent = product.title;
    document.getElementById("product-price").textContent = "$" + product.price;
    document.getElementById("product-description").textContent = product.description;

    document.getElementById("spec-1").textContent = product.spec1;
    document.getElementById("val-1").textContent = product.val1;

    document.getElementById("spec-2").textContent = product.spec2;
    document.getElementById("val-2").textContent = product.val2;

    document.getElementById("spec-3").textContent = product.spec3;
    document.getElementById("val-3").textContent = product.val3;

    document.getElementById("spec-4").textContent = product.spec4;
    document.getElementById("val-4").textContent = product.val4;

    document.getElementById("spec-5").textContent = product.spec5;
    document.getElementById("val-5").textContent = product.val5;

    document.getElementById("installation-desc").textContent = product.install;



}
// material calculator

const surface_area = document.getElementById("surface-area");
const depth = document.getElementById("depth");
const calculated_qtty = document.getElementById("result")
const use_qtty = document.getElementById("use-quantity");

function calculate_material() {
    let depth_num = depth.value;
    let surface_num = surface_area.value;
    const volume = surface_num * (depth_num / 100);
    const cement_kg = volume * 320;
    const bags = Math.ceil(cement_kg / 25);
    if (bags < 0) bags = 0;
    calculated_qtty.textContent = bags + " bags";
    return bags;
}

if (product.category !== "cement") {
    document.getElementById("material-calculator").innerHTML = `<h2 id="calculator-title">Sorry, but material calculator is only available for products under the "cement" section.</h2>`
} else {
    surface_area.addEventListener('change', () => {
        calculate_material();
    });

    depth.addEventListener('change', () => {
        calculate_material();
    });
}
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
        quant_price = Math.ceil(quantity * product.price);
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
        quant_price = Math.ceil(quantity * product.price);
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
    quantity = calculate_material();
    quant_price = Math.ceil(quantity * product.price);
    total_price_elem.textContent = "$" + quant_price;
});

addEventListener("keydown", function (e) {
    if (e.key == "+") {
        product_increment();
    }
    if (e.key == "-") {
        product_decrement();
    }
});


