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
        tags:"Late Night", 
    },
    {
        name: "Midnight Noodle House",
        priceRange: "over5",
        catagory: "noodles",
        rating: 4.6,
        location: "Basment entrance, Main ave",
         description: "Open till 3AM, perfect late night eats 🍜",
        tags: ["24/7", "Spicy"],
        image: "https://via.placeholder.com/300x200/f7931e/ffffff?text=Ramen+$8",
        priceText: "$6-10",
        bookmarked: false
    },
    {
        name: "Tony's Slice Spot",
        priceRange: "under5",
        category: "pizza",
        rating: 4.2,
        location: "Food truck, rotating locations",
        description: "NY style slices that hit different 🍕",
        tags: ["Food Truck", "Authentic"],
        image: "https://via.placeholder.com/300x200/25d366/ffffff?text=Pizza+$3",
        priceText: "$3-7",
        bookmarked: false
    }
    
];
 
function fiterResturants(filterType) {
    let filterdRestauants []

    for(let i = 0; i < restaurants.length; i++) {
        if(filterType === 'all'|| restaurants[i].priceRange === filterType) {
            filterdRestauants.push(restaurants[i]);
        }
    }
    return filterdRestauants;
}

function displayRestaurants(restaurantList) {
    let restaurantSection = document.querySelector('h3');
    
    let tilte = restaurantSection.querySelector('h3');
    restaurantSection.innerHTML = '';
    restaurantSection.appendChild(title);

    for(let i = 0; i <restaurantList.length; i++) {
        let card = document.createElement('div');
        card.classList.add ('restaurant-card');


        let bookmarkIcon ='🤍';
        if(restaurantList.bookmarked === ture) {
            bookmarkIcon ='❤️';
        }
}

function filterClick() {
    for (let j = 0; j < filterButtons.length; j++); {
        filterButtons[j].classList.remove('active');
    }
    this.classlist.add('active');

    let buttonText = this.innerText;
    let filter = {}

    if (buttonText.includeds('all')) {
        let filterd = (restaurants);
     } else if (buttonText,includes('Under %')) {
        filterd = filterRestaurants('under5')
        displayRestaurants(filterd);
    }


    card.innerHTML = '<div class="bookmark-btn">' +bookmarkIcon + '</div>' +
        '<div class"food-image"' +
        'img srrc="' + restaurant.image + '"alt="' + restaurant.name + '">'
}  
}
