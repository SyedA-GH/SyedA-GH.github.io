function registerUser() {
    let user = {
        firstName: document.getElementById("firstName").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value,
        dob: document.getElementById("dob").value
    };

    let message = document.getElementById("message");

    document.getElementById("userFirstName").textContent = "";
    document.getElementById("userLastName").textContent = "";
    document.getElementById("userEmail").textContent = "";
    document.getElementById("userPassword").textContent = "";
    document.getElementById("userDob").textContent = "";

    let specialCharacter = false;
    let stars = "";

    for (let i = 0; i < user.password.length; i++) {
        if (user.password.charAt(i) === "!" || user.password.charAt(i) === "?") {
            specialCharacter = true;
        }
        stars = stars + "*";
    }

    if (user.firstName === "" || user.lastName === "" || user.email === "" || user.password === "" || user.dob === "") {
        message.textContent = "Registration failed. Please fill in all fields.";
        message.style.color = "red";
    } else if (specialCharacter === false) {
        message.textContent = "Registration failed. Your password must contain ! or ?.";
        message.style.color = "red";
    } else {
        user.password = stars;

        message.textContent = "Registration successful!";
        message.style.color = "green";
        document.getElementById("userFirstName").textContent = "First Name: " + user.firstName;
        document.getElementById("userLastName").textContent = "Last Name: " + user.lastName;
        document.getElementById("userEmail").textContent = "Email Address: " + user.email;
        document.getElementById("userPassword").textContent = "Password: " + user.password;
        document.getElementById("userDob").textContent = "Date of Birth: " + user.dob;
    }
}
