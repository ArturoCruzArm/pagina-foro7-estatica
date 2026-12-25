// Oculta los botones flotantes mientras el botón de enviar del formulario está a la vista,
// para que no lo tapen en celular. Si el chat está abierto, no se toca.
(function () {
    var boton = document.querySelector('.contact-form .submit-btn, .contact-form button[type="submit"]');
    if (!boton || !('IntersectionObserver' in window)) return;
    var css = document.createElement('style');
    css.textContent = '@media (max-width: 1024px) { body.f7-enviar-visible .whatsapp-float,' +
        'body.f7-enviar-visible .music-toggle,' +
        'body.f7-enviar-visible #f7cb-btn { visibility: hidden !important; } }';
    document.head.appendChild(css);
    new IntersectionObserver(function (e) {
        document.body.classList.toggle('f7-enviar-visible', e[e.length - 1].isIntersecting);
    }).observe(boton);
})();
