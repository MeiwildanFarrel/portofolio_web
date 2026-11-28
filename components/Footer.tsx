import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { Mail } from "lucide-react";
import ReplayIntro from "@/components/ReplayIntro";
import { GITHUB_URL, LINKEDIN_URL, EMAIL, PROFILE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <span className="text-line">·</span>
          <ReplayIntro />
        </div>
        <div className="flex items-center gap-2">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-bone"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-bone"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Email"
            className="flex h-11 w-11 items-center justify-center text-ash transition-colors hover:text-bone"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
