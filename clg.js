// script.js
(() => {
  const sendBtn = document.getElementById("sendBtn");
  const recipient = document.getElementById("recipientEmail");
  const about = document.getElementById("aboutText");
  const status = document.getElementById("status");

  function buildMailto(to, subject, body) {
    const enc = encodeURIComponent; // encode URI components safely
    const params = `?subject=${enc(subject)}&body=${enc(body)}`;
    return `mailto:${to}${params}`;
  }

  sendBtn.addEventListener("click", () => {
    status.textContent = "";

    if (!recipient.value || !recipient.checkValidity()) {
      status.textContent = "Please enter a valid email address.";
      recipient.focus();
      return;
    }

    const subject = "Sharing: About Our College";
    const body = about.textContent.trim();
    const href = buildMailto(recipient.value, subject, body);

    // Open the default mail client with prefilled subject/body
    window.location.href = href;
  });
})();
