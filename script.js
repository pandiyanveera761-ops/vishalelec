/* =====================================================
   VISHAL ELECTRONICS
===================================================== */


/* =====================================================
   IMAGE FALLBACK
===================================================== */

function fallbackImage(name){

    const safeName = name.replace(/[<>&'"]/g, "");

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="800"
             height="600">

            <defs>

                <linearGradient id="bg"
                    x1="0" y1="0"
                    x2="1" y2="1">

                    <stop offset="0%"
                          stop-color="#07121d"/>

                    <stop offset="50%"
                          stop-color="#0c2030"/>

                    <stop offset="100%"
                          stop-color="#07101a"/>

                </linearGradient>

            </defs>

            <rect
                width="100%"
                height="100%"
                fill="url(#bg)"
            />

            <circle
                cx="400"
                cy="250"
                r="130"
                fill="none"
                stroke="#00f7ff"
                stroke-width="3"
                opacity=".4"
            />

            <text
                x="50%"
                y="43%"
                dominant-baseline="middle"
                text-anchor="middle"
                fill="#00f7ff"
                font-size="80">

                ⚡

            </text>

            <text
                x="50%"
                y="67%"
                dominant-baseline="middle"
                text-anchor="middle"
                fill="white"
                font-family="Arial"
                font-size="34"
                font-weight="bold">

                ${safeName}

            </text>

            <text
                x="50%"
                y="77%"
                dominant-baseline="middle"
                text-anchor="middle"
                fill="#00f7ff"
                font-family="Arial"
                font-size="18">

                VISHAL ELECTRONICS

            </text>

        </svg>
    `;

    return "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(svg);
}


/* =====================================================
   PRODUCTS
===================================================== */

const products = [

    {
        id:1,

        name:"iPhone Pro",

        category:"mobile",

        price:119900,

        oldPrice:129900,

        discount:"8% OFF",

        rating:4.9,

        image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85",

        description:
        "Premium smartphone with powerful performance, excellent cameras and a stunning display."
    },


    {
        id:2,

        name:"Galaxy Ultra 5G",

        category:"mobile",

        price:109999,

        oldPrice:124999,

        discount:"12% OFF",

        rating:4.8,

        image:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=85",

        description:
        "Flagship Android smartphone with 5G connectivity and premium performance."
    },


    {
        id:3,

        name:"OnePlus Premium 5G",

        category:"mobile",

        price:69999,

        oldPrice:74999,

        discount:"7% OFF",

        rating:4.7,

        image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85",

        description:
        "Fast 5G smartphone with smooth performance and premium design."
    },


    {
        id:4,

        name:"ROG Gaming Laptop",

        category:"laptop",

        price:99999,

        oldPrice:119999,

        discount:"17% OFF",

        rating:4.9,

        image:
        "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=900&q=85",

        description:
        "Powerful gaming laptop designed for gaming, coding and creative workloads."
    },


    {
        id:5,

        name:"Premium MacBook",

        category:"laptop",

        price:89990,

        oldPrice:99900,

        discount:"10% OFF",

        rating:4.9,

        image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85",

        description:
        "Thin and lightweight premium laptop for students and professionals."
    },


    {
        id:6,

        name:"Ultra Slim Laptop",

        category:"laptop",

        price:64999,

        oldPrice:74999,

        discount:"13% OFF",

        rating:4.6,

        image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",

        description:
        "Portable laptop with modern design and reliable everyday performance."
    },


    {
        id:7,

        name:"Sony Wireless Headphones",

        category:"audio",

        price:24990,

        oldPrice:29990,

        discount:"17% OFF",

        rating:4.8,

        image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",

        description:
        "Premium wireless headphones with immersive sound and comfortable design."
    },


    {
        id:8,

        name:"JBL Bluetooth Speaker",

        category:"audio",

        price:6999,

        oldPrice:8999,

        discount:"22% OFF",

        rating:4.6,

        image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",

        description:
        "Portable Bluetooth speaker with powerful sound and stylish design."
    },


    {
        id:9,

        name:"Gaming Headset Pro",

        category:"audio",

        price:4499,

        oldPrice:5999,

        discount:"25% OFF",

        rating:4.6,

        image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85",

        description:
        "Gaming headset with comfortable ear cushions and immersive audio."
    },


    {
        id:10,

        name:"Smart Watch Ultra",

        category:"watch",

        price:7999,

        oldPrice:10999,

        discount:"27% OFF",

        rating:4.7,

        image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",

        description:
        "Modern smartwatch with fitness tracking and smart notifications."
    },


    {
        id:11,

        name:"Fitness Smart Watch",

        category:"watch",

        price:4999,

        oldPrice:6999,

        discount:"29% OFF",

        rating:4.5,

        image:
        "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=900&q=85",

        description:
        "Fitness-focused smart watch for daily activity and health tracking."
    },


    {
        id:12,

        name:"RGB Gaming Mouse",

        category:"accessory",

        price:1999,

        oldPrice:2999,

        discount:"33% OFF",

        rating:4.5,

        image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=85",

        description:
        "Responsive gaming mouse with ergonomic design and gaming controls."
    },


    {
        id:13,

        name:"RGB Mechanical Keyboard",

        category:"accessory",

        price:3499,

        oldPrice:4999,

        discount:"30% OFF",

        rating:4.7,

        image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85",

        description:
        "Mechanical keyboard with responsive keys and RGB gaming design."
    }

];


/* =====================================================
   STORAGE
===================================================== */

let cart =
    JSON.parse(
        localStorage.getItem("vishalCart")
    ) || [];


let orders =
    JSON.parse(
        localStorage.getItem("vishalOrders")
    ) || [];


let notifications =
    JSON.parse(
        localStorage.getItem("vishalNotifications")
    ) || [

        {
            title:"Welcome to Vishal Electronics ⚡",

            message:
            "Explore our latest electronics and special offers.",

            time:"Now"
        }

    ];


let currentUser =
    JSON.parse(
        localStorage.getItem("vishalUser")
    ) || null;


let latestOrderId = null;


/* =====================================================
   SAVE
===================================================== */

function saveCart(){

    localStorage.setItem(
        "vishalCart",
        JSON.stringify(cart)
    );
}


function saveOrders(){

    localStorage.setItem(
        "vishalOrders",
        JSON.stringify(orders)
    );
}


function saveNotifications(){

    localStorage.setItem(
        "vishalNotifications",
        JSON.stringify(notifications)
    );
}


/* =====================================================
   PRODUCTS DISPLAY
===================================================== */

function displayProducts(list = products){

    const grid =
        document.getElementById("productGrid");


    grid.innerHTML = "";


    if(list.length === 0){

        grid.innerHTML = `

            <div class="empty">

                <div>🔍</div>

                <h3>No products found</h3>

                <p>
                    Try another search.
                </p>

            </div>

        `;

        return;
    }


    list.forEach(product => {

        const card =
            document.createElement("div");


        card.className =
            "product-card";


        const fallback =
            fallbackImage(product.name);


        card.innerHTML = `

            <div class="product-image">

                <span class="discount">
                    ${product.discount}
                </span>


                <button
                    class="wish"
                    onclick="wishlist(${product.id})">

                    ♡

                </button>


                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='${fallback}'"
                    onclick="openProduct(${product.id})"
                >

            </div>


            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>


                <h3>
                    ${product.name}
                </h3>


                <div class="rating">

                    ★★★★★

                    <span>
                        ${product.rating}
                    </span>

                </div>


                <div class="price">

                    ₹${product.price.toLocaleString("en-IN")}

                    <span class="old">

                        ₹${product.oldPrice.toLocaleString("en-IN")}

                    </span>

                </div>


                <div class="product-buttons">

                    <button
                        class="add-btn"
                        onclick="addToCart(${product.id})">

                        🛒 ADD TO CART

                    </button>


                    <button
                        class="view-btn"
                        onclick="openProduct(${product.id})">

                        👁

                    </button>

                </div>

            </div>

        `;


        grid.appendChild(card);

    });
}


/* =====================================================
   SEARCH
===================================================== */

function searchProducts(){

    const query =
        document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();


    const result =
        products.filter(product =>

            product.name
            .toLowerCase()
            .includes(query)

            ||

            product.category
            .toLowerCase()
            .includes(query)

        );


    displayProducts(result);
}


document
.getElementById("searchInput")
.addEventListener(
    "input",
    searchProducts
);


/* =====================================================
   FILTER
===================================================== */

function filterProducts(category,button=null){

    let result;


    if(category === "all"){

        result = products;

    }else{

        result =
            products.filter(
                product =>
                product.category === category
            );
    }


    displayProducts(result);


    document
    .querySelectorAll(".filters button")
    .forEach(btn =>

        btn.classList.remove("active")

    );


    if(button){

        button.classList.add("active");

    }


    document
    .getElementById("products")
    .scrollIntoView({

        behavior:"smooth"

    });
}


/* =====================================================
   PRODUCT DETAILS
===================================================== */

function openProduct(id){

    const product =
        products.find(
            item => item.id === id
        );


    const fallback =
        fallbackImage(product.name);


    document
    .getElementById("productDetails")
    .innerHTML = `

        <div class="product-details">

            <img
                src="${product.image}"
                alt="${product.name}"
                onerror="this.onerror=null;this.src='${fallback}'"
            >


            <div>

                <span class="product-category">
                    ${product.category}
                </span>


                <h2>
                    ${product.name}
                </h2>


                <div class="rating">

                    ★★★★★

                    <span>
                        ${product.rating}
                    </span>

                </div>


                <p>
                    ${product.description}
                </p>


                <div class="detail-price">

                    ₹${product.price.toLocaleString("en-IN")}

                    <span class="old">

                        ₹${product.oldPrice.toLocaleString("en-IN")}

                    </span>

                </div>


                <button
                    class="primary-btn full"
                    onclick="addToCart(${product.id})">

                    🛒 ADD TO CART

                </button>

            </div>

        </div>

    `;


    showModal("productModal");
}


function closeProduct(){

    hideModal("productModal");
}


/* =====================================================
   CART
===================================================== */

function addToCart(id){

    const product =
        products.find(
            item => item.id === id
        );


    const existing =
        cart.find(
            item => item.id === id
        );


    if(existing){

        existing.quantity++;

    }else{

        cart.push({

            ...product,

            quantity:1

        });
    }


    saveCart();

    updateCart();

    showToast(
        product.name +
        " added to cart"
    );
}


function changeQuantity(id,value){

    const item =
        cart.find(
            item => item.id === id
        );


    if(!item){
        return;
    }


    item.quantity += value;


    if(item.quantity <= 0){

        cart =
            cart.filter(
                item => item.id !== id
            );
    }


    saveCart();

    updateCart();
}


function removeCart(id){

    cart =
        cart.filter(
            item => item.id !== id
        );


    saveCart();

    updateCart();

    showToast(
        "Product removed"
    );
}


function updateCart(){

    const count =
        cart.reduce(
            (total,item) =>
            total + item.quantity,
            0
        );


    document
    .getElementById("cartCount")
    .textContent = count;


    const container =
        document.getElementById(
            "cartItems"
        );


    container.innerHTML = "";


    if(cart.length === 0){

        container.innerHTML = `

            <div class="empty">

                <div>🛒</div>

                <h3>Your cart is empty</h3>

                <p>
                    Add products to start shopping.
                </p>

            </div>

        `;
    }


    cart.forEach(item => {

        const fallback =
            fallbackImage(item.name);


        container.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    onerror="this.onerror=null;this.src='${fallback}'"
                    alt="${item.name}"
                >


                <div>

                    <h4>
                        ${item.name}
                    </h4>


                    <p>

                        ₹${item.price.toLocaleString("en-IN")}

                    </p>


                    <div class="quantity">

                        <button
                            onclick="changeQuantity(${item.id},-1)">
                            −
                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="changeQuantity(${item.id},1)">
                            +
                        </button>


                        <button
                            class="remove"
                            onclick="removeCart(${item.id})">

                            Remove

                        </button>

                    </div>

                </div>

            </div>

        `;
    });


    const subtotal =
        cart.reduce(
            (total,item) =>
            total +
            item.price * item.quantity,
            0
        );


    const delivery =
        subtotal === 0
        ? 0
        : subtotal >= 5000
        ? 0
        : 99;


    const total =
        subtotal + delivery;


    document
    .getElementById("subtotal")
    .textContent =
        subtotal.toLocaleString("en-IN");


    document
    .getElementById("delivery")
    .textContent =
        delivery === 0
        ? "FREE"
        : "₹" + delivery;


    document
    .getElementById("cartTotal")
    .textContent =
        total.toLocaleString("en-IN");


    document
    .getElementById("checkoutTotal")
    .textContent =
        total.toLocaleString("en-IN");
}


