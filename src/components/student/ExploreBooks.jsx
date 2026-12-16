import { useMemo, useState } from "react";
import {
  Search, Heart, BookOpen, Bookmark, Filter,
  X, ArrowRight, Languages, GraduationCap,
  Library, Eye
} from "lucide-react";
import bookCatalog, {
  bookCategories,
  bookLanguages,
  bookLevels
} from "../../data/bookCatalog";
import "./ExploreBooks.css";

export default function ExploreBooks({
  books = bookCatalog,
  onBorrow,
  onFavorite,
  favoriteIds = [],
  borrowedIds = []
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [language, setLanguage] = useState("All Languages");
  const [level, setLevel] = useState("All Levels");
  const [selectedBook, setSelectedBook] = useState(null);
  const [sort, setSort] = useState("popular");

  const safeBooks = Array.isArray(books) ? books : bookCatalog;

  const filteredBooks = useMemo(() => {
    let result = safeBooks.filter(book => {
      const query = search.toLowerCase();

      const matchesSearch =
        book.title?.toLowerCase().includes(query) ||
        book.author?.toLowerCase().includes(query) ||
        book.category?.toLowerCase().includes(query) ||
        book.description?.toLowerCase().includes(query);

      const matchesCategory =
        category === "All Categories" || book.category === category;

      const matchesLanguage =
        language === "All Languages" || book.language === language;

      const matchesLevel =
        level === "All Levels" || book.level === level;

      return matchesSearch && matchesCategory && matchesLanguage && matchesLevel;
    });

    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === "popular") {
      result.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    } else {
      result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [safeBooks, search, category, language, level, sort]);

  const isFavorite = id => favoriteIds.some(item =>
    typeof item === "object" ? item.id === id : item === id
  );

  const isBorrowed = id => borrowedIds.some(item =>
    typeof item === "object" ? item.id === id || item.bookId === id : item === id
  );

  const resetFilters = () => {
    setSearch("");
    setCategory("All Categories");
    setLanguage("All Languages");
    setLevel("All Levels");
    setSort("popular");
  };

  const availableCount = safeBooks.filter(book =>
    book.available !== false && !isBorrowed(book.id)
  ).length;

  return (
    <main className="explore-page">
      <section className="explore-hero">
        <div className="explore-hero-content">
          <span className="explore-eyebrow">
            <Library size={15} /> BOOKNEST DIGITAL LIBRARY
          </span>
          <h1>Explore Your Next <span>Great Read.</span></h1>
          <p>
            Discover programming books, engineering subjects,
            language learning and much more.
          </p>
          <div className="explore-hero-stats">
            <div>
              <strong>{safeBooks.length}</strong>
              <span>Books</span>
            </div>
            <div>
              <strong>{bookCategories.length}</strong>
              <span>Categories</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Languages</span>
            </div>
          </div>
        </div>
        <div className="explore-hero-art">
          <div className="hero-book hero-book-one">📘</div>
          <div className="hero-book hero-book-two">📗</div>
          <div className="hero-book hero-book-three">📕</div>
          <GraduationCap size={58} />
          <span>LEARN • READ • GROW</span>
        </div>
      </section>

      <section className="explore-search-section">
        <div className="explore-search">
          <Search size={21} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search books, authors, programming, subjects..."
          />
          {search && (
            <button onClick={() => setSearch("")} aria-label="Clear search">
              <X size={18} />
            </button>
          )}
        </div>
      </section>

      <section className="explore-filter-panel">
        <div className="filter-title">
          <Filter size={18} />
          <strong>Filter Books</strong>
        </div>

        <div className="explore-filters">
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option>All Categories</option>
            {bookCategories.map(item => <option key={item}>{item}</option>)}
          </select>

          <select value={language} onChange={e => setLanguage(e.target.value)}>
            {bookLanguages.map(item => <option key={item}>{item}</option>)}
          </select>

          <select value={level} onChange={e => setLevel(e.target.value)}>
            {bookLevels.map(item => <option key={item}>{item}</option>)}
          </select>

          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value="popular">Most Popular</option>
            <option value="title">Title A–Z</option>
            <option value="newest">Default Order</option>
          </select>

          <button className="reset-filter" onClick={resetFilters}>
            Reset Filters
          </button>
        </div>
      </section>

      <section className="explore-results-heading">
        <div>
          <h2>Discover Books</h2>
          <p>Find the right resource for your learning journey.</p>
        </div>
        <div className="book-count">
          <BookOpen size={17} />
          {filteredBooks.length} books found
        </div>
      </section>

      <section className="explore-book-grid">
        {filteredBooks.map(book => {
          const favorite = isFavorite(book.id);
          const borrowed = isBorrowed(book.id);
          const available = book.available !== false && !borrowed;

          return (
            <article className="explore-book-card" key={book.id}>
              <div
                className="explore-book-cover"
                style={{ background: book.coverColor || "#4f46e5" }}
              >
                <button
                  className={`book-favorite ${favorite ? "active" : ""}`}
                  onClick={() => onFavorite?.(book)}
                  aria-label="Toggle favourite"
                >
                  <Heart size={19} fill={favorite ? "currentColor" : "none"} />
                </button>

                <span className="book-cover-emoji">
                  {book.coverEmoji || "📚"}
                </span>
                <span className="book-cover-category">{book.category}</span>
                <span className="book-cover-brand">BOOKNEST</span>
              </div>

              <div className="explore-book-info">
                <div className="book-tags">
                  <span>{book.language}</span>
                  <span>{book.level}</span>
                </div>

                <h3>{book.title}</h3>
                <p className="book-author">By {book.author}</p>

                <div className="book-availability">
                  <span className={available ? "available-dot" : "unavailable-dot"} />
                  {available ? "Available" : "Currently borrowed"}
                </div>

                <div className="book-card-actions">
                  <button
                    className="book-details-button"
                    onClick={() => setSelectedBook(book)}
                  >
                    <Eye size={16} /> Details
                  </button>

                  <button
                    className="book-borrow-button"
                    disabled={!available}
                    onClick={() => onBorrow?.(book)}
                  >
                    {borrowed ? "Borrowed" : available ? "Borrow" : "Unavailable"}
                    {available && <ArrowRight size={15} />}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {filteredBooks.length === 0 && (
        <div className="explore-empty">
          <BookOpen size={42} />
          <h3>No books found</h3>
          <p>Try another search or change your filters.</p>
          <button onClick={resetFilters}>Show all books</button>
        </div>
      )}

      <section className="explore-bottom-info">
        <div>
          <Languages size={25} />
          <div>
            <strong>Learn in your language</strong>
            <p>Explore English, Kannada and Hindi resources.</p>
          </div>
        </div>
        <div>
          <GraduationCap size={27} />
          <div>
            <strong>Learn at your own level</strong>
            <p>Start with beginner concepts and grow your skills.</p>
          </div>
        </div>
      </section>

      {selectedBook && (
        <div
          className="book-modal-overlay"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="book-detail-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedBook(null)}
            >
              <X size={21} />
            </button>

            <div
              className="modal-book-cover"
              style={{ background: selectedBook.coverColor || "#4f46e5" }}
            >
              <span>{selectedBook.coverEmoji || "📚"}</span>
              <strong>BOOKNEST</strong>
            </div>

            <div className="modal-book-content">
              <span className="modal-category">{selectedBook.category}</span>
              <h2>{selectedBook.title}</h2>
              <p>By {selectedBook.author}</p>
              <p className="modal-description">{selectedBook.description}</p>

              <div className="modal-book-meta">
                <div><strong>Language</strong><span>{selectedBook.language}</span></div>
                <div><strong>Level</strong><span>{selectedBook.level}</span></div>
                <div><strong>Year</strong><span>{selectedBook.publishedYear}</span></div>
                <div><strong>Copies</strong><span>{selectedBook.totalCopies}</span></div>
              </div>

              <button
                className="modal-borrow-button"
                disabled={!selectedBook.available || isBorrowed(selectedBook.id)}
                onClick={() => {
                  onBorrow?.(selectedBook);
                  setSelectedBook(null);
                }}
              >
                <Bookmark size={17} />
                {isBorrowed(selectedBook.id) ? "Already Borrowed" :
                  selectedBook.available ? "Borrow This Book" : "Not Available"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
