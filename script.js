console.log();
// Get all the filters buttons
let filterButttons = document.querySelectorAll('.filter-btn');
let resturantCards =  document.querySelectorAll('.resturant-card');
// Add click listeners to all filter buttons
function setupFilters('addEventListener') {
    // Well add code in to make filters work
}

// Call the function when page loads
setupFilters('addEventListener');

// Array of restrurant objects
let restaurants = [
    {
    name: "Maria Secret Tacos",
    priceRange: "3-5",
    foodType: "Tacos",
    hours: "late",
    rating: "4.8",
    location: "Underground parkinglot, 5th St"
    },
    {
        name: "Midnight Noodle house",
        priceRange: "6-15",
        foodType: "Asian Cuisine",
        hours: "late",
        ratings: "4.6",
        location: "Basement entrance, Main Ave ",
    },
    {
        name: "Tony's Slice Spot",
        priceRange: "3-5",
        foodType: "Mexican Cuisine",
        hours: "late",
        ratings: "4.2",
        location: "FoodTruck, rotaiting locations "
    }

]