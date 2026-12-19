// components/Footer/Footer.tsx
import css from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Anastasiia Lobanova</p>
          <p>
            Contact us:{" "}
            <a href="mailto:anastasiia.3124004@icloud.com">
              anastasiia.3124004@icloud.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
