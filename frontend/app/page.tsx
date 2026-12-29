import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { App } from '@/components/app/app';
import { getAppConfig } from '@/lib/utils';

export async function generateMetadata(): Promise<Metadata> {
  const hdrs = await headers();
  const appConfig = await getAppConfig(hdrs);

  return {
    title: appConfig.pageTitle,
    description: appConfig.pageDescription,
    openGraph: {
      title: appConfig.pageTitle,
      description: appConfig.pageDescription,
      type: 'website',
      locale: 'en_IN',
    },
  };
}

export default async function Page() {
  const hdrs = await headers();
  const appConfig = await getAppConfig(hdrs);

  return <App appConfig={appConfig} />;
}
