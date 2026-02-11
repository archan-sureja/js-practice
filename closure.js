// function x(){
//     var i=1;
//     setTimeout(function (){
//         console.log(i);
//     },3000);
//     console.log("this will be printed before i")
// }
// x();

function x(){
    let x = 0;
    var a = 0;
    const z = 0;
    function y(){
        console.log(x,z)
    }
    y();
}
x();