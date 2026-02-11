setTimeout(function (){
    console.log("this will be printed last")
},0)
function x(y){
    y();
    console.log("X is finished")
}
x(()=>{console.log("Y is called")})