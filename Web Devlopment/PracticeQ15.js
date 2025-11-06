//JS-PART2
//PracticeQ15(A)-Trafic light system
let color=green;
if (color==red){
    console.log("STOP!");
}
if (color==yellow){
    console.log("Slow Down!");
}
if (color==green){
    console.log("Go!");
}
//PracticeQ15(B)-popcorn prize
let size="S";
if (size==="XL"){
    console.log("Prize is 250 Rs.");
}
else if (size==="L"){
    console.log("Prize is 200 Rs.");
}
else if (size==="M"){
    console.log("Prize is 100 Rs.");
}
else if (size==="S"){
    console.log("Prize is 50 Rs.");
}
//PracticeQ15(C)-Good Strings
let str="aditya";
if(str[0]==="a" && str.length>3){
    console.log("Good Strings");
}
else{
    console.log("Not Good Strings");
}
//PracticeQ15(D)-weekdays
let DN=1;
switch (DN){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("tuesday");
        break;
    case 3:
        console.log("wednesday");
        break;
    case 4:
        console.log("thursday");
        break;
    case 5:
        console.log("friday");
        break; 
    case 6:
        console.log("saturday");
        break; 
    case 7:
        console.log("+++");
        break;  
    default: 
        console.log("+++");
        break; 
}
//JS-PART3
//PracticeQ15(E)
let msg="help!";
// My Method
// let newmsg=msg.trim().toUpperCase();
// console.log(newmsg);
// given solution
 console.log(msg.trim().toUpperCase());
//PracticeQ15(F)
//remember syntax to solve the question
let name1="ApnaCollege";
console.log(name1.slice(4,9));
console.log(name1.indexOf("na"));
console.log(name1.replace("Apna","Our"));
console.log(name1.slice(4));
let name2=name1.slice(4);
console.log(name2.replace("l","t").replace("l","t"));