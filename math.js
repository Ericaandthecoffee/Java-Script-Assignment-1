
function factorial(n){
    let result = 1;
    for(let i = 1; i<= n; i++){
        result *= i;
    }
    return result;
}
console.log(factorial(5));


function prime(n){
    if (n<2){
        return false;
    }
    for(let i=2; i<n; i++){
        if(n % i === 0){
            return false;
        }

    }
    return true
} 
console.log(prime(9));


function fibonacci(n) {
    let sequence = [];
    let a = 0;
    let b = 1;

    for (let i = 0; i < n; i++) {
        sequence.push(a);

        let next = a + b;
        a = b;
        b = next;
    }

    return sequence;
}

console.log(fibonacci(10));