let cl = console.log;
let fun = function(){

    cl("Function says hello");
}

let getGreeting = function(name, timeOfDay){
    return "Good "+ timeOfDay + ", "
    
}

cl(getGreeting("Levi"));
cl(getGreeting("Nathan"));
cl(getGreeting("Bob"));
