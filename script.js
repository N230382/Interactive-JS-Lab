//1. Variables & scope
function showVariables(){
    var food="Biryani";
    let quantity=2;
    const price=150;
    if(true){
        let discount=20;
        console.log(discount);
    }

    let total=price * quantity;
    function displayTotal(){
        console.log(total);
    }
    displayTotal();

    document.getElementById("var-result").innerHTML=
        "Food: "+ food +
        "<br>Quantity: "+ quantity +
        "<br>Price: Rs."+ price +
        "<br>Total: Rs."+ total;
}
document.getElementById("variableButton").addEventListener("click",showVariables);


// 2.Functions
function N_Fun(){
    function Total_cost(price,quantity){
        return price* quantity;
    }
    let result= Total_cost(200,5);
    document.getElementById("functionResult").innerHTML=
        "Function Declaration: Rs." + result;
}
document.getElementById("normalButton").addEventListener("click", N_Fun);


function express_fun(){
    const calc_GST=function(amount){
        return amount*0.02;
    };
    let result= calc_GST(300);
    document.getElementById("functionResult").innerHTML=
        "Function expression GST: Rs."+ result;
}
document.getElementById("expressionButton").addEventListener("click",express_fun);

/*Arrow function*/
function arrow_fun(){
    const calculate_cost=(items,price) => items*price;
        let result = calculate_cost(5,30);

    document.getElementById("functionResult").innerHTML=
        "Arrow Function Total-Price: Rs." + result;
}

document.getElementById("arrowButton").addEventListener("click", arrow_fun);

/*Anonymous Function*/
function anonymous_fun(){
    setTimeout(function(){
       document.getElementById("functionResult").innerHTML=
       "Anonymous function executed successfully";
    },500);
}
document.getElementById("anonymousButton").addEventListener("click",anonymous_fun);

/*IIFE – Immediately Invoked Function Expression*/
function iife_fun(){
    (function(){
       document.getElementById("functionResult").innerHTML=
       "IIFE function executed successfully";
    })();
} 
document.getElementById("IIFEButton").addEventListener("click",iife_fun);


const buttons=document.querySelectorAll(".add-cart");
buttons.forEach(function(button){
    button.addEventListener("click", function(){
        console.log("item added to cart");
    });

    button.addEventListener("dblclick",function(){
        console.log("Button double clicked");
    });

    button.addEventListener("mouseover",function(){
        button.classList.add("highlight");
        console.log("Mouse moved over the button");
    });

    button.addEventListener("mouseout", function(){
        button.classList.remove("highlight");
        console.log("Mouse moved out of the button");
    });

    button.addEventListener("mousedown", function(){
        console.log("Mouse button pressed down");
        button.style.backgroundColor ="orange";
    });

    button.addEventListener("mouseup", function() {
        console.log("Mouse button released");
        button.style.backgroundColor = "lightgreen";
    });

    button.addEventListener("mousemove", function(event){
        console.log("X: "+ event.clientX);
        console.log("Y: "+ event.clientY);
    });
});

// Select keyboard input
const keyboardInput= document.getElementById("keyboardInput");

keyboardInput.addEventListener("keydown", function(event){
    document.getElementById("keyResult").innerHTML=
    "Key Pressed: "+event.key;
});

keyboardInput.addEventListener("keyup",function(event){
    console.log("Key Released: "+event.key);
});

// Form Events
console.log("Starting Form Events");

const orderform = document.getElementById("orderForm");
const customerName = document.getElementById("customerName");
const foodSelect = document.getElementById("foodSelect");

// Focus Event
customerName.addEventListener("focus", function() {
    console.log("Name field selected");
});

// Blur Event
customerName.addEventListener("blur", function() {
    console.log("Name field lost focus");
});

// Input Event
customerName.addEventListener("input", function() {
    console.log("Customer Name: " + customerName.value);
});

// Change Event
foodSelect.addEventListener("change", function() {
    console.log("Selected food: " + foodSelect.value);
});

// Submit Event
orderform.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Submit event triggered");

    const name = customerName.value;
    const food = foodSelect.value;

    document.getElementById("formResult").innerHTML =
        "Hello " + name + "! Your selected food is " + food;

});


