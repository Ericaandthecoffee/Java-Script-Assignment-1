let numbers = [12,56,2,99];
 
function maximum(){
let max = numbers[0];
for (let i=0; i<numbers.length; i++){
    if(numbers[i]>max){
        max = numbers[i];
    }
}
return max
}
console.log(maximum());



function minimum(){
    let min = numbers[0];
    for(let i = 0; i< numbers.length; i++){
        if(numbers[i]<min){
            min =numbers[i];
        }
    }
    return min;
}
console.log(minimum());



function sum(){
    return 12 + 56 + 2 + 99;
}
console.log(sum());



function filter(){
    let odd = [];
    for(let i=0; i<numbers.length; i++){
        if(numbers[i] % 2 !==0){
            odd.push(numbers[i]);
        }
    }
    return odd
}
console.log(filter());