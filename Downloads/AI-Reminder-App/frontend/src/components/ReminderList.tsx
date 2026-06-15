import ReminderCard from "./ReminderCard";

interface Props {
  reminders: any[];
  onDelete: (id: string) => void;
  onEdit: (
    id: string,
    updatedReminder: any
  ) => void;
}

const ReminderList = ({
  reminders,
  onDelete,
  onEdit,
}: Props) => {
  return (
    <div>
      {reminders.map((reminder) => (
        <ReminderCard
          key={reminder.id}
          reminder={reminder}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default ReminderList;