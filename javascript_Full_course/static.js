class Main{
    static name="ramya";
    username;
    static getname()
    {
        return this.name;
    }
    constructor(username)
    {
        this.username=username;
    }

}
console.log(Main.name);
console.log(Main.getname());
const m=new Main("ramana");
console.log(m.username);