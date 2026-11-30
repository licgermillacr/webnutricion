
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

// ABRIR Y CERRAR MENÚ
menuToggle.addEventListener('click', () => {

    mainNav.classList.toggle('active');

    const isOpen = mainNav.classList.contains('active');

    menuToggle.setAttribute('aria-expanded', isOpen);
    menuToggle.textContent = isOpen ? '✕' : '☰';

});

// CERRAR MENÚ AL HACER CLIC EN UN ENLACE
mainNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        mainNav.classList.remove('active');

        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';

    });

});

// ---------- Selector de idioma ----------
(function () {
  document.querySelectorAll('.lang-switch a').forEach(function (link) {
    link.addEventListener('click', function () {
      try { localStorage.setItem('lang', link.getAttribute('hreflang')); } catch (e) {}
    });
  });

  // Solo en la home en inglés
  if (document.documentElement.lang !== 'en') return;

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}

  var preferred = saved || (navigator.language || '').slice(0, 2);

  if (preferred === 'es' && !location.hash) {
    location.replace('es/');
  }
})();

// ---------- Envío del formulario ----------
(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;

  var status = document.getElementById('formStatus');
  var es = document.documentElement.lang === 'es';
  var text = {
    sending: es ? 'Enviando...' : 'Sending...',
    ok: es ? '¡Gracias! Tu mensaje se ha enviado.' : 'Thank you! Your message has been sent.',
    error: es ? 'No se pudo enviar. Inténtalo de nuevo.' : 'Something went wrong. Please try again.'
  };

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    status.textContent = text.sending;

    try {
      var res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      var data = await res.json();

      if (data.success) {
        status.textContent = text.ok;
        form.reset();
      } else {
        status.textContent = text.error;
      }
    } catch (err) {
      status.textContent = text.error;
    }
  });
})();