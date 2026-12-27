# CityHealth Nepal — Hospital Digital Service Portal

A responsive hackathon prototype for improving access to common hospital services in Nepal.

## Included in this version

- Responsive landing page
- Patient-facing service directory
- Sample doctor directory with search and department filter
- Appointment request form (browser-only demo)
- Illustrative queue status
- Lab report information placeholder
- Pharmacy information section
- Illustrative bed availability section
- Feedback and complaints form (browser-only demo)
- Emergency information and safety notice
- Patient / doctor / admin demo role selector
- English / Nepali language toggle for key headings
- GitHub Pages-ready static website

## Run locally

Open `index.html` in a browser. For a local development server, use VS Code Live Server or:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish using GitHub Pages

1. Create a new GitHub repository, for example `cityhealth-nepal`.
2. Extract this ZIP file.
3. Upload the contents of this folder to the **root** of the repository. `index.html` must be at the root, not inside an extra nested folder.
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for the deployment and open the Pages URL shown in Settings → Pages.

## Important limitations

This is a front-end demonstration only. Forms do not transmit data to a hospital or persist to a server. There is no real authentication, authorization, database, appointment confirmation, live queue, pharmacy inventory, bed management, ambulance dispatch, payment processing, or medical-record access.

**Never enter real patient information into this demo.** Before any real-world pilot, the hospital must approve the workflow and implement a secure backend, identity verification, role-based access, audit logs, encryption, backups, privacy controls, and appropriate clinical and operational review. Emergency information must be verified by the hospital before publication.

## Suggested next development phase

- Add a backend (e.g. Supabase or Firebase) with strict access controls.
- Implement separate patient, doctor and administrator authentication.
- Create database tables for appointments, departments, doctor schedules and feedback.
- Add hospital-approved workflows for reports and prescriptions.
- Add a real-time queue only after integration with the hospital's OPD system.
- Obtain hospital approval for emergency contacts, bed status and pharmacy data.
