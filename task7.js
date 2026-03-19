let loggedin = document.getElementById("loggedin");
let verified = document.getElementById("verified");
let banned = document.getElementById("banned");
let status = document.getElementById("status");

function checkStatus(){

    if(loggedin.checked && verified.checked && banned.checked){
        status.textContent = "Access Granted";
    }

    else if(loggedin.checked && !verified.checked){
        status.textContent = "Please verify your account";
    }

    else if(loggedin.checked && !banned.checked){
        status.textContent = "Account is banned";
    }

    else if(!loggedin.checked){
        status.textContent = "Please login first";
    }

}