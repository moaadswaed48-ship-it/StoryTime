import type { LegalDict } from '../legal-schema'

/*
 * ENGLISH MASTER of the legal pages (draft of 25 Nov 2026, terms version in src/data/terms.ts).
 * Hebrew, Arabic and Danish are written from this file. Sources: docs/LEGAL-CHECKLIST.md (duty numbers "LC n"),
 * docs/research/israel-law-raw.md, and the build itself (supabase/migrations, src/data, browser storage keys).
 * Every "LAWYER Qn" comment is an open question listed in docs/legal/LAWYER-PACK.md. Every [[...]] is a visible
 * placeholder on the page. Nothing here may state a fact that is not true of the build today (CLAUDE.md rule 4).
 */
export default {
  chrome: {
    draftTitle: 'Draft: not yet reviewed by a lawyer',
    draftBody:
      'This page is a working draft. A lawyer has not checked it yet, and it may change before StoryTime opens for sale. Marked gaps are details we have not filled in yet.',
    placeholder: 'To be filled in:',
    placeholderKey: 'Marked like this: a detail still to be filled in',
    updated: 'Draft of {date}',
    version: 'Terms version {version}',
    // LAWYER checklist Q6: which language version prevails.
    languageNote:
      'These pages exist in Arabic, Hebrew, English and Danish. [[Which language version prevails if they differ: to be decided with our lawyer]]',
    contents: 'On this page',
    otherPages: 'Other legal pages',
    backToTop: 'Back to the top',
  },

  // ---------------------------------------------------------------------------------------------------------------
  terms: {
    title: 'Terms of use',
    summary: 'The agreement between you and StoryTime: what you get, what a pass costs and how long it lasts, and what we each promise.',
    sections: {
      about: {
        title: 'Who we are',
        body: [
          // LC 1; LAWYER checklist Q7: which ID number and address a sole trader must show.
          'StoryTime is run by [[business name]], [[ID or company number]], [[postal address in Israel]].',
          'You can reach us at [[support email address]]. [[Phone number, if the law requires one]]',
          'In these terms, "we" means StoryTime and "you" means the adult who holds the account.',
        ],
      },
      service: {
        title: 'What StoryTime is',
        body: [
          'StoryTime is an online library of stories for children aged 2 to 8. Each story has a picture book, a read-along mode, a short film and an activity to do together. The site works in Arabic, Hebrew, English and Danish.',
          'Stories are grouped by age: 2 to 3, 4 to 5 and 6 to 8. We add stories over time, so the library grows.',
          'At launch, passes are sold to customers in Israel only. The free trial works everywhere.',
        ],
      },
      accounts: {
        title: 'Accounts are for adults',
        body: [
          'Only an adult aged 18 or older may open an account. A parent or a kindergarten teacher opens one account and then adds profiles for the children who will use it.',
          {
            list: [
              'A parent adds up to 5 child profiles. A profile holds only a first name or a nickname and an age group.',
              'A teacher adds a class instead of children: a class name and an age group, never the children\'s names.',
              'You are responsible for how the account is used, including by the children you let use it.',
              'Keep your password to yourself. If you think someone else has it, change it in Settings and tell us.',
            ],
          },
        ],
      },
      trial: {
        title: 'The free trial',
        body: [
          {
            list: [
              '3 stories from one age group, for 3 days, with every feature: book, read-along, film and activity.',
              'No card is needed, and the trial never turns into a payment.',
              'One trial per account and per email address, also after an account is deleted. To make this work we keep a scrambled record of the address; the {legal/privacy|privacy policy} explains it.',
              'When the 3 days end, the trial stories close. Profiles and progress stay.',
            ],
          },
        ],
      },
      passes: {
        title: 'Passes',
        body: [
          'A pass opens every story of one age group for 1, 3 or 12 months.',
          {
            list: [
              'You pay once. A pass never renews by itself, and we never charge you again without a new purchase.',
              'Access starts online right after payment, and the pass ends on the end date shown before you pay and in your purchase confirmation.',
              'One account can hold passes for more than one age group at the same time.',
              'If you buy a pass while another pass for the same age group is still running, the new one starts when the running one ends.',
              'We email you before a pass ends. That email gives the facts and a link to your account, never an offer.',
            ],
          },
          // LAWYER checklist Q3: whether section 13א (fixed-term deals) applies to these passes; Q4: reminder emails.
        ],
      },
      prices: {
        title: 'Prices and payment',
        body: [
          'Prices are shown in shekels and include VAT. The price shown at the moment you buy is the price you pay. [[Price list: not set yet]]',
          // LC 4, 16, 17. The VAT status changes whether VAT is charged at all.
          '[[Our tax status (exempt dealer or licensed dealer) and the VAT it means: to be confirmed with our accountant]]',
          'Payment is taken by [[the payment company, not chosen yet]] on its own secure page. We never see or store your card number. You receive a receipt for every payment and a credit document for every refund.',
        ],
      },
      cancel: {
        title: 'Cancelling a purchase',
        body: [
          'You may cancel a pass within 14 days of buying it, or of receiving the purchase confirmation if that came later. We refund you within 14 days of your request. A cancellation fee of at most 5% of the price or 100 shekels, whichever is lower, may be kept.',
          'The full rules, and every way to cancel, are on the {legal/refunds|refunds and cancellation} page. To cancel now, go to {cancel-purchase|Cancel a purchase}.',
        ],
      },
      ends: {
        title: 'When a pass or trial ends',
        body: [
          'The stories that the pass or trial opened close. Your account, the profiles and their reading progress stay, so you can pick up where you left off if you buy a new pass. Nothing is charged automatically.',
        ],
      },
      use: {
        title: 'Using StoryTime fairly',
        body: [
          'StoryTime is for your family, or for the class you teach. Please do not:',
          {
            list: [
              'copy, record, download, print for others, publish or sell the stories, pictures, films or activities, except where the site itself offers it;',
              'share your account or password with people outside your home or your class;',
              'collect content from the site with automated tools, or try to get around the sign-in, the age gate or the access rules;',
              'use the site to harm others or break the law.',
            ],
          },
          // LAWYER Q19: the scope of classroom use (showing a film to a class, printing an activity sheet for it).
          '[[Exactly what a teacher may do with the content in class: to be confirmed with our lawyer]]',
        ],
      },
      content: {
        title: 'Who owns the stories',
        body: [
          'The stories, pictures, films and activities on StoryTime belong to StoryTime, except where a story is credited to its author. A story by an outside author belongs to that author and is used with permission. Buying a pass gives you the right to use the content as these terms describe; it does not transfer ownership.',
          'The {legal/credits|credits and licences} page lists who made what and the outside tools we use.',
          // LAWYER checklist Q13: written assignments; the author's permission.
        ],
      },
      changes: {
        title: 'Changes to the library',
        body: [
          'We add stories and improve existing ones. Now and then we may need to fix, replace or withdraw a story.',
          // LAWYER Q20: what the customer is owed if a story is withdrawn during a pass.
          '[[What happens if a story is withdrawn while your pass is running: to be set with our lawyer]]',
          'We work to keep the site available, but it may sometimes be unavailable, for example during maintenance.',
        ],
      },
      liability: {
        title: 'Our responsibility',
        body: [
          'Nothing in these terms takes away the rights the consumer protection law gives you.',
          // LAWYER Q14: the limitation-of-liability clause; consumer law limits what may be excluded (checklist Q12).
          '[[Limits of our responsibility: to be written by our lawyer]]',
          'The activities are meant to be done with an adult. Please read each activity\'s materials and safety notes before you start.',
        ],
      },
      ending: {
        title: 'Closing an account',
        body: [
          'You can delete your account at any time in {app/settings|Settings}. Deleting it removes the account, every profile and all progress. A running pass is lost and is not refunded by deleting: to cancel a purchase within its 14 days, cancel it first.',
          // LAWYER Q15: when we may close an account, with what notice, and what happens to a running pass.
          '[[When we may close an account that breaks these terms, and what happens to a running pass: to be set with our lawyer]]',
        ],
      },
      updates: {
        title: 'Changes to these terms',
        body: [
          'Every version of these terms has a date and a version name, shown at the top of this page. We record which version you accepted when you signed up and each time you buy.',
          // LAWYER Q16: how and how long in advance we announce a change, and whether it binds existing passes.
          '[[How and how far in advance we tell you about a change: to be set with our lawyer]]',
        ],
      },
      law: {
        title: 'Law and courts',
        body: [
          // LAWYER Q17: governing law and jurisdiction clause.
          'These terms are governed by the law of the State of Israel. [[Which courts hear disputes: to be set by our lawyer]]',
        ],
      },
      contact: {
        title: 'Contact',
        body: ['Questions about these terms: [[support email address]], [[postal address in Israel]].'],
      },
    },
  },

  // ---------------------------------------------------------------------------------------------------------------
  privacy: {
    title: 'Privacy policy',
    summary: 'What we collect, why, who helps us, how long we keep it, and how to see, change, download or delete it.',
    sections: {
      short: {
        title: 'In short',
        body: [
          {
            list: [
              'We ask for little: an adult\'s email and password, and for each child only a first name or nickname and an age group.',
              'No advertising, no selling of data, and no tracking or analytics tools.',
              'We never ask for a phone number, a photo, a surname or a date of birth.',
              'Your card number goes to the payment company, never to us.',
              'You can download, correct and delete your data in Settings.',
            ],
          },
        ],
      },
      who: {
        title: 'Who is responsible',
        body: [
          '[[Business name]], [[ID or company number]], [[postal address in Israel]] is responsible for your data.',
          'Privacy questions and requests: [[privacy contact name and email address]].',
        ],
      },
      collect: {
        title: 'What we collect and why',
        body: [
          // LC 19, 20: every type and every purpose, required or optional (Privacy Authority consent opinion, 2026).
          'This is the complete list.',
          {
            table: {
              head: ['What', 'Why', 'Required?', 'Kept for'],
              rows: [
                ['Your email address', 'To sign in, and to send confirmations, receipts and reminders', 'Required', 'While the account exists'],
                ['Your password', 'To sign in. The sign-in service stores it only as a scrambled code (a hash); nobody can read it', 'Required', 'While the account exists'],
                ['Parent or teacher; site and story language', 'To show the right screens in your language', 'Required', 'While the account exists'],
                ['A child profile: first name or nickname, and age group', 'To tell profiles apart and show stories for the child\'s age', 'Age group required; the name is optional', 'Until you delete the profile or the account'],
                ['A class (teachers): class name and age group, no children\'s names', 'To show stories for the class\'s age', 'Age group required; the name is optional', 'Until you delete the class or the account'],
                ['Reading progress for each profile: last page read, film watched, activity done', 'To continue where you stopped', 'Made by using the site', 'Until you delete the profile or the account'],
                ['Your free trial: age group, dates, the 3 stories', 'To run the trial and allow one per account', 'Only if you start a trial', 'While the account exists; then see "How long we keep it"'],
                ['Purchases: pass, age group, length, dates, amount, order number, the payment company\'s reference and receipt link, cancellations and refunds', 'To give you the pass, handle cancellations and refunds, and keep the records tax law requires', 'Required to buy', '[[Period required by tax law]]; without your name after you delete the account'],
                ['Your choices: the version of the terms you accepted, that you are 18 or older, and your news choice, with the date and where you made it', 'To prove what you agreed to and respect your choice', 'Required (news is optional)', 'While the account exists'],
                ['A record of the emails we sent you: address, which email, when, and whether it arrived; addresses that bounced or marked us as spam', 'To avoid sending an email twice and to stop sending to addresses that cannot receive', 'Made by sending', '[[Period to be set]]'],
                ['A cancellation request sent by the form: email, order number and your message', 'To handle the cancellation', 'Only if you use the form', '[[Period to be set]]'],
                ['Technical sign-in records kept by the sign-in service, such as the time and the internet address (IP) of the device', 'To keep accounts secure', 'Made by signing in', '[[Period kept by the sign-in service: to be confirmed]]'],
              ],
            },
          },
          'Some settings, such as text size, are kept only in your browser. The {legal/cookies|cookies and local storage} page lists them.',
        ],
      },
      never: {
        title: 'What we never collect',
        body: [
          {
            list: [
              'A child\'s surname, photo, voice, date of birth, school or location.',
              'Your phone number, your contacts or your location.',
              'Your card number or bank details.',
              'Information from advertising networks or social media.',
            ],
          },
          'We do not show ads, we do not sell or rent data, and we do not build profiles of children or adults for marketing.',
        ],
      },
      why: {
        title: 'On what basis we use it',
        body: [
          'We use your data to give you the service you asked for, to meet our legal duties (for example tax and consumer law), and, for news emails only, with your separate consent. We use it for nothing else.',
          // LAWYER checklist Q8: wording after Amendment 13 (sections 11, 13, 14).
          '[[Wording required by the Protection of Privacy Law after Amendment 13: to be confirmed by our lawyer]]',
        ],
      },
      helpers: {
        title: 'Who helps us',
        body: [
          'A few service companies process data for us, only to run StoryTime and only on our instructions. They may not use it for their own purposes.',
          {
            table: {
              head: ['Role', 'Company', 'Where'],
              rows: [
                ['Database, sign-in and file storage', 'Supabase', '[[A data centre in the European Union: region to be confirmed when the service is set up]]'],
                ['Sending emails', 'Resend', '[[Where it stores and processes data: to be confirmed]]'],
                ['Hosting the site and delivering it quickly', 'Cloudflare (at launch)', '[[Where it processes data: to be confirmed]]'],
                ['Payments, receipts and refunds', '[[Israeli payment company, not chosen yet]]', '[[To be confirmed]]'],
              ],
            },
          },
          // LAWYER Q18: processing agreements with each company.
          '[[Written agreements with each company about how it handles data: to be signed before launch]]',
          'We may also give data to an authority when the law requires us to.',
        ],
      },
      abroad: {
        title: 'Data stored outside Israel',
        body: [
          'Some of these companies keep data outside Israel. The law allows this to countries whose protection is no lower than Israel\'s, which includes the member states of the European Union.',
          // LAWYER Q18: the basis for any transfer outside the EU (for example to the United States) under the 2001 regulations.
          '[[The legal basis for any transfer to a country outside the European Union: to be confirmed by our lawyer]]',
        ],
      },
      kept: {
        title: 'How long we keep it',
        body: [
          'We keep your data while your account exists. When you delete a profile, its progress is deleted with it. When you delete the account, we delete the account, your email address in the account, every profile, all progress, your choices, your trial and your passes.',
          'A few records stay after deletion, and only these:',
          {
            list: [
              'Purchase and refund records, without your name, because tax law requires them. [[How long: period required by tax law]]',
              'A trial record: a scrambled code made from your email address (a salted hash) and the day your trial started. It holds no email and no name, nobody can open it through the site, and it is used only to refuse a second free trial to the same address. [[How long: proposed 2 years, to be confirmed by our lawyer]]',
              'The record of emails already sent to you (which email, in which language, when, and whether it arrived), without your address: in each record the address is replaced by the same kind of scrambled code, at once for earlier emails and as soon as the email confirming the deletion has gone out. Only if an email to you bounced or you marked one as spam does the address stay, on our do-not-send list. [[How long: to be set]]',
              'A cancellation request you sent by the form. [[How long: to be set]]',
              'A note that the account was deleted and when, without your email.',
            ],
          },
          // LAWYER checklist Q10: what may be kept after deletion and for how long; whether the hash is personal data.
          '[[Backup copies kept by the database service, and for how long: to be confirmed]]',
        ],
      },
      rights: {
        title: 'Your rights and how to use them',
        body: [
          {
            list: [
              'See and download your data: {app/settings|Settings}, "Your data", "Download my data". The file holds your account, profiles, progress, choices, trial and purchases.',
              'Correct it: change profiles, language and news in Settings. For anything else, write to us.',
              'Delete it: delete a profile, or the whole account, in Settings.',
              'Stop news emails: untick news in Settings, or use the link at the bottom of any news email.',
              'For the email records or anything not in the file, write to [[privacy contact email address]].',
            ],
          },
          // LAWYER checklist Q8: deadlines for answering access, correction and deletion requests.
          'We answer requests [[within the time the law sets: to be confirmed by our lawyer]].',
        ],
      },
      children: {
        title: 'Children',
        body: [
          'StoryTime is made for children, but only adults hold accounts and make every choice.',
          {
            list: [
              'A parent creates each child profile. We ask only a first name or nickname, which can be any word, and an age group.',
              'A teacher enters a class, never the children\'s names.',
              'Children\'s screens carry no ads, no offers and no tracking. Buying, settings and anything about money sit behind a grown-up check.',
              'The parent can see, change and delete each profile and its progress at any time.',
            ],
          },
          // LAWYER checklist Q9: whether nickname + age group is outside the sensitive categories; parent's consent.
          '[[Confirmation that a parent\'s consent covers a child\'s profile as described: to be confirmed by our lawyer]]',
        ],
      },
      security: {
        title: 'How we protect it',
        body: [
          {
            list: [
              'Every connection to the site is encrypted.',
              'The database itself lets each account reach only its own data.',
              'Passwords are stored only as a scrambled code.',
              'Only the owner\'s account can open the owner\'s area, and changes to content, passes and refunds are logged.',
            ],
          },
          // LAWYER Q21: breach duties at the basic security level and what we tell users.
          'If data is ever exposed, [[what we will do and whom we will tell: to be set with our lawyer]].',
        ],
      },
      news: {
        title: 'News emails',
        body: [
          'We send news about new stories only if you ticked the news box. It is never ticked in advance, and you can untick it at any time in Settings or with the link in every news email.',
          // LC 33-36; LAWYER checklist Q5 (the marking in other languages) and Q4.
          'Each news email is marked as an advertisement in its subject line, in Hebrew ("פרסומת") and in the email\'s language.',
          'Service emails, such as confirmations, receipts and the reminder before a pass ends, are always sent and never carry an offer.',
        ],
      },
      cookies: {
        title: 'Cookies',
        body: ['We use no tracking or advertising cookies. What the site keeps in your browser, and why, is on the {legal/cookies|cookies and local storage} page.'],
      },
      updates: {
        title: 'Changes to this policy',
        body: ['When this policy changes, we update the date at the top. [[How we tell account holders about an important change: to be set with our lawyer]]'],
      },
      complaints: {
        title: 'Questions and complaints',
        body: [
          'Please write to us first: [[privacy contact email address]]. You may also complain to the Privacy Protection Authority at the Israeli Ministry of Justice. [[The Authority\'s contact details]]',
        ],
      },
    },
  },

  // ---------------------------------------------------------------------------------------------------------------
  refunds: {
    title: 'Refunds and cancellation',
    summary: 'How to cancel a pass within 14 days, how the refund works, and what happens to your access.',
    sections: {
      short: {
        title: 'In short',
        body: [
          {
            list: [
              'You may cancel a pass within 14 days.',
              'We refund you within 14 days of your request.',
              'We may keep a fee of at most 5% of the price or 100 shekels, whichever is lower.',
              'The free trial costs nothing, so it needs no cancelling. Passes never renew, so there is nothing to stop.',
            ],
          },
        ],
      },
      right: {
        title: 'Your right to cancel',
        body: [
          // LC 5; LAWYER checklist Q1: any exception for online access in the 2010 Cancellation Regulations.
          'You may cancel a pass within 14 days of the day you bought it, or of the day you received the purchase confirmation, whichever is later. This holds even if you have already started using the pass.',
        ],
      },
      how: {
        title: 'How to cancel',
        body: [
          'Use whichever way suits you:',
          {
            steps: [
              'Signed in: go to {cancel-purchase|Cancel a purchase}, or to your passes in {app/settings|Settings}, and choose "Cancel this purchase". It takes one step after a grown-up check.',
              'Not signed in: fill in the form on the {cancel-purchase|Cancel a purchase} page with the email used for the purchase and the order number from your purchase confirmation.',
              'By email: [[email address for cancellations]].',
              'By post: [[postal address in Israel]].',
            ],
          },
          // LC 8; LAWYER checklist Q2: whether phone and registered mail must also be accepted.
          '[[By phone, if the law requires it: number to be added]]',
          'We confirm every cancellation in writing, by email.',
        ],
      },
      refund: {
        title: 'Your refund',
        body: [
          {
            list: [
              'We refund you within 14 days of receiving your request and cancel the charge with the payment company. [[How the refund reaches you (same card, other means): to be confirmed with the payment company]]',
              'We may keep a cancellation fee of at most 5% of the price or 100 shekels, whichever is lower. [[Whether we keep a fee at all: owner\'s decision]]',
              'You receive a credit document for the refund.',
            ],
          },
          // LC 6; LAWYER checklist Q1: whether anything may be deducted for the time the pass was used (14ה(ב1)).
          '[[Whether any amount may be deducted for the days the pass was already used: to be confirmed by our lawyer. Until then we deduct nothing for use.]]',
        ],
      },
      ourFault: {
        title: 'When the fault is ours',
        body: [
          'If you cancel because of a fault on our side, for example the stories do not open, the pass is not what we described, or access came late, we refund the full price within 14 days, with no fee.',
        ],
      },
      longer: {
        title: 'A longer period for some customers',
        body: [
          // LC 7; LAWYER Q22: whether and how this applies to a purely online sale.
          'People with disabilities, people aged 65 or older and new immigrants (within 5 years of immigrating) may have up to 4 months to cancel, if the sale included a conversation with us. Our passes are sold online only, but if this applies to you, tell us when you cancel.',
          '[[Exact conditions of this right: to be confirmed by our lawyer]]',
        ],
      },
      after: {
        title: 'After you cancel',
        body: [
          {
            list: [
              'Access opened by that pass ends at once.',
              'Your account, profiles and reading progress stay.',
              'Other passes on the account are not affected.',
            ],
          },
        ],
      },
      nothing: {
        title: 'Nothing to stop',
        body: [
          'The free trial needs no card and never turns into a payment. Passes are paid once and never renew. There is no subscription to stop.',
        ],
      },
      deleting: {
        title: 'Deleting the account is not cancelling',
        body: [
          'Deleting your account does not refund a pass. If you want your money back within the 14 days, cancel the purchase first, then delete the account if you wish.',
        ],
      },
      contact: {
        title: 'Seller and contact',
        body: ['[[Business name]], [[ID or company number]], [[postal address in Israel]], [[email address for cancellations]].'],
      },
    },
  },

  // ---------------------------------------------------------------------------------------------------------------
  accessibility: {
    title: 'Accessibility statement',
    summary: 'How we make StoryTime usable for everyone, what is not there yet, and how to tell us about a problem.',
    sections: {
      commitment: {
        title: 'Our aim',
        body: [
          // LC 29-32; LAWYER checklist Q11: exemption figures and the version of the standard the regulations cite.
          'We want every child and every adult to be able to use StoryTime. We build the site to the Web Content Accessibility Guidelines (WCAG) 2.1, level AA, which Israeli Standard 5568 is based on. [[Version of Israeli Standard 5568 that applies: to be confirmed]]',
        ],
      },
      done: {
        title: 'What we have built so far',
        body: [
          {
            list: [
              'Phone first: every page works on a small screen, with large buttons and links.',
              'Buttons and links are standard ones that work with a keyboard, and the one you are on is clearly outlined.',
              'Nothing is hidden behind hovering with a mouse.',
              'The words of each book are real text, so screen readers can read them, and the reader has a larger text size.',
              'Films have captions in four languages, switched on from the start.',
              'If your device asks for less motion, or cannot show 3D, the book becomes a flat book with no page-turn animation.',
              'Arabic and Hebrew pages run right to left.',
              'Screens for small children work by pictures, not words.',
            ],
          },
        ],
      },
      gaps: {
        title: 'What is not there yet',
        body: [
          'We are honest about what is still missing:',
          {
            list: [
              'The site has not yet been tested in Safari on iPhone and iPad.',
              'There are no recorded voices yet; read-along uses test recordings.',
              'A full check against the standard has not been done yet. We will do it before sales open.',
              'In Arabic and Hebrew, a film\'s timeline still runs from left to right.',
              'The site\'s final colours and fonts are still being designed; contrast will be checked again when they are set.',
              'The payment page belongs to the payment company, which we have not chosen yet.',
            ],
          },
        ],
      },
      contact: {
        title: 'Tell us about a problem',
        body: [
          'If something is hard to use, or you need an adjustment, please tell us:',
          { list: ['Accessibility contact: [[name]]', 'Email: [[email address]]', 'Phone: [[phone number, if any]]', 'Post: [[postal address in Israel]]'] },
          '[[How quickly we answer: to be set]]',
        ],
      },
      date: {
        title: 'Date of this statement',
        body: ['This statement was written on 25 November 2026. [[Date of the last full accessibility check]]'],
      },
    },
  },

  // ---------------------------------------------------------------------------------------------------------------
  credits: {
    title: 'Credits and licences',
    summary: 'Who wrote and made what you see on StoryTime, and the outside tools we use, with their licences.',
    sections: {
      stories: {
        title: 'Stories',
        body: [
          'Stories written by StoryTime are labelled as StoryTime\'s.',
          // LAWYER checklist Q13: the author's permission and how she wishes to be credited.
          'A story written by an outside author is credited to that author and remains theirs; we use it with permission. [[Author\'s name as she wishes it shown, and the date of her written permission]]',
        ],
      },
      art: {
        title: 'Pictures, films and sounds',
        body: [
          'The pictures, films, characters and sounds are drawn and animated in computer code by StoryTime. We do not use AI tools that make pictures or videos.',
          'There are no recorded voices yet. When there are, each voice will be credited here. [[Voices and their recording service]]',
        ],
      },
      fonts: {
        title: 'Fonts',
        body: ['The site downloads no fonts: it uses the fonts already on your device. [[If the brand adds fonts, each font and its licence will be listed here]]'],
      },
      code: {
        title: 'Code libraries',
        body: [
          'StoryTime is built with these open libraries. We thank their makers.',
          {
            table: {
              head: ['Library', 'Made by', 'Licence'],
              rows: [
                ['React, React DOM', 'Meta Platforms, Inc. and affiliates', 'MIT'],
                ['React Router', 'React Training LLC, Remix Software Inc.', 'MIT'],
                ['GSAP', 'GreenSock', 'GreenSock standard no-charge licence'],
                ['three.js', 'three.js authors', 'MIT'],
                ['React Three Fiber, drei', 'Poimandres (pmndrs)', 'MIT'],
                ['Zustand', 'Paul Henschel and contributors', 'MIT'],
                ['Media Chrome', 'Mux, Inc.', 'MIT'],
                ['ce-la-react', 'Google LLC', 'BSD-3-Clause'],
                ['Supabase JavaScript client', 'Supabase', 'MIT'],
                ['React Email', 'Plus Five Five, Inc. (Resend)', 'MIT'],
                ['Tailwind CSS', 'Tailwind Labs, Inc.', 'MIT'],
                ['isbot', 'isbot contributors', 'Unlicense (public domain)'],
              ],
            },
          },
          'These libraries use others in turn, each under its own licence. [[Full list of every library and its licence: to be generated before launch]]',
        ],
      },
      copyright: {
        title: 'Copyright',
        body: ['© 2026 [[business name]]. All rights reserved in StoryTime\'s stories, pictures, films and activities. A story credited to its author remains that author\'s.'],
      },
    },
  },

  // ---------------------------------------------------------------------------------------------------------------
  cookies: {
    title: 'Cookies and local storage',
    summary: 'What the site keeps in your browser and why. No tracking cookies, no ads, nothing to accept.',
    sections: {
      short: {
        title: 'In short',
        body: [
          'StoryTime uses no advertising, analytics or tracking cookies. It keeps a few small items in your browser\'s own storage, only so that the site works: to keep you signed in and to remember settings. That is why there is no cookie banner to accept.',
          // LC 38; LAWYER checklist Q12: Israeli rules on cookies and local storage.
          '[[Whether the hosting service sets any cookie needed for security, once the site is live: to be confirmed at launch]]',
        ],
      },
      what: {
        title: 'What is kept and why',
        body: [
          {
            table: {
              head: ['Item', 'What it does', 'How long'],
              rows: [
                ['Sign-in (sb-…-auth-token)', 'Keeps you signed in on this device', 'Until you sign out'],
                ['Reading and film settings (storytime.prefs…)', 'Text size, captions, automatic page turn, shelf or list', 'Until you clear the browser\'s storage'],
                ['Open profile (storytime.activeLearner…)', 'Which child\'s profile was open last', 'Until you clear the browser\'s storage'],
                ['Film position (storytime.film…)', 'Where a film stopped, to continue from there', 'Until the film ends, or you clear the storage'],
                ['Grown-up check (storytime.gate.passedAt)', 'Remembers for 10 minutes that a grown-up answered the check', 'Until the tab is closed'],
                ['Email being confirmed (storytime.pendingEmail)', 'Shows your address on the "check your email" page', 'Until the tab is closed'],
                ['Small notices (storytime.access.dismissed, storytime.justDeleted)', 'Remembers that you closed a notice, or that an account was just deleted', 'Until the tab is closed'],
              ],
            },
          },
          'These items stay on your device. The settings are not sent to us.',
        ],
      },
      testMode: {
        title: 'While the site is in test mode',
        body: [
          'Before sales open, the site can run in a test mode, and a notice on the screen says so. In test mode, accounts, profiles and progress are kept only in this browser (storytime.local…), not on a server.',
        ],
      },
      others: {
        title: 'Other companies',
        body: [
          'No other company places cookies through StoryTime. When you pay, you go to the payment company\'s own page, which has its own cookie rules. [[Payment company and its cookie policy]]',
        ],
      },
      control: {
        title: 'Your control',
        body: ['You can delete everything the site keeps by clearing this site\'s data in your browser settings. You will then need to sign in again, and settings go back to their defaults.'],
      },
      updates: {
        title: 'If this changes',
        body: ['If we ever want to add an optional cookie or a measuring tool, we will ask you first with a clear choice, and update this page.'],
      },
    },
  },
} satisfies LegalDict
