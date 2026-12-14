
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

import dinner from "../../photos/dinner.png";
import ice from "../../photos/ice.png";
import kino from "../../photos/kino.png";
import prince from "../../photos/prince.png";
import padal from "../../photos/padal.png";
import pirates from "../../audio/pirates.mp3";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import styles from "./DatesCarousel.module.css";

const TELEGRAM_URL = "https://t.me/IpanterB";

const DATES_MOCK = [
  {
    id: 1,
    title: "Покатаемся на коньках",
    desc: "Продолжим зимний сезон приятным катанием",
    image: ice,
  },
  {
    id: 2,
    title: "Сходим в театр на «Маленького принца»",
    desc: "Красивый вечер и история, которую хочется разделить вдвоём. ЦСД, 20.14 в 19:00",
    image: prince,
  },
  {
    id: 3,
    title: "Уютно посидим и посмотрим фильм",
    desc: "Отдых, еда и большой телевизор. (И почему бы не сделать те самые руки)",
    image: kino,
  },
  {
    id: 4,
    title: "Поиграем в падел-теннис",
    desc: "Максимальный спорт, соревнование двух титанов",
    image: padal,
  },
  {
    id: 5,
    title: "Приготовим блюдо",
    desc: "Выберем рецепт и устроим какой-нибудь кулинарный эксперимент",
    image: dinner,
  },
];

export default function DatesCarousel({ onChoose }) {
  const navigate = useNavigate();
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const bgMusic = new Audio(pirates);

    bgMusic.loop = true;
    bgMusic.volume = 0.1;

    bgMusic.play().catch((err) => {
      console.log("Автовоспроизведение заблокировано браузером:", err);
    });

    return () => {
      bgMusic.pause();
      bgMusic.currentTime = 0;
    };
  }, []);

  // Переход в Telegram только после отображения экрана успеха
  useEffect(() => {
    if (!isSending) return;

    const message = "Хочу сходить с тобой в театр на «Маленького принца»!";

    const timer = setTimeout(() => {
      window.location.href = `${TELEGRAM_URL}?text=${encodeURIComponent(message)}`;
    }, 2000);

    return () => clearTimeout(timer);
  }, [isSending]);

  const handleChoose = (title) => {
    if (title.includes("Маленького принца")) {
      setIsSending(true);
      return;
    }

    if (onChoose) {
      onChoose(title);
    }

    navigate("/calendar");
  };

  if (isSending) {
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

      <h2 className={styles.header}>
        Выбери, как мы проведем время:
      </h2>

      <div className={styles.carouselWrapper}>
        <Swiper
          modules={[EffectCoverflow, Pagination, Navigation]}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView="auto"
          initialSlide={0}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: false,
          }}
          pagination={{ clickable: true }}
          navigation={true}
          className={styles.swiperContainer}
        >
          {DATES_MOCK.map((item) => (
            <SwiperSlide key={item.id} className={styles.swiperSlide}>
              <div className={styles.card}>
                <img
                  src={item.image}
                  alt={item.title}
                  className={styles.image}
                />

                <h3>{item.title}</h3>

                <p>{item.desc}</p>

                <button
                  className={styles.chooseBtn}
                  onClick={() => handleChoose(item.title)}
                >
                  Выбрать!
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
