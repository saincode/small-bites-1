<!-- 
    CUSTOMIZATION GUIDE - Online Dentist Appointment Portal
    Quick reference for making common changes
-->

# QUICK CUSTOMIZATION GUIDE

## 1. UPDATE CLINIC INFORMATION

### Clinic Name & Branding
File: `index.html`
Location: Navigation Bar (top of page)

```html
<!-- Find this line and update -->
<a class="navbar-brand fw-bold text-primary" href="#home">
    <i class="fas fa-tooth"></i> Small Bites Dental  <!-- Change this -->
</a>
```

### Phone Number
Find and replace in multiple locations:
- Navigation area
- Contact section
- Footer

Search for: `+919876543210`
Replace with: `Your Phone Number`

Example:
```html
<a href="tel:+919876543210">+91 98765 43210</a>
```

### Email Address
Find and replace in multiple locations:
- Contact section
- Footer

Search for: `info@smallbites.in`
Replace with: `your-email@yourwebsite.com`

Example:
```html
<a href="mailto:info@smallbites.in">info@smallbites.in</a>
```

### Location/Address
File: `index.html`
Location: Contact Section

```html
<p class="text-muted">Bangalore, India</p>  <!-- Update this -->
```

---

## 2. CHANGE COLORS

File: `styles.css`
Location: Top of file (CSS Variables)

```css
:root {
    --primary-color: #007bff;           /* Main color (blue) */
    --secondary-color: #0dcaf0;         /* Accent color (cyan) */
    --success-color: #198754;           /* Success color (green) */
    --danger-color: #dc3545;            /* Error color (red) */
    --text-dark: #2c3e50;               /* Text color (dark) */
    --light-bg: #f8f9fa;                /* Background (light gray) */
}
```

### Color Suggestions for Medical/Healthcare
- Primary: `#007bff` (Blue - Trust)
- Primary Alt: `#00a65a` (Green - Health)
- Primary Alt: `#0c5460` (Teal - Professional)
- Accent: `#17a2b8` (Cyan - Modern)

### How Colors Are Used
- **--primary-color**: Buttons, links, icons, badges
- **--secondary-color**: Accents, gradients
- **--success-color**: Success messages, checkmarks
- **--danger-color**: Error messages, alerts
- **--text-dark**: Main text content
- **--light-bg**: Section backgrounds

### Quick Color Change Example
To change primary blue to medical green:

```css
:root {
    --primary-color: #00a65a;  /* Changed from #007bff */
}
```

All buttons, links, and branded elements will automatically update!

---

## 3. MODIFY FORM FIELDS

File: `index.html`
Location: Appointment Booking Section

### Current Form Fields
1. Full Name
2. Email Address
3. Phone Number
4. Preferred Date
5. Preferred Time
6. Nature of Concern
7. Terms Checkbox

### Add a New Field

Example: Adding a "How did you hear about us?" dropdown

```html
<!-- Add this after the phone field -->
<div class="mb-4">
    <label for="referralSource" class="form-label fw-500">How did you hear about us?</label>
    <select class="form-select form-select-lg" id="referralSource" required>
        <option value="">Select an option</option>
        <option value="google">Google Search</option>
        <option value="social">Social Media</option>
        <option value="friend">Friend Recommendation</option>
        <option value="other">Other</option>
    </select>
    <div class="invalid-feedback">Please select an option.</div>
</div>
```

### Remove a Field

Find the field in the form and delete the entire `<div class="mb-4">` block.

Example: To remove Time field, delete:

```html
<div class="col-md-6 mb-4">
    <label for="appointmentTime" class="form-label fw-500">Preferred Time</label>
    <!-- ... -->
</div>
```

### Change Field Label

Find the label text in the form field and update:

```html
<label for="phone" class="form-label fw-500">Phone Number</label>
<!-- Change to: -->
<label for="phone" class="form-label fw-500">Mobile Number</label>
```

### Change Placeholder Text

```html
<input type="text" placeholder="Enter your full name" />
<!-- Change to: -->
<input type="text" placeholder="What is your name?" />
```

---

## 4. CHANGE TYPOGRAPHY & FONTS

File: `styles.css`
Location: Search for "font-family"

### Current Fonts
- Headings: `'Poppins'` (bold, modern)
- Body Text: `'Inter'` (clean, readable)

### Change Font

Option 1: Use a different Google Font

In `index.html`, find:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Replace with (example with Roboto):
```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
```

In `styles.css`, update:
```css
body {
    font-family: 'Roboto', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
    font-family: 'Roboto', sans-serif;
}
```

### Available Google Fonts for Healthcare
- Roboto (Modern, professional)
- Lato (Friendly, approachable)
- Ubuntu (Technical, clean)
- Source Sans Pro (Classic, trustworthy)
- Nunito (Soft, welcoming)

Visit: https://fonts.google.com to browse more options

---

## 5. ADD OR MODIFY SECTIONS

### Example: Add a "Testimonials" Section

File: `index.html`

1. Find the Services Section
2. Copy the entire Services Section block (from `<section>` to `</section>`)
3. Paste after the Services Section
4. Modify as follows:

```html
<!-- Testimonials Section -->
<section class="testimonials-section py-5">
    <div class="container">
        <h2 class="section-title mb-5">What Our Patients Say</h2>
        <div class="row g-4">
            <div class="col-md-6 col-lg-4">
                <div class="service-card">  <!-- Reuse card styling -->
                    <p class="text-muted mb-3">"Great experience with online consultation. Very professional!"</p>
                    <p class="fw-bold">- Ramesh K.</p>
                </div>
            </div>
            <!-- Repeat for more testimonials -->
        </div>
    </div>
</section>
```

