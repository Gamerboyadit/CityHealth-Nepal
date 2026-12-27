# CityHealth Nepal — Multi-hospital patient access platform

A GitHub Pages-compatible frontend and Supabase-backed application starter. The first verified facility profile is Lumbini Provincial Hospital, Butwal. The architecture supports additional participating facilities after verification and onboarding.

## What is included

- Login-only first screen; dashboard is protected by Supabase authentication.
- Patient account registration and email-verification flow.
- Patient dashboard with prominent **Report a problem** action.
- Separate pages for problem reports, appointments, hospitals, doctors, services, complaints and profile.
- Multi-hospital facility model; facility choices are loaded from the database. Lumbini Provincial Hospital is preloaded from its official website; additional verified facilities can be added to the `facilities` table after onboarding.
- Patient complaints and appointment requests stored in Supabase when configured.
- Row Level Security policies restrict patients to their own records.
- Links to official hospital and Nepal government facility/digital-health resources.
- Responsive desktop and mobile layouts.

## Verified information used

### Lumbini Provincial Hospital
Official website: https://lphospital.lumbini.gov.np/en/

Official hospital contact details published on the website:
- Administration: 071-532248
- 24-hour help centre: 071-535201
- Emergency: 071-534010
- Email: lzhospital@gmail.com

Official hospital profile: https://lphospital.lumbini.gov.np/en/pages/aboutus
Official suggestions / complaints page: https://lphospital.lumbini.gov.np/en/message

### Government of Nepal resources
- National Health Facility Registry: https://nhfr.mohp.gov.np/
- Registry search: https://nhfr.mohp.gov.np/search
- Digital Health Nepal: https://digitalhealth.gov.np/
- Digital Health Platform overview: https://digitalhealth.mohp.gov.np/digital-health-platform/
- Electronic Health Records overview: https://digitalhealth.mohp.gov.np/electronic-health-records-2-0/

A facility listed in the National Health Facility Registry is not automatically a CityHealth partner. Confirm participation with each hospital before enabling transactions.

## Important: connect the backend before use

The project includes real Supabase authentication and database calls, but it will not work until you create and configure your own Supabase project.

1. Create a Supabase project at https://supabase.com/.
2. In Supabase, open **Project Settings → API**.
3. Copy the Project URL and anon/public key.
4. Edit `config.js` and replace the two placeholders:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_PUBLIC_KEY`
5. In Supabase **SQL Editor**, run `sql/schema.sql`.
6. In Supabase **Authentication → URL Configuration**, add your deployed GitHub Pages URL to Site URL and Redirect URLs. During local testing, add your local URL too.
7. Enable email confirmation and configure an email provider suitable for your project.
8. Deploy the repository using GitHub Pages.

Never put the Supabase `service_role` key in `config.js` or any browser code.

## GitHub Pages deployment

1. Create a public GitHub repository named `cityhealth-nepal`.
2. Upload the contents of this folder to the repository root. `index.html` must be at the root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
5. Wait for GitHub Pages to publish the site.
6. Add the published URL to Supabase Auth redirect settings.

## What is genuinely connected after setup

- Patient registration and sign-in use Supabase Auth.
- Patient profiles, complaint submissions and appointment requests are saved in the Supabase database.
- Row Level Security policies let each patient read only their own profile, complaints and appointment requests.
- Hospital information is read from the facility directory seed.

## What is not yet live / needs hospital approval

- The Lumbini Provincial Hospital is listed as an information source only; it has not approved or connected to CityHealth.
- An appointment request is not a confirmed booking. It is not delivered to hospital scheduling staff in this starter.
- No live doctor directory or clinic timetable is published because no verified current directory feed was available.
- No live bed availability, pharmacy stock, laboratory reports, prescriptions, payments, ambulance dispatch or electronic medical records are connected.
- No hospital administrator dashboard or staff permissions are included yet.
- Additional hospitals must be verified and onboarded before appearing as active partners. Add each verified facility as a row in `public.facilities`; the hospital selector reads that table dynamically. Set `participation_status` to `active` only after the facility has formally joined.

## Security and privacy requirements before any real patient rollout

This is a hackathon starter, not a certified hospital information system. Do not upload actual medical records, diagnoses, prescriptions, lab results, identity documents or other sensitive patient information. Before real deployment, obtain written hospital approval, conduct a privacy/security review, implement staff role management and audit logs, configure backups and incident response, and have the hospital validate every workflow. Clinical records require a separate compliant design and authorized integration. Follow applicable Nepal laws, policies and the Government of Nepal's digital-health standards.

## Local preview

Open `index.html` or run:

```bash
python3 -m http.server 8000
```

Visit `http://localhost:8000`. Supabase setup is still required for sign-in and database actions.
