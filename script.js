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
