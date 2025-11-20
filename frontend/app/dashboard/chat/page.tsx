'use client';
import { useEffect, useState } from 'react';
import API from '@/lib/api';

export default function ChatPage() {
  const [convos, setConvos] = useState([]);
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(()=>{ 
    load(); 
  },[]);

  async function load() {
    try {
      setIsLoading(true);
      const { data } = await API.get('/orders');
      setConvos(data);
    } catch (error) {
      console.error('Failed to load conversations:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function sendReply(orderId) {
    try {
      const { data } = await API.get(`/orders/${orderId}`);
      const updated = { ...data, whatsappMessage: data.whatsappMessage + '\n\nReply: ' + reply };
      await API.put(`/orders/${orderId}`, updated);
      setReply('');
      load();
    } catch (error) {
      console.error('Failed to send reply:', error);
    }
  }

  if (isLoading) {
    return <div>Loading conversations...</div>;
  }

  return (
    <div style={{display:'flex'}}>
      <div style={{width:300}}>
        <h4>Conversations</h4>
        <ul>
          {convos.map(c=> (
            <li key={c._id} onClick={()=>setSelected(c)} style={{cursor:'pointer'}}>
              {c.phone} ({c.status})
            </li>
          ))}
        </ul>
      </div>
      <div style={{flex:1}}>
        {selected ? (
          <div>
            <h4>Chat with {selected.phone}</h4>
            <div className="messages">
              <div><strong>Customer:</strong><p>{selected.whatsappMessage}</p></div>
            </div>
            <textarea value={reply} onChange={e=>setReply(e.target.value)} />
            <button onClick={()=>sendReply(selected._id)}>Send</button>
          </div>
        ) : <p>Select conversation</p>}
      </div>
    </div>
  );
}