import type { Locale } from './locale'

/**
 * Every interface string, in both languages. Arabic is written first, in plain
 * Modern Standard Arabic (PRODUCT.md brand commitment), not translated from English.
 * `{brand}` marks where the product name is set as one unbreakable unit.
 */
const dictionary = {
  ar: {
    'hero.title': 'أفكار تقنية تستحق القراءة',
    'hero.cta': 'ابدأ القراءة',
    'feed.label': 'تصفية المقالات',
    'feed.all': 'الكل',
    'feed.empty': 'لا توجد مقالات في هذا القسم بعد.',
    'topics.title': 'مواضيع مقترحة',
    'picks.title': 'مختارات الفريق',
    summaryOnly: 'ملخص',
    signIn: 'تسجيل الدخول',
    tagline: 'صحافة تقنية بالعربية، وأهم ما في الويب التقني',
    'nav.label': 'الأقسام',
    'nav.tutorials': 'شروحات',
    'nav.news': 'أخبار',
    'nav.reviews': 'مراجعات',
    subscribe: 'اشترك في النشرة',
    switchLanguage: 'English',
    switchLanguageLabel: 'Switch to English',
    readArticle: 'اقرأ المقال',
    team: 'فريق Tech Hub',
    'wire.title': 'الآن في الويب التقني',
    'wire.note': 'من مصادر خارجية: الملخص فقط، مع رابط إلى المصدر.',
    'desk.title': 'مكتب الشروحات',
    'reviews.title': 'المراجعات',
    'newsletter.title': 'عدد الأسبوع في بريدك',
    'newsletter.body': 'أهم الشروحات والأخبار في رسالة واحدة كل أسبوع. بلا إزعاج، ويمكنك إلغاء الاشتراك في أي وقت.',
    'newsletter.label': 'بريدك الإلكتروني',
    'newsletter.placeholder': 'name@example.com',
    'newsletter.submit': 'اشترك',
    'newsletter.sending': 'جارٍ الاشتراك…',
    'newsletter.success': 'تم اشتراكك. سيصلك العدد الأول هذا الأسبوع.',
    'newsletter.invalid': 'أدخل بريدًا إلكترونيًا صحيحًا، مثل name@example.com.',
    'account.title': 'أنشئ حسابك في {brand}',
    'account.body': 'سجّل برقم جوالك في خطوة واحدة.',
    'account.cta': 'إنشاء حساب',
    'filter.lang': 'لغة المقالات',
    'filter.langAll': 'كل اللغات',
    'feed.loadMore': 'عرض المزيد',
    'feed.loading': 'جارٍ التحميل…',
    'feed.error': 'تعذّر تحميل المقالات. تحقّق من اتصالك ثم أعد المحاولة.',
    retry: 'إعادة المحاولة',
    'search.open': 'البحث في المقالات',
    'search.title': 'ابحث في المقالات',
    'search.label': 'كلمة البحث',
    'search.placeholder': 'ابحث عن موضوع أو تقنية',
    'search.hint': 'اكتب حرفين على الأقل لتظهر النتائج.',
    'search.empty': 'لا توجد مقالات تطابق هذا البحث. جرّب كلمة أخرى، أو اختر كل اللغات.',
    'article.error': 'تعذّر تحميل المقال. تحقّق من اتصالك ثم أعد المحاولة.',
    rights: 'جميع الحقوق محفوظة لـ {brand}',
    readAtSource: 'اقرأ المقال كاملًا في المصدر',
    backHome: 'العودة إلى الصفحة الرئيسية',
    sourceLabel: 'المصدر',
    'notFound.title': 'هذه الصفحة غير موجودة',
    'notFound.body': 'ربما تغيّر الرابط، أو حُذف المقال.',
  },
  en: {
    'hero.title': 'Tech ideas worth reading',
    'hero.cta': 'Start reading',
    'feed.label': 'Filter articles',
    'feed.all': 'All',
    'feed.empty': 'No articles in this section yet.',
    'topics.title': 'Recommended topics',
    'picks.title': 'Team picks',
    summaryOnly: 'Summary',
    signIn: 'Sign in',
    tagline: 'Arabic tech journalism, and the best of the tech web',
    'nav.label': 'Sections',
    'nav.tutorials': 'Tutorials',
    'nav.news': 'News',
    'nav.reviews': 'Reviews',
    subscribe: 'Get the newsletter',
    switchLanguage: 'العربية',
    switchLanguageLabel: 'التحويل إلى العربية',
    readArticle: 'Read the article',
    team: 'Tech Hub team',
    'wire.title': 'Now on the tech web',
    'wire.note': 'From outside sources: summary only, with a link to the original.',
    'desk.title': 'Tutorials desk',
    'reviews.title': 'Reviews',
    'newsletter.title': 'This week’s issue, in your inbox',
    'newsletter.body': 'The best tutorials and news in one email a week. No noise, unsubscribe any time.',
    'newsletter.label': 'Your email',
    'newsletter.placeholder': 'name@example.com',
    'newsletter.submit': 'Subscribe',
    'newsletter.sending': 'Subscribing…',
    'newsletter.success': 'You’re subscribed. Your first issue arrives this week.',
    'newsletter.invalid': 'Enter a valid email, like name@example.com.',
    'account.title': 'Create your {brand} account',
    'account.body': 'Sign up with your mobile number in one step.',
    'account.cta': 'Create account',
    'filter.lang': 'Article language',
    'filter.langAll': 'All languages',
    'feed.loadMore': 'Show more',
    'feed.loading': 'Loading…',
    'feed.error': 'Couldn’t load the articles. Check your connection and try again.',
    retry: 'Try again',
    'search.open': 'Search articles',
    'search.title': 'Search articles',
    'search.label': 'Search term',
    'search.placeholder': 'Search for a topic or technology',
    'search.hint': 'Type at least two characters to see results.',
    'search.empty': 'No articles match this search. Try another word, or choose all languages.',
    'article.error': 'Couldn’t load this article. Check your connection and try again.',
    rights: 'All rights reserved, {brand}',
    readAtSource: 'Read the full article at the source',
    backHome: 'Back to the front page',
    sourceLabel: 'Source',
    'notFound.title': 'This page doesn’t exist',
    'notFound.body': 'The link may have changed, or the article was removed.',
  },
} as const satisfies Record<Locale, Record<string, string>>

