// class main{
//     area(){
//         console.log("this is area");
//     }
// }
// class rectangle extends main{
//     name="rectangle"
    
// }
// const r=new rectangle();
// console.log(r.name);
// r.area();

class main{
    area(){
        console.log("this is area");
    }
}
class sub extends main{
    area(){
        console.log("this is sub area");
        super.area();
    }
}
const s=new sub();
s.area();

