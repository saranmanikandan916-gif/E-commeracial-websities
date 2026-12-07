
// Product data
const products = [
    {
        id: 1,
        name: "Smartphone",
        price: 15000,
        image: "https://placehold.co/300x200?text=Smartphone"
    },
    {
        id: 2,
        name: "Laptop",
        price: 45000,
        image: "https://placehold.co/300x200?text=Laptop"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 2500,
        image: "https://placehold.co/300x200?text=SmartWatch"
    },
    {
        id: 5,
        name: "Keyboard",
        price: 1200,
        image: "https://placehold.co/300x200?text=Keyboard"
    },
    {
        id: 6,
        name: "Mouse",
        price: 700,
        image: "https://placehold.co/300x200?text=Mouse"
    }
];

// Shopping cart
let cart = [];

// Display products
function displayProducts(items = products) {

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.textContent = "No products found.";
        return;
    }

    items.forEach(product => {

        productList.innerHTML += `
            <article class="product">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price.toLocaleString("en-IN")}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </article>
        `;
    });
}

// Add product to cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    if (product) {
        cart.push(product);
        displayCart();
    }
}

// Display cart
function displayCart() {

    const cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price.toLocaleString("en-IN")}</span>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    document.getElementById("total").textContent =
        "Total: ₹" + total.toLocaleString("en-IN");

    document.getElementById("cartCount").textContent = cart.length;
}

// Remove product
function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}

// Search products
document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    location.hash = "checkout";
}

// Place order
document.getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const customerName =
            document.getElementById("customerName").value;

        document.getElementById("orderMessage").textContent =
            "Thank you, " + customerName + "! Your demo order was placed successfully.";

        cart = [];

        displayCart();

        this.reset();
    });

// Initial display
displayProducts();
displayCart();
