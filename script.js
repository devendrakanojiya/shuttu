// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const heading = document.querySelector("h3");
  const author = document.querySelector("h4");

  fetch("https://quotes-api-self.vercel.app/quote")
    .then(response => response.json())
    .then(data => {
      heading.textContent = data.quote;
      author.textContent = "~ "+data.author;
    })
    .catch(error => {
      console.error("Error fetching quote:", error);
      heading.textContent = "Couldn't load quote 😿";
    });
});

const video = document.getElementById("bg-video");

//seamless looping
video.addEventListener("ended", function () {
  video.currentTime = 0;
  video.play();
});

