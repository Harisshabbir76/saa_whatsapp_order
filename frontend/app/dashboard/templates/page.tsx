'use client';
import { useEffect, useState } from 'react';
import API from '@/lib/api';

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(()=>{ 
    load(); 
  },[]);

  async function load(){ 
    try { 
      const { data } = await API.get('/templates'); 
      setTemplates(data); 
    } catch(e){
      console.error('Failed to load templates:', e);
    } finally {
      setIsLoading(false);
    }
  }

  async function create() {
    if (!name || !content) return;
    
    setIsSubmitting(true);
    try {
      await API.post('/templates', { name, content });
      setName(''); 
      setContent('');
      load();
    } catch (error) {
      console.error('Failed to create template:', error);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return <div>Loading templates...</div>;
  }

  return (
    <div>
      <h2>Reply Templates</h2>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <textarea placeholder="Content" value={content} onChange={e=>setContent(e.target.value)} />
      <button onClick={create} disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create'}
      </button>
      <ul>
        {templates.map(t=>(
          <li key={t._id}>
            <strong>{t.name}</strong>
            <p>{t.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}