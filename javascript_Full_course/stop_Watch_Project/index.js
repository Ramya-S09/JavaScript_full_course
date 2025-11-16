
let start=document.getElementById("start");
let stop=document.getElementById("stop");
let reset=document.getElementById("reset");
function updateclock(){
    const d=new Date();
    let hours=d.getHours().toString().padStart(2,0);
    let minutes=d.getMinutes().toString().padStart(2,0);
    let seconds=d.getSeconds().toString().padStart(2,0);
    //let meridian=hours>=12?"PM":"AM";
    let string=`${hours}:${minutes}:${seconds}`;
    let output=document.getElementById("header");
    output.textContent=string;
}
updateclock();
setInterval(updateclock,1000)