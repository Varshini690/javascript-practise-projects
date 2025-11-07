const bodydf=document.querySelector("body")
bodydf.addEventListener("mousemove",(event)=>{
    const xs=event.offsetX;
    const ys=event.offsetY;
    const spanel=document.createElement("span")
    spanel.style.left=xs+"px";
    spanel.style.bottom=ys+"px";
    const size=Math.random()*100;
    spanel.style.width=size+"px";
    spanel.style.height=size+"px";
    bodydf.appendChild(spanel);
setTimeout(()=>{
spanel.remove()
},3000)


})
