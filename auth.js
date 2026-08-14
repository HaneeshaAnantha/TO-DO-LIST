// ======================================
// AUTHENTICATION SYSTEM
// ======================================


// Check whether user is logged in

function checkLogin() {

    const currentUser =
        localStorage.getItem("currentUser");

    const currentPage =
        window.location.pathname;


    // If user is on index.html
    // and not logged in

    if (
        currentPage.endsWith("index.html") ||
        currentPage.endsWith("/")
    ) {

        if (!currentUser) {

            window.location.href = "login.html";

        }

    }

}


// ======================================
// SIGNUP
// ======================================

const signupForm =
    document.getElementById("signupForm");


if (signupForm) {

    signupForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const username =
                document.getElementById(
                    "signupUsername"
                ).value.trim();


            const email =
                document.getElementById(
                    "signupEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "signupPassword"
                ).value;


            const confirmPassword =
                document.getElementById(
                    "confirmPassword"
                ).value;


            const message =
                document.getElementById(
                    "signupMessage"
                );


            // Check password

            if (password !== confirmPassword) {

                message.textContent =
                    "Passwords do not match!";

                message.className =
                    "message error-message";

                return;

            }


            if (password.length < 6) {

                message.textContent =
                    "Password must contain at least 6 characters.";

                message.className =
                    "message error-message";

                return;

            }


            // Get existing users

            let users =
                JSON.parse(
                    localStorage.getItem("users")
                ) || [];


            // Check existing email

            const existingUser =
                users.find(
                    user =>
                        user.email === email
                );


            if (existingUser) {

                message.textContent =
                    "An account with this email already exists.";

                message.className =
                    "message error-message";

                return;

            }


            // Create user

            const newUser = {

                username: username,

                email: email,

                password: password

            };


            // Add user

            users.push(newUser);


            // Save users

            localStorage.setItem(
                "users",
                JSON.stringify(users)
            );


            message.textContent =
                "Account created successfully!";

            message.className =
                "message success-message";


            // Clear form

            signupForm.reset();


            // Redirect to login

            setTimeout(function() {

                window.location.href =
                    "login.html";

            }, 1500);

        }
    );

}


// ======================================
// LOGIN
// ======================================

const loginForm =
    document.getElementById("loginForm");


if (loginForm) {

    loginForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const email =
                document.getElementById(
                    "loginEmail"
                ).value.trim();


            const password =
                document.getElementById(
                    "loginPassword"
                ).value;


            const message =
                document.getElementById(
                    "loginMessage"
                );


            // Get users

            const users =
                JSON.parse(
                    localStorage.getItem("users")
                ) || [];


            // Find user

            const user =
                users.find(
                    user =>
                        user.email === email &&
                        user.password === password
                );


            // User not found

            if (!user) {

                message.textContent =
                    "Invalid email or password.";

                message.className =
                    "message error-message";

                return;

            }


            // Save current user

            localStorage.setItem(
                "currentUser",
                JSON.stringify(user)
            );


            message.textContent =
                "Login successful!";

            message.className =
                "message success-message";


            // Redirect

            setTimeout(function() {

                window.location.href =
                    "index.html";

            }, 800);

        }
    );

}


// ======================================
// LOGOUT
// ======================================

function logout() {

    localStorage.removeItem("currentUser");

    window.location.href =
        "login.html";

}


// ======================================
// CHECK LOGIN
// ======================================

checkLogin();


// ======================================
// DISPLAY USERNAME
// ======================================

const usernameElement =
    document.getElementById("username");


if (usernameElement) {

    const currentUser =
        JSON.parse(
            localStorage.getItem("currentUser")
        );


    if (currentUser) {

        usernameElement.textContent =
            currentUser.username;

    }

}