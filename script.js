const button = document.getElementById("checkButton");
const resultsDiv = document.getElementById("results");

button.addEventListener("click", () => {
  resultsDiv.innerHTML = ""; // Limpa resultados anteriores
  for (let year = 2000; year <= 3000; year++) {
    if ((year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0)) {
      const yearElement = document.createElement("span");
      yearElement.textContent = year + " ";
      yearElement.style.display = "inline-block";
      yearElement.style.margin = "5px";
      yearElement.style.padding = "5px 10px";
      yearElement.style.borderRadius = "5px";
      yearElement.style.background = "linear-gradient(45deg, #00ffcc, #0099ff)";
      yearElement.style.boxShadow = "0 0 10px #00ffcc";
      resultsDiv.appendChild(yearElement);
    }
  }
});
