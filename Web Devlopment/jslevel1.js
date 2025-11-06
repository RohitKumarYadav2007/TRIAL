// console.log("Rohit Kumar yadav");
// let a=3,b=5;
// let sum=a+b;
// let mul=a*b;
// console.log("Sum is:",sum);
// console.log("Multipication is:",mul);
// console.log("Rohit Kumar yadav","ABIC",2+0+0+5);
// c=50;
// console.log(`Your total recharge bill ${c}rupees`);
// let FN=prompt("Enter The Fristname");
// let LN=prompt("Enter The Lastname");
// let msg=FN+" "+LN;
// console.log(msg);
// js part-4
// const favgame="pubg";
// let guess=prompt("guess my favorite game");
// while((guess  != favgame) ){
//     if (guess == "quit"){
//         console.log("you are quit!");
//         break;
//     }
//     guess=prompt("sorry!you are wrong please try again");
// }
// if(guess==favgame){
//     console.log("Congratulation!");
// }
// let fruits=["mango","apple","banana","litchi","orange"]
//     for(let i=fruits.length-1;i>=0;i--){
//             console.log(i,fruits[i])
// }
let students=[["aman",95],["shardha",94.4],["karan",100]];
for(let i=0;i<students.length;i++){
    console.log(`info of student #${i}`);
    for(let j=0;i<students[i].length;j++){
        console.log(students[i][j]);
    }
}