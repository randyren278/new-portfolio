// Shape of the content the pages load and pass to the bento.

export type MediumEntry = {
  title: string;
  year: number;
  medium: string;
};

export type PlateMetaCell = { lab: string; val: string };

export type PlateLink = { lab: string; href: string };

export type ContactRow = { lab: string; val: string; href?: string };

export type ResumeContent = {
  name: string;
  summary: string;
  pdfHref: string;
  previewSrc: string;
  downloadHref: string;
  downloadName: string;
};

export type PlateEntry = {
  title: string;
  meta: PlateMetaCell[];
  // Optional external links (LIVE / CODE / …) shown as a button row in the
  // plate rail. Omitted plates render no links row.
  links?: PlateLink[];
  essay: string[];
};

export type ShellContent = {
  MEDIUMS: Record<string, MediumEntry>;
  ORDER: string[];
  ABOUT_TEXT: string;
  CONTACT: ContactRow[];
  RESUME: ResumeContent;
  PLATE_DATA: Record<string, PlateEntry>;
  // Optional photo captions keyed by filename; missing keys are normal.
  PHOTO_CAPTIONS: Record<string, string>;
};
