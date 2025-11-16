function updateclock(){
    const d=new Date();
    let hours=d.getHours().toString().padStart(2,0);
    let minutes=d.getMinutes().toString().padStart(2,0);
    let seconds=d.getSeconds().toString().padStart(2,0);
    let meridian=hours>=12?"PM":"AM";
    let string=`${hours}:${minutes}:${seconds} ${meridian}`;
    let output=document.getElementById("clock");
    output.textContent=string;
}
updateclock();
setInterval(updateclock,1000)