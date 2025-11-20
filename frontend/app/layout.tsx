import { AuthProvider } from '../context/AuthContext';
import './globals.css';

export const metadata = {
  title: 'Your App',
  description: 'Your app description',
}

// Make this a Server Component (remove 'use client')
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}