---

## 6. UPDATE SERVICE OFFERINGS

File: `index.html`
Location: Services Section

Current services:
1. Dental Consultation
2. Prescription & Treatment Plan
3. Oral Health Guidance

To modify:

```html
<div class="col-md-6 col-lg-4">
    <div class="service-card">
        <div class="service-icon">
            <i class="fas fa-comments"></i>  <!-- Change icon -->
        </div>
        <h5 class="fw-bold mb-3">Service Name</h5>  <!-- Change title -->
        <p class="text-muted">Service description...</p>  <!-- Change description -->
    </div>
</div>
```

### Find Icons
Visit: https://fontawesome.com/search?q=&type=free

Common medical icons:
- `fa-stethoscope` (Checkup)
- `fa-pills` (Medication)
- `fa-heart` (Health)
- `fa-tooth` (Dental)
- `fa-microscope` (Lab tests)
- `fa-syringe` (Injection)

---

## 7. MODIFY SPACING & PADDING

File: `styles.css`

### Section Spacing
```css
.appointment-section {
    padding: 80px 0;  /* Change 80px to desired value */
}
```

- `80px` = Large section spacing (desktop)
- `60px` = Medium section spacing
- `40px` = Small section spacing

### Card Padding
```css
.feature-card {
    padding: 2rem;  /* Change 2rem to desired value */
}
```

- `1rem` = 16px (small padding)
- `1.5rem` = 24px (medium padding)
- `2rem` = 32px (large padding)
- `2.5rem` = 40px (extra large padding)

### Gap Between Cards
```css
<div class="row g-4">  <!-- g-4 controls gap -->
```

- `g-1` = Small gap
- `g-2` = Medium gap
- `g-3` = Large gap
- `g-4` = Extra large gap
- `g-5` = Huge gap

---

## 8. MODIFY HERO SECTION

File: `index.html`
Location: Hero Section

```html
<h1 class="display-5 fw-bold mb-4 text-dark">
    Professional Dental Care at Your Convenience  <!-- Change headline -->
</h1>
<p class="lead text-muted mb-4">
    Schedule your online dentist appointment... <!-- Change subheading -->
</p>
```

### Change Hero Background

File: `styles.css`
Find: `.hero-section`

```css
.hero-section {
    background: linear-gradient(135deg, #f5f7fa 0%, #e9f0f7 100%);
    /* Change gradient colors above */
}
```

Example gradients:
```css
/* Green Medical */
background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);

/* Blue Professional */
background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%);

/* Teal Modern */
background: linear-gradient(135deg, #e0f2f1 0%, #b2dfdb 100%);
```

---

## 9. CONNECT FORM TO BACKEND

File: `script.js`
Location: `handleFormSubmission()` function

Currently, form logs to console. To send data:

```javascript
function handleFormSubmission() {
    const appointmentForm = document.getElementById('appointmentForm');
    const successMessage = document.getElementById('successMessage');

    // Get form data
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        appointmentDate: document.getElementById('appointmentDate').value,
        appointmentTime: document.getElementById('appointmentTime').value,
        concern: document.getElementById('concern').value
    };

    // MODIFY THIS SECTION TO SEND TO YOUR BACKEND:
    fetch('https://your-backend.com/api/appointments', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
        successMessage.classList.remove('d-none');
        appointmentForm.classList.add('d-none');
    })
    .catch((error) => {
        console.error('Error:', error);
        alert('Error submitting form. Please try again.');
    });
}
```

---

## 10. DEPLOY WEBSITE

### Option 1: Netlify (Free & Easy)

1. Push your files to GitHub
2. Go to netlify.com
3. Connect GitHub repository
4. Deploy in 3 clicks!

### Option 2: Vercel (Free)

1. Push your files to GitHub
2. Go to vercel.com
3. Import project
4. Deploy automatically

### Option 3: Your Own Server

1. Upload all three files (index.html, styles.css, script.js) to your server
2. Make sure all files are in the root directory
3. Visit your domain

### Option 4: Email Hosting

If using email-based form submissions, consider services like:
- Formspree.io (Free form backend)
- Basin.io (Form submissions)
- Getform.io (Form management)

---

## COMMON ISSUES & FIXES

### Issue: Styles not loading
**Solution**: Check file paths. Ensure `styles.css` and `script.js` are in the same folder as `index.html`

### Issue: Form not validating
**Solution**: Make sure `script.js` is loaded. Check browser console for errors.

### Issue: Mobile menu not closing
**Solution**: This is a Bootstrap behavior. Use JavaScript in script.js to auto-close navbar on link click (already implemented).

### Issue: Colors not changing
**Solution**: Clear browser cache (Ctrl+Shift+Delete) and reload the page.

### Issue: Icons not showing
**Solution**: Ensure Font Awesome CDN link is active and has internet connection.

---

## FILE LOCATIONS QUICK REFERENCE

| What to Change | File | Location |
|---|---|---|
| Clinic name | index.html | Navigation bar (top) |
| Phone/Email | index.html | Multiple - search in file |
| Colors | styles.css | `:root` variables (top) |
| Form fields | index.html | Appointment section |
| Fonts | styles.css | body & h1-h6 rules |
| Spacing | styles.css | `.section`, `.card` rules |
| Form submission | script.js | `handleFormSubmission()` |
| Hero text | index.html | Hero section |
| Services | index.html | Services section |

---

**Remember**: Always backup original files before making changes!
Save as `index_backup.html` just in case.
