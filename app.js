const $bookGalery = document.querySelector(".book-gallery");
const $form = document.querySelector(".form");
const $test = document.querySelector(".test");
const $insert = document.querySelector(".insert");
$form.addEventListener("submit", async (e) => {
	const url = "http://10.69.4.8:3000/v1/books?apiKey=123";
	const response = await fetch(url);
	const result = await response.json();
	for (let i = 0; i < result.length; i++) {
		createCard(result[i]);
	}
});
let createCardRun = false;
if ((createCardRun = true)) {
	$insert.classList.add("no");
}
function createCard(elem) {
	const $book = document.createElement("div");
	$book.classList.add("book");
	const $bookCover = document.createElement("img");
	$bookCover.classList.add("bookCover");
	const $bookInfos = document.createElement("div");
	$bookInfos.classList.add("bookInfos");
	const $bookTitle = document.createElement("h2");
	$bookTitle.classList.add("bookTitle");
	const $name = document.createElement("p");
	$name.classList.add("name");
	const $type = document.createElement("div");
	$type.classList.add("type");
	const $genre = document.createElement("p");
	$genre.classList.add("genre");
	const progress = document.createElement("progress");
	progress.setAttribute("value", elem.progress);
	$bookCover.setAttribute("src", elem.cover);
	$bookTitle.textContent = elem.name;
	$name.textContent = elem.author;
	$genre.textContent = elem.genre;
	$bookGalery.appendChild($book);
	$book.appendChild($bookCover);
	$book.appendChild($bookInfos);
	$bookInfos.appendChild($bookTitle);
	$bookInfos.appendChild($name);
	$bookInfos.appendChild($type);
	$type.appendChild($genre);
	$bookInfos.appendChild(progress);
	createCardRun = true;
}
$form.addEventListener("submit", () => {
	getData();
	createCard();
});
