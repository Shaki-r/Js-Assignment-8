
const matrix1=[
    [5,6,7],
    [9,5,6],
    [2,7,10]
]
const matrix2= [
    [10,25,8],
    [6,4,11],
    [8,16,20]
]
let result=[[],[],[]]
 for(let i=0; i<matrix1.length; i++){
    for(let j=0; j<matrix1[i].length; j++){
        let save=matrix1[i][j]+matrix2[i][j]
        result[i].push(save)
    }

 }
console.log(result,"done");

