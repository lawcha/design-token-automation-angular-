import type { Article } from '../models/article.model';

const articles: Article[] = [
  {
    id: 'husqvarna-415x',
    title: 'Husqvarna 415X - Top Zustand, Service 12/2025',
    updatedLabel: 'Updated today',
    timestampLabel: '28 mars 2026 à 21:33',
    purchaseDateLabel: 'Kaufdatum: 25.06.2021',
    description: 'Der Mähroboter wurde regelmässig gewartet',
    ctaLabel: 'BET',
    badgeLabel: undefined,
    imageBg: 'linear-gradient(135deg, #C9DFF7 0%, #EEF6FF 60%, #F8FAFC 100%)',
    seller: {
      name: 'john_doe76',
      reviewText: '100% positive reviews',
      contactLabel: 'CONTACT',
    },
  },
  {
    id: 't-salon-robot',
    title: 'Tondeuse à gazon',
    updatedLabel: 'Updated yesterday',
    timestampLabel: '27 mars 2026 à 09:14',
    purchaseDateLabel: 'Kaufdatum: 12.08.2022',
    description: 'Vollständig getestet und einsatzbereit',
    ctaLabel: 'BET',
    badgeLabel: 'New',
    imageBg: 'linear-gradient(135deg, #C6F6D5 0%, #DFFBF0 60%, #F8FFFA 100%)',
    seller: {
      name: 'garden_hero',
      reviewText: '98% positive reviews',
      contactLabel: 'CONTACT',
    },
  },
  {
    id: 'wolf-garten-elektro',
    title: 'Wolf Garten Elektro…',
    updatedLabel: 'Updated 2 days ago',
    timestampLabel: '25 mars 2026 à 18:02',
    purchaseDateLabel: 'Kaufdatum: 01.11.2021',
    description: 'Leicht, leise und gepflegt.',
    ctaLabel: 'BET',
    badgeLabel: 'Beliebt',
    imageBg: 'linear-gradient(135deg, #FFD3A8 0%, #FFE9D3 55%, #FFF7ED 100%)',
    seller: {
      name: 'eco_woods',
      reviewText: '101 positive reviews',
      contactLabel: 'CONTACT',
    },
  },
  {
    id: 'honda-rasenmaeher',
    title: 'Honda Rasenmäher…',
    updatedLabel: 'Updated yesterday',
    timestampLabel: '26 mars 2026 à 13:27',
    purchaseDateLabel: 'Kaufdatum: 07.03.2020',
    description: 'Nur wenige Betriebsstunden, keine Mängel.',
    ctaLabel: 'BET',
    badgeLabel: undefined,
    imageBg: 'linear-gradient(135deg, #BBD2FF 0%, #E7ECFF 50%, #F6F8FF 100%)',
    seller: {
      name: 'honda_fan',
      reviewText: '95% positive reviews',
      contactLabel: 'CONTACT',
    },
  },
  {
    id: 'husqvarna-automower',
    title: 'Husqvarna Automower…',
    updatedLabel: 'Updated 2 days ago',
    timestampLabel: '24 mars 2026 à 06:53',
    purchaseDateLabel: 'Kaufdatum: 14.01.2022',
    description: 'Mit regelmässiger Wartung und original Papieren.',
    ctaLabel: 'BET',
    badgeLabel: undefined,
    imageBg: 'linear-gradient(135deg, #F7C0CF 0%, #FFE2EA 50%, #FFF7FA 100%)',
    seller: {
      name: 'mobility_mate',
      reviewText: '99% positive reviews',
      contactLabel: 'CONTACT',
    },
  },
  {
    id: 'robot-mower-compact',
    title: 'Tondeuse robot',
    updatedLabel: 'Updated 3 days ago',
    timestampLabel: '23 mars 2026 à 20:41',
    purchaseDateLabel: 'Kaufdatum: 02.04.2021',
    description: 'Sehr gute Akkuleistung, schnell einsatzbereit.',
    ctaLabel: 'BET',
    badgeLabel: undefined,
    imageBg: 'linear-gradient(135deg, #B9F1FF 0%, #E0FAFF 55%, #F7FDFF 100%)',
    seller: {
      name: 'quick_sell',
      reviewText: '97% positive reviews',
      contactLabel: 'CONTACT',
    },
  },
];

export function getArticles(): Article[] {
  return articles;
}

export function getArticleById(id: string): Article | undefined {
  return articles.find((a) => a.id === id);
}

