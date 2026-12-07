
function register() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    let user = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("user", JSON.stringify(user));

    document.getElementById("message").innerHTML =
        "Registration Successful!";
}


function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if (user && user.email === email && user.password === password) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        window.location.href = "profile.html";

    } else {

        document.getElementById("message").innerHTML =
            "Invalid Email or Password!";
    }
}


function logout() {

    localStorage.removeItem("currentUser");

    window.location.href = "main.html";
}
