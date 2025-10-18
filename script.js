var nameError = document.getElementById('name_error');
var emailError = document.getElementById('email_error');
var pswError = document.getElementById('psw_error');
var submitError = document.getElementById('submit_error');

// Username validation
function validateName() {
  var name = document.getElementById('user-name').value;

  if (name.length == 0) {
    nameError.innerHTML = 'Username is required';
    return false;
  }
  if (!name.match(/^[A-Za-z]*\s{1}[A-Za-z]*$/)) {
    nameError.innerHTML = 'Username is required';
    return false;
  }
  nameError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

// Email validation

function validateEmail() {
  var email = document.getElementById('email-address').value;

  if (email.length == 0) {
    emailError.innerHTML = 'Email is required';
    return false;
  }
  if (!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/)) {
    emailError.innerHTML = 'invalid email';
    return false;
  }
  emailError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

// Password validation

function validatePassword() {
  var password = document.getElementById('password').value;

  if (password.length == 0) {
    pswError.innerHTML = 'Password is required';
    return false;
  }
  if (!password.match(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/)) {
    pswError.innerHTML = 'Incorrect Password';
    return false;
  }
  pswError.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  return true;
}

// Submit validation

function validateForm() {
  var submitForm = document.getElementById('submit_error').value;

  if (!validateName() || !validateEmail() || !validatePassword()) {
    submitError.style.display = 'block';
    submitError.innerHTML = "Please fix the error";
    setTimeout(function() { submitError.style.display = 'none'; }, 3000);
    return false;
  }
  submitError.style.display = 'block';
  submitError.innerHTML = "Form submitted successfully";
  setTimeout(function() { submitError.style.display = 'none'; }, 3000);
  return true;
}