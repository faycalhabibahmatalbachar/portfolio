import { content, profile } from './data/content'

export function pageMetadata(locale) {
  const t = content[locale]
  const path = locale === 'en' ? '/' : '/fr/'
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: path, languages: { en: '/', fr: '/fr/', 'x-default': '/' } },
    openGraph: {
      title: t.title,
      description: t.description,
      url: path,
      siteName: profile.name,
      locale: locale === 'en' ? 'en_US' : 'fr_FR',
      type: 'profile',
      images: [{ url: profile.photo, width: 320, height: 320, alt: profile.name }],
    },
    twitter: { card: 'summary', title: t.title, description: t.description, images: [profile.photo] },
  }
}
