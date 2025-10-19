document.addEventListener("DOMContentLoaded", () => {
  const formDiv = document.getElementById("quiz-content");

  const questions = [
    {
      text: "Are you seeking a support worker for yourself or someone else?",
      name: "seekingFor",
      options: ["Myself", "Someone else"]
    },
    {
      text: "What age group are they?",
      name: "ageGroup",
      options: ["Child", "Adult", "Elderly"]
    },
    {
      text: "What type of support do they need?",
      name: "services",
      options: ["Personal care", "Community access", "Domestic help", "Other"]
    },
    {
      text: "Where are you located?",
      name: "location",
      options: ["Melbourne", "Sydney", "Brisbane", "Other"]
    },
    {
      text: "Anything else you'd like us to know?",
      name: "notes",
      freeText: true
    },
    {
      text: "Finally, what’s your email so we can reach out?",
      name: "email",
      freeText: true
    }
  ];

  let step = 0;
  const answers = {};

  function showQuestion() {
    const q = questions[step];
    let html = `<h3 class="text-xl font-medium mb-4">${q.text}</h3>`;

    if (q.freeText) {
      html += `<input type="text" id="${q.name}" class="border rounded-md p-2 w-full">`;
    } else {
      html += q.options
        .map(
          (opt, i) => `
          <label class="option-label">
            <input type="radio" name="${q.name}" value="${opt}"> ${opt}
          </label>`
        )
        .join("");
    }

    html += `<button id="next-btn">${step === questions.length - 1 ? "Submit" : "Next"}</button>`;
    formDiv.innerHTML = html;

    document.getElementById("progress").innerText = `Step ${step + 1} of ${questions.length}`;
    document.getElementById("next-btn").addEventListener("click", nextStep);
  }

  function nextStep() {
    const q = questions[step];
    if (q.freeText) {
      answers[q.name] = document.getElementById(q.name).value.trim();
    } else {
      const checked = document.querySelector(`input[name="${q.name}"]:checked`);
      if (!checked) return alert("Please select an option.");
      answers[q.name] = checked.value;
    }

    if (step < questions.length - 1) {
      step++;
      showQuestion();
    } else {
      submitForm();
    }
  }

  async function submitForm() {
    formDiv.innerHTML = `<p class="text-gray-700">Submitting...</p>`;

    try {
      await fetch("YOUR_WEB_APP_URL_HERE", {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(answers)
      });

      formDiv.innerHTML = `<h3 class="text-xl font-semibold mb-4 text-green-700">Thank you!</h3>
      <p>We’ll be in touch soon to match you with the right support worker.</p>`;
      document.getElementById("progress").innerText = "";
    } catch (err) {
      console.error(err);
      formDiv.innerHTML = `<p class="text-red-600">Something went wrong. Please try again later.</p>`;
    }
  }

  showQuestion();
});
