# LandLords Manual Test Cases

| Test Case ID | Module | Scenario | Steps | Expected Result | Priority | Status |
|---|---|---|---|---|---|---|
| LL-TC-001 | Homepage | Verify homepage loads successfully | Open `index.html` | Homepage should load with LandLords branding and hero section | High | Ready |
| LL-TC-002 | Homepage | Verify main heading is visible | Open homepage | Heading “Buy & Sell Land Directly in Gujarat” should be visible | High | Ready |
| LL-TC-003 | Navigation | Verify Login link opens login page | Click Login | User should navigate to `login.html` | High | Ready |
| LL-TC-004 | Navigation | Verify Sign Up link opens signup page | Click Sign Up | User should navigate to `signup.html` | High | Ready |
| LL-TC-005 | Login | Verify demo OTP section appears | Enter email/mobile and click Send OTP | OTP input section and demo message should appear | High | Ready |
| LL-TC-006 | Login | Verify OTP verification message | Enter OTP and click Verify OTP | Demo success message should appear | Medium | Ready |
| LL-TC-007 | Signup | Verify signup demo OTP flow | Fill signup fields and click Send OTP | OTP section and demo message should appear | High | Ready |
| LL-TC-008 | Admin Login | Verify admin login page loads | Open `admin-login.html` | Secure staff access UI should be visible | High | Ready |
| LL-TC-009 | Admin Dashboard | Verify admin dashboard layout | Open `admin-dashboard.html` | Sidebar, dashboard cards, and topbar should be visible | Medium | Ready |
| LL-TC-010 | Responsive | Verify mobile layout | Use Chrome DevTools mobile view | Navbar, hero, forms, and cards should not overlap | High | Ready |
| LL-TC-011 | UI | Verify buttons are readable and clickable | Check all major CTA buttons | Buttons should be visible, aligned, and clickable | Medium | Ready |
| LL-TC-012 | Negative | Verify empty login input behavior | Click Send OTP without input | App should not crash; validation can be improved in future version | Medium | Ready |

## Notes

The project is currently frontend/demo stage, so some test cases document expected improvements for future backend integration.
