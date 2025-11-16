let label=document.getElementById("label");
let input=document.getElementById("input").value;
let button=document.getElementById("btn");
button.onclick=function(){
    input=Number(input);
    if(input<=0)
    {
        label.textContent=`Enter a valid age`;
    }
    else if(input<18)
    {
        label.textContent=`You are not eligible to vote`;
    }
    else
    {
        label.textContent=`You are eligible to vote`;
    }
}