document.getElementById("productForm").addEventListener("submit", function(e) {

    e.preventDefault(); // stop form refresh

    let name = document.getElementById("name").value;
    let price = parseFloat(document.getElementById("price").value);

    let finalPrice = price;

    // apply discount
    if (price > 1000) {
        finalPrice = price - (price * 0.10);
    }

    // display result
    document.getElementById("result").innerText =
        "Product: " + name + " | Final Price: ₹" + finalPrice;

});