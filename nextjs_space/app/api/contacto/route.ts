import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const data = await request?.json?.() ?? {}
    const name = data?.name ?? ''
    const email = data?.email ?? ''
    const phone = data?.phone ?? ''
    const service = data?.service ?? ''
    const message = data?.message ?? ''

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: 'Nombre, email y mensaje son obligatorios.' },
        { status: 400 }
      )
    }

    // Save to database
    await prisma.contactSubmission.create({
      data: { name, email, phone, service, message },
    })

    // Send email notification
    const htmlBody = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #faf5fb; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #561269, #7d3f91); padding: 30px; text-align: center;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Beautiful Massages</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Nuevo mensaje del formulario de contacto</p>
        </div>
        <div style="padding: 30px;">
          <div style="background: white; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #561269; font-weight: 600; width: 120px;">Nombre:</td>
                <td style="padding: 8px 0;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #561269; font-weight: 600;">Email:</td>
                <td style="padding: 8px 0;"><a href="mailto:${email}" style="color: #561269;">${email}</a></td>
              </tr>
              ${phone ? `<tr><td style="padding: 8px 0; color: #561269; font-weight: 600;">Teléfono:</td><td style="padding: 8px 0;"><a href="tel:${phone}" style="color: #561269;">${phone}</a></td></tr>` : ''}
              ${service ? `<tr><td style="padding: 8px 0; color: #561269; font-weight: 600;">Servicio:</td><td style="padding: 8px 0;">${service}</td></tr>` : ''}
            </table>
          </div>
          <div style="background: white; border-radius: 8px; padding: 20px; border-left: 4px solid #561269;">
            <p style="color: #561269; font-weight: 600; margin: 0 0 8px;">Mensaje:</p>
            <p style="margin: 0; line-height: 1.6; color: #444;">${message}</p>
          </div>
          <p style="color: #999; font-size: 12px; margin-top: 20px; text-align: center;">
            Enviado desde beautifulmassages.es
          </p>
        </div>
      </div>
    `

    const appUrl = process.env.NEXTAUTH_URL ?? ''
    let appName = 'Beautiful Massages'
    try {
      appName = appUrl ? new URL(appUrl)?.hostname?.split?.('.')?.[0] ?? 'Beautiful Massages' : 'Beautiful Massages'
    } catch (_e: any) {
      // keep default
    }

    try {
      const emailRes = await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY ?? '',
          app_id: process.env.WEB_APP_ID ?? '',
          notification_id: process.env.NOTIF_ID_FORMULARIO_DE_CONTACTO ?? '',
          subject: `Nuevo mensaje de ${name} - Beautiful Massages`,
          body: htmlBody,
          is_html: true,
          recipient_email: 'caroycarla@gmail.com',
          reply_to: email,
          sender_email: appUrl ? `noreply@${new URL(appUrl)?.hostname}` : 'noreply@beautifulmassages.es',
          sender_alias: 'Beautiful Massages',
        }),
      })
      const emailResult = await emailRes?.json?.() ?? {}
      if (!emailResult?.success && !emailResult?.notification_disabled) {
        console.error('Email send failed:', emailResult)
      }
    } catch (emailErr: any) {
      console.error('Email notification error:', emailErr)
    }

    return NextResponse.json({ success: true, message: 'Mensaje enviado correctamente.' })
  } catch (error: any) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { success: false, message: 'Error al procesar el mensaje.' },
      { status: 500 }
    )
  }
}
