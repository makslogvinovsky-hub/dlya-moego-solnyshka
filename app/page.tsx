"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const qualities = [
  "Самая лучшая",
  "Самая красивая",
  "Самая умная",
  "Самая милая",
  "Самая заботливая",
  "Самая чуткая",
  "Самая смелая",
  "Самая-самая",
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedQuality, setSelectedQuality] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <div
        className={`loading-screen ${isLoading ? "" : "loading-screen--hidden"}`}
        aria-hidden={!isLoading}
      >
        <div className="loader-illustration">
          <Image
            src="/cats/dancing.webp"
            alt=""
            width={300}
            height={450}
            priority
            unoptimized
          />
        </div>
        <div className="loader-row">
          <span className="spinner" aria-hidden="true" />
          <p>Загружаю милых котиков…</p>
        </div>
      </div>

      <main className={isLoading ? "page page--loading" : "page"}>
        <div className="floating-decor decor-one" aria-hidden="true">
          ♡
        </div>
        <div className="floating-decor decor-two" aria-hidden="true">
          ✿
        </div>
        <div className="floating-decor decor-three" aria-hidden="true">
          ♡
        </div>

        <section className="hero section-shell" aria-labelledby="main-title">
          <h1 id="main-title">
            Привет солнышко,
            <span>
              если тебе стало вдруг грустно, то я хочу что бы ты заходила на
              этот сайт, и смотрела на милых котиков :3
            </span>
          </h1>
        </section>

        <section
          className="qualities-section section-shell"
          aria-labelledby="qualities-title"
        >
          <div className="qualities-card">
            <h2 id="qualities-title">Моя девочка:</h2>
            <p className="fact-hint">тыкай на каждый пункт :3</p>
            <ol>
              {qualities.map((quality, index) => (
                <li
                  className={
                    selectedQuality === index ? "quality--selected" : ""
                  }
                  key={quality}
                >
                  <button
                    type="button"
                    aria-pressed={selectedQuality === index}
                    onClick={() => setSelectedQuality(index)}
                  >
                    <span className="fact-performance" aria-hidden="true">
                      {selectedQuality === index && (
                        <>
                          <span className="fact-cat-window">
                            <Image
                              src="/cats/dancing.webp"
                              alt=""
                              width={300}
                              height={450}
                              unoptimized
                            />
                          </span>
                          <span className="pointing-finger">👉</span>
                        </>
                      )}
                    </span>
                    <span className="quality-number">{index + 1}</span>
                    <span className="quality-text">{quality}</span>
                    <span className="quality-heart" aria-hidden="true">
                      ♥
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="sad-section section-shell"
          aria-labelledby="sad-title"
        >
          <div className="sad-copy">
            <h2 id="sad-title">
              Это я когда ты называешь себя бестолочью, и когда ты грустишь
            </h2>
          </div>
          <div className="banana-wrap">
            <span className="tear tear-one" aria-hidden="true" />
            <Image
              src="/cats/banana.webp"
              alt="Плачущий котик в костюме банана"
              width={380}
              height={380}
              unoptimized
            />
            <span className="tear tear-two" aria-hidden="true" />
          </div>
        </section>

        <section
          className="final-section section-shell"
          aria-labelledby="final-title"
        >
          <div className="final-hearts" aria-hidden="true">
            <span>♡</span>
            <span>♥</span>
            <span>♡</span>
          </div>
          <Image
            className="kiss-cat"
            src="/cats/kiss.gif"
            alt="Котик посылает поцелуй через экран"
            width={360}
            height={360}
            unoptimized
          />
          <h2 id="final-title">
            Солнышко в самые плохие дни, даже когда кажется что свет пропал, и
            кругом тьма, я всегда буду рядом
          </h2>
          <p className="signature">
            Твой Котик <span>{"<3"}</span>
          </p>
        </section>
      </main>
    </>
  );
}
