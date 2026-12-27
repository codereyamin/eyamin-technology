/* Contact form. This is a static website, so the form prepares a message in the
   visitor's own email app. It never claims that anything has been sent. */
(function () {
  'use strict';

  var form = document.getElementById('enquiry');
  if (!form) { return; }

  var result = form.querySelector('.form__result');
  var copyButton = form.querySelector('[data-copy]');
  var current = '';
  form.noValidate = true;

  /* Links such as contact.html?type=quote&service=erp preselect the form */
  var params = new URLSearchParams(window.location.search);
  ['type', 'service'].forEach(function (name) {
    var value = params.get(name);
    var select = form.elements[name];
    if (value && Array.from(select.options).some(function (o) { return o.value === value; })) {
      select.value = value;
    }
  });

  var rules = {
    name: function (v) { return v ? '' : 'Enter your name.'; },
    email: function (v) {
      if (!v) { return 'Enter your email address so we can reply.'; }
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the email address. It should look like name@company.com.';
    },
    message: function (v) { return v.length >= 10 ? '' : 'Tell us a little about what you need (at least 10 characters).'; }
  };

  function check(name) {
    var input = form.elements[name];
    var error = rules[name](input.value.trim());
    document.getElementById('e-' + name).textContent = error;
    if (error) { input.setAttribute('aria-invalid', 'true'); } else { input.removeAttribute('aria-invalid'); }
    return !error;
  }

  Object.keys(rules).forEach(function (name) {
    form.elements[name].addEventListener('input', function () {
      if (this.hasAttribute('aria-invalid')) { check(name); }
    });
  });

  function label(name) {
    var select = form.elements[name];
    return select.options[select.selectedIndex].text;
  }

  function compose() {
    var get = function (name) { return form.elements[name].value.trim(); };
    var service = get('service') ? label('service') : '';
    var lines = ['Name: ' + get('name'), 'Email: ' + get('email')];
    if (get('phone')) { lines.push('Phone: ' + get('phone')); }
    if (get('company')) { lines.push('Company: ' + get('company')); }
    lines.push('Enquiry: ' + label('type'));
    if (service) { lines.push('Service: ' + service); }
    lines.push('', get('message'));
    return {
      subject: 'Website enquiry: ' + (service || label('type')) + ' (' + get('name') + ')',
      body: lines.join('\n')
    };
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var invalid = Object.keys(rules).filter(function (name) { return !check(name); });
    if (invalid.length) {
      result.hidden = true;
      form.elements[invalid[0]].focus();
      return;
    }

    var mail = compose();
    var to = form.dataset.email;
    var subject = encodeURIComponent(mail.subject);
    var body = encodeURIComponent(mail.body.replace(/\n/g, '\r\n'));
    current = 'To: ' + to + '\nSubject: ' + mail.subject + '\n\n' + mail.body;

    form.querySelector('[data-gmail]').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + subject + '&body=' + body;
    form.querySelector('[data-wa]').href = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(mail.subject + '\n\n' + mail.body);
    copyButton.textContent = 'Copy message';
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ block: 'nearest' });

    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
  });

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var done = false;
    try { done = document.execCommand('copy'); } catch (error) { done = false; }
    area.remove();
    return done;
  }

  copyButton.addEventListener('click', function () {
    var report = function (done) {
      copyButton.textContent = done ? 'Copied' : 'Could not copy';
      copyButton.focus();
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(current).then(function () { report(true); }, function () { report(legacyCopy(current)); });
    } else {
      report(legacyCopy(current));
    }
  });
})();
