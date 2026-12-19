// app/page.tsx
import Link from "next/link";
import css from "./Home.module.css";

const features = [
  {
    title: "Capture in seconds",
    text: "Write a thought, task or reminder and get back to your day.",
  },
  {
    title: "Organize with tags",
    text: "Todo, Work, Personal, Meeting, Shopping: find anything in one click.",
  },
  {
    title: "Search everything",
    text: "Instant keyword search across all of your notes.",
  },
];

export default function Home() {
  return (
    <div className={css.main}>
      <section className={css.hero}>
        <span className={css.badge}>Simple notes &amp; planning</span>
        <h1 className={css.title}>
          Your thoughts,
          <br />
          <span className={css.accent}>beautifully organized</span>
        </h1>
        <p className={css.description}>
          NoteHub is a calm, focused place for your notes. Write things down,
          tag them, and find them again whenever you need them, at home or on
          the go.
        </p>
        <div className={css.actions}>
          <Link href="/sign-up" className={css.primaryButton} prefetch={false}>
            Get started
          </Link>
          <Link href="/notes/filter/all" className={css.secondaryButton}>
            Open my notes
          </Link>
        </div>
      </section>

      <ul className={css.features}>
        {features.map((f) => (
          <li key={f.title} className={css.feature}>
            <h2 className={css.featureTitle}>{f.title}</h2>
            <p className={css.featureText}>{f.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
