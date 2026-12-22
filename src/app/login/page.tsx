import React from 'react';
import { getStoreConfig } from '@/lib/data-engine';
import AuthPageShell from '@/components/store/AuthPageShell';
import LoginPageClient from '@/components/store/LoginPageClient';

export const dynamic = 'force-dynamic';

export default async function LoginPage() {
  const config = await getStoreConfig();
  return (
    <AuthPageShell
      brandName={config.brand.name}
      slogan={config.brand.slogan}
      primaryColor={config.brand.primaryColor || '#2d5a3c'}
    >
      <LoginPageClient
        brandName={config.brand.name}
        primaryColor={config.brand.primaryColor || '#2d5a3c'}
      />
    </AuthPageShell>
  );
}
