
import {
  BookOpen,
  GraduationCap,
  ShieldCheck
} from "lucide-react";

import "./RoleSelect.css";

export default function RoleSelect({ onSelect }) {
  return (
    <div className="role-page">
      <div className="role-card">

        <div className="role-logo">
          <BookOpen size={36} />
        </div>

        <h1>BookNest</h1>

        <p className="role-subtitle">
          YOUR DIGITAL LIBRARY
        </p>

        <h2>Welcome!</h2>

        <p className="role-description">
          Choose your account to continue
        </p>

        <button
          className="role-option"
          onClick={() => onSelect("student")}
        >
          <GraduationCap size={30} />

          <span>
            <strong>Student</strong>
            <small>Explore and borrow books</small>
          </span>
        </button>

        <button
          className="role-option"
          onClick={() => onSelect("admin")}
        >
          <ShieldCheck size={30} />

          <span>
            <strong>Admin</strong>
            <small>Manage the digital library</small>
          </span>
        </button>

        <p className="role-footer">
          BookNest Library
        </p>

      </div>
    </div>
  );
}

