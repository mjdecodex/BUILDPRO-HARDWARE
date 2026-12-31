function getCart() {
    return JSON.parse(
        localStorage.getItem("buildproCart")
    ) || [];
}

// Save products in browser storage
function saveCart(cart) {
    localStorage.setItem(
        "buildproCart",
        JSON.stringify(cart)
    );
}

// Add product to cart
function addToCart(name, price) {
    let cart = getCart();

    let existingProduct = cart.find(
        item => item.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    saveCart(cart);

    alert(name + " added to cart successfully!");
}

// Display cart products
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    let cart = getCart();
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        cartTotal.textContent = "Total: TZS 0";
        return;
    }

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>Price: TZS ${item.price.toLocaleString()}</p>
                    <p>Subtotal: TZS ${subtotal.toLocaleString()}</p>
                </div>

                <div class="quantity-controls">
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `;
    });

    cartTotal.textContent =
        "Total: TZS " + total.toLocaleString();
}

// Increase or decrease quantity
function changeQuantity(index, amount) {
    let cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    displayCart();
}

// Remove product
function removeFromCart(index) {
    let cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    displayCart();
}

// Send order through WhatsApp
function sendWhatsAppOrder() {
    let cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello BUILDPRO HARDWARE, I would like to order:\n\n";
    let total = 0;

    cart.forEach(item => {
        let subtotal = item.price * item.quantity;
        total += subtotal;

        message += item.name +
            " - Quantity: " + item.quantity +
            " - Subtotal: TZS " + subtotal.toLocaleString() + "\n";
    });

    message += "\nTotal: TZS " + total.toLocaleString();

    let phoneNumber = "255714843515";

    let whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}
document.addEventListener("DoMContentLoaded",displaycart);


<script>
document.getElementById("customerForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const country = document.getElementById("country").value;
    const gender = document.getElementById("gender").value;
    const message = document.getElementById("message").value;

    // Replace with your business WhatsApp number
    const businessNumber = "255XXXXXXXXX";

    const whatsappMessage =
        "NEW CUSTOMER MESSAGE - BUILDPRO HARDWARE\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n" +
        "Country: " + country + "\n" +
        "Gender: " + gender + "\n\n" +
        "Question: " + message;

    const url = "https://wa.me/" + businessNumber +
                "?text=" + encodeURIComponent(whatsappMessage);

    window.open(url, "_blank");

});
</script>