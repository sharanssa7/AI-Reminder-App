import { useState } from "react";
import ImageUpload from "../components/ImageUpload";
import ReminderList from "../components/ReminderList";
import type { Reminder } from "../types/reminder";

const Home = () => {
  const [reminders, setReminders] = useState<Reminder[]>([]);

  const handleReminderExtracted = (
    reminder: Reminder
  ) => {
    setReminders((prev) => [...prev, reminder]);
  };

  return (
    <div className="home-container">
      <h1>AI Reminder App</h1>

      <ImageUpload
        onReminderExtracted={
          handleReminderExtracted
        }
      />

      <ReminderList
  reminders={reminders}
  onDelete={() => {}}
/>
    </div>
  );
};

export default Home;