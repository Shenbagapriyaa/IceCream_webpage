function addToCart(flavor, price) {
    const countElement = document.querySelector('.cart-count');
    let currentCount = parseInt(countElement.innerText);
    currentCount++;
    countElement.innerText = currentCount;

    // Animate cart icon
    const cartIcon = document.querySelector('.cart-icon i');
    cartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 200);

    // Simple Alert for Feedback
    // In a real app we would use a toast notification
    console.log(`Added ${flavor} to cart. Price: ₹${price}`);

    // Add effect to button
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    btn.style.backgroundColor = "#e91e63"; // Secondary color

    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.backgroundColor = "";
    }, 1500);
}
