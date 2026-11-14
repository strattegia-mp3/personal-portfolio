export interface SearchEntry {
  slug: string;
  metadata: {
    title: string;
    title_pt?: string;
    title_en?: string;
    summary: string;
    summary_pt?: string;
    summary_en?: string;
    tag?: string;
    tag_pt?: string;
    tag_en?: string;
    draft?: boolean;
  };
}
