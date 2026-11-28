// Calculator – Tudor Puiu

const calculateBtn = document.getElementById("calculateBtn");
const message = document.getElementById("result");

calculateBtn.addEventListener("click", function () {
  const transport  = document.getElementById("transport").value;
  const kmText = document.getElementById("km").value;
  const km = Number(kmText);
  const diet = document.getElementById("diet").value;
  
  
  if (kmText === "" || km < 0) {
	message.textContent = "Please enter km.";
	return;
}
	console.log(transport, km, diet);
});

