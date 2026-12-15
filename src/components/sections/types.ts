/** Props every section component accepts, so pages can reorder sections freely. */
export type SectionTone = "default" | "surface";

export type SectionBaseProps = {
  /** Background tone. SectionList alternates default/surface automatically. */
  tone?: SectionTone;
  /** id of the section heading (for aria-labelledby). Unique per page. */
  id: string;
};

export type ViewAllLink = { label: string; href: string };
