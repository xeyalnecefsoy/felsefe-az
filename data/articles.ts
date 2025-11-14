export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string; // ISO
  tags: string[];
  thumbnail: string;
};

export const articles: Article[] = [
  {
    slug: 'the-examined-life',
    title: 'Yoxlanılmış Həyat',
    excerpt: 'Diqqət, təfəkkür və fikrini dəyişmək cəsarəti haqqında.',
    content:
      `Həyatını yoxlamaq — bilərək yaşamaqdır.\n\nTəfəkkür həyatdan qaçış deyil; onu daha dolğun yaşamağın yoludur.\n\nBiz daim nəyi diqqətdə saxlayırıqsa, ona çevrilirik. Diqqəti bir sənət kimi yetişdir.`,
    date: '2024-10-01',
    tags: ['etika', 'praktika'],
    thumbnail: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800&auto=format&fit=crop',
  },
  {
    slug: 'time-and-meaning',
    title: 'Zaman və Məna',
    excerpt: 'Zamanın toxuması mənalı həyatı necə formalaşdırır.',
    content:
      `Məna günlərin üzərində yaranan naxışlardan doğur.\n\nHəyat kəşf edilmir, qurulur; quruluş isə zaman tələb edir: ritm, fasilə, təkrar.`,
    date: '2024-11-20',
    tags: ['məna', 'zaman'],
    thumbnail: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=800&auto=format&fit=crop',
  },
  {
    slug: 'freedom-and-form',
    title: 'Azadlıq və Forma',
    excerpt: 'Nizam-intizam azadlığın düşməni yox, alətidir.',
    content:
      `Forma olmadan azadlıq səpələnir; azadlıq olmadan forma bərkiyir.\n\nMəşq bu ikisi arasında aparılan danışıqlardır.`,
    date: '2025-01-05',
    tags: ['azadlıq', 'estetika'],
    thumbnail: 'https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=800&auto=format&fit=crop',
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
