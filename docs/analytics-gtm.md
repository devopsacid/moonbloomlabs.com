# Analytics: GTM + GA4 with Consent Mode v2

Container `GTM-KVR9LDXZ` (default in `src/config/site.ts`, override with `PUBLIC_GTM_ID`, empty = off).
Production builds only; `npm run dev` sends nothing.

## What the site does (code)

- `src/scripts/consent.ts` sets Consent Mode v2 defaults **before** GTM loads: everything `denied`.
  GTM loads at once (advanced mode: cookieless pings only until consent).
- Banner (`Base.astro`): "Decline" / "Allow analytics", equal weight. "Allow" grants only
  `analytics_storage`; ad signals stay denied (no ads run). Choice kept in `localStorage['mb-consent']`.
  Footer "Cookie settings" reopens it.
- dataLayer events (no personal data, no form contents):

| event                 | when                               | params                             |
| --------------------- | ---------------------------------- | ---------------------------------- |
| `generate_lead`       | contact form sent successfully     | `form: contact`                    |
| `cta_click`           | click on any `.btn` link           | `cta_text`, `cta_id`, `link_url`   |
| `contact_email_click` | click on a `mailto:` link          |                                    |
| `language_switch`     | language switcher                  | `language`                         |
| `faq_open`            | FAQ item opened                    | `question`                         |
| `consent_update`      | banner choice                      | `consent: granted/denied`          |

The no-JS form path lands on the thank-you pages (`/thanks/`, `/sk/dakujeme/`, ...): count a page
view there as a lead too.

## What to set up in GTM / GA4 (owner)

1. GA4: create the property, accept the **data processing terms** (Admin → Account details),
   set data retention (14 months recommended), enable **Enhanced measurement** (scroll, outbound
   clicks, file downloads). Then fill the `[TODO]` in the privacy policy's analytics section.
2. GTM: one **Google tag** with the GA4 Measurement ID, trigger *Initialization – All Pages*.
3. GTM: one **GA4 Event** tag per event above, trigger *Custom Event* with that name, event
   parameters from Data Layer Variables of the same names.
4. GA4: mark `generate_lead` as a **key event** (conversion).
5. Consent: Google tags have built-in consent checks; leave "additional consent" empty.
6. Do **not** use *Custom HTML* tags: the CSP (`public/.htaccess`) forbids inline scripts, they
   would silently fail. Other vendors need their domains added to the CSP first.
7. Check with GTM **Preview** on the live site before publishing the container.
