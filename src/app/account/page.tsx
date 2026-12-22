import React from 'react';
import { getStoreConfig } from '@/lib/data-engine';
import AuthPageShell from '@/components/store/AuthPageShell';
import AccountPageClient from '@/components/store/AccountPageClient';

export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const config = await getStoreConfig();
  return (
    <AuthPageShell
      brandName={config.brand.name}
      slogan={config.brand.slogan}
      primaryColor={config.brand.primaryColor || '#2d5a3c'}
    >
      <AccountPageClient primaryColor={config.brand.primaryColor || '#2d5a3c'} />
    </AuthPageShell>
  );
}
