const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');

const name_error = document.getElementById('name_error');
const email_error = document.getElementById('email_error');
const subject_error = document.getElementById('subject_error');

form.addEventListener('submit', (e) => {
  e.preventDefault(); // ❗ Always prevent default first

  let valid = true;

  if (nameInput.value.trim() === '') {
    e.preventDefault()
    name_error.innerHTML = "Name is required";
    valid = false;
  } else {
    name_error.innerHTML = "";
  }

  const email_check = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (emailInput.value.trim() === '' || !email_check.test(emailInput.value)) {
    e.preventDefault()
    email_error.innerHTML = "Valid email is required";
    valid = false;
  } else {
    email_error.innerHTML = "";
  }

  if (subjectInput.value.trim() === '') {
    e.preventDefault()
    subject_error.innerHTML = "Subject is required";
    valid = false;
  } else {
    subject_error.innerHTML = "";
  }

  if (valid) {
    e.preventDefault()
    console.log("Form is valid!");
    // Here you can submit the data using fetch() or axios() instead of reloading
  }
});


