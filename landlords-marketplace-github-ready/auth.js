const otpTriggers = document.querySelectorAll("[data-show-otp]");

otpTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const form = trigger.closest("[data-auth-form]");
    const otpSection = form?.querySelector("[data-otp-section]");
    const message = form?.querySelector("[data-demo-message]");

    otpSection?.classList.add("is-visible");
    message?.classList.add("is-visible");
    if (message) {
      message.textContent = "Demo OTP sent. Backend will be connected later.";
    }
  });
});

const verifyButtons = document.querySelectorAll("[data-verify-otp]");

verifyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const form = button.closest("[data-auth-form]");
    const message = form?.querySelector("[data-demo-message]");
    const successMessage =
      button.dataset.successMessage ||
      "Login system will connect to backend in next step.";

    message?.classList.add("is-visible");
    if (message) {
      message.textContent = successMessage;
    }
  });
});
