// AyurSetu HTML Email Templating Engine Spec (AYU-BE-009-02)

import {
  renderOtpEmail,
  renderForm25DExpiryEmail,
  renderOrderConfirmationEmail,
  renderRegulatoryStatusEmail,
} from '../templates/email-templates';

describe('Email Templates Engine (AYU-BE-009-02)', () => {
  describe('renderOtpEmail()', () => {
    it('renders OTP email with 6-digit code box and security advisory', () => {
      const result = renderOtpEmail({
        otp: 582194,
        recipientName: 'Dr. Charaka',
      });

      expect(result.subject).toContain('582194');
      expect(result.html).toContain('582194');
      expect(result.html).toContain('Dr. Charaka');
      expect(result.html).toContain('Valid for 10 minutes');
      expect(result.html).toContain('Drugs & Cosmetics Act, 1940');
      expect(result.text).toContain('582194');
    });
  });

  describe('renderForm25DExpiryEmail()', () => {
    it('renders statutory expiry notice with Rule 158B reference and urgent badge for <=15 days', () => {
      const result = renderForm25DExpiryEmail({
        licenseNumber: 'AYU/DL-1049-M',
        daysRemaining: 14,
        expiryDate: '2026-11-14',
        organizationName: 'Vedic Ayurveda Pharma Ltd',
      });

      expect(result.subject).toContain('Expiring in 14 Days');
      expect(result.html).toContain('badge-urgent');
      expect(result.html).toContain('AYU/DL-1049-M');
      expect(result.html).toContain('Rule 158B of the Drugs and Cosmetics Rules, 1945');
      expect(result.html).toContain('Section 33EEC');
      expect(result.text).toContain('AYU/DL-1049-M');
    });

    it('renders normal warning notice for >15 days remaining', () => {
      const result = renderForm25DExpiryEmail({
        licenseNumber: 'AYU/DL-1049-M',
        daysRemaining: 29,
        expiryDate: '2026-11-29',
        organizationName: 'Vedic Ayurveda Pharma Ltd',
      });

      expect(result.html).toContain('badge-success');
      expect(result.html).toContain('29 Calendar Days');
    });
  });

  describe('renderOrderConfirmationEmail()', () => {
    it('renders order confirmation with NABL purity assurance and tracking button', () => {
      const result = renderOrderConfirmationEmail({
        orderNumber: 'ORD-2026-1042',
        grandTotal: '2,450.00',
        customerName: 'Pooja Verma',
        shippingAddress: '12-A Heritage Nagar, Jaipur, Rajasthan',
      });

      expect(result.subject).toContain('ORD-2026-1042');
      expect(result.html).toContain('ORD-2026-1042');
      expect(result.html).toContain('INR 2,450.00');
      expect(result.html).toContain('NABL laboratory batch testing certificates');
      expect(result.html).toContain('12-A Heritage Nagar, Jaipur');
      expect(result.text).toContain('ORD-2026-1042');
    });
  });

  describe('renderRegulatoryStatusEmail()', () => {
    it('renders regulatory case transition with consultant notes and portal button', () => {
      const result = renderRegulatoryStatusEmail({
        caseId: 'CASE-7701',
        serviceName: 'Ayush Classical Formulation License',
        stage: 'STATUTORY_FILING',
        actionRequired: 'Submit notarized Schedule T compliance affidavit',
        consultantName: 'Adv. R. K. Shastri',
      });

      expect(result.subject).toContain('CASE-7701');
      expect(result.html).toContain('CASE-7701');
      expect(result.html).toContain('STATUTORY_FILING');
      expect(result.html).toContain('Adv. R. K. Shastri');
      expect(result.html).toContain('Submit notarized Schedule T compliance affidavit');
    });
  });
});

