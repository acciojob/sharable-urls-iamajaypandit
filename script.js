// your code here
const form = document.getElementById("form");
const nameInput = document.getElementById("name");
const yearInput = document.getElementById("year");
const url = document.getElementById("url");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let baseUrl = "https://localhost:8080/";
  let query = [];

  if (nameInput.value !== "") {
    query.push("name=" + encodeURIComponent(nameInput.value));
  }

  if (yearInput.value !== "") {
    query.push("year=" + encodeURIComponent(yearInput.value));
  }

  if (query.length > 0) {
    baseUrl += "?" + query.join("&");
  }

  url.textContent = baseUrl;
});