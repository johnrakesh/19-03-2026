let inputarea = document.getElementById("inputarea");
let button = document.querySelector("#buttons");
let body = document.querySelector("body");

let text = "";
console.dir(inputarea);

inputarea.addEventListener("keyup", () => {
    text = inputarea.value;
    console.log(text);
})

button.addEventListener("click", (e) => {

    switch (e.target.textContent) {
        case "+":
            console.log("addition clicked");
            text = text + "+";
            inputarea.value = text;
            console.dir(Object.getPrototypeOf(inputarea));
            inputarea.focus();


            break;
        case "-":
            console.log("substraction clicked");
            text = text + "-";
            inputarea.value = text;
            inputarea.focus();
            break;
        case "x":
            console.log("Multiplication clicked");
            text = text + "x";
            inputarea.value = text;
            inputarea.focus();
            break;
        case "/":
            console.log("division clicked");
            text = text + "/";
            inputarea.value = text;
            inputarea.focus();
            break;
        case "%":
            console.log("percentage clicked");
            text = text + "%";
            inputarea.value = text;
            inputarea.focus();
            break;
        case "=":
            console.log("= clicked");
            let operator = text.match(/[+\-x/%]/)[0];
            let [first, second] = text.split(/[+\-x/%]/).map(Number);
            let result;

            switch (operator) {
                case "+":
                    result = first + second;
                    break;
                case "-":
                    result = first - second;
                    break;

                case "x":
                    result = first * second;
                    break;

                case "/":
                    result = first / second;
                    break;

                case "%":
                    result = first % second;
                    break;
            }

            inputarea.value = result;

            break;
    }



    // let [firstnumber, secondnumber] = value.match(/\d+/g).map(Number);
    // let operator = value.match(/[+\-x/%]/)[0];

    // console.log(firstnumber, secondnumber,operator);
})
