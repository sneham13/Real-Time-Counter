const textInput = document.getElementById("text-input");
const charCount = document.getElementById("char-count");

textInput.addEventListener("input", () => {

  let count = textInput.value.length;

  if (count > 50) {
    textInput.value = textInput.value.slice(0, 50);
    count = 50;
  }

  charCount.textContent = `Character Count: ${count}/50`;

  if (count === 50) {
    charCount.style.color = "red";
  } else {
    charCount.style.color = "black";
  }

});