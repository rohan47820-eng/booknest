import { useEffect, useMemo, useState } from "react";
import Login from "./Login";
import TextbookPage from "./components/student/TextbookPage";
import RoleSelect from "./RoleSelect";
import AdminDashboard from "./assets/AdminDashboard";
import StudentDashboard from "./components/student/StudentDashboard";
import { VideoLibrary, QuizLibrary } from "./components/student/LearningPages";
import { PDFLibrary } from "./components/student/PDFLibrary";
import bookCatalog, { bookCategories } from "./data/bookCatalog";
import {
  BookOpen, Search, Heart, Bookmark, Home,
  Library, BookMarked, User, LayoutDashboard
} from "lucide-react";

const categories = ["All", ...bookCategories];

const titles = [
  "The Art of Living", "Beyond the Horizon", "The Silent Garden",
  "Journey of Dreams", "The Hidden World", "Power of Knowledge",
  "The Last Secret", "A New Beginning", "The Golden Path",
  "Wings of Freedom", "The Lost Kingdom", "The Magic Within",
  "Road to Success", "The Secret Universe", "Shadows of Time",
  "The Brave Heart", "Whispers of Nature", "The Great Adventure",
  "Mind Over Matter", "The Endless Journey", "The Forgotten City",
  "The Future Ahead", "Secrets of the Ocean", "The Perfect Storm",
  "A World of Wonders", "The Mystery House", "The Final Chapter",
  "The Dream Catcher", "The Power Within", "The Blue Mountain"
];

const subtitles = [
  "A Story of Hope", "Lessons for Life", "The Complete Journey",
  "A Modern Adventure", "Secrets and Discoveries",
  "A Guide to Tomorrow", "Stories of Courage",
  "An Unexpected Journey", "The Path to Wisdom",
  "A World of Possibilities"
];

const firstNames = [
  "James", "Emily", "Oliver", "Sophia", "Daniel",
  "Isabella", "William", "Ava", "Benjamin", "Mia",
  "Lucas", "Charlotte", "Henry", "Amelia", "Alexander",
  "Grace", "Ethan", "Lily", "Samuel", "Aria"
];

const lastNames = [
  "Morgan", "Bennett", "Carter", "Mitchell", "Parker",
  "Collins", "Brooks", "Foster", "Hayes", "Reed",
  "Turner", "Bailey", "Cooper", "Ward", "Ellis"
];

const colors = [
  ["#273c75", "#40739e"], ["#6c3483", "#af7ac5"],
  ["#117864", "#48c9b0"], ["#922b21", "#e74c3c"],
  ["#935116", "#d68910"], ["#154360", "#3498db"],
  ["#512e5f", "#884ea0"], ["#145a32", "#52be80"],
  ["#7b241c", "#cd6155"], ["#283747", "#566573"],
  ["#7d6608", "#f4d03f"], ["#1b4f72", "#5dade2"]
];

