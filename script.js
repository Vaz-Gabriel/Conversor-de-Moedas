const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const convertBtn = document.getElementById("convert-btn");
const resultDiv = document.getElementById("result");

// Taxas fixas de câmbio (exemplo)
const rates = {
  BRL: 1,
  USD: 5.1,
  EUR: 5.4,
  JPY: 0.037
};

convertBtn.addEventListener("click", () => {
  const amount = parseFloat(amountInput.value);
  if (!amount || amount <= 0) return alert("Digite um valor válido!");

  const fromRate = rates[fromCurrency.value];
  const toRate = rates[toCurrency.value];

  const converted = (amount / fromRate) * toRate;

  resultDiv.textContent = `${amount.toFixed(2)} ${fromCurrency.value} = ${converted.toFixed(2)} ${toCurrency.value}`;
});
