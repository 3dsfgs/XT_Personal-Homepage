import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import styles from "./annual-card.module.css";

export function AnnualCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className={`${styles.card} shadow-mio-link`}>
      <div className={styles.heading}>
        <h2>{post.title}</h2>
        <time dateTime={post.date}>{post.date}</time>
      </div>
      <p>{post.summary}</p>
      <div className={styles.bottom}>
        <div className={styles.tags}>
          {post.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <svg viewBox="0 0 180 82" aria-hidden="true" fill="none" stroke="#637f73" strokeWidth="1.15" strokeLinejoin="round" strokeLinecap="round">
         <g strokeWidth="1.45">
         <path d="M9 65C50 60 77 47 93 43S138 50 177 63" strokeWidth=".85" opacity=".68"/>
         <path d="M33 65q27-11 46-12c15-8 21-8 36-5 25 5 26 10 54 16" stroke="none" fill="#92aca0" opacity=".19"/>
         <path d="M84 52l1-5 3-2q-7-10 3-19l2-7h7l1 6q11 12 3 20l3 2v6" fill="#fcf7e9"/>
         <path d="M90 19h13l-3-3-2-8h-3l-2 8Zm.5-12.5q5-1 6-5 1 4 6 5Q97 8 90.5 6.5m-6 41 21 .6m-18-3h16m-9-2v-5q1-3 3 0v5"/>
         <path d="M48 60q5-6 13-5 7-7 14-3 8-6 15-2l5 3q7-3 14 0c14-3 21 6 30 6M22 65q53 1 117 .2m6-.8h19"/>
         <path d="M30 31q5-1 9 3 3-6 11-6m-2-7q5 0 6 2 3-4 7-5" stroke="#a16853"/>
         </g>
         <path className={styles.ripple} d="M17 71q43 1 91 0m10 0 25-.5m-93 6 37-.5" stroke="#6a9084" strokeWidth="1.12"/>
         <path className={styles.light} d="M104 75h9m-54-7h10m-43 9h12m60-8h36" stroke="#ae8357"/>
        </svg>
      </div>
    </Link>
  );
}
