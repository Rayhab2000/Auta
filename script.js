let favouriteNumber = 20
console.log(favouriteNumber)


//=====Conditions=====
let age = 20
if (age === 18){
    console.log("you're an adult")
} else{
    console.log("you're not an adult")
}


//====Funtcions=====
function nextInLine(arr, item){

    arr.push(item);
    arr.shift();
    return item;
}

let testArr = [1,2,3,4,5];

console.log("Before:" + JSON.stringify(testArr));
console.log(nextInLine(testArr, 6));
console.log("After:" + JSON.stringify(testArr));


//====Boolean=====
function welcomeToBoolean(){
    return false;
}

console.log(welcomeToBoolean());

//====Condition Statements=====
function ourTrueOrFalse(isItTrue){
    if (isItTrue){
        return "Yes, it's true";
    }
    return "No,it's false";
}

function trueOrFalse(wasThatTrue){
if (wasThatTrue){
        return "Yes, it's true";
    }
    return "No,it's false";
}

console.log(trueOrFalse(true));
console.log(trueOrFalse(false));
trueOrFalse(true);
