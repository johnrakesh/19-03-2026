let input = document.getElementById("input");
let number = document.getElementById("number");
let string = document.getElementById("string");
let boolean = document.getElementById("boolean");

let buttons = document.querySelector(".buttons");
let inputtext = "";

buttons.addEventListener("click",(e)=>{


    if(e.target.id === "number"){
        inputtext = Number(input.value);

        console.log("number clicked");
        console.log(typeof(inputtext));
        
        
    }
    if(e.target.id === "string"){
        console.log("string clicked");
        inputtext = String(input.value); 
        console.log(typeof(inputtext));
    }
    if(e.target.id === "boolean"){
        console.log("boolean clicked");
        inputtext = Boolean(input.value); 
        console.log(typeof(inputtext));
    }

})