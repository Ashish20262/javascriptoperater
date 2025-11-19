var a=10
var b=20

console.log(a)
console.log(b)

a = a+b
b = a-b
a = a-b

console.log("a=", a)
console.log("b=", b)

var temp = a
b = a
b = temp

console.log("a=", a)
console.log("b=", b)