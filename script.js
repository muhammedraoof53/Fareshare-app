
const foodList = document.getElementById("foodList");

function addFood(){
const name = document.getElementById("foodName").value;
const quantity = document.getElementById("quantity").value;
const price = document.getElementById("price").value;
const location = document.getElementById("location").value;

if(!name || !quantity || !price || !location){
alert("Please fill all fields");
return;
}

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<h3>${name}</h3>
<p><b>Quantity:</b> ${quantity}</p>
<p><b>Price:</b> ${price}</p>
<p><b>Location:</b> ${location}</p>
<button onclick="reserveFood(this)">Reserve</button>
`;

foodList.appendChild(card);

document.getElementById("foodName").value="";
document.getElementById("quantity").value="";
document.getElementById("price").value="";
document.getElementById("location").value="";
}

function reserveFood(btn){
btn.innerText = "Reserved ✅";
btn.disabled = true;
}
