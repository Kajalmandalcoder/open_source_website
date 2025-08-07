
window.onload = function () {
  alert("Welcome! Explore Git, GitHub, and Google Colab.");
};

function showMore() {
  const moreText = document.getElementById("more-text");
  if (moreText.style.display === "none") {
    moreText.style.display = "block";
  } else {
    moreText.style.display = "none";
  }
}