/* =====================================================
   CART PANEL
===================================================== */

function openCart(){

    closePanels();

    document
    .getElementById("cartPanel")
    .classList.add("open");

    showOverlay();

    updateCart();
}


function closeCart(){

    document
    .getElementById("cartPanel")
    .classList.remove("open");

    hideOverlay();
}


/* =====================================================
   LOGIN
===================================================== */

function openLogin(){

    if(currentUser){

        const logout =
            confirm(
                "Logged in as " +
                currentUser.name +
                ". Logout?"
            );


        if(logout){

            currentUser = null;

            localStorage.removeItem(
                "vishalUser"
            );

            updateUser();

            showToast(
                "Logged out successfully"
            );
        }

        return;
    }


    showModal("loginModal");
}


function closeLogin(){

    hideModal("loginModal");
}


function showRegister(){

    hideModal("loginModal");

    showModal("registerModal");
}


function closeRegister(){

    hideModal("registerModal");
}


document
.getElementById("registerForm")
.addEventListener(
    "submit",
    function(event){

        event.preventDefault();


        const name =
            document
            .getElementById("registerName")
            .value;


        const email =
            document
            .getElementById("registerEmail")
            .value;


        const password =
            document
            .getElementById("registerPassword")
            .value;


        localStorage.setItem(
            "vishalAccount",
            JSON.stringify({

                name,
                email,
                password

            })
        );


        hideModal("registerModal");


        showToast(
            "Account created successfully"
        );


        showModal("loginModal");
    }
);


