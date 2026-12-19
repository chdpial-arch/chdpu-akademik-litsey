import { InfoPage } from '@/components/InfoPage';
import { type Locale } from '@/lib/i18n';
export default async function Page({params}:{params:Promise<{locale:string}>}) {
 const {locale:raw}=await params;
 const locale=(['uz','ru','en'].includes(raw)?raw:'uz') as Locale;
 return <InfoPage locale={locale} section="departments" />;
}
