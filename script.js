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

// Window and Document events
// 1.DOMContentLoaded
document.addEventListener("DOMContentLoaded", function(){
    console.log("HTML document loaded successfully");
});

// 2. load
window.addEventListener("load", function(){
    console.log("Complete webpage loaded");
});

// 3. Resize
window.addEventListener("resize", function(){
    console.log("Window Width: " + window.innerWidth);
    console.log("Window Height: " + window.innerHeight);
});

// 4. Scroll
window.addEventListener("scroll", function() {
    console.log("Page is scrolling");
});
