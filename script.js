javascript
// AMAZON CLONE ADVANCED FUNCTIONALITY


// -----------------------------
// SEARCH FUNCTION
// -----------------------------

const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

function performSearch(){

    let query = searchInput.value.toLowerCase().trim();

    if(query === ""){
        alert("Please enter something to search");
        return;
    }

    const boxes = document.querySelectorAll(".box");

    let found = false;

    boxes.forEach(function(box){

        let title = box.querySelector("h2").innerText.toLowerCase();

        if(title.includes(query)){

            box.scrollIntoView({
                behavior: "smooth"
            });

            box.style.border = "3px solid orange";

            found = true;

        }

    });

    if(!found){
        alert("No matching products found");
    }
}


// click search icon
if(searchIcon){
    searchIcon.addEventListener("click", performSearch);
}


// search using Enter key
if(searchInput){
    searchInput.addEventListener("keypress", function(event){

        if(event.key === "Enter"){
            performSearch();
        }

    });
}



// -----------------------------
// SIGN IN BUTTON
// -----------------------------

const signBtn = document.querySelector(".sign-btn");

if(signBtn){

    signBtn.addEventListener("click", function(){

        window.location.href = "login.html";

    });

}



// -----------------------------
// SEE MORE LINKS
// -----------------------------

const seeMoreLinks = document.querySelectorAll(".box-content p");

seeMoreLinks.forEach(function(link){

    link.style.cursor = "pointer";

    link.addEventListener("click", function(){

        let category =
        this.parentElement.querySelector("h2").innerText;

        alert("Opening category: " + category);

    });

});



// -----------------------------
// BACK TO TOP BUTTON
// -----------------------------

const backToTop = document.querySelector(".foot-panel1");

if(backToTop){

    backToTop.style.cursor = "pointer";

    backToTop.addEventListener("click", function(){

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}



// -----------------------------
// SIMPLE CART COUNTER
// -----------------------------

let cartCount = 0;

const cart = document.querySelector(".nav-cart");

if(cart){

    cart.addEventListener("click", function(){

        cartCount++;

        cart.innerHTML =
        '<i class="fa-solid fa-cart-arrow-down"></i> Cart (' + cartCount + ')';

    });

}



// -----------------------------
// BOX HOVER ANIMATION
// -----------------------------

const boxes = document.querySelectorAll(".box");

boxes.forEach(function(box){

    box.addEventListener("mouseenter", function(){

        box.style.transform = "scale(1.03)";
        box.style.transition = "0.3s";

    });

    box.addEventListener("mouseleave", function(){

        box.style.transform = "scale(1)";

    });

});



// -----------------------------
// PAGE LOAD MESSAGE
// -----------------------------

window.addEventListener("load", function(){

    console.log("Amazon Clone Loaded Successfully");

});


// -----------------------------
// CHATBOT SCRIPT
// -----------------------------

const icon = document.getElementById("chatbot-icon");
const container = document.getElementById("chatbot-container");
const closeBtn = document.getElementById("close-chat");
const sendBtn = document.getElementById("send-btn");
const input = document.getElementById("user-input");
const chat = document.getElementById("chat-messages");

icon.onclick = () => container.style.display = "flex";

closeBtn.onclick = () => container.style.display = "none";

sendBtn.onclick = sendMessage;

input.addEventListener("keypress",function(e){
if(e.key==="Enter") sendMessage();
});

function sendMessage(){

let text = input.value.trim();

if(text==="") return;

addMessage(text,"user-message");

input.value="";

showTyping();

setTimeout(()=>{

removeTyping();

let reply = getBotReply(text);

addMessage(reply,"bot-message");

},1000);

}

function addMessage(text,className){

let msg = document.createElement("div");

msg.className = className;

msg.innerText = text;

chat.appendChild(msg);

chat.scrollTop = chat.scrollHeight;

}

function showTyping(){

let typing = document.createElement("div");

typing.className="typing";

typing.id="typing";

typing.innerText="Bot is typing...";

chat.appendChild(typing);

}

function removeTyping(){

let typing=document.getElementById("typing");

if(typing) typing.remove();

}

function getBotReply(text){

text=text.toLowerCase();

if(text.includes("hello"))
return "Hello! Welcome to Amazon.";

if(text.includes("order"))
return "You can check your orders in 'My Orders'.";

if(text.includes("return"))
return "Products can be returned within 7 days.";

if(text.includes("payment"))
return "We support UPI, cards and net banking.";

return "Sorry, I didn't understand that.";

}

