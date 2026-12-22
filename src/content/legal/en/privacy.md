---
title: Privacy Policy
description: What the Wird app and this website collect, why, how long it is kept and how to have it removed. No account, no advertising, no tracking.
updated: 2026-12-22
---

Wird is an iPhone app for adhkār and for reading the Qurʾān, and wird-project.com is its
website. This policy says what each of them collects, why, how long it is kept and how to have it removed.

**In short:** Wird has no account, no advertising and no tracking, and the app has no analytics. What you keep in the
app stays on your iPhone. The only thing the app sends to us is an anonymous proof that it is a genuine copy of Wird, so that it
can download the Qurʾān.

Wird is made by Mouhamed Gharsallah, Germany, who is responsible for your data under this policy (the controller under the GDPR; "we", "us"). Our details are in the
[Imprint](/en/imprint/). You can reach us at [privacy@wird-project.com](mailto:privacy@wird-project.com) or through the [contact form](/en/contact/).

## What stays on your iPhone

Everything you make or keep in Wird is stored only on your iPhone, in the app's own storage:

- your Programs, Notes, counts, bookmarks, recent places and settings;
- a picture you choose for a Program, from your photos or taken with the camera;
- your approximate location, if you allow it (see below).

We never receive any of it. It is included in your iPhone's own backup to iCloud or to a computer, if you have
turned that on, under Apple's terms. Deleting Wird deletes all of it from your iPhone.

**Location.** If you allow it, Wird reads your approximate location, only while you use the app, to work out prayer
times and to find the Qibla. Both are worked out on your iPhone, and your location is never sent anywhere. Wird keeps
the last approximate location it read so that prayer times work offline. You can turn location off at any time in
iPhone Settings › Privacy & Security › Location Services › Wird.

**The Qibla.** To show the Qibla, Wird also reads from the compass which way your iPhone points, only while the Qibla
or its button is on the screen. Close to the Kaaba, an approximate location is not enough to tell the direction, so
there Wird asks for your exact location. It uses it only to find the Qibla while that is on the screen, and never keeps
it. The permission ends by itself after you leave the app. All of this stays on your iPhone.

**Photos and camera.** Wird sees only the one picture you pick or take, and keeps a copy of it on your iPhone. It has
no access to the rest of your library. You can change this in iPhone Settings › Privacy & Security.

**Notifications and alarms.** Reminders and prayer alarms are scheduled by your iPhone itself. They do not come from a
server, and we do not know when or whether you receive them. You can turn them off in the app or in iPhone Settings.

**Sharing.** When you tap Share, the text goes only where you send it, through Apple's share sheet.

**Data about your faith.** What you read, count and write in Wird can say something about your faith. The GDPR and
other privacy laws treat that as sensitive personal data. It stays on your iPhone, and we do not receive, collect or
use it. If a feature ever needed it to leave your iPhone, we would first ask for your explicit consent, separately from
the Terms of Use.

## The Qurʾān download

The app downloads the Qurʾān's text from our server, `api.wird-project.com`, when it is first opened and then
about every three days, so that the text stays current as our source, Quran Foundation, requires.

We get the Qurʾān's text and its English translation through the Quran Foundation APIs. Quran Foundation is also behind
Quran.com and QuranReflect. Wird is not an official Quran Foundation app. We fetch the text ourselves: your iPhone does
not contact Quran Foundation, and nothing about you is sent to it or collected from it. Wird does not use a Quran
Foundation account, so there is no access to one that you would need to revoke.

So that only genuine copies of Wird can download it, the app uses Apple's **App Attest**. Once per installation your
iPhone creates a key, and Apple confirms to us that the key belongs to a genuine copy of Wird on a real Apple
device. With each download the app sends:

- the key's identifier and a signature made with it;
- which language of the text it wants, and a checksum of the copy it already has.

We store the key's identifier, its public key, a counter of its uses, the dates it was created and last used, and
whether it comes from a development or a released copy of Wird. This tells us nothing about who you are: it is not
your name, email address, Apple Account or advertising identifier, and we cannot link it to you or to anything you do in the app. A new key is created whenever Wird is installed again.
We delete a key that has not been used for 12 months.

As with any connection on the internet, your IP address reaches the server that answers. We use it to deliver
the response, and to keep the service secure and working. Our host, Cloudflare, keeps technical records of requests,
including IP addresses, for up to 31 days.

## TestFlight