/* =====================================
   WINDOW AND DOCUMENT EVENTS
===================================== */

// Select HTML elements
const windowWidth = document.getElementById("windowWidth");
const windowHeight = document.getElementById("windowHeight");
const scrollPosition = document.getElementById("scrollPosition");
const documentStatus = document.getElementById("documentStatus");
const eventHistory = document.getElementById("eventHistory");
const clearEventHistory = document.getElementById("clearEventHistory");

// Display event information on webpage
function displayBrowserEvent(message) {

    const li = document.createElement("li");

    const time = new Date().toLocaleTimeString();

    li.innerHTML = `
        <span>${message}</span>
        <small>${time}</small>
    `;

    eventHistory.prepend(li);

    // Display only the latest 8 events
    while (eventHistory.children.length > 4) {
        eventHistory.removeChild(eventHistory.lastElementChild);
    }
}

// Update window dimensions
function updateWindowSize() {

    windowWidth.textContent = window.innerWidth + " px";

    windowHeight.textContent = window.innerHeight + " px";

}

// Update scroll position
function updateScrollPosition() {

    scrollPosition.textContent = window.scrollY + " px";

}


// 1. DOMContentLoaded Event
document.addEventListener("DOMContentLoaded", function() {

    documentStatus.textContent = "DOM Ready";

    displayBrowserEvent(
        "DOMContentLoaded: HTML document is ready"
    );

});


// 2. Window Load Event
window.addEventListener("load", function() {

    documentStatus.textContent = "Fully Loaded";

    displayBrowserEvent(
        "Window Load: All resources loaded"
    );

    updateWindowSize();
    updateScrollPosition();

});


// 3. Window Resize Event
window.addEventListener("resize", function() {

    updateWindowSize();

    displayBrowserEvent(
        "Window Resize: Browser dimensions changed"
    );

});


// 4. Window Scroll Event
let previousScroll = 0;

window.addEventListener("scroll", function() {

    updateScrollPosition();

    // Add history entry after every 100px of scrolling
    if (Math.abs(window.scrollY - previousScroll) >= 100) {

        displayBrowserEvent(
            "Window Scroll: Page position changed"
        );

        previousScroll = window.scrollY;

    }

});


// 5. Document Visibility Change Event
document.addEventListener("visibilitychange", function() {

    if (document.hidden) {

        displayBrowserEvent(
            "Document Hidden: Browser tab is inactive"
        );

    } else {

        displayBrowserEvent(
            "Document Visible: Browser tab is active"
        );

    }

});


// Clear Event History
clearEventHistory.addEventListener("click", function() {

    eventHistory.innerHTML = "";

    displayBrowserEvent("Event history cleared");

});

// Display initial browser information
updateWindowSize();
updateScrollPosition();

// Event Triggers
// 1. Inline Event Handling
function inlineMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Inline event executed!";
}


// 2. DOM Event Property
document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerResult").innerHTML =
        "DOM event property executed!";
};


// 3. addEventListener()
const addButton = document.getElementById("addButton");

function addedMessage() {
    document.getElementById("triggerResult").innerHTML =
        "Event listener added successfully!";
}

addButton.addEventListener("click", addedMessage);


// 4. removeEventListener()
document.getElementById("removeButton").addEventListener("click", function() {

    addButton.removeEventListener("click", addedMessage);

    document.getElementById("triggerResult").innerHTML =
        "Event listener removed!";
});



// 1. PROGRAMMATIC CLICK()

const actualButton = document.getElementById("actualButton");
const programButton = document.getElementById("programButton");

actualButton.addEventListener("click", function() {
    document.getElementById("clickResult").innerHTML =
        "Actual button was clicked!";
});

programButton.addEventListener("click", function() {

    // Programmatically trigger actualButton
    actualButton.click();

});


// 2. DISPATCH EVENT()

// DISPATCH EVENT

const dispatchButton = document.getElementById("dispatchButton");

dispatchButton.addEventListener("click", function() {

    const myEvent = new Event("click", {
        bubbles: true
    });

    dispatchButton.dispatchEvent(myEvent);

    document.getElementById("dispatchResult").innerHTML =
        "Click event dispatched successfully!";

});

