//function fun(n){
//    return n*2;

//}
//let ch =fun(4)
//console.log(ch);
//let array =["apple","banana","grapes","mango",]
//console.log(array);

// let fruit=["banana","apple","grapes","mango","kiwi"]
// for(let i=0;i<fruit.length;i++){
//     console.log(fruit[i]);
// }
// fruit.push("pappya")
// console.log("added pappya",fruit);
// fruit.pop()
// console.log("after pop",fruit);
// fruit.unshift("kiwi")
// console.log("after unshift",fruit);
// fruit.shift()
// console.log("after shift",fruit);
// fruit.includes("mango")
// console.log("includes mango",fruit);
// console.log(fruit.indexOf("grapes"));

let arr =[2,4,6,8 ]
let newArr=arr.map(function(n){
    return n*2;
})
console.log(newArr);
let arr2 =[10,25,30,5,60]

let filterArr=arr2.filter(function(n){
    return n>20;
}
)
console.log(filterArr);

let arr3 =[1,2,3,4,5]
let reduceArr=arr3.reduce(function(accumulator,currentValue){
    return accumulator + currentValue;
},0)
console.log(reduceArr);