document
.getElementById("loginForm")
.addEventListener(
    "submit",
    function(event){

        event.preventDefault();


        const email =
            document
            .getElementById("loginEmail")
            .value;


        const password =
            document
            .getElementById("loginPassword")
            .value;


        const account =
            JSON.parse(
                localStorage.getItem(
                    "vishalAccount"
                )
            );


        if(
            account &&
            account.email === email &&
            account.password === password
        ){

            currentUser = {

                name:account.name,

                email:account.email

            };


            localStorage.setItem(
                "vishalUser",
                JSON.stringify(currentUser)
            );


            hideModal("loginModal");

            updateUser();

            addNotification(

                "Login successful 👤",

                "Welcome back " +
                currentUser.name +
                "."

            );


            showToast(
                "Welcome " +
                currentUser.name
            );

        }else{

            showToast(
                "Invalid email or password"
            );
        }
    }
);


function updateUser(){

    const button =
        document.getElementById(
            "loginBtn"
        );


    if(currentUser){

        const firstName =
            currentUser.name
            .split(" ")[0];


        button.innerHTML =
            "👤 " + firstName;

    }else{

        button.innerHTML =
            "👤 Login";
    }
}


/* =====================================================
   CHECKOUT
===================================================== */

function startCheckout(){

    if(cart.length === 0){

        showToast(
            "Your cart is empty"
        );

        return;
    }


    if(!currentUser){

        closeCart();

        showToast(
            "Please login before checkout"
        );

        showModal("loginModal");

        return;
    }


    closeCart();


    document
    .getElementById("customerName")
    .value =
        currentUser.name || "";


    document
    .getElementById("customerEmail")
    .value =
        currentUser.email || "";


    updateCart();

    showModal("checkoutModal");
}


