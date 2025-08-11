
/*const profile={
    username:"shradhakhapra@",
    name: "shradha khapra",
    posts: 195,
    followers:569,
    following:4,
    isFollow:true,
}
//hey this an comment
console.log("hello wrld");
let a=5;
let b=2;
console.log(a+b,"a+b");
console.log(a-b,"a-b");*/
/*let num=10;
if(num%2==0)
   { console.log("Even");}
else
    {console.log("odd");
    }*/
    /*let vari="b";

    switch(vari){
        case "a":
            console.log("a");
            break;
        case "b":
            console.log("b");
            break;
        default: 
            console.log("s"); 
    }*/
   /*let num =prompt("Enter a number");
   console.log("num=",num);
   if(num%5==0)
    {
        console.log(num,"is a multiple of 5");
    }
    else
    {
        console.log(num,"is not a multiple of 5");
    }*/




/*let marks= prompt ("Enter marks of a student");
if (marks>=80 && marks<=100)
    {
        console.log("A");

    }
else if (marks<= 89 && marks>=70)
{
    console.log("B");

}
else if ( marks>= 60 && marks <= 69)
{
    console.log("C");
}
else if ( marks>= 50 && marks <= 59)
{
    console.log("D");
}
else if ( marks<= 49)
{
    console.log("F");
}*/

/*for(let i=1; i<=50; i++)
    {
        console.log("apna collage");
    }*/
//let size =0;
/*let str="Sanikaminwar";
for(let A of str){
    console.log("A=",A);
    size++;
}
console.log("String size",size);*/


/*console.log("Even numbers in between 0-100");
for(let i=0;i<=100;i++ )
    {
        if (i%2===0)
            {
                console.log(i);
            }
        else
        {
            continue;
        }
        
    }*/


// let usernum=35;
// let num=prompt ("Enter number");

// while(usernum!=num){
//     num=prompt("You entered wrong number try again ");

// }
// console.log("Congratulation you entered the correct one");

//special literals
// let price=100;
// let specialString='The price of mayonnies, tandoori ,cheese potato twister price is ${1+2+3}';
// console.log(specialString);
// let str="SAnikaMinwar";
// console.log(str.toUpperCase());
// let fullName= prompt("Enter full name");
// let username=`@${fullName}` + fullName.length;
// console.log(username);
// let marks=[85,97,44,37,76,60];
// let sum=0;
// for(i=0;i< marks.length;i++)
//     {
//         sum=sum+marks[i];
//     }
// let average= sum/marks.length;
// console.log(average);
// let price=[250,645,300,900,50];
// console.log(price);
// let vari=0;
// for(let i of price){
//     let discount =price[vari]*0.1;
//     price[vari]-=discount;
    
//     console.log(price[vari]);
//     vari++;
// }
// console.log(price);

// //ARRAY


// let comp=["Bloomberg","microsoft","uber","google","ibm","netflix"];
// console.log(comp);
// comp.shift();
// console.log(comp);
// comp.splice(1,1,"Ola");
// console.log(comp);
// comp.push("Amazon");
// console.log(comp);

// const arrowFunc=(a,b)=>{
//     console.log(a*b);
// }/
// function countVowels(str){
//     let count=0;
//     for(const char of str)
//     {
//         if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u")
//         {
//             count++;
//         }
//     }
//     console.log(count);
// }
// const arrowFunc=(str)=>{
//     let count=0;
//        for(const char of str)
//        {
//              if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u")
//             {
//                 count++;
//             }
//         }
//        console.log(count);

// }
// let arr=[1,2,3,4,5,6];
// let calSq=(i)=>{
//     console.log(i*i);}
// arr.forEach(calSq
// );
// let pArr=[12,34,56,57];
// let newArr=pArr.map((val)=>{
//     return val+5;
// })
// console.log(newArr);
// let arr=[34,45,97,59,90,97,88,90,45,35,49,48,90,45];
// let newArr=arr.filter((val)=>
// {
//     return val>=90;
// })
// console.log(newArr)

// let n=prompt("Enter a number");
// let arr= [];
// for(i=0;i<n;i++)

// {
//     arr[i]=i
//     +1;
// }
// console.log(arr);
// let sum=arr.reduce((prev,curr)=>{
//     return prev+curr;
// })
// console.log(sum)
// let fact=arr.reduce((prev,curr)=>{
//     return prev*curr;
// })
// console.log(fact)
// let h2=document.querySelector("h2")
// console.dir(h2.innerText)
// h2.innerText=h2.innerText+"From Apna Collage students"
// let divs=document.querySelectorAll(".box")
// console.log(divs)
// divs[0].innerText="new value"

// let nButton=document.createElement("button");
// nButton.innerText="Click me!";
// nButton.style.backgroundColor="red";
// nButton.style.color="white";
// document.querySelector("body").prepend(nButton);

// let para=document.querySelector("p");
// console.log(para)
// let mode=document.querySelector("#mode")
// let curMode="Light";//dark
// let body=document.querySelector("body");
// mode.addEventListener( "click",()=>{
//     if(curMode==="Light")
//     {
//         curMode="dark";
//         body.classList.add("dark");
//         body.classList.remove("light");
//     }
//     else{
//         curMode="Light"
//         body.classList.add("light");
//         body.classList.remove("dark");
//     }
//     console.log(curMode);
// }
// );
class user{
    constructor(name,email){
    this.name=name;
    this.email=email;}
    viewdata(){
        console.log(name,email);
    }



};
class admin extends user{
    editData(){
        console.log("edited one");
    }

}
let obj=new user("Sanika","ahdj@gmail.com");
let obj1=new admin();