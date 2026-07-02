const API_BASE = '/.netlify/functions';

export const fetchPermits = async () => {
  const res = await fetch(`${API_BASE}/permits`);
  return res.json();
};

export const fetchProject = async (id) => {
  const res = await fetch(`${API_BASE}/project/${id}`);
  return res.json();
};

export const enrichProject = async (id) => {
  const res = await fetch(`${API_BASE}/enrich/${id}`, { method: 'POST' });
  return res.json();
};

export const generateProduct = async (id, type) => {
  const res = await fetch(`${API_BASE}/products/${id}?type=${type}`);
  return res.blob();
};

export const fetchBuyers = async (id) => {
  const res = await fetch(`${API_BASE}/buyers/${id}`);
  return res.json();
};

export const sendSalesEmail = async (data) => {
  const res = await fetch(`${API_BASE}/sales`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};
