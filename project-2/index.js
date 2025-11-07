const btn=document.getElementById('calculate')
const billInput=document.getElementById('bill')
const tipInput=document.getElementById('tip')
const total1=document.getElementById('total')
function Logic()
{
    const billVlue=billInput.value;
    const tipValue=tipInput.value;
    const totalValue=billVlue*(1+tipValue/100);
    total1.innerText=totalValue.toFixed(2);
}
btn.addEventListener('click',Logic)