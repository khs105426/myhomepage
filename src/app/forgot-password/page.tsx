import React from 'react';
import { getStoreConfig } from '@/lib/data-engine';
import AuthPageShell from '@/components/store/AuthPageShell';
import ForgotPasswordPageClient from '@/components/store/ForgotPasswordPageClient';

export const dynamic = 'force-dynamic';

export default async function ForgotPasswordPage() {
  const config = await getStoreConfig();
  return (
    <AuthPageShell
      brandName={config.brand.name}
      slogan={config.brand.slogan}
      primaryColor={config.brand.primaryColor || '#2d5a3c'}
    >
      <ForgotPasswordPageClient primaryColor={config.brand.primaryColor || '#2d5a3c'} />
    </AuthPageShell>
  );
}