If you test Wird through TestFlight, Apple shares with us what TestFlight provides to developers, such as crash
reports, feedback and screenshots you choose to send, and your device model and iOS version, and, if you were
invited by email, your name and email address. We use this only to fix and improve Wird. This is governed by
Apple's TestFlight terms and [Apple's Privacy Policy](https://www.apple.com/legal/privacy/).

## The website and the contact form

The website uses no advertising cookies.

- **Visitor statistics.** To see how many people visit and how fast pages load, the website uses Cloudflare Web
  Analytics. A small script reports the page visited, the site that linked to it, the country, the browser, operating
  system and type of device, and loading times. It sets no cookies and does not follow you to other websites. It does
  not run for visitors from the EU, the EEA, the UK or Switzerland.
- **Contact form.** The name, email address and message you send are emailed to us so that we can answer. We keep
  them only as long as the conversation needs. The form is protected from spam by Cloudflare Turnstile, which
  checks your browser and IP address with Cloudflare.
- **Contributors.** People invited to contribute sign in with a link sent to their email address. For them we keep
  their name, email address, the date they accepted the contributor terms, what they may edit, and a sign-in
  session with its IP address and browser, which ends when they sign out or it expires. A contributor can ask us to
  delete their account at any time.

## Who else handles data

We do not sell, rent, mine or share your data. We do not use it to build advertising profiles or to train AI models,
and we use no advertising services, and no analytics service other than Cloudflare Web Analytics on the website. Two providers process data for us, only to run Wird:

- **Apple**, for App Attest, TestFlight, App Store distribution and iCloud Mail, where contact messages reach us
  ([Apple's Privacy Policy](https://www.apple.com/legal/privacy/));
- **Cloudflare**, which hosts the website and the download server (Workers, D1, R2, Email Routing, Turnstile and
  Web Analytics)
  ([Cloudflare's Privacy Policy](https://www.cloudflare.com/privacypolicy/)).

They act under their own privacy commitments, which protect data at least as well as this policy does. Cloudflare is
also bound by a contract with us to protect it, its [Data Processing Addendum](https://www.cloudflare.com/cloudflare-customer-dpa/).

**Other countries.** Both providers work worldwide, so data may be processed outside your country, including in the
United States. For data from Europe, Cloudflare's contract includes the EU's Standard Contractual Clauses, and
Cloudflare is certified under the EU-U.S. Data Privacy Framework. Apple describes its safeguards in its Privacy Policy.
We are responsible for following the data protection laws that apply where Wird is offered.

## How we protect data

- What the app and the website send to us travels over an encrypted connection (TLS).
- The database with the App Attest keys and the contributor accounts is encrypted where it is stored.
- Only the people who run Wird have access to it.
- We replace our secret keys at least once a year.
- If we learn of a security incident that affects data, we start responding in less than 24 hours.

## How long we keep data, and your choices

- Data in the app: on your iPhone until you delete it or delete Wird.
- App Attest keys: deleted after 12 months without use.
- Technical records of requests to the website and the download server: up to 31 days.
- Contact messages: until the conversation is finished.
- Contributor accounts: until the contributor or we close the account.

If you ask us to delete your data, we delete it within 30 days, and from any backups within 90 days.

Depending on where you live (for example under the GDPR in the EU and UK, or in California), you have the right to
ask what data we hold about you, to have it corrected or deleted, to object to its use, and to complain to your
data protection authority. Write to us at [privacy@wird-project.com](mailto:privacy@wird-project.com) and we will answer within 30 days. Because we hold almost
nothing that identifies you, there is usually nothing to look up; you can always withdraw consent by turning a
permission off in iPhone Settings or by deleting the app.

The legal bases are your consent for location, photos, notifications and alarms (Art. 6(1)(a) GDPR), which you can withdraw
at any time; our legitimate interest in delivering the Qurʾān only to genuine copies of the app, in keeping spam off
the contact form and in answering you (Art. 6(1)(f) GDPR); and, for contributors, the contributor terms (Art. 6(1)(b)
GDPR). Storing your data on your own iPhone is strictly necessary for the app to work (§ 25(2) TDDDG).

## Children

Wird is suitable for all ages. The app has no sign-up and collects no personal data, from children or from anyone else.
If a child has written to us through the contact form, a parent can ask us to delete the message.

## Changes

If this policy changes, we will publish the new version here with a new date. If a change means more data leaves
your iPhone, the app will say so before it happens.
