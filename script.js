const reviewForm = document.getElementById("review-form");
if (reviewForm) {
reviewForm.addEventListener("submit", function (event) {
event.preventDefault();
const name = document.getElementById("name").value.trim();
const movie = document.getElementById("movie").value.trim();
const rating = Number(document.getElementById("rating").value);
const comment = document.getElementById("comment").value.trim();
const result = document.getElementById("result");
if (name.length < 2) {
result.style.color = "red";
result.innerHTML = "Please enter your name (at least 2 characters).";
} else if (movie === "") {
result.style.color = "red";
result.innerHTML = "Please enter a movie name.";
} else if (isNaN(rating) || rating < 1 || rating > 10) {
result.style.color = "red";
result.innerHTML = "Please enter a valid rating between 1 and 10.";
} else if (comment.length < 5) {
result.style.color = "red";
result.innerHTML = "Please write a short review (at least 5 characters).";
} else {
result.style.color = "green";
result.innerHTML = "Sample review saved! Thank you, " + name + ", for rating " + movie + " (" + rating + "/10).";
reviewForm.reset();
}
});
}
