const apiurl = "https://official-joke-api.appspot.com/random_joke";
let btn = document.querySelector("button");
let joke = document.querySelector(".joke");
let ans = document.querySelector(".Ans");
let container2 = document.querySelector(".container2");

async function getjoke() {
  btn.innerHTML =
    '<i class="fas fa-spinner fa-spin"></i> <span>Loading...</span>';
  btn.disabled = true;

  try {
    let response = await fetch(apiurl);
    let data = await response.json();

    container2.style.display = "none";

    setTimeout(() => {
      container2.style.display = "block";
      container2.style.animation = "none";
      container2.offsetHeight;
      container2.style.animation = "slideUp 0.5s ease-out";

      joke.innerHTML = data.setup;
      ans.innerHTML = data.punchline;
    }, 100);
  } catch (error) {
    joke.innerHTML = "Oops! Couldn't fetch a joke. Try again!";
    ans.innerHTML = "🤷‍♂️";
    container2.style.display = "block";
  }

  btn.innerHTML = '<i class="fas fa-dice"></i> <span>Get a Random Joke</span>';
  btn.disabled = false;
}

btn.addEventListener("click", () => {
  getjoke();
});
