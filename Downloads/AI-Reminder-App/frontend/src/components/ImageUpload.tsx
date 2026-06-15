import { useState } from "react";
import { extractReminder } from "../services/api";

interface Props {
  onReminderExtracted: (data: any) => void;
}

const ImageUpload = ({ onReminderExtracted }: Props) => {
  const [loading, setLoading] = useState(false);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setLoading(true);

      const data = await extractReminder(file);

      onReminderExtracted(data);
    } catch (error) {
      console.error(error);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <input
        type="file"
        accept="image/*"
        onChange={handleUpload}
      />

      {loading && <p>Extracting reminder...</p>}
    </>
  );
};

export default ImageUpload;