// Get all filter buttons
let filterButtons = document.querySelectorAll('.filter-btn');

// Add click event to each button
for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', filterClick)
}

function filterClick() {
    // Remove active class from all buttons
        for (let j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove('active');
        }
        // Add active class to clicked button
        this.classList.add('active');
}

// Array of restaurants objects
let restaurants = [
    {
        name: "Maria Secret Tacos",
        priceRange: "under5",
        catgory: "tacos",
        rating: 4.8,
        location: "Underground parking lot, 5th St",
        description: "Best al pastor in the city, no cap 🌮",
        tags:["Late Night", 
    }
]