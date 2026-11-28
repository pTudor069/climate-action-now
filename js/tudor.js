// Calculator – Tudor Puiu

const calculateBtn = document.getElementById("calculateBtn");

calculateBtn.addEventListener("click", function () {
  const transport  = document.getElementById("transport").value;
  const km = Number(document.getElementById("km").value);
  const diet = document.getElementById("diet").value;
  console.log(transport, km, diet);
});

