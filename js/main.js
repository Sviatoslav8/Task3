//Task 1

const NumbersReturn = function(num1,num2){
    if(num1 < num2)
        return -1;
    if(num1 > num2)
        return 1;
    if(num1 == num2)
        return 0;
}

console.log(NumbersReturn(40,30));
console.log(NumbersReturn(30,30));
console.log(NumbersReturn(20,30));

//Task 2

const area = function(a,b = 0){
    if(b == 0){
        return a * a;
    }
    else{
        return a * b;
    }
}

console.log(area(20,30));
console.log(area(20));

//Task 3
const NumbersToNumber = function(a,b,c){
    return String(a) + b + c;
}

console.log(NumbersToNumber(2,3,5));

//Task 4

const GetSumNumber = function(num){
    let sum = 0;
    let str = String(num);
    for(let i = 0; i < str.length; i++){
        sum += +str[i];
    }
    return sum;
    
}

console.log(GetSumNumber(345));

//Task 5

const calculate = function(a,b,operation){
    switch(operation){
        case "+": return a + b;break;
        case "-": return a - b;break;
        case "*": return a * b;break;
        case "/": if(b !== 0){
            return a / b;
        }else{
            alert("Error")
        }break;
        default: alert("Error");break;
    }
}

console.log(calculate(23,-4,"+"));
console.log(calculate(23,5,"-"));
console.log(calculate(23,8,"*"));
console.log(calculate(21,3,"/"));
console.log(calculate(23,0,"/")); 

//Task 6

const average = function(...numbers){
    let avg = 0;
    let i = 0;
    for( i = 0;i<numbers.length;i++){
        avg += numbers[i];
    }
    return avg / i;
}

console.log(average(10,40,30,90,90));

//Task 7

(function(n) {
    console.log( n % 2 == 0);
})(5);

//Task 8 

const sumTo = function(n) {
    if(n == 1){
        return 1;
    }
    let sum = n + sumTo(n - 1);

    console.log(sum);
    return sum;
}

sumTo(5);

//Task 9

const repeatString = function(str, times) {
    for(let i = 0; i < times;i++){
        console.log(str);
    }
}

repeatString("hello",7);

//Task 10

const triengle = function(a,b,c){
    return a + b > c && b + c > a && a + c > b;
}

console.log(triengle(20,30,40));
console.log(triengle(2,30,40));