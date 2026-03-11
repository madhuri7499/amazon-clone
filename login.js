const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function(){

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

if(email === "" || password === ""){
    alert("Please enter email and password");
    return;
}

alert("Login Successful!");

window.location.href = "index.html";

});