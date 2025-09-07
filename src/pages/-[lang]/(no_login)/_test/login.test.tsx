import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/hooks/useLanguage';
import { supabase } from '@/lib/supabase';

import LoginPage from '../login';

// Mock the hooks
vi.mock('@/hooks/useAuth');
vi.mock('@/hooks/useLanguage');
vi.mock('@/lib/supabase', () => ({
  supabase: {
    auth: {
      signInWithPassword: vi.fn(),
    },
  },
}));
vi.mock('@/router', () => ({
  Link: ({ children, to, params, className, ...props }: any) => {
    return (
      <a href={to} className={className} {...props}>
        {children}
      </a>
    );
  },
  useNavigate: () => vi.fn(),
}));

const mockSetUser = vi.fn();
const mockSetLanguage = vi.fn();

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    (useAuth as any).mockReturnValue({
      setUser: mockSetUser,
    });

    (useLanguage as any).mockReturnValue({
      t: (key: string) => key,
      language: 'en',
      setLanguage: mockSetLanguage,
    });
  });

  it('renders login form with all required elements', () => {
    render(<LoginPage />);

    expect(screen.getByText('auth.login')).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('auth.emailPlaceholder'),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('auth.passwordPlaceholder'),
    ).toBeInTheDocument();
    expect(screen.getByText('auth.loginButton')).toBeInTheDocument();
    expect(screen.getByText('auth.register')).toBeInTheDocument();
  });

  it('toggles password visibility when eye icon is clicked', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );
    const toggleButton = screen.getByRole('button', { name: '' }); // Eye icon button

    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('updates form fields when user types', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('auth.emailPlaceholder');
    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');

    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('password123');
  });

  it('toggles keep logged in checkbox', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).not.toBeChecked();

    await user.click(checkbox);

    expect(checkbox).toBeChecked();

    await user.click(checkbox);

    expect(checkbox).not.toBeChecked();
  });

  it('calls setLanguage when language buttons are clicked', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const languageButtons = screen.getAllByText('日本語');
    const japaneseButton = languageButtons[0]; // First one in header
    const englishButtons = screen.getAllByText('English');
    const englishButton = englishButtons[0]; // First one in header

    expect(japaneseButton).toBeDefined();
    expect(englishButton).toBeDefined();

    await user.click(japaneseButton!);

    expect(mockSetLanguage).toHaveBeenCalledWith('ja');

    await user.click(englishButton!);

    expect(mockSetLanguage).toHaveBeenCalledWith('en');
  });

  it('shows loading state during login', async () => {
    const user = userEvent.setup();
    (supabase.auth.signInWithPassword as any).mockImplementation(
      () =>
        new Promise(resolve =>
          setTimeout(() => resolve({ data: { user: null }, error: null }), 100),
        ),
    );

    render(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('auth.emailPlaceholder');
    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );
    const submitButton = screen.getByText('auth.loginButton');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    expect(screen.getByText('auth.loggingIn')).toBeInTheDocument();
    expect(submitButton).toBeDisabled();
  });

  it('handles successful login', async () => {
    const user = userEvent.setup();
    const mockUser = { id: '123', email: 'test@example.com' };
    (supabase.auth.signInWithPassword as any).mockResolvedValue({
      data: { user: mockUser },
      error: null,
    });

    render(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('auth.emailPlaceholder');
    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );
    const submitButton = screen.getByText('auth.loginButton');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(supabase.auth.signInWithPassword).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
      });
      expect(mockSetUser).toHaveBeenCalledWith(mockUser);
    });
  });

  it('displays error message on login failure', async () => {
    const user = userEvent.setup();
    (supabase.auth.signInWithPassword as any).mockResolvedValue({
      data: { user: null },
      error: { message: 'Invalid credentials' },
    });

    render(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('auth.emailPlaceholder');
    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );
    const submitButton = screen.getByText('auth.loginButton');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'wrongpassword');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
    });
  });

  it('displays generic error message on exception', async () => {
    const user = userEvent.setup();
    (supabase.auth.signInWithPassword as any).mockRejectedValue(
      new Error('Network error'),
    );

    render(<LoginPage />);

    const emailInput = screen.getByPlaceholderText('auth.emailPlaceholder');
    const passwordInput = screen.getByPlaceholderText(
      'auth.passwordPlaceholder',
    );
    const submitButton = screen.getByText('auth.loginButton');

    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('auth.loginFailed')).toBeInTheDocument();
    });
  });

  it('prevents form submission with empty fields', async () => {
    const user = userEvent.setup();
    render(<LoginPage />);

    const submitButton = screen.getByText('auth.loginButton');

    await user.click(submitButton);

    expect(supabase.auth.signInWithPassword).not.toHaveBeenCalled();
  });
});
