//Math Object Methods
let x=-10.55;
let y=4;
let z=2;
console.log(Math.round(x));
console.log(Math.floor(x));
console.log(Math.ceil(x));
console.log(Math.sqrt(y, z));
console.log(Math.pow(y, z));
console.log(Math.abs(x));
console.log(Math.log(y));
console.log(Math.max(x,y,z));
console.log(Math.min(x,y,z))
console.log(Math.sin(y));
console.log(Math.cos(y));
console.log(Math.tan(y));
console.log(Math.exp(y));
console.log(Math.trunc(x));


//Random Number Generation
let rendom=Math.floor(Math.random()*6)+1; // produce the random number between 0 to 6
console.log(rendom);
let min=50;
let max=100;
let randomInRange=Math.floor(Math.random()*(max-min+1))+min; // produce the random number between 50 to 100
console.log(randomInRange);