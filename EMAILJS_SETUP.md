# EmailJS Setup Instructions

To enable the contact form functionality, you need to configure EmailJS. Follow these steps:

## 1. Create an EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/) and sign up for a free account
2. Verify your email address

## 2. Create an Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup instructions
5. Copy your **Service ID**

## 3. Create an Email Template

1. Go to "Email Templates" in the dashboard
2. Click "Create New Template"
3. Use these variables in your template:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{message}}` - Message content
4. Save the template and copy your **Template ID**

## 4. Get Your Public Key

1. Go to "Account" → "General"
2. Copy your **Public Key**

## 5. Update the Code

Open `src/components/ContactSection.tsx` and replace these values on line 25-29:

```typescript
await emailjs.send(
  'YOUR_SERVICE_ID',    // Replace with your Service ID
  'YOUR_TEMPLATE_ID',   // Replace with your Template ID
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
  },
  'YOUR_PUBLIC_KEY'     // Replace with your Public Key
);
```

## Example Configuration

```typescript
await emailjs.send(
  'service_abc123',
  'template_xyz789',
  {
    from_name: formData.name,
    from_email: formData.email,
    message: formData.message,
  },
  'user_def456'
);
```

That's it! Your contact form will now send emails through EmailJS.
