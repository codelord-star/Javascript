class Person{
    constructor(name,age){
        this.name=name
        this.age=age
    }
    greet(){
        console.log("Hello " +this.name+", you are "+this.age+" years old");
    }
}

const user=new Person("Jacob",18)
user.greet();
