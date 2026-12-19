(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AppLogic = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const SERVICES_BLOCK = `*हमारी अन्य सेवाएँ (Other Services):*
• Website & GMB Profile Creation
• Magic QR Code (Reviews & Menu/Catalog)
• AI Video Ads & Meta Ads (FB / Insta)
• Official WhatsApp API Setup & Data Tools
• Social Media Growth Services`;

  const TEMPLATE_VARIANTS = [
    {
      open: 'नमस्ते सर! 🙏\nमैंने Google Maps पर *{name}* की प्रोफाइल देखी — बहुत अच्छी है, लेकिन अभी तक आपकी कोई Professional Website नहीं दिखी।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम Affordable Price में Photos, Services, WhatsApp Button और Location के साथ Professional Website बनाते हैं।',
      close: 'क्या मैं आपको एक Website Demo दिखाऊँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल देखी — आपका काम काफी अच्छा है, लेकिन आपकी Business Website अभी ऑनलाइन नहीं दिखी।',
      mid: 'मैं *Priyanshu Digital Services* से बात कर रहा हूँ। हम बजट में Photos, Services, WhatsApp Button और Google Location के साथ Professional Website तैयार करते हैं।',
      close: 'अगर आप चाहें तो मैं आपको एक फ्री Website Demo भेज सकता हूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nअभी Google Maps पर *{name}* देखा — आपकी प्रोफाइल बढ़िया है, बस एक Professional Website की कमी दिखी।',
      mid: 'हम *Priyanshu Digital Services* में Affordable Price पर Photos, Services, Direct WhatsApp Button और Map Location के साथ Website बनाते हैं।',
      close: 'क्या मैं आपको एक छोटा Website Demo दिखाऊँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्कार सर! 🙏\n*{name}* की Google Maps लिस्टिंग देखी — काफी अच्छी रेटिंग और काम है, लेकिन Website लिंक अभी जुड़ा नहीं है।',
      mid: '*Priyanshu Digital Services* की तरफ़ से हम कम बजट में Photos, Services लिस्ट, WhatsApp Chat Button और Map Location के साथ Website बनाते हैं।',
      close: 'क्या आप *{name}* के लिए एक Website Demo देखना चाहेंगे?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते जी! 🙏\nमैंने अभी Google पर *{name}* सर्च किया — आपकी प्रोफाइल अच्छी है, पर एक Professional Website होने से नए कस्टमर और आसानी से जुड़ सकते हैं।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम Affordable Price में Photos, Services, WhatsApp Button और Google Location के साथ पूरी Website तैयार करके देते हैं।',
      close: 'अगर ठीक लगे तो मैं आपको एक Sample Website Demo भेज दूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nGoogle Maps पर *{name}* देखकर संपर्क किया — आपकी प्रोफाइल बढ़िया है, लेकिन अभी कोई Official Website नहीं दिखी।',
      mid: 'हम *Priyanshu Digital Services* में बिज़नेस के लिए Photos, Services, Direct WhatsApp Button और Location मैप के साथ किफ़ायती Website डिज़ाइन करते हैं।',
      close: 'क्या मैं आपको 2 मिनट में एक Demo दिखा सकता हूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'हेलो सर! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल बहुत अच्छी लगी, बस एक Professional Website न होने से ऑनलाइन पहचान अधूरी लगती है।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ — हम कम खर्च में Photos, Services, WhatsApp Button और Location के साथ तेज़ और मोबाइल-फ्रेंडली Website बनाते हैं।',
      close: 'क्या मैं आपको हमारे काम का एक Demo भेजूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nआज Google Maps पर *{name}* देखा। आपकी लोकेशन और प्रोफाइल अच्छी है, लेकिन कस्टमर्स के लिए Website अभी उपलब्ध नहीं है।',
      mid: '*Priyanshu Digital Services* में हम Affordable Price पर Photos, Services, WhatsApp Button और Map Location वाली Professional Website बनाते हैं।',
      close: 'क्या आप एक Live Website Demo देखना पसंद करेंगे?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्कार! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल चेक की — काम शानदार है, पर बिना Website के कई ऑनलाइन ग्राहक छूट जाते हैं।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम बहुत वाजिब दाम में Photos, Services, WhatsApp Button और Location के साथ Professional Website तैयार करते हैं।',
      close: 'बताइए, क्या मैं आपको एक Website Demo लिंक शेयर करूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nमैंने Google Maps पर *{name}* देखा — आपकी प्रोफाइल अच्छी बनी है, लेकिन अभी तक आपकी कोई Business Website नहीं दिखी।',
      mid: 'हम *Priyanshu Digital Services* से हैं और छोटे-बड़े बिज़नेस के लिए Photos, Services, WhatsApp Button व Location के साथ Affordable Website बनाते हैं।',
      close: 'क्या मैं आपको एक Quick Demo भेज सकता हूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते जी! 🙏\nGoogle Maps पर *{name}* की जानकारी देखी — सब कुछ अच्छा है, बस एक Professional Website जोड़ने से भरोसा और बढ़ता है।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम कम बजट में Photos, Services, Direct WhatsApp Button और Google Map Location के साथ Website बनाते हैं।',
      close: 'अगर समय हो तो क्या मैं आपको एक Website Demo दिखाऊँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\n*{name}* को Google Maps पर देखा — आपकी प्रोफाइल अच्छी है, लेकिन आपकी अपनी Website अभी लाइव नहीं है।',
      mid: '*Priyanshu Digital Services* में हम Photos, Services, WhatsApp Button और Location के साथ Affordable Price पर Professional Website बनाकर देते हैं।',
      close: 'क्या मैं आपको इसी तरह की एक Demo Website भेज दूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्कार सर! 🙏\nGoogle Maps पर *{name}* देखकर मैसेज किया — आपकी प्रोफाइल बढ़िया है, पर एक Professional Website आपके बिज़नेस को और आगे ले जा सकती है।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम किफ़ायती रेट में Photos, Services, WhatsApp Button और Location के साथ Website डिज़ाइन करते हैं।',
      close: 'क्या आप एक छोटा-सा Demo देखना चाहेंगे?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल देखी — बहुत अच्छा लगा, लेकिन अभी तक आपकी कोई Professional Website नहीं मिली।',
      mid: 'हम *Priyanshu Digital Services* से हैं। हम Affordable Price में Photos, Services, WhatsApp Enquiry Button और Location के साथ Website तैयार करते हैं।',
      close: 'क्या मैं आपको एक Sample Demo भेज सकता हूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nमैंने अभी Google Maps पर *{name}* विज़िट किया — आपकी प्रोफाइल अच्छी है, बस एक Official Website की कमी महसूस हुई।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ — हम बजट के अंदर Photos, Services, WhatsApp Button और Map Location के साथ Professional Website बनाते हैं।',
      close: 'अगर आप कहें तो एक Website Demo दिखाऊँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'हेलो सर! 🙏\nGoogle Maps पर *{name}* की लिस्टिंग देखी — प्रोफाइल अच्छी है, लेकिन अगर आपकी Website भी हो तो ग्राहक सीधे सेवाएँ देख सकते हैं।',
      mid: '*Priyanshu Digital Services* में हम Affordable Price पर Photos, Services, WhatsApp Button और Location के साथ Complete Website बनाते हैं।',
      close: 'क्या मैं आपको एक Demo लिंक भेजूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nGoogle Maps पर *{name}* देखा — आपकी प्रोफाइल बढ़िया है, पर अभी कोई Professional Website लिंक नहीं दिखा।',
      mid: 'मैं *Priyanshu Digital Services* से हूँ। हम बहुत सही कीमत में Photos, Services, Direct WhatsApp Button और Google Location के साथ Website बनाते हैं।',
      close: 'क्या आप *{name}* के लिए एक Demo देखना चाहेंगे?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्कार जी! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल देखने के बाद संपर्क किया — आपका काम अच्छा है, बस एक Professional Website की ज़रूरत दिखी।',
      mid: 'हम *Priyanshu Digital Services* से हैं और Affordable Price में Photos, Services, WhatsApp Button व Location के साथ Website बनाकर देते हैं।',
      close: 'क्या मैं आपको एक Website Demo शेयर कर सकता हूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nGoogle Maps पर *{name}* की प्रोफाइल काफी अच्छी दिखी, लेकिन आपकी Business Website अभी तक नहीं दिखी।',
      mid: 'मैं *Priyanshu Digital Services* से बात कर रहा हूँ। हम कम बजट में Photos, Services, WhatsApp Button और Location के साथ प्रोफेशनल Website बनाते हैं।',
      close: 'अगर आप चाहें तो अभी एक Demo दिखा दूँ?\nधन्यवाद!\nPriyanshu Digital Services'
    },
    {
      open: 'नमस्ते सर! 🙏\nअभी Google Maps पर *{name}* की प्रोफाइल देखी — बहुत बढ़िया है, लेकिन एक Professional Website होने से कस्टमर कन्वर्ज़न तेज़ होता है।',
      mid: 'हम *Priyanshu Digital Services* में Affordable Price पर Photos, Services, WhatsApp Button और Location के साथ Website तैयार करते हैं।',
      close: 'क्या मैं आपको एक Website Demo दिखाऊँ?\nधन्यवाद!\nPriyanshu Digital Services'
    }
  ];

  const DEFAULT_TEMPLATES = TEMPLATE_VARIANTS.map(
    (v) => `${v.open}\n\n${v.mid}\n\n${SERVICES_BLOCK}\n\n${v.close}`
  );

  /**
   * Clean a phone number:
   * - Strip spaces, dashes, +, parentheses, etc. (digits only)
   * - Remove leading 0 on 11-digit numbers (e.g., 09876543210 -> 9876543210)
   * - Prepend configurable default country code (default: '91') for 10-digit numbers
   */
  function cleanPhoneNumber(rawPhone, defaultCountryCode = '91') {
    if (!rawPhone) return '';
    let digits = String(rawPhone).replace(/\D/g, '');
    if (!digits) return '';

    const cc = String(defaultCountryCode || '91').replace(/\D/g, '') || '91';

    // Strip international 00 prefix if present
    if (digits.startsWith('00') && digits.length > 10) {
      digits = digits.slice(2);
    }

    // Remove leading 0 on 11-digit Indian (or local) numbers
    if (digits.length === 11 && digits.startsWith('0')) {
      digits = digits.slice(1);
    }

    // Prepend default country code for 10-digit numbers
    if (digits.length === 10) {
      digits = cc + digits;
    }

    return digits;
  }

  /**
   * Split a single CSV line respecting double quotes.
   */
  function splitCsvLine(line) {
    const fields = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        fields.push(current);
        current = '';
      } else {
        current += ch;
      }
    }
    fields.push(current);
    return fields.map((f) => f.trim());
  }

  function looksLikeHeader(name, phoneRaw) {
    const n = (name || '').toLowerCase().trim();
    const p = (phoneRaw || '').toLowerCase().trim();
    const nameHeaders = ['name', 'business', 'business name', 'contact', 'customer', 'client'];
    const phoneHeaders = ['phone', 'mobile', 'number', 'contact', 'whatsapp', 'tel', 'phone number'];
    return nameHeaders.includes(n) && phoneHeaders.some((h) => p.includes(h));
  }

  /**
   * Parse pasted text or CSV content into contact objects.
   * Supports:
   * - "Name \t Phone" (tab-separated, even if name has commas)
   * - "Name, Phone" (comma-separated, including unquoted commas in name by taking last field as phone)
   * - Quoted CSV '"Name, Inc", "+91 98765-43210"'
   */
  function parseContactsText(text, defaultCountryCode = '91') {
    if (!text || typeof text !== 'string') {
      return { contacts: [], skipped: [] };
    }

    const lines = text.split(/\r?\n/);
    const contacts = [];
    const skipped = [];

    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i].trim();
      if (!rawLine) continue;

      let name = '';
      let phoneRaw = '';

      if (rawLine.includes('\t')) {
        const parts = rawLine.split('\t').map((p) => p.trim());
        if (parts.length === 2) {
          name = parts[0];
          phoneRaw = parts[1];
        } else if (parts.length > 2) {
          // Prefer last column if it contains enough digits, otherwise second column
          const lastDigits = parts[parts.length - 1].replace(/\D/g, '');
          const secondDigits = parts[1].replace(/\D/g, '');
          if (lastDigits.length >= 7) {
            phoneRaw = parts[parts.length - 1];
            name = parts.slice(0, -1).join(' ').trim();
          } else if (secondDigits.length >= 7) {
            name = parts[0];
            phoneRaw = parts[1];
          } else {
            name = parts[0];
            phoneRaw = parts[parts.length - 1];
          }
        }
      } else if (rawLine.includes(',')) {
        const fields = splitCsvLine(rawLine);
        if (fields.length === 2) {
          name = fields[0];
          phoneRaw = fields[1];
        } else if (fields.length > 2) {
          // Handle unquoted commas inside business/contact names by using the last field as phone
          const lastDigits = fields[fields.length - 1].replace(/\D/g, '');
          if (lastDigits.length >= 7) {
            phoneRaw = fields[fields.length - 1];
            name = fields.slice(0, -1).join(', ').trim();
          } else {
            // Fallback: find the first field with >= 7 digits
            const phoneIdx = fields.findIndex((f, idx) => idx > 0 && f.replace(/\D/g, '').length >= 7);
            if (phoneIdx !== -1) {
              phoneRaw = fields[phoneIdx];
              name = fields.slice(0, phoneIdx).join(', ').trim();
            } else {
              name = fields[0];
              phoneRaw = fields[fields.length - 1];
            }
          }
        }
      } else {
        skipped.push({ line: i + 1, raw: rawLine, reason: 'No comma or tab separator found' });
        continue;
      }

      if (looksLikeHeader(name, phoneRaw)) {
        continue;
      }

      const cleanedPhone = cleanPhoneNumber(phoneRaw, defaultCountryCode);
      if (!cleanedPhone || cleanedPhone.length < 7) {
        skipped.push({ line: i + 1, raw: rawLine, reason: 'Invalid or too short phone number' });
        continue;
      }

      contacts.push({
        name: name || 'Sir/Madam',
        phone: cleanedPhone,
        rawPhone: phoneRaw
      });
    }

    return { contacts, skipped };
  }

  /**
   * Pick a template by rotating across non-empty templates.
   */
  function getTemplateForIndex(templates, index) {
    const valid = (Array.isArray(templates) ? templates : [])
      .map((t, idx) => ({ text: String(t || ''), slot: idx + 1 }))
      .filter((item) => item.text.trim().length > 0);

    if (valid.length === 0) {
      return { text: DEFAULT_TEMPLATES[0], slot: 1 };
    }

    const pos = Math.abs(Number(index) || 0) % valid.length;
    return valid[pos];
  }

  /**
   * Replace all {name} placeholders with contact name.
   */
  function renderMessage(template, name) {
    const safeName = (name || '').trim() || 'Sir/Madam';
    return String(template || '').replace(/\{name\}/gi, safeName);
  }

  /**
   * Build safe wa.me URL.
   */
  function buildWhatsAppUrl(cleanedPhone, message) {
    const phone = String(cleanedPhone || '').replace(/\D/g, '');
    const encoded = encodeURIComponent(String(message || ''));
    return `https://wa.me/${phone}?text=${encoded}`;
  }

  /**
   * Return local YYYY-MM-DD date string for daily limit tracking.
   */
  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  /**
   * Filter out contacts whose cleaned phone already exists in existingContacts
   * or appears more than once inside newContacts.
   */
  function filterDuplicateContacts(existingContacts, newContacts) {
    const seen = new Set(
      (Array.isArray(existingContacts) ? existingContacts : [])
        .map((c) => String((c && c.phone) || '').replace(/\D/g, ''))
        .filter(Boolean)
    );
    const unique = [];
    let duplicateCount = 0;

    for (const contact of Array.isArray(newContacts) ? newContacts : []) {
      const phone = String((contact && contact.phone) || '').replace(/\D/g, '');
      if (!phone) continue;
      if (seen.has(phone)) {
        duplicateCount += 1;
      } else {
        seen.add(phone);
        unique.push(contact);
      }
    }

    return { unique, duplicateCount };
  }

  return {
    DEFAULT_TEMPLATES,
    cleanPhoneNumber,
    splitCsvLine,
    parseContactsText,
    getTemplateForIndex,
    renderMessage,
    buildWhatsAppUrl,
    getLocalDateKey,
    filterDuplicateContacts
  };
}));
