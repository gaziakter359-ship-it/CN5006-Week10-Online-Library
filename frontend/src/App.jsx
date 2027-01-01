import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import AddBook from './components/AddBook.jsx';
import BookUpdate from './components/BookUpdate.jsx';
import DeleteBook from './components/Delete_Book.jsx';
import BookList from './components/DsplyBk_fncCompt.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <main className="container py-4">
        <h1>Online Book Library</h1>

        <nav className="d-flex gap-3 mb-4">
          <Link to="/">Add a Book</Link>
          <Link to="/DisplayBooksF1">Display All Books</Link>
        </nav>

        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/DisplayBooksF1" element={<BookList />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}