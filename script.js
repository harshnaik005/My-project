document.addEventListener('DOMContentLoaded', () => {
    // This code runs only after the entire HTML document is fully loaded.
    console.log('Furniture webpage script loaded successfully!');

    // Example: Add a click listener to the "View Details" buttons
    const viewDetailButtons = document.querySelectorAll('.add-to-cart');
    
    viewDetailButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const productName = productCard.querySelector('h3').innerText;
            
            // Simple static webpage action (replace with actual functionality later)
            alert(`You clicked to view details for the: ${productName}. (Functionality TBD)`);
        });
    });
});