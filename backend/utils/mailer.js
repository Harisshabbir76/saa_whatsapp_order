// Using SendGrid
const sgMail = require('@sendgrid/mail');
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendEmail(to, subject, html) {
  return sgMail.send({
    to,
    from: process.env.EMAIL_FROM,
    subject,
    html
  });
}

module.exports = { sendEmail };
