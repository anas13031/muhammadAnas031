function validateName() {
    let name = document.getElementById("fullname");
    let pattern = /^[A-Za-z ]+$/;

    if (!pattern.test(name.value.trim())) {
        name.style.background = "rgba(255,0,0,0.4)";   
    } else {
        name.style.background = "white";              
    }
}

function validateEmail() {
    let email = document.getElementById("email");

    if (!email.value.endsWith("@gmail.com")) {
        email.style.background = "rgba(255,0,0,0.4)";
    } else {
        email.style.background = "white";
    }
}

function validatePassword() {
    let pass = document.getElementById("password");
    let special = /[!@#$%^&*(),.?":{}|<>]/;

    if (!special.test(pass.value)) {
        pass.style.background = "rgba(255,0,0,0.4)";
    } else {
        pass.style.background = "white";
    }
}

function validateForm() {
    let name = document.getElementById("fullname");
    let email = document.getElementById("email");
    let pass = document.getElementById("password");
    let error = document.getElementById("error");

    if (name.value.trim() === "" || email.value.trim() === "" || pass.value.trim() === "") {
        error.style.display = "block";
        return false;
    }

    error.style.display = "none";
    return true;
}
