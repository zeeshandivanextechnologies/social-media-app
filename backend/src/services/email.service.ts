import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
const smtpPort = Number(process.env.SMTP_PORT) || 587;
const smtpUser = process.env.SMTP_USER || '';
const smtpPass = process.env.SMTP_PASS || '';
const smtpFrom = process.env.SMTP_FROM || 'Kanso <noreply@kanso.social>';

const isSmtpConfigured = Boolean(smtpUser && smtpPass);

const transporter = isSmtpConfigured
  ? nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })
  : null;

export async function sendOtpEmail(to: string, otp: string, purpose: 'register' | 'reset' = 'register') {
  const subject =
    purpose === 'reset'
      ? 'Your Kanso password reset code'
      : 'Verify your Kanso account';

  const html = `
    <div style="font-family: Arial, sans-serif; padding: 24px; background: #FFF8F5; color: #1F1B17;">
      <h2 style="color: #A6331B; margin: 0 0 12px;">Kanso</h2>
      <p style="font-size: 14px; margin: 0 0 16px;">
        Your 6-digit verification code is:
      </p>
      <div style="font-size: 28px; font-weight: bold; letter-spacing: 6px; padding: 14px 20px; background: #FFFFFF; border: 1px solid #E0BFB9; border-radius: 10px; display: inline-block; color: #1F1B17;">
        ${otp}
      </div>
      <p style="font-size: 12px; color: #58413C; margin-top: 16px;">
        This code will expire in 10 minutes. If you didn&apos;t request this, you can safely ignore this email.
      </p>
    </div>
  `;

  // Always log in development for instant testing
  if (process.env.NODE_ENV !== 'production') {
    console.log(`\n📧 [DEV OTP] To: ${to} | Purpose: ${purpose} | Code: ${otp}\n`);
  }

  if (!transporter) {
    return { sentVia: 'console' as const };
  }

  await transporter.sendMail({
    from: smtpFrom,
    to,
    subject,
    html,
  });

  return { sentVia: 'smtp' as const };
}