// Create a custom click event
const myEvent = new Event("click");

// Trigger the event programmatically
// (You can also call this inside another button's click handler.)


// 3. CUSTOM EVENT()

const customButton = document.getElementById("customButton");

customButton.addEventListener("foodOrder", function(event) {

    const food = event.detail.foodName;
    const price = event.detail.price;

    document.getElementById("customResult").innerHTML =
        "Food: " + food +
        "<br>Price: Rs." + price +
        "<br>Custom event executed successfully!";

});

customButton.addEventListener("click", function() {

    // Create a custom event
    const foodEvent = new CustomEvent("foodOrder", {

        detail: {
            foodName: "Biryani",
            price: 150
        }

    });

    // Dispatch the custom event
    customButton.dispatchEvent(foodEvent);

});

// ====================================
// MODULE 5: JAVASCRIPT POPUP BOXES
// ====================================


// 1. ALERT BOX

document.getElementById("alertButton")
.addEventListener("click", function() {

    alert("Welcome to Campus Canteen!");

});


// 2. CONFIRM BOX

document.getElementById("confirmButton")
.addEventListener("click", function() {

    let choice = confirm("Do you want to confirm your food order?");

    if(choice) {

        document.getElementById("confirmResult").innerHTML =
            "Your order is confirmed!";

    }
    else {

        document.getElementById("confirmResult").innerHTML =
            "Your order was cancelled.";

    }

});


// 3. PROMPT BOX

document.getElementById("promptButton")
.addEventListener("click", function() {

    let name = prompt("Please enter your name:");

    if(name === null) {

        document.getElementById("promptResult").innerHTML =
            "You cancelled the prompt.";

    }
    else if(name.trim() === "") {

        document.getElementById("promptResult").innerHTML =
            "Please enter a valid name.";

    }
    else {

        document.getElementById("promptResult").innerHTML =
            "Welcome to Campus Canteen, " + name + "!";

    }

});


// 4. COMPLETE FOOD ORDER POPUP ACTIVITY

document.getElementById("placeOrderButton")
.addEventListener("click", function() {

    // Confirm the order
    let choice = confirm("Do you want to place your order?");

    if(choice) {

        // Get customer name
        let name = prompt("Please enter your name:");

        if(name === null || name.trim() === "") {

            alert("Order cancelled. Please enter a valid name.");

            document.getElementById("orderResult").innerHTML =
                "Order was not placed.";

        }
        else {

            // Display success message
            alert("Thank you " + name +
                  "! Your order has been placed successfully.");

            document.getElementById("orderResult").innerHTML =
                "Welcome " + name +
                "! Your order has been placed successfully.";

        }

    }
    else {

        alert("Your order has been cancelled.");

        document.getElementById("orderResult").innerHTML =
            "Order cancelled.";

    }

});

// Food Menu and Shopping Cart

let cart = [];

const foodButtons = document.querySelectorAll(".add-food");
const cartItems = document.getElementById("cartItems");

// Add Food to Cart
foodButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        let foodName = button.dataset.name;
        let foodPrice = Number(button.dataset.price);

        let existingItem = cart.find(function(item) {
            return item.name === foodName;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: foodName,
                price: foodPrice,
                quantity: 1
            });
        }
        displayCart();
    });
});

// Display Cart
function displayCart() {
    cartItems.innerHTML = "";

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(li);
    });
}

