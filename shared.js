document.querySelectorAll('.copyright-year').forEach(function(el) {
    el.textContent = new Date().getFullYear();
});

document.querySelectorAll('li.has-dropdown > a').forEach(function(link) {
    link.addEventListener('click', function(e) {
        var li = this.closest('li.has-dropdown');
        if (!li.classList.contains('open')) {
            e.preventDefault();
            document.querySelectorAll('li.has-dropdown.open').forEach(function(el) {
                el.classList.remove('open');
            });
            li.classList.add('open');
        }
    });
});

document.addEventListener('click', function(e) {
    if (!e.target.closest('li.has-dropdown')) {
        document.querySelectorAll('li.has-dropdown.open').forEach(function(el) {
            el.classList.remove('open');
        });
    }
});

// E-Mail-Adressen erst zur Laufzeit zusammensetzen, damit sie im HTML-Quelltext
// nicht im Klartext für Bots auslesbar sind, für Besucher aber normal anklickbar bleiben.
document.querySelectorAll('.email-link').forEach(function(el) {
    var email = el.dataset.user + '@' + el.dataset.domain;
    var a = document.createElement('a');
    a.href = 'mailto:' + email;
    a.textContent = email;
    if (el.getAttribute('style')) a.setAttribute('style', el.getAttribute('style'));
    el.replaceWith(a);
});

// Termine: Karten mit data-bis="JJJJ-MM-TT" werden nach diesem Tag automatisch ausgeblendet.
// Ein Container mit data-termine zeigt höchstens data-max Karten; sind keine mehr übrig,
// erscheint der Hinweis mit data-keine-termine.
(function() {
    var heute = new Date();
    var h = heute.getFullYear() + '-' + String(heute.getMonth() + 1).padStart(2, '0') + '-' + String(heute.getDate()).padStart(2, '0');
    document.querySelectorAll('[data-bis]').forEach(function(el) {
        if (el.dataset.bis < h) el.hidden = true;
    });
    document.querySelectorAll('[data-termine]').forEach(function(box) {
        var max = parseInt(box.dataset.max, 10) || Infinity;
        var sichtbar = 0;
        box.querySelectorAll('[data-bis]').forEach(function(el) {
            if (el.hidden) return;
            sichtbar++;
            if (sichtbar > max) el.hidden = true;
        });
        var leer = box.querySelector('[data-keine-termine]');
        if (leer) leer.hidden = sichtbar > 0;
    });
})();

// "Interesse melden"-Knöpfe: öffnen eine E-Mail mit vorausgefülltem Betreff und Textvorschlag.
// Ohne JavaScript führt der Knopf zur Kontaktseite.
document.querySelectorAll('.interesse-mail').forEach(function(el) {
    var email = el.dataset.user + '@' + el.dataset.domain;
    var betreff = el.dataset.betreff || 'Interesse an einer Gruppe';
    // Eigener Text über data-text möglich (Zeilenumbrüche im HTML als &#10;)
    var text = el.dataset.text || 'Hallo Louisa,\n\n' +
        'ich interessiere mich für die Gruppe und würde gerne ein Telefonat mit Dir vereinbaren.\n\n' +
        'Du erreichst mich unter folgender Telefonnummer:\n\n' +
        'Am besten passt es mir:\n\n' +
        'Viele Grüße\n';
    el.href = 'mailto:' + email + '?subject=' + encodeURIComponent(betreff) + '&body=' + encodeURIComponent(text);

    // Auf vielen Laptops ist kein E-Mail-Programm eingerichtet – dann passiert beim Klick nichts.
    // Deshalb zusätzlich ein Hinweisfeld mit Adresse und Kopieren-Knopf einblenden.
    el.addEventListener('click', function() {
        var block = el.closest('p') || el;
        if (block.nextElementSibling && block.nextElementSibling.classList.contains('mail-hilfe')) return;
        var box = document.createElement('div');
        box.className = 'mail-hilfe';
        box.innerHTML =
            '<p><strong>Falls sich kein E-Mail-Programm geöffnet hat:</strong> Schreib mir gerne direkt an ' +
            '<strong class="mail-hilfe-adresse"></strong> &ndash; zum Beispiel mit dem Betreff &bdquo;<span class="mail-hilfe-betreff"></span>&ldquo;.</p>' +
            '<p class="mail-hilfe-knoepfe">' +
            '<button type="button" class="mail-hilfe-kopieren">Adresse kopieren</button>' +
            '</p>';
        box.querySelector('.mail-hilfe-adresse').textContent = email;
        box.querySelector('.mail-hilfe-betreff').textContent = betreff;
        var kopieren = box.querySelector('.mail-hilfe-kopieren');
        kopieren.addEventListener('click', function() {
            var fertig = function() { kopieren.textContent = 'Kopiert ✓'; };
            if (navigator.clipboard) {
                navigator.clipboard.writeText(email).then(fertig, function() { window.prompt('E-Mail-Adresse:', email); });
            } else {
                window.prompt('E-Mail-Adresse:', email);
            }
        });
        block.insertAdjacentElement('afterend', box);
    });
});

// FAQ- / Akkordeon-Elemente (wiederverwendet auf faq.html und ueber-mich.html)
document.querySelectorAll('.faq-frage').forEach(function(btn) {
    btn.addEventListener('click', function() {
        var antwort = this.nextElementSibling;
        var istOffen = this.classList.contains('offen');
        var gruppe = this.closest('.faq-liste');
        if (gruppe) {
            gruppe.querySelectorAll('.faq-frage').forEach(function(b) {
                b.classList.remove('offen');
                b.setAttribute('aria-expanded', 'false');
                b.nextElementSibling.classList.remove('offen');
            });
        }
        if (!istOffen) {
            this.classList.add('offen');
            this.setAttribute('aria-expanded', 'true');
            antwort.classList.add('offen');
        }
    });
});

// Mobil: Kopfleiste blendet beim Runterscrollen aus und beim Hochscrollen wieder ein.
(function() {
    var header = document.querySelector('header');
    if (!header) return;
    var letzte = window.pageYOffset;
    window.addEventListener('scroll', function() {
        var jetzt = window.pageYOffset;
        if (Math.abs(jetzt - letzte) < 8) return;
        header.classList.toggle('header-versteckt', jetzt > letzte && jetzt > 80);
        letzte = jetzt;
    }, { passive: true });
})();
