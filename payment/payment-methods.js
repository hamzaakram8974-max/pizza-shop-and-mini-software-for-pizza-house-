const PAYMENT_METHODS = Object.freeze([
  {
    value: "Cash on delivery",
    label: "Cash on delivery",
    help: "Pay cash to the delivery person when your order arrives."
  },
  {
    value: "JazzCash transfer (manual confirmation)",
    label: "JazzCash",
    help: "After the restaurant confirms your order, ask it for verified business payment details. Never share your MPIN, password, or OTP."
  },
  {
    value: "EasyPaisa transfer (manual confirmation)",
    label: "EasyPaisa",
    help: "After the restaurant confirms your order, ask it for verified business payment details. Never share your MPIN, password, or OTP."
  },
  {
    value: "Bank transfer (manual confirmation)",
    label: "Bank transfer",
    help: "After the restaurant confirms your order, ask it for verified business bank details. Never share your banking password, PIN, or OTP."
  }
]);

function initializePaymentMethods() {
  const select = document.getElementById("checkout-payment");
  const help = document.getElementById("checkout-payment-help");
  if (!select || !help) return;

  select.replaceChildren(...PAYMENT_METHODS.map((method) => {
    const option = document.createElement("option");
    option.value = method.value;
    option.textContent = method.label;
    return option;
  }));

  const updateHelp = () => {
    const selectedMethod = PAYMENT_METHODS.find((method) => method.value === select.value);
    help.textContent = selectedMethod ? selectedMethod.help : "";
  };
  select.addEventListener("change", updateHelp);
  updateHelp();
}

document.addEventListener("DOMContentLoaded", initializePaymentMethods);
