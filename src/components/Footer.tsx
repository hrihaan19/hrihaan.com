export default function Footer({ indented }: { indented?: boolean }) {
  return (
    <footer className={indented ? "site-footer site-footer-indented" : "site-footer"}>
      <span>© {new Date().getFullYear()} hrihaan bhutani</span>
      <a href="#top">back to top</a>
    </footer>
  );
}
