import { useState } from "react";

function LibraryPage() {
  const [books, setBooks] = useState([
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
    { title: "To Kill a Mockingbird", author: "Harper Lee" }
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const addBook = () => {
    if (title && author) {
      setBooks([...books, { title, author }]);
      setTitle("");
      setAuthor("");
    }
  };

  const removeBook = (index) => {
    setBooks(books.filter((_, i) => i !== index));
  };

  return (
    <div className="page">
      <h1>Library Management System</h1>

      <input className="search" placeholder="Search books..." />

      <div className="add-form">
        <input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <button onClick={addBook}>Add Book</button>
      </div>

      {books.map((b, i) => (
        <div className="book-card" key={i}>
          <div>
            <strong>{b.title}</strong>
            <p>by {b.author}</p>
          </div>
          <button onClick={() => removeBook(i)}>Remove</button>
        </div>
      ))}
    </div>
  );
}

export default LibraryPage;
