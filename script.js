// Cart State
let cart = [];

// Add to Cart Function
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    
    // Update Cart Count in Header
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.innerText = cart.length;
        // Add a little pop animation
        cartCount.style.transform = 'scale(1.5)';
        setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);
    }
    
    // Optional: Change button text temporarily
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added! ✨";
    btn.style.backgroundColor = "var(--deep-rose)";
    
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
    }, 1500);
}

// Checkout via WhatsApp
function checkoutWhatsApp() {
    const phoneNumber = "26771628592"; // Replace with Binky's actual number
    
    if (cart.length === 0) {
        alert("Your shopping bag is empty. Please add some beautiful pieces first! ✨");
        return;
    }

    let message = "*BINX COLLECTION - New Order* 🌹\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        message += `▪️ ${index + 1}. ${item.name} - P${item.price}\n`;
        total += item.price;
    });

    message += `\n*Total:* P${total}\n\nPlease confirm availability and send me payment details. ✨`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}
