'use client';
import { useEffect, useState } from 'react';
import API from '@/lib/api';
import Link from 'next/link';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function DashboardPage() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalOrders:0, revenue:0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await API.get('/orders?limit=10');
        setOrders(data);
        setStats({ 
          totalOrders: data.length, 
          revenue: data.reduce((s,o)=>s+(o.total||0),0) 
        });
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const chartData = [
    { name: 'Mon', sales: 30 },
    { name: 'Tue', sales: 45 },
    { name: 'Wed', sales: 60 },
    { name: 'Thu', sales: 50 },
    { name: 'Fri', sales: 75 },
    { name: 'Sat', sales: 90 },
    { name: 'Sun', sales: 60 }
  ];

  if (isLoading) {
    return <div>Loading dashboard...</div>;
  }

  return (
    <div>
      <h2>Overview</h2>
      <div className="cards">
        <div className="card">Total Orders: {stats.totalOrders}</div>
        <div className="card">Revenue: {stats.revenue}</div>
      </div>

      <section style={{height:300}}>
        <h3>Sales (last 7 days)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <CartesianGrid strokeDasharray="3 3" />
            <Line type="monotone" dataKey="sales" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </section>

      <section>
        <h3>Recent Orders</h3>
        <ul>
          {orders.slice(0,10).map(o => (
            <li key={o._id}>
              <Link href={`/dashboard/orders/${o._id}`}>
                {o.phone} - {o.status} - {o.total}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}