export function getBooks() {
  const books = localStorage.getItem("books");
  if (books) return JSON.parse(books);
  return [];
}

export const addBook = (book) => {
  const books = getBooks();
  const isExist = books.find(
    (p) => p.registration_number === book.registration_number
  );
  if (isExist) {
    return console.log("already exist");
  }
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
};

export function removeBook(id) {
  const books = getBooks();
  const remaining = books.filter((p) => p.registration_number != id);
  localStorage.setItem("books", JSON.stringify(remaining));
}
