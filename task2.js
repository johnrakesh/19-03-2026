function button(){
    const input = document.getElementById("inputtext");
    const body = document.querySelector("body");
    let name = input.value;
    
    let div = document.createElement("div");

    div.textContent= `length : ${name.length}
                    uppercase: ${name.toUpperCase()}
                    lowercase : ${name.toLowerCase()}
                    First 3 letters: ${name.slice(0,4)}
                    Last 3 letters: ${name.slice(-3)}`
    

    body.append(div);

}
