let a = "hello"
// olleh

function reverse(str){
    if(str.length === 0){
        throw new Error("string is empty")
    }

    let reversed = ''
    for (let i = str.length; i > 0; i--) {
        reversed+=str[i-1]
    }
    return reversed
}
console.log(reverse(a))

console.log(reverse(5))
console.log(reverse(""))
console.log(reverse(true))


let a = [1,2,3]
const b = [-1,-3,4,5]

function largest(arr){

}

