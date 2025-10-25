let memory = 0;
const input = document.querySelector("input")
let string = "";

let button = document.querySelectorAll(".button");

Array.from(button).forEach((button)=> {
    button.addEventListener("click",(e)=>{

        if (e.target.innerHTML == "=") {
            string = eval(string)
            input.value = string    
        }

        else if(e.target.innerHTML == "C"){
            string = ""
            input.value = string
        }
        else if(e.target.innerHTML.trim() == "M+"){
            memory += parseFloat(input.value)
            input.value = memory
        }
        else if(e.target.innerHTML.trim() == "M-"){
            memory -= parseFloat(input.value)
            input.value = memory
        }
        else if(e.target.innerHTML.trim() == "MC"){
            memory=0
            string = ""
            input.value = ""
            
        }

        

        else{
            string = string + e.target.innerHTML;
            input.value = string
        }

    });
    
});