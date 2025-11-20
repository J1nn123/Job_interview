// Button in Hero section
function showMessage() {
    alert("Hi there! Thanks for visiting my portfolio.");
}

// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('nameInput').value;
    const email = document.getElementById('emailInput').value;
    const message = document.getElementById('messageInput').value;

    if(name && email && message) {
        alert(`Thank you ${name}! Your message has been sent.`);
        // Reset form
        this.reset();
    } else {
        alert("Please fill in all fields.");
    }
});
