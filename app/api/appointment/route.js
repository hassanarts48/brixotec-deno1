import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import crypto from 'crypto'

// Resend is created lazily inside POST, so the Vercel build does not fail when RESEND_API_KEY is not set yet.
function getResend() {
  return new Resend(process.env.RESEND_API_KEY || 're_123')
}

// Hashing helpers for Meta Conversions API (SHA-256)
function sha256(text) {
  if (!text) return null
  return crypto.createHash('sha256').update(text.trim().toLowerCase()).digest('hex')
}

function hashPhone(phone) {
  if (!phone) return null
  const cleanPhone = phone.trim().replace(/[^\d]/g, '')
  return crypto.createHash('sha256').update(cleanPhone).digest('hex')
}

export async function POST(request) {
  try {
    const data = await request.json()
    const { name, email, phone, company, message, service, date, time, meetingType, budget, eventId } = data

    // Format the email content
    const htmlContent = `
      <div style="font-family: sans-serif; padding: 20px; color: #1a2332; line-height: 1.6;">
        <h2 style="color: #5fc4d4;">New Appointment Booking</h2>
        <p>You have received a new consultation request from your website.</p>
        
        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0; border: 1px solid #e2e8f0;">
          <h3 style="margin-top: 0; color: #0d1b2a;">Client Details</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0; border: 1px solid #e2e8f0;">
          <h3 style="margin-top: 0; color: #0d1b2a;">Project Details</h3>
          <p><strong>Service Requested:</strong> ${service}</p>
          <p><strong>Budget:</strong> ${budget || 'Not provided'}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${message || 'No additional details provided.'}</p>
        </div>

        <div style="background-color: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0; border: 1px solid #e2e8f0;">
          <h3 style="margin-top: 0; color: #0d1b2a;">Requested Schedule</h3>
          <p><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Meeting Type:</strong> ${meetingType}</p>
        </div>
      </div>
    `

    const resendResponse = await getResend().emails.send({
      from: 'Brixotec Website <onboarding@resend.dev>', // resend.dev is the default sandbox domain
      to: ['brixotec@gmail.com'], // Sent to the requested gmail address
      subject: `New Consultation Request from ${name}`,
      html: htmlContent,
      reply_to: email // So you can reply directly to the client
    })

    if (resendResponse.error) {
      console.error('Resend Error:', resendResponse.error)
      return NextResponse.json({ error: resendResponse.error.message }, { status: 400 })
    }

    // Proactively call Meta Conversions API (CAPI)
    const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID || '1027907386331511'
    const accessToken = process.env.META_GRAPH_ACCESS_TOKEN
    const testEventCode = process.env.META_TEST_EVENT_CODE

    if (accessToken) {
      try {
        const hashedEmail = sha256(email)
        const hashedPhone = hashPhone(phone)

        const nameParts = (name || '').trim().split(/\s+/)
        const firstName = nameParts[0] || ''
        const lastName = nameParts.slice(1).join(' ') || ''
        const hashedFirstName = sha256(firstName)
        const hashedLastName = sha256(lastName)

        const userAgent = request.headers.get('user-agent') || ''
        const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || ''
        const eventSourceUrl = request.headers.get('referer') || 'https://brixotec.com/appointment'

        const capiPayload = {
          data: [
            {
              event_name: 'Lead',
              event_time: Math.floor(Date.now() / 1000),
              event_source_url: eventSourceUrl,
              action_source: 'website',
              event_id: eventId || undefined,
              user_data: {
                em: hashedEmail ? [hashedEmail] : undefined,
                ph: hashedPhone ? [hashedPhone] : undefined,
                fn: hashedFirstName ? [hashedFirstName] : undefined,
                ln: hashedLastName ? [hashedLastName] : undefined,
                client_ip_address: ip || undefined,
                client_user_agent: userAgent || undefined,
              },
              custom_data: {
                content_name: service || 'Consultation',
                value: 0.00,
                currency: 'USD'
              }
            }
          ],
          ...(testEventCode ? { test_event_code: testEventCode } : {})
        }

        const capiResponse = await fetch(`https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(capiPayload)
        })

        if (!capiResponse.ok) {
          const capiError = await capiResponse.json()
          console.error('Meta CAPI Error:', capiError)
        } else {
          console.log('Meta CAPI Lead event sent successfully.')
        }
      } catch (capiErr) {
        console.error('Error dispatching Meta CAPI event:', capiErr)
      }
    } else {
      console.warn('Meta Graph access token missing; server-side tracking skipped.')
    }

    return NextResponse.json({ success: true, data: resendResponse.data })
  } catch (error) {
    console.error('Server Error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

// Trigger redeploy - Vercel latest build
