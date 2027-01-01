import { supabase } from "./supabase.js";

const API_URL = "/api/pdfs";
const BUCKET = "booknest-textbooks";

function getAdminPassword() {
  return sessionStorage.getItem("booknest-pdf-admin-password") || "";
}

export function setPdfAdminPassword(password) {
  sessionStorage.setItem("booknest-pdf-admin-password", password);
}

export function clearPdfAdminPassword() {
  sessionStorage.removeItem("booknest-pdf-admin-password");
}

async function parseResponse(response) {
  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(result.error || "The PDF operation failed.");
  }

  return result;
}

async function adminPost(body) {
  const password = getAdminPassword();

  if (!password) {
    throw new Error("Please enter the administrator password.");
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-booknest-admin-password": password
    },
    body: JSON.stringify(body)
  });

  return parseResponse(response);
}

// ==========================================
// GET ALL TEXTBOOK RECORDS
// ==========================================

export async function getAllPdfRecords() {
  const response = await fetch(API_URL, {
    method: "GET",
    cache: "no-store"
  });

  const result = await parseResponse(response);

  return result.textbooks || [];
}

// ==========================================
// GET TEXTBOOK BY PDF UUID
// ==========================================

export async function getPdfRecord(id) {
  const records = await getAllPdfRecords();

  return records.find((book) => book.id === id) || null;
}

// ==========================================
// GET TEXTBOOK BY CATALOGUE BOOK ID
// ==========================================

export async function getPdfRecordByBookId(bookId) {
  const response = await fetch(
    `${API_URL}?book_id=${encodeURIComponent(bookId)}`,
    {
      method: "GET",
      cache: "no-store"
    }
  );

  const result = await parseResponse(response);

  return result.textbooks?.[0] || null;
}

// ==========================================
// SAVE PDF USING SIGNED SUPABASE UPLOAD
// ==========================================

export async function savePdfRecord(record) {
  if (!record.file) {
    throw new Error("Please select a PDF file.");
  }

  if (!Number.isInteger(Number(record.bookId)) ||
      Number(record.bookId) < 1 ||
      Number(record.bookId) > 300) {
    throw new Error("Please select a valid BookNest book.");
  }

  if (!record.file.name.toLowerCase().endsWith(".pdf")) {
    throw new Error("Only PDF files are accepted.");
  }

  if (record.file.size === 0) {
    throw new Error("The selected PDF is empty.");
  }

  if (record.file.size > 50 * 1024 * 1024) {
    throw new Error("PDF size must not exceed 50 MB.");
  }

  const password = getAdminPassword();

  if (!password) {
    throw new Error("Please enter the administrator password.");
  }

  // Check PDF signature.

  const header = await record.file.slice(0, 5).text();

  if (header !== "%PDF-") {
    throw new Error("The selected file is not a valid PDF.");
  }

  // STEP 1: Request signed upload URL.

  const prepared = await adminPost({
    action: "prepare",
    bookId: Number(record.bookId),
    title: record.title,
    subject: record.subject,
    description: record.description || "",
    fileName: record.fileName || record.file.name
  });

  if (!prepared.signedUrl || !prepared.token || !prepared.storagePath) {
    throw new Error("Supabase did not provide a valid upload URL.");
  }

  // STEP 2: Upload PDF directly to Supabase Storage.

  const { data: uploadData, error: uploadError } = await supabase
    .storage
    .from(BUCKET)
    .uploadToSignedUrl(
      prepared.storagePath,
      prepared.token,
      record.file,
      {
        contentType: "application/pdf",
        upsert: false
      }
    );

  if (uploadError) {
    console.error("Supabase PDF upload error:", uploadError.message);

    throw new Error(
      uploadError.message || "Unable to upload PDF to Supabase."
    );
  }

  // STEP 3: Save PDF information in database.

  const completed = await adminPost({
    action: "complete",
    id: prepared.id,
    bookId: prepared.bookId,
    storagePath: prepared.storagePath,
    title: prepared.title,
    subject: prepared.subject,
    description: prepared.description,
    fileName: prepared.fileName
  });

  if (!completed.textbook) {
    throw new Error("PDF uploaded, but textbook information was not returned.");
  }

  return completed.textbook;
}

// ==========================================
// DELETE PDF
// ==========================================

export async function deletePdfRecord(id) {
  const password = getAdminPassword();

  if (!password) {
    throw new Error("Please enter the administrator password.");
  }

  const response = await fetch(
    `${API_URL}?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: {
        "x-booknest-admin-password": password
      }
    }
  );

  return parseResponse(response);
}

// ==========================================
// GET PUBLIC PDF URL
// ==========================================

export function getPdfUrl(pdf) {
  return pdf?.publicUrl || "";
}
