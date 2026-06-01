let a = 7;
let t=0;
let b=0;
for(let i=1;i<=a;i++)
{
    if(a%i==0)
        t++;
    else
        b++;
}
if(t==2)
    console.log("It is a Prime Number")
else
    console.log("It is not a Prime Number")
