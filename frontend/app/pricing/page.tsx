'use client';
import API from '@/lib/api';

export default function Pricing() {
  async function subscribe(priceId) {
    const resp = await API.post('/subscriptions/checkout', { priceId });
    window.location.href = resp.data.url;
  }
  return (
    <div>
      <h2>Pricing</h2>
      <div>
        <div>
          <h3>Monthly</h3>
          <p>Features: Premium dashboard, chat agents, etc.</p>
          <button onClick={()=>subscribe('price_monthly_id_here')}>Subscribe Monthly</button>
        </div>
        <div>
          <h3>Yearly</h3>
          <p>Discounted yearly plan.</p>
          <button onClick={()=>subscribe('price_yearly_id_here')}>Subscribe Yearly</button>
        </div>
      </div>
    </div>
  );
}
