# Flavor-Fusion
🍽️ Flavor &amp; Fusion – Restaurant Ordering System A full-stack restaurant ordering web application that lets customers browse the menu, add items to their cart, and place orders. The system also features a dynamic "Today's Recommendation" popup based on recent orders.

📌 Features
Responsive Frontend

Home page with restaurant introduction (main.html)

Interactive menu page with categorized dishes (menu.html)

Shopping cart page with quantity controls (cart.html styled via cart.css)

#Shopping Cart

Add items to cart with image, name, and price

Quantity update support

Persistent cart using localStorage

#Backend API (Node.js + Express + MongoDB)

Order management: Save orders with table number, items, and total

Recommendation system: Suggests the most popular dish from recent orders, or a random dish if few orders exist

REST API endpoints for POST /api/orders, GET /api/orders, GET /api/recommendation

#Styling

Modern UI with gradient headers (style.css and cart.css)

Mobile-friendly navigation bars

#🗂️ Project Structure
perl
Copy
Edit
.
├── main.html            # Home page
├── menu.html            # Menu with item cards and Add to Cart buttons
├── cart.css             # Styles for the cart page
├── style.css            # Styles for menu and general pages
├── script.js            # Frontend cart management logic
├── server.js            # Backend API server
├── package.json         # Node.js project configuration
├── package-lock.json    # Dependency lock file
└── public/              # (Expected static assets like images/logo)
⚙️ Tech Stack
Frontend: HTML5, CSS3, JavaScript (Vanilla)

Backend: Node.js, Express.js

Database: MongoDB (via Mongoose)

Other: CORS for cross-origin requests

🚀 Getting Started
1️⃣ Clone the Repository
bash
Copy
Edit
git clone https://github.com/your-username/flavor-and-fusion.git
cd flavor-and-fusion
2️⃣ Install Dependencies
bash
Copy
Edit
npm install
3️⃣ Configure MongoDB
Make sure MongoDB is running locally. Default connection string is:

arduino
Copy
Edit
mongodb://127.0.0.1:27017/flavourfusionDB
You can modify it in server.js if needed.

4️⃣ Start the Server
bash
Copy
Edit
npm start
Server runs on: http://localhost:5000

5️⃣ View the App
Open main.html in your browser. Ensure API endpoints are accessible.

📡 API Endpoints
Method	Endpoint	Description
GET	/api/orders	Retrieve all orders
POST	/api/orders	Save a new order
GET	/api/recommendation	Get today's recommended dish
