'use client';
import { useEffect, useState } from 'react';
import API from '@/lib/api';
import Link from 'next/link';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const { data } = await API.get('/orders');
        setOrders(data);
      } catch (error) {
        console.error('Failed to load orders:', error);
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  if (isLoading) {
    return <div>Loading orders...</div>;
  }

  return (
    <div>
      <h2>Orders</h2>
      <table>
        <thead><tr><th>Phone</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o._id}>
              <td><Link href={`/dashboard/orders/${o._id}`}>{o.phone}</Link></td>
              <td>{o.total}</td>
              <td>{o.status}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}