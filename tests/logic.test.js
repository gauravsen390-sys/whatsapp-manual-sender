const test = require('node:test');
const assert = require('node:assert/strict');
const Logic = require('../src/core/logic.js');

test('cleanPhoneNumber strips formatting, removes leading 0 on 11-digit numbers, and prepends country code', () => {
  assert.equal(Logic.cleanPhoneNumber('+91 98765-43210', '91'), '919876543210');
  assert.equal(Logic.cleanPhoneNumber('09876543210', '91'), '919876543210');
  assert.equal(Logic.cleanPhoneNumber('9876543210', '91'), '919876543210');
  assert.equal(Logic.cleanPhoneNumber('0091 98765 43210', '91'), '919876543210');
  assert.equal(Logic.cleanPhoneNumber('(555) 123-4567', '1'), '15551234567');
  assert.equal(Logic.cleanPhoneNumber('', '91'), '');
});

test('parseContactsText handles comma-separated, commas in names, quoted CSV, tab-separated, and headers', () => {
  const input = [
    'Name, Phone',
    'Rahul Sharma, 9876543210',
    'Cafe Delight, Sector 18, Noida, +91 98765-43211',
    '"Verma, Rajesh & Sons", "09876543212"',
    'Gupta Traders, Delhi\t9876543213',
    'Invalid Line Without Separator'
  ].join('\n');

  const { contacts, skipped } = Logic.parseContactsText(input, '91');
  assert.equal(contacts.length, 4);
  assert.equal(skipped.length, 1);

  assert.deepEqual(
    contacts.map((c) => ({ name: c.name, phone: c.phone })),
    [
      { name: 'Rahul Sharma', phone: '919876543210' },
      { name: 'Cafe Delight, Sector 18, Noida', phone: '919876543211' },
      { name: 'Verma, Rajesh & Sons', phone: '919876543212' },
      { name: 'Gupta Traders, Delhi', phone: '919876543213' }
    ]
  );
});

test('getTemplateForIndex rotates across active templates and skips empty ones', () => {
  const templates = ['T1 {name}', 'T2 {name}', 'T3 {name}'];
  assert.equal(Logic.getTemplateForIndex(templates, 0).slot, 1);
  assert.equal(Logic.getTemplateForIndex(templates, 1).slot, 2);
  assert.equal(Logic.getTemplateForIndex(templates, 2).slot, 3);
  assert.equal(Logic.getTemplateForIndex(templates, 3).slot, 1);

  const partial = ['T1 {name}', '   ', 'T3 {name}'];
  assert.equal(Logic.getTemplateForIndex(partial, 0).slot, 1);
  assert.equal(Logic.getTemplateForIndex(partial, 1).slot, 3);
  assert.equal(Logic.getTemplateForIndex(partial, 2).slot, 1);
});

test('renderMessage replaces {name} and buildWhatsAppUrl encodes message', () => {
  const msg = Logic.renderMessage('Hello *{name}* from {name}!', 'Asha Dental');
  assert.equal(msg, 'Hello *Asha Dental* from Asha Dental!');

  const url = Logic.buildWhatsAppUrl('919876543210', msg);
  assert.equal(
    url,
    'https://wa.me/919876543210?text=Hello%20*Asha%20Dental*%20from%20Asha%20Dental!'
  );
});

test('DEFAULT_TEMPLATES has 20 unique Hindi variations with {name} and Priyanshu Digital Services', () => {
  assert.equal(Logic.DEFAULT_TEMPLATES.length, 20);
  const unique = new Set(Logic.DEFAULT_TEMPLATES);
  assert.equal(unique.size, 20);
  for (const tpl of Logic.DEFAULT_TEMPLATES) {
    assert.ok(tpl.includes('{name}'));
    assert.ok(tpl.includes('Priyanshu Digital Services'));
  }
  assert.equal(Logic.getTemplateForIndex(Logic.DEFAULT_TEMPLATES, 0).slot, 1);
  assert.equal(Logic.getTemplateForIndex(Logic.DEFAULT_TEMPLATES, 19).slot, 20);
  assert.equal(Logic.getTemplateForIndex(Logic.DEFAULT_TEMPLATES, 20).slot, 1);
});

test('filterDuplicateContacts skips existing numbers and intra-batch duplicates', () => {
  const existing = [{ name: 'A', phone: '919876543210' }];
  const incoming = [
    { name: 'A Dup', phone: '919876543210' },
    { name: 'B', phone: '919876543211' },
    { name: 'B Dup', phone: '919876543211' },
    { name: 'C', phone: '919876543212' }
  ];
  const { unique, duplicateCount } = Logic.filterDuplicateContacts(existing, incoming);
  assert.equal(duplicateCount, 2);
  assert.deepEqual(
    unique.map((c) => c.phone),
    ['919876543211', '919876543212']
  );
});

test('getLocalDateKey formats YYYY-MM-DD', () => {
  const d = new Date(2026, 11, 19); // Dec 19, 2026
  assert.equal(Logic.getLocalDateKey(d), '2026-12-19');
});
