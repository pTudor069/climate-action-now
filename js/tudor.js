// Calculator – Tudor Puiu

const calculateBtn = document.getElementById("calculateBtn");
const message = document.getElementById("result");
const tipBox = document.getElementById("tip");


calculateBtn.addEventListener("click", function () {
  const transport  = document.getElementById("transport").value;
  const kmText = document.getElementById("km").value;
  const km = Number(kmText);
  const diet = document.getElementById("diet").value;
  
  
  if (kmText === "" || km < 0) {
	message.textContent = "Please enter km.";
	tipBox.textContent = "";
	return;
		}
		let transportFactor = 0;
		if (transport === "car") {
			transportFactor = 0.17;
		} else if (transport === "bus") {
			transportFactor = 0.10;
		} else if (transport === "train") {
			transportFactor = 0.04;
		} else {
			transportFactor = 0;
		}
		const transportCO2 = km * transportFactor;
		
		let dietCO2 = 0;
		if (diet === "meat") {
			dietCO2 = 50;
		} else if (diet === "somemeat") {
			dietCO2 = 39;
		} else if (diet === "vegetarian") {
			dietCO2 = 27;
		} else {
			dietCO2 = 20;
		}
		const total = transportCO2 + dietCO2;
		const rounded = total.toFixed(1);
		message.textContent = rounded + " kg CO2 a week";
		
		if (total > 60) {
			tipBox.textContent = "Try taking the bus or train more often.";
		} else if (total > 40) {
			tipBox.textContent = "Try not eating meat for a day.";
		} else {
			tipBox.textContent = "Nice one, you're doing well.";
		}
});