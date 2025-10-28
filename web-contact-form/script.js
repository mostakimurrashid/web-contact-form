document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault(); // prevent page reload

  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const country = document.getElementById('country').value;
  const message = document.getElementById('message').value.trim();

  if (fname && lname && message) {
    alert(`Thank you, ${fname}! Your message has been submitted.`);
    this.reset();
  } else {
    alert('Please fill in all required fields.');
  }
});
