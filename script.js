const form = document.getElementById("chat-input-form")
const responseBox = document.getElementById("chatbot-response")
const promptBox = document.getElementById("prompt")

form.onsubmit = async (event) => {
    event.preventDefault()

    const prompt = promptBox.value
    promptBox.value = ""
    responseBox.innerText = "..."

    const response = await fetch(`https://gemini-chatbot-demo.onrender.com/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            prompt: `${prompt}`,
        })
    })

    const data = await response.json()
    responseBox.innerText = data.reply
}