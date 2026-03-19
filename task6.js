let input = document.getElementById("text");
let p = document.querySelector("p");

function showGrade(){

    let marks = input.value;

    if(marks>100)
    {
        p.textContent = "Invalid Input";
    }else if(marks>=70 && marks<=100){
        p.textContent = "A Grade";
    }else if(marks>=50 && marks<=69){
        p.textContent = "B Grade";
    }else if(marks>=30 && marks<=49){
        p.textContent = "C Grade";
    }else if(marks<=29){
        p.textContent = "Fail";
    }
    
}