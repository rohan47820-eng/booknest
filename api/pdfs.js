import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;
const adminPassword = process.env.BOOKNEST_ADMIN_PASSWORD;

const BUCKET = "booknest-textbooks";

function getSupabase() {
  if (!supabaseUrl || !supabaseSecretKey) {
    throw new Error("Server Supabase configuration is missing.");
  }

  return createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}

function send(res, status, data) {
  return res.status(status).json(data);
}

function isAdmin(req) {
  const supplied = req.headers["x-booknest-admin-password"];

  return Boolean(
    adminPassword &&
    typeof supplied === "string" &&
    supplied === adminPassword
  );
}

function validBookId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id >= 1 && id <= 300;
}

function getPublicUrl(supabase, path) {
  const { data } = supabase.storage
    .from(BUCKET)
    .getPublicUrl(path);

  return data.publicUrl;
}

export default async function handler(req, res) {
  try {
    const supabase = getSupabase();

    // GET: PUBLIC TEXTBOOK LIST

    if (req.method === "GET") {
      let query = supabase
        .from("booknest_textbooks")
        .select("*")
        .order("uploaded_at", { ascending: false });

      if (req.query.book_id !== undefined) {
        const bookId = Number(req.query.book_id);

        if (!validBookId(bookId)) {
          return send(res, 400, {
            error: "Invalid book ID."
          });
        }

        query = query.eq("book_id", bookId);
      }

      const { data, error } = await query;

      if (error) {
        console.error("Textbook list error:", error.message);

        return send(res, 500, {
          error: "Unable to load textbooks."
        });
      }

      const textbooks = (data || []).map((book) => ({
        ...book,
        publicUrl: getPublicUrl(supabase, book.storage_path)
      }));

      return send(res, 200, {
        success: true,
        textbooks
      });
    }

    // POST: ADMIN OPERATIONS

    if (req.method === "POST") {
      if (!isAdmin(req)) {
        return send(res, 401, {
          error: "Administrator authentication failed."
        });
      }

      const body =
        typeof req.body === "string"
          ? JSON.parse(req.body)
          : req.body || {};

      // PREPARE SIGNED UPLOAD

      if (body.action === "prepare") {
        const bookId = Number(body.bookId);
        const title = String(body.title || "").trim();
        const subject = String(body.subject || "").trim();
        const description = String(body.description || "").trim();
        const fileName = String(body.fileName || "textbook.pdf");

        if (!validBookId(bookId)) {
          return send(res, 400, {
            error: "Book ID must be between 1 and 300."
          });
        }

        if (!title || !subject) {
          return send(res, 400, {
            error: "Title and subject are required."
          });
        }

        if (
          title.length > 250 ||
          subject.length > 150 ||
          description.length > 2000 ||
          fileName.length > 255
        ) {
          return send(res, 400, {
            error: "Textbook information is too long."
          });
        }

        if (!fileName.toLowerCase().endsWith(".pdf")) {
          return send(res, 400, {
            error: "Only PDF files are accepted."
          });
        }

        const { data: existing, error: existingError } =
          await supabase
            .from("booknest_textbooks")
            .select("id")
            .eq("book_id", bookId)
            .maybeSingle();

        if (existingError) {
          console.error(existingError.message);

          return send(res, 500, {
            error: "Unable to check existing textbook."
          });
        }

        if (existing) {
          return send(res, 409, {
            error: "A PDF is already assigned to this book. Delete the existing PDF before uploading another."
          });
        }

        const id = crypto.randomUUID();
        const storagePath = `${id}.pdf`;

        const { data, error } = await supabase
          .storage
          .from(BUCKET)
          .createSignedUploadUrl(storagePath);

        if (error) {
          console.error("Signed URL error:", error.message);

          return send(res, 500, {
            error: "Unable to prepare PDF upload."
          });
        }

        return send(res, 200, {
          success: true,
          id,
          bookId,
          storagePath,
          signedUrl: data.signedUrl,
          token: data.token,
          title,
          subject,
          description,
          fileName
        });
      }

      // COMPLETE SIGNED UPLOAD

      if (body.action === "complete") {
        const {
          id,
          bookId,
          storagePath,
          title,
          subject,
          description,
          fileName
        } = body;

        if (
          !validBookId(Number(bookId)) ||
          typeof id !== "string" ||
          storagePath !== `${id}.pdf` ||
          !/^[0-9a-f-]{36}\.pdf$/i.test(storagePath)
        ) {
          return send(res, 400, {
            error: "Invalid textbook upload information."
          });
        }

        if (!title || !subject || !fileName) {
          return send(res, 400, {
            error: "Textbook information is incomplete."
          });
        }

        const { data: storedFiles, error: storageError } =
          await supabase.storage
            .from(BUCKET)
            .list("", {
              search: id,
              limit: 10
            });

        if (storageError) {
          console.error(storageError.message);

          return send(res, 500, {
            error: "Unable to verify uploaded PDF."
          });
        }

        const uploaded = (storedFiles || []).some(
          (file) => file.name === storagePath
        );

        if (!uploaded) {
          return send(res, 400, {
            error: "PDF upload was not found in Storage."
          });
        }

        const { data, error } = await supabase
          .from("booknest_textbooks")
          .insert({
            id,
            book_id: Number(bookId),
            title: String(title).trim(),
            subject: String(subject).trim(),
            description: String(description || "").trim(),
            file_name: String(fileName),
            storage_path: storagePath
          })
          .select()
          .single();

        if (error) {
          await supabase.storage
            .from(BUCKET)
            .remove([storagePath]);

          console.error("Database insert error:", error.message);

          return send(res, 500, {
            error: "Unable to save textbook information. Check whether this book already has a PDF."
          });
        }

        return send(res, 201, {
          success: true,
          textbook: {
            ...data,
            publicUrl: getPublicUrl(supabase, storagePath)
          }
        });
      }

      return send(res, 400, {
        error: "Unknown PDF operation."
      });
    }

    // DELETE: ADMIN TEXTBOOK DELETION

    if (req.method === "DELETE") {
      if (!isAdmin(req)) {
        return send(res, 401, {
          error: "Administrator authentication failed."
        });
      }

      const id = String(req.query.id || "");

      if (!id) {
        return send(res, 400, {
          error: "Textbook ID is required."
        });
      }

      const { data: book, error: findError } = await supabase
        .from("booknest_textbooks")
        .select("*")
        .eq("id", id)
        .single();

      if (findError || !book) {
        return send(res, 404, {
          error: "Textbook not found."
        });
      }

      const { error: storageError } = await supabase
        .storage
        .from(BUCKET)
        .remove([book.storage_path]);

      if (storageError) {
        console.error(storageError.message);

        return send(res, 500, {
          error: "Unable to delete the PDF file."
        });
      }

      const { error: databaseError } = await supabase
        .from("booknest_textbooks")
        .delete()
        .eq("id", id);

      if (databaseError) {
        console.error(databaseError.message);

        return send(res, 500, {
          error: "PDF removed from storage, but database deletion failed."
        });
      }

      return send(res, 200, {
        success: true,
        message: "Textbook deleted successfully."
      });
    }

    res.setHeader("Allow", "GET, POST, DELETE");

    return send(res, 405, {
      error: "Method not allowed."
    });

  } catch (error) {
    console.error("BookNest PDF API error:", error);

    return send(res, 500, {
      error: "Internal PDF service error."
    });
  }
}
