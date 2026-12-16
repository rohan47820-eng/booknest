import { useState } from "react";
import { initialVideos, initialQuizzes, subjects } from "../../data/learningData";
import { ArrowLeft, Play, Video, Brain, CheckCircle, XCircle, RotateCcw } from "lucide-react";

const buttonStyle = {
  border: "none",
  borderRadius: "10px",
  padding: "11px 17px",
  cursor: "pointer",
  fontWeight: "700",
  fontFamily: "inherit"
};

export function VideoLibrary({ onBack }) {
  const [subject, setSubject] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const videos = initialVideos.filter(video =>
    subject === "All" || video.subject === subject
  );

  const getVideoId = (url) => {
    const match = url.match(/[?&]v=([^&]+)/);
    return match ? match[1] : null;
  };

  return (
    <div style={{ padding: "28px", background: "#f7f8fc", minHeight: "100vh", color: "#243047" }}>
      <button onClick={onBack} style={{ ...buttonStyle, background: "#e8eef8", color: "#285b91", marginBottom: "22px" }}>
        <ArrowLeft size={16} style={{ verticalAlign: "middle", marginRight: "7px" }} />
        Back to Dashboard
      </button>

      <div style={{ background: "linear-gradient(115deg,#38215f,#7653a8)", color: "white", padding: "28px", borderRadius: "18px", marginBottom: "25px" }}>
        <Video size={35} />
        <h1 style={{ margin: "12px 0 7px" }}>Educational Videos</h1>
        <p style={{ margin: 0, color: "#eee5ff" }}>Learn computer science subjects through video lessons.</p>
      </div>

      <h2 style={{ fontSize: "19px" }}>Choose a subject</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom: "25px" }}>
        {["All", ...subjects].map(item => (
          <button key={item} onClick={() => { setSubject(item); setSelectedVideo(null); }}
            style={{ ...buttonStyle, background: subject === item ? "#65449a" : "white", color: subject === item ? "white" : "#39465b", border: "1px solid #e6e8ef" }}>
            {item}
          </button>
        ))}
      </div>

      {selectedVideo && (
        <div style={{ background: "white", padding: "20px", borderRadius: "16px", marginBottom: "25px", border: "1px solid #e8eaf0" }}>
          <h2>{selectedVideo.title}</h2>
          {getVideoId(selectedVideo.url) ? (
            <iframe
              title={selectedVideo.title}
              src={"https://www.youtube-nocookie.com/embed/" + getVideoId(selectedVideo.url)}
              style={{ width: "100%", aspectRatio: "16 / 9", border: 0, borderRadius: "12px" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : (
            <div style={{ padding: "25px", background: "#f1edfa", borderRadius: "12px" }}>
              <p>This lesson opens on YouTube.</p>
              <button onClick={() => window.open(selectedVideo.url, "_blank", "noopener,noreferrer")}
                style={{ ...buttonStyle, background: "#65449a", color: "white" }}>
                Open video on YouTube
              </button>
            </div>
          )}
          <p style={{ color: "#68758a" }}>{selectedVideo.description}</p>
          <button onClick={() => setSelectedVideo(null)} style={{ ...buttonStyle, background: "#edf0f5", color: "#35445a" }}>Close Video</button>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "18px" }}>
        {videos.map(video => (
          <div key={video.id} style={{ background: "white", borderRadius: "16px", overflow: "hidden", border: "1px solid #e9ebf1" }}>
            <div style={{ height: "125px", background: "linear-gradient(135deg,#30204f,#8964bd)", display: "grid", placeItems: "center", color: "white" }}>
              <Play size={48} />
            </div>
            <div style={{ padding: "19px" }}>
              <span style={{ color: "#7653a8", fontSize: "12px", fontWeight: "800" }}>{video.subject}</span>
              <h3>{video.title}</h3>
              <p style={{ color: "#778196", fontSize: "13px", lineHeight: "1.6" }}>{video.description}</p>
              <button onClick={() => setSelectedVideo(video)} style={{ ...buttonStyle, background: "#65449a", color: "white", width: "100%" }}>
                <Play size={15} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Watch Lesson
              </button>
            </div>
          </div>
        ))}
      </div>

      {videos.length === 0 && <p>No videos available for this subject yet.</p>}
    </div>
  );
}

export function QuizLibrary({ onBack }) {
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [subject, setSubject] = useState("All");

  const quizzes = initialQuizzes.filter(quiz =>
    subject === "All" || quiz.subject === subject
  );

  const startQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  const finishQuiz = () => {
    if (!selectedQuiz) return;

    const attemptedIndexes = Object.keys(answers)
      .map(Number)
      .filter(index => Number.isInteger(index) && index >= 0 && index < selectedQuiz.questions.length);

    const attempted = attemptedIndexes.length;
    const correct = attemptedIndexes.reduce((total, index) =>
      total + (Number(answers[index]) === selectedQuiz.questions[index].answer ? 1 : 0), 0
    );

    const score = attempted === 0 ? 0 : Math.round((correct / attempted) * 100);

    const resultData = {
      quizTitle: selectedQuiz.title,
      subject: selectedQuiz.subject,
      score,
      correct,
      total: attempted,
      attempted,
      quizTotal: selectedQuiz.questions.length,
      date: new Date().toISOString()
    };

    try {
      const previous = JSON.parse(localStorage.getItem("booknest-quiz-results") || "[]");
      localStorage.setItem("booknest-quiz-results", JSON.stringify([...previous, resultData]));
    } catch (error) {
      console.error("Could not save quiz result:", error);
    }

    setResult(resultData);
  };

  const resetQuiz = () => {
    setSelectedQuiz(null);
    setQuestionIndex(0);
    setAnswers({});
    setResult(null);
  };

  const currentQuestion = selectedQuiz?.questions[questionIndex];
  const attemptedCount = Object.keys(answers).length;

  return (
    <div style={{ padding: "28px", background: "#f7f8fc", minHeight: "100vh", color: "#243047" }}>
      <button onClick={onBack} style={{ ...buttonStyle, background: "#e8eef8", color: "#285b91", marginBottom: "22px" }}>
        <ArrowLeft size={16} style={{ verticalAlign: "middle", marginRight: "7px" }} />
        Back to Dashboard
      </button>

      <div style={{ background: "linear-gradient(115deg,#145b51,#249c82)", color: "white", padding: "28px", borderRadius: "18px", marginBottom: "25px" }}>
        <Brain size={35} />
        <h1 style={{ margin: "12px 0 7px" }}>Online Quizzes</h1>
        <p style={{ margin: 0, color: "#ddfff4" }}>Test your knowledge and track your learning progress.</p>
      </div>

      {!selectedQuiz && (
        <>
          <h2>Choose a subject</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "9px", marginBottom: "25px" }}>
            {["All", ...subjects].map(item => (
              <button key={item} onClick={() => setSubject(item)}
                style={{ ...buttonStyle, background: subject === item ? "#168b76" : "white", color: subject === item ? "white" : "#39465b", border: "1px solid #e6e8ef" }}>
                {item}
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "18px" }}>
            {quizzes.map(quiz => (
              <div key={quiz.id} style={{ background: "white", padding: "22px", borderRadius: "16px", border: "1px solid #e9ebf1" }}>
                <Brain size={30} color="#168b76" />
                <p style={{ color: "#168b76", fontWeight: "700", fontSize: "12px" }}>{quiz.subject}</p>
                <h3>{quiz.title}</h3>
                <p style={{ color: "#778196", fontSize: "13px" }}>{quiz.description}</p>
                <p style={{ fontSize: "12px", color: "#778196" }}>{quiz.questions.length} questions</p>
                <button onClick={() => startQuiz(quiz)} style={{ ...buttonStyle, background: "#168b76", color: "white", width: "100%" }}>Start Quiz</button>
              </div>
            ))}
          </div>
          {quizzes.length === 0 && <p>No quizzes available for this subject yet.</p>}
        </>
      )}

      {selectedQuiz && !result && currentQuestion && (
        <div style={{ maxWidth: "750px", margin: "auto", background: "white", padding: "25px", borderRadius: "18px", border: "1px solid #e9ebf1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <p style={{ color: "#168b76", fontWeight: "700", margin: 0 }}>{selectedQuiz.title}</p>
            <button onClick={resetQuiz} style={{ ...buttonStyle, background: "#fff0ed", color: "#b74432" }}>Exit Quiz</button>
          </div>

          <div style={{ height: "7px", background: "#e9f1ef", borderRadius: "10px", margin: "15px 0" }}>
            <div style={{ width: (((questionIndex + 1) / selectedQuiz.questions.length) * 100) + "%", height: "7px", background: "#168b76", borderRadius: "10px" }} />
          </div>

          <p style={{ color: "#778196", fontSize: "13px" }}>
            Question {questionIndex + 1} of {selectedQuiz.questions.length} · Answered {attemptedCount}
          </p>

          <h2 style={{ fontSize: "20px", lineHeight: "1.7" }}>{currentQuestion.question}</h2>

          <div style={{ display: "grid", gap: "12px", margin: "22px 0" }}>
            {currentQuestion.options.map((option, index) => (
              <button key={index} onClick={() => setAnswers(previous => ({ ...previous, [questionIndex]: index }))}
                style={{ padding: "15px", textAlign: "left", borderRadius: "11px", cursor: "pointer", border: answers[questionIndex] === index ? "2px solid #168b76" : "1px solid #e1e5ec", background: answers[questionIndex] === index ? "#e8f8f3" : "white", color: "#243047", fontFamily: "inherit" }}>
                <strong>{String.fromCharCode(65 + index)}.</strong> {option}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
            <button disabled={questionIndex === 0} onClick={() => setQuestionIndex(value => value - 1)}
              style={{ ...buttonStyle, background: "#edf0f5", color: "#35445a", opacity: questionIndex === 0 ? 0.5 : 1 }}>
              Previous
            </button>

            {questionIndex < selectedQuiz.questions.length - 1 ? (
              <button onClick={() => setQuestionIndex(value => value + 1)} style={{ ...buttonStyle, background: "#168b76", color: "white" }}>
                Next Question
              </button>
            ) : (
              <button onClick={finishQuiz} style={{ ...buttonStyle, background: "#168b76", color: "white" }}>
                Submit Quiz
              </button>
            )}
          </div>

          <button onClick={finishQuiz} style={{ ...buttonStyle, background: "#f1f5f9", color: "#35445a", width: "100%", marginTop: "14px" }}>
            Submit Early
          </button>
          <p style={{ color: "#778196", fontSize: "12px", textAlign: "center" }}>
            You can finish at any time. Unanswered questions will not count as incorrect.
          </p>
        </div>
      )}

      {result && (
        <div style={{ maxWidth: "600px", margin: "auto", padding: "30px", background: "white", borderRadius: "18px", textAlign: "center", border: "1px solid #e9ebf1" }}>
          {result.score >= 50 ? <CheckCircle size={55} color="#168b76" /> : <XCircle size={55} color="#d97736" />}
          <h2>Quiz Finished!</h2>
          <div style={{ fontSize: "48px", fontWeight: "800", color: "#168b76" }}>{result.score}%</div>
          <p>You answered {result.attempted} out of {result.quizTotal} questions.</p>
          <p>You got {result.correct} correct out of {result.total} attempted questions.</p>
          <p style={{ color: "#778196", fontSize: "13px" }}>
            {result.quizTotal - result.attempted} questions left unanswered.
          </p>
          <button onClick={resetQuiz} style={{ ...buttonStyle, background: "#168b76", color: "white", marginTop: "15px" }}>
            <RotateCcw size={15} style={{ verticalAlign: "middle", marginRight: "6px" }} /> Back to Quizzes
          </button>
        </div>
      )}
    </div>
  );
}
