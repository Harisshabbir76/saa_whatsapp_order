'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import API from '@/lib/api';

export default function OrderDetail() {
  const params = useParams();
  const id = params.id;
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(()=>{ 
    async function load(){ 
      try {
        const { data } = await API.get(`/orders/${id}`); 
        setOrder(data); 
        setStatus(data.status);
      } catch (error) {
        console.error('Failed to load order:', error);
      } finally {
        setIsLoading(false);
      }
    } 
    load();
  },[id]);

  async function updateStatus() {
    setIsUpdating(true);
    try {
      await API.put(`/orders/${id}/status`, { status });
      const { data } = await API.get(`/orders/${id}`);
      setOrder(data);
    } catch (error) {
      console.error('Failed to update status:', error);
    } finally {
      setIsUpdating(false);
    }
  }

  if (isLoading) return <div>Loading order...</div>;
  if (!order) return <div>Order not found</div>;

  return (
    <div>
      <h2>Order {order._id}</h2>
      <p>Phone: {order.phone}</p>
      <p>Message: {order.whatsappMessage}</p>
      <p>Total: {order.total}</p>
      <div>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          {['Pending','Confirmed','Packed','Shipped','Delivered','Canceled'].map(s=> <option key={s}>{s}</option>)}
        </select>
        <button onClick={updateStatus} disabled={isUpdating}>
          {isUpdating ? 'Updating...' : 'Update'}
        </button>
      </div>
      <h3>Items</h3>
      <ul>{order.items.map((it, idx)=>(<li key={idx}>{it.title} x {it.quantity}</li>))}</ul>
    </div>
  );
}