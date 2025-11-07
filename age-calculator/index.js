const btnel=document.getElementById('btn')
const birthdayel=document.getElementById('birthday')
const resultel=document.getElementById('result')
function calculateAge()
{
    const birthdayValue=birthdayel.value;
    if(birthdayValue=="")
    {
        alert("Please enter your birthday")
    }
    else{
        const age=getName(birthdayValue);
        resultel.innerText=`your age is ${age} years old`
    }

}

function getName(birthdayValue)
{
     const currentDate=new Date();
     const birthdayDate=new Date(birthdayValue);
     let age=currentDate.getFullYear()-birthdayDate.getFullYear();
     const month=currentDate.getMonth()-birthdayDate.getMonth();
     if(month<0||month===0 &&currentDate.getDate()-birthdayDate.getDate()
    )
{
    age--;
}
return age;
}

btnel.addEventListener('click',calculateAge)