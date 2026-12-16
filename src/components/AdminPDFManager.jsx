import { useEffect, useState } from "react";
import {
  savePdfRecord,
  getAllPdfRecords,
  deletePdfRecord
} from "../utils/pdfStorage";

export default function AdminPDFManager() {
  const [pdfs, setPdfs] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadPDFs() {
    try {
      const records = await getAllPdfRecords();
      setPdfs(records || []);
    } catch (error) {
      setMessage("Unable to load PDF textbooks.");
    }
  }

  useEffect(() => {
    loadPDFs();
  }, []);

  async function handleUpload(e) {
    e.preventDefault();

    if (!title.trim() || !subject.trim() || !file) {
      setMessage("Please fill in all required fields and select a PDF.");
      return;
    }

    if (file.type !== "application/pdf" &&
        !file.name.toLowerCase().endsWith(".pdf")) {
      setMessage("Please select a valid PDF file.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      await savePdfRecord({
        id: crypto.randomUUID(),
        title: title.trim(),
        subject: subject.trim(),
        description: description.trim(),
        file,
        fileName: file.name,
        uploadedAt: new Date().toISOString()
      });

      setTitle("");
      setSubject("");
      setDescription("");
      setFile(null);
      e.target.reset();

      setMessage("Textbook uploaded successfully!");
      await loadPDFs();
    } catch (error) {
      setMessage("Upload failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this textbook?")) {
      return;
    }

    try {
      await deletePdfRecord(id);
      setMessage("Textbook deleted successfully.");
      await loadPDFs();
    } catch (error) {
      setMessage("Unable to delete this textbook.");
    }
  }

  function downloadPDF(pdf) {
    if (!pdf.file) {
      setMessage("PDF file not found.");
      return;
    }

    const url = URL.createObjectURL(pdf.file);
    const link = document.createElement("a");
    link.href = url;
    link.download = pdf.fileName || `${pdf.title}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const styles = {
    page: {
      padding: "28px",
      color: "var(--text-primary, #222)",
      maxWidth: "1100px",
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
      fontWeight: "600"
    }
  };

  return (
    <div style={styles.page}>
      <h2>PDF Textbook Management</h2>
      <p>Upload and manage complete PDF textbooks for students.</p>

      <div style={{ ...styles.card, marginTop: "22px" }}>
        <h3>{pdfs.length} Textbooks</h3>
      </div>

      <div style={styles.card}>
        <h3>Upload New Textbook</h3>
        <p>Select a complete PDF textbook from your computer.</p>

        <form onSubmit={handleUpload}>
          <label>Textbook Title *</label>
          <input
            style={styles.input}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter textbook title"
            required
          />

          <label>Subject *</label>
          <input
            style={styles.input}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Example: Programming"
            required
          />

          <label>Description</label>
          <textarea
            style={{ ...styles.input, minHeight: "90px" }}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter textbook description"
          />

          <label>Complete PDF File *</label>
          <input
            style={styles.input}
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => setFile(e.target.files[0] || null)}
            required
          />

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? "Uploading..." : "Upload PDF Textbook"}
          </button>
        </form>

        {message && <p style={{ marginTop: "16px" }}>{message}</p>}
      </div>

      <div style={styles.card}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px"
        }}>
          <h3>Uploaded Textbooks</h3>
          <button style={styles.button} onClick={loadPDFs}>
            Refresh
          </button>
        </div>

        {pdfs.length === 0 ? (
          <p>No PDF textbooks uploaded yet.</p>
        ) : (
          pdfs.map((pdf) => (
            <div
              key={pdf.id}
              style={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "16px",
                marginTop: "14px"
              }}
            >
              <h4>{pdf.title}</h4>
              <p>Subject: {pdf.subject}</p>
              {pdf.description && <p>{pdf.description}</p>}

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  style={styles.button}
                  onClick={() => downloadPDF(pdf)}
                >
                  Download PDF
                </button>

                <button
                  style={{ ...styles.button, background: "#dc3545" }}
                  onClick={() => handleDelete(pdf.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
