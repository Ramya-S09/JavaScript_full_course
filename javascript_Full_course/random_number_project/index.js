let btn=document.getElementById('btn');
let label=document.getElementById('label');
let  random;
btn.onclick=function(){
     random=Math.floor((Math.random()*1000));
    label.textContent=random;
}