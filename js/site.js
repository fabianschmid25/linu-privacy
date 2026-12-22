/* Static legal site content. Kleingewerbe LinuLab (Inhaber Fabian Schmid). */
const OPERATOR = {
  legalName: "LinuLab – Fabian Schmid",
  street: "Schrofenstraße 8a",
  postal: "86163",
  city: "Augsburg",
  country: "Deutschland",
  contact: "linuteam@yahoo.com",
  privacy: "linuteam@yahoo.com",
  support: "linuteam@yahoo.com",
  lastUpdated: "22. Dezember 2026",
  supabaseRegion: "eu-central-1 (Frankfurt)",
  /** Cloudflare R2: EU jurisdiction for media objects (videos, photos, thumbs, posters). */
  r2Note: "EU jurisdiction",
  /** Production builds send technical crash data via Sentry (EU region, de.sentry.io). */
  errorMonitoring: "yes",
  /** Public imprint only — do not publish Steuernummer / W-IdNr. Unterscheidungsmerkmal. */
  vatId: "DE465871191",
};

const contact = () => `<a href="mailto:${OPERATOR.contact}">${OPERATOR.contact}</a>`;
const privacyMail = () => `<a href="mailto:${OPERATOR.privacy}">${OPERATOR.privacy}</a>`;
const supportMail = () => `<a href="mailto:${OPERATOR.support}">${OPERATOR.support}</a>`;
const address = () =>
  `${OPERATOR.legalName}<br>${OPERATOR.street}<br>${OPERATOR.postal} ${OPERATOR.city}<br>${OPERATOR.country}`;

const supabaseNote = OPERATOR.supabaseRegion ? ` (${OPERATOR.supabaseRegion})` : "";
const r2Note = OPERATOR.r2Note ? ` (${OPERATOR.r2Note})` : "";

const BAYLDA =
  'Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, <a href="https://www.lda.bayern.de" rel="noopener noreferrer" target="_blank">www.lda.bayern.de</a>';

function errorMonitoringItem(lang) {
  if (OPERATOR.errorMonitoring !== "yes") return "";
  if (lang === "de") {
    return "<li><strong>Functional Software, Inc. (Sentry)</strong>, USA, Datenregion EU (Frankfurt) — Absturz- und Fehlerberichte der App: Gerätemodell, Betriebssystem- und App-Version, Fehlercodes und der aufgerufene App-Bildschirm. Name, E-Mail-Adresse und Inhalte werden nicht übermittelt. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (stabiler, sicherer Betrieb).</li>";
  }
  if (lang === "es") {
    return "<li><strong>Functional Software, Inc. (Sentry)</strong>, EE. UU., región de datos UE (Fráncfort) — informes de fallos y errores de la app: modelo de dispositivo, versión del sistema operativo y de la app, códigos de error y pantalla de la app abierta. No se envían nombre, correo electrónico ni contenidos. Base jurídica: art. 6.1.f RGPD (funcionamiento estable y seguro).</li>";
  }
  return "<li><strong>Functional Software, Inc. (Sentry)</strong>, USA, data region EU (Frankfurt) — app crash and error reports: device model, operating-system and app version, error codes and the app screen in use. Name, email address and content are not sent. Legal basis: Art. 6(1)(f) GDPR (stable, secure operation).</li>";
}

