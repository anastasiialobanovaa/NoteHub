// components/Loader/Loader.tsx
import css from "./Loader.module.css";

export default function Loader() {
  return (
    <div className={css.wrapper}>
      <p className={css.text}>Loading notes...</p>
    </div>
  );
}