function createCover(book, index) {
  const title = (book.title || "").toLowerCase();
  const category = (book.category || "").toLowerCase();

  const photo = (id) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&h=950&q=85`;

  const covers = [
    {
      test: /python/,
      images: [
        "photo-1515879218367-8466d910aaa4",
        "photo-1526379095098-d400fd0bf935"
      ]
    },
    {
      test: /javascript/,
      images: [
        "photo-1498050108023-c5249f4df085",
        "photo-1519389950473-47ba0277781c"
      ]
    },
    {
      test: /java programming/,
      images: [
        "photo-1517694712202-14dd9538aa97",
        "photo-1516321318423-f06f85e504b3"
      ]
    },
    {
      test: /c\+\+/,
      images: [
        "photo-1518770660439-4636190af475",
        "photo-1519389950473-47ba0277781c"
      ]
    },
    {
      test: /c programming/,
      images: [
        "photo-1518770660439-4636190af475",
        "photo-1515879218367-8466d910aaa4"
      ]
    },
    {
      test: /database|dbms|sql/,
      images: [
        "photo-1544383835-bda2bc66a55d",
        "photo-1558494949-ef010cbdcc31"
      ]
    },
    {
      test: /operating system|linux/,
      images: [
        "photo-1518770660439-4636190af475",
        "photo-1519389950473-47ba0277781c"
      ]
    },
    {
      test: /computer network|network security/,
      images: [
        "photo-1558494949-ef010cbdcc31",
        "photo-1519389950473-47ba0277781c"
      ]
    },
    {
      test: /artificial intelligence|machine learning|deep learning|\bai\b/,
      images: [
        "photo-1677442136019-21780ecad995",
        "photo-1485827404703-89b55fcc595e"
      ]
    },
    {
      test: /web|html|css|frontend|backend/,
      images: [
        "photo-1498050108023-c5249f4df085",
        "photo-1461749280684-dccba630e2f6"
      ]
    },
    {
      test: /data structures|algorithm/,
      images: [
        "photo-1509228468518-180dd4864904",
        "photo-1635070041078-e363dbe005cb"
      ]
    },
    {
      test: /mathematics|math|calculus|algebra/,
      images: [
        "photo-1635070041078-e363dbe005cb",
        "photo-1509228468518-180dd4864904"
      ]
    },
    {
      test: /kannada/,
      images: [
        "photo-1456513080510-7bf3a84b82f8",
        "photo-1507842217343-583bb7270b66"
      ]
    },
    {
      test: /hindi/,
      images: [
        "photo-1456513080510-7bf3a84b82f8",
        "photo-1507842217343-583bb7270b66"
      ]
    },
    {
      test: /english/,
      images: [
        "photo-1455390582262-044cdead277a",
        "photo-1456513080510-7bf3a84b82f8"
      ]
    },
    {
      test: /science|physics|chemistry|biology/,
      images: [
        "photo-1532094349884-543bc11b234d",
        "photo-1530026405186-ed1f139313f8"
      ]
    }
  ];

  const match = covers.find(item => item.test.test(title));

  const categoryMatch = covers.find(item =>
    item.test.test(category)
  );

  const selected = match || categoryMatch;

  const fallbackImages = [
    "photo-1544947950-fa07a98d237f",
    "photo-1507842217343-583bb7270b66"
  ];

  const images = selected
    ? selected.images
    : fallbackImages;

  const level = (book.level || "").toLowerCase();

  const levelNumber = level.includes("intermediate")
    ? 1
    : level.includes("advanced")
      ? 0
      : 0;

  const imageId = images[(index + levelNumber) % images.length];

  return photo(imageId);
}
const initialBooks = bookCatalog.map((book, index) => ({
  ...book,
  image: createCover(book, index)
}));
function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function LibraryApp({ books }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activePage, setActivePage] = useState("Dashboard");
  const [studentTheme, setStudentTheme] = useState(() =>
    localStorage.getItem("booknest-student-theme") || "light"
  );
  const toggleStudentTheme = () => {
    const next = studentTheme === "dark" ? "light" : "dark";
    setStudentTheme(next);
    localStorage.setItem("booknest-student-theme", next);
  };

  const [favorites, setFavorites] = useState(() =>
    readStorage("booknest-favorites")
  );

  const [borrowed, setBorrowed] = useState(() =>
  readStorage("booknest-borrowed").filter(item => item && typeof item === "object")
);

const activeBorrowedRecords = borrowed.filter(
  item => String(item?.status ?? "Borrowed").trim().toLowerCase() !== "returned"
);
const borrowedIds = [...new Set(
  activeBorrowedRecords
    .map(item => String(item?.bookId ?? item?.bookID ?? item?.book_id ?? ""))
    .filter(Boolean)
)];

const [showBorrowForm, setShowBorrowForm] = useState(false);
const [selectedBook, setSelectedBook] = useState(null);
const [studentName, setStudentName] = useState("");
const [studentUSN, setStudentUSN] = useState("");
const [borrowedUSNSearch, setBorrowedUSNSearch] = useState(() => localStorage.getItem("booknest-current-student-usn") || "");  useEffect(() => {
    const syncBorrowed = () => {
      const records = readStorage("booknest-borrowed");
      setBorrowed(
        Array.isArray(records)
          ? records.filter(item => item && typeof item === "object")
          : []
      );
    };

    window.addEventListener("focus", syncBorrowed);
    window.addEventListener("storage", syncBorrowed);
    window.addEventListener("booknest-borrowed-updated", syncBorrowed);

    return () => {
      window.removeEventListener("focus", syncBorrowed);
      window.removeEventListener("storage", syncBorrowed);
      window.removeEventListener("booknest-borrowed-updated", syncBorrowed);
    };
  }, []);
  useEffect(() => {
    localStorage.setItem("booknest-favorites", JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem("booknest-borrowed", JSON.stringify(borrowed));
  }, [borrowed]);

  const activeBorrowedCount = borrowedIds.length;

const available = Math.max(0, books.length - activeBorrowedCount);

const parseBookNestDate = (value) => {
  if (!value) return null;
  const parts = String(value).split("/");
  if (parts.length === 3) {
    return new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
  }
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
};

const getStudentDueDate = (record) => {
  const date = parseBookNestDate(record.borrowDate);
  if (!date) return "Not available";
  date.setDate(date.getDate() + 7);
  return date.toLocaleDateString("en-IN");
};

const getStudentFine = (record) => {
  if (record.fineAmount !== undefined) return Number(record.fineAmount) || 0;

  const dueDate = parseBookNestDate(getStudentDueDate(record));
  const endDate = record.status === "Returned"
    ? parseBookNestDate(record.returnDate)
    : new Date();

  if (!dueDate || !endDate) return 0;

  dueDate.setHours(0, 0, 0, 0);
  endDate.setHours(0, 0, 0, 0);

  return Math.max(0, Math.floor(
    (endDate - dueDate) / 86400000
  )) * 2;
};

const normalizeUSN = value =>
  String(value || "").trim().replace(/\s+/g, "").toUpperCase();

const studentRecords = borrowed.filter(record =>
  String(record.status || "Borrowed").trim().toLowerCase() !== "returned"
);

const returnBorrowedBook = (selectedRecord) => {
  const updatedRecords = borrowed.map(record => {
    const isSameRecord = selectedRecord.id
      ? record.id === selectedRecord.id
      : record.bookId === selectedRecord.bookId &&
        record.studentUSN === selectedRecord.studentUSN &&
        record.borrowDate === selectedRecord.borrowDate;

    if (isSameRecord) {
      return {
        ...record,
        status: "Returned",
        returnDate: new Date().toLocaleDateString("en-IN"),
        fineAmount: getStudentFine(record)
      };
    }

    return record;
  });

  setBorrowed(updatedRecords);
  localStorage.setItem("booknest-borrowed", JSON.stringify(updatedRecords));
  window.dispatchEvent(new Event("booknest-borrowed-updated"));
};

  const toggleFavorite = (id) => {
    setFavorites(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  };

  const toggleBorrow = (book) => {
  const existing = borrowed.find(
    item =>
      String(item.bookId) === String(book.id) &&
      String(item.status ?? "Borrowed").trim().toLowerCase() !== "returned"
  );

  if (existing) {
    alert("This book is already borrowed.");
    return;
  }

  setSelectedBook(book);
  setStudentName("");
  setStudentUSN("");
  setShowBorrowForm(true);
};

const submitBorrow = (e) => {
  e.preventDefault();

  const name = studentName.trim();
  const usn = studentUSN.trim().toUpperCase();
  localStorage.setItem("booknest-current-student-usn", usn);

  if (!name || !usn || !selectedBook) {
    alert("Please enter your name and USN.");
    return;
  }

  const newRecord = {
    id: `borrow-${Date.now()}`,
    bookId: selectedBook.id,
    bookTitle: selectedBook.title,
    studentName: name,
    studentUSN: usn,
    borrowDate: new Date().toLocaleDateString("en-IN"),
    status: "Borrowed",
    fineAmount: 0
  };

  try {
    const saved = localStorage.getItem("booknest-borrowed");
    const parsed = saved ? JSON.parse(saved) : [];
    const records = Array.isArray(parsed) ? parsed : [];
    const updatedRecords = [...records, newRecord];

    localStorage.setItem("booknest-borrowed", JSON.stringify(updatedRecords));
    setBorrowed(updatedRecords);

    window.dispatchEvent(new Event("booknest-borrowed-updated"));

    setShowBorrowForm(false);
    setSelectedBook(null);
    setStudentName("");
    setStudentUSN("");

    alert("Book borrowed and saved successfully!");
  } catch (error) {
    console.error("Borrowing save failed:", error);
    alert("Unable to save borrowing record. Please try again.");
  }
};

const filteredBooks = useMemo(() => {
    let result = [...books];

    if (activePage === "Favourites") {
      result = result.filter(book => favorites.includes(book.id));
    }

    if (activePage === "Borrowed") {
      result = result.filter(book => borrowedIds.includes(String(book.id)));
    }

    if (selectedCategory !== "All") {
      result = result.filter(book => book.category === selectedCategory);
    }

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(book =>
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term)
      );
    }

    return result;
  }, [search, selectedCategory, activePage, favorites, borrowed]);

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Home", icon: Home },
    { name: "Favourites", icon: Heart },
    { name: "Borrowed", icon: BookMarked }
  ];

  const stats = [
    { label: "Total Books", value: books.length, icon: BookOpen },
    { label: "Borrowed Books", value: activeBorrowedCount, icon: Bookmark },
    { label: "Favourite Books", value: favorites.length, icon: Heart },
    { label: "Available Books", value: available, icon: Library }
  ];

  return (
    <div className={`bn-app ${studentTheme === "dark" ? "student-dark-theme" : ""}`}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #f7f8f3; }
        button { font-family: inherit; }

        .bn-app {
          min-height: 100vh;
          display: flex;
          background: #f7f8f3;
          color: #24382c;
          font-family: Arial, sans-serif;
        }

        .bn-sidebar {
          width: 245px;
          flex-shrink: 0;
          background: #173e2b;
          color: white;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
        }

        .bn-logo {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 24px;
          font-weight: 800;
          margin: 0 0 48px 5px;
        }

        .bn-logo-icon {
          background: #376b49;
          padding: 10px;
          border-radius: 12px;
          display: flex;
        }

        .bn-menu-title {
          color: #a9c3ae;
          font-size: 11px;
          letter-spacing: 1.5px;
          margin: 0 0 15px 10px;
        }

        .bn-menu-button {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 14px 12px;
          border: 0;
          border-radius: 9px;
          background: transparent;
          color: #d5e2d7;
          cursor: pointer;
          text-align: left;
          margin-bottom: 7px;
          font-size: 14px;
        }

        .bn-menu-button.active {
          background: #315b40;
          color: white;
          font-weight: 700;
        }

        .bn-menu-count { margin-left: auto; }

        .bn-sidebar-bottom {
          margin-top: auto;
          background: #244c35;
          border-radius: 12px;
          padding: 15px;
          color: #e0eee2;
          display: flex;
          gap: 10px;
          align-items: center;
          font-size: 13px;
        }

        .bn-main {
          flex: 1;
          min-width: 0;
          padding: 28px 3.5%;
        }

        .bn-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .bn-eyebrow {
          color: #78917d;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.5px;
          margin: 0 0 7px;
        }

        .bn-header h1 { margin: 0; font-size: 27px; }

        .bn-profile {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          font-size: 14px;
        }

        .bn-profile-icon {
          background: #e3eddf;
          color: #315b40;
          padding: 10px;
          border-radius: 50%;
          display: flex;
        }

        .bn-hero {
          background: linear-gradient(115deg, #dcebd8, #edf3e7);
          border-radius: 18px;
          padding: 35px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          min-height: 205px;
          overflow: hidden;
        }

        .bn-hero h2 {
          font-family: Georgia, serif;
          font-size: 32px;
          color: #23452e;
          margin: 12px 0;
        }

        .bn-hero p {
          color: #607663;
          line-height: 1.6;
          max-width: 520px;
          font-size: 14px;
        }

        .bn-hero-label {
          color: #52765a;
          font-size: 11px;
          font-weight: bold;
          letter-spacing: 1.5px;
        }

        .bn-hero-button {
          background: #28583a;
          color: white;
          border: 0;
          border-radius: 8px;
          padding: 12px 18px;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          cursor: pointer;
          font-weight: 600;
          margin-top: 8px;
        }

        .bn-hero-art {
          color: #719778;
          opacity: .6;
          padding: 20px;
        }

        .bn-stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin: 25px 0 35px;
        }

        .bn-stat {
          background: white;
          border: 1px solid #e9eee5;
          border-radius: 13px;
          padding: 19px;
          display: flex;
          align-items: center;
          gap: 13px;
          box-shadow: 0 3px 12px #243d2510;
        }

        .bn-stat-icon {
          background: #eaf1e6;
          color: #315b40;
          padding: 12px;
          border-radius: 11px;
          display: flex;
        }

        .bn-stat strong {
          display: block;
          font-size: 23px;
          color: #24452f;
        }

        .bn-stat span {
          display: block;
          color: #7b897b;
          font-size: 12px;
          margin-top: 4px;
        }

        .bn-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .bn-section-heading h2 {
          font-family: Georgia, serif;
          font-size: 23px;
          margin: 0 0 6px;
          color: #254530;
        }

        .bn-section-heading p {
          color: #829084;
          margin: 0;
          font-size: 13px;
        }

        .bn-search {
          background: white;
          border: 1px solid #e4e9df;
          border-radius: 9px;
          padding: 12px 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 17px;
        }

        .bn-search input {
          border: 0;
          outline: 0;
          width: 100%;
          font-size: 14px;
          background: transparent;
          color: #24382c;
        }

        .bn-categories {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-bottom: 24px;
        }

        .bn-category {
          border: 1px solid #dfe7dc;
          background: white;
          color: #617365;
          padding: 9px 14px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 12px;
        }

        .bn-category.active {
          background: #28583a;
          color: white;
          border-color: #28583a;
        }

        .bn-book-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .bn-book-card {
          background: white;
          border: 1px solid #e9eee5;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 3px 13px #243d250a;
          min-width: 0;
        }

        .bn-cover-area {
          height: 225px;
          background: #edf1e9;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 12px;
        }

        .bn-cover {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .bn-fav-button {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 36px;
          height: 36px;
          border: 0;
          background: white;
          border-radius: 50%;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .bn-book-info { padding: 14px; }

        .bn-book-category {
          color: #4c7955;
          font-size: 10px;
          font-weight: bold;
          text-transform: uppercase;
        }

        .bn-book-info h3 {
          font-size: 14px;
          line-height: 1.4;
          margin: 8px 0;
          color: #2b4030;
          min-height: 40px;
        }

        .bn-author {
          color: #89948a;
          font-size: 12px;
          margin: 0 0 12px;
        }

        .bn-borrow-button {
          width: 100%;
          border: 0;
          background: #28583a;
          color: white;
          padding: 10px;
          border-radius: 7px;
          cursor: pointer;
          font-weight: 600;
        }

        .bn-borrow-button.return {
          background: #e8f0e5;
          color: #315b40;
        }

        /* PREMIUM BOOKNEST BOOK CATALOGUE */

        .bn-book-card {
          background: #ffffff;
          border: 1px solid #e8ece5;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 5px 20px rgba(25, 48, 31, 0.07);
          transition: transform .28s ease, box-shadow .28s ease;
        }

        .bn-book-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 35px rgba(25, 48, 31, 0.15);
        }

        .bn-cover-area {
          height: 255px;
          padding: 20px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background:
            radial-gradient(circle at 20% 20%, #ffffff 0%, transparent 45%),
            linear-gradient(135deg, #edf3ec, #dce8df);
        }

        .bn-cover {
          width: 76%;
          height: 92%;
          object-fit: contain;
          border-radius: 5px;
          filter: drop-shadow(9px 12px 9px rgba(20, 35, 24, .30));
          transform: perspective(800px) rotateY(-5deg);
          transition: transform .3s ease, filter .3s ease;
        }

        .bn-book-card:hover .bn-cover {
          transform: perspective(800px) rotateY(0deg) scale(1.06);
          filter: drop-shadow(12px 15px 12px rgba(20, 35, 24, .35));
        }

        .bn-fav-button {
          width: 39px;
          height: 39px;
          border-radius: 50%;
          background: rgba(255,255,255,.96);
          box-shadow: 0 3px 12px rgba(0,0,0,.12);
          z-index: 2;
          transition: transform .2s ease;
        }

        .bn-fav-button:hover {
          transform: scale(1.12);
        }

        .bn-book-info {
          padding: 17px;
        }

        .bn-book-category {
          display: inline-block;
          padding: 5px 9px;
          border-radius: 20px;
          background: #edf5ec;
          color: #347044;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .5px;
          text-transform: uppercase;
        }

        .bn-book-info h3 {
          color: #203d2b;
          font-size: 15px;
          line-height: 1.45;
          font-weight: 750;
          margin: 12px 0 7px;
          min-height: 44px;
        }

        .bn-author {
          color: #7b887e;
          font-size: 12px;
          margin: 0 0 12px;
        }

        .bn-book-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 14px;
        }

        .bn-book-meta span {
          font-size: 10px;
          font-weight: 700;
          color: #596b5d;
          background: #f2f5f1;
          padding: 5px 8px;
          border-radius: 6px;
        }

        .bn-borrow-button {
          width: 100%;
          border: none;
          border-radius: 9px;
          padding: 12px;
          background: linear-gradient(135deg, #28583a, #397b4d);
          color: white;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: filter .2s ease, transform .2s ease;
        }

        .bn-borrow-button:hover:not(:disabled) {
          filter: brightness(1.12);
          transform: translateY(-2px);
        }

        .bn-borrow-button:disabled {
          background: #e9eee9;
          color: #718074;
          cursor: not-allowed;
        }

        @media (max-width: 600px) {
          .bn-cover-area {
            height: 190px;
            padding: 12px;
          }

          .bn-book-info {
            padding: 12px;
          }

          .bn-book-info h3 {
            font-size: 13px;
          }
        }
        .bn-empty {
          text-align: center;
          padding: 50px;
          color: #64806a;
        }

        .bn-result-count {
          text-align: center;
          color: #89948a;
          font-size: 12px;
          margin: 25px 0;
        }

        .bn-footer {
          text-align: center;
          color: #829084;
          padding: 25px;
          font-size: 13px;
        }

        @media (max-width: 1100px) {
          .bn-book-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .bn-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        @media (max-width: 750px) {
          .bn-sidebar { width: 75px; padding: 20px 10px; }
          .bn-logo { margin: 0 auto 40px; }
          .bn-logo span, .bn-menu-title, .bn-menu-button span,
          .bn-sidebar-bottom { display: none; }
          .bn-menu-button { justify-content: center; padding: 14px 5px; }
          .bn-main { padding: 20px 14px; }
          .bn-hero h2 { font-size: 24px; }
          .bn-hero-art { display: none; }
          .bn-book-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
          .bn-cover-area { height: 190px; }
          .bn-stats { gap: 10px; }
          .bn-stat { padding: 12px; gap: 8px; }
          .bn-stat strong { font-size: 19px; }
          .bn-stat span { font-size: 10px; }
        }

        @media (max-width: 420px) {
          .bn-profile span { display: none; }
          .bn-hero { padding: 25px 18px; }
          .bn-hero h2 { font-size: 21px; }
          .bn-book-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }

        .logged-in-bar {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 20;
          background: #143d2b;
          color: white;
          padding: 9px 18px;
          display: flex;
          align-items: center;
          gap: 14px;
          border-radius: 0 0 0 10px;
          font-size: 13px;
        }

        .logged-in-bar button {
          border: 1px solid #b9cea9;
          background: transparent;
          color: white;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
        }
        /* BookNest mobile layout correction */
        @media (max-width: 750px) {
          .bn-app {
            width: 100% !important;
            max-width: 100vw !important;
            min-width: 0 !important;
            overflow-x: hidden !important;
          }
          .bn-sidebar {
            flex: 0 0 58px !important;
            width: 58px !important;
            min-width: 58px !important;
            padding: 14px 5px !important;
          }
          .bn-main {
            flex: 1 1 0 !important;
            width: 0 !important;
            max-width: calc(100% - 58px) !important;
            min-width: 0 !important;
            padding: 14px 9px !important;
            overflow-x: hidden !important;
          }
          .logged-in-bar {
            position: relative !important;
            top: auto !important;
            right: auto !important;
            width: fit-content !important;
            max-width: calc(100vw - 58px) !important;
            margin-left: auto !important;
            padding: 6px 9px !important;
            gap: 7px !important;
            font-size: 10px !important;
          }
          .logged-in-bar button {
            padding: 5px 7px !important;
            font-size: 10px !important;
          }
        }
        @media (max-width: 420px) {
          .bn-main { padding: 10px 7px !important; }
          .bn-sidebar { padding: 12px 4px !important; }
        }
              .bn-app.student-dark-theme { background:#0f172a !important; color:#e2e8f0 !important; }
        .student-dark-theme .bn-main { background:#0f172a !important; color:#e2e8f0 !important; }
        .student-dark-theme .bn-header { background:#1e293b !important; color:#f8fafc !important; }
        .student-dark-theme .bn-header h1,
        .student-dark-theme .bn-header p,
        .student-dark-theme .bn-header span { color:#f8fafc !important; }
        .student-dark-theme .bn-hero { background:#1e293b !important; color:#f8fafc !important; }
        .student-dark-theme .bn-hero h2,
        .student-dark-theme .bn-hero p,
        .student-dark-theme .bn-hero span { color:#f8fafc !important; }
        .student-dark-theme .bn-main section,
        .student-dark-theme .bn-main article { background-color:#1e293b !important; color:#e2e8f0 !important; border-color:#475569 !important; }
        .student-dark-theme .bn-main h2,
        .student-dark-theme .bn-main h3,
        .student-dark-theme .bn-main h4,
        .student-dark-theme .bn-main p,
        .student-dark-theme .bn-main label,
        .student-dark-theme .bn-main th,
        .student-dark-theme .bn-main td { color:#e2e8f0 !important; }
        .student-dark-theme .bn-main input,
        .student-dark-theme .bn-main select,
        .student-dark-theme .bn-main textarea { background:#334155 !important; color:#fff !important; border-color:#64748b !important; }
        .student-dark-theme .bn-main input::placeholder { color:#cbd5e1 !important; }
        `}</style>

      <aside className="bn-sidebar">
        <div className="bn-logo">
          <div className="bn-logo-icon">
            <BookOpen size={25} />
          </div>
          <span>BookNest</span>
        </div>

        <p className="bn-menu-title">MENU</p>

        {menuItems.map(item => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => {
                setActivePage(item.name);
                setSearch("");
                setSelectedCategory("All");
              }}
              className={`bn-menu-button ${activePage === item.name ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>

              {item.name === "Favourites" && (
                <span className="bn-menu-count">{favorites.length}</span>
              )}

              {item.name === "Borrowed" && (
                <span className="bn-menu-count">{activeBorrowedCount}</span>
              )}
            </button>
          );
        })}

        <div className="bn-sidebar-bottom">
          <Library size={22} />
          <div>
            <strong>BookNest Library</strong>
            <p>Discover your next read.</p>
          </div>
        </div>
      </aside>

      <main className={`bn-main ${activePage === "Dashboard" ? "bn-dashboard-active" : (activePage === "Educational Videos" || activePage === "Quizzes" || activePage === "PDF Library") ? "bn-learning-active" : ""}`}>
        <header className="bn-header">
          <div>
            <p className="bn-eyebrow">YOUR DIGITAL LIBRARY</p>
            <h1>{activePage === "Home" ? "Discover Books" : activePage}</h1>
          </div>

          <div className="bn-profile">
            <button
              onClick={toggleStudentTheme}
              style={{padding:"10px 14px",borderRadius:"9px",border:"1px solid #cbd5e1",cursor:"pointer",fontWeight:600}}
            >
              {studentTheme === "dark" ? "â˜€ Light Mode" : "ðŸŒ™ Dark Mode"}
            </button>
            <div className="bn-profile-icon">
              <User size={20} />
            </div>
            <span>Reader</span>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <style>{`
              .bn-main.bn-dashboard-active > :not(header):not(.bn-student-dashboard):not(style) {
                display: none !important;
              }
              .bn-student-dashboard {
                display: block;
                margin: 0;
              }
              .bn-student-dashboard > main {
                padding: 24px 0;
                background: transparent;
              }
            `}</style>

            <div className="bn-student-dashboard">
              <StudentDashboard borrowedRecords={borrowed} onBookClick={(book) => { setActivePage("Home"); setSearch(book.title); setSelectedCategory("All"); }}
                onNavigate={(destination) => {
                  const pages = {
                    books: "Home",
                    favorites: "Favourites",
                    borrowed: "Borrowed",
                    pdfs: "PDF Library",
                    videos: "Educational Videos",
                    quizzes: "Quizzes"
                  };

                  setActivePage(pages[destination] || "Home");
                  setSearch("");
                  setSelectedCategory("All");
                }}
              />
            </div>
          </>
        )}

                {(activePage === "Educational Videos" || activePage === "Quizzes") && (
          <>
            <style>{`
              .bn-main.bn-learning-active > :not(header):not(.bn-learning-page):not(style) {
                display: none !important;
              }
              .bn-learning-page {
                display: block;
                margin: 0;
              }
              .bn-learning-page > div {
                padding-top: 24px !important;
              }
            `}</style>
            <div className="bn-learning-page">
              {activePage === "Educational Videos" ? (
                <VideoLibrary onBack={() => setActivePage("Dashboard")} />
              ) : (
                <QuizLibrary onBack={() => setActivePage("Dashboard")} />
              )}
            </div>
          </>
        )}
        {activePage === "PDF Library" && (
          <>
            <style>{`
              .bn-main.bn-learning-active > :not(header):not(.bn-learning-page):not(style) {
                display: none !important;
              }
              .bn-learning-page {
                display: block;
                margin: 0;
              }
              .bn-learning-page > div {
                padding-top: 24px !important;
              }
            `}</style>
            <div className="bn-learning-page">
              <PDFLibrary onBack={() => setActivePage("Dashboard")} />
            </div>
          </>
        )}
<section className="bn-hero">
          <div>
            <span className="bn-hero-label">WELCOME TO BOOKNEST</span>
            <h2>Discover a world of books.</h2>
            <p>
              Explore your favourite stories, discover new ideas
              and find your next great read in our digital library.
            </p>

            <button
              className="bn-hero-button"
              onClick={() =>
                document.getElementById("bn-books")?.scrollIntoView({
                  behavior: "smooth"
                })
              }
            >
              Explore Books <BookOpen size={17} />
            </button>
          </div>

          <div className="bn-hero-art">
            <BookOpen size={120} strokeWidth={1.1} />
          </div>
        </section>

        <section className="bn-stats">
          {stats.map(stat => {
            const Icon = stat.icon;

            return (
              <div className="bn-stat" key={stat.label}>
                <div className="bn-stat-icon">
                  <Icon size={23} />
                </div>
                <div>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              </div>
            );
          })}
        </section>

        {activePage === "Borrowed" && (
  <section style={{ background: "#ffffff", padding: "24px", borderRadius: "14px", marginBottom: "25px" }}>
    <div className="bn-section-heading">
      <div>
        <h2>My Borrowed Books</h2>
        <p>View all book borrowing records and return borrowed books.</p>
      </div>
    </div>


    {studentRecords.length === 0 ? (
      <div className="bn-empty">
        <BookOpen size={35} />
        <h3>No borrowing records found</h3>
        <p>Check your USN and try again.</p>
      </div>
    ) : (
      <div style={{ overflowX: "auto", marginTop: "20px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "750px" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#f1f5f1" }}>
              {["Book", "Student", "Issue Date", "Due Date", "Status", "Fine (â‚¹)", "Action"].map(label => (
                <th key={label} style={{ padding: "13px", borderBottom: "1px solid #dfe7dc" }}>{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {studentRecords.map((record, index) => {
              const due = parseBookNestDate(getStudentDueDate(record));
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              const isOverdue = record.status === "Borrowed" && due && due < today;
              const book = books.find(item => String(item.id) === String(record.bookId));

              return (
                <tr key={`${record.bookId}-${record.borrowDate}-${index}`}>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>
                    <strong>{record.bookTitle || book?.title || "Book"}</strong>
                    <br />
                    <small>{book?.author || "Author unavailable"}</small>
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>
                    {record.studentName}
                    <br />
                    <small>{record.studentUSN}</small>
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>{record.borrowDate}</td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>{getStudentDueDate(record)}</td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed", color: isOverdue ? "#d94b5c" : "#39734b" }}>
                    {record.status === "Returned" ? "Returned" : isOverdue ? "Overdue" : "Borrowed"}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>â‚¹{getStudentFine(record)}</td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #edf0ed" }}>
                    {String(record.status || "Borrowed").toLowerCase() !== "returned" ? (
                      <button
                        type="button"
                        onClick={() => returnBorrowedBook(record)}
                        style={{ background: "#287747", color: "white", border: "none", borderRadius: "7px", padding: "9px 13px", cursor: "pointer", fontWeight: "700" }}
                      >
                        Return Book
                      </button>
                    ) : (
                      <span style={{ color: "#287747", fontWeight: "700" }}>Returned</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    )}
  </section>
)}

<section id="bn-books" style={{ display: activePage === "Borrowed" ? "none" : "block" }}>
          <div className="bn-section-heading">
            <div>
              <h2>Explore Our Collection</h2>
              <p>Choose a book and start reading.</p>
            </div>
          </div>

          <div className="bn-search">
            <Search size={20} color="#718174" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search by book title or author..."
            />
          </div>

          <div className="bn-categories">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`bn-category ${selectedCategory === category ? "active" : ""}`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredBooks.length === 0 ? (
            <div className="bn-empty">
              <BookOpen size={35} />
              <h3>No books found</h3>
              <p>Try another search or category.</p>
            </div>
          ) : (
            <div className="bn-book-grid">
              {filteredBooks.map(book => {
                const isFavorite = favorites.includes(book.id);
                const isBorrowed = borrowedIds.includes(String(book.id));

                return (
                  <article className="bn-book-card" key={book.id}>
                    <div className="bn-cover-area">
                      <div style={{
  position: "relative",
  width: "100%",
  aspectRatio: "3 / 4",
  overflow: "hidden",
  borderRadius: "12px",
  background: "linear-gradient(145deg, #173b55, #315d78)"
}}>
  <img
    src={book.image}
    alt={book.title}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block"
    }}
  />

  <div style={{
    position: "absolute",
    inset: 0,
    background: "linear-gradient(180deg, rgba(12,25,42,0.12) 5%, rgba(12,25,42,0.30) 38%, rgba(12,25,42,0.96) 100%)"
  }} />

  <div style={{
    position: "absolute",
    top: "13px",
    left: "13px",
    color: "#ffffff",
    fontSize: "11px",
    fontWeight: "800",
    letterSpacing: "2px"
  }}>
    BOOKNEST
  </div>

  <div style={{
    position: "absolute",
    bottom: "17px",
    left: "15px",
    right: "15px",
    color: "#ffffff"
  }}>
    <div style={{
      display: "inline-block",
      padding: "5px 9px",
      marginBottom: "10px",
      borderRadius: "5px",
      fontSize: "9px",
      fontWeight: "800",
      letterSpacing: "1px",
      color: "#ffffff",
      backgroundColor: book.category?.includes("Mathematics")
        ? "#b77a32"
        : book.category?.includes("Language")
        ? "#8265b5"
        : book.category?.includes("Science")
        ? "#268c78"
        : "#397fa7"
    }}>
      {(book.category || "LEARNING").toUpperCase()}
    </div>

    <div style={{
      fontSize: "clamp(16px, 2vw, 23px)",
      fontWeight: "800",
      lineHeight: "1.2",
      textShadow: "0 2px 8px rgba(0,0,0,0.35)"
    }}>
      {book.title}
    </div>

    <div style={{
      marginTop: "9px",
      fontSize: "10px",
      color: "#e4eaf0",
      letterSpacing: "1px"
    }}>
      {book.level || "ALL LEVELS"} EDITION
    </div>
  </div>
</div>

                      <button
                        className="bn-fav-button"
                        onClick={() => toggleFavorite(book.id)}
                        title="Add to favourites"
                      >
                        <Heart
                          size={19}
                          color={isFavorite ? "#d94b5c" : "#536557"}
                          fill={isFavorite ? "#d94b5c" : "none"}
                        />
                      </button>
                    </div>

                    <div className="bn-book-info">
                      <span className="bn-book-category">
                        {book.category}
                      </span>

                      <span style={{
                        display: "inline-block",
                        marginTop: "10px",
                        padding: "6px 12px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "800",
                        color: isBorrowed ? "#a52b35" : "#247447",
                        background: isBorrowed ? "#fde8e9" : "#e5f5eb"
                      }}>
                        {isBorrowed ? "â— Borrowed" : "â— Available"}
                      </span>

                      <div className="bn-book-meta">
                        <span>{book.language || "English"}</span>
                        <span>{book.level || "All Levels"}</span>
                      </div>

                      <h3>{book.title}</h3>
                      <p className="bn-author">by {book.author}</p>

                      <button
                        className="bn-borrow-button"
                        onClick={() => toggleBorrow(book)}
                        disabled={isBorrowed}
                      >
                        {isBorrowed ? "Already Borrowed" : "Borrow Book"}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p className="bn-result-count">
            Showing {filteredBooks.length} of {books.length} books
          </p>
        </section>

        <footer className="bn-footer">
          <BookOpen size={17} style={{ verticalAlign: "middle" }} />{" "}
          BookNest - Your world of books.
        </footer>
            </main>

      {showBorrowForm && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <form
            onSubmit={submitBorrow}
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "15px",
              width: "100%",
              maxWidth: "400px",
              boxShadow: "0 10px 35px rgba(0,0,0,0.2)"
            }}
          >
            <h2 style={{ color: "#28583a", marginTop: 0 }}>
              Borrow Book
            </h2>

            <p style={{ color: "#718174", fontSize: "14px" }}>
              {selectedBook?.title}
            </p>

            <label>Student Name</label>
            <input
              value={studentName}
              onChange={e => setStudentName(e.target.value)}
              placeholder="Enter your full name"
              required
              style={{
                width: "100%",
                padding: "12px",
                margin: "8px 0 18px",
                border: "1px solid #dfe7dc",
                borderRadius: "7px"
              }}
            />

            <label>USN</label>
            <input
              value={studentUSN}
              onChange={e => setStudentUSN(e.target.value)}
              placeholder="Enter your USN"
              required
              style={{
                width: "100%",
                padding: "12px",
                margin: "8px 0 20px",
                border: "1px solid #dfe7dc",
                borderRadius: "7px"
              }}
            />

            <button
              type="submit"
              className="bn-borrow-button"
            >
              Confirm Borrow
            </button>

            <button
              type="button"
              onClick={() => {
                setShowBorrowForm(false);
                setSelectedBook(null);
              }}
              style={{
                width: "100%",
                padding: "11px",
                marginTop: "10px",
                border: "1px solid #dfe7dc",
                background: "white",
                borderRadius: "7px",
                cursor: "pointer"
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

        </div>
  );
}

// MAIN APP: STUDENT AND ADMIN LOGIN

export default function App() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [user, setUser] = useState(null);
  const [books, setBooks] = useState(() => {
    const saved = readStorage("booknest-books");
    const migrationKey = "booknest-educational-catalog-v1";
    const alreadyUpdated = localStorage.getItem(migrationKey) === "done";

    if (!alreadyUpdated) {
      const newIds = new Set(initialBooks.map(book => String(book.id)));
      const extraBooks = saved.filter(
        book => !newIds.has(String(book.id))
      );

      localStorage.setItem(migrationKey, "done");
      return [...initialBooks, ...extraBooks].map((book, index) => ({ ...book, image: createCover(book, index) }));
    }

    return saved.length ? saved.map((book, index) => ({ ...book, image: createCover(book, index) })) : initialBooks;
  });
  useEffect(() => {
    localStorage.setItem("booknest-books", JSON.stringify(books));
  }, [books]);

  const textbookMatch = window.location.pathname.match(/^\/textbook\/([^/]+)\/?$/);
  const bookMatch = window.location.pathname.match(/^\/book\/([^/]+)\/?$/);

  if (bookMatch) {
    return <TextbookPage id={decodeURIComponent(bookMatch[1])} mode="book" />;
  }

  if (textbookMatch) {
    return <TextbookPage id={decodeURIComponent(textbookMatch[1])} />;
  }

  if (!selectedRole) {
    return <RoleSelect onSelect={setSelectedRole} />;
  }

  // Admin must log in
  if (selectedRole === "admin" && !user) {
    return (
      <Login
        role="admin"
        onLogin={setUser}
        onBack={() => setSelectedRole(null)}
      />
    );
  }

    // Admin dashboard
  if (selectedRole === "admin" && user?.role === "admin") {
    return (
      <AdminDashboard books={books} setBooks={setBooks}
        onLogout={() => {
          setUser(null);
          setSelectedRole(null);
        }}
      />
    );
  }
  // Student enters library directly without login
  return (
    <>
      <div className="logged-in-bar">
        <span>Welcome, Student!</span>
        <button
          onClick={() => {
            setUser(null);
            setSelectedRole(null);
          }}
        >
          Logout
        </button>
      </div>

      <LibraryApp books={books} />
    </>
  );
}



































