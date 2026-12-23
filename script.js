const reveal = document.getElementById("reveal");
const letter = document.getElementById("letter-content");
reveal.addEventListener("click", () => {
  const opening = letter.hasAttribute("hidden");
  if (opening) {
    letter.removeAttribute("hidden");
    reveal.innerHTML = 'CLOSE YOUR LETTER <span>♡</span>';
    letter.scrollIntoView({behavior:"smooth", block:"nearest"});
  } else {
    letter.setAttribute("hidden", "");
    reveal.innerHTML = 'OPEN YOUR LETTER <span>♡</span>';
  }
});
