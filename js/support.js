/* ============================================================
   HUDUD — Support chat module
   TODO(backend): swap ApiService.sendSupportMessage for a real
   AI/API-backed chatbot endpoint; the UI layer needs no changes.
   ============================================================ */

const SupportModule = (() => {
  let started = false;

  function addBubble(text, who) {
    const wrap = document.getElementById("chat-messages");
    const div = document.createElement("div");
    div.className = "chat-bubble " + who;
    div.textContent = text;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }

  function addTyping() {
    const wrap = document.getElementById("chat-messages");
    const div = document.createElement("div");
    div.className = "chat-bubble bot";
    div.id = "typing-indicator";
    div.innerHTML = `<div class="chat-typing"><span></span><span></span><span></span></div>`;
    wrap.appendChild(div);
    wrap.scrollTop = wrap.scrollHeight;
  }
  function removeTyping() {
    const el = document.getElementById("typing-indicator");
    if (el) el.remove();
  }

  function sendMessage(text) {
    if (!text.trim()) return;
    addBubble(text, "user");
    document.getElementById("chat-input").value = "";
    addTyping();
    ApiService.sendSupportMessage(text).then(reply => {
      removeTyping();
      addBubble(reply, "bot");
    });
  }

  function renderQuickReplies() {
    const wrap = document.getElementById("chat-quick");
    const quick = [
      { key: "gas", label: t("gas") },
      { key: "electricity", label: t("electricity") },
      { key: "water", label: t("water") },
      { key: "premium", label: t("premium_title") }
    ];
    wrap.innerHTML = "";
    quick.forEach(q => {
      const b = document.createElement("button");
      b.textContent = q.label;
      b.addEventListener("click", () => sendMessage(q.label));
      wrap.appendChild(b);
    });
  }

  function ensureGreeting() {
    if (started) return;
    started = true;
    document.getElementById("chat-messages").innerHTML = "";
    addTyping();
    ApiService.sendSupportMessage("salom").then(reply => {
      removeTyping();
      addBubble(reply, "bot");
    });
  }

  function init() {
    document.getElementById("chat-send").addEventListener("click", () => {
      sendMessage(document.getElementById("chat-input").value);
    });
    document.getElementById("chat-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") sendMessage(e.target.value);
    });
    document.addEventListener("hudud:langchange", renderQuickReplies);
  }

  function onScreenOpen() {
    renderQuickReplies();
    ensureGreeting();
  }

  return { init, onScreenOpen };
})();
