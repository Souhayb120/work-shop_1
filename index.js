// code ...
var prompt = require('prompt-sync')();


function sonSour(){
    let countMovements = 0;
let n = Number(prompt('enter Stage Number : '));
if(n % 2 == 0){
    for(let i = 0 ; i < n ; i= i + 2){
    console.log('going ... stage : ' + i)
   countMovements++;
    }   
    console.log('you reached ur distination safly ' + n)
}else if(n % 2 != 0){
n = n + 1;
 for(let j = 0 ; j < n ; j = j + 2){
    console.log('going ... stage : ' + j)
   countMovements++;
    }
    n = n -  1
    console.log('you reached ur distination safly ' + n)
    countMovements++;
}
console.log(countMovements)
}

sonSour();