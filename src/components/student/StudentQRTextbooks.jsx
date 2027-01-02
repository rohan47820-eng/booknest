import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowLeft, BookOpen, Download, Eye, RefreshCw } from "lucide-react";
import { getAllPdfRecords, getPdfUrl } from "../../utils/pdfStorage";

export default function StudentQRTextbooks({ onBack }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBooks = async () => {
    try {
      setLoading(true);
      setError("");
      const records = await getAllPdfRecords();
      setBooks(records.filter(book => getPdfUrl(book)));
    } catch (err) {
      setError(err.message || "Unable to load textbooks.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <main style={{ padding: "25px", background: "#f7f8fc", minHeight: "100%" }}>
      <button onClick={onBack} style={{
        padding: "10px 16px", border: "none", borderRadius: "9px",
        background: "#e8eef8", color: "#24517e", cursor: "pointer",
        fontWeight: "700", marginBottom: "20px"
      }}>
        <ArrowLeft size={16} style={{ verticalAlign: "middle" }} /> Back to Dashboard
      </button>

      <h1 style={{ color: "#243047", marginBottom: "8px" }}>
        <BookOpen size={26} style={{ verticalAlign: "middle" }} /> QR Textbooks
      </h1>

      <p style={{ color: "#788398", marginBottom: "22px" }}>
        All textbooks uploaded by the administrator are listed here.
        Scan a QR code to open the textbook.
      </p>

      <button onClick={loadBooks} style={{
        padding: "10px 15px", border: "none", borderRadius: "8px",
        background: "#326da0", color: "white", cursor: "pointer",
        marginBottom: "20px"
      }}>
        <RefreshCw size={15} /> Refresh Textbooks
      </button>

      {loading && <p>Loading uploaded textbooks...</p>}
      {error && <p style={{ color: "#c0392b" }}>{error}</p>}

      {!loading && !error && books.length === 0 && (
        <p style={{ background: "white", padding: "25px", borderRadius: "12px" }}>
          No QR textbooks have been uploaded yet.
        </p>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(270px,1fr))",
        gap: "18px"
      }}>
        {books.map(book => {
          const url = getPdfUrl(book);

          return (
            <article key={book.id} style={{
              background: "white", border: "1px solid #e5eaf1",
              borderRadius: "15px", padding: "20px"
            }}>
              <h3 style={{ color: "#243047" }}>{book.title}</h3>
              <p style={{ color: "#788398", fontSize: "13px" }}>
                Book ID: {book.bookId}
              </p>
              <p style={{ color: "#788398", fontSize: "13px" }}>
                Subject: {book.subject || "General"}
              </p>

              <div style={{ textAlign: "center", padding: "15px" }}>
                <QRCodeSVG value={url} size={160} level="H" />
                <p style={{ fontSize: "12px", color: "#159b83", fontWeight: "700" }}>
                  Scan to open textbook
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a href={url} target="_blank" rel="noopener noreferrer"
                  style={{
                    flex: 1, textAlign: "center", padding: "10px",
                    background: "#326da0", color: "white",
                    borderRadius: "8px", textDecoration: "none"
                  }}>
                  <Eye size={15} /> Preview PDF
                </a>

                <a href={url} download
                  style={{
                    flex: 1, textAlign: "center", padding: "10px",
                    background: "#e5f5eb", color: "#247447",
                    borderRadius: "8px", textDecoration: "none"
                  }}>
                  <Download size={15} /> Download
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
