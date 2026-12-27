# CityHealth Nepal — Firebase patient portal

Firebase-backed multi-hospital patient access platform starter. The first verified facility information profile is Lumbini Provincial Hospital, Butwal.

## Firebase setup
1. Firebase project: cityhealth-nepal.
2. Enable Authentication → Sign-in method → Email/Password.
3. Create a Cloud Firestore database.
4. Publish the rules in firestore.rules (Firestore → Rules).
5. In Firestore Data, create collection facilities and document ID lph with:
   - name (string): Lumbini Provincial Hospital
   - address (string): Butwal, Rupandehi, Lumbini Province, Nepal
   - participationStatus (string): information_only
   - officialUrl (string): (hospital's official website)
6. Confirm config.js matches Firebase Console → Project settings → Your apps.

## Deploy Firebase Hosting
Install Node.js, then run these commands in Terminal:

    npm install -g firebase-tools
    firebase login
    git clone https://github.com/Gamerboyadit/CityHealth-Nepal.git
    cd CityHealth-Nepal
    firebase use cityhealth-nepal
    firebase deploy --only hosting,firestore:rules

After deployment, the site should be available at:
- https://cityhealth-nepal.web.app
- https://cityhealth-nepal.firebaseapp.com

## Firestore collections
- patients/{uid}: patient profile.
- complaints/{autoId}: non-emergency service reports.
- appointments/{autoId}: appointment requests.
- facilities/{facilityId}: verified facility directory entries.
- `vaccinations.html`: educational vaccine and medicine information, including sample reminders dated 28 December 2026.

## Verified information
Lumbini Provincial Hospital: (hospital's official website)
Administration 071-532248; 24-hour help centre 071-535201; Emergency 071-534010; lzhospital@gmail.com.
Hospital profile: (hospital's published profile)
Official suggestions/complaints: (hospital's published contact page)

Government resources:
- National Health Facility Registry: https://nhfr.mohp.gov.np/search
- Digital Health Nepal: https://digitalhealth.gov.np/
- Digital Health Platform: https://digitalhealth.mohp.gov.np/digital-health-platform/
- Electronic Health Records: https://digitalhealth.mohp.gov.np/electronic-health-records-2-0/

## Languages and hospital list
- Every page has an English / नेपाली switch (`assets/i18n.js`). Add new English text and its Nepali translation there.
- Nearby hospitals are listed in `assets/hospitals.js`, with a source link for each. All are information-only.

## Limitations and privacy
This starter does not connect to hospital staff systems. Complaint records are visible only to the submitting patient; there is no hospital staff inbox. Appointment requests are not sent to hospital schedulers and are not confirmed bookings. No live doctor directory, OPD schedule, bed availability, pharmacy inventory, lab results, prescriptions, payments, ambulance or EHR integration is connected. Lumbini Provincial Hospital is information-only, not a confirmed CityHealth partner.

Do not enter real medical records, diagnoses, prescriptions, lab results, identity documents or other sensitive health information. Before live patient use, obtain written hospital approval, security/privacy review, staff roles and audit logging, backups, incident response and hospital validation. Never place Firebase Admin credentials or service-account private keys in frontend files.