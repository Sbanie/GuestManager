# Guest Management & RSVP System

A comprehensive web-based event management platform for the Good Men Foundation's 2025 events against GBVF (Gender-Based Violence and Femicide).

## Events Managed

1. **Business Unite Against GBVF Gala Dinner**
   - Date: November 28, 2025
   - Location: Johannesburg, South Africa
   - Capacity: 400 guests across 40 tables (10 seats per table)
   - Three tiers: Platinum (Tables 1-10), Gold (Tables 11-30), Silver (Tables 31-40)

2. **Men Unite Against GBVF March**
   - Date: November 29, 2025
   - Location: Soweto, Johannesburg, South Africa
   - Capacity: 5,000 participants
   - Participant types: Civil Society, Faith-Based, Student Groups, Amabutho, Corporate, Individual

## Features

### Public Features
- **Branded Landing Page**: Modern, gradient-based design showcasing both events with official GBVF brand colors
- **Event Images**: Display panelist photos, march imagery, and legacy project visuals
- **Unified RSVP Portal**: Single registration form for both events with smart conditional logic
- **Event Information**: Detailed information about dates, venues, and participation options
- **Legacy Project Showcase**: Highlights the 400 safety tracking devices initiative

### Admin Features
- **Dashboard**: Real-time statistics for both events with visual analytics
- **RSVP Management**: View, filter, and update guest registrations
- **Table Allocation**: Visual table management with automatic and manual assignment
- **Check-In System**: QR code-based attendance tracking for both events
- **Data Export**: CSV export functionality for reporting

### Security & Compliance
- **Role-Based Access Control**: Admin, Coordinator, Check-in Staff, Guest roles
- **POPIA Compliant**: Full data protection and audit trails
- **Row Level Security**: Database-level access controls
- **Secure Authentication**: Supabase Auth with email/password

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Build Tool**: Vite
- **Icons**: Lucide React

## Database Schema

### Core Tables
- `profiles` - User profiles with role-based permissions
- `events` - Event master data
- `tiers` - Gala dinner tier configurations
- `tables` - Table allocation for gala dinner
- `rsvps` - Guest registrations with QR codes
- `table_assignments` - Guest-to-table mappings
- `check_ins` - Attendance tracking
- `communications` - Email/WhatsApp logs
- `audit_logs` - System activity tracking

## Getting Started

### Prerequisites
- Node.js 18+ installed
- Supabase project configured

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
The `.env` file is already configured with Supabase credentials.

3. **Configure Event Images** (Important):
   - See [IMAGE_MANAGEMENT.md](./IMAGE_MANAGEMENT.md) for detailed instructions
   - Update image URLs in `src/lib/images.ts`
   - Replace placeholder images with actual event photos

4. Run the development server:
```bash
npm run dev
```

5. Build for production:
```bash
npm run build
```

## Usage

### For Guests

1. Visit the landing page
2. Click "Register Your RSVP"
3. Fill out the registration form:
   - Select which event(s) to attend
   - Choose gala tier (if attending dinner)
   - Select march role (if attending march)
   - Provide dietary requirements
4. Receive confirmation email with QR code

### For Admins

1. Click "Admin" in the top-right corner
2. Sign in with admin credentials
3. Access the dashboard to view statistics
4. Manage RSVPs, assign tables, and check in guests

## User Roles

### Admin
- Full system access
- Manage all RSVPs, tables, and settings
- View audit logs
- Export data

### Coordinator
- Manage RSVPs and table assignments
- View communications
- Update guest information

### Check-in Staff
- Scan QR codes
- Check in guests
- View guest information

### Guest
- Register for events
- View own RSVP status

## Key Workflows

### RSVP Registration
1. Guest fills out unified form
2. System generates unique QR code
3. Data saved to database with status 'confirmed'
4. Confirmation logged in communications table

### Table Assignment
1. Coordinators view unassigned gala guests
2. Auto-assign distributes guests by tier
3. Manual override available for special requests
4. Capacity tracking prevents overbooking

### Event Check-In
1. Check-in staff scans/enters QR code
2. System validates guest and event
3. Check-in recorded with timestamp
4. Guest information displayed for verification

## Reports & Analytics

### Dashboard Metrics
- Total RSVPs
- Confirmed vs Pending
- Gala attendees by tier
- March participant count
- Both events attendance

### Export Options
- CSV export of all RSVPs
- Includes full guest details
- QR codes for manual lookup
- Filterable by event/status

## Sponsors

- SPAR
- McDonald's
- Brand SA
- Anglo American
- ACSA
- Huawei

## Data Protection

This system is fully POPIA compliant with:
- Encrypted data storage
- Role-based access controls
- Audit trail logging
- Secure authentication
- Data export capabilities

## Support

For technical support or questions about the system, contact the Good Men Foundation IT team.

---

**Good Men Foundation** - Leading With Humanity to End GBVF
