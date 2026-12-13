// Cart State
let cart = [];

// Add to Cart
function addToCart(productName, price) {
    cart.push({ name: productName, price: price });
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.innerText = cart.length;
        cartCount.style.transform = 'scale(1.5)';
        setTimeout(() => { cartCount.style.transform = 'scale(1)'; }, 200);
    }
    
    // Button feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added to Bag ✨";
    btn.style.backgroundColor = "var(--deep-rose)";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
    }, 1500);
}

// WhatsApp Checkout
function checkoutWhatsApp() {
    const phoneNumber = "26771628592"; // Replace with Binky's number
    if (cart.length === 0) {
        alert("Your bag is empty. Add some elegance first! ✨");
        return;
    }

    let message = "*BINX COLLECTION - New Order* 🌹\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        message += `▪️ ${index + 1}. ${item.name} - P${item.price}\n`;
        total += item.price;
    });

    message += `\n*Total:* P${total}\n\nPlease confirm availability and send payment details. ✨`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
}

// --- POP-UP & PREFERENCE LOGIC ---
document.addEventListener('DOMContentLoaded', () => {
    // Show Pop-up after 3 seconds
    setTimeout(() => {
        const popup = document.getElementById('preferencePopup');
        if (popup) popup.classList.add('active');
    }, 3000);

    // Show Cookie Banner after 1 second
    setTimeout(() => {
        const cookieBanner = document.getElementById('cookieBanner');
        if (cookieBanner) cookieBanner.classList.add('show');
    }, 1000);
});

function closePopup() {
    document.getElementById('preferencePopup').classList.remove('active');
}

function togglePref(element) {
    element.classList.toggle('selected');
}

function submitPreferences() {
    const email = document.getElementById('popupEmail').value;
    if(email) {
        alert(`Thank you! We've unlocked your offer and sent it to ${email}. ✨`);
        closePopup();
    } else {
        alert("Please enter your email to unlock the offer.");
    }
}

function acceptCookies() {
    document.getElementById('cookieBanner').classList.remove('show');
}
