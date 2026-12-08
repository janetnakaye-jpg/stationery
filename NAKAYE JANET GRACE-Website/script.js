
// Shopping budget calculator
function calculate() {
  let price = Number(document.getElementById("price").value);
  let quantity = Number(document.getElementById("quantity").value);
  let result = document.getElementById("result");

  if (price >= 0 && quantity >= 1 &&
      document.getElementById("price").value !== "") {
    let total = price * quantity;
    result.innerHTML = "Estimated Total: UGX " +
      total.toLocaleString("en-UG");
  } else {
    result.innerHTML = "Please enter a valid price and quantity.";
  }
}

// Registration form
const registerForm = document.getElementById("register-form");

if (registerForm) {
  registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let interest = document.getElementById("interest").value;

    let message = "Hello Janet Stationery Center. " +
      "My name is " + name +
      ". My phone number is " + phone +
      ". I am interested in " + interest + ".";

    window.open(
      "https://wa.me/256748990636?text=" +
      encodeURIComponent(message),
      "_blank"
    );
  });
}

// Contact form
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("customer").value;
    let message = document.getElementById("message").value;

    if (name && message) {
      let text = "Hello Janet Stationery Center. " +
        "My name is " + name +
        ". " + message;

      window.open(
        "https://wa.me/256748990636?text=" +
        encodeURIComponent(text),
        "_blank"
      );
    } else {
      alert("Please complete all fields.");
    }
  });
}

const bookingForm = document.getElementById("booking-form");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("booking-name").value;
        const phone = document.getElementById("booking-phone").value;
        const items = document.getElementById("booking-items").value;
        const quantity = document.getElementById("booking-quantity").value;
        const date = document.getElementById("booking-date").value;
        const notes = document.getElementById("booking-notes").value;

        const message =
            "Hello Janet Stationery Center!" +
            "\nCustomer Name: " + name +
            "\nPhone: " + phone +
            "\nItems Required: " + items +
            "\nQuantity: " + quantity +
            "\nCollection Date: " + date +
            "\nAdditional Information: " + notes;

        const whatsappNumber = "256748990636";

        const whatsappLink =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappLink, "_blank");

    });

}

