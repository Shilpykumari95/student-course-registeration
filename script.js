const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (name === "" || email === "" || phone === "") {
        alert("Please fill in all required fields.");
        return;
    }

    // Hide form
    form.style.display = "none";

    // Show success message
    successMessage.style.display = "block";

    // Scroll to message
    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});


function resetForm() {

    form.reset();

    form.style.display = "block";

    successMessage.style.display = "none";

    document.getElementById("registration").scrollIntoView({
        behavior: "smooth"
    });
}