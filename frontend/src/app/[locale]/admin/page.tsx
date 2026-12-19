import AdminPanel from '@/components/AdminPanel';
import { SiteShell } from '@/components/SiteShell';
import { type Locale } from '@/lib/i18n';

export default async function AdminPage({params}:{params:Promise<{locale:string}>}) {
 const {locale:raw}=await params;
 const locale=(['uz','ru','en'].includes(raw)?raw:'uz') as Locale;
 return <SiteShell locale={locale}><AdminPanel /></SiteShell>;
}
