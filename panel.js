const aiFloatBtn = document.getElementById("aiFloatBtn");
const aiChatPanel = document.getElementById("aiChatPanel");
const closeAiChat = document.getElementById("closeAiChat");
const aiInput = document.querySelector(".ai-chat-input input");
const aiSendBtn = document.querySelector(".ai-chat-input button");
const aiChatBody = document.querySelector(".ai-chat-body");
const quickButtons = document.querySelectorAll(".ai-quick-actions button");

if (aiFloatBtn && aiChatPanel && closeAiChat) {
  aiFloatBtn.addEventListener("click", () => {
    aiChatPanel.classList.add("show");
  });

  closeAiChat.addEventListener("click", () => {
    aiChatPanel.classList.remove("show");
  });
}

function addUserMessage(text) {
  aiChatBody.insertAdjacentHTML(
    "beforeend",
    `<div class="ai-message user">${text}</div>`
  );
  aiChatBody.scrollTop = aiChatBody.scrollHeight;
  saveAiHistory();
}

function addBotMessage(text) {
  aiChatBody.insertAdjacentHTML(
    "beforeend",
    `
    <div class="ai-bot-row">
      <img src="assets/menuzen-ai.png" alt="" class="ai-avatar">
      <div class="ai-message bot">${text}</div>
    </div>
    `
  );
  aiChatBody.scrollTop = aiChatBody.scrollHeight;
  saveAiHistory();
}

function getMenuzenAnswer(question) {
  const q = question.toLowerCase();

  const best = menuzenData.bestProducts[0];
  const low = menuzenData.lowScoreProducts[0];

  if (
    q.includes("özet") ||
    q.includes("özetle") ||
    q.includes("bu ay") ||
    q.includes("aylık")
  ) {
    return `
      Bu dönem ${menuzenData.summary.totalFeedback} geri bildirim ve ${menuzenData.summary.totalProducts} ürün üzerinden analiz yaptım.
      Ortalama ürün puanı ${menuzenData.summary.averageRating}/5.
      En güçlü ürün ${best.name}; dikkat edilmesi gereken ürün ise ${low.name}.
      Aksiyon önerim: düşük puanlı ürünleri ve alerjen yoğunluğu yüksek ürünleri kontrol edin.
    `;
  }

  return `
    Panel verilerine göre genel durum iyi görünüyor.
    En güçlü ürün ${best.name}, dikkat edilmesi gereken ürün ise ${low.name}.
  `;
}


   function getMenuzenAnswer(question) {
  const q = question.toLowerCase();

  const best = menuzenData.bestProducts[0];
  const low = menuzenData.lowScoreProducts[0];

  if (
    q.includes("özet") ||
    q.includes("özetle") ||
    q.includes("bu ay") ||
    q.includes("aylık")
  ) {
    return `
      Bu dönem ${menuzenData.summary.totalFeedback} geri bildirim ve ${menuzenData.summary.totalProducts} ürün üzerinden analiz yaptım.
      Ortalama ürün puanı ${menuzenData.summary.averageRating}/5.
      En güçlü ürün ${best.name}; dikkat edilmesi gereken ürün ise ${low.name}.
      Aksiyon önerim: düşük puanlı ürünleri ve alerjen yoğunluğu yüksek ürünleri kontrol edin.
    `;
  }

  return `
    Panel verilerine göre genel durum iyi görünüyor.
    En güçlü ürün ${best.name}, dikkat edilmesi gereken ürün ise ${low.name}.
  `;
}
  
function sendAiMessage(text) {
  const message = text.trim();
  if (!message) return;

  addUserMessage(message);
  aiInput.value = "";

  setTimeout(() => {
    const answer = getMenuzenAnswer(message);
    addBotMessage(answer);
  }, 500);
}

if (aiSendBtn && aiInput) {
  aiSendBtn.addEventListener("click", () => {
    sendAiMessage(aiInput.value);
  });

  aiInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      sendAiMessage(aiInput.value);
    }
  });
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    sendAiMessage(button.textContent);
  });
});
function saveAiHistory() {
  localStorage.setItem("menuzenAiHistory", aiChatBody.innerHTML);
}

function loadAiHistory() {
  const history = localStorage.getItem("menuzenAiHistory");

  if (history && aiChatBody) {
    aiChatBody.innerHTML = history;
    aiChatBody.scrollTop = aiChatBody.scrollHeight;
  }
}

window.addEventListener("load", loadAiHistory);
if (aiInput) {
  aiInput.disabled = false;
}

if (aiSendBtn) {
  aiSendBtn.disabled = false;
}
localStorage.removeItem("menuzenAiHistory");
function getRealFeedbackCount() {
  return menuzenData.generatedFeedback.length;
}
document.querySelectorAll("a").forEach(link => {

    if (
        link.target === "_blank" ||
        link.href.startsWith("javascript:") ||
        link.href.includes("#")
    ) return;

    link.addEventListener("click", function(e){

        e.preventDefault();

        document.body.classList.add("page-leave");

        setTimeout(() => {
            window.location.href = this.href;
        },220);

    });

});