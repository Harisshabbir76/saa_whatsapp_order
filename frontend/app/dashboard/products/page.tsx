'use client';
import { useEffect, useState } from 'react';
import API from '@/lib/api';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title:'', price:0, sku:'', stock:0, image:'', description:'' });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(()=>{ 
    load(); 
  }, []);

  async function load(){ 
    try {
      const { data } = await API.get('/products'); 
      setProducts(data); 
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function create(e){
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await API.post('/products', form);
      setForm({ title:'', price:0, sku:'', stock:0, image:'', description:'' });
      load();
    } catch (error) {
      console.error('Failed to create product:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function remove(id) {
    try {
      await API.delete(`/products/${id}`);
      load();
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  }

  if (isLoading) {
    return <div>Loading products...</div>;
  }

  return (
    <div>
      <h2>Products</h2>
      <form onSubmit={create}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
        <input type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:+e.target.value})} required />
        <input placeholder="SKU" value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})} />
        <input type="number" placeholder="Stock" value={form.stock} onChange={e=>setForm({...form,stock:+e.target.value})} />
        <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add'}
        </button>
      </form>

      <ul>
        {products.map(p=> (
          <li key={p._id}>
            {p.title} - {p.price} - {p.stock} <button onClick={()=>remove(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}