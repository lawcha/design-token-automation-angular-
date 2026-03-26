export type ArticleSeller = {
  name: string;
  reviewText: string;
  contactLabel: string;
};

export type Article = {
  id: string;
  title: string;
  updatedLabel: string;
  timestampLabel: string;
  purchaseDateLabel: string;
  description: string;
  ctaLabel: string;
  badgeLabel?: string;
  imageBg: string;
  seller: ArticleSeller;
};