const text = {
  en: {
    common: { back: "← Back to linu", updated: `Last updated: ${OPERATOR.lastUpdated}` },
    home: {
      eyebrow: "A quieter place for what matters",
      title: "Memories, kept close.",
      lead: "linu is your private family album and timeline — photos, videos, and moments for the people who belong there. No public feed. No ads.",
      getOn: "Get it on",
      playStore: "Google Play",
      comingSoon: "Coming soon",
      appStore: "App Store",
      pillarPrivate: "Private circles only",
      pillarTimeline: "A living timeline",
      pillarTogether: "Invite family & friends",
      privacy: "Privacy",
      terms: "Terms",
      imprint: "Imprint",
      deleteAccount: "Delete account",
      footer: "Private by design.",
    },
    deleteAccount: {
      title: "Delete your linu account",
      intro:
        "This page explains how to delete your <strong>linu</strong> account and associated data. You can do this in the app, or request it by email if you no longer have the app installed.",
      inApp: "Delete in the app",
      inAppBody: `
        <ol>
          <li>Open the <strong>linu</strong> app and sign in.</li>
          <li>Go to <strong>Settings</strong>.</li>
          <li>Choose <strong>Delete account</strong> and confirm.</li>
        </ol>
        <p>If you still own a Linu profile that has other members, transfer ownership first (or ask remaining members to leave) so the deletion can complete.</p>
        <p><strong>Plus subscription:</strong> deleting your account does not cancel a Google Play subscription. Cancel it first in Google Play → Payments &amp; subscriptions → Subscriptions, otherwise you will keep being charged.</p>`,
      webRequest: "Request deletion without the app",
      webRequestBody: `
        <p>Email <a href="mailto:${OPERATOR.support}?subject=linu%20account%20deletion%20request">${OPERATOR.support}</a> from the address used for your linu account.</p>
        <p>Please include:</p>
        <ul>
          <li>Subject: <strong>linu account deletion request</strong></li>
          <li>The email address of the account</li>
          <li>Confirmation that you want the account and associated data deleted</li>
        </ul>
        <p>We will verify the request and process deletion. You do not need to reinstall the app.</p>`,
      whatHappens: "What is deleted",
      whatHappensBody: `
        <ul>
          <li>Your account login and account data are removed.</li>
          <li>Solo-owned Linu profiles (no other members) and their content are removed with your account.</li>
          <li>If other members remain on a profile, you are removed as a member and your likes and comments are removed. The profile, and the media and timeline entries you added to it, remain for the remaining members and are assigned to the profile owner.</li>
          <li>Support requests (including optional feedback when deleting) are kept for up to 12 months, then deleted.</li>
          <li>Database backups are overwritten automatically, usually within 30 days.</li>
        </ul>
        <p>More detail: <a href="privacy.html">Privacy policy</a>.</p>`,
      dataOnly: "Request deletion of data only",
      dataOnlyBody: `
        <p>If you want specific personal data deleted <strong>without</strong> closing the whole account, email <a href="mailto:${OPERATOR.privacy}?subject=linu%20data%20deletion%20request">${OPERATOR.privacy}</a> from your linu account address.</p>
        <p>Describe which data you mean (for example account fields, comments, or media you uploaded). We will handle the request under GDPR where applicable; some content on shared Linu profiles may need to stay for other members.</p>`,
    },
    privacy: {
      title: "Privacy policy",
      intro:
        "linu is designed for private family memories — not for public feeds or advertising. This policy explains how the operator processes personal data when you use the linu app and this website.",
      controller: "Controller",
      controllerBody: `The controller is ${address()}. General contact: ${contact()}. Privacy: ${privacyMail()}.`,
      data: "Categories of data we process",
      dataBody: `
        <p>Depending on how you use linu, we may process:</p>
        <ul>
          <li><strong>Account data</strong> — email address, display name, account avatar, authentication and security data (for example password hashes managed by our auth provider, reset codes, session data).</li>
          <li><strong>Linu profiles and memberships</strong> — profile names and avatars, roles (owner, admin, member, viewer), invite codes, and who belongs to which profile.</li>
          <li><strong>Media and memories</strong> — photos, videos, voice memories you record in the app, captions, timeline entries, story/blog content, and related metadata such as capture date, dimensions or technical file attributes. Playback videos, display images, thumbs and video posters are stored with a dedicated object-storage processor in the European Union (see recipients below); older files, avatars and related derivatives remain with our primary backend storage.</li>
          <li><strong>Metadata inside your files</strong> — photos and videos can contain embedded metadata (for example EXIF: camera model, capture time and, depending on your device and camera settings, the location). linu only reads the capture date and orientation from it and does not store location data in its database. Smaller JPEG photos and videos that need no compression are, however, stored as the original file, so embedded metadata can remain in the file and be visible to members who download it. Larger photos and HEIC/PNG files are re-encoded, which removes it. If you do not want to share locations, turn off location tagging in your camera app or remove it before uploading.</li>
          <li><strong>Interactions</strong> — likes, comments, activity events, push-notification tokens and notification preferences.</li>
          <li><strong>Media views</strong> — which photos and videos uploaded by others you have viewed (an item counts once it was visible on your screen for about one second or you opened it), with the time of the first view. Only the person who uploaded the item sees this: which members of the Linu profile have viewed it and when. You can switch this off at any time under Settings → Views; your views are then no longer recorded, and uploaders see “Doesn’t share views” for you instead of a time.</li>
          <li><strong>Support requests</strong> — messages you send via “Message our team” in the app, together with your account email address, and optional feedback when you delete your account.</li>
          <li><strong>Technical and security data</strong> — device and app diagnostics needed to operate and secure the service, including crash reports (see recipients below).</li>
          <li><strong>Purchase and plan data</strong> — plan status (for example free or Linu Plus), storage use and quota, and for Google Play purchases the purchase token, product and expiry date. Card or store payment details are processed by Google or Apple; linu never receives them.</li>
          <li><strong>Website data</strong> — when you visit this website, the hosting provider processes your IP address, time, requested page and browser information in server logs; your language choice is stored locally in your browser.</li>
        </ul>
        <p>An email address, a password and a display name are required to create an account; without them we cannot provide the service. Everything else is optional. We do not use automated decision-making or profiling within the meaning of Art. 22 GDPR.</p>`,
      purposes: "Purposes and legal bases",
      purposesBody: `
        <p>We process personal data to:</p>
        <ul>
          <li>create and authenticate accounts, provide the app, store and display content to authorised members, manage invites and roles, and answer support requests — <strong>Art. 6(1)(b) GDPR</strong> (contract);</li>
          <li>process Linu Plus purchases, verify them with Google Play and provide the purchased storage — <strong>Art. 6(1)(b) GDPR</strong> (contract);</li>
          <li>protect the service, prevent abuse, analyse crashes, fix errors and deliver this website securely — <strong>Art. 6(1)(f) GDPR</strong> (legitimate interests in a secure, stable service);</li>
          <li>show uploaders which profile members have viewed their photos and videos — <strong>Art. 6(1)(f) GDPR</strong> (legitimate interest in a shared family album where people know their memories have arrived); you can object at any time by switching off “Share my views” under Settings → Views;</li>
          <li>send push notifications if you allow them — <strong>Art. 6(1)(a) GDPR</strong> (consent); you can withdraw consent at any time in the app settings or your device settings;</li>
          <li>comply with legal duties (for example tax rules or official requests) — <strong>Art. 6(1)(c) GDPR</strong>.</li>
        </ul>
        <p>We do <strong>not</strong> sell personal data, do not use family media for advertising, and do not analyse your photos or videos to train marketing models or build public recommendation feeds.</p>`,
      children: "Children and Linu profiles",
      childrenBody:
        "Accounts are intended for people aged <strong>13 or older</strong>. Anyone under 16 needs the consent of a parent or legal guardian to create and use an account. A Linu profile may describe a younger child as the subject of memories, but that profile is not a login account. Children under 13 must not create their own account. If we learn that an account was created without the required age or consent, we may delete it; parents and guardians can contact us at any time. Only upload content if you have the necessary rights and permissions — especially for identifiable children and other people.",
      sharing: "Who receives data",
      sharingBody: `
        <p>Content is shared only with members you (or other authorised roles) invite into the relevant Linu profile. To run linu we use the following processors, bound by data-processing agreements (Art. 28 GDPR) and acting only on our instructions:</p>
        <ul>
          <li><strong>Supabase, Inc.</strong>, USA — database, authentication, server functions and media storage; hosting region EU${supabaseNote}.</li>
          <li><strong>Cloudflare, Inc.</strong>, USA — R2 object storage for videos, photos, thumbs and posters${r2Note}.</li>
          <li><strong>650 Industries, Inc. (Expo)</strong>, USA, and <strong>Google (Firebase Cloud Messaging)</strong> — delivery of push notifications. They receive your device push token and the notification content: the profile name, the display name of the person who acted and, for comments, up to 120 characters of the comment.</li>
          <li><strong>Plus Five Five, Inc. (Resend)</strong>, USA — sending password-reset emails (email address and one-time code).</li>
          ${errorMonitoringItem("en")}
          <li><strong>GitHub, Inc.</strong>, USA — hosting of this website (GitHub Pages), including server logs with IP addresses; legal basis Art. 6(1)(f) GDPR.</li>
        </ul>
        <p>If you buy Linu Plus, the purchase is handled by <strong>Google Play</strong> (Google Ireland Limited / Google LLC) under Google’s own terms and privacy policy. To assign the purchase to your account, a pseudonymous account identifier is sent with the purchase, and we check the subscription status via Google’s Play Developer API.</p>
        <p>We may disclose data if required by law or to protect users and the service. If providers change, we will update this policy.</p>`,
      transfers: "International transfers",
      transfersBody:
        "Several of the providers above are based in the USA or belong to US groups. Where personal data is transferred to the USA or can be accessed from there, the transfer is based on the EU–US Data Privacy Framework adequacy decision (Art. 45 GDPR) where the provider is certified, and otherwise on EU standard contractual clauses (Art. 46(2)(c) GDPR). Core data storage remains in the EU (Supabase eu-central-1, Frankfurt; Cloudflare R2 with EU jurisdiction; Sentry EU region).",
      retention: "Storage and deletion",
      retentionBody: `
        <p>We keep account data and family content while your account or the relevant Linu profile exists. In detail:</p>
        <ul>
          <li>You can delete your account in the app. Steps and web request: <a href="delete-account.html">Delete account</a>.</li>
          <li>If you own Linu profiles with no other members, those profiles and their content are removed with your account.</li>
          <li>If you leave or delete your account while other members remain on a profile, you are removed as a member and your likes and comments are removed. Media and timeline entries you added to that profile remain for the remaining members and are assigned to the profile owner.</li>
          <li>Owners must transfer ownership before deleting an account if another member still needs the profile.</li>
          <li>Activity events (the activity feed) are deleted after 90 days at the latest.</li>
          <li>Media views are deleted together with the item or your account. After you leave a profile they are no longer shown to anyone.</li>
          <li>Password-reset codes expire after 10 minutes.</li>
          <li>Push tokens are deleted when they become invalid or when you delete your account.</li>
          <li>Purchase records are deleted with your account; Google keeps its own records under its policies.</li>
          <li>Support requests, including feedback given when deleting an account, are deleted after 12 months at the latest.</li>
          <li>Crash reports are deleted automatically by Sentry after 90 days at the latest.</li>
          <li>Database backups are overwritten automatically, usually within 30 days; deleted data can remain in backups until then.</li>
          <li>Website server logs are deleted by GitHub according to its own retention periods.</li>
        </ul>
        <p>Existing memories are not deleted solely because you reach a storage limit or leave a paid plan; new uploads may be refused until space is available again.</p>`,
      rights: "Your rights",
      rightsBody: `
        <p>Subject to the legal requirements, you have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). Where processing relies on consent, you may withdraw it at any time without affecting the lawfulness of processing before the withdrawal. Contact ${privacyMail()}.</p>
        <p>You also have the right to lodge a complaint with a data-protection supervisory authority, for example in your country of residence. The authority responsible for us is the ${BAYLDA}.</p>`,
      objection: "Right to object (Art. 21 GDPR)",
      objectionBody: `<p><strong>Where we process your data on the basis of legitimate interests (Art. 6(1)(f) GDPR), you have the right to object at any time on grounds relating to your particular situation. We will then no longer process the data unless we can demonstrate compelling legitimate grounds that override your interests, rights and freedoms, or the processing serves the establishment, exercise or defence of legal claims. An informal email to ${privacyMail()} is sufficient.</strong></p>`,
      security: "Security",
      securityBody:
        "linu uses authenticated access, role-based permissions, row-level security and signed media URLs where applicable. No internet service can guarantee absolute security. Report suspected abuse or a security issue to " +
        supportMail() +
        ".",
      cookies: "Cookies and local storage",
      cookiesBody:
        "This website stores your language preference in your browser (local storage) only when you choose a language; this is strictly necessary for the function you requested (§ 25(2) TDDDG). Fonts are served from this website itself; no content is loaded from third parties, and no advertising or analytics cookies are used. The store buttons only connect you to Google Play or the App Store when you tap them. The mobile app stores session and preference data on your device to keep you signed in and remember settings.",
      changes: "Changes",
      changesBody:
        "We update this policy when the service, providers or law change. The updated version is published on this page with a new date; for material changes we will inform you in the app or by email where appropriate. Where GDPR requires consent for a new purpose, we will ask for it.",
    },
    terms: {
      title: "Terms of use",
      intro: `These terms govern use of linu between you and ${OPERATOR.legalName}. They become part of the contract when you register.`,
      eligibility: "Eligibility and accounts",
      eligibilityBody:
        "You must be at least <strong>13 years old</strong> and provide accurate registration information. If you are under 16, you may only create and use an account with the consent of a parent or legal guardian, who agrees to these terms on your behalf. Keep your password confidential and tell us if you suspect unauthorised access. You are responsible for activity under your account, including invites you send and roles you assign.",
      service: "The service",
      serviceBody:
        "linu provides private spaces (Linu profiles) for storing and sharing photos, videos, audio memories and timeline entries with authorised members. Technical storage may use specialised processors (for example database/auth/media backends and object storage for videos, photos, thumbs and posters) under contracts and only to run the service. There is no public social feed and no advertising based on your family media. linu is not a professional archive, emergency service or guaranteed backup product — keep independent copies of content that matters to you.",
      content: "Your content and licence",
      contentBody: `
        <p>You retain ownership of content you upload. To operate the service you grant ${OPERATOR.legalName} a limited, worldwide, non-exclusive licence to host, store, process, create technical derivatives (for example thumbnails or display versions), back up, transmit and display that content solely to provide linu to you and to people you authorise. This licence ends when the content is deleted from linu, subject to residual backups and legal duties.</p>
        <p>You confirm that you have the rights and permissions required to upload the content, including consent or other lawful basis for identifiable people and children where needed.</p>`,
      sharing: "Invites and sharing",
      sharingBody:
        "When you invite someone to a Linu profile or assign a role, you enable that person to access content according to their permissions. You are responsible for choosing trustworthy invitees and appropriate roles. Content others upload remains their responsibility; shared profiles may contain media uploaded by several members.",
      conduct: "Acceptable use",
      conductBody: `
        <p>You agree not to:</p>
        <ul>
          <li>upload unlawful, abusive, harassing, discriminatory, infringing, malicious or sexually exploitative content;</li>
          <li>upload content you are not allowed to share, especially involving children without proper rights or permissions;</li>
          <li>attempt to access another account, bypass storage or role limits, scrape the service, disrupt infrastructure, or reverse-engineer the app beyond what the law allows;</li>
          <li>use linu for spam, commercial mass distribution, or purposes for which it is not designed.</li>
        </ul>
        <p>We may restrict or remove content, or suspend accounts, where legally required or necessary to protect users or the service (see “Reporting content”).</p>`,
      reporting: "Reporting content and point of contact",
      reportingBody: `
        <p>Our single point of contact for users and authorities under the EU Digital Services Act (Regulation (EU) 2022/2065) is ${contact()}. You can write to us in German or English.</p>
        <p>If you believe content in linu is unlawful, report it to ${supportMail()} and include: why you consider it unlawful, where exactly it is (Linu profile, entry or a clear description), your name and email address (not required for reports of child sexual abuse material), and a statement that you believe in good faith that your report is accurate and complete. We confirm receipt, review the report carefully and objectively, and inform you of our decision.</p>
        <p>Linu profiles are private. We do not proactively scan content and do not use automated moderation; we act on reports and official orders. If we remove or restrict content or suspend an account, we inform the affected person of the reasons unless the law prohibits this. You can contest such a decision by email and we will review it again. Where content suggests a threat to someone’s life or safety, we inform the competent authorities as required by law.</p>`,
      subscriptions: "Linu Plus, stores and storage",
      subscriptionsBody: `
        <p>Free and paid plans (for example Linu Plus) may offer different storage or feature limits. If you buy through Google Play (or the Apple App Store, once available), payment, refunds and any statutory right of withdrawal are handled by the store under its terms. Before purchase, the checkout shows price, period, renewal and cancellation information.</p>
        <ul>
          <li>Storage limits apply per billing account.</li>
          <li>You can cancel a subscription at any time in the store’s subscription settings, effective at the end of the current billing period. Deleting your linu account does not cancel the subscription.</li>
          <li>If a limit is reached, new uploads may be refused until you free space or upgrade.</li>
          <li>Existing memories are not deleted solely because of a downgrade or quota state.</li>
          <li>If subscription prices change, we will notify you in advance where required; changes take effect for the next billing period and you may cancel before renewal.</li>
        </ul>`,
      plusChanges: "Changes to Linu Plus",
      plusChangesBody:
        "We only change the features of Linu Plus for a valid reason (for example legal requirements, security, technical developments or changed conditions of our providers), at no extra cost to you, and we inform you clearly in advance. If a change impairs your access to or use of Linu Plus more than insignificantly, you may terminate the subscription free of charge within 30 days of receiving the notice or of the change, whichever is later; we will point this out in the notice.",
      termination: "Suspension and termination",
      terminationBody:
        "You may stop using linu and delete your account in the app at any time. We may terminate a free account with at least 30 days’ notice so that you can save your content. The right of both parties to terminate for good cause (for example serious or repeated breaches of these terms, security risks or legal requirements) remains unaffected. On account deletion, data is handled as described in the Privacy Policy (including profile ownership rules). Features of the free plan may be changed or discontinued with reasonable notice; for Linu Plus the section “Changes to Linu Plus” applies.",
      liability: "Liability",
      liabilityBody:
        "We are liable without limitation for intent and gross negligence, for injury to life, body or health, under the German Product Liability Act and to the extent we have given a guarantee. For slight negligence we are only liable for breach of essential contractual obligations — obligations whose fulfilment makes proper performance of the contract possible in the first place and on which you may regularly rely, such as the careful storage of your content — and limited to the damage that is foreseeable and typical for this type of contract. Otherwise, liability for slight negligence is excluded. In the event of data loss, liability is limited to the effort that would have been needed to restore the data if you had kept regular, appropriate copies. We do not guarantee uninterrupted or error-free availability. Mandatory consumer rights remain unaffected.",
      termsChanges: "Changes to these terms",
      termsChangesBody:
        "We will inform you of changes to these terms in good time in the app or by email. Changes that affect the main obligations or the balance of the contract only take effect with your consent; without it, the previous terms continue to apply.",
      law: "Governing law and contact",
      lawBody: `Governing law and venue: laws of the Federal Republic of Germany; place of jurisdiction at the operator’s place of residence to the extent permitted by law. Mandatory consumer protections in your country of residence remain unaffected. Questions: ${contact()}. Support: ${supportMail()}.`,
    },
    imprint: {
      title: "Legal notice",
      intro: "Provider identification and contact details for linu.",
      provider: "Provider",
      providerBody: address(),
      contact: "Contact",
      contactBody: `Email: ${contact()}<br>Privacy: ${privacyMail()}<br>Support: ${supportMail()}<br>Contact form in the app: Settings → Message our team`,
      register: "Registration and tax details",
      registerBody:
        `Commercial register: not applicable (sole trader / small business, no commercial-register entry).<br>VAT ID (USt-IdNr.): ${OPERATOR.vatId}.`,
      responsibility: "Editorial responsibility",
      responsibilityBody: `Responsible for content: ${address()}.`,
      website: "Website storage",
      websiteBody:
        "This site stores your language preference locally in the browser when you choose a language. No cookies are used and no content is loaded from third parties.",
      dispute: "Consumer dispute resolution",
      disputeBody:
        "We are neither obliged nor willing to participate in dispute-resolution proceedings before a consumer arbitration board (§ 36 VSBG).",
    },
  },
  de: {
    common: { back: "← Zurück zu linu", updated: `Stand: ${OPERATOR.lastUpdated}` },
    home: {
      eyebrow: "Ein ruhiger Ort für das, was zählt",
      title: "Erinnerungen, behutsam bewahrt.",
      lead: "linu ist dein privates Familienalbum und deine Timeline — Fotos, Videos und Momente für die Menschen, die dazugehören. Kein öffentlicher Feed. Keine Werbung.",
      getOn: "Jetzt bei",
      playStore: "Google Play",
      comingSoon: "Demnächst",
      appStore: "App Store",
      pillarPrivate: "Nur private Kreise",
      pillarTimeline: "Eine lebendige Timeline",
      pillarTogether: "Familie & Freunde einladen",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      imprint: "Impressum",
      deleteAccount: "Konto löschen",
      footer: "Privat von Grund auf.",
    },
    deleteAccount: {
      title: "linu-Konto löschen",
      intro:
        "Hier erfährst du, wie du dein <strong>linu</strong>-Konto und zugehörige Daten löschen kannst — in der App oder per E-Mail, falls die App nicht mehr installiert ist.",
      inApp: "In der App löschen",
      inAppBody: `
        <ol>
          <li>Öffne die App <strong>linu</strong> und melde dich an.</li>
          <li>Gehe zu <strong>Einstellungen</strong>.</li>
          <li>Wähle <strong>Konto löschen</strong> und bestätige.</li>
        </ol>
        <p>Besitzt du noch ein Linu-Profil mit weiteren Mitgliedern, übertrage zuerst den Besitz (oder bitte die übrigen Mitglieder zu gehen), damit die Löschung abgeschlossen werden kann.</p>
        <p><strong>Plus-Abo:</strong> Das Löschen des Kontos kündigt kein Google-Play-Abo. Kündige es vorher in Google Play → Zahlungen &amp; Abos → Abos, sonst wird es weiter abgerechnet.</p>`,
      webRequest: "Löschung ohne App beantragen",
      webRequestBody: `
        <p>Schreibe an <a href="mailto:${OPERATOR.support}?subject=linu%20Kontol%C3%B6schung">${OPERATOR.support}</a> von der E-Mail-Adresse deines linu-Kontos.</p>
        <p>Bitte angeben:</p>
        <ul>
          <li>Betreff: <strong>linu Kontolöschung</strong></li>
          <li>Die E-Mail-Adresse des Kontos</li>
          <li>Die Bestätigung, dass Konto und zugehörige Daten gelöscht werden sollen</li>
        </ul>
        <p>Wir prüfen die Anfrage und führen die Löschung durch. Du musst die App nicht erneut installieren.</p>`,
      whatHappens: "Was gelöscht wird",
      whatHappensBody: `
        <ul>
          <li>Login und Kontodaten werden entfernt.</li>
          <li>Allein besessene Linu-Profile (ohne weitere Mitglieder) und deren Inhalte werden mit dem Konto entfernt.</li>
          <li>Bleiben andere Mitglieder auf einem Profil, wirst du als Mitglied entfernt; deine Likes und Kommentare werden gelöscht. Das Profil sowie die Medien und Timeline-Einträge, die du dort hinzugefügt hast, bleiben für die übrigen Mitglieder erhalten und werden dem Profil-Owner zugeordnet.</li>
          <li>Support-Nachrichten (inklusive optionalem Feedback bei der Löschung) werden höchstens 12 Monate aufbewahrt und dann gelöscht.</li>
          <li>Datenbank-Backups werden automatisch überschrieben, in der Regel innerhalb von 30 Tagen.</li>
        </ul>
        <p>Mehr Details: <a href="privacy.html">Datenschutzerklärung</a>.</p>`,
      dataOnly: "Nur Daten löschen lassen",
      dataOnlyBody: `
        <p>Wenn du bestimmte personenbezogene Daten löschen lassen willst, <strong>ohne</strong> das ganze Konto zu schließen, schreibe an <a href="mailto:${OPERATOR.privacy}?subject=linu%20Datenl%C3%B6schung">${OPERATOR.privacy}</a> von der E-Mail deines linu-Kontos.</p>
        <p>Beschreibe, welche Daten gemeint sind (z. B. Kontodaten, Kommentare oder von dir hochgeladene Medien). Wir bearbeiten die Anfrage im Rahmen der DSGVO; Inhalte auf geteilten Linu-Profilen können für andere Mitglieder weiter nötig sein.</p>`,
    },
    privacy: {
      title: "Datenschutzerklärung",
      intro:
        "linu ist für private Familienmomente gedacht — nicht für öffentliche Feeds oder Werbung. Diese Erklärung beschreibt, wie der Betreiber personenbezogene Daten in der App und auf dieser Website verarbeitet.",
      controller: "Verantwortlicher",
      controllerBody: `Verantwortlich ist ${address()}. Allgemeiner Kontakt: ${contact()}. Datenschutz: ${privacyMail()}.`,
      data: "Verarbeitete Datenkategorien",
      dataBody: `
        <p>Je nach Nutzung können wir verarbeiten:</p>
        <ul>
          <li><strong>Kontodaten</strong> — E-Mail-Adresse, Anzeigename, Profilbild, Authentifizierungs- und Sicherheitsdaten (z. B. vom Auth-Anbieter verwaltete Passwort-Hashes, Reset-Codes, Sitzungsdaten).</li>
          <li><strong>Linu-Profile und Mitgliedschaften</strong> — Profilnamen und -bilder, Rollen (Owner, Admin, Member, Viewer), Einladungscodes und Zugehörigkeit zu Profilen.</li>
          <li><strong>Medien und Erinnerungen</strong> — Fotos, Videos, in der App aufgenommene Sprach-Erinnerungen, Beschriftungen, Texte, Timeline-Einträge, Blog-/Story-Inhalte sowie Metadaten wie Aufnahmedatum, Abmessungen oder technische Dateiattribute. Wiedergabe-Videos, Anzeigebilder, Thumbs und Video-Poster liegen bei einem eigenen Object-Storage-Auftragsverarbeiter in der Europäischen Union (siehe Empfänger unten); ältere Dateien, Avatare und zugehörige Derivate verbleiben beim primären Backend-Speicher.</li>
          <li><strong>Metadaten in deinen Dateien</strong> — Fotos und Videos können eingebettete Metadaten enthalten (z. B. EXIF: Kameramodell, Aufnahmezeit und, je nach Gerät und Kamera-Einstellung, den Aufnahmeort). linu liest daraus nur Aufnahmedatum und Ausrichtung und speichert keine Standortdaten in der Datenbank. Kleinere JPEG-Fotos und Videos, die keine Komprimierung brauchen, werden allerdings als Originaldatei gespeichert; eingebettete Metadaten können dann in der Datei erhalten bleiben und für Mitglieder sichtbar sein, die die Datei herunterladen. Größere Fotos sowie HEIC-/PNG-Dateien werden neu kodiert, wodurch diese Metadaten entfernt werden. Wenn du keine Orte teilen möchtest, deaktiviere die Standortspeicherung in deiner Kamera-App oder entferne sie vor dem Hochladen.</li>
          <li><strong>Interaktionen</strong> — Likes, Kommentare, Aktivitätsereignisse sowie Push-Token und Benachrichtigungseinstellungen.</li>
          <li><strong>Ansichten von Medien</strong> — welche von anderen hochgeladenen Fotos und Videos du angesehen hast (ein Medium zählt, sobald es etwa eine Sekunde auf deinem Bildschirm sichtbar war oder du es geöffnet hast), mit dem Zeitpunkt der ersten Ansicht. Das sieht nur die Person, die das Medium hochgeladen hat: welche Mitglieder des Linu-Profils es angesehen haben und wann. Du kannst das jederzeit unter Einstellungen → Ansichten ausschalten; deine Ansichten werden dann nicht mehr erfasst, und Uploader sehen bei dir statt eines Zeitpunkts „Teilt keine Ansichten“.</li>
          <li><strong>Support-Anfragen</strong> — Nachrichten, die du in der App über „Nachricht an unser Team“ sendest, zusammen mit der E-Mail-Adresse deines Kontos, sowie optionales Feedback bei der Kontolöschung.</li>
          <li><strong>Technische und Sicherheitsdaten</strong> — Diagnosedaten zum Betrieb und zur Absicherung des Dienstes, einschließlich Absturzberichten (siehe Empfänger unten).</li>
          <li><strong>Kauf- und Plandaten</strong> — Planstatus (z. B. Free oder Linu Plus), Speicherverbrauch und Quota sowie bei Käufen über Google Play das Kauf-Token, das Produkt und das Ablaufdatum. Karten- bzw. Store-Zahlungsdaten verarbeiten Google oder Apple; linu erhält sie nicht.</li>
          <li><strong>Website-Daten</strong> — beim Besuch dieser Website verarbeitet der Hosting-Anbieter IP-Adresse, Zeitpunkt, aufgerufene Seite und Browser-Informationen in Server-Logs; deine Sprachwahl wird lokal im Browser gespeichert.</li>
        </ul>
        <p>Für ein Konto sind E-Mail-Adresse, Passwort und Anzeigename erforderlich; ohne diese Angaben können wir den Dienst nicht bereitstellen. Alle übrigen Angaben sind freiwillig. Eine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO findet nicht statt.</p>`,
      purposes: "Zwecke und Rechtsgrundlagen",
      purposesBody: `
        <p>Wir verarbeiten personenbezogene Daten, um:</p>
        <ul>
          <li>Konten anzulegen und zu authentifizieren, den Dienst bereitzustellen, Inhalte für berechtigte Mitglieder zu speichern und anzuzeigen, Einladungen und Rollen zu verwalten und Support-Anfragen zu beantworten — <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> (Vertrag);</li>
          <li>Käufe von Linu Plus abzuwickeln, sie bei Google Play zu prüfen und den gekauften Speicher bereitzustellen — <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> (Vertrag);</li>
          <li>den Dienst zu schützen, Missbrauch zu verhindern, Abstürze auszuwerten, Fehler zu beheben und diese Website sicher auszuliefern — <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> (berechtigtes Interesse an einem sicheren, stabilen Dienst);</li>
          <li>Uploadern anzuzeigen, welche Profil-Mitglieder ihre Fotos und Videos angesehen haben — <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> (berechtigtes Interesse an einem gemeinsamen Familienalbum, in dem man weiß, dass Erinnerungen angekommen sind); du kannst jederzeit widersprechen, indem du unter Einstellungen → Ansichten „Meine Ansichten teilen“ ausschaltest;</li>
          <li>Push-Benachrichtigungen zu senden, wenn du sie erlaubst — <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> (Einwilligung); du kannst sie jederzeit in den App- oder Geräteeinstellungen widerrufen;</li>
          <li>gesetzliche Pflichten zu erfüllen (z. B. steuerliche Vorgaben oder behördliche Anfragen) — <strong>Art. 6 Abs. 1 lit. c DSGVO</strong>.</li>
        </ul>
        <p>Wir verkaufen keine personenbezogenen Daten, nutzen Familienmedien nicht für Werbung und analysieren deine Fotos oder Videos nicht, um Marketingmodelle zu trainieren oder öffentliche Empfehlungs-Feeds aufzubauen.</p>`,
      children: "Kinder und Linu-Profile",
      childrenBody:
        "Konten sind für Personen ab <strong>13 Jahren</strong> vorgesehen. Wer unter 16 ist, braucht für das Anlegen und Nutzen eines Kontos die Zustimmung der Eltern oder Erziehungsberechtigten. Ein Linu-Profil kann ein jüngeres Kind als Motiv der Erinnerungen beschreiben, ist aber kein Login-Konto. Kinder unter 13 dürfen kein eigenes Konto anlegen. Erfahren wir, dass ein Konto ohne das nötige Alter oder ohne Zustimmung angelegt wurde, können wir es löschen; Eltern und Erziehungsberechtigte können sich jederzeit an uns wenden. Lade Inhalte nur hoch, wenn du die nötigen Rechte und Einwilligungen hast — besonders bei erkennbaren Kindern und anderen Personen.",
      sharing: "Empfänger",
      sharingBody: `
        <p>Inhalte werden nur mit Mitgliedern geteilt, die du (oder andere berechtigte Rollen) in das jeweilige Linu-Profil einlädst. Für den Betrieb nutzen wir folgende Auftragsverarbeiter, die per Vertrag zur Auftragsverarbeitung (Art. 28 DSGVO) gebunden sind und nur nach unserer Weisung handeln:</p>
        <ul>
          <li><strong>Supabase, Inc.</strong>, USA — Datenbank, Authentifizierung, Server-Funktionen und Medienspeicher; Hosting-Region EU${supabaseNote}.</li>
          <li><strong>Cloudflare, Inc.</strong>, USA — R2-Object-Storage für Videos, Fotos, Thumbs und Poster${r2Note}.</li>
          <li><strong>650 Industries, Inc. (Expo)</strong>, USA, und <strong>Google (Firebase Cloud Messaging)</strong> — Zustellung von Push-Benachrichtigungen. Sie erhalten das Push-Token deines Geräts und den Inhalt der Benachrichtigung: den Profilnamen, den Anzeigenamen der handelnden Person und bei Kommentaren bis zu 120 Zeichen des Kommentartexts.</li>
          <li><strong>Plus Five Five, Inc. (Resend)</strong>, USA — Versand von E-Mails zum Zurücksetzen des Passworts (E-Mail-Adresse und Einmal-Code).</li>
          ${errorMonitoringItem("de")}
          <li><strong>GitHub, Inc.</strong>, USA — Hosting dieser Website (GitHub Pages) einschließlich Server-Logs mit IP-Adressen; Rechtsgrundlage Art. 6 Abs. 1 lit. f DSGVO.</li>
        </ul>
        <p>Kaufst du Linu Plus, wickelt <strong>Google Play</strong> (Google Ireland Limited / Google LLC) den Kauf nach eigenen Bedingungen und eigener Datenschutzerklärung ab. Damit wir den Kauf deinem Konto zuordnen können, wird eine pseudonyme Konto-Kennung mit dem Kauf übermittelt, und wir prüfen den Abo-Status über die Play Developer API von Google.</p>
        <p>Eine Offenlegung kann bei gesetzlicher Pflicht oder zum Schutz von Nutzern und Dienst erfolgen. Ändern sich Dienstleister, aktualisieren wir diese Erklärung.</p>`,
      transfers: "Drittlandübermittlung",
      transfersBody:
        "Mehrere der genannten Dienstleister haben ihren Sitz in den USA oder gehören zu US-Konzernen. Soweit personenbezogene Daten in die USA übermittelt werden oder von dort aus zugänglich sind, stützen wir dies auf den Angemessenheitsbeschluss zum EU-US Data Privacy Framework (Art. 45 DSGVO), sofern der Anbieter zertifiziert ist, und andernfalls auf EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO). Die zentrale Datenhaltung liegt in der EU (Supabase eu-central-1, Frankfurt; Cloudflare R2 mit EU-Jurisdiction; Sentry-Region EU).",
      retention: "Speicherung und Löschung",
      retentionBody: `
        <p>Konto- und Familieninhalte speichern wir, solange dein Konto oder das betreffende Linu-Profil besteht. Im Einzelnen:</p>
        <ul>
          <li>Du kannst dein Konto in der App löschen. Anleitung und Web-Antrag: <a href="delete-account.html">Konto löschen</a>.</li>
          <li>Besitzt du Linu-Profile ohne weitere Mitglieder, werden diese Profile und ihre Inhalte mit dem Konto entfernt.</li>
          <li>Verlässt du ein Profil oder löschst du dein Konto, während andere Mitglieder bleiben, wirst du als Mitglied entfernt; deine Likes und Kommentare werden gelöscht. Medien und Timeline-Einträge, die du dem Profil hinzugefügt hast, bleiben für die übrigen Mitglieder erhalten und werden dem Profil-Owner zugeordnet.</li>
          <li>Owner müssen vor der Kontolöschung den Besitz übertragen, wenn ein anderes Mitglied das Profil weiter braucht.</li>
          <li>Aktivitätsereignisse (Aktivitäts-Feed) werden spätestens nach 90 Tagen gelöscht.</li>
          <li>Ansichten von Medien werden mit dem Medium oder deinem Konto gelöscht. Verlässt du ein Profil, werden sie niemandem mehr angezeigt.</li>
          <li>Codes zum Zurücksetzen des Passworts verfallen nach 10 Minuten.</li>
          <li>Push-Token werden gelöscht, sobald sie ungültig werden oder du dein Konto löschst.</li>
          <li>Kaufdaten werden mit deinem Konto gelöscht; Google speichert eigene Unterlagen nach seinen Richtlinien.</li>
          <li>Support-Anfragen, einschließlich Feedback bei der Kontolöschung, werden spätestens nach 12 Monaten gelöscht.</li>
          <li>Absturzberichte werden von Sentry spätestens nach 90 Tagen automatisch gelöscht.</li>
          <li>Datenbank-Backups werden automatisch überschrieben, in der Regel innerhalb von 30 Tagen; bis dahin können gelöschte Daten noch in Backups enthalten sein.</li>
          <li>Server-Logs der Website löscht GitHub nach eigenen Fristen.</li>
        </ul>
        <p>Bestehende Erinnerungen werden nicht allein deshalb gelöscht, weil ein Speicherlimit erreicht ist oder ein bezahlter Plan endet; neue Uploads können abgelehnt werden, bis wieder Speicher frei ist.</p>`,
      rights: "Deine Rechte",
      rightsBody: `
        <p>Im gesetzlichen Umfang hast du das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Einwilligungen kannst du jederzeit widerrufen, ohne dass die Rechtmäßigkeit der bis dahin erfolgten Verarbeitung berührt wird. Kontakt: ${privacyMail()}.</p>
        <p>Außerdem hast du das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, etwa an deinem Wohnort. Für uns zuständig ist das ${BAYLDA}.</p>`,
      objection: "Widerspruchsrecht (Art. 21 DSGVO)",
      objectionBody: `<p><strong>Soweit wir deine Daten auf Grundlage berechtigter Interessen verarbeiten (Art. 6 Abs. 1 lit. f DSGVO), kannst du dieser Verarbeitung aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen. Wir verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe nachweisen, die deine Interessen, Rechte und Freiheiten überwiegen, oder die Verarbeitung dient der Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen. Eine formlose E-Mail an ${privacyMail()} genügt.</strong></p>`,
      security: "Sicherheit",
      securityBody:
        "linu nutzt authentifizierte Zugriffe, rollenbasierte Rechte, Row-Level Security und — soweit anwendbar — signierte Medien-URLs. Absolute Sicherheit im Internet kann nicht garantiert werden. Missbrauch oder Sicherheitsvorfälle bitte an " +
        supportMail() +
        " melden.",
      cookies: "Cookies und lokale Speicherung",
      cookiesBody:
        "Diese Website speichert deine Sprachwahl nur dann im Browser (Local Storage), wenn du eine Sprache auswählst; das ist für die von dir gewünschte Funktion unbedingt erforderlich (§ 25 Abs. 2 TDDDG). Schriftarten werden von dieser Website selbst geladen; es werden keine Inhalte von Dritten eingebunden und keine Werbe- oder Analyse-Cookies gesetzt. Die Store-Buttons verbinden dich erst beim Antippen mit Google Play bzw. dem App Store. Die App speichert Sitzungs- und Einstellungsdaten auf dem Gerät, damit du angemeldet bleibst und Präferenzen behalten werden.",
      changes: "Änderungen",
      changesBody:
        "Bei Änderungen des Dienstes, der Dienstleister oder der Rechtslage aktualisieren wir diese Erklärung. Die neue Fassung erscheint mit Datum auf dieser Seite; bei wesentlichen Änderungen informieren wir dich in der App oder per E-Mail, soweit angemessen. Soweit für neue Zwecke eine Einwilligung nach DSGVO nötig ist, holen wir sie ein.",
    },
    terms: {
      title: "Nutzungsbedingungen",
      intro: `Diese Bedingungen gelten zwischen dir und ${OPERATOR.legalName}. Sie werden mit der Registrierung Vertragsbestandteil.`,
      eligibility: "Voraussetzungen und Konto",
      eligibilityBody:
        "Du musst mindestens <strong>13 Jahre</strong> alt sein und richtige Registrierungsangaben machen. Bist du unter 16, darfst du ein Konto nur mit Zustimmung deiner Eltern oder Erziehungsberechtigten anlegen und nutzen, die diesen Bedingungen für dich zustimmen. Schütze dein Passwort und melde vermuteten unbefugten Zugriff. Du bist für Aktivitäten über dein Konto verantwortlich, einschließlich versendeter Einladungen und vergebener Rollen.",
      service: "Der Dienst",
      serviceBody:
        "linu bietet private Räume (Linu-Profile) zum Speichern und Teilen von Fotos, Videos, Audio-Erinnerungen und Timeline-Einträgen mit berechtigten Mitgliedern. Die technische Speicherung kann spezialisierte Auftragsverarbeiter nutzen (z. B. Datenbank-/Auth-/Medien-Backends und Object-Storage für Videos, Fotos, Thumbs und Poster) — vertraglich gebunden und nur zum Betrieb des Dienstes. Es gibt keinen öffentlichen Social-Feed und keine Werbung auf Basis deiner Familienmedien. linu ist kein professionelles Archiv, kein Notfalldienst und keine garantierte Backup-Lösung — sichere wichtige Inhalte zusätzlich selbst.",
      content: "Deine Inhalte und Lizenz",
      contentBody: `
        <p>Du behältst die Rechte an hochgeladenen Inhalten. Für den Betrieb räumst du ${OPERATOR.legalName} eine beschränkte, weltweite, nicht ausschließliche Lizenz ein, Inhalte ausschließlich zur Bereitstellung von linu für dich und von dir berechtigte Personen zu hosten, zu speichern, zu verarbeiten, technisch abzuleiten (z. B. Vorschaubilder), zu sichern, zu übertragen und anzuzeigen. Die Lizenz endet mit Löschung der Inhalte in linu, vorbehaltlich Rest-Backups und gesetzlicher Pflichten.</p>
        <p>Du bestätigst, dass du die erforderlichen Rechte und Einwilligungen besitzt — auch für erkennbare Personen und Kinder.</p>`,
      sharing: "Einladungen und Teilen",
      sharingBody:
        "Wenn du jemanden in ein Linu-Profil einlädst oder eine Rolle zuweist, erhält diese Person Zugriff gemäß ihren Rechten. Du bist für die Auswahl vertrauenswürdiger Eingeladener und angemessener Rollen verantwortlich. Inhalte anderer bleiben in deren Verantwortung; in geteilten Profilen können Medien mehrerer Mitglieder liegen.",
      conduct: "Zulässige Nutzung",
      conductBody: `
        <p>Du verpflichtest dich, nicht:</p>
        <ul>
          <li>rechtswidrige, beleidigende, belästigende, diskriminierende, rechtsverletzende, schädliche oder sexuell ausbeuterische Inhalte hochzuladen;</li>
          <li>Inhalte hochzuladen, die du nicht teilen darfst — insbesondere mit Kindern ohne ausreichende Rechte oder Einwilligungen;</li>
          <li>fremde Konten anzugreifen, Speicher- oder Rollenlimits zu umgehen, den Dienst auszulesen/zu scrapen, Infrastruktur zu stören oder die App über das gesetzlich Zulässige hinaus zurückzuentwickeln;</li>
          <li>linu für Spam, kommerzielle Massenverteilung oder zweckfremde Nutzung einzusetzen.</li>
        </ul>
        <p>Wir dürfen Inhalte einschränken oder entfernen und Konten sperren, wenn dies gesetzlich erforderlich oder zum Schutz von Nutzern bzw. des Dienstes nötig ist (siehe „Inhalte melden“).</p>`,
      reporting: "Inhalte melden und Kontaktstelle",
      reportingBody: `
        <p>Unsere zentrale Kontaktstelle für Nutzer und Behörden nach dem Digital Services Act (Verordnung (EU) 2022/2065) ist ${contact()}. Du kannst uns auf Deutsch oder Englisch schreiben.</p>
        <p>Hältst du Inhalte in linu für rechtswidrig, melde sie an ${supportMail()} mit: einer Begründung, warum der Inhalt rechtswidrig ist, der genauen Fundstelle (Linu-Profil, Eintrag oder eine eindeutige Beschreibung), deinem Namen und deiner E-Mail-Adresse (nicht nötig bei Meldungen von Darstellungen sexuellen Kindesmissbrauchs) sowie der Erklärung, dass du die Angaben in gutem Glauben für richtig und vollständig hältst. Wir bestätigen den Eingang, prüfen die Meldung sorgfältig und objektiv und teilen dir unsere Entscheidung mit.</p>
        <p>Linu-Profile sind privat. Wir durchsuchen Inhalte nicht proaktiv und setzen keine automatisierte Moderation ein; wir handeln auf Meldungen und behördliche Anordnungen. Entfernen oder beschränken wir Inhalte oder sperren ein Konto, teilen wir der betroffenen Person die Gründe mit, soweit das Gesetz dies nicht verbietet. Gegen eine solche Entscheidung kannst du per E-Mail Einwände erheben; wir prüfen sie dann erneut. Deuten Inhalte auf eine Gefahr für Leben oder Sicherheit einer Person hin, informieren wir die zuständigen Behörden, soweit gesetzlich vorgeschrieben.</p>`,
      subscriptions: "Linu Plus, Stores und Speicher",
      subscriptionsBody: `
        <p>Kostenlose und kostenpflichtige Pläne (z. B. Linu Plus) können unterschiedliche Speicher- oder Funktionslimits haben. Bei Käufen über Google Play (bzw. künftig den Apple App Store) laufen Zahlung, Erstattungen und ein etwaiges gesetzliches Widerrufsrecht über den jeweiligen Store nach dessen Bedingungen. Vor dem Kauf zeigt der Checkout Preis, Laufzeit, Verlängerung und Kündigung.</p>
        <ul>
          <li>Speicherlimits gelten pro Billing-Konto.</li>
          <li>Du kannst ein Abo jederzeit in den Abo-Einstellungen des Stores zum Ende des laufenden Abrechnungszeitraums kündigen. Das Löschen deines linu-Kontos kündigt das Abo nicht.</li>
          <li>Bei erreichtem Limit können neue Uploads abgelehnt werden, bis Speicher frei oder ein Upgrade erfolgt ist.</li>
          <li>Bestehende Erinnerungen werden nicht allein wegen Downgrade oder Überquota gelöscht.</li>
          <li>Bei Preisänderungen informieren wir dich vorab, soweit erforderlich; Änderungen gelten für den nächsten Abrechnungszeitraum, und du kannst vor der Verlängerung kündigen.</li>
        </ul>`,
      plusChanges: "Änderungen an Linu Plus",
      plusChangesBody:
        "Wir ändern Funktionen von Linu Plus nur aus einem triftigen Grund (z. B. gesetzliche Vorgaben, Sicherheit, technische Weiterentwicklung oder geänderte Bedingungen unserer Dienstleister), ohne zusätzliche Kosten für dich und mit klarer Information vorab. Beeinträchtigt eine Änderung deinen Zugang zu Linu Plus oder dessen Nutzbarkeit mehr als nur unerheblich, kannst du das Abo innerhalb von 30 Tagen nach Zugang der Information bzw. nach der Änderung, je nachdem was später liegt, unentgeltlich kündigen; darauf weisen wir in der Information hin.",
      termination: "Sperrung und Beendigung",
      terminationBody:
        "Du kannst linu jederzeit beenden und dein Konto in der App löschen. Wir können ein kostenloses Konto mit einer Frist von mindestens 30 Tagen kündigen, damit du deine Inhalte sichern kannst. Das Recht beider Seiten zur Kündigung aus wichtigem Grund (z. B. bei schweren oder wiederholten Verstößen gegen diese Bedingungen, Sicherheitsrisiken oder rechtlichen Vorgaben) bleibt unberührt. Bei Kontolöschung gelten die Regeln der Datenschutzerklärung (einschließlich Besitz von Profilen). Funktionen des kostenlosen Plans können wir mit angemessener Ankündigung ändern oder einstellen; für Linu Plus gilt der Abschnitt „Änderungen an Linu Plus“.",
      liability: "Haftung",
      liabilityBody:
        "Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei Verletzung von Leben, Körper oder Gesundheit, nach dem Produkthaftungsgesetz sowie im Umfang einer übernommenen Garantie. Bei leichter Fahrlässigkeit haften wir nur für die Verletzung wesentlicher Vertragspflichten — also solcher Pflichten, deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht und auf deren Einhaltung du regelmäßig vertrauen darfst, etwa die sorgfältige Speicherung deiner Inhalte — und begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen. Bei Datenverlust ist die Haftung auf den Aufwand beschränkt, der bei regelmäßiger, angemessener eigener Sicherung für die Wiederherstellung erforderlich gewesen wäre. Eine ununterbrochene oder fehlerfreie Verfügbarkeit schulden wir nicht. Zwingende Verbraucherrechte bleiben unberührt.",
      termsChanges: "Änderungen dieser Bedingungen",
      termsChangesBody:
        "Über Änderungen dieser Bedingungen informieren wir dich rechtzeitig in der App oder per E-Mail. Änderungen, die Hauptleistungspflichten oder das Gleichgewicht des Vertrags betreffen, werden nur mit deiner Zustimmung wirksam; ohne Zustimmung gelten die bisherigen Bedingungen weiter.",
      law: "Anwendbares Recht und Kontakt",
      lawBody: `Anwendbares Recht und Gerichtsstand: Recht der Bundesrepublik Deutschland; Gerichtsstand am Wohnsitz des Betreibers, soweit gesetzlich zulässig. Zwingende Verbraucherschutzrechte am Wohnsitz bleiben unberührt. Fragen: ${contact()}. Support: ${supportMail()}.`,
    },
    imprint: {
      title: "Impressum",
      intro: "Anbieterkennzeichnung und Kontaktangaben für linu.",
      provider: "Anbieter",
      providerBody: address(),
      contact: "Kontakt",
      contactBody: `E-Mail: ${contact()}<br>Datenschutz: ${privacyMail()}<br>Support: ${supportMail()}<br>Kontaktformular in der App: Einstellungen → Nachricht an unser Team`,
      register: "Register- und Steuerangaben",
      registerBody:
        `Handelsregister: nicht zutreffend (Einzelunternehmen / Kleingewerbe, kein Handelsregistereintrag).<br>USt-IdNr.: ${OPERATOR.vatId}.`,
      responsibility: "Verantwortlich für Inhalte",
      responsibilityBody: `Verantwortlich: ${address()}.`,
      website: "Speicherung auf der Website",
      websiteBody:
        "Diese Seite speichert deine Sprachwahl lokal im Browser, wenn du eine Sprache auswählst. Es werden keine Cookies gesetzt und keine Inhalte von Dritten geladen.",
      dispute: "Verbraucherstreitbeilegung",
      disputeBody:
        "Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).",
    },
  },
  es: {
    common: { back: "← Volver a linu", updated: `Actualizado: ${OPERATOR.lastUpdated}` },
    home: {
      eyebrow: "Un lugar tranquilo para lo que importa",
      title: "Recuerdos, guardados cerca.",
      lead: "linu es tu álbum familiar privado y tu timeline — fotos, vídeos y momentos para quienes pertenecen ahí. Sin feed público. Sin anuncios.",
      getOn: "Consíguelo en",
      playStore: "Google Play",
      comingSoon: "Próximamente",
      appStore: "App Store",
      pillarPrivate: "Solo círculos privados",
      pillarTimeline: "Una timeline viva",
      pillarTogether: "Invita a familia y amigos",
      privacy: "Privacidad",
      terms: "Condiciones",
      imprint: "Aviso legal",
      deleteAccount: "Borrar cuenta",
      footer: "Privacidad desde el diseño.",
    },
    deleteAccount: {
      title: "Borrar tu cuenta de linu",
      intro:
        "Esta página explica cómo borrar tu cuenta de <strong>linu</strong> y los datos asociados — en la app o por correo si ya no tienes la app instalada.",
      inApp: "Borrar en la app",
      inAppBody: `
        <ol>
          <li>Abre la app <strong>linu</strong> e inicia sesión.</li>
          <li>Ve a <strong>Ajustes</strong>.</li>
          <li>Elige <strong>Borrar cuenta</strong> y confirma.</li>
        </ol>
        <p>Si aún eres propietario de un perfil Linu con otros miembros, transfiere primero la propiedad (o pide a los demás que salgan) para que el borrado pueda completarse.</p>
        <p><strong>Suscripción Plus:</strong> eliminar la cuenta no cancela una suscripción de Google Play. Cancélala antes en Google Play → Pagos y suscripciones → Suscripciones o se te seguirá cobrando.</p>`,
      webRequest: "Solicitar el borrado sin la app",
      webRequestBody: `
        <p>Escribe a <a href="mailto:${OPERATOR.support}?subject=linu%20account%20deletion%20request">${OPERATOR.support}</a> desde el correo de tu cuenta linu.</p>
        <p>Incluye:</p>
        <ul>
          <li>Asunto: <strong>linu account deletion request</strong></li>
          <li>La dirección de correo de la cuenta</li>
          <li>Confirmación de que quieres borrar la cuenta y los datos asociados</li>
        </ul>
        <p>Verificaremos la solicitud y procesaremos el borrado. No hace falta reinstalar la app.</p>`,
      whatHappens: "Qué se borra",
      whatHappensBody: `
        <ul>
          <li>Se elimina el acceso y los datos de la cuenta.</li>
          <li>Los perfiles Linu de los que eres único propietario (sin otros miembros) y su contenido se eliminan con la cuenta.</li>
          <li>Si quedan otros miembros en un perfil, se te retira como miembro y se borran tus Me gusta y comentarios. El perfil, así como los medios y entradas de la timeline que añadiste, permanecen para los demás miembros y se asignan al propietario del perfil.</li>
          <li>Los mensajes de soporte (incluido el comentario opcional al borrar la cuenta) se conservan como máximo 12 meses y luego se borran.</li>
          <li>Las copias de seguridad de la base de datos se sobrescriben automáticamente, normalmente en un plazo de 30 días.</li>
        </ul>
        <p>Más detalle: <a href="privacy.html">Política de privacidad</a>.</p>`,
      dataOnly: "Solicitar solo el borrado de datos",
      dataOnlyBody: `
        <p>Si quieres borrar datos personales concretos <strong>sin</strong> cerrar toda la cuenta, escribe a <a href="mailto:${OPERATOR.privacy}?subject=linu%20data%20deletion%20request">${OPERATOR.privacy}</a> desde el correo de tu cuenta linu.</p>
        <p>Indica qué datos (por ejemplo campos de cuenta, comentarios o medios que subiste). Tramitaremos la solicitud según el RGPD cuando aplique; parte del contenido en perfiles compartidos puede tener que permanecer para otros miembros.</p>`,
    },
    privacy: {
      title: "Política de privacidad",
      intro:
        "linu está pensado para recuerdos familiares privados — no para feeds públicos ni publicidad. Esta política explica cómo el operador trata datos personales en la app y en este sitio.",
      controller: "Responsable",
      controllerBody: `El responsable es ${address()}. Contacto general: ${contact()}. Privacidad: ${privacyMail()}.`,
      data: "Categorías de datos que tratamos",
      dataBody: `
        <p>Según el uso, podemos tratar:</p>
        <ul>
          <li><strong>Datos de cuenta</strong> — correo, nombre visible, avatar, autenticación y seguridad (p. ej. hashes de contraseña gestionados por el proveedor de autenticación, códigos de restablecimiento, sesión).</li>
          <li><strong>Perfiles Linu y membresías</strong> — nombres y avatares de perfil, roles (owner, admin, member, viewer), códigos de invitación y pertenencia a perfiles.</li>
          <li><strong>Medios y recuerdos</strong> — fotos, vídeos, recuerdos de voz grabados en la app, pies de foto, textos, entradas de la timeline, contenido tipo blog/story y metadatos como fecha de captura, dimensiones o atributos técnicos. Los vídeos de reproducción, las imágenes de visualización, miniaturas y pósteres de vídeo se almacenan con un encargado específico de object storage en la Unión Europea (véanse los destinatarios más abajo); archivos antiguos, avatares y derivados relacionados permanecen en el almacenamiento principal del backend.</li>
          <li><strong>Metadatos dentro de tus archivos</strong> — las fotos y vídeos pueden contener metadatos incrustados (p. ej. EXIF: modelo de cámara, hora de captura y, según el dispositivo y los ajustes de la cámara, la ubicación). linu solo lee la fecha de captura y la orientación y no guarda datos de ubicación en su base de datos. Sin embargo, las fotos JPEG más pequeñas y los vídeos que no necesitan compresión se guardan como archivo original, por lo que los metadatos incrustados pueden permanecer en el archivo y ser visibles para los miembros que lo descarguen. Las fotos más grandes y los archivos HEIC/PNG se recodifican, lo que elimina esos metadatos. Si no quieres compartir ubicaciones, desactiva el etiquetado de ubicación en la app de cámara o elimínalo antes de subir.</li>
          <li><strong>Interacciones</strong> — Me gusta, comentarios, eventos de actividad, tokens push y preferencias de notificación.</li>
          <li><strong>Vistas de medios</strong> — qué fotos y vídeos subidos por otras personas has visto (un elemento cuenta cuando ha estado visible en tu pantalla durante aproximadamente un segundo o lo has abierto), con la fecha de la primera vista. Solo lo ve quien subió el elemento: qué miembros del perfil de Linu lo han visto y cuándo. Puedes desactivarlo en cualquier momento en Ajustes → Vistas; a partir de entonces tus vistas no se registran y quienes suben contenido ven «No comparte vistas» en lugar de una fecha.</li>
          <li><strong>Solicitudes de soporte</strong> — mensajes que envías en la app mediante «Mensaje a nuestro equipo», junto con el correo de tu cuenta, y el comentario opcional al borrar la cuenta.</li>
          <li><strong>Datos técnicos y de seguridad</strong> — diagnósticos necesarios para operar y proteger el servicio, incluidos informes de fallos (véanse los destinatarios más abajo).</li>
          <li><strong>Datos de compra y plan</strong> — estado del plan (p. ej. gratis o Linu Plus), uso de almacenamiento y cuota y, en compras por Google Play, el token de compra, el producto y la fecha de vencimiento. Los datos de tarjeta o de pago los tratan Google o Apple; linu no los recibe.</li>
          <li><strong>Datos del sitio web</strong> — al visitar este sitio, el proveedor de alojamiento trata tu dirección IP, la hora, la página solicitada y datos del navegador en registros del servidor; tu elección de idioma se guarda localmente en el navegador.</li>
        </ul>
        <p>Para crear una cuenta son necesarios un correo electrónico, una contraseña y un nombre visible; sin ellos no podemos prestar el servicio. Todo lo demás es opcional. No tomamos decisiones automatizadas ni elaboramos perfiles en el sentido del art. 22 RGPD.</p>`,
      purposes: "Finalidades y bases legales",
      purposesBody: `
        <p>Tratamos datos personales para:</p>
        <ul>
          <li>crear y autenticar cuentas, prestar el servicio, guardar y mostrar contenido a miembros autorizados, gestionar invitaciones y roles y responder a solicitudes de soporte — <strong>art. 6.1.b RGPD</strong> (contrato);</li>
          <li>tramitar las compras de Linu Plus, verificarlas con Google Play y facilitar el almacenamiento contratado — <strong>art. 6.1.b RGPD</strong> (contrato);</li>
          <li>proteger el servicio, prevenir abusos, analizar fallos, corregir errores y servir este sitio de forma segura — <strong>art. 6.1.f RGPD</strong> (interés legítimo en un servicio seguro y estable);</li>
          <li>mostrar a quien sube contenido qué miembros del perfil han visto sus fotos y vídeos — <strong>art. 6.1.f RGPD</strong> (interés legítimo en un álbum familiar compartido en el que se sabe que los recuerdos han llegado); puedes oponerte en cualquier momento desactivando «Compartir mis vistas» en Ajustes → Vistas;</li>
          <li>enviar notificaciones push si las permites — <strong>art. 6.1.a RGPD</strong> (consentimiento); puedes retirarlo en cualquier momento en los ajustes de la app o del dispositivo;</li>
          <li>cumplir obligaciones legales (p. ej. normas fiscales o requerimientos oficiales) — <strong>art. 6.1.c RGPD</strong>.</li>
        </ul>
        <p>No vendemos datos personales, no usamos medios familiares para publicidad y no analizamos tus fotos o vídeos para entrenar modelos de marketing ni crear feeds públicos de recomendación.</p>`,
      children: "Menores y perfiles Linu",
      childrenBody:
        "Las cuentas están destinadas a personas de <strong>13 años o más</strong>. Quienes tengan menos de 16 años necesitan el consentimiento de su madre, padre o tutor legal para crear y usar una cuenta. Un perfil Linu puede describir a un menor como sujeto de los recuerdos, pero no es una cuenta con acceso propio. Los menores de 13 años no pueden crear una cuenta propia. Si sabemos que una cuenta se creó sin la edad o el consentimiento necesarios, podemos eliminarla; madres, padres y tutores pueden contactarnos en cualquier momento. Sube contenido solo si tienes los derechos y permisos necesarios, especialmente respecto a menores y otras personas identificables.",
      sharing: "Destinatarios",
      sharingBody: `
        <p>El contenido solo se comparte con los miembros invitados al perfil Linu correspondiente. Para operar linu usamos los siguientes encargados del tratamiento, vinculados por contratos de encargo (art. 28 RGPD) y que solo actúan según nuestras instrucciones:</p>
        <ul>
          <li><strong>Supabase, Inc.</strong>, EE. UU. — base de datos, autenticación, funciones de servidor y almacenamiento de medios; región de alojamiento UE${supabaseNote}.</li>
          <li><strong>Cloudflare, Inc.</strong>, EE. UU. — object storage R2 para vídeos, fotos, miniaturas y pósteres${r2Note}.</li>
          <li><strong>650 Industries, Inc. (Expo)</strong>, EE. UU., y <strong>Google (Firebase Cloud Messaging)</strong> — entrega de notificaciones push. Reciben el token push de tu dispositivo y el contenido de la notificación: el nombre del perfil, el nombre visible de quien realizó la acción y, en comentarios, hasta 120 caracteres del texto.</li>
          <li><strong>Plus Five Five, Inc. (Resend)</strong>, EE. UU. — envío de correos para restablecer la contraseña (dirección de correo y código de un solo uso).</li>
          ${errorMonitoringItem("es")}
          <li><strong>GitHub, Inc.</strong>, EE. UU. — alojamiento de este sitio web (GitHub Pages), incluidos registros del servidor con direcciones IP; base jurídica art. 6.1.f RGPD.</li>
        </ul>
        <p>Si compras Linu Plus, la compra la gestiona <strong>Google Play</strong> (Google Ireland Limited / Google LLC) según sus propias condiciones y política de privacidad. Para asignar la compra a tu cuenta se envía con ella un identificador de cuenta seudonimizado, y comprobamos el estado de la suscripción mediante la Play Developer API de Google.</p>
        <p>Podemos comunicar datos si lo exige la ley o para proteger a usuarios y al servicio. Si cambian los proveedores, actualizaremos esta política.</p>`,
      transfers: "Transferencias internacionales",
      transfersBody:
        "Varios de los proveedores indicados tienen su sede en EE. UU. o pertenecen a grupos estadounidenses. Cuando se transfieren datos personales a EE. UU. o pueden ser accesibles desde allí, la transferencia se basa en la decisión de adecuación del Marco de Privacidad de Datos UE-EE. UU. (art. 45 RGPD) si el proveedor está certificado y, en otro caso, en cláusulas contractuales tipo de la UE (art. 46.2.c RGPD). El almacenamiento principal de datos permanece en la UE (Supabase eu-central-1, Fráncfort; Cloudflare R2 con jurisdicción UE; región UE de Sentry).",
      retention: "Conservación y borrado",
      retentionBody: `
        <p>Conservamos los datos de la cuenta y el contenido familiar mientras exista tu cuenta o el perfil Linu correspondiente. En detalle:</p>
        <ul>
          <li>Puedes borrar tu cuenta en la app. Pasos y solicitud web: <a href="delete-account.html">Borrar cuenta</a>.</li>
          <li>Si eres propietario de perfiles Linu sin otros miembros, esos perfiles y su contenido se eliminan con tu cuenta.</li>
          <li>Si abandonas un perfil o borras la cuenta mientras quedan otros miembros, se te retira como miembro y se borran tus Me gusta y comentarios. Los medios y entradas de la timeline que añadiste a ese perfil permanecen para los demás miembros y se asignan al propietario del perfil.</li>
          <li>Los owners deben transferir la propiedad antes de borrar la cuenta si otro miembro necesita el perfil.</li>
          <li>Los eventos de actividad (feed de actividad) se borran como máximo a los 90 días.</li>
          <li>Las vistas de medios se borran junto con el elemento o tu cuenta. Si abandonas un perfil, dejan de mostrarse a nadie.</li>
          <li>Los códigos para restablecer la contraseña caducan a los 10 minutos.</li>
          <li>Los tokens push se borran cuando dejan de ser válidos o cuando borras tu cuenta.</li>
          <li>Los datos de compra se borran con tu cuenta; Google conserva sus propios registros según sus políticas.</li>
          <li>Las solicitudes de soporte, incluido el comentario al borrar la cuenta, se borran como máximo a los 12 meses.</li>
          <li>Sentry borra automáticamente los informes de fallos como máximo a los 90 días.</li>
          <li>Las copias de seguridad de la base de datos se sobrescriben automáticamente, normalmente en 30 días; hasta entonces, los datos borrados pueden seguir en ellas.</li>
          <li>GitHub borra los registros del servidor del sitio según sus propios plazos.</li>
        </ul>
        <p>Los recuerdos existentes no se borran solo por alcanzar un límite de almacenamiento o dejar un plan de pago; las nuevas cargas pueden rechazarse hasta que haya espacio.</p>`,
      rights: "Tus derechos",
      rightsBody: `
        <p>Dentro de los límites legales tienes derecho de acceso (art. 15 RGPD), rectificación (art. 16), supresión (art. 17), limitación del tratamiento (art. 18) y portabilidad (art. 20). Puedes retirar tu consentimiento en cualquier momento sin que ello afecte a la licitud del tratamiento anterior. Contacto: ${privacyMail()}.</p>
        <p>También puedes presentar una reclamación ante una autoridad de protección de datos, por ejemplo la de tu país de residencia. La autoridad competente para nosotros es el ${BAYLDA}.</p>`,
      objection: "Derecho de oposición (art. 21 RGPD)",
      objectionBody: `<p><strong>Cuando tratamos tus datos sobre la base de un interés legítimo (art. 6.1.f RGPD), puedes oponerte en cualquier momento por motivos relacionados con tu situación particular. Dejaremos entonces de tratarlos, salvo que acreditemos motivos legítimos imperiosos que prevalezcan sobre tus intereses, derechos y libertades, o que el tratamiento sirva para formular, ejercer o defender reclamaciones. Basta con un correo informal a ${privacyMail()}.</strong></p>`,
      security: "Seguridad",
      securityBody:
        "linu usa acceso autenticado, permisos por rol, seguridad a nivel de filas y URLs firmadas a medios cuando corresponde. Ningún servicio de internet garantiza seguridad absoluta. Informa de abusos o incidentes a " +
        supportMail() +
        ".",
      cookies: "Cookies y almacenamiento local",
      cookiesBody:
        "Este sitio guarda tu preferencia de idioma en el navegador (almacenamiento local) solo cuando eliges un idioma; es estrictamente necesario para la función que solicitas (§ 25.2 TDDDG). Las fuentes se sirven desde este propio sitio; no se cargan contenidos de terceros ni se usan cookies de publicidad o analítica. Los botones de las tiendas solo te conectan con Google Play o la App Store al pulsarlos. La app guarda sesión y preferencias en el dispositivo para mantenerte conectado.",
      changes: "Cambios",
      changesBody:
        "Actualizamos esta política cuando cambian el servicio, los proveedores o la ley. Publicaremos la versión actualizada con nueva fecha en esta página y, en cambios importantes, te informaremos en la app o por correo cuando proceda. Si el RGPD exige consentimiento para una nueva finalidad, lo solicitaremos.",
    },
    terms: {
      title: "Condiciones de uso",
      intro: `Estas condiciones regulan el uso de linu entre tú y ${OPERATOR.legalName}. Forman parte del contrato desde el registro.`,
      eligibility: "Requisitos y cuentas",
      eligibilityBody:
        "Debes tener al menos <strong>13 años</strong> y facilitar datos de registro exactos. Si tienes menos de 16 años, solo puedes crear y usar una cuenta con el consentimiento de tu madre, padre o tutor legal, que acepta estas condiciones en tu nombre. Protege tu contraseña e informa si sospechas un acceso no autorizado. Eres responsable de la actividad de tu cuenta, incluidas las invitaciones que envías y los roles que asignas.",
      service: "El servicio",
      serviceBody:
        "linu ofrece espacios privados (perfiles Linu) para guardar y compartir fotos, vídeos, audios y entradas de la timeline con miembros autorizados. El almacenamiento técnico puede usar encargados especializados (p. ej. backends de base de datos/autenticación/medios y object storage para vídeos, fotos, miniaturas y pósteres) bajo contrato y solo para operar el servicio. No hay feed social público ni publicidad basada en tus medios familiares. linu no es un archivo profesional, un servicio de emergencias ni una copia de seguridad garantizada: conserva copias independientes de lo importante.",
      content: "Tu contenido y licencia",
      contentBody: `
        <p>Conservas la titularidad de lo que subes. Para operar el servicio concedes a ${OPERATOR.legalName} una licencia limitada, mundial y no exclusiva para alojar, almacenar, tratar, crear derivados técnicos (p. ej. miniaturas), respaldar, transmitir y mostrar ese contenido solo para prestarte linu a ti y a las personas que autorices. La licencia termina al borrar el contenido en linu, sin perjuicio de copias residuales y obligaciones legales.</p>
        <p>Confirmas que tienes los derechos y permisos necesarios, incluidos los relativos a personas identificables y menores.</p>`,
      sharing: "Invitaciones y compartir",
      sharingBody:
        "Al invitar a alguien a un perfil Linu o asignar un rol, le das acceso según sus permisos. Eres responsable de elegir invitados de confianza y roles adecuados. El contenido subido por otros sigue siendo su responsabilidad; en perfiles compartidos puede haber medios de varios miembros.",
      conduct: "Uso permitido",
      conductBody: `
        <p>Te comprometes a no:</p>
        <ul>
          <li>subir contenido ilegal, abusivo, acosador, discriminatorio, infractor, malicioso o de explotación sexual;</li>
          <li>subir contenido que no tienes derecho a compartir, especialmente con menores sin derechos o permisos adecuados;</li>
          <li>intentar acceder a otras cuentas, eludir límites de almacenamiento o roles, hacer scraping, interferir con la infraestructura o hacer ingeniería inversa más allá de lo permitido por la ley;</li>
          <li>usar linu para spam, distribución comercial masiva o fines ajenos a su diseño.</li>
        </ul>
        <p>Podemos restringir o retirar contenido y suspender cuentas cuando lo exija la ley o sea necesario para proteger a usuarios o al servicio (véase «Notificar contenido»).</p>`,
      reporting: "Notificar contenido y punto de contacto",
      reportingBody: `
        <p>Nuestro punto de contacto único para usuarios y autoridades según la Ley de Servicios Digitales de la UE (Reglamento (UE) 2022/2065) es ${contact()}. Puedes escribirnos en alemán o inglés.</p>
        <p>Si consideras que un contenido de linu es ilícito, notifícalo a ${supportMail()} indicando: por qué lo consideras ilícito, dónde se encuentra exactamente (perfil Linu, entrada o una descripción clara), tu nombre y correo (no es necesario en notificaciones de material de abuso sexual infantil) y una declaración de que crees de buena fe que la notificación es exacta y completa. Confirmamos la recepción, la examinamos con diligencia y objetividad y te comunicamos nuestra decisión.</p>
        <p>Los perfiles Linu son privados. No revisamos contenidos de forma proactiva ni usamos moderación automatizada; actuamos ante notificaciones y órdenes oficiales. Si retiramos o restringimos contenido o suspendemos una cuenta, informamos a la persona afectada de los motivos, salvo que la ley lo prohíba. Puedes impugnar esa decisión por correo y la revisaremos de nuevo. Si un contenido indica una amenaza para la vida o la seguridad de alguien, informamos a las autoridades competentes conforme a la ley.</p>`,
      subscriptions: "Linu Plus, tiendas y almacenamiento",
      subscriptionsBody: `
        <p>Los planes gratuitos y de pago (p. ej. Linu Plus) pueden tener distintos límites. En compras a través de Google Play (o, cuando esté disponible, la App Store de Apple), el pago, los reembolsos y el posible derecho legal de desistimiento se gestionan a través de la tienda según sus condiciones. Antes de comprar, el checkout muestra precio, periodo, renovación y cancelación.</p>
        <ul>
          <li>Los límites de almacenamiento aplican por cuenta de facturación.</li>
          <li>Puedes cancelar una suscripción en cualquier momento en los ajustes de suscripciones de la tienda, con efecto al final del periodo de facturación en curso. Borrar tu cuenta de linu no cancela la suscripción.</li>
          <li>Si se alcanza el límite, pueden rechazarse nuevas cargas hasta liberar espacio o mejorar el plan.</li>
          <li>Los recuerdos existentes no se borran solo por una bajada de plan o exceso de cuota.</li>
          <li>Si cambian los precios de suscripción, te avisaremos con antelación cuando proceda; el cambio aplicará al siguiente periodo y podrás cancelar antes de la renovación.</li>
        </ul>`,
      plusChanges: "Cambios en Linu Plus",
      plusChangesBody:
        "Solo modificamos funciones de Linu Plus por un motivo válido (p. ej. requisitos legales, seguridad, desarrollo técnico o cambios en las condiciones de nuestros proveedores), sin coste adicional para ti y avisándote con claridad de antemano. Si un cambio perjudica de forma no insignificante tu acceso a Linu Plus o su uso, puedes cancelar la suscripción sin coste en un plazo de 30 días desde la recepción del aviso o desde el cambio, lo que ocurra más tarde; te lo indicaremos en el aviso.",
      termination: "Suspensión y terminación",
      terminationBody:
        "Puedes dejar de usar linu y borrar tu cuenta en la app en cualquier momento. Podemos resolver una cuenta gratuita con un preaviso mínimo de 30 días para que puedas guardar tu contenido. Queda a salvo el derecho de ambas partes a resolver por causa grave (p. ej. infracciones graves o reiteradas de estas condiciones, riesgos de seguridad o exigencias legales). Al borrar la cuenta, los datos se tratan según la política de privacidad (incluidas las reglas de propiedad de perfiles). Las funciones del plan gratuito pueden cambiar o suprimirse con un aviso razonable; para Linu Plus se aplica la sección «Cambios en Linu Plus».",
      liability: "Responsabilidad",
      liabilityBody:
        "Respondemos sin limitación por dolo y negligencia grave, por daños a la vida, la integridad física o la salud, conforme a la Ley alemana de responsabilidad por productos y en la medida de una garantía asumida. En caso de negligencia leve solo respondemos por el incumplimiento de obligaciones contractuales esenciales — aquellas cuyo cumplimiento hace posible la correcta ejecución del contrato y en cuyo cumplimiento puedes confiar habitualmente, como el almacenamiento cuidadoso de tu contenido — y limitado al daño previsible y típico de este tipo de contrato. En lo demás, se excluye la responsabilidad por negligencia leve. En caso de pérdida de datos, la responsabilidad se limita al esfuerzo que habría sido necesario para restaurarlos si hubieras hecho copias propias periódicas y adecuadas. No garantizamos una disponibilidad ininterrumpida o libre de errores. Quedan a salvo los derechos imperativos de los consumidores.",
      termsChanges: "Cambios en estas condiciones",
      termsChangesBody:
        "Te informaremos con antelación suficiente de los cambios en estas condiciones en la app o por correo. Los cambios que afecten a las prestaciones principales o al equilibrio del contrato solo serán efectivos con tu consentimiento; sin él, siguen aplicándose las condiciones anteriores.",
      law: "Ley aplicable y contacto",
      lawBody: `Ley y fuero: derecho de la República Federal de Alemania; fuero en el domicilio del operador en la medida legalmente permitida. Quedan a salvo las protecciones imperativas de consumidores de tu país de residencia. Preguntas: ${contact()}. Soporte: ${supportMail()}.`,
    },
    imprint: {
      title: "Aviso legal",
      intro: "Identificación del proveedor y datos de contacto de linu.",
      provider: "Proveedor",
      providerBody: address(),
      contact: "Contacto",
      contactBody: `Correo: ${contact()}<br>Privacidad: ${privacyMail()}<br>Soporte: ${supportMail()}<br>Formulario de contacto en la app: Ajustes → Mensaje a nuestro equipo`,
      register: "Registro e impuestos",
      registerBody:
        `Registro mercantil: no aplicable (autónomo / pequeño negocio, sin inscripción mercantil).<br>NIF-IVA (USt-IdNr.): ${OPERATOR.vatId}.`,
      responsibility: "Responsable editorial",
      responsibilityBody: `Responsable: ${address()}.`,
      website: "Almacenamiento en el sitio",
      websiteBody:
        "Este sitio guarda tu preferencia de idioma localmente en el navegador cuando eliges un idioma. No usa cookies ni carga contenidos de terceros.",
      dispute: "Resolución de conflictos",
      disputeBody:
        "No estamos obligados ni dispuestos a participar en procedimientos de resolución de conflictos ante una entidad de resolución alternativa de consumo (§ 36 VSBG).",
    },
  },
};

