let username = document.getElementById("username");
let password = document.getElementById("password");
let loginbtn = document.getElementById("btn");

let body = document.querySelector("body");

function login(){

    if(username.value == "")
    {
        let usererror = document.getElementById("usererror");
        usererror.textContent = "username cannot be empty";
        usererror.style.color = "red";
        usererror.style.fontSize = "15px";
    }
    if(password.value == "")
    {
        let passworderror = document.getElementById("passworderror");
        passworderror.textContent = "password cannot be empty";
        passworderror.style.color = "red";
        passworderror.style.fontSize = "15px";
    }

    }
