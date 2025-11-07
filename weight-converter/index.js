const inputnumberel=document.getElementById('input-number')
const resultel=document.getElementById('result')
const errorel=document.getElementById('error')
let errorTime;
let resultTime;

function updateFunction()
{
if(inputnumberel.value<=0||isNaN(inputnumberel.value))
{
    errorel.innerText="Please eNTER VAILD NUMBER";
    clearTimeout(errorTime);
    errorTime=setTimeout(()=>{
        errorel.innerText="";
        inputnumberel.value="";
    },2000)
}
else{
    resultel.innerText=(+inputnumberel.value/2.2).toFixed(2);
    clearTimeout(resultTime);
    resultTime=setTimeout(()=>{
resultel.innerText="";
        inputnumberel.value="";
    },10000)
}
}
inputnumberel.addEventListener('input',updateFunction)