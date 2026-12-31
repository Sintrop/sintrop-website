import type { Metadata } from 'next';
import initTranslations from '../../../i18n';
import TranslationsProvider from '../../../../components/TranslationsProvider';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { OG_IMAGE, localizedAlternates, localizedUrl } from '@/lib/metadata';

const i18nNamespaces = ['privacy-policy-desktop'];
const PATH = '/desktop-apps/privacy-policy';
const REPO_URL = 'https://github.com/Sintrop/sintrop-core';
const CONTACT_URL = `${REPO_URL}/issues`;

type Props = {
    params: Promise<{ locale: string }>
}

export async function generateMetadata(
    { params }: Props
): Promise<Metadata> {
    const locale = (await params).locale;
    const { t } = await initTranslations(locale, i18nNamespaces);

    return {
        title: t('seo-title'),
        description: t('seo-description'),
        openGraph: {
            type: "website",
            title: t('seo-title') as string,
            description: t('seo-description') as string,
            alternateLocale: ["en", "pt"],
            url: localizedUrl(PATH, locale),
            locale,
            siteName: "Sintrop",
            images: OG_IMAGE,
        },
        alternates: localizedAlternates(PATH, locale),
    }
}

export default async function PrivacyPolicySintropCore({ params }: Props) {
    const { locale } = await params;
    const { t, resources } = await initTranslations(locale, i18nNamespaces);

    return (
        <TranslationsProvider
            namespaces={i18nNamespaces}
            locale={locale}
            resources={resources}
        >
            <div className='bg-[url("/assets/images/capa-site-1.png")] w-full flex flex-col bg-cover bg-center'>
                <Header t={t} />
                <section className="container mx-auto flex flex-col gap-10 px-5 pb-10 lg:pt-20 lg:px-20 lg:pb-36">
                    <h1 className="text-white text-center font-bold text-4xl md:text-6xl">
                        {t('privacy.title')}
                    </h1>
                </section>
            </div>

            <main className='container mx-auto px-5 lg:px-20 my-10 lg:my-20 max-w-4xl text-black'>
                <p className="text-sm mb-8">{t('privacy.updated')}</p>
                <p className="mb-4">{t('privacy.intro')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.summaryTitle')}</h2>
                <p className="mb-4">{t('privacy.summary')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.localTitle')}</h2>
                <p className="mb-2">{t('privacy.localIntro')}</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                    <li>{t('privacy.localSettings')}</li>
                    <li>{t('privacy.localContracts')}</li>
                </ul>
                <p className="mb-4">{t('privacy.localNote')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.walletTitle')}</h2>
                <p className="mb-4">{t('privacy.wallet')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.publicTitle')}</h2>
                <p className="mb-2">{t('privacy.publicIntro')}</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                    <li>{t('privacy.publicAddress')}</li>
                    <li>{t('privacy.publicContracts')}</li>
                </ul>
                <p className="mb-4">{t('privacy.publicFiles')}</p>
                <p className="mb-4 font-bold">{t('privacy.publicWarning')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.servicesTitle')}</h2>
                <p className="mb-2">{t('privacy.servicesIntro')}</p>
                <ul className="list-disc pl-6 mb-4 space-y-2">
                    <li>{t('privacy.servicesRpc')}</li>
                    <li>{t('privacy.servicesIpfs')}</li>
                    <li>{t('privacy.servicesMetamask')}</li>
                    <li>{t('privacy.servicesGithub')}</li>
                </ul>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.rightsTitle')}</h2>
                <p className="mb-4">{t('privacy.rights')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.childrenTitle')}</h2>
                <p className="mb-4">{t('privacy.children')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.changesTitle')}</h2>
                <p className="mb-4">{t('privacy.changes')}</p>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.sourceTitle')}</h2>
                <p className="mb-2">{t('privacy.source')}</p>
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="underline text-blue-500">
                    {REPO_URL}
                </a>

                <h2 className="text-2xl font-bold mt-10 mb-2">{t('privacy.contactTitle')}</h2>
                <p className="mb-2">{t('privacy.contact')}</p>
                <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="underline text-blue-500">
                    {CONTACT_URL}
                </a>
            </main>

            <Footer t={t} locale={locale} />
        </TranslationsProvider>
    )
}
