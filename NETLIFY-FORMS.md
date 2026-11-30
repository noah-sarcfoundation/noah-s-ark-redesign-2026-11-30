# Contact form launch checklist

The Contact page now submits to Netlify Forms instead of opening the visitor’s email app. No API key is required.

1. In your Netlify site's **Forms** area, enable **form detection**.
2. Deploy the updated site. Ensure `public/netlify-contact.html` is included in the deployed static files; Netlify scans this file to register the `contact` form.
3. Confirm a form named **contact** appears in Netlify's Forms area.
4. Configure a **form submission email notification** for `contactus@noahsarcfoundation.org`, or the foundation's preferred recipient. Notifications are not automatically enabled by the website code.
5. Submit a test from the deployed Contact page. Confirm both the stored submission in Netlify and the email arriving in the recipient's inbox. Check spam folders if needed.

Submissions are stored in Netlify Forms, providing a copy even if notification delivery fails. Netlify applies its own submission processing and spam filtering; the site also includes a honeypot field.

Lovable and localhost previews cannot deliver through Netlify Forms and show a clear message rather than a false success. Validation and submission/error handling are tested locally; real storage and notification delivery remain unverified until the Netlify test above.

This change prepares the form, not the project's entire Netlify hosting configuration. The deployment must still serve the TanStack Start app and its static files correctly.