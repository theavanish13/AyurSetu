// AyurSetu HTML Email Templating Engine (AYU-BE-009-02)
// Standard: Responsive HTML + plain-text fallback with authentic Ayurvedic branding and statutory footers.

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

/**
 * Base layout wrapping email content with AyurSetu header, styles, and statutory footer.
 */
function wrapBaseLayout(title: string, bodyContent: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #f8fafc;
      margin: 0;
      padding: 0;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      max-width: 600px;
      margin: 30px auto;
      background: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #1b4332 0%, #2d6a4f 100%);
      padding: 24px 32px;
      text-align: center;
      color: #ffffff;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      letter-spacing: 0.5px;
    }
    .header p {
      margin: 6px 0 0 0;
      font-size: 13px;
      color: #d8f3dc;
      letter-spacing: 0.2px;
    }
    .content {
      padding: 32px;
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 9999px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .badge-urgent {
      background-color: #fee2e2;
      color: #991b1b;
    }
    .badge-success {
      background-color: #dcfce7;
      color: #166534;
    }
    .otp-box {
      background-color: #f1f5f9;
      border: 2px dashed #cbd5e1;
      border-radius: 8px;
      text-align: center;
      padding: 20px;
      margin: 24px 0;
    }
    .otp-code {
      font-size: 36px;
      font-weight: 800;
      letter-spacing: 8px;
      color: #1b4332;
      font-family: monospace;
    }
    .btn {
      display: inline-block;
      background-color: #1b4332;
      color: #ffffff !important;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: 6px;
      font-weight: 600;
      font-size: 15px;
      margin-top: 20px;
    }
    .footer {
      background-color: #f8fafc;
      padding: 24px 32px;
      border-top: 1px solid #e2e8f0;
      font-size: 11px;
      color: #64748b;
      line-height: 1.6;
    }
    .footer strong {
      color: #334155;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>AyurSetu आयुर्वेद सेतु</h1>
      <p>National AYUSH Regulatory & B2B Wholesale Commerce Platform</p>
    </div>
    <div class="content">
      ${bodyContent}
    </div>
    <div class="footer">
      <p><strong>Statutory Compliance Notice:</strong> AyurSetu operates in strict adherence to the Drugs & Cosmetics Act, 1940, Rule 158B, and Schedule T Good Manufacturing Practices (GMP). Governed by Ministry of AYUSH, Government of India.</p>
      <p>If you did not initiate this request, please immediately contact the AyurSetu Security & Compliance Cell at <a href="mailto:security@ayursetu.gov.in" style="color: #1b4332;">security@ayursetu.gov.in</a>.</p>
    </div>
  </div>
</body>
</html>`;
}

/**
 * 1. Render OTP Verification Email
 */
export function renderOtpEmail(vars: {
  otp: string | number;
  recipientName?: string;
}): RenderedEmail {
  const name = vars.recipientName || 'Valued User';
  const subject = `Your AyurSetu Verification OTP: ${vars.otp}`;

  const body = `
    <h2>Secure Login Verification</h2>
    <p>Namaste <strong>${name}</strong>,</p>
    <p>Please enter the one-time verification code below to authenticate your identity on the AyurSetu platform:</p>
    <div class="otp-box">
      <div class="otp-code">${vars.otp}</div>
      <p style="margin: 8px 0 0 0; font-size: 12px; color: #64748b;">Valid for 10 minutes. Strictly confidential.</p>
    </div>
    <p style="color: #64748b; font-size: 13px;">Security Advisory: Never share this OTP with anyone, including AyurSetu customer support officers.</p>
  `;

  const text = `Namaste ${name},\n\nYour AyurSetu verification code is: ${vars.otp}\nThis code is valid for 10 minutes.\n\nNever share your OTP with anyone.\nAyurSetu Team`;

  return {
    subject,
    html: wrapBaseLayout(subject, body),
    text,
  };
}

/**
 * 2. Render Form 25D Statutory Expiry Warning Email (Rule 158B)
 */
export function renderForm25DExpiryEmail(vars: {
  licenseNumber: string;
  daysRemaining: number;
  expiryDate: string;
  organizationName: string;
  actionUrl?: string;
}): RenderedEmail {
  const isUrgent = vars.daysRemaining <= 15;
  const badgeClass = isUrgent ? 'badge-urgent' : 'badge-success';
  const badgeText = isUrgent ? `URGENT NOTICE – ${vars.daysRemaining} DAYS REMAINING` : `${vars.daysRemaining} DAYS REMAINING`;
  const subject = `[STATUTORY NOTICE] AYUSH Manufacturing License Form 25D Expiring in ${vars.daysRemaining} Days`;

  const body = `
    <span class="badge ${badgeClass}">${badgeText}</span>
    <h2 style="margin-top: 16px;">Statutory License Expiry Warning</h2>
    <p>Attn: <strong>${vars.organizationName}</strong> Compliance Desk,</p>
    <p>Pursuant to <strong>Rule 158B of the Drugs and Cosmetics Rules, 1945</strong>, your Ayurvedic Manufacturing License (Form 25D) recorded on AyurSetu is approaching its validity expiration:</p>
    
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
      <tr>
        <td style="padding: 12px 16px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">License Number:</td>
        <td style="padding: 12px 16px; font-weight: 700; color: #1e293b; border-bottom: 1px solid #e2e8f0;">${vars.licenseNumber}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-weight: 600; color: #475569; border-bottom: 1px solid #e2e8f0;">Statutory Expiry Date:</td>
        <td style="padding: 12px 16px; font-weight: 700; color: #b91c1c; border-bottom: 1px solid #e2e8f0;">${vars.expiryDate}</td>
      </tr>
      <tr>
        <td style="padding: 12px 16px; font-weight: 600; color: #475569;">Time to Suspension:</td>
        <td style="padding: 12px 16px; font-weight: 700; color: #1e293b;">${vars.daysRemaining} Calendar Days</td>
      </tr>
    </table>

    <p style="color: #991b1b; font-weight: 600;">Failure to upload a renewed state licensing endorsement before the expiry date will result in immediate marketplace catalog delisting under Section 33EEC.</p>
    
    <a href="${vars.actionUrl || 'https://ayursetu.gov.in/portal/compliance/licenses'}" class="btn">Upload License Renewal Endorsement</a>
  `;

  const text = `STATUTORY NOTICE: Form 25D License Expiring\n\nOrganization: ${vars.organizationName}\nLicense: ${vars.licenseNumber}\nExpiry Date: ${vars.expiryDate}\nDays Remaining: ${vars.daysRemaining}\n\nPlease upload your renewed license to prevent product delisting from AyurSetu.`;

  return {
    subject,
    html: wrapBaseLayout(subject, body),
    text,
  };
}

/**
 * 3. Render Order Confirmation Email
 */
export function renderOrderConfirmationEmail(vars: {
  orderNumber: string;
  grandTotal: string | number;
  customerName?: string;
  shippingAddress?: string;
  trackingUrl?: string;
}): RenderedEmail {
  const name = vars.customerName || 'Valued Patron';
  const subject = `Order Confirmed #${vars.orderNumber} – AyurSetu`;

  const body = `
    <span class="badge badge-success">ORDER PLACED & SECURED</span>
    <h2 style="margin-top: 16px;">Thank You for Your Order</h2>
    <p>Namaste <strong>${name}</strong>,</p>
    <p>Your Ayurvedic order has been verified and confirmed. Every product in this order includes certified NABL laboratory batch testing certificates verifying purity and freedom from heavy metals.</p>
    
    <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; margin: 20px 0;">
      <p style="margin: 0; font-size: 14px;"><strong>Order Number:</strong> ${vars.orderNumber}</p>
      <p style="margin: 8px 0 0 0; font-size: 16px; color: #1b4332;"><strong>Total Amount:</strong> INR ${vars.grandTotal}</p>
      ${vars.shippingAddress ? `<p style="margin: 8px 0 0 0; font-size: 13px; color: #64748b;"><strong>Delivery to:</strong> ${vars.shippingAddress}</p>` : ''}
    </div>

    <a href="${vars.trackingUrl || `https://ayursetu.gov.in/portal/orders/${vars.orderNumber}`}" class="btn">Track 5-Stage Live Dispatch</a>
  `;

  const text = `Namaste ${name},\n\nYour order #${vars.orderNumber} is confirmed!\nTotal: INR ${vars.grandTotal}\n\nTrack your order: ${vars.trackingUrl || `https://ayursetu.gov.in/portal/orders/${vars.orderNumber}`}\n\nAyurSetu Platform`;

  return {
    subject,
    html: wrapBaseLayout(subject, body),
    text,
  };
}

/**
 * 4. Render Regulatory Status Update Email
 */
export function renderRegulatoryStatusEmail(vars: {
  caseId: string;
  serviceName: string;
  stage: string;
  actionRequired?: string;
  consultantName?: string;
}): RenderedEmail {
  const subject = `Regulatory Milestone Update: Case #${vars.caseId} [${vars.stage}]`;

  const body = `
    <span class="badge badge-success">CASE MILESTONE REACHED</span>
    <h2 style="margin-top: 16px;">Regulatory Filing Progression</h2>
    <p>Your regulatory consultancy case <strong>#${vars.caseId}</strong> (${vars.serviceName}) has transitioned to a new statutory milestone:</p>
    
    <div style="background: #f8fafc; border-left: 4px solid #1b4332; padding: 16px; margin: 20px 0;">
      <p style="margin: 0; font-size: 16px; font-weight: 700; color: #1b4332;">Current Stage: ${vars.stage}</p>
      ${vars.consultantName ? `<p style="margin: 6px 0 0 0; font-size: 13px; color: #475569;">Assigned AYUSH Consultant: ${vars.consultantName}</p>` : ''}
      ${vars.actionRequired ? `<p style="margin: 8px 0 0 0; font-size: 13px; color: #b91c1c;"><strong>Required Action:</strong> ${vars.actionRequired}</p>` : ''}
    </div>

    <a href="https://ayursetu.gov.in/portal/regulatory/cases/${vars.caseId}" class="btn">Open Split-Screen Regulatory Desk</a>
  `;

  const text = `Regulatory Case Update #${vars.caseId}\nService: ${vars.serviceName}\nCurrent Stage: ${vars.stage}\nAction: ${vars.actionRequired || 'None'}\n\nVisit your portal to view details.`;

  return {
    subject,
    html: wrapBaseLayout(subject, body),
    text,
  };
}