function closeCheckout(){

    hideModal("checkoutModal");
}


document
.getElementById("checkoutForm")
.addEventListener(
    "submit",
    function(event){

        event.preventDefault();


        if(cart.length === 0){

            showToast(
                "Cart is empty"
            );

            return;
        }


        const orderId =
            "VE" +
            Date.now()
            .toString()
            .slice(-8);


        const subtotal =
            cart.reduce(
                (total,item) =>
                total +
                item.price * item.quantity,
                0
            );


        const delivery =
            subtotal >= 5000
            ? 0
            : 99;


        const total =
            subtotal + delivery;


        const payment =
            document.querySelector(
                'input[name="payment"]:checked'
            ).value;


        const order = {

            id:orderId,

            date:
            new Date()
            .toLocaleString("en-IN"),

            customer:{

                name:
                document
                .getElementById("customerName")
                .value,

                phone:
                document
                .getElementById("customerPhone")
                .value,

                email:
                document
                .getElementById("customerEmail")
                .value,

                address:
                document
                .getElementById("customerAddress")
                .value,

                city:
                document
                .getElementById("customerCity")
                .value,

                pincode:
                document
                .getElementById("customerPincode")
                .value

            },

            payment,

            items:[...cart],

            subtotal,

            delivery,

            total,

            status:"Confirmed"

        };


        orders.unshift(order);

        latestOrderId = orderId;


        saveOrders();


        cart = [];

        saveCart();

        updateCart();


        hideModal(
            "checkoutModal"
        );


        document
        .getElementById(
            "successOrderId"
        )
        .textContent =
            orderId;


        addNotification(

            "Order confirmed 🎉",

            `Your order ${orderId} has been successfully placed.`

        );


        showModal(
            "successModal"
        );


        document
        .getElementById(
            "checkoutForm"
        )
        .reset();
    }
);


