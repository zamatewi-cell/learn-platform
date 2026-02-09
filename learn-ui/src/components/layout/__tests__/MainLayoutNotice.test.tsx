import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import MainLayout from '../MainLayout';
import { LanguageProvider } from '../../../contexts/LanguageContext';
import { ThemeProvider } from '../../../contexts/ThemeContext';

describe('MainLayout', () => {
  it('renders personal-use-only notice banner', () => {
    render(
      <LanguageProvider>
        <ThemeProvider>
          <MemoryRouter initialEntries={['/dashboard']}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/dashboard" element={<div>dashboard</div>} />
              </Route>
            </Routes>
          </MemoryRouter>
        </ThemeProvider>
      </LanguageProvider>
    );

    expect(
      screen.getByText('仅限个人学习/实验/内部使用，禁止任何形式的商业发布或盈利行为')
    ).toBeInTheDocument();
  });
});

