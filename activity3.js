let cart = [
    { id: 1, name: "Laptop", price: 60000, qty: 2, category: "Electronics" },
    { id: 2, name: "Mouse", price: 500, qty: 5, category: "Electronics" },
    { id: 3, name: "Keyboard", price: 1000, qty: 3, category: "Electronics" },
    { id: 4, name: "Monitor", price: 15000, qty: 2, category: "Electronics" }
];

// Function to calculate total quantity
const calculateTotalItems = () => {
    return cart.reduce((total, product) => total + product.qty, 0);
};

// Function to display cart data
const showCartData = () => {

    // 1. Product names using map()
    const productNames = cart.map(product => product.name);

    // 2. Total price using reduce()
    const totalPrice = cart.reduce((total, product) => {
        return total + (product.price * product.qty);
    }, 0);

    // 3. Filter products by user input
    const inputPrice = Number(document.getElementById("priceInput").value);
    const minPrice = inputPrice || 1000;

    const filteredProducts = cart.filter(product => product.price > minPrice);

    // 4. Total quantity
    const totalItems = calculateTotalItems();

    // 5. Display using template literals ✅ FIXED
    document.getElementById("output").innerHTML = `
        <h2>Cart Result</h2>

        <p><b>Product Names:</b> ${productNames.join(", ")}</p>

        <p><b>Total Price:</b> ₹${totalPrice}</p>

        <p><b>Total Quantity:</b> ${totalItems}</p>

        <p><b>Products with price greater than ₹${minPrice}:</b></p>
        <ul>
            ${filteredProducts.map(product => 
                `<li>${product.name} - ₹${product.price} - Quantity: ${product.qty}</li>`
            ).join("")}
        </ul>
    `;
};

// Display default result when page loads
showCartData();