const categoryButtons = document.querySelectorAll(".category-btn");
const mealCards = document.querySelectorAll(".meal-card");

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Remove active class from all buttons
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });
        // Activate the clicked button
        button.classList.add("active");

        const selectedCategory = button.textContent
            .trim()
            .toLowerCase()
            .replace(" ", "-");

        // Show matching meals
        mealCards.forEach(card => {
            const mealCategory = card.dataset.category;

            if (selectedCategory === "all-foods" ||
                mealCategory === selectedCategory) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });

    });
});
const mealSearch = document.getElementById("mealSearch");

mealSearch.addEventListener("input", () => {
    const searchValue = mealSearch.value.toLowerCase().trim();

    mealCards.forEach(card => {
        const mealName = card.querySelector("h3").textContent.toLowerCase();

        if (mealName.includes(searchValue)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});
let cart = [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const mealCard = button.closest(".meal-card");

        const mealName = mealCard.querySelector("h3").textContent;
        const mealPrice = Number(
            mealCard.querySelector("h4").textContent.replace(/[#,]/g, "").trim()
        );
        const existingMeal = cart.find(item => item.name === mealName);
        if(existingMeal) {
            existingMeal.quantity++;
        } else {
            cart.push({
                name: mealName,
                price: mealPrice,
                quantity: 1
            })
        }
        
        displayCart();
    });

});
function displayCart() {
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((meal, index) => {
        const subtotal = meal.price * meal.quantity;

        total += subtotal;

        cartItems.innerHTML += `
    <p>
        ${meal.name} -
        ₦${subtotal.toLocaleString("en-NG")}

        <button onclick="decreaseQuantity(${index})">−</button>

        ${meal.quantity}

        <button onclick="increaseQuantity(${index})">+</button>

        <button onclick="removeFromCart(${index})">Remove</button>
    </p>
`;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is currently empty.</p>";
    }

    cartTotal.textContent = total.toLocaleString("en-NG");
}

function removeFromCart(index) {

    cart.splice(index, 1);

    displayCart();
}
function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}function increaseQuantity(index) {
    cart[index].quantity++;
    displayCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }

    displayCart();
}

    const checkoutButton = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");

checkoutButton.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty. Please add a meal first.");
        return;
    }

    checkoutForm.style.display = "block";

});


const placeOrderButton = document.getElementById("place-order-btn");

placeOrderButton.addEventListener("click", () => {

    const customerName = document.getElementById("customer-name").value.trim();
    const customerPhone = document.getElementById("customer-phone").value.trim();
    const customerAddress = document.getElementById("customer-address").value.trim();

    if (customerName === "" || customerPhone === "" || customerAddress === "") {
        alert("Please fill in all your delivery information.");
        return;
    }

    alert("Thank you, " + customerName + "! Your  order has been received successfully. we appreciate you choosing munchly .This is a demo order.");

});

