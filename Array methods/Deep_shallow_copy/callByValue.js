// stack to store primitive values
// heap - to store non primitive values array , object , function

/* 

stack (before modification):

|address | variable | value |
|--------|----------|-------|
|0x100   |    x     |  10   |
|0x104   |    y     |  10   |

*/

let x=10;

let y=x;

x=20;

y=20;

console.log(x,y);