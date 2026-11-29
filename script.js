const interactiveSection = document.querySelector(".interactive-demo");

// Only run on pages that contain the interactive section.
if (interactiveSection) {
  // 1. Change the welcome message when the button is clicked.
   const welcomeButton = document.querySelector("#welcome-button");
  const welcomeMessage = document.querySelector("#welcome-message");
  let showingNewMessage = false;

  welcomeButton.addEventListener("click", function () {
    showingNewMessage = !showingNewMessage;

    welcomeMessage.textContent = showingNewMessage
      ? "Thanks for visiting! I am learning to build interactive websites."
      : "Welcome to my website!";
  });

  // 2. Change the input's style immediately as the visitor types.
  const visitorNameInput = document.getElementById("visitor-name");

  visitorNameInput.addEventListener("input", function () {
    visitorNameInput.classList.toggle(
      "is-typing",
      visitorNameInput.value.length > 0
    );
  });

  // 3. Add learning goals and provide a remove button for each.
  const goalForm = document.getElementById("goal-form");
  const goalInput = document.getElementById("goal-input");
  const goalList = document.getElementById("goal-list");
  const goalStatus = document.getElementById("goal-status");

  goalForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const goalText = goalInput.value.trim();

    if (goalText === "") {
      goalStatus.textContent = "Please enter a learning goal.";
      goalInput.focus();
      return;
    }

    const listItem = document.createElement("li");
    const goalLabel = document.createElement("span");
    const removeButton = document.createElement("button");

    goalLabel.textContent = goalText;

    removeButton.type = "button";
    removeButton.textContent = "Delete";
    removeButton.classList.add("remove-goal");
    removeButton.setAttribute("aria-label", `Delete goal: ${goalText}`);

    removeButton.addEventListener("click", function () {
      listItem.remove();
      goalStatus.textContent = `Deleted goal: ${goalText}`;
      goalInput.focus();
    });

    listItem.appendChild(goalLabel);
    listItem.appendChild(removeButton);
    goalList.appendChild(listItem);

    goalStatus.textContent = `Added goal: ${goalText}`;
    goalInput.value = "";
    goalInput.focus();
  });
}

// Optional bonus: fetch public GitHub profile data.
const githubButton = document.querySelector("#load-github");

if (githubButton) {
  const githubStatus = document.querySelector("#github-status");
  const githubDetails = document.querySelector("#github-details");

  githubButton.addEventListener("click", async function () {
    githubButton.disabled = true;
    githubStatus.textContent = "Loading GitHub profile...";
    githubDetails.hidden = true;

    try {
      const response = await fetch(
        "https://api.github.com/users/KayEasterling",
        {
          headers: {
            Accept: "application/vnd.github+json"
          }
        }
      );

      // Handle unsuccessful responses, including rate limits.
      if (!response.ok) {
        throw new Error("GitHub request failed.");
      }

      const profile = await response.json();

      // Check that the expected data was returned.
      if (
        typeof profile.login !== "string" ||
        typeof profile.public_repos !== "number" ||
        typeof profile.followers !== "number"
      ) {
        throw new Error("Unexpected profile data.");
      }

      document.querySelector("#github-username").textContent =
        profile.login;

      document.querySelector("#github-repositories").textContent =
        profile.public_repos;

      document.querySelector("#github-followers").textContent =
        profile.followers;

      githubDetails.hidden = false;
      githubStatus.textContent = "GitHub profile loaded.";
    } catch (error) {
      githubStatus.textContent =
        "Unable to load the GitHub profile. Please try again later.";
    } finally {
      githubButton.disabled = false;
    }
  });
}
