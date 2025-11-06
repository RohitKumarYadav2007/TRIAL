// JS part -2 
// Q1
// let Num=11;
// if (Num%10==0){
//     console.log("good");
// }else{
//     console.log("bad");
// }
// Q2
// let Name = prompt("Enter the Name");
// let age = prompt("Enter the age");
// // my method
// // let msg = (`${Name} is ${age} years old.`);
// // alert (msg);
// // given solution
// alert(`${Name} is ${age} years old.`);
// Q3
// let quater=8;
// switch (quater){
//     case 1:
//         console.log("Quarter1:January,February,March");
//         break;
//     case 2:
//         console.log("Quarter2:April,May,June");
//         break;
//     case 3:
//         console.log("Quarter3:July,August,September");
//         break;
//     case 4:
//         console.log("Quarter4:October,November,December");
//         break;
//     default:
//         console.log("Quarter is not exist");
//         break;
// }
// Q4
// let str="ahsvbj";
// if ((str[0]==="A" || str[0]==="a") && (str.length>5)){
//     console.log("Golden string");
// }else {
//     console.log("Bad string");
// }
// Q5
// let a=8;
// let b=15;
// let c=21;
// my method
// if (a>b && a>c){
//     console.log("a is the largest of 3 numbers");
// }
// else if(b>a && b>c) {
//     console.log("b is the largest of 3 numbers");
// }
//  else if(c>a && c>b){
//     console.log("c is the largest of 3 numbers");
// }
// given solution
// if (a>b){
//     if(a>c) {
//         console.log(a, "is largest");
//     } else {
//     console.log(c, "is largest");
//     }
// }else {
//     if(b > c) {
//         console.log(b, "is largest");
//         } else {
//         console.log(c, "is largest");
//         }
// }
// Q6
// my method
// let num1="32";
// let num2="47852";
// if (num1[num1.length-1]===num2[num2.length-1]){
//    console.log("2 numbers have the same last digit"); 
// } else{
//     console.log("2 numbers have Not the same last digit"); 
// }
// given solution
// let num1=32;
// let num2=47852;
// if ((num1%10)==(num2%10)){
//    console.log("numbers have the same last digit is",num1%10); 
// } else{
//     console.log("2 numbers don't have  the same last digit"); 
// }
