// Newsletter signup — wired to Supabase
// Requires a `subscribers` table (see README.md for the SQL)
import { supabase } from './supabase-client.js';

const form = document.getElementById('newsletterForm');
const msg = document.getElementById('newsletterMsg');
const btn = document.getElementById('newsletterBtn');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value.trim();
  if (!email) return;

  btn.disabled = true;
  btn.textContent = 'Subscribing...';
  msg.style.color = 'var(--muted)';
  msg.textContent = '';

  const { error } = await supabase.from('subscribers').insert({ email });

  btn.disabled = false;
  btn.textContent = 'Subscribe';

  if (error) {
    msg.style.color = '#f55b5b';
    msg.textContent = error.code === '23505'
      ? 'That email is already on the list.'
      : 'Something went wrong — please try again.';
  } else {
    msg.style.color = '#5bf5a0';
    msg.textContent = "You're in! Check your inbox for 10% off.";
    form.reset();
  }
});
