export function initAssistant() {
  const panel = document.getElementById("assistant-panel");
  const toggle = document.getElementById("assistant-toggle");
  const close = document.getElementById("assistant-close");
  const form = document.getElementById("assistant-form");
  const input = document.getElementById("assistant-input");
  const send = document.getElementById("assistant-send");
  const messagesEl = document.getElementById("assistant-messages");
  const status = document.getElementById("assistant-status");

  if (!panel || !toggle || !close || !form || !input || !send || !messagesEl || !status) return;

  const messages = [];
  let isLoading = false;

  const setOpen = (open) => {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close Google AI assistant" : "Open Google AI assistant");
    toggle.classList.toggle("is-open", open);
    if (open) input.focus();
    else toggle.focus();
  };

  const appendMessage = (text, role) => {
    const message = document.createElement("p");
    message.className = `assistant-message ${role === "user" ? "user-message" : "assistant-reply"}`;
    message.textContent = text;
    messagesEl.append(message);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  toggle.addEventListener("click", () => setOpen(panel.hidden));
  close.addEventListener("click", () => setOpen(false));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text || isLoading) return;

    input.value = "";
    appendMessage(text, "user");
    messages.push({ role: "user", content: text });
    isLoading = true;
    input.disabled = true;
    send.disabled = true;
    status.textContent = "Thinking...";

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messages.slice(-12) }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The assistant is unavailable.");

      const reply = String(result.reply || "").trim();
      if (!reply) throw new Error("The assistant did not return a response.");
      appendMessage(reply, "assistant");
      messages.push({ role: "assistant", content: reply });
      status.textContent = "";
    } catch (error) {
      status.textContent = error.message || "Couldn't reach the assistant. Please try again.";
    } finally {
      isLoading = false;
      input.disabled = false;
      send.disabled = false;
      input.focus();
    }
  });
}