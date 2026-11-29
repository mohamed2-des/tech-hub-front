/**
 * SYNTHETIC DEMO CONTENT — not real articles, not real publishers.
 * Used only until GET /api/v1/web/articles exists; then the landing hooks read the API
 * and this file is deleted. Source names are fictional placeholders on purpose.
 */
import { ArticleSource, LangValue } from '@/types/enums'
import type { ArticleCategory, ArticleDetails } from '@/types/models'
import type { Locale } from '@/lib/locale'

/** True while the front page shows this synthetic content; flips off once the API is wired. */
export const USING_DEMO_CONTENT = true

const manual = { id: ArticleSource.MANUAL, name: 'manual' }
const rss = { id: ArticleSource.RSS, name: 'rss' }

type Localized = Record<Locale, string>

const categories: Record<'tutorials' | 'news' | 'reviews', { id: number; slug: string; name: Localized }> = {
  tutorials: { id: 1, slug: 'tutorials', name: { ar: 'شروحات', en: 'Tutorials' } },
  news: { id: 2, slug: 'news', name: { ar: 'أخبار', en: 'News' } },
  reviews: { id: 3, slug: 'reviews', name: { ar: 'مراجعات', en: 'Reviews' } },
}

interface DemoSeed {
  slug: string
  category: keyof typeof categories
  team: boolean
  title: Localized
  excerpt: Localized
  body?: Localized
  minutes?: number
  featured?: boolean
  sourceName?: string
  publishedAt: string
}

