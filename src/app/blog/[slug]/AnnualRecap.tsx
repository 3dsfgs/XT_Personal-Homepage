"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import "./annual-recap.css";
import "./recap-illustrations.css";
import "./recap-april.css";
import "./recap-followup.css";

type Chapter = {
  id: string;
  title: string;
};

type Moment = {
  month: number;
  id: string;
};

const monthTargets = [
  { month: 1, heading: "年会" },
  { month: 4, heading: "深夜偷溜" },
  { month: 5, heading: "广东之行" },
  { month: 6, heading: "北海公园的船" },
  { month: 7, heading: "独立游戏" },
  { month: 8, heading: "独立游戏" },
  { month: 9, heading: "独立游戏" },
  { month: 10, heading: "朋友来北京" },
  { month: 12, heading: "其他一些事" },
];

const months = Array.from({ length: 12 }, (_, index) => index + 1);

function headingMatches(heading: HTMLHeadingElement, target: string) {
  const text = heading.textContent?.trim() || "";
  return text === target || text.endsWith(target) || text.includes(target);
}

export function AnnualRecap({ html }: { html: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const articleMarkup = useMemo(() => ({ __html: html }), [html]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const illustrations = content.querySelectorAll(".recap-illustration");
    const illustrationObserver = typeof IntersectionObserver === "undefined"
      ? undefined
      : new IntersectionObserver((entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            target.classList.toggle("recap-paint-playing", isIntersecting);
          });
        }, { rootMargin: "0px 0px 5% 0px", threshold: 0 });
    illustrations.forEach((illustration) => {
      // With no observer, the unanimated SVG is already complete.
      illustrationObserver?.observe(illustration);
    });

    const sectionHeadings = Array.from(
      content.querySelectorAll<HTMLHeadingElement>("h2")
    );
    const storyHeadings = Array.from(
      content.querySelectorAll<HTMLHeadingElement>("h3")
    );

    const nextChapters = sectionHeadings.map((heading, index) => {
      const id = `recap-chapter-${index + 1}`;
      heading.id = id;
      return { id, title: heading.textContent?.trim() || "" };
    });

    const nextMoments = monthTargets.flatMap(({ month, heading }) => {
      const matchingHeading = storyHeadings.find(
        (item) => headingMatches(item, heading)
      );
      if (!matchingHeading) return [];

      const index = storyHeadings.indexOf(matchingHeading);
      const id = `recap-moment-${index + 1}`;
      matchingHeading.id = id;
      return [{ month, id }];
    });

    const insertedScenes: HTMLElement[] = [];
    const animatedTargets: HTMLElement[] = [];

    const archiveParagraph = Array.from(
      content.querySelectorAll<HTMLParagraphElement>("p")
    ).find((paragraph) =>
      paragraph.textContent?.includes("我给游戏里的人物设计了一套年度回忆系统")
    );
    if (archiveParagraph) {
      const transition = document.createElement("div");
      transition.className = "recap-save-transition";
      transition.setAttribute("aria-hidden", "true");

      const characterSave = document.createElement("div");
      characterSave.className = "recap-save-card recap-save-character";
      const characterLabel = document.createElement("span");
      const characterTitle = document.createElement("strong");
      characterLabel.textContent = "游戏里的人物";
      characterTitle.textContent = "年度回忆系统";
      characterSave.append(characterLabel, characterTitle);

      const handoff = document.createElement("span");
      handoff.className = "recap-save-handoff";
      handoff.textContent = "→";

      const personalSave = document.createElement("div");
      personalSave.className = "recap-save-card recap-save-personal";
      const personalLabel = document.createElement("span");
      const personalTitle = document.createElement("strong");
      personalLabel.textContent = "现实中的自己";
      personalTitle.textContent = "正在写年度总结";
      personalSave.append(personalLabel, personalTitle);

      transition.append(characterSave, handoff, personalSave);
      archiveParagraph.insertAdjacentElement("beforebegin", transition);
      archiveParagraph.classList.add("recap-save-prose");
      insertedScenes.push(transition);
      animatedTargets.push(transition);
    }

    const friendHeading = storyHeadings.find(
      (heading) => headingMatches(heading, "朋友来北京")
    );
    if (friendHeading) {
      const contactSheet = document.createElement("div");
      contactSheet.className = "recap-contact-sheet";
      contactSheet.setAttribute("aria-hidden", "true");

      const frames = [
        { label: "第一次见面", detail: "北京烤鸭" },
        { label: "第二天", detail: "潘家园 · 清真火锅" },
        { label: "第三天晚上", detail: "粤式茶点 · 蟹黄小笼包" },
        { label: "第四次见面", detail: "八达岭长城 · 南锣鼓巷" },
      ];

      frames.forEach((memory, index) => {
        const frame = document.createElement("div");
        frame.className = `recap-memory-frame recap-memory-frame-${index + 1}`;
        const label = document.createElement("span");
        const detail = document.createElement("strong");
        label.textContent = memory.label;
        detail.textContent = memory.detail;
        frame.append(label, detail);
        contactSheet.append(frame);
      });

      friendHeading.insertAdjacentElement("afterend", contactSheet);
      insertedScenes.push(contactSheet);
      animatedTargets.push(contactSheet);
    }

    const paragraphs = Array.from(
      content.querySelectorAll<HTMLParagraphElement>("p")
    );
    const redHairMemory = paragraphs.find((paragraph) =>
      paragraph.textContent?.includes("染了红色的头发")
    );
    redHairMemory?.classList.add("recap-red-hair-memory");

    const gardenMemory = paragraphs.find((paragraph) =>
      paragraph.textContent?.includes("在院子里喝茶、晒太阳、种花、见朋友、听歌")
    );
    if (gardenMemory) {
      gardenMemory.classList.add("recap-garden-memory");
      animatedTargets.push(gardenMemory);
    }

    const finalWish = paragraphs.find((paragraph) =>
      paragraph.textContent?.includes("希望明年，这样的日子能多一些")
    );
    if (finalWish) {
      finalWish.classList.add("recap-final-wish");
      animatedTargets.push(finalWish);
    }

    let sceneObserver: IntersectionObserver | undefined;
    animatedTargets.forEach((target) => target.classList.add("recap-scene-enter"));
    if ("IntersectionObserver" in window) {
      sceneObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in-view");
            sceneObserver?.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );
      animatedTargets.forEach((target) => sceneObserver?.observe(target));
    } else {
      animatedTargets.forEach((target) => target.classList.add("is-in-view"));
    }

    setChapters(nextChapters);
    setMoments(nextMoments);

    let frame = 0;
    const updatePosition = () => {
      frame = 0;
      const articleTop = content.getBoundingClientRect().top + window.scrollY;
      const articleHeight = content.offsetHeight;
      const scrollableHeight = Math.max(articleHeight - window.innerHeight * 0.55, 1);
      setProgress(
        Math.max(
          0,
          Math.min(100, ((window.scrollY - articleTop) / scrollableHeight) * 100)
        )
      );

      const activeIndex = sectionHeadings.reduce(
        (result, heading, index) =>
          heading.getBoundingClientRect().top <= window.innerHeight * 0.38
            ? index
            : result,
        0
      );
      setActiveChapter(activeIndex);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updatePosition);
    };

    updatePosition();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      sceneObserver?.disconnect();
      illustrationObserver?.disconnect();
      illustrations.forEach((illustration) => illustration.classList.remove("recap-paint-playing"));
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      insertedScenes.forEach((scene) => scene.remove());
      animatedTargets.forEach((target) =>
        target.classList.remove("recap-scene-enter", "is-in-view")
      );
      redHairMemory?.classList.remove("recap-red-hair-memory");
      archiveParagraph?.classList.remove("recap-save-prose");
      gardenMemory?.classList.remove("recap-garden-memory");
      finalWish?.classList.remove("recap-final-wish");
    };
  }, [html]);

  return (
    <main className="annual-recap">
      <div className="recap-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <header className="recap-cover">
        <div className="recap-cover-top">
          <Link href="/blog" className="recap-back-link">
            <span aria-hidden="true">←</span> 返回博客
          </Link>
          <p>写于 2026 年 12 月</p>
        </div>

        <span className="recap-year-mark" aria-hidden="true">
          2026
        </span>

        <div className="recap-cover-copy">
          <p className="recap-kicker">一份私人存档</p>
          <h1>
            2026：那些
            <br />
            值得记住的日子
          </h1>
          <p className="recap-cover-line">
            今年真正让我觉得快乐的日子，<em>不到十天。</em>
          </p>
        </div>

        <a className="recap-scroll-cue" href="#recap-reading">
          <span>从这里往下</span>
          <span className="recap-scroll-line" aria-hidden="true" />
        </a>
        <div className="recap-cover-water" aria-hidden="true" />
      </header>

      <section className="recap-calendar" aria-label="这一年的记忆坐标">
        <div className="recap-calendar-heading">
          <span>2026</span>
          <p>这一年的几个坐标</p>
        </div>
        <ol className="recap-months">
          {months.map((month) => {
            const moment = moments.find((item) => item.month === month);
            return (
              <li key={month} className={moment ? "has-memory" : ""}>
                {moment ? (
                  <a href={`#${moment.id}`} aria-label={`跳到 ${month} 月的回忆`}>
                    <span className="recap-month-dot" aria-hidden="true" />
                    <span>{String(month).padStart(2, "0")}</span>
                  </a>
                ) : (
                  <span className="recap-month-empty" aria-label={`${month} 月`}>
                    <span className="recap-month-dot" aria-hidden="true" />
                    <span>{String(month).padStart(2, "0")}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <div className="recap-reading" id="recap-reading">
        <nav className="recap-chapter-nav" aria-label="回忆目录">
          <p className="recap-nav-label">回忆目录</p>
          {chapters.map((chapter, index) => (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              aria-current={activeChapter === index ? "location" : undefined}
              className={activeChapter === index ? "is-active" : ""}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {chapter.title}
            </a>
          ))}
          <div className="recap-nav-progress" aria-hidden="true">
            <span style={{ height: `${progress}%` }} />
          </div>
        </nav>

        <article
          ref={contentRef}
          className="recap-prose"
          dangerouslySetInnerHTML={articleMarkup}
        />
      </div>

      <footer className="recap-endnote">
        <p>这一年的存档，到这里。</p>
        <Link href="/blog">再去看看别的文章 <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
