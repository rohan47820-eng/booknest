import { useEffect, useState } from "react";
import {
  BookOpen, Search, Download, Eye, ArrowLeft,
  FileText, X, RefreshCw
} from "lucide-react";
import { getAllPdfRecords, getPdfRecord } from "../../utils/pdfStorage";

export function PDFLibrary({ onBack }) {
  const [pdfs, setPdfs] = useState([]);
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [readerUrl, setReaderUrl] = useState("");
  const [readerTitle, setReaderTitle] = useState("");

  async function loadPdfs() {
    setLoading(true);
    setError("");

    try {
      const records = await getAllPdfRecords();
      setPdfs(records.sort((a, b) =>
        new Date(b.addedAt || 0) - new Date(a.addedAt || 0)
      ));
    } catch {
      setError("Unable to load textbooks. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPdfs();
  }, []);

  useEffect(() => {
    return () => {
      if (readerUrl) URL.revokeObjectURL(readerUrl);
    };
  }, [readerUrl]);

  const subjects = [
    "All",
    ...new Set(pdfs.map(pdf => pdf.subject).filter(Boolean))
  ];

  const filteredPdfs = pdfs.filter(pdf => {
    const text = `${pdf.title} ${pdf.author} ${pdf.subject}`.toLowerCase();
    return text.includes(search.toLowerCase()) &&
      (subject === "All" || pdf.subject === subject);
  });

  async function openReader(pdf) {
    try {
      const record = await getPdfRecord(pdf.id);

      if (!record?.file) {
        alert("The PDF file could not be found.");
        return;
      }

      const url = URL.createObjectURL(record.file);
      setReaderUrl(url);
      setReaderTitle(record.title);
    } catch {
      alert("Unable to open this PDF.");
    }
  }

  async function downloadPdf(pdf) {
    try {
      const record = await getPdfRecord(pdf.id);

      if (!record?.file) {
        alert("The PDF file could not be found.");
        return;
      }

      const url = URL.createObjectURL(record.file);
      const link = document.createElement("a");
      link.href = url;
      link.download = record.fileName || `${record.title}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch {
      alert("Unable to download this PDF.");
    }
  }

  const styles = {
    page: {
      padding: "28px",
      background: "#f7f8f5",
      minHeight: "75vh",
      borderRadius: "18px",
      color: "#243b2d"
    },
    heading: {
      fontSize: "28px",
      margin: "0 0 8px",
      fontWeight: "800"
    },
    muted: {
      color: "#718078",
      marginTop: "0"
    },
    search: {
      width: "100%",
      maxWidth: "420px",
      padding: "13px 15px",
      border: "1px solid #dce4dc",
      borderRadius: "10px",
      fontSize: "14px"
    },
    select: {
      padding: "13px",
      border: "1px solid #dce4dc",
      borderRadius: "10px",
      background: "white"
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill,minmax(245px,1fr))",
      gap: "20px",
      marginTop: "25px"
    },
    card: {
      background: "white",
      border: "1px solid #e5ebe5",
      borderRadius: "15px",
      padding: "20px",
      boxShadow: "0 5px 18px rgba(25,55,35,.05)"
    },
    button: {
      border: "none",
      borderRadius: "9px",
      padding: "11px 13px",
      cursor: "pointer",
      fontWeight: "700",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "7px"
    }
  };

  return (
    <div style={styles.page}>
      {readerUrl ? (
        <div style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "#17251c",
          display: "flex",
          flexDirection: "column"
        }}>
          <div style={{
            padding: "13px 18px",
            background: "#173e2b",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px"
          }}>
            <strong>{readerTitle}</strong>
            <button
              onClick={() => setReaderUrl("")}
              style={{ ...styles.button, background: "white", color: "#173e2b" }}
            >
              <X size={17} /> Close Reader
            </button>
          </div>

          <iframe
            title={readerTitle}
            src={readerUrl}
            style={{ flex: 1, width: "100%", border: 0, background: "white" }}
          />
        </div>
      ) : null}

      <button
        onClick={onBack}
        style={{
          ...styles.button,
          background: "#e6eee7",
          color: "#245236",
          marginBottom: "22px"
        }}
      >
        <ArrowLeft size={17} /> Back to Dashboard
      </button>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "15px"
      }}>
        <div>
          <h2 style={styles.heading}>PDF Textbook Library</h2>
          <p style={styles.muted}>
            Read and download complete textbooks from BookNest.
          </p>
        </div>

        <div style={{
          background: "#e5f0e6",
          color: "#245236",
          padding: "12px 17px",
          borderRadius: "12px",
          fontWeight: "700"
        }}>
          {pdfs.length} Textbooks
        </div>
      </div>

      <div style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginTop: "22px"
      }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search title, author or subject..."
          style={styles.search}
        />

        <select
          value={subject}
          onChange={e => setSubject(e.target.value)}
          style={styles.select}
        >
          {subjects.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>

        <button
          onClick={loadPdfs}
          style={{ ...styles.button, background: "#e6eee7", color: "#245236" }}
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && (
        <p style={{ color: "#b42318", marginTop: "20px" }}>{error}</p>
      )}

      {loading ? (
        <p style={{ padding: "35px 0" }}>Loading textbooks...</p>
      ) : filteredPdfs.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "65px 20px",
          background: "white",
          borderRadius: "16px",
          marginTop: "25px"
        }}>
          <FileText size={48} color="#73917a" />
          <h3>
            {pdfs.length === 0
              ? "No textbooks available yet"
              : "No matching textbooks found"}
          </h3>
          <p style={styles.muted}>
            {pdfs.length === 0
              ? "Complete PDF textbooks uploaded by the BookNest administrator will appear here."
              : "Try another search or subject."}
          </p>
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredPdfs.map(pdf => (
            <article key={pdf.id} style={styles.card}>
              <div style={{
                width: "55px",
                height: "65px",
                background: "#e7f0e8",
                color: "#28563a",
                borderRadius: "9px",
                display: "grid",
                placeItems: "center",
                marginBottom: "16px"
              }}>
                <BookOpen size={29} />
              </div>

              <span style={{
                fontSize: "11px",
                fontWeight: "800",
                color: "#39734a",
                textTransform: "uppercase"
              }}>
                {pdf.subject || "General"}
              </span>

              <h3 style={{ margin: "8px 0", fontSize: "18px" }}>
                {pdf.title}
              </h3>

              <p style={{ color: "#68766c", fontSize: "13px" }}>
                By {pdf.author || "Unknown author"}
              </p>

              {pdf.description && (
                <p style={{
                  color: "#718078",
                  fontSize: "13px",
                  lineHeight: 1.5
                }}>
                  {pdf.description}
                </p>
              )}

              <p style={{ color: "#879188", fontSize: "12px" }}>
                {pdf.fileSize || ""}
              </p>

              <div style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginTop: "16px"
              }}>
                <button
                  onClick={() => openReader(pdf)}
                  style={{
                    ...styles.button,
                    background: "#245236",
                    color: "white",
                    flex: 1
                  }}
                >
                  <Eye size={16} /> Read Online
                </button>

                <button
                  onClick={() => downloadPdf(pdf)}
                  title="Download PDF"
                  style={{
                    ...styles.button,
                    background: "#e8efe9",
                    color: "#245236"
                  }}
                >
                  <Download size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