/* =====================================================
   ORDERS
===================================================== */

function openOrders(){

    closePanels();

    renderOrders();


    document
    .getElementById("ordersPanel")
    .classList.add("open");


    showOverlay();
}


function closeOrders(){

    document
    .getElementById("ordersPanel")
    .classList.remove("open");

    hideOverlay();
}


function renderOrders(){

    const box =
        document.getElementById(
            "ordersList"
        );


    box.innerHTML = "";


    if(orders.length === 0){

        box.innerHTML = `

            <div class="empty">

                <div>📦</div>

                <h3>No orders yet</h3>

                <p>
                    Your placed orders will
                    appear here.
                </p>

            </div>

        `;

        return;
    }


    orders.forEach(order => {

        box.innerHTML += `

            <div class="order-card">

                <div class="order-card-header">

                    <strong>
                        ${order.id}
                    </strong>

                    <span class="status">
                        ${order.status}
                    </span>

                </div>


                <p>
                    ${order.date}
                </p>


                <p>
                    ${order.items.length}
                    product(s)
                    •
                    ₹${order.total.toLocaleString("en-IN")}
                </p>


                <button
                    onclick="viewOrder('${order.id}')">

                    VIEW ORDER DETAILS

                </button>

            </div>

        `;
    });
}


/* =====================================================
   ORDER DETAILS
===================================================== */

function viewOrder(id){

    const order =
        orders.find(
            item => item.id === id
        );


    if(!order){
        return;
    }


    closeOrders();


    let productsHTML = "";


    order.items.forEach(item => {

        productsHTML += `

            <div class="order-info">

                <p>
                    <b>${item.name}</b>
                </p>

                <p>
                    Quantity:
                    ${item.quantity}
                </p>

                <p>
                    ₹${(
                        item.price *
                        item.quantity
                    ).toLocaleString("en-IN")}
                </p>

            </div>

        `;
    });


    document
    .getElementById(
        "orderDetailsContent"
    )
    .innerHTML = `

        <p class="small-title">
            ORDER DETAILS
        </p>


        <h2>
            ${order.id}
        </h2>


        <div class="order-info">

            <p>
                <b>Order Date:</b>
                ${order.date}
            </p>

            <p>
                <b>Customer:</b>
                ${order.customer.name}
            </p>

            <p>
                <b>Phone:</b>
                ${order.customer.phone}
            </p>

            <p>
                <b>Delivery Address:</b>
                ${order.customer.address},
                ${order.customer.city}
                -
                ${order.customer.pincode}
            </p>

            <p>
                <b>Payment:</b>
                ${order.payment}
            </p>

        </div>


        <div class="tracking">

            <h3>
                🚚 Order Tracking
            </h3>


            <div class="track active">
                Order Confirmed
            </div>

            <div class="track active">
                Processing
            </div>

            <div class="track">
                Shipped
            </div>

            <div class="track">
                Out for Delivery
            </div>

            <div class="track">
                Delivered
            </div>

        </div>


        <h3>
            Products
        </h3>


        ${productsHTML}


        <div class="pay-total">

            <span>
                Grand Total
            </span>

            <strong>

                ₹${order.total.toLocaleString("en-IN")}

            </strong>

        </div>

    `;


    showModal(
        "orderDetailsModal"
    );
}