const seeds: DemoSeed[] = [
  {
    slug: 'scalable-laravel-api',
    category: 'tutorials',
    team: true,
    featured: true,
    minutes: 14,
    publishedAt: '2026-11-29T08:00:00Z',
    title: {
      ar: 'كيف تبني API يكبر مع مشروعك: من الـ Controller إلى الـ Repository',
      en: 'Building an API that grows with your project: from controller to repository',
    },
    excerpt: {
      ar: 'دليل عملي لتقسيم مشروع Laravel إلى طبقات واضحة، بحيث يظل الكود مفهومًا حتى بعد مئة endpoint، مع أمثلة من مشروع حقيقي.',
      en: 'A practical guide to splitting a Laravel project into clear layers, so the code stays readable after a hundred endpoints, with examples from a real project.',
    },
    body: {
      ar: 'تبدأ أغلب مشاريع الـ API بسيطة: Controller يتعامل مع قاعدة البيانات مباشرة. وبعد أشهر يصبح الـ Controller نفسه حاملًا لمنطق الأعمال والتحقق والاستعلامات معًا.\n\nفي هذا الشرح نوزّع المسؤوليات على طبقات: Form Request للتحقق، وDTO لنقل البيانات، وService لمنطق الأعمال، وRepository للتعامل مع قاعدة البيانات، وResource لشكل الاستجابة.\n\nوالنتيجة أن لكل ملف وظيفة واحدة، ويصبح الاختبار أسهل، ويستطيع أي مطوّر جديد أن يجد ما يبحث عنه في دقيقة.',
      en: 'Most API projects start simple: a controller talking straight to the database. Months later, that same controller holds business logic, validation and queries all at once.\n\nIn this guide we split responsibilities into layers: a Form Request for validation, a DTO to carry data, a Service for business rules, a Repository for persistence, and a Resource for the response shape.\n\nThe result: every file has one job, testing gets easier, and a new developer can find what they need in a minute.',
    },
  },
  {
    slug: 'react-19-actions',
    category: 'tutorials',
    team: true,
    minutes: 9,
    publishedAt: '2026-11-28T10:00:00Z',
    title: { ar: 'React 19 عمليًا: Actions و useOptimistic بدون تعقيد', en: 'React 19 in practice: Actions and useOptimistic, without the complexity' },
    excerpt: { ar: 'كيف تكتب نموذجًا يحدّث الواجهة فورًا ويتراجع إذا فشل الطلب، في أقل من ثلاثين سطرًا.', en: 'How to write a form that updates the UI instantly and rolls back on failure, in under thirty lines.' },
  },
  {
    slug: 'typescript-7-changes',
    category: 'tutorials',
    team: true,
    minutes: 7,
    publishedAt: '2026-11-27T09:00:00Z',
    title: { ar: 'دليل مختصر إلى TypeScript 7: ما الذي تغيّر فعلًا؟', en: 'A short guide to TypeScript 7: what actually changed' },
    excerpt: { ar: 'المترجم الجديد، وerasableSyntaxOnly، ولماذا لم يعد enum الخيار الافتراضي.', en: 'The new compiler, erasableSyntaxOnly, and why enum is no longer the default choice.' },
  },
  {
    slug: 'docker-dev-env',
    category: 'tutorials',
    team: true,
    minutes: 10,
    publishedAt: '2026-11-26T09:00:00Z',
    title: { ar: 'Docker للمطور: بيئة تطوير كاملة في عشر دقائق', en: 'Docker for developers: a full dev environment in ten minutes' },
    excerpt: { ar: 'ملف compose واحد يشغّل التطبيق وقاعدة البيانات والذاكرة المؤقتة، ويمكنك مشاركته مع فريقك.', en: 'One compose file that runs the app, the database and the cache, ready to share with your team.' },
  },
  {
    slug: 'monitors-for-coding',
    category: 'reviews',
    team: true,
    minutes: 8,
    publishedAt: '2026-11-25T09:00:00Z',
    title: { ar: 'هل تستحق شاشة 4K للبرمجة؟ تجربة شهر كامل', en: 'Is a 4K monitor worth it for coding? A month-long test' },
    excerpt: { ar: 'وضوح الخط، وإرهاق العين، والمساحة الفعلية على الشاشة، مقارنة بشاشة 1440p.', en: 'Text clarity, eye strain and real screen space, compared with a 1440p panel.' },
  },
  {
    slug: 'code-editors-2026',
    category: 'reviews',
    team: true,
    minutes: 11,
    publishedAt: '2026-11-24T09:00:00Z',
    title: { ar: 'مقارنة محررات الأكواد في 2026: السرعة مقابل المميزات', en: 'Code editors in 2026: speed versus features' },
    excerpt: { ar: 'جرّبنا أربعة محررات على المشروع نفسه، وقسنا زمن التشغيل والبحث واستهلاك الذاكرة.', en: 'We ran four editors on the same project and measured startup, search and memory use.' },
  },
  {
    slug: 'low-profile-keyboard',
    category: 'reviews',
    team: true,
    minutes: 6,
    publishedAt: '2026-11-23T09:00:00Z',
    title: { ar: 'أسبوع مع لوحة مفاتيح ميكانيكية منخفضة الارتفاع', en: 'A week with a low-profile mechanical keyboard' },
    excerpt: { ar: 'مريحة لساعات الكتابة الطويلة، لكنها تحمل تنازلات ينبغي معرفتها قبل الشراء.', en: 'Comfortable for long writing sessions, with trade-offs you should know before buying.' },
  },
  // ---- Imported (RSS) items: English, summary only, fictional demo sources ----
  {
    slug: 'demo-wire-lts-release',
    category: 'news',
    team: false,
    sourceName: 'Demo Feed One',
    publishedAt: '2026-11-29T07:40:00Z',
    title: { ar: 'Open-source web framework ships a long-term support release', en: 'Open-source web framework ships a long-term support release' },
    excerpt: { ar: 'Maintainers commit to three years of security fixes for the new major version.', en: 'Maintainers commit to three years of security fixes for the new major version.' },
  },
  {
    slug: 'demo-wire-browser-api',
    category: 'news',
    team: false,
    sourceName: 'Demo Feed Two',
    publishedAt: '2026-11-29T06:15:00Z',
    title: { ar: 'Browsers agree on a new API for view transitions across pages', en: 'Browsers agree on a new API for view transitions across pages' },
    excerpt: { ar: 'The proposal lets multi-page sites animate between documents without a framework.', en: 'The proposal lets multi-page sites animate between documents without a framework.' },
  },
  {
    slug: 'demo-wire-ai-model',
    category: 'news',
    team: false,
    sourceName: 'Demo Feed One',
    publishedAt: '2026-11-28T21:05:00Z',
    title: { ar: 'Smaller language models close the gap on coding benchmarks', en: 'Smaller language models close the gap on coding benchmarks' },
    excerpt: { ar: 'Researchers report compact models running locally on developer laptops.', en: 'Researchers report compact models running locally on developer laptops.' },
  },
  {
    slug: 'demo-wire-db',
    category: 'news',
    team: false,
    sourceName: 'Demo Feed Three',
    publishedAt: '2026-11-28T17:30:00Z',
    title: { ar: 'Popular database adds built-in vector search', en: 'Popular database adds built-in vector search' },
    excerpt: { ar: 'The feature ships behind a flag in the next minor release.', en: 'The feature ships behind a flag in the next minor release.' },
  },
  {
    slug: 'demo-wire-devices',
    category: 'news',
    team: false,
    sourceName: 'Demo Feed Two',
    publishedAt: '2026-11-28T12:00:00Z',
    title: { ar: 'New ARM laptops target developers with longer battery life', en: 'New ARM laptops target developers with longer battery life' },
    excerpt: { ar: 'Early tests show a full workday of compiling on a single charge.', en: 'Early tests show a full workday of compiling on a single charge.' },
  },
]

function toArticle(seed: DemoSeed, index: number, locale: Locale): ArticleDetails {
  const category = categories[seed.category]
  const articleCategory: ArticleCategory = { id: category.id, slug: category.slug, name: category.name[locale] }
  return {
    id: index + 1,
    slug: seed.slug,
    title: seed.title[locale],
    excerpt: seed.excerpt[locale],
    body: seed.body?.[locale] ?? null,
    category: articleCategory,
    source: seed.team ? manual : rss,
    source_name: seed.sourceName ?? null,
    source_url: null,
    cover: null,
    reading_minutes: seed.minutes ?? null,
    is_featured: seed.featured ?? false,
    lang: seed.team ? (locale === 'ar' ? LangValue.AR : LangValue.EN) : LangValue.EN,
    published_at: seed.publishedAt,
  }
}

export function getDemoArticles(locale: Locale): ArticleDetails[] {
  return seeds.map((seed, i) => toArticle(seed, i, locale))
}
