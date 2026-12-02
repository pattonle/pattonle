document.getElementById("feedback-form")?.addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = e.target;
  const statusEl = document.getElementById("response-message");
  const submitBtn = form.querySelector("button[type='submit']");
  const formData = new FormData(form);

  if (submitBtn) submitBtn.disabled = true;
  if (statusEl) {
    statusEl.style.color = "#e6a817";
    statusEl.textContent = "Sending message...";
  }

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      form.reset();
      if (statusEl) {
        statusEl.style.color = "#e6a817";
        statusEl.textContent = "Message sent! Thanks for reaching out.";
      }
    } else {
      if (statusEl) {
        statusEl.style.color = "#ff6b6b";
        statusEl.textContent = "Could not send message. Please email patton.le.23@gmail.com directly.";
      }
    }
  } catch (error) {
    console.error("Submission error:", error);
    if (statusEl) {
      statusEl.style.color = "#ff6b6b";
      statusEl.textContent = "Network error. Please email patton.le.23@gmail.com directly.";
    }
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});
