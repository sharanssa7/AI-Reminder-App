import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  
  where,
  updateDoc
} from "firebase/firestore";

import { db, auth } from "../firebase";

export const saveReminder = async (
  reminder: any
) => {
  await addDoc(
    collection(db, "reminders"),
    reminder
  );
};

export const getReminders = async () => {
  const user = auth.currentUser;

  if (!user) return [];

  const q = query(
    collection(db, "reminders"),
    where("userId", "==", user.uid)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const deleteReminder = async (
  id: string
) => {
  await deleteDoc(
    doc(db, "reminders", id)
  );
};
export const updateReminder = async (
  id: string,
  reminder: any
) => {
  await updateDoc(
    doc(db, "reminders", id),
    reminder
  );
};