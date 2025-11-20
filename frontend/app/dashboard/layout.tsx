'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import Link from 'next/link';

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = Cookies.get('access');
    if (!token) {
      router.push('/auth/login');
    } else {
      setIsLoading(false);
    }
  }, [router]);

  if (isLoading) {
    return (
      <div className="dashboard">
        <div>Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h3>WOMS</h3>
        <nav>
          <Link href="/dashboard">Overview</Link>
          <Link href="/dashboard/orders">Orders</Link>
          <Link href="/dashboard/products">Products</Link>
          <Link href="/dashboard/chat">Chat</Link>
          <Link href="/dashboard/analytics">Analytics</Link>
          <Link href="/dashboard/templates">Templates</Link>
          <Link href="/dashboard/account">Account</Link>
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}