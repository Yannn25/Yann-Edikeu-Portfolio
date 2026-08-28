'use server';

export async function submitContact(prevState: unknown, formData: FormData): Promise<{ success: boolean; error?: string }> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;
  const honeypot = formData.get('botcheck') as string; // hidden field

  if (honeypot) {
    // Silently ignore bots
    return { success: true };
  }

  if (!name || !email || !message) {
    return { success: false, error: 'missing_fields' };
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  
  if (!accessKey) {
    console.error('WEB3FORMS_ACCESS_KEY is missing');
    return { success: false, error: 'server_error' };
  }

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: accessKey,
        name,
        email,
        message,
      }),
    });

    const data = await res.json();

    if (data.success) {
      return { success: true };
    } else {
      return { success: false, error: 'api_error' };
    }
  } catch (err) {
    console.error('Web3Forms Error:', err);
    return { success: false, error: 'network_error' };
  }
}
