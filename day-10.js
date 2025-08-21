/*function a(txt="Welcome", b_func){
onsole.log("Inside function A()")
console.log(b_func)
b_func()
}
function b(){
    console.log("Inside function B()")
}
a("Hello", b)*/


//object
//JSON -> Javascript object notation

let user={name:"John", age:30, email:"jhon@gmail.com"}
//console.log(user)
//alert(user.name)
console.log(user["user name"])
console.log(user["age"])
user["city"]="New York"
user.phone="25468697"



//let key=prompt("What prop you want to enter?")
//let value=prompt("Enter your fav" +key)
//user[fruit]=count

let key=prompt("that prop you want to delete?")  //delete the key=value
delete user[key]
console.log("\n")
//iterate over an object, aii the key value pairs
for(let key in user){
    console.log(key+":"+user[key])
}
key=prompt("Enter key to check if it exists")
console.log(key in user)

let a=user.copy()
a["isAdmin"]=true


//function as an expresion  in function argument
function ask(question, yes, no){
    if(confirm(question)) 
        yes()
    else no();
}
function showOk(){
    console.log("You agreed");
}
function showCancle(){
    alert("You cancled the execution");
}
ask("Are you over 16?", showOk, showCancle)