import React, { useState, useEffect } from 'react'; // Add useEffect
import './ListBookPage.css';

const ListBookPage = () => {
  const [isbn, setIsbn] = useState('');
  const [bookDetails, setBookDetails] = useState({
    title: '',
    author: '',
    publisher: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'isbn') {
      setIsbn(value);
    } else {
      setBookDetails(prevDetails => ({
        ...prevDetails,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { isbn, bookDetails });
  };

  // --- New useEffect hook for ISBN lookup ---
  useEffect(() => {
    const fetchBookDetails = async () => {
      // Don't search if the ISBN is too short
      if (isbn.length < 10) {
        return;
      }

      try {
        const url = `https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&jscmd=data&format=json`;
        const response = await fetch(url);
        const data = await response.json();

        const bookKey = `ISBN:${isbn}`;
        const bookData = data[bookKey];

        if (bookData) {
          // Extract relevant data
          const title = bookData.title || '';
          const author = bookData.authors ? bookData.authors.map(a => a.name).join(', ') : '';
          const publisher = bookData.publishers ? bookData.publishers[0].name : '';

          setBookDetails({ title, author, publisher });
        } else {
          // If no book is found, clear the fields
          setBookDetails({ title: '', author: '', publisher: '' });
          console.log("No book found for this ISBN.");
        }

      } catch (error) {
        console.error("Error fetching book details:", error);
      }
    };

    fetchBookDetails();
  }, [isbn]); // This hook runs whenever the 'isbn' state changes

  // ... (rest of the component remains the same)
  return (
    <div className="list-book-page">
      <h2>List a Book</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="isbn">ISBN</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={isbn}
            onChange={handleInputChange}
            placeholder="Enter ISBN..."
          />
        </div>

        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={bookDetails.title}
            onChange={handleInputChange}
            placeholder="Book Title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            name="author"
            value={bookDetails.author}
            onChange={handleInputChange}
            placeholder="Book Author"
          />
        </div>

        <div className="form-group">
          <label htmlFor="publisher">Publisher</label>
          <input
            type="text"
            id="publisher"
            name="publisher"
            value={bookDetails.publisher}
            onChange={handleInputChange}
            placeholder="Publisher"
          />
        </div>

        <button type="submit" className="submit-btn">List Book</button>
      </form>
    </div>
  );
};

export default ListBookPage;