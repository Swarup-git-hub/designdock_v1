// Example auth service - place this file in src/services/authService.js
const API = process.env.REACT_APP_API_URL || '';

export async function register(email, password) {
  const res = await fetch(API + '/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function login(email, password) {
  const res = await fetch(API + '/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

export async function getProfile(token) {
  const res = await fetch(API + '/api/auth/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  return res.json();
}
