const startbutton=document.getElementById('start-button')
const stopbutton=document.getElementById('stop-button')
const resetbutton=document.getElementById('reset-button')
const timer=document.getElementById('timeout')
 let timeout=1500;
 let interval;
function updateFunction()
{
   let minutes=Math.floor(timeout/60);
   let seconds=timeout%60;
   let formatedtime=`${minutes.toString().padStart(2,0)}:${seconds.toString().padStart(2,0)}`
   timer.innerHTML=formatedtime;

}
function setTimer()
{
    if (interval) return; 
    interval=setInterval(()=>{
     timeout--;
updateFunction();
if(timeout==0)
{
    alert("your timeout");
    timeout=1500;
updateFunction();
}




    },1000)
}
function stopTimer()
{
    clearInterval(interval);
    interval = null;
}
function resetTimer()
{
    clearInterval(interval);
    timeout=1500;
    updateFunction();
}
startbutton.addEventListener('click',setTimer);
stopbutton.addEventListener('click',stopTimer);
resetbutton.addEventListener('click',resetTimer)