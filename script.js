document.getElementById('watchBtn').onclick = () => {
  alert("Enjoy your movie!");
};

document.getElementById('addListBtn').onclick = () => {
  alert("Added to your list!");
};

const buttons = document.querySelectorAll("#categoryTabs button");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active", "btn-danger"));
    btn.classList.add("active", "btn-danger");
  });
});

const filterButtons = document.querySelectorAll("#genreFilters button");
const movieCards = document.querySelectorAll(".movie-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Set active button
    filterButtons.forEach(btn => btn.classList.remove("active", "btn-primary"));
    button.classList.add("active", "btn-primary");
    const genre = button.textContent.trim();
    movieCards.forEach(card => {
      if (genre === "All" || card.dataset.genre === genre) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

document.getElementById("newsletterForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = this.querySelector("input").value;
  alert(`Thanks for subscribing, ${email}!`);
  this.reset();
});