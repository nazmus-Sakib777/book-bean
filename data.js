const initialProducts = [
    { id: 'p1', name: 'The Midnight Library', price: 850, image: 'midnight-library.jpg', type: 'book' },
    { id: 'p2', name: 'Klara and the Sun', price: 950, image: 'klara-sun.jpg', type: 'book' },
    { id: 'p3', name: 'Project Hail Mary', price: 1050, image: 'hail-mary.jpg', type: 'book' },
    { id: 'p4', name: 'Atomic Habits', price: 750, image: 'atomic-habits.jpg', type: 'book' },
    { id: 'c1', name: 'Espresso', price: 180, image: 'espresso.jpg', type: 'cafe' },
    { id: 'c2', name: 'Cappuccino', price: 220, image: 'cappuccino.jpg', type: 'cafe' },
    { id: 'c3', name: 'Latte', price: 240, image: 'latte.jpg', type: 'cafe' },
    { id: 'c4', name: 'Croissant', price: 150, image: 'croissant.jpg', type: 'cafe' },
];

// Seed initial products if localStorage is empty
function seedInitialData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(initialProducts));
    }
}

// Run the seeding process
seedInitialData();

