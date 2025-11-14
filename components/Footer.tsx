import { FaGithub, FaTwitter } from 'react-icons/fa6';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-primary-800/40">
      <div className="container-safe py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-200/80">
        <p>
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Fəlsəfə Məqalələri. Bütün hüquqlar qorunur.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary-200 transition-colors"
            aria-label="Twitter"
          >
            <FaTwitter size={18} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-primary-200 transition-colors"
            aria-label="GitHub"
          >
            <FaGithub size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
