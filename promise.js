// let p = new Promise((resolve,reject)=>{
//     let cal = 1 + 1 
//     if (cal == 2 )
//     {
//         resolve("promise resolved")
//     }
//     else {
//         reject("promise is rejected")
//     }
// })
// p.then((msg)=>{console.log(msg)}).catch((msg)=>{console.log(msg)})

// with simple callback 

// promise can be returned by a function and when it will be resolved 
let isSuccess = false
let isError = !isSuccess
function dowloadFile(successhandler, errorHandler) {
    if (isSuccess) {
        successhandler("file is downloaded successfully!")
    }
    else {
        errorHandler("Error ; file is not downloaded!")
    }
}

dowloadFile((msg) => {
    console.log(msg)
},
    (msg) => {
        console.log(msg)
    })

// same using promise 
function fileDownload() {
    return new Promise((resolve, reject) => {
        if (isSuccess) {
            resolve("file is downloaded !")
        }
        else {
            reject("Error ; file is not downloaded !")
        }
    })
}

fileDownload().then(
    (msg) => {
        console.log(msg)
    }
).catch(
    (msg) => {
        console.log(msg)
    }
)

// same implementation using async 
async function asyncFileDownload() {
    if (isSuccess) {
        return "file is downloaded!"
    }
    else {
        return "ERROR ; file is not downloaded !"
    }
}

asyncFileDownload().then(
    (msg) => {
    console.log(msg)
    }
).catch(
    (msg) => {
        console.log(msg)
    }
)


//async has two use case if a function is defined as async either it is calling a async function or itself is a async function 
// case 1 : if itself is async function then it will return always a promise object 
// case 2 : if it is calling another async function then either we need to use await to stop execution untill returned promise is resolved are can use .then .catch 

// case 2 example 
async function downloadFile_and_display(){
    const fileContent = await asyncFileDownload() //  downloading using async
    console.log(fileContent) // displaying 
}

downloadFile_and_display()