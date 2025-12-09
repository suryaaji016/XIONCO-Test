// Elemen DOM
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const btnText = document.getElementById("btnText");
const statusElement = document.getElementById("status");
const statusText = document.getElementById("statusText");

// API endpoint
const API_URL = "/api/chat";
const HEALTH_URL = "/api/health";

// Cek status server saat halaman dimuat
async function checkServerHealth() {
  try {
    const response = await fetch(HEALTH_URL);
    const data = await response.json();

    if (data.apiKeyConfigured) {
      updateStatus("connected", "Server siap");
      enableInput();
    } else {
      updateStatus("error", "API Key belum dikonfigurasi");
      addMessage(
        "System",
        "API Key Gemini belum dikonfigurasi di file .env. Silakan konfigurasi terlebih dahulu.",
        "error-message"
      );
      Swal.fire({
        icon: "error",
        title: "API Key Belum Dikonfigurasi",
        text: "Silakan isi GEMINI_API_KEY di file .env",
        confirmButtonColor: "#2563eb",
      });
    }
  } catch (error) {
    updateStatus("error", "Server tidak terhubung");
    addMessage(
      "System",
      "Tidak dapat terhubung ke server. Pastikan server berjalan di http://localhost:3000",
      "error-message"
    );
    Swal.fire({
      icon: "error",
      title: "Server Tidak Terhubung",
      text: "Pastikan server berjalan di http://localhost:3000",
      confirmButtonColor: "#2563eb",
    });
  }
}

// Update status indicator
function updateStatus(status, text) {
  statusElement.className = `status ${status}`;
  statusText.textContent = text;
}

// Enable/disable input
function enableInput() {
  userInput.disabled = false;
  sendBtn.disabled = false;
  userInput.focus();
}

function disableInput() {
  userInput.disabled = true;
  sendBtn.disabled = true;
}

// Event listeners
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && !userInput.disabled) {
    sendMessage();
  }
});

// Fungsi untuk mengirim pesan
async function sendMessage() {
  const message = userInput.value.trim();

  if (!message) return;

  // Tambahkan pesan user
  addMessage("Anda", message, "user-message");
  userInput.value = "";

  // Tampilkan loading
  const loadingId = addMessage(
    "Bot",
    'Sedang berpikir<span class="loading"></span>',
    "bot-message"
  );

  // Disable input saat menunggu respons
  disableInput();
  btnText.textContent = "Mengirim...";

  try {
    // Kirim request ke server
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await response.json();

    // Hapus loading message
    removeMessage(loadingId);

    if (data.success) {
      // Tambahkan respons bot
      addMessage("Bot", data.response, "bot-message");
    } else {
      // Tampilkan error
      addMessage("Bot", data.error || "Terjadi kesalahan", "error-message");
      Swal.fire({
        icon: "error",
        title: "Terjadi Kesalahan",
        text: data.error || "Tidak dapat memproses permintaan",
        confirmButtonColor: "#2563eb",
      });
    }
  } catch (error) {
    removeMessage(loadingId);
    addMessage(
      "Bot",
      "Gagal menghubungi server. Pastikan server berjalan dengan baik.",
      "error-message"
    );
    Swal.fire({
      icon: "error",
      title: "Gagal Menghubungi Server",
      text: "Pastikan server berjalan dengan baik",
      confirmButtonColor: "#2563eb",
    });
    console.error("Error:", error);
  } finally {
    enableInput();
    btnText.textContent = "Kirim";
  }
}

// Fungsi untuk menambahkan pesan ke chat box
function addMessage(sender, text, className) {
  const messageId = "msg-" + Date.now() + "-" + Math.random();
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${className}`;
  messageDiv.id = messageId;
  messageDiv.innerHTML = `
        <div class="message-content">
            <strong>${sender}:</strong>
            <p>${text}</p>
        </div>
    `;

  chatBox.appendChild(messageDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  return messageId;
}

// Fungsi untuk menghapus pesan
function removeMessage(messageId) {
  const message = document.getElementById(messageId);
  if (message) {
    message.remove();
  }
}

// Inisialisasi saat halaman dimuat
window.addEventListener("load", () => {
  checkServerHealth();
  // Tambahkan pesan welcome
  setTimeout(() => {
    addMessage(
      "Bot",
      "Halo! Saya adalah chatbot yang menggunakan Gemini AI. Bagaimana saya bisa membantu Anda hari ini?",
      "bot-message"
    );
  }, 500);
});
