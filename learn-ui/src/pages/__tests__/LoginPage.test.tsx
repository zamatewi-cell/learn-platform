import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from '../LoginPage';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect } from 'vitest';
import { LanguageProvider } from '../../contexts/LanguageContext';
import { ThemeProvider } from '../../contexts/ThemeContext';

describe('LoginPage', () => {
  it('renders login form elements', () => {
    render(
      <LanguageProvider>
        <ThemeProvider>
          <BrowserRouter>
            <LoginPage />
          </BrowserRouter>
        </ThemeProvider>
      </LanguageProvider>
    );
    
    expect(screen.getAllByText('系统接入')[0]).toBeInTheDocument();

    expect(screen.getByLabelText('用户名')).toBeInTheDocument();
    expect(screen.getByLabelText('访问密钥')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '建立连接' })).toBeInTheDocument();
  });

  it('allows input typing', () => {
    render(
      <LanguageProvider>
        <ThemeProvider>
          <BrowserRouter>
            <LoginPage />
          </BrowserRouter>
        </ThemeProvider>
      </LanguageProvider>
    );

    const usernameInput = screen.getByLabelText('用户名') as HTMLInputElement;
    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    expect(usernameInput.value).toBe('testuser');
  });
});
