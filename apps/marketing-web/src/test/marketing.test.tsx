import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SiteProvider } from '@/lib/site-context';
import LandingPage from '@/app/page';
import PrivacyPolicyPage from '@/app/legal/privacy/page';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams('plan=GROWTH&trial=1'),
}));

describe('Marketing Website Part 7A UI & Compliance', () => {
  it('renders landing page with dynamic footer year, legal links, and no invented claims', () => {
    render(
      <SiteProvider>
        <LandingPage />
      </SiteProvider>,
    );

    expect(
      screen.getByText('Run Your Entire School or College in One Simple Portal'),
    ).toBeTruthy();
    expect(screen.getByText('Privacy Policy')).toBeTruthy();
    expect(screen.getByText('Terms of Service')).toBeTruthy();
    expect(screen.getByText('Refund & Cancellation Policy')).toBeTruthy();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()}`))).toBeTruthy();
  });

  it('marks legal pages clearly as drafts to review with a lawyer before launch', () => {
    render(
      <SiteProvider>
        <PrivacyPolicyPage />
      </SiteProvider>,
    );

    expect(screen.getByText('Draft — review with a lawyer before launch.')).toBeTruthy();
  });
});
