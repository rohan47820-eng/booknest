import { useEffect, useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

import bookCatalog from "../data/bookCatalog";

import {
  savePdfRecord,
  getAllPdfRecords,
  deletePdfRecord,
  setPdfAdminPassword,
  clearPdfAdminPassword
} from "../utils/pdfStorage";

export default function AdminPDFManager() {
  const [pdfs, setPdfs] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [preview, setPreview] = useState(null);
  const [search, setSearch] = useState("");
  const [qrFilter, setQrFilter] = useState("all");

  const selectedBook = useMemo(
    () => bookCatalog.find(book => book.id === Number(selectedBookId)),
    [selectedBookId]
  );

  const uploadedBookIds = useMemo(
    () => new Set(pdfs.map(pdf => Number(pdf.book_id)).filter(Boolean)),
    [pdfs]
  );

  const filteredBooks = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return bookCatalog.filter(book => {
      const matchesSearch =
        !searchText ||
        book.title.toLowerCase().includes(searchText) ||
        book.category.toLowerCase().includes(searchText) ||
        String(book.id).includes(searchText);

      const hasPDF = uploadedBookIds.has(book.id);

      const matchesFilter =
        qrFilter === "all" ||
        (qrFilter === "uploaded" && hasPDF) ||
        (qrFilter === "missing" && !hasPDF);

      return matchesSearch && matchesFilter;
    });
  }, [search, qrFilter, uploadedBookIds]);

  async function loadPDFs() {
    try {
      const records = await getAllPdfRecords();
      setPdfs(records || []);
    } catch (error) {
      setMessage(error.message || "Unable to load PDF textbooks.");
    }
  }

  useEffect(() => {
    loadPDFs();
  }, []);

  useEffect(() => {
    if (selectedBook) {
      setTitle(selectedBook.title);
      setSubject(selectedBook.category);
      setDescription(selectedBook.description || "");
    }
  }, [selectedBook]);

  function handleAdminLogin(event) {
    event.preventDefault();

    if (!password.trim()) {
      setMessage("Enter your administrator password.");
      return;
    }

    setPdfAdminPassword(password);
    setAuthenticated(true);
    setMessage("Administrator upload access enabled.");
  }

  function handleAdminLogout() {
    clearPdfAdminPassword();
    setPassword("");
    setAuthenticated(false);
    setMessage("Administrator upload access closed.");
  }

  async function handleUpload(event) {
    event.preventDefault();

    if (!selectedBookId || !selectedBook || !title.trim() || !subject.trim() || !file) {
      setMessage("Select a catalogue book and complete all required fields.");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setMessage("Please select a PDF file.");
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setMessage("PDF size cannot exceed 50 MB.");
      return;
    }

    if (uploadedBookIds.has(Number(selectedBookId))) {
      setMessage("A PDF is already connected to this book. Delete the existing PDF before uploading a replacement.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await savePdfRecord({
        bookId: Number(selectedBookId),
        title: title.trim(),
        subject: subject.trim(),
        description: description.trim(),
        file,
        fileName: file.name
      });

      setSelectedBookId("");
      setTitle("");
      setSubject("");
      setDescription("");
      setFile(null);

      event.target.reset();

      setMessage("Textbook uploaded and connected to its catalogue QR code!");

      await loadPDFs();
    } catch (error) {
      setMessage(error.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm(
      "Are you sure you want to permanently delete this textbook?"
    )) {
      return;
    }

    try {
      await deletePdfRecord(id);

      setMessage("Textbook deleted successfully. Its book QR code remains available.");

      if (preview?.id === id) {
        setPreview(null);
      }

      await loadPDFs();
    } catch (error) {
      setMessage(error.message || "Unable to delete textbook.");
    }
  }

  function getBookQRUrl(book) {
    return `${window.location.origin}/book/${book.id}`;
  }

  function downloadBookQR(book) {
    const svg = document.getElementById(`book-qr-${book.id}`);

    if (!svg) {
      setMessage("QR code could not be found.");
      return;
    }

    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob(
      [source],
      { type: "image/svg+xml;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `BookNest-Book-${book.id}-QR.svg`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  function downloadPDF(pdf) {
    if (!pdf.publicUrl) {
      setMessage("PDF download URL is unavailable.");
      return;
    }

    const link = document.createElement("a");

    link.href = pdf.publicUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.click();
  }

  const styles = {
    page: {
      padding: "28px",
      color: "var(--text-primary, #222)",
      maxWidth: "1200px",
      margin: "0 auto"
    },

    card: {
      background: "var(--card-bg, #fff)",
      border: "1px solid var(--border-color, #e5e7eb)",
      borderRadius: "14px",
      padding: "24px",
      marginBottom: "24px"
    },

    input: {
      width: "100%",
      padding: "12px",
      marginTop: "7px",
      marginBottom: "17px",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      boxSizing: "border-box",
      fontSize: "14px"
    },

    button: {
      padding: "11px 18px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      background: "#3157d5",
      color: "#fff",
      fontWeight: "600",
      marginRight: "8px",
      marginBottom: "8px"
    },

    danger: {
      background: "#dc2626"
    },

    green: {
      background: "#15803d"
    },

    book: {
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "18px",
      marginBottom: "15px",
      display: "grid",
      gridTemplateColumns: "minmax(0, 1fr) auto",
      gap: "20px",
      alignItems: "center"
    },

    qr: {
      textAlign: "center",
      padding: "12px",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      background: "#fff",
      color: "#111",
      minWidth: "150px"
    },

    qrGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
      gap: "15px"
    },

    qrCard: {
      border: "1px solid #e5e7eb",
      borderRadius: "12px",
      padding: "14px",
      textAlign: "center",
      background: "var(--card-bg, #fff)",
      minWidth: 0
    },

    smallText: {
      fontSize: "12px",
      color: "#6b7280",
      overflowWrap: "anywhere"
    }
  };

  return (
    <div style={styles.page}>

      <h2>BookNest PDF & QR Textbook Management</h2>

      <p>
        Manage the 300-book catalogue, upload PDF textbooks and generate
        permanent QR codes for students.
      </p>

      <div style={styles.card}>
        <h3>Library Overview</h3>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "12px"
        }}>
          <div>
            <h2>{bookCatalog.length}</h2>
            <p>Total Catalogue Books</p>
          </div>

          <div>
            <h2>{pdfs.length}</h2>
            <p>Uploaded PDFs</p>
          </div>

          <div>
            <h2>{uploadedBookIds.size}</h2>
            <p>Books Connected to PDFs</p>
          </div>

          <div>
            <h2>{bookCatalog.length - uploadedBookIds.size}</h2>
            <p>Books Without PDFs</p>
          </div>
        </div>

        <button style={styles.button} onClick={loadPDFs}>
          Refresh Textbooks
        </button>
      </div>

      {!authenticated && (
        <div style={styles.card}>
          <h3>Administrator Verification</h3>

          <p>
            Enter the administrator password to upload or delete textbooks.
          </p>

          <form onSubmit={handleAdminLogin}>
            <label>Administrator Password</label>

            <input
              type="password"
              style={styles.input}
              value={password}
              onChange={event => setPassword(event.target.value)}
              placeholder="Enter administrator password"
              required
            />

            <button type="submit" style={styles.button}>
              Verify Administrator
            </button>
          </form>
        </div>
      )}

      {authenticated && (
        <>
          <div style={styles.card}>
            <h3>Upload PDF for a Catalogue Book</h3>

            <p>
              First select one of the 300 books. The book title and category
              will be filled automatically.
            </p>

            <form onSubmit={handleUpload}>
              <label>Select Catalogue Book *</label>

              <select
                style={styles.input}
                value={selectedBookId}
                onChange={event => setSelectedBookId(event.target.value)}
                required
              >
                <option value="">-- Select a book --</option>

                {bookCatalog.map(book => (
                  <option key={book.id} value={book.id}>
                    {book.id} - {book.title}
                    {uploadedBookIds.has(book.id) ? " (PDF uploaded)" : ""}
                  </option>
                ))}
              </select>

              {selectedBook && (
                <div style={{
                  padding: "14px",
                  background: "#eff6ff",
                  borderRadius: "8px",
                  marginBottom: "16px",
                  color: "#1e3a8a"
                }}>
                  <strong>Selected Book #{selectedBook.id}</strong>
                  <p>{selectedBook.title}</p>
                  <p>Category: {selectedBook.category}</p>
                  <p>Language: {selectedBook.language}</p>
                  <p>
                    QR address: {window.location.origin}/book/{selectedBook.id}
                  </p>

                  {uploadedBookIds.has(selectedBook.id) && (
                    <p>
                      A PDF is already connected to this book.
                    </p>
                  )}
                </div>
              )}

              <label>Textbook Title *</label>

              <input
                style={styles.input}
                value={title}
                onChange={event => setTitle(event.target.value)}
                placeholder="Enter textbook title"
                required
              />

              <label>Subject *</label>

              <input
                style={styles.input}
                value={subject}
                onChange={event => setSubject(event.target.value)}
                placeholder="Enter subject"
                required
              />

              <label>Description</label>

              <textarea
                style={{
                  ...styles.input,
                  minHeight: "90px",
                  resize: "vertical"
                }}
                value={description}
                onChange={event => setDescription(event.target.value)}
                placeholder="Enter textbook description"
              />

              <label>Select PDF Textbook *</label>

              <input
                type="file"
                accept="application/pdf,.pdf"
                style={styles.input}
                onChange={event => {
                  setFile(event.target.files?.[0] || null);
                }}
                required
              />

              {file && (
                <p>
                  Selected: {file.name}
                  {" — "}
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              )}

              <button
                type="submit"
                style={styles.button}
                disabled={loading}
              >
                {loading ? "Uploading..." : "Upload Textbook"}
              </button>
            </form>
          </div>

          <div style={styles.card}>
            <h3>Administrator Session</h3>

            <button
              style={{ ...styles.button, ...styles.danger }}
              onClick={handleAdminLogout}
            >
              Logout from PDF Management
            </button>
          </div>
        </>
      )}

      <div style={styles.card}>
        <h3>Uploaded PDF Textbooks</h3>

        {pdfs.length === 0 ? (
          <p>No PDF textbooks uploaded yet.</p>
        ) : (
          pdfs.map(pdf => (
            <div key={pdf.id} style={styles.book}>
              <div>
                <h3>{pdf.title}</h3>

                <p>
                  <strong>Book ID:</strong> {pdf.book_id || "Not assigned"}
                </p>

                <p>
                  <strong>Subject:</strong> {pdf.subject}
                </p>

                <p>{pdf.description}</p>

                <p>
                  <strong>File:</strong> {pdf.file_name}
                </p>

                <p>
                  <strong>Uploaded:</strong>{" "}
                  {pdf.uploaded_at
                    ? new Date(pdf.uploaded_at).toLocaleDateString()
                    : "Not available"}
                </p>

                <button
                  style={styles.button}
                  onClick={() => setPreview(pdf)}
                >
                  Preview PDF
                </button>

                <button
                  style={{ ...styles.button, ...styles.green }}
                  onClick={() => downloadPDF(pdf)}
                >
                  Download PDF
                </button>

                {authenticated && (
                  <button
                    style={{ ...styles.button, ...styles.danger }}
                    onClick={() => handleDelete(pdf.id)}
                  >
                    Delete Textbook
                  </button>
                )}
              </div>

              <div style={styles.qr}>
                <QRCodeSVG
                  value={
                    pdf.book_id
                      ? `${window.location.origin}/book/${pdf.book_id}`
                      : `${window.location.origin}/textbook/${pdf.id}`
                  }
                  size={130}
                  level="H"
                  includeMargin
                />

                <p style={styles.smallText}>
                  Scan to open textbook
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={styles.card}>
        <h3>All 300 Book QR Codes</h3>

        <p>
          Every catalogue book has its own QR code. The QR code opens that
          book's page. If a PDF has been uploaded, students can access it
          from the book page.
        </p>

        <input
          style={styles.input}
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search by book title, category or book ID..."
        />

        <label>Filter QR Codes</label>

        <select
          style={styles.input}
          value={qrFilter}
          onChange={event => setQrFilter(event.target.value)}
        >
          <option value="all">All Books</option>
          <option value="uploaded">Books with PDF uploaded</option>
          <option value="missing">Books without PDF</option>
        </select>

        <p>
          Showing {filteredBooks.length} of {bookCatalog.length} books.
        </p>

        <div style={styles.qrGrid}>
          {filteredBooks.map(book => {
            const hasPDF = uploadedBookIds.has(book.id);

            return (
              <div key={book.id} style={styles.qrCard}>
                <h4 style={{ margin: "4px 0 8px" }}>
                  Book #{book.id}
                </h4>

                <p style={{
                  fontSize: "13px",
                  minHeight: "38px",
                  margin: "4px 0 10px"
                }}>
                  {book.title}
                </p>

                <QRCodeSVG
                  id={`book-qr-${book.id}`}
                  value={getBookQRUrl(book)}
                  size={125}
                  level="H"
                  includeMargin
                />

                <p style={styles.smallText}>
                  {book.category}
                </p>

                <p style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  color: hasPDF ? "#15803d" : "#b45309"
                }}>
                  {hasPDF ? "PDF Available" : "PDF Not Uploaded"}
                </p>

                <button
                  style={{
                    ...styles.button,
                    marginRight: 0,
                    marginTop: "5px"
                  }}
                  onClick={() => downloadBookQR(book)}
                >
                  Download QR
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {preview && (
        <div style={styles.card}>
          <h3>PDF Preview: {preview.title}</h3>

          <button
            style={{ ...styles.button, ...styles.danger }}
            onClick={() => setPreview(null)}
          >
            Close Preview
          </button>

          <iframe
            src={preview.publicUrl}
            title={preview.title}
            style={{
              width: "100%",
              height: "700px",
              border: "1px solid #ddd",
              borderRadius: "10px"
            }}
          />
        </div>
      )}

      {message && (
        <div
          style={{
            ...styles.card,
            borderColor: "#3157d5"
          }}
        >
          {message}
        </div>
      )}

    </div>
  );
}
