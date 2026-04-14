$(document).ready(function () {

    let chats = [];
    let currentChat = null;

    // 🧠 SMART AI FUNCTION
    function getAIResponse(input) {

        input = input.toLowerCase();

        if (input.includes("hi") || input.includes("hello")) {
            return "Heyy Dhanushree! 😊 How can I help you?";
        }

        if (input.includes("how are you")) {
            return "I'm doing great! 💙 What about you?";
        }

        if (input.includes("ai")) {
            return "AI stands for Artificial Intelligence 🤖 — it helps machines think like humans.";
        }

        if (input.includes("interview")) {
            return "For interviews: be confident, clear, and structured. Want tips? 😄";
        }

        if (input.includes("project")) {
            return "Your chat UI project is impressive 😎 Make sure to explain features clearly!";
        }

        if (input.includes("your name")) {
            return "I'm your AI assistant 🤖 built by Dhanushree 💅";
        }

        if (input.includes("thank")) {
            return "You're welcome 💖";
        }

        if (input.includes("bye")) {
            return "Bye! Have a great day 🌸";
        }

        // default reply
        return "That’s interesting 🤔 Tell me more!";
    }

    function renderHistory() {
        $(".chat-history").html("");

        chats.forEach((chat, index) => {
            let active = (chat === currentChat) ? "active-chat" : "";

            $(".chat-history").append(`
                <div class="history-item ${active}" data-id="${index}">
                    Chat ${index + 1}
                    <span class="delete-btn" data-id="${index}">🗑️</span>
                </div>
            `);
        });
    }

    function renderMessages() {
        $(".messages").html("");

        if (!currentChat) return;

        currentChat.forEach(msg => {
            $(".messages").append(
                `<div class="message ${msg.sender}">${msg.text}</div>`
            );
        });

        $(".messages").scrollTop($(".messages")[0].scrollHeight);
    }

    function addMessage(text, sender) {

        if (!currentChat) {
            currentChat = [];
            chats.push(currentChat);
            renderHistory();
        }

        currentChat.push({ text, sender });
        renderMessages();
    }

    function sendMessage() {

        let input = $("#messageInput").val().trim();
        if (!input) return;

        addMessage(input, "user");

        $("#messageInput").val("");
        $("#sendBtn").prop("disabled", true);

        $(".typing").removeClass("d-none");

        setTimeout(() => {
            $(".typing").addClass("d-none");

            let reply = getAIResponse(input); // ✅ SMART RESPONSE
            addMessage(reply, "ai");

        }, 1000);
    }

    $("#sendBtn").click(sendMessage);

    $("#messageInput").on("input", function () {
        $("#sendBtn").prop("disabled", !this.value.trim());
    });

    $("#messageInput").keypress(function (e) {
        if (e.which === 13 && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    $("#newChat").click(function () {
        currentChat = [];
        chats.push(currentChat);
        renderHistory();
        renderMessages();
    });

    $(document).on("click", ".history-item", function (e) {
        if ($(e.target).hasClass("delete-btn")) return;

        let id = $(this).data("id");
        currentChat = chats[id];

        renderMessages();
        renderHistory();
    });

    $(document).on("click", ".delete-btn", function (e) {
        e.stopPropagation();

        let id = $(this).data("id");

        chats.splice(id, 1);
        currentChat = chats.length ? chats[0] : null;

        renderHistory();
        renderMessages();
    });

    $("#darkToggle").click(function () {
        $("body").toggleClass("dark-mode");
    });

    $("#exportChat").click(function () {
        if (!currentChat) return;

        let text = currentChat.map(m => m.sender + ": " + m.text).join("\n");

        let blob = new Blob([text], { type: "text/plain" });
        let link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "chat.txt";
        link.click();
    });

});