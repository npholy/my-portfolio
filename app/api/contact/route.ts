import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const RESEND_API_KEY = process.env.RESEND_API_KEY?.trim() ?? '';
const CONTACT_EMAIL = process.env.CONTACT_EMAIL?.trim() ?? 'nigussiefolikia@gmail.com';

export async function POST(request: Request) {
  try {
    if (!RESEND_API_KEY || !/^re_[A-Za-z0-9_-]+$/.test(RESEND_API_KEY)) {
      console.error('Resend API key missing or invalid');
      return NextResponse.json(
        {
          error:
            'Email service not configured. Please contact me directly at nigussiefolikia@gmail.com',
        },
        { status: 503 }
      );
    }

    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    const resend = new Resend(RESEND_API_KEY);

    try {
      const { data } = await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to: [CONTACT_EMAIL],
        replyTo: email,
        subject: `New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nMessage:\n${message}`,
        html: `
          <h3>New contact from portfolio</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br/>')}</p>
        `,
      });

      if (data && (data.id || (data as any).messageId)) {
        return NextResponse.json({ success: true, id: (data as any).id ?? (data as any).messageId }, { status: 200 });
      }

      // If no data.id, still consider success but log response
      console.warn('Resend response without id:', data);
      return NextResponse.json({ success: true }, { status: 200 });
    } catch (err: any) {
      console.error('Resend send error:', err);
      const msg = err?.message || 'Failed to send email';
      return NextResponse.json({ error: msg }, { status: 500 });
    }
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Failed to send' }, { status: 500 });
  }
}
