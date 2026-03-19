function findPrice(){

    let fruit = document.getElementById("fruit").value;
    let price = document.getElementById("price");

    switch(fruit){

        case "apple":
            price.textContent = "Apple price: ₹120 per kg";
            break;

        case "banana":
            price.textContent = "Banana price: ₹60 per dozen";
            break;

        case "orange":
            price.textContent = "Orange price: ₹80 per kg";
            break;

        case "mango":
            price.textContent = "Mango price: ₹150 per kg";
            break;

        default:
            price.textContent = "Please select a fruit";
    }

}