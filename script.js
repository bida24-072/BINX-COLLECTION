// Cart State
let cart = [];

// Function to Add to Cart
function addToCart(productName, price) {
    // Check if item already exists
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name: productName, price: price, quantity: 1 });
    }
    
    updateCartUI();
    
    // Button visual feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added to Bag ✨";
    btn.style.backgroundColor = "var(--deep-rose)";
    btn.style.color = "white";
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
    }, 1500);
}

// Function to Update Cart UI and Drawer
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    // Update Header Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;
    
    // Animate Header Count
    cartCount.style.transform = 'scale(1.5)';
    setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);

    // Update Drawer Content
    cartItemsContainer.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; color:#888;">Your bag is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price * item.quantity;
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <div>
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity} × P${item.price}</p>
                    </div>
                    <div>
                        <span>P${item.price * item.quantity}</span>
                        <button onclick="removeFromCart(${index})" style="color:red; background:none; border:none; cursor:pointer; margin-left:10px;">&times;</button>
                    </div>
                </div>
            `;
        });
    }
    
    cartTotalPrice.innerText = `P${total.toFixed(2)}`;
}

// Open/Close Cart Drawer
function toggleCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    drawer.classList.toggle('open');
    overlay.classList.toggle('show');
}

// Remove item from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// --- PREMIUM WHATSAPP CHECKOUT ---
function checkoutWhatsApp() {
    const phoneNumber = "26771628592"; // Replace with Binky's real number
    
    if (cart.length === 0) {
        alert("Your bag is empty. Add some elegance first! ✨");
        return;
    }

    let message = "Hello BINX Collection! 🌹\n\n";
    message += "I would like to place an order for the following pieces:\n\n";
    
    let total = 0;

    cart.forEach((item, index) => {
        message += `✨ *${item.name}*\n`;
        message += `   Qty: ${item.quantity} | Price: P${item.price * item.quantity}\n\n`;
        total += item.price * item.quantity;
    });

    message += `-------------------------\n`;
    message += `*Total Amount: P${total.toFixed(2)}*\n`;
    message += `-------------------------\n\n`;
    message += "Please confirm availability and share the payment details. I am excited to wear BINX! 💃🏽";

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
}