function getLang() {
  const requested = new URLSearchParams(location.search).get("lang");
  const saved = localStorage.getItem("linu-lang");
  return text[requested] ? requested : text[saved] ? saved : "en";
}

function section(title, body) {
  const wrapped = /<[a-z][\s\S]*>/i.test(body) ? body : `<p>${body}</p>`;
  return `<section><h2>${title}</h2><div class="body">${wrapped}</div></section>`;
}

function render() {
  const lang = getLang();
  const page = document.body.dataset.page;
  const data = text[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
    button.addEventListener("click", () => {
      localStorage.setItem("linu-lang", button.dataset.lang);
      const next = new URL(location.href);
      next.searchParams.set("lang", button.dataset.lang);
      location.href = `${next.pathname}?${next.searchParams.toString()}`;
    });
  });
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const value = node.dataset.i18n.split(".").reduce((obj, key) => obj?.[key], data);
    if (value) node.innerHTML = value;
  });
  if (page === "home") return;
  const d = data[page];
  const content = document.getElementById("content");
  const keys = Object.keys(d).filter((key) => key !== "title" && key !== "intro");
  content.innerHTML =
    `<h1>${d.title}</h1><p class="notice">${d.intro}</p>` +
    keys
      .filter((key) => !key.endsWith("Body"))
      .map((key) => section(d[key], d[`${key}Body`]))
      .join("");
}

render();
