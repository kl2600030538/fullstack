
// Search Restaurants
function searchRestaurants() {

    let input = document.getElementById("searchInput")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".card");
    let count = 0;

    cards.forEach(function(card) {

        let name = card.querySelector("h3").textContent.toLowerCase();
        let category = card.querySelector("p").textContent.toLowerCase();

        if (name.includes(input) || category.includes(input)) {
            card.style.display = "block";
            count++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = count !== 0;
}

// Order Button
function orderFood(restaurant) {
    alert("Thank you! You selected " + restaurant);
}

// Header Button
function showMessage() {
    alert("Welcome to FoodieHub! Explore our restaurants.");
}
