


// EMAILJS

emailjs.init("YOUR_PUBLIC_KEY");



// CART

let items=[];
let total=0;


function add(name,price){

items.push({name,price});
total+=price;
update();

}


function remove(name,price){

let i=items.findIndex(x=>x.name==name);

if(i!=-1){
items.splice(i,1);
total-=price;
}

update();

}


function update(){

let cart=document.getElementById("cart");

cart.innerHTML="";


if(items.length==0){

cart.innerHTML="<li>No items added</li>";

}


items.forEach(x=>{

let li=document.createElement("li");

li.innerHTML=x.name+" ₹"+x.price;

cart.appendChild(li);

});


document.getElementById("total").innerHTML=total;

}




// SCROLL

function goBooking(){

document.getElementById("booking")
.scrollIntoView({behavior:"smooth"});

}




// BOOKING EMAIL

document.getElementById("bookForm")
.addEventListener("submit",function(e){

e.preventDefault();


emailjs.send(
"YOUR_SERVICE_ID",
"YOUR_TEMPLATE_ID",
{
name:name.value,
email:email.value,
phone:phone.value
});


document.getElementById("msg").innerHTML=
"Thank you For Booking the Service We will get back to you soon!";


});



// NEWSLETTER

document.getElementById("news")
.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("sub").innerHTML=
"Successfully subscribed!";

});



