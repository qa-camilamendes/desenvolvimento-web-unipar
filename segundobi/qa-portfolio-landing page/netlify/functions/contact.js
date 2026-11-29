// Netlify Function responsável pelo envio de mensagens via Resend.
// As credenciais devem ser configuradas em variáveis de ambiente.

const json = (statusCode, payload) => ({
  statusCode,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  },
  body: JSON.stringify(payload)
});

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Método não permitido.' });
  }

  let body;

  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return json(400, { error: 'Dados inválidos.' });
  }

  const { name, email, message, company } = body;

  // Honeypot: descarta silenciosamente submissões automatizadas.
  if (company) {
    return json(200, { ok: true });
  }

  const invalidName =
    typeof name !== 'string' ||
    name.trim().length < 2 ||
    name.length > 100;

  const invalidEmail =
    typeof email !== 'string' ||
    email.length > 254 ||
    !/^\S+@\S+\.\S+$/.test(email);

  const invalidMessage =
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.length > 3000;

  if (invalidName || invalidEmail || invalidMessage) {
    return json(400, { error: 'Confira os campos do formulário.' });
  }

  const {
    RESEND_API_KEY,
    CONTACT_TO_EMAIL,
    CONTACT_FROM_EMAIL
  } = process.env;

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return json(503, {
      error: 'O serviço de contato ainda não está configurado.'
    });
  }

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: email.trim(),
        subject: 'Novo contato do portfólio QA',
        text: `Nome: ${name.trim()}\nE-mail: ${email.trim()}\n\nMensagem:\n${message.trim()}`
      })
    });

    if (!result.ok) {
      console.error('Resend returned status', result.status);
      return json(502, {
        error: 'Falha no serviço de e-mail. Tente novamente.'
      });
    }

    return json(200, { ok: true });
  } catch (error) {
    console.error('Email request failed', error);
    return json(502, {
      error: 'Não foi possível enviar agora. Tente novamente.'
    });
  }
}
