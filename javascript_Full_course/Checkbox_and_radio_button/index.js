let label = document.getElementById('label');
let checkbox1 = document.getElementById('checkbox1');
let checkbox2 = document.getElementById('checkbox2');
let radio1 = document.getElementById('radio1');
let radio2 = document.getElementById('radio2');
let radio3 = document.getElementById('radio3');
let button= document.getElementById('btn');
button.addEventListener('click', function(){
   
     if(checkbox1.checked){
        label.textContent = "you are subscribed to term and conditions 1";
    }   
    else {
        label.textContent = "You are not subscribed to term and conditions 2";
    }
    if(radio1.checked){
        label.textContent = "you pay a amount using visa ";
    }
    if(radio2.checked){
        label.textContent = "You pay a amount using mastercard ";
    }
    if(radio3.checked){
        label.textContent  = "You pay a amount using paypal ";
    }
    
});

