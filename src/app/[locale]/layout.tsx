import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import '../../../src/app/globals.css'
import StoreProvider from '@/store/StoreProvider';
type Props = {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
    // Ensure that the incoming `locale` is valid
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    return (
        <html lang="en">
            <body>
                <NextIntlClientProvider locale={locale}>
                    <StoreProvider>{children}</StoreProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
