
import _C from '@/content/projects.json';
import { hydrate, img } from '@/lib/content';
const C: any = _C;
const T: Record<string, string> = C.text;
const ICONS: Record<string, any> = {  };

/* ============================================================
   projects.ts — the one list of projects.
   Used by /projects (full why / what / how write-ups) and by the
   project cards on /media. Edit here and both pages update.
   ============================================================ */

export type Status = "Live" | "Nearly complete" | "In development" | "Completed" | "Ongoing";

export type Project = {
  id: string;
  title: string;
  /** One line under the title. */
  tagline?: string;
  status: Status;
  /** Monty's role, e.g. "Founder", "Co-host", "Lead developer". */
  role?: string;
  year?: string;
  collaborators?: string;
  why?: string;
  what?: string;
  how?: string;
  links?: { label: string; href: string }[];
  /** YouTube embed URL or a /public path to an .mp4/.webm. */
  video?: string;
  /** Caption shown under the video. */
  videoCaption?: string;
  /** One or two sentences for the project card on /media. */
  summary?: string;
};

// Ko-fi tip jar. Used by the tip button on /media and by project links below.
export const TIP_URL = hydrate(C.data.TIP_URL, ICONS);

export const LAST_UPDATED = hydrate(C.data.LAST_UPDATED, ICONS);

/* ------------------------------------------------------------
   PROJECT DATA — fill in why / what / how
   ------------------------------------------------------------ */

export const PROJECTS: Project[] = hydrate(C.data.PROJECTS, ICONS);
