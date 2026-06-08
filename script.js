let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach(function(btn){

    btn.addEventListener("click", function(){

       let value = btn.innerText;

        if(value === "C"){
            display.value = "";
        }
        else if(value === "="){

            display.value = eval(display.value);

        }
        else if (value === '!') {
            display.value = display.value.slice(0, -1);
        }
        else{
            display.value += value;
        }

    });

});