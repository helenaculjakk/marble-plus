/* ==========================================================
   TOPICS: the topic buttons above the articles.
   Clicking a topic shows only the articles about that topic.

   How it knows: each article card has a list of its topics in
   data-topics="Psychology|Mental health". Add a topic there
   and the card shows up under that button automatically.
   ========================================================== */

const topicButtons = document.querySelectorAll(".topic");
const articleCards = document.querySelectorAll(".card");
const emptyMessage = document.querySelector(".empty-message");

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const chosen = button.dataset.topic; // "all" or a topic name

    // Mark only the clicked button as chosen
    topicButtons.forEach((b) => b.setAttribute("aria-pressed", b === button));

    // Show cards that match, hide the rest
    let shown = 0;
    articleCards.forEach((card) => {
      const cardTopics = card.dataset.topics.split("|");
      const matches = chosen === "all" || cardTopics.includes(chosen);
      card.hidden = !matches;
      if (matches) {
        shown++;
        // Replay the little "pop in" animation on the cards that stay
        card.classList.remove("pop-in");
        void card.offsetWidth; // (this line restarts the animation)
        card.classList.add("pop-in");
      }
    });

    // If nothing matches, show the friendly "nothing yet" message
    emptyMessage.hidden = shown > 0;
  });
});
