const imeiInput = document.getElementById("imei");
const checkButton = document.getElementById("check-button");
const result = document.getElementById("result");

imeiInput.addEventListener("input", () => {
  imeiInput.value = imeiInput.value.replace(/\D/g, "").slice(0, 15);
  result.hidden = true;
  result.textContent = "";
  result.className = "result";
});

function luhnValid(value) {
  let sum = 0;
  for (let i = 0; i < value.length; i++) {
    let digit = Number(value[value.length - 1 - i]);
    if (i % 2 === 1) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
  }
  return sum % 10 === 0;
}

checkButton.addEventListener("click", () => {
  const imei = imeiInput.value.trim();
  result.hidden = false;
  result.className = "result";

  if (!/^\d{15}$/.test(imei)) {
    result.classList.add("error");
    result.textContent = "IMEI 15 ta raqamdan iborat bo‘lishi kerak. Raqamni qayta tekshiring.";
    imeiInput.focus();
    return;
  }

  if (!luhnValid(imei)) {
    result.classList.add("error");
    result.textContent = "IMEI nazorat raqami tekshiruvdan o‘tmadi. Raqamni telefonning o‘zidan qayta tekshiring.";
    return;
  }

  result.classList.add("success");
  result.textContent = "IMEI raqami formati va nazorat raqami mos. Bu faqat format tekshiruvi: telefonning UZIMEI ro‘yxati, kredit yoki bo‘lib to‘lash qarzi tekshirilmadi. Rasmiy holatni UZIMEI orqali, to‘lov holatini esa tegishli bank yoki sotuvchi orqali tasdiqlang.";
});