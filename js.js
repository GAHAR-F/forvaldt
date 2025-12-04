const nam= document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const form =document.getElementById("form");
const error = document.getElementById("error");


form.addEventListener("submit", (e) => {
  let messages = []

  if (nam.value === "" || nam.value == null) {
    messages.push("Name is required");
  }

  if (password.value.length < 8) {
    messages.push("Password must be at least 8 characters");
  }

  if (password.value.length > 12) {
    messages.push("Password must be not more than 12 characters");
  }

  
  if (email.value === "" || email.value == null) {
    messages.push("Email is required");
  } else if (!isValidEmail(email.value)) {
    messages.push("Please enter a valid email");
  }

  if (messages.length > 0) {
    e.preventDefault(); 
    if (error) {
      error.innerText = messages.join(", ");
    }
  }
  else{
   form.onsubmit();
  }
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}