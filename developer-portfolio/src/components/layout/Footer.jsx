import SocialLinks from "@/components/ui/SocialLinks";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <a className="brand" href="#home">
            Shibam<span>.</span>
          </a>
          <p>Designed & developed with curiosity and care.</p>
        </div>
        <SocialLinks />
        <small>© {new Date().getFullYear()} Shibam Samanta</small>
      </div>
    </footer>
  );
}
