
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      
      function addToCart(event) {
        const button = event.target;
        const itemName = button.getAttribute("data-name");
        const itemPrice = parseFloat(button.getAttribute("data-price"));
        const itemImage = button.getAttribute("data-image");

        
        let existingItem = cart.find((item) => item.name === itemName);

        if (existingItem) {
          existingItem.quantity += 1; 
        } else {
          cart.push({
            name: itemName,
            price: itemPrice,
            image: itemImage,
            quantity: 1,
          });
        }

        
        localStorage.setItem("cart", JSON.stringify(cart));

        
        updateCartCount();

        
        alert(itemName + " added to cart!");
      }

      
      function updateCartCount() {
        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById("cart-count").textContent = totalItems;
      }

      
      document.querySelectorAll(".add-to-cart").forEach((button) => {
        button.addEventListener("click", addToCart);
      });

      
      document.addEventListener("DOMContentLoaded", updateCartCount);
    