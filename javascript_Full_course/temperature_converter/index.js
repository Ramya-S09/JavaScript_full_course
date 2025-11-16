let input=document.getElementById("input");
let farenhit=document.getElementById("tofarenhit");
let celcious=document.getElementById("tocelcious");
let output=document.getElementById("output");
let btn=document.getElementById("btn");
let temp;
btn.onclick()=function(){
    input=input.value;
    input=Number(input);
    if(farenhit.checked)
    {
          temp=(input+(9/5))*32;
          output.textContent=temp+"F";
    }
    else if(celcious.checked)
    {
       temp=(input-32)*(5/9);
      output.textContent=temp+"F";
    }
    else{
        output.textContent="choose a crt option";
    }

}
