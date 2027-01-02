import { useEffect, useState } from "react";
import {
  BookOpen, FileText, Video, Brain, Heart,
  TrendingUp, GraduationCap, ArrowRight, BookMarked
} from "lucide-react";
import { getData } from "../../utils/storage";
import "./StudentDashboard.css";
import BookNestAI from "../ai/BookNestAI";
import StudentQRTextbooks from "./StudentQRTextbooks";

export default function StudentDashboard({ onNavigate = () => {}, onBookClick = () => {}, borrowedRecords = [] }) {
  const [borrowed, setBorrowed] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [quizResults, setQuizResults] = useState([]);
  const [showQrTextbooks, setShowQrTextbooks] = useState(false);

  useEffect(() => {
    const loadData = () => {
      setBorrowed(getData("booknest-borrowed", []));
      setFavorites(getData("booknest-favorites", []));
      setQuizResults(getData("booknest-quiz-results", []));
    };

    loadData();
    window.addEventListener("storage", loadData);
    window.addEventListener("booknest-borrowed-updated", loadData);

    return () => {
      window.removeEventListener("storage", loadData);
      window.removeEventListener("booknest-borrowed-updated", loadData);
    };
  }, []);

  const activeBooks = borrowed.filter(book => String(book.status || "").toLowerCase() !== "returned");
  const quizCount = quizResults.length;
  const averageScore = quizCount
    ? Math.round(quizResults.reduce((sum, quiz) => sum + Number(quiz.score || 0), 0) / quizCount)
    : 0;

  const stats = [
    { label: "Borrowed Books", value: activeBooks.length, icon: BookOpen, color: "#3979d8", bg: "#eaf2ff" },
    { label: "Favourites", value: favorites.length, icon: Heart, color: "#dc5474", bg: "#fff0f3" },
    { label: "Quizzes Completed", value: quizCount, icon: Brain, color: "#159b83", bg: "#e5f8f2" },
    { label: "Average Quiz Score", value: averageScore + "%", icon: TrendingUp, color: "#8b62c5", bg: "#f3eaff" }
  ];

  const modules = [
    { title: "Explore Books", description: "Discover books from different subjects.", icon: BookOpen, color: "#3979d8", bg: "#eaf2ff", action: "books" },
    { title: "PDF Library", description: "Read and download study materials.", icon: FileText, color: "#d97736", bg: "#fff1e6", action: "pdfs" },
    { title: "Educational Videos", description: "Learn through subject-wise videos.", icon: Video, color: "#8b62c5", bg: "#f3eaff", action: "videos" },
    { title: "Online Quizzes", description: "Test your knowledge and skills.", icon: Brain, color: "#159b83", bg: "#e5f8f2", action: "quizzes" },
    { title: "My Favourites", description: "Access your saved books.", icon: Heart, color: "#dc5474", bg: "#fff0f3", action: "favorites" },
    { title: "My Borrowed Books", description: "Check your issued books and due dates.", icon: BookMarked, color: "#bd8b28", bg: "#fff7df", action: "borrowed" },
    { title: "QR Textbooks", description: "Find all uploaded textbooks and scan their QR codes.", icon: FileText, color: "#159b83", bg: "#e5f8f2", action: "qr-textbooks" }
  ];

  if (showQrTextbooks) {
    return <StudentQRTextbooks onBack={() => setShowQrTextbooks(false)} />;
  }

  return (
    <main className="bn-student-dashboard" style={{ padding: "28px", background: "#f7f8fc", minHeight: "100%", color: "#243047" }}>
      <section className="bn-welcome" style={{
        padding: "34px", borderRadius: "20px", color: "white",
        background: "linear-gradient(115deg,#173e66,#326da0,#6289b5)",
        display: "flex", justifyContent: "space-between",
        alignItems: "center", gap: "20px", flexWrap: "wrap"
      }}>
        <div>
          <div style={{ fontSize: "12px", fontWeight: "800", letterSpacing: "2px", marginBottom: "12px" }}>
            ✨ YOUR LEARNING SPACE
          </div>
          <h1 style={{ fontSize: "28px", margin: "0 0 10px", fontWeight: "800" }}>
            Welcome to BookNest!
          </h1>
          <p style={{ margin: 0, color: "#e4edf8", fontSize: "14px" }}>
            Read, learn, explore and grow every day.
          </p>
        </div>
        <GraduationCap className="bn-welcome-art" size={82} strokeWidth={1.3} />
      </section>

      <h2 style={{ fontSize: "20px", margin: "28px 0 16px" }}>Your Learning Overview</h2>

      <div className="bn-stats-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
        gap: "16px"
      }}>
        {stats.map(item => {
          const Icon = item.icon;
          return (
            <div className="bn-stat-card" key={item.label} style={{
              background: "white", border: "1px solid #edf0f5",
              borderRadius: "16px", padding: "20px",
              display: "flex", alignItems: "center", gap: "14px"
            }}>
              <div className="bn-stat-icon" style={{
                width: "48px", height: "48px", borderRadius: "14px",
                background: item.bg, color: item.color,
                display: "grid", placeItems: "center"
              }}>
                <Icon size={23} />
              </div>
              <div>
                <div className="bn-stat-value" style={{ fontSize: "24px", fontWeight: "800" }}>{item.value}</div>
                <div className="bn-stat-label" style={{ fontSize: "12px", color: "#788398" }}>{item.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <h2 style={{ fontSize: "20px", margin: "30px 0 16px" }}>Explore BookNest</h2>

      <div className="bn-modules-grid" style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))",
        gap: "18px"
      }}>
        {modules.map(item => {
          const Icon = item.icon;
          return (
            <button
              className="bn-module-card"
              key={item.title}
              type="button"
              onClick={() => item.action === "qr-textbooks" ? setShowQrTextbooks(true) : onNavigate(item.action)}
              style={{
                background: "white", border: "1px solid #edf0f5",
                borderRadius: "17px", padding: "22px",
                textAlign: "left", cursor: "pointer",
                color: "#243047", fontFamily: "inherit"
              }}
            >
              <div style={{
                width: "50px", height: "50px", borderRadius: "15px",
                background: item.bg, color: item.color,
                display: "grid", placeItems: "center", marginBottom: "17px"
              }}>
                <Icon size={25} />
              </div>
              <h3 style={{ fontSize: "16px", margin: "0 0 8px" }}>{item.title}</h3>
              <p style={{ color: "#788398", fontSize: "13px", lineHeight: "1.6", minHeight: "42px" }}>
                {item.description}
              </p>
              <span style={{ color: "#326da0", fontSize: "12px", fontWeight: "800" }}>
                Explore Now <ArrowRight size={14} style={{ verticalAlign: "middle" }} />
              </span>
            </button>
          );
        })}
      </div>

      <section style={{
        marginTop: "25px", padding: "22px", background: "white",
        border: "1px solid #edf0f5", borderRadius: "17px",
        display: "flex", alignItems: "center", gap: "15px"
      }}>
        <BookMarked size={30} color="#3979d8" />
        <div>
          <h3 style={{ margin: "0 0 5px", fontSize: "15px" }}>Keep Learning with BookNest</h3>
          <p style={{ margin: 0, fontSize: "13px", color: "#788398" }}>
            Explore books, study resources, videos and quizzes.
          </p>
        </div>
      </section>
          <BookNestAI onBookClick={onBookClick} />
    </main>
  );
}