function closeOrderDetails(){

    hideModal(
        "orderDetailsModal"
    );
}


function viewLatestOrder(){

    hideModal("successModal");


    if(latestOrderId){

        viewOrder(latestOrderId);

    }else if(orders.length){

        viewOrder(
            orders[0].id
        );
    }
}


function continueShopping(){

    hideModal("successModal");


    document
    .getElementById("products")
    .scrollIntoView({

        behavior:"smooth"

    });
}


/* =====================================================
   NOTIFICATIONS
===================================================== */

function addNotification(
    title,
    message
){

    notifications.unshift({

        title,

        message,

        time:
        new Date()
        .toLocaleTimeString(
            "en-IN",
            {
                hour:"2-digit",
                minute:"2-digit"
            }
        )

    });


    saveNotifications();

    updateNotificationCount();
}


function openNotifications(){

    closePanels();

    renderNotifications();


    document
    .getElementById(
        "notificationPanel"
    )
    .classList.add("open");


    showOverlay();
}


function closeNotifications(){

    document
    .getElementById(
        "notificationPanel"
    )
    .classList.remove("open");


    hideOverlay();
}


function renderNotifications(){

    const box =
        document.getElementById(
            "notificationList"
        );


    box.innerHTML = "";


    if(notifications.length === 0){

        box.innerHTML = `

            <div class="empty">

                <div>🔔</div>

                <h3>No notifications</h3>

            </div>

        `;

        return;
    }


    notifications.forEach(item => {

        box.innerHTML += `

            <div class="notification">

                <h4>
                    ${item.title}
                </h4>

                <p>
                    ${item.message}
                </p>

                <small>
                    ${item.time}
                </small>

            </div>

        `;
    });
}


function updateNotificationCount(){

    document
    .getElementById(
        "notificationCount"
    )
    .textContent =
        notifications.length;
}


/* =====================================================
   WISHLIST
===================================================== */

function wishlist(id){

    const product =
        products.find(
            item => item.id === id
        );


    showToast(
        product.name +
        " added to wishlist ❤️"
    );
}


/* =====================================================
   CONTACT
===================================================== */

document
.getElementById("contactForm")
.addEventListener(
    "submit",
    function(event){

        event.preventDefault();

        showToast(
            "Message sent successfully"
        );

        this.reset();
    }
);


/* =====================================================
   PANELS
===================================================== */

function closePanels(){

    document
    .querySelectorAll(".panel")
    .forEach(panel =>

        panel.classList.remove("open")

    );


    hideOverlay();
}


function showOverlay(){

    document
    .getElementById("overlay")
    .classList.add("show");
}


function hideOverlay(){

    document
    .getElementById("overlay")
    .classList.remove("show");
}


/* =====================================================
   MODALS
===================================================== */

function showModal(id){

    document
    .getElementById(id)
    .classList.add("show");


    document.body
    .classList.add("lock");
}


function hideModal(id){

    document
    .getElementById(id)
    .classList.remove("show");


    document.body
    .classList.remove("lock");
}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message){

    const toast =
        document.getElementById(
            "toast"
        );


    document
    .getElementById(
        "toastText"
    )
    .textContent =
        message;


    toast.classList.add("show");


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(() => {

            toast
            .classList.remove("show");

        },2500);
}


/* =====================================================
   INITIAL LOAD
===================================================== */

displayProducts();

updateCart();

updateUser();

updateNotificationCount();