// Change Quantity
function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove Item
function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Display Cart
function displayCart() {
    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
            <p>Item Total: ₹${itemTotal}</p>
        `;

        cartItems.appendChild(li);
    });

    document.getElementById("subtotal").textContent = subtotal;
}


function displayCart() {
    cartItems.innerHTML = "";

    let subtotal = 0;

    cart.forEach(function(item, index) {

        let li = document.createElement("li");

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        li.innerHTML = `
            ${item.name} - ₹${item.price}
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
            <p>Item Total: ₹${itemTotal}</p>
        `;

        cartItems.appendChild(li);
    });

    // Calculate GST
    let gst = subtotal * 0.05;

    // Arrow Function for Discount
    const calculateDiscount = (amount) =>
        amount >= 500 ? amount * 0.10 : 0;

    let discount = calculateDiscount(subtotal);

    // Calculate Final Total
    let finalTotal = subtotal + gst - discount;

    // Display Bill
    document.getElementById("subtotal").textContent = subtotal.toFixed(2);
    document.getElementById("gst").textContent = gst.toFixed(2);
    document.getElementById("discount").textContent = discount.toFixed(2);
    document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);
}

// Final Bill and Order Confirmation

document.getElementById("placeOrder").addEventListener("click", function() {

    // Check whether cart is empty
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    // Confirm the order
    let choice = confirm("Do you want to confirm your food order?");

    if (choice) {

        // Get customer name
        let customerName = prompt("Please enter your name:");

        if (customerName === null || customerName.trim() === "") {
            alert("Please enter a valid name. Order cancelled.");
            return;
        }

        // Calculate bill
        let subtotal = 0;

        cart.forEach(function(item) {
            subtotal += item.price * item.quantity;
        });

        let gst = subtotal * 0.05;

        const calculateDiscount = (amount) =>
            amount >= 500 ? amount * 0.10 : 0;

        let discount = calculateDiscount(subtotal);

        let finalTotal = subtotal + gst - discount;

        // Generate final bill
        let bill = `
            <h2>Campus Canteen - Final Bill</h2>
            <p>Customer Name: ${customerName}</p>
            <hr>
        `;

        cart.forEach(function(item) {
            bill += `
                <p>${item.name} × ${item.quantity}
                = ₹${item.price * item.quantity}</p>
            `;
        });

        bill += `
            <hr>
            <p>Subtotal: ₹${subtotal.toFixed(2)}</p>
            <p>GST: ₹${gst.toFixed(2)}</p>
            <p>Discount: ₹${discount.toFixed(2)}</p>
            <h3>Final Amount: ₹${finalTotal.toFixed(2)}</h3>
            <h3>Thank you for ordering!</h3>
        `;

        document.getElementById("billResult").innerHTML = bill;

        // Clear cart after successful order
        cart = [];
        displayCart();
    }
    else {
        alert("Your order has been cancelled.");
    }
});


// ADDING OF Libraries
// TYPEWRITER.JS LIBRARY
const typewriterElement = document.getElementById("typewriter");

if (typeof Typewriter !== "undefined" && typewriterElement) {

    const typewriter = new Typewriter(typewriterElement, {
        loop: true,
        delay: 75,
        deleteSpeed: 40,
        cursor: "|"
    });

    typewriter
        .typeString("Welcome to RGUKT Canteen!")
        .pauseFor(2000)
        .deleteAll()
        .typeString("Order Your Favourite Food!")
        .pauseFor(2000)
        .deleteAll()
        .typeString("Fresh Food, Happy Campus!")
        .pauseFor(2000)
        .deleteAll()
        .start();

} else {
    console.error("Typewriter library or HTML element not found.");
}

// PARTICLES.JS LIBRARY

particlesJS("particles-js", {

    "particles": {
        "number": {
            "value": 60,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },

        "color": {
            "value": "#0b3b27"
        },

        "shape": {
            "type": "circle"
        },

        "opacity": {
            "value": 0.5,
            "random": true
        },

        "size": {
            "value": 4,
            "random": true
        },

        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#B85C42",
            "opacity": 0.3,
            "width": 1
        },

        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out"
        }
    },

    "interactivity": {
        "detect_on": "canvas",

        "events": {
            "onhover": {
                "enable": true,
                "mode": "repulse"
            },

            "onclick": {
                "enable": true,
                "mode": "push"
            }
        },

        "modes": {
            "repulse": {
                "distance": 100,
                "duration": 0.4
            },

            "push": {
                "particles_nb": 4
            }
        }
    },

    "retina_detect": true

});

// VANILLA TILT.JS LIBRARY

VanillaTilt.init(document.querySelectorAll(".tilt-card"), {
    max: 20,
    speed: 600,
    perspective: 1000,
    scale: 1.05,
    glare: true,
    "max-glare": 0.3,
    easing: "cubic-bezier(.03,.98,.52,.99)",
    gyroscope: false
});

// gsap.js library
gsap.to("h1", {
    x: 100,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});
