
const myText = document.getElementById("myText");
const changeBtn = document.getElementById("changeBtn");
changeBtn.addEventListener("click", () => {
  myText.textContent = myText.textContent === "Hello" ? "Goodbye" : "Hello";
});


const styleBox = document.getElementById("styleBox");
styleBox.addEventListener("click", () => {
  styleBox.style.backgroundColor = "lightgreen";
  styleBox.style.fontSize = "20px";
});


const highlightBtn = document.getElementById("highlightBtn");
const highlightTarget = document.getElementById("highlightTarget");
highlightBtn.addEventListener("click", () => {
  highlightTarget.classList.toggle("highlight");
});


const addItemBtn = document.getElementById("addItemBtn");
const myList = document.getElementById("myList");
addItemBtn.addEventListener("click", () => {
  const li = document.createElement("li");
  li.textContent = "New Item ";
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => li.remove());
  li.appendChild(removeBtn);
  myList.appendChild(li);
});

// Exercise 5
document.querySelectorAll(".deleteBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (confirm("Are you sure you want to delete this item?")) {
      btn.parentElement.remove();
    }
  });
});


const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");
keyInput.addEventListener("keydown", (e) => {
  keyOutput.textContent = `You pressed: ${e.key}`;
});


const childBox = document.getElementById("childBox");
childBox.addEventListener("click", () => {
  childBox.parentElement.style.border = "2px solid red";
});


const infoForm = document.getElementById("infoForm");
const formOutput = document.getElementById("formOutput");
infoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value;
  const age = document.getElementById("ageInput").value;
  formOutput.textContent = `Name: ${name}, Age: ${age}`;
});

// Exercise 9
const fetchBtn = document.getElementById("fetchBtn");
const userList = document.getElementById("userList");
fetchBtn.addEventListener("click", () => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
      userList.innerHTML = "";
      data.forEach(user => {
        const li = document.createElement("li");
        li.textContent = user.name;
        userList.appendChild(li);
      });
    });
});


const ball = document.getElementById("ball");
let position = 0;
function bounce() {
  position += 2;
  if (position > 200 || position < 0) {
    position = 0;
  }
  ball.style.top = position + "px";
  requestAnimationFrame(bounce);
}
bounce();