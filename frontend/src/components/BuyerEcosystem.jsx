import React, { useState, useEffect } from 'react';
import { fetchBuyers, sendSalesEmail } from '../lib/api';

export default function BuyerEcosystem({ id }) {
  const [buyers, setBuyers] = useState([]);

  useEffect(() => {
    fetchBuyers(id).then(setBuyers);
  }, [id]);

  const handleSend = async (buyerId, productType) => {
    await sendSalesEmail({ projectId: id, buyerId, productType });
    alert('Email sent!');
  };

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold">Buyer Ecosystem</h3>
      {buyers.map((b) => (
        <div key={b.id} className="border p-3 my-2 rounded">
          <p><strong>{b.vertical}</strong> – {b.name}</p>
          <p className="text-sm text-gray-600">Pain points: {b.pain_points}</p>
          <p className="text-sm text-gray-600">Urgency: {b.urgency_signal}</p>
          <button
            onClick={() => handleSend(b.id, b.product_fit)}
            className="bg-indigo-500 text-white px-3 py-1 rounded text-sm mt-1"
          >
            Send {b.product_fit}
          </button>
        </div>
      ))}
    </div>
  );
}