export type MessageKey = keyof (typeof dictionary)['ar']

export function translate(locale: Locale, key: MessageKey): string {
  return dictionary[locale][key]
}

/** "Read" time with correct Arabic number agreement (دقيقة / دقيقتان / دقائق / دقيقة). */
export function formatReadingTime(minutes: number, locale: Locale): string {
  if (locale === 'en') return `${minutes} min read`
  const n = new Intl.NumberFormat('ar-EG').format(minutes)
  switch (new Intl.PluralRules('ar').select(minutes)) {
    case 'one':
      return 'دقيقة قراءة'
    case 'two':
      return 'دقيقتا قراءة'
    case 'few':
      return `${n} دقائق قراءة`
    default:
      return `${n} دقيقة قراءة`
  }
}

/** Search result count with correct Arabic number agreement (نتيجة / نتيجتان / نتائج / نتيجة). */
export function formatResultCount(count: number, locale: Locale): string {
  if (locale === 'en') return count === 1 ? '1 result' : `${new Intl.NumberFormat('en').format(count)} results`
  const n = new Intl.NumberFormat('ar-EG').format(count)
  switch (new Intl.PluralRules('ar').select(count)) {
    case 'zero':
      return 'لا نتائج'
    case 'one':
      return 'نتيجة واحدة'
    case 'two':
      return 'نتيجتان'
    case 'few':
      return `${n} نتائج`
    default:
      return `${n} نتيجة`
  }
}
