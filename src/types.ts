export type CategoryType =
  | 'ALL'
  | 'E-Commerce'
  | 'Finance & Margins'
  | 'Marketing & Ads'
  | 'Freelance'
  | 'Commercial Credit'
  | 'Investing'
  | 'Loans & Debt'
  | 'Payroll';

export type CurrencySymbol = '$' | '€' | '£' | 'C$' | 'A$' | '¥' | '₹';

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolGuide {
  whatIsIt: string;
  howItWorks?: string;
  inputExplanations?: { label: string; description: string }[];
  outputExplanations?: { label: string; description: string }[];
  formulaExplanation: string;
  formulaMath: string;
  stepByStepExample: string;
  howToInterpret?: string;
  whenToUse?: string[];
  commonMistakes?: string[];
  limitationsAndAssumptions?: string[];
  practicalTips: string[];
  faqs: ToolFaq[];
  relatedArticleSlugs?: string[];
}

export interface ToolItem {
  id: string;
  slug: string;
  name: string;
  fullTitle: string;
  category: CategoryType;
  guideArticleSlug?: string;
  description: string;
  metaDescription: string;
  keywords: string[];
  tags: string[];
  iconName: string;
  iconBgColor: string;
  iconColor: string;
  tagColor: string;
  featured?: boolean;
  detailedGuide: ToolGuide;
  relatedToolIds: string[];
  personaImageUrl?: string;
  personaImageFallbackUrl?: string;
  personaImageAlt?: string;
  personaRole?: string;
}

export interface ArticleTable {
  headers: string[];
  rows: (string | number)[][];
}

export interface ArticleSection {
  heading?: string;
  content: string;
  formula?: string;
  bulletPoints?: string[];
  table?: ArticleTable;
}

export interface ArticleItem {
  id: string;
  slug?: string;
  title: string;
  category: string;
  readTime: string;
  snippet: string;
  tagColorClass: string;
  heroImageUrl?: string;
  heroImageAlt?: string;
  disclaimer?: string;
  sections: ArticleSection[];
  relatedToolIds?: string[];
  relatedArticleSlugs?: string[];
  faqs?: ToolFaq[];
  publishedDate?: string;
  lastReviewedDate?: string;
  sources?: { label: string; url: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}
