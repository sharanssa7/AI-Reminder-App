import { useEffect, useState } from "react";

interface Props {
  date: string;
  time: string;
  event?: string;
}

const CountdownTimer = ({
  date,
  time,
}: Props) => {
  const [countdown, setCountdown] =
    useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const target = new Date(
        `${date}T${time}`
      );

      const now = new Date();

      const diff =
        target.getTime() - now.getTime();

      if (diff <= 0) {
        setCountdown("Event Started");
        return;
      }

      const days = Math.floor(
        diff / (1000 * 60 * 60 * 24)
      );

      const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
      );

      const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
      );

      const seconds = Math.floor(
        (diff / 1000) % 60
      );

      setCountdown(
        `${days}d ${hours}h ${minutes}m ${seconds}s`
      );
    }, 1000);

    return () =>
      clearInterval(interval);
  }, [date, time]);

  return <p>{countdown}</p>;
};

export default CountdownTimer;