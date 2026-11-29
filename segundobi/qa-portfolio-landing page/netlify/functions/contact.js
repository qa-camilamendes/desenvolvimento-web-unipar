
import nodemailer from 'nodemailer';

// Netlify Function responsável pelo envio de mensagens via Gmail.
// As credenciais são armazenadas nas variáveis de ambiente do Netlify.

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
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const invalidMessage =
    typeof message !== 'string' ||
    message.trim().length < 10 ||
    message.length > 3000;

  if (invalidName || invalidEmail || invalidMessage) {
    return json(400, {
      error: 'Confira os campos do formulário.'
    });
  }

  const {
    GMAIL_USER,
    GMAIL_APP_PASSWORD,
    CONTACT_TO_EMAIL
  } = process.env;

  if (!GMAIL_USER || !GMAIL_APP_PASSWORD || !CONTACT_TO_EMAIL) {
    return json(503, {
      error: 'O serviço de contato ainda não está configurado.'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: GMAIL_USER,
        pass: GMAIL_APP_PASSWORD.replace(/\s/g, '')
      }
    });

    await transporter.sendMail({
      from: `"Portfólio QA - Contato" <${GMAIL_USER}>`,
      to: CONTACT_TO_EMAIL,
      replyTo: email.trim(),
      subject: 'Novo contato do portfólio QA',
      text: [
        `Nome: ${name.trim()}`,
        `E-mail: ${email.trim()}`,
        '',
        'Mensagem:',
        message.trim()
      ].join('\n')
    });

    return json(200, { ok: true });
  } catch (error) {
    console.error('Falha no envio de e-mail:', error.message);

    return json(502, {
      error: 'Não foi possível enviar agora. Tente novamente.'
    });
  }
}
