
import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { ru } from "date-fns/locale";
import { useNavigate, Navigate } from "react-router-dom";

import "react-datepicker/dist/react-datepicker.css";
import styles from "./CalendarDate.module.css";

export default function CalendarDate({ dateIdea }) {
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState("");
  const [comment, setComment] = useState("");
  const [isSent, setIsSent] = useState(false);

  const navigate = useNavigate();

  if (!dateIdea) {
    return <Navigate to="/dates" />;
  }

 const handleTimeChange = (e) => {
  const digits = e.target.value.replace(/\D/g, "").slice(0, 4);

  if (digits.length < 3) {
    setTime(digits);
    return;
  }

  let hours = digits.slice(0, 2);
  let minutes = digits.slice(2, 4);

  if (Number(hours) > 23) {
    hours = "23";
  }

  if (minutes.length === 2 && Number(minutes) > 59) {
    minutes = "59";
  }

  setTime(`${hours}:${minutes}`);
};

  const handleSend = () => {
    if (!date) {
      alert("Выбери дату!");
      return;
    }

    if (time.length !== 5) {
      alert("Введи время в формате ЧЧ:ММ!");
      return;
    }

    const [hours, minutes] = time.split(":").map(Number);

    if (hours > 23 || minutes > 59) {
      alert("Введи корректное время!");
      return;
    }

    const formattedDate = date.toLocaleDateString("ru-RU");

    let message = `${dateIdea}. Дата встречи ${formattedDate} в ${time}.`;

    if (comment.trim()) {
      message += `\n\nДополнения: ${comment}`;
    }

    setIsSent(true);

    setTimeout(() => {
      window.location.href = `https://t.me/IpanterB?text=${encodeURIComponent(message)}`;
    }, 2000);
  };

  if (isSent) {
    return (
      <div className={styles.container}>
        <div className={styles.successCard}>
          <h2>🎉🎉🎉</h2>
          <p>Супер! Сейчас перенесет в наш чат:)</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <div className={styles.card}>
        <h2>Отличный выбор!</h2>

        <p>
          Твой выбор: <b>{dateIdea}</b>
        </p>

        <p>Выбери удобный для тебя день и время:</p>

        <div className={styles.calendarWrapper}>
          <DatePicker
            selected={date}
            onChange={(newDate) => setDate(newDate)}
            locale={ru}
            inline
            minDate={new Date()}
            excludeDates={[new Date(2026, 7, 21)]}
          />
        </div>

        <div
          style={{
            width: "100%",
            maxWidth: "280px",
            margin: "15px auto 20px",
          }}
        >
          <input
            type="text"
            inputMode="numeric"
            placeholder="__:__"
            value={time}
            onChange={handleTimeChange}
            maxLength={5}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "12px 14px",
              border: "1px solid #d7ccc8",
              borderRadius: "10px",
              backgroundColor: "#fff",
              color: "#795548",
              fontSize: "16px",
              fontFamily: "inherit",
              outlineColor: "#a1887f",
            }}
          />
        </div>

        <textarea
          className={styles.commentInput}
          placeholder="Напиши, чего бы тебе хотелось дополнительно"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows="3"
        />

        <button className={styles.submitBtn} onClick={handleSend}>
          Подтвердить дату!
        </button>
      </div>
    </div>
  );
}
