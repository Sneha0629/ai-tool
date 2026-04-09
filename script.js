async function generateIdeas() {
  const prompt = document.getElementById("prompt").value;
  const type = document.getElementById("type").value;
  const style = document.getElementById("style").value;
  const outputDiv = document.getElementById("output");
  const loader = document.getElementById("loader");

  if (!prompt) {
    alert("Please enter a prompt!");
    return;
  }

  outputDiv.innerHTML = "";
  loader.classList.remove("hidden");

  const finalPrompt = `
  Generate 5 creative poster ideas.
  Topic: ${prompt}
  Type: ${type}
  Style: ${style}
  Include:
  - Title
  - Tagline
  - Design description
  `;

  try {
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": "AIzaSyA0rSYynfvA0beiEGmYdHehaR_69CPvBpU"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: finalPrompt }]
          }
        ]
      })
    });

    const data = await response.json();

    loader.classList.add("hidden");

    const text = data.candidates[0].content.parts[0].text;

    displayIdeas(text);

  } catch (error) {
    loader.classList.add("hidden");
    console.error(error);
    outputDiv.innerHTML = "Error generating ideas.";
  }
}

function displayIdeas(text) {
  const outputDiv = document.getElementById("output");

  const ideas = text.split("\n\n");

  ideas.forEach(idea => {
    const div = document.createElement("div");
    div.className = "idea";

    div.innerHTML = `
      <p>${idea}</p>
      <button onclick="copyText(this)">Copy</button>
    `;

    outputDiv.appendChild(div);
  });
}

function copyText(btn) {
  const text = btn.parentElement.innerText;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}