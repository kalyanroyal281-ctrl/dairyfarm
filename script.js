document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Simple form feedback
  const name = document.getElementById('name').value;
  document.getElementById('formStatus').textContent = `Thanks for reaching out, ${name}! We'll get back to you soon.`;

  // Optionally clear the form
  this.reset();
});
