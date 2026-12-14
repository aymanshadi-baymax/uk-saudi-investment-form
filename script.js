const form = document.getElementById("investmentForm");
const submitButton = document.getElementById("submitButton");
const formMessage = document.getElementById("formMessage");

const otherAmountField = document.getElementById("otherAmountField");
const otherAmount = document.getElementById("otherAmount");

const otherPaymentField = document.getElementById("otherPaymentField");
const otherPayment = document.getElementById("otherPayment");

// Show or hide the investment amount field
document.querySelectorAll('input[name="Investment Package"]').forEach(input => {
  input.addEventListener("change", () => {
    const isOther = input.value === "Other" && input.checked;

    otherAmountField.hidden = !isOther;
    otherAmount.required = isOther;

    if (!isOther) {
      otherAmount.value = "";
    }
  });
});

// Show or hide the alternative payment field
document.querySelectorAll('input[name="Payment Plan"]').forEach(input => {
  input.addEventListener("change", () => {
    const isOther = input.value === "D - Other" && input.checked;

    otherPaymentField.hidden = !isOther;
    otherPayment.required = isOther;

    if (!isOther) {
      otherPayment.value = "";
    }
  });
});

// Submit the form
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // We will replace this with your real Formspree endpoint.
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/xpprdkqa";

  if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
    formMessage.textContent =
      "Your form design is ready. Online submission will be activated after connecting Formspree.";
    formMessage.style.color = "#96794b";
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";
  formMessage.textContent = "";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json"
      }
    });

    if (response.ok) {
      form.reset();

      otherAmountField.hidden = true;
      otherPaymentField.hidden = true;

      otherAmount.required = false;
      otherPayment.required = false;

      formMessage.textContent =
        "Thank you! Your expression of interest has been submitted successfully.";
      formMessage.style.color = "green";
    } else {
      throw new Error("Submission failed");
    }
  } catch (error) {
    formMessage.textContent =
      "Sorry, we could not submit your form. Please try again.";
    formMessage.style.color = "red";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML =
      'Submit Expression of Interest <span>→</span>';
  }
});
