import { useEffect, useState } from "react";
import "./App.css";

import ImageUpload from "./components/ImageUpload";
import ReminderList from "./components/ReminderList";

import {
  saveReminder,
  getReminders,
  deleteReminder,
  updateReminder,
} from "./services/firebaseService";

import {
  loginWithGoogle,
  logout,
} from "./services/authService";

import { auth } from "./firebase";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function App() {
  const [reminders, setReminders] =
    useState<any[]>([]);

  const [user, setUser] =
    useState<any>(null);

  const [search, setSearch] =
    useState("");

  const [sortOrder, setSortOrder] =
    useState("newest");

  const [theme, setTheme] =
    useState("dark");

  useEffect(() => {
    Notification.requestPermission();

    const unsubscribe =
      auth.onAuthStateChanged((user) => {
        setUser(user);

        if (!user) {
          setReminders([]);
        } else {
          loadReminders();
        }
      });

    return () => unsubscribe();
  }, []);

  const loadReminders = async () => {
    try {
      const data =
        await getReminders();

      setReminders(data);
    } catch (error) {
      console.error(
        "Load reminders error:",
        error
      );
    }
  };

  const handleReminderExtracted =
    async (reminder: any) => {
      const reminderWithUser = {
        ...reminder,
        userId: user?.uid,
      };

      await saveReminder(
        reminderWithUser
      );

      await loadReminders();
    };

  const handleDelete = async (
    id: string
  ) => {
    try {
      await deleteReminder(id);

      setReminders((prev) =>
        prev.filter(
          (item: any) =>
            item.id !== id
        )
      );
    } catch (error) {
      console.error(
        "Delete reminder error:",
        error
      );
    }
  };

  const handleEdit = async (
    id: string,
    updatedReminder: any
  ) => {
    try {
      await updateReminder(
        id,
        updatedReminder
      );

      await loadReminders();
    } catch (error) {
      console.error(
        "Update reminder error:",
        error
      );
    }
  };

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error(
        "Google Login Error:",
        error
      );
    }
  };

  const handleLogout = async () => {
    try {
      await logout();

      setUser(null);
      setReminders([]);

      window.location.reload();
    } catch (error) {
      console.error(
        "Logout Error:",
        error
      );
    }
  };

  const exportToPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      "AI Reminder Report",
      14,
      20
    );

    autoTable(doc, {
      startY: 30,
      head: [
        ["Event", "Date", "Time"],
      ],
      body: reminders.map((r) => [
        r.event,
        r.date,
        r.time,
      ]),
    });

    doc.save("reminders.pdf");
  };

  const filteredReminders =
    reminders
      .filter((reminder) =>
        reminder.event
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
      )
      .sort((a, b) => {
        const dateA = new Date(
          `${a.date}T${a.time}`
        ).getTime();

        const dateB = new Date(
          `${b.date}T${b.time}`
        ).getTime();

        return sortOrder ===
          "newest"
          ? dateB - dateA
          : dateA - dateB;
      });

  const totalReminders =
    reminders.length;

  const upcomingReminders =
    reminders.filter((r) => {
      const reminderDate =
        new Date(
          `${r.date}T${r.time}`
        );

      return (
        reminderDate > new Date()
      );
    }).length;

  const todayReminders =
    reminders.filter((r) => {
      const today = new Date();

      const reminderDate =
        new Date(
          `${r.date}T${r.time}`
        );

      return (
        reminderDate.toDateString() ===
        today.toDateString()
      );
    }).length;

  const expiredReminders =
    reminders.filter((r) => {
      const reminderDate =
        new Date(
          `${r.date}T${r.time}`
        );

      return (
        reminderDate < new Date()
      );
    }).length;

  return (
    <div
      className={`app ${theme}`}
    >
      <h1>AI Reminder App</h1>

      {!user ? (
        <button
          onClick={handleLogin}
        >
          Login with Google
        </button>
      ) : (
        <div className="user-section">
          <p>
            Welcome{" "}
            {user.displayName}
          </p>

          <div>
            <button
              onClick={
                exportToPDF
              }
            >
              Export PDF
            </button>

            <button
              onClick={() =>
                setTheme(
                  theme === "dark"
                    ? "light"
                    : "dark"
                )
              }
            >
              {theme === "dark"
                ? "☀️ Light Mode"
                : "🌙 Dark Mode"}
            </button>

            <button
              onClick={
                handleLogout
              }
            >
              Logout
            </button>
          </div>
        </div>
      )}

      {user && (
        <>
          <div className="search-sort">
            <input
              type="text"
              placeholder="Search reminders..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(
                  e.target.value
                )
              }
            >
              <option value="newest">
                Newest First
              </option>

              <option value="oldest">
                Oldest First
              </option>
            </select>
          </div>

          <div className="stats-container">
            <div className="stat-card">
              Total:{" "}
              {totalReminders}
            </div>

            <div className="stat-card">
              Upcoming:{" "}
              {upcomingReminders}
            </div>

            <div className="stat-card">
              Today:{" "}
              {todayReminders}
            </div>

            <div className="stat-card">
              Expired:{" "}
              {expiredReminders}
            </div>
          </div>

          <ImageUpload
            onReminderExtracted={
              handleReminderExtracted
            }
          />

          <ReminderList
            reminders={
              filteredReminders
            }
            onDelete={
              handleDelete
            }
            onEdit={handleEdit}
          />
        </>
      )}
    </div>
  );
}

export default App;