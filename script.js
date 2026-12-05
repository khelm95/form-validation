
const form = document.querySelector("#contactForm");
const successMessage = document.querySelector("#successMessage");

const fields = ["name", "email", "subject", "message"];

// Display an error message
function showError(field, message) {
    document.querySelector(`#${field}Error`).textContent = message;
    document.querySelector(`#${field}`).setAttribute("aria-invalid", "true");
}

// Clear an error message
function clearError(field) {
    document.querySelector(`#${field}Error`).textContent = "";
    document.querySelector(`#${field}`).removeAttribute("aria-invalid");
}

// Validate the form when submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;
    successMessage.textContent = "";

    fields.forEach(function(field) {
        const input = document.querySelector(`#${field}`);

        clearError(field);

        if (input.value.trim() === "") {
            showError(field, "This field is required.");
            isValid = false;
        }
    });

    // Validate email format
    const email = document.querySelector("#email");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() !== "" &&
        !emailPattern.test(email.value.trim())) {
        showError("email", "Please enter a valid email address.");
        isValid = false;
    }

    // Display success message
    if (isValid) {
        successMessage.textContent =
            "Validation successful! This is a demo form.";
        form.reset();
    } else {
        form.querySelector('[aria-invalid="true"]').focus();
    }
});

// Clear errors when the user begins typing
fields.forEach(function(field) {
    const input = document.querySelector(`#${field}`);

    input.addEventListener("input", function() {
        clearError(field);
        successMessage.textContent = "";
    });
});

// Bonus: Fetch random advice from a public API
const adviceButton = document.querySelector("#adviceButton");
const advice = document.querySelector("#advice");

adviceButton.addEventListener("click", function() {
    advice.textContent = "Loading advice...";
    adviceButton.disabled = true;

    fetch("https://api.adviceslip.com/advice", {
        cache: "no-store"
    })
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to retrieve advice.");
            }

            return response.json();
        })
        .then(function(data) {
            advice.textContent = data.slip.advice;
        })
        .catch(function(error) {
            advice.textContent =
                "Sorry, we couldn't load advice. Please try again.";
        })
        .finally(function() {
            adviceButton.disabled = false;
        });
});
