import { useEffect, useState } from "react";
import {
  getPdfRecord,
  getPdfRecordByBookId
} from "../../utils/pdfStorage";
import { getBookById } from "../../data/bookCatalog";

export default function TextbookPage({ id, mode = "pdf" }) {
  const [book, setBook] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBook() {
      setLoading(true);
      setError("");

      try {
        if (mode === "book") {
          const catalogueBook = getBookById(id);

          if (!catalogueBook) {
            throw new Error("This BookNest book was not found.");
          }

          const pdfRecord = await getPdfRecordByBookId(Number(id));

          if (!active) return;

          setBook(catalogueBook);
          setPdf(pdfRecord || null);
        } else {
          const result = await getPdfRecord(id);

          if (!active) return;

          if (!result) {
            throw new Error("This textbook was not found.");
          }

          setBook({
            title: result.title,
            author: "BookNest Learning Team",
            category: result.subject,
            description: result.description
          });

          setPdf(result);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load book.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBook();

    return () => {
      active = false;
    };
  }, [id, mode]);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "#f4f7fb",
      padding: "24px",
      fontFamily: "Arial, sans-serif",
      color: "#172033"
    },
    container: {
      maxWidth: "1050px",
      margin: "0 auto"
    },
    card: {
      background: "#fff",
      padding: "25px",
      borderRadius: "14px",
      border: "1px solid #e2e8f0",
      marginBottom: "20px"
    },
    button: {
      display: "inline-block",
      padding: "12px 20px",
      background: "#3157d5",
      color: "#fff",
      textDecoration: "none",
      borderRadius: "8px",
      fontWeight: "600",
      marginRight: "10px",
      marginBottom: "10px"
    }
  };

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <h2>Loading BookNest book...</h2>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.card}>
            <h2>BookNest Digital Library</h2>
            <p>{error || "Book unavailable."}</p>
            <a href="/" style={styles.button}>
              Open BookNest
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div style={styles.container}>

        <div style={styles.card}>
          <h2 style={{ color: "#3157d5" }}>
            BookNest Digital Library
          </h2>

          <h1>{book.title}</h1>

          <p>
            <strong>Book ID:</strong> {mode === "book" ? id : "PDF textbook"}
          </p>

          <p>
            <strong>Author:</strong> {book.author || "BookNest Learning Team"}
          </p>

          <p>
            <strong>Category / Subject:</strong>{" "}
            {book.category || book.subject || "Educational"}
          </p>

          {book.language && (
            <p>
              <strong>Language:</strong> {book.language}
            </p>
          )}

          {book.level && (
            <p>
              <strong>Level:</strong> {book.level}
            </p>
          )}

          <p>
            <strong>Description:</strong>{" "}
            {book.description || "Digital textbook available in BookNest."}
          </p>

          {pdf ? (
            <>
              <div style={{
                background: "#ecfdf5",
                color: "#166534",
                padding: "12px",
                borderRadius: "8px",
                marginTop: "18px",
                marginBottom: "18px"
              }}>
                <strong>PDF textbook available</strong>
                <p style={{ marginBottom: 0 }}>
                  {pdf.file_name || pdf.fileName || pdf.title}
                </p>
              </div>

              <a
                href={pdf.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.button}
              >
                View Full PDF
              </a>

              <a
                href={pdf.publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                download={pdf.file_name || pdf.fileName || "BookNest-Textbook.pdf"}
                style={{
                  ...styles.button,
                  background: "#15803d"
                }}
              >
                Download Textbook
              </a>
            </>
          ) : (
            <div style={{
              background: "#fff7ed",
              color: "#9a3412",
              padding: "16px",
              borderRadius: "8px",
              marginTop: "20px"
            }}>
              <strong>PDF not uploaded yet.</strong>
              <p>
                This book is registered in the BookNest catalogue.
                Its digital PDF will be available here after the
                administrator uploads it.
              </p>
            </div>
          )}
        </div>

        {pdf?.publicUrl && (
          <div style={styles.card}>
            <h2>Read Textbook Online</h2>

            <iframe
              src={pdf.publicUrl}
              title={book.title}
              style={{
                width: "100%",
                height: "75vh",
                minHeight: "500px",
                border: "1px solid #dbe2ea",
                borderRadius: "10px",
                background: "#fff"
              }}
            />

            <p style={{ color: "#64748b", fontSize: "13px" }}>
              If the PDF does not display in your browser,
              use the View Full PDF button above.
            </p>
          </div>
        )}

        <div style={styles.card}>
          <p>Powered by BookNest Digital Library.</p>

          <a href="/" style={styles.button}>
            Back to BookNest
          </a>
        </div>

      </div>
    </div>
  );
}
