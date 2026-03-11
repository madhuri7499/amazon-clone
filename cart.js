function addToCart(name, price) {

    // get cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart"));

    // if cart is empty
    if (!cart) {
        cart = [];
    }

    // add product
    cart.push({
        name: name,
        price: price
    });

    // save back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}