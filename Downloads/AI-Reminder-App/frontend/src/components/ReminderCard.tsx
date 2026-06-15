import { useState } from "react";
import CountdownTimer from "./CountdownTimer";

interface Props {
  reminder: any;
  onDelete: (id: string) => void;
  onEdit: (
    id: string,
    updatedReminder: any
  ) => void;
}

const ReminderCard = ({
  reminder,
  onDelete,
  onEdit,
}: Props) => {
  const [isEditing, setIsEditing] =
    useState(false);

  const [event, setEvent] = useState(
    reminder.event
  );

  const [date, setDate] = useState(
    reminder.date
  );

  const [time, setTime] = useState(
    reminder.time
  );

  const getStatus = () => {
    const reminderDate = new Date(
      `${reminder.date}T${reminder.time}`
    );

    const now = new Date();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const reminderDay = new Date(
      reminderDate
    );
    reminderDay.setHours(0, 0, 0, 0);

    if (reminderDate < now) {
      return {
        text: "Expired 🔴",
        color: "red",
      };
    }

    if (
      reminderDay.getTime() ===
      today.getTime()
    ) {
      return {
        text: "Today 🟡",
        color: "orange",
      };
    }

    return {
      text: "Upcoming 🟢",
      color: "limegreen",
    };
  };

  const status = getStatus();

  const handleSave = () => {
    if (!event || !date || !time) {
      alert("Please fill all fields");
      return;
    }

    onEdit(reminder.id, {
      event,
      date,
      time,
    });

    setIsEditing(false);
  };

  return (
    <div className="reminder-card">
      {isEditing ? (
        <>
          <input
            type="text"
            placeholder="Event Name"
            value={event}
            onChange={(e) =>
              setEvent(e.target.value)
            }
          />

          <input
            type="date"
            value={date}
            onChange={(e) =>
              setDate(e.target.value)
            }
          />

          <input
            type="time"
            value={time}
            onChange={(e) =>
              setTime(e.target.value)
            }
          />

          <button onClick={handleSave}>
            Save
          </button>

          <button
            onClick={() =>
              setIsEditing(false)
            }
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <h2>{reminder.event}</h2>

          <p>
            <strong>Date:</strong>{" "}
            {reminder.date}
          </p>

          <p>
            <strong>Time:</strong>{" "}
            {reminder.time}
          </p>

          <p>
            <strong>Status:</strong>
            <span
              style={{
                color: status.color,
                fontWeight: "bold",
                marginLeft: "8px",
              }}
            >
              {status.text}
            </span>
          </p>

          <p>
            <strong>Countdown:</strong>
          </p>

          <CountdownTimer
            date={reminder.date}
            time={reminder.time}
            event={reminder.event}
          />

          <button
            onClick={() =>
              setIsEditing(true)
            }
          >
            Edit
          </button>

          <button
            onClick={() =>
              onDelete(reminder.id)
            }
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
};

export default ReminderCard;