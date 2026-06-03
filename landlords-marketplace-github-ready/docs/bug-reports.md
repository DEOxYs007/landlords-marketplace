# LandLords Sample Bug Reports

These bug reports are written as QA portfolio examples based on frontend testing areas. They can be used to demonstrate bug reporting format.

## BUG-001: Login allows OTP demo without required input validation

**Module:** Login  
**Severity:** Medium  
**Priority:** High  
**Status:** Open / Improvement  

### Steps to Reproduce

1. Open `login.html`.
2. Leave the mobile/email field empty.
3. Click **Send OTP**.

### Expected Result

System should show a validation message such as “Please enter mobile number or email.”

### Actual Result

Demo OTP message appears without checking whether the field is empty.

### Recommendation

Add frontend validation before showing OTP section.

---

## BUG-002: Admin login button has demo UI only and no validation feedback

**Module:** Admin Login  
**Severity:** Medium  
**Priority:** Medium  
**Status:** Open / Backend Pending  

### Steps to Reproduce

1. Open `admin-login.html`.
2. Leave admin email and password/OTP fields empty.
3. Click **Login to Admin**.

### Expected Result

System should validate required fields and show clear error messages.

### Actual Result

The button is UI-only in the frontend demo stage.

### Recommendation

Add form validation and connect secure backend authentication before production use.

---

## BUG-003: Search card is static and not connected to real listing results

**Module:** Homepage Search  
**Severity:** Low  
**Priority:** Medium  
**Status:** Known Limitation  

### Steps to Reproduce

1. Open `index.html`.
2. Try using city/village chips or search fields.

### Expected Result

Search should filter or redirect to relevant land listings.

### Actual Result

Search UI is static in current frontend stage.

### Recommendation

Connect search inputs to listing data after backend/database integration.

---

## BUG-004: Missing real user role separation for buyer, seller, and admin

**Module:** User Role Flow  
**Severity:** High  
**Priority:** High  
**Status:** Future Development  

### Expected Result

Buyer, seller/owner, and admin should have separate permissions and dashboards.

### Actual Result

Current frontend shows demo pages only.

### Recommendation

Implement role-based access control and test permissions after backend integration.
