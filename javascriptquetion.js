//Q:1   swap two variabels
let a = "fatimah";
let b = "lila";
[a, b] = [b, a];
console.log(a); 
console.log(b);


//Q:2   check if the number is odd or even
  function xx (num) {
  return num % 2 === 0 ? "even": "odd";
}
console.log(xx(5));  // Section B
console.log(xx(8));  // Section A


//Q:3  factorial of number

function factorial(y) {
  if (y < 0) return "Invalid";
  if (y === 0) return 1;
  return y * factorial(y - 1);
}
console.log (factorial(5)); 



//Q:5 largest num
let m = 30, l = 50, c = 10;
console.log(Math.max(m, l, c)); 

//Q:6  fibonacci sequance

function fibo (nn){

let aa=0 ;
let bb=1;
for (let ii= 0; ii<=nn;ii++ )
{
  console.log(aa);
  let sum=aa+bb;
  aa=bb;
  bb=sum;

}
}fibo(10);


//Q7:sum of digit
 function sum2(qq,rr){
  
  console.log(qq+rr);

 }
 sum2(44,50);

 //Q8:Check prime number

 function prim(nnn){
  
  for (let cc=0;cc<=nnn;cc++){
  if( cc % 2===1 )
  {
    console.log(cc);
  }}
 }prim(15);

 //Q9:revers string
 let z =[];
 function reverss (f,g){
z=[f,g]
  console.log(z.reverse())
 }reverss(3,6);

 //Q:10 find the factorial of number using aloop

 function factor (xxxx){
  let ress = 1;
  for (let z=1 ;z<=xxxx;z++){
    ress *= z;
  }
  return(ress);
 }
 console.log(factor(5));

 //Q:11 find the GCDof two numقاسم المشترك الاكبر 

 function gcd (ww,tt){
  while(tt!==0){
    let d=tt;
    tt=ww%tt;
    ww=d;

  }
  return(ww)
 }
 console.log(gcd(12,8));


 //Q12:check if the number is perfect
 
 function perf (vvv){
  
  let sum3 =0;
for (let ee=1 ;ee<vvv;ee++){
  if(vvv % ee === 0){
    sum3=sum3+ee;
  console.log(sum3);
  }}
  
  if (sum3 == vvv ){
    console.log("perfctnumber");
   } else{
    console.log("unperfectnumber");
   }
 }
 perf (6);
 
 //Q13:lcdالرقم الاقل يقبل القسمة اكثر منهم الاثنين
 function lcd (u,p){

  let maxx =(u>p) ? u:p;
  for (let jj=maxx ;jj<100  ;jj++)
  {
    if(jj % u == 0 && jj % p == 0){
      return(jj);}
  }
  
 }
  console.log(lcd(4,6));


  //Q14 remove dupplicat from an array

let num22=[1,2,3,3,5,6,6,7,8,2];
  let uniqee =[...new Set(num22)];
  console.log(uniqee);

  //Q15 sum of element in array
  let ap=[1,2,3,4];
  
  let sum5 =0
  for(let nn=0;nn<ap.length;nn++) {
     sum5 =sum5 +ap[nn];
  }   
   console.log(sum5);
   

   //Q16 find maximum number in array
   
let arrayy=[40,30,90,95];
let maxs = arrayy[0];


for(let n=0 ; n<arrayy.length; n++){
  if(maxs<arrayy[n+1])
    {
    maxs=arrayy[n+1];
  }

}
  console.log(maxs);

//Q17 minimum number in array

let arrayy2=[20,30,70,60];
let min =arrayy2[0];
for(let n1=0 ;n1 < arrayy2.length;n1++){
  
  if(min >arrayy2[n1 +1]){
    min=arrayy2[n1 +1]
   } 
  
  

}
  console.log(min);



  //Q18 common elements between two array

 let a1 =[2,3,4,51,6];
 let b1 =[2,7,8,9,51,6];
 let common =a1.filter(x=>b1.includes(x));
 console.log(common);

 //Q19 occurrences inarrayالتكرار
 let  texte="how are you";
 let count = {} ;//object
 for (let char of texte)// رح يمر على كل حرف في تكست
 {
count[char]=(count[char]||0)+ 1;
 }
 console.log(count);

 //Q20 find the index in an array
 let array1=[2,'w',66,'k'];
  console.log(array1.indexOf('k'));


  //Q21 Sort array
  let array2 =[2,88,3,33,1,0,66,30];
  console.log(array2.sort( ));

  //Q22 convert string to an array

  let xz= "ahmad";
  let arr =xz.split("");
  console.log(arr);
  let ss =[...xz];//طريقة اخرى
  console.log(ss);
  
  // Q24 find the lingth of string
  let ss1 ="fatimah";
  let ss2=[...ss1];
  console.log(ss2.length);
  //Q25 convert string to apper case

  let ss3=ss1.toUpperCase("");
  console.log(ss3);

  //Q26 CONVER STRING TO LOWER CASE
  let ss4= ss1.toLowerCase("");
  console.log(ss4);
  //Q27 check if the stringcountain sub string
  console.log(ss1.includes("fa"));


  //Q29: get the character with indix
  console.log(ss1.indexOf("h"));

  //Q30 check if the string startspicific sub

  console.log(ss1.startsWith("f"));

  //Q31:end sub string
  console.log(ss1.endsWith("h"));


  //Q35: convert nuber to string
  let ccc=[4,3,2];
  
console.log(ccc.toString( ));

//Q:37 
let currentdate = new Date();
console.log(currentdate);

//Q38 day

console.log(currentdate.getDay());//هذه الطريقة تطبع ارقام وليس اسماء
let days=['sunday' ,'monday','tuseday','wensday','thursday','friday','saturday'];//استخدمت هاي الطريقة حتى يخزن اسماء وليس ارقام
let today =days[currentdate.getDay()];
console.log(today);
//Q40 length of array
let vvvv=[1,7,0,8,5,7,4];
console.log(vvvv.length);