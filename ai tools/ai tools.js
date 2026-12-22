
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");

// Profile picture preview
photo.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image!");
            this.value = "";
            return;
        }

        preview.src = URL.createObjectURL(file);
    }

});

// Create portfolio
document.getElementById("portfolioForm")
.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!photo.files.length) {
        alert("Please upload your profile picture!");
        return;
    }

    // Get personal details
    document.getElementById("resultName").textContent =
        document.getElementById("name").value;

    document.getElementById("resultAddress").textContent =
        document.getElementById("address").value;

    document.getElementById("resultEmail").textContent =
        document.getElementById("email").value;

    document.getElementById("resultPhone").textContent =
        document.getElementById("phone").value;

    document.getElementById("resultAbout").textContent =
        document.getElementById("about").value;

    document.getElementById("resultHobbies").textContent =
        document.getElementById("hobbies").value;

    document.getElementById("resultSkills").textContent =
        document.getElementById("skills").value;

    // Display profile picture
    document.getElementById("resultPhoto").src =
        preview.src;

    // Show portfolio
    document.getElementById("result").style.display = "block";

    // Scroll to portfolio
    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

});
