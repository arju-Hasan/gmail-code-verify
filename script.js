// EmailJS Mode সক্রিয়
const SERVICE_ID = "service_qfkxgyd";
const TEMPLATE_ID = "template_bh1gtv6";
const PUBLIC_KEY = "XyN31rRF1A7DsGciY"; // উপরের init এর মতোই

const getCodeBtn = document.getElementById("get-code");
const loginBtn = document.getElementById("login-btn");
const emailInput = document.getElementById("email");
const codeInput = document.getElementById("code");
const alertEl = document.getElementById("alert");

function showAlert(msg, type = "info") {
  alertEl.className = "mb-4 p-3 rounded text-sm";
  if (type === "error") {
    alertEl.classList.add("bg-red-100", "text-red-700");
  } else if (type === "success") {
    alertEl.classList.add("bg-green-100", "text-green-700");
  } else {
    alertEl.classList.add("bg-blue-50", "text-blue-700");
  }
  alertEl.textContent = msg;
  alertEl.classList.remove("hidden");
}

function generateCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function storeCode(email, code) {
  localStorage.setItem(
    "emailCode",
    JSON.stringify({
      email,
      code,
      expiresAt: Date.now() + 5 * 60 * 1000,
    })
  );
}

function getStoredCode() {
  const raw = localStorage.getItem("emailCode");
  if (!raw) return null;
  const data = JSON.parse(raw);
  if (Date.now() > data.expiresAt) {
    localStorage.removeItem("emailCode");
    return null;
  }
  return data;
}

getCodeBtn.addEventListener("click", async () => {
  const email = emailInput.value.trim();
  if (!email) {
    showAlert("ইমেইল লিখুন", "error");
    return;
  }
  const code = generateCode();
  storeCode(email, code);

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        email: email, // ✅ template এর {{email}}
        passcode: code, // ✅ template এর {{passcode}}
        time: new Date().toLocaleTimeString(), // চাইলে ব্যবহার করো
      },
      PUBLIC_KEY
    );

    showAlert("কোড পাঠানো হয়েছে — আপনার ইমেইল চেক করুন।", "success");
  } catch (err) {
    console.error(err);
    showAlert("কোড পাঠানো ব্যর্থ হয়েছে।", "error");
  }
});

loginBtn.addEventListener("click", () => {
  const entered = codeInput.value.trim();
  const stored = getStoredCode();
  if (!stored) {
    showAlert("কোড এক্সপায়ার হয়েছে। আবার চেষ্টা করুন।", "error");
    return;
  }
  if (entered === stored.code) {
    showAlert("লগইন সফল!", "success");
    localStorage.setItem("isLoggedIn", stored.email);
    setTimeout(() => {
      // window.location.href = "home.html";
      window.location.href = "https://arju-hasan.github.io/Responsive-Flowers/";
    }, 700);
  } else {
    showAlert("ভুল কোড।", "error");
  }
});
