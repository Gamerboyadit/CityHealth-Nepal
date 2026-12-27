# CityHealth Nepal — Admin access setup

The admin page is `admin.html`. It uses the same Firebase Authentication project and visual theme as the patient portal.

## 1. Deploy the updated website and Firestore rules

From the repository folder, run:

```bash
firebase use cityhealth-nepal
firebase deploy --only hosting,firestore:rules
```

The admin page will then be available at:

- https://cityhealth-nepal.web.app/admin.html

## 2. Grant administrator access securely

The admin page checks the Firebase Authentication **custom claim** `admin: true`. Creating an ordinary patient account does not grant admin access.

Only a trusted environment using the Firebase Admin SDK may grant this claim. Never put a service-account JSON file, Admin SDK credential, or claim-setting code in browser JavaScript or commit credentials to GitHub.

For a one-time setup, use a trusted local terminal or Cloud Shell with permission to administer the Firebase project:

```bash
npm install firebase-admin
gcloud auth application-default login
gcloud config set project cityhealth-nepal
```

Save the following as a temporary local file named `grant-admin.cjs` (do not upload it to the website):

```js
const admin = require("firebase-admin");

admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

async function main() {
  const email = process.argv[2];
  if (!email) throw new Error("Usage: node grant-admin.cjs admin@example.com");

  const user = await admin.auth().getUserByEmail(email);
  await admin.auth().setCustomUserClaims(user.uid, {
    ...(user.customClaims || {}),
    admin: true
  });

  console.log("Admin access granted to:", user.email);
}

main().then(() => process.exit(0)).catch(error => {
  console.error(error);
  process.exit(1);
});
```

Run it with the exact email address of the account that should administer CityHealth:

```bash
node grant-admin.cjs admin@example.com
```

Then sign out of CityHealth and sign in again. Open `/admin.html`. The page refreshes the user's token and verifies the admin claim.

To revoke admin access, run a trusted Admin SDK operation that removes the `admin` key from that user's custom claims, preserving any other claims.

## 3. What administrators can manage

- View registered patient profiles.
- Review complaints and change their status to reviewed, in progress, resolved, or rejected.
- Review appointment requests and change their status.
- Publish and delete health programme announcements.

Firestore rules restrict these management operations to authenticated users with the admin custom claim. Patients continue to see only their own complaints and appointment requests. The admin interface is not a hospital clinical record system and does not provide access to diagnoses or prescriptions.
