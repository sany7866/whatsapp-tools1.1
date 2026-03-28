// script.js

// =============================
// Direct WhatsApp Message Tool
// =============================
const waForm = document.getElementById("waForm");

if (waForm) {
  waForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get values
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // Validation
    if (!phone || !message) {
      alert("Please enter both phone number and message!");
      return;
    }

    // Format phone number (remove non-numeric characters)
    const formattedPhone = phone.replace(/\D/g, "");

    // Basic length check
    if (formattedPhone.length < 10) {
      alert("Please enter a valid phone number!");
      return;
    }

    // Encode message
    const encodedMessage = encodeURIComponent(message);

    // WhatsApp URL
    const waURL = `https://wa.me/${formattedPhone}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(waURL, "_blank");
  });
}


// =============================
// Tool Buttons Functionality
// =============================
function showTool(tool) {
  const output = document.getElementById("toolOutput");

  if (!output) return;

  if (tool === "status") {
    output.innerText = "⚠️ Status Viewer is not allowed due to WhatsApp privacy.";
  }
  else if (tool === "auto") {
    output.innerText = "⚠️ Auto Reply requires WhatsApp Business API.";
  }
  else if (tool === "schedule") {
    output.innerText = "⚠️ Message Scheduler feature coming soon!";
  }
  else if (tool === "group") {
    output.innerText = "⚠️ Group tools will be added soon!";
  }
}