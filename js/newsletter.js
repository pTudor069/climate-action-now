// Newsletter – Tudor Puiu

const subscribeBtn = document.getElementById("subscribeBtn");
const emailMsg = document.getElementById("emailMsg");

subscribeBtn.addEventListener("click", function (){
	const emailText = document.getElementById("email").value;
	
	if (emailText === "" || !emailText.includes("@")) {
		emailMsg.textContent = "Please enter a valid email.";
	} else {
		emailMsg.textContent = "Thanks for subscribing!";
	}	
});