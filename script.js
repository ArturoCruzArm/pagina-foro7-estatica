// Variables globales para lightbox
let currentImageIndex = 0;
const lightboxImages = [
    {
        src: 'images/gallery/boda-profesional-leon.webp',
        title: 'Boda profesional en León',
        description: 'Cobertura completa de boda con retratos, ceremonia y momentos espontáneos.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/fotografia-boda.webp',
        title: 'Fotografía de boda',
        description: 'Retratos de pareja y detalles del evento con estilo natural y elegante.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/video-4k-cinematografico.webp',
        title: 'Video 4K cinematográfico',
        description: 'Producción cinematográfica de alta calidad para conservar tu evento especial.',
        category: 'video'
    },
    {
        src: 'images/gallery/tomas-aereas-dron.webp',
        title: 'Tomas aéreas con dron',
        description: 'Perspectivas amplias del venue, iglesia y celebración desde el aire.',
        category: 'dron'
    },
    {
        src: 'images/gallery/quinceanera-elegante.webp',
        title: 'Quinceañera elegante',
        description: 'Sesión de XV años con dirección de pose, locación y estilo editorial.',
        category: 'xv'
    },
    {
        src: 'images/gallery/ceremonia-religiosa.webp',
        title: 'Ceremonia religiosa',
        description: 'Momentos solemnes capturados con respeto, luz cuidada y discreción.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/boda-retrato-pareja-foro7.webp',
        title: 'Retrato de pareja',
        description: 'Retratos emotivos de pareja para recordar la complicidad del día.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/boda-recepcion-elegante-foro7.webp',
        title: 'Recepción elegante',
        description: 'Cobertura de recepción, decoración y retratos formales del evento.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/boda-momento-recepcion-foro7.webp',
        title: 'Momento en recepción',
        description: 'Instantes naturales durante la celebración, sin perder elegancia.',
        category: 'bodas'
    },
    {
        src: 'images/gallery/xv-retrato-lila-foro7.webp',
        title: 'Retrato editorial XV',
        description: 'Sesión de XV años con luz natural, dirección de pose y acabado editorial.',
        category: 'xv'
    },
    {
        src: 'images/gallery/xv-expiatorio-leon-foro7.webp',
        title: 'XV en Expiatorio',
        description: 'Locaciones icónicas de León para una sesión memorable de XV años.',
        category: 'xv'
    },
    {
        src: 'images/gallery/xv-vestido-rosa-foro7.webp',
        title: 'Vestido rosa en exterior',
        description: 'Tomas amplias que muestran vestido, locación y personalidad de la quinceañera.',
        category: 'xv'
    },
    {
        src: 'images/gallery/xv-vestido-rojo-foro7.webp',
        title: 'Vestido rojo ceremonial',
        description: 'Retratos de impacto para destacar vestido, corona y producción.',
        category: 'xv'
    },
    {
        src: 'images/gallery/aniversario-bodas-plata-foro7.webp',
        title: 'Aniversario de bodas',
        description: 'Fotografía para aniversarios, renovaciones de votos y celebraciones familiares.',
        category: 'eventos'
    },
    {
        src: 'images/gallery/sesion-casual-foro7.webp',
        title: 'Sesión casual',
        description: 'Sesiones previas y retratos personales para complementar tu paquete.',
        category: 'eventos'
    }
];

// Función principal de inicialización
function initializeApp() {
    // Navegación móvil
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });
    }
    
    // Inicializar todos los componentes
    initCounters();
    generateLightboxDots();
    initPriceCalculator();
    initInvitationTabs();
    initScrollAnimations();
    initSectionReveal();
    initUXEnhancements();
    initAllEffects();
    validateForm();
    initFAQ();
    initGalleryFilters();
    initGA4Tracking();
    initConnectionAwareLoading();
}

// Connection-aware loading - optimize based on connection speed
function initConnectionAwareLoading() {
    // Check Network Information API support
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    if (connection) {
        // Adjust loading strategy based on connection
        updateLoadingStrategy(connection);

        // Listen for connection changes
        connection.addEventListener('change', () => {
            updateLoadingStrategy(connection);
        });
    }
}

function updateLoadingStrategy(connection) {
    const effectiveType = connection.effectiveType; // 'slow-2g', '2g', '3g', '4g'
    const saveData = connection.saveData; // User preference for reduced data
    const body = document.body;

    // Remove previous connection classes
    body.classList.remove('connection-slow', 'connection-fast', 'save-data');

    if (saveData) {
        body.classList.add('save-data');
        disableNonEssentialMedia();
        console.log('[Connection] Save Data mode enabled');
    } else if (effectiveType === 'slow-2g' || effectiveType === '2g') {
        body.classList.add('connection-slow');
        disableNonEssentialMedia();
        console.log('[Connection] Slow connection detected:', effectiveType);
    } else if (effectiveType === '4g') {
        body.classList.add('connection-fast');
        console.log('[Connection] Fast connection detected');
    }
}

function disableNonEssentialMedia() {
    // Defer loading of non-essential images
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (!img.dataset.src && img.src) {
            img.dataset.src = img.src;
            img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3C/svg%3E';
        }
    });

    // Disable autoplay videos
    document.querySelectorAll('video[autoplay]').forEach(video => {
        video.pause();
        video.removeAttribute('autoplay');
    });

    // Reduce animation intensity
    document.documentElement.style.setProperty('--animation-duration', '0.1s');
}

// GA4 Event Tracking Initialization
function initGA4Tracking() {
    // Track WhatsApp link clicks
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        link.addEventListener('click', function() {
            const context = this.closest('section')?.id || 'general';
            if (typeof trackWhatsApp === 'function') trackWhatsApp(context);
        });
    });

    // Track social media clicks
    document.querySelectorAll('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="tiktok.com"]').forEach(link => {
        link.addEventListener('click', function() {
            const platform = this.href.includes('facebook') ? 'facebook' :
                           this.href.includes('instagram') ? 'instagram' : 'tiktok';
            if (typeof trackEvent === 'function') {
                trackEvent('social_click', { platform: platform });
            }
        });
    });

    // Track service card views on scroll
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const serviceName = entry.target.querySelector('h3')?.textContent || 'unknown';
                if (typeof trackServiceView === 'function') trackServiceView(serviceName);
                serviceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.service-card').forEach(card => {
        serviceObserver.observe(card);
    });
}

// Gallery Filter
function initGalleryFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.photo-item');

    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.dataset.category;

                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden', 'fade-out');
                } else {
                    item.classList.add('fade-out');
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');

                // GA4: Track FAQ interaction
                const questionText = question.textContent?.trim().substring(0, 50) || 'unknown';
                if (typeof trackFAQ === 'function') trackFAQ(questionText);
            }
        });

        // Keyboard accessibility
        question.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                question.click();
            }
        });
    });
}

// Un solo event listener para DOMContentLoaded
document.addEventListener('DOMContentLoaded', initializeApp);

// Scroll suave para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Cambiar estilo del header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'linear-gradient(135deg, #8B4513 0%, #D2691E 100%)';
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
    } else {
        header.style.background = 'linear-gradient(135deg, #D2691E 0%, #CD853F 100%)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Formulario de contacto
const contactFormElement = document.getElementById('contactForm');
if (contactFormElement) contactFormElement.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener datos del formulario
    const formData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        telefono: document.getElementById('telefono').value,
        fechaEvento: document.getElementById('fecha-evento').value,
        servicio: document.getElementById('servicio').value,
        mensaje: document.getElementById('mensaje').value
    };
    
    // Validar campos requeridos
    if (!formData.nombre || !formData.email || !formData.mensaje) {
        alert('Por favor, completa todos los campos requeridos.');
        return;
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Por favor, ingresa un email válido.');
        return;
    }
    
    // Crear mensaje para WhatsApp
    let whatsappMessage = `¡Hola! Me gustaría cotizar sus servicios:%0A%0A`;
    whatsappMessage += `*Nombre:* ${formData.nombre}%0A`;
    whatsappMessage += `*Email:* ${formData.email}%0A`;
    
    if (formData.telefono) {
        whatsappMessage += `*Teléfono:* ${formData.telefono}%0A`;
    }
    
    if (formData.fechaEvento) {
        whatsappMessage += `*Fecha del evento:* ${formData.fechaEvento}%0A`;
    }
    
    if (formData.servicio) {
        const servicios = {
            'fotografia': 'Fotografía',
            'video': 'Video 4K',
            'completo': 'Fotografía + Video',
            'dron': 'Tomas con Dron',
            'invitaciones': 'Invitaciones'
        };
        whatsappMessage += `*Servicio de interés:* ${servicios[formData.servicio]}%0A`;
    }
    
    whatsappMessage += `%0A*Mensaje:*%0A${formData.mensaje}%0A%0A`;
    whatsappMessage += `Mensaje enviado desde www.foro7.com.mx`;
    
    // Check if online
    if (navigator.onLine) {
        // Abrir WhatsApp
        const whatsappUrl = `https://wa.me/5214779203776?text=${whatsappMessage}`;
        window.open(whatsappUrl, '_blank');

        // GA4: Track contact form submission
        if (typeof trackContactForm === 'function') trackContactForm('whatsapp');

        // Mostrar mensaje de confirmación
        alert('¡Gracias por tu mensaje! Te redirigiremos a WhatsApp para completar tu consulta.');
    } else {
        // Queue for background sync when offline
        queueFormForSync(formData, whatsappMessage);
        alert('Estás sin conexión. Tu mensaje se enviará automáticamente cuando vuelvas a tener internet.');
    }

    // Limpiar formulario
    contactFormElement.reset();
});

// Queue form for background sync
async function queueFormForSync(formData, message) {
    try {
        // Store in IndexedDB
        const db = await openFormDB();
        await addFormToQueue(db, { ...formData, message, timestamp: Date.now() });

        // Register for background sync
        if ('serviceWorker' in navigator && 'SyncManager' in window) {
            const registration = await navigator.serviceWorker.ready;
            await registration.sync.register('sync-contact-form');
            console.log('Form queued for background sync');
        }
    } catch (error) {
        console.error('Failed to queue form:', error);
    }
}

// IndexedDB helpers (client-side)
function openFormDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open('foro7-forms', 1);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
        request.onupgradeneeded = (event) => {
            const db = event.target.result;
            if (!db.objectStoreNames.contains('queue')) {
                db.createObjectStore('queue', { keyPath: 'id', autoIncrement: true });
            }
        };
    });
}

function addFormToQueue(db, data) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction('queue', 'readwrite');
        const store = tx.objectStore('queue');
        const request = store.add(data);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => resolve(request.result);
    });
}

// Funciones para modales
function openPrivacyModal() {
    document.getElementById('privacyModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePrivacyModal() {
    document.getElementById('privacyModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openCreditsModal() {
    document.getElementById('creditsModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeCreditsModal() {
    document.getElementById('creditsModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Cerrar modales al hacer clic fuera del contenido
window.addEventListener('click', function(event) {
    const privacyModal = document.getElementById('privacyModal');
    const creditsModal = document.getElementById('creditsModal');
    
    if (event.target === privacyModal) {
        closePrivacyModal();
    }
    
    if (event.target === creditsModal) {
        closeCreditsModal();
    }
});

// Cerrar modales con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePrivacyModal();
        closeCreditsModal();
    }
});

// Animaciones al hacer scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .photo-item, .contact-info, .contact-form');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Función para inicializar animaciones de scroll
function initScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .photo-item, .contact-info, .contact-form');
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Ejecutar animación inmediatamente y en scroll
    animateOnScroll();
    window.addEventListener('scroll', animateOnScroll, { passive: true });
}

// Lazy loading para imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        imageObserver.observe(img);
    });
}

// Validación mejorada para el formulario
function validateForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#e74c3c';
                this.style.boxShadow = '0 0 5px rgba(231, 76, 60, 0.3)';
            } else {
                this.style.borderColor = '#27ae60';
                this.style.boxShadow = '0 0 5px rgba(39, 174, 96, 0.3)';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.style.borderColor === 'rgb(231, 76, 60)' && this.value.trim() !== '') {
                this.style.borderColor = '#27ae60';
                this.style.boxShadow = '0 0 5px rgba(39, 174, 96, 0.3)';
            }
        });
    });
}

// Send form data to WhatsApp
function sendToWhatsApp() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    const nombre = form.querySelector('#nombre').value.trim();
    const telefono = form.querySelector('#telefono').value.trim();
    const email = form.querySelector('#email').value.trim();
    const fechaEvento = form.querySelector('#fecha-evento').value;
    const servicio = form.querySelector('#servicio').value;
    const mensaje = form.querySelector('#mensaje').value.trim();

    // Validate required fields
    if (!nombre || !email || !mensaje) {
        alert('Por favor, completa los campos obligatorios: Nombre, Email y Mensaje.');
        return;
    }

    // Build WhatsApp message
    let whatsappMsg = `🎉 *NUEVA COTIZACIÓN - FORO 7*%0A%0A`;
    whatsappMsg += `👤 *Nombre:* ${nombre}%0A`;
    if (telefono) whatsappMsg += `📱 *Teléfono:* ${telefono}%0A`;
    whatsappMsg += `📧 *Email:* ${email}%0A`;
    if (fechaEvento) whatsappMsg += `📅 *Fecha del evento:* ${fechaEvento}%0A`;
    if (servicio) whatsappMsg += `📸 *Servicio:* ${getServiceName(servicio)}%0A`;
    whatsappMsg += `%0A💬 *Mensaje:*%0A${encodeURIComponent(mensaje)}%0A%0A`;
    whatsappMsg += `_Enviado desde invitados.org_`;

    // Open WhatsApp
    window.open(`https://wa.me/524779203776?text=${whatsappMsg}`, '_blank');
}

function sendEmailFromForm() {
    const form = document.getElementById('contactForm');
    if (!form) return true;

    const nombre = form.querySelector('#nombre').value.trim();
    const telefono = form.querySelector('#telefono').value.trim();
    const email = form.querySelector('#email').value.trim();
    const fechaEvento = form.querySelector('#fecha-evento').value;
    const servicio = form.querySelector('#servicio').value;
    const mensaje = form.querySelector('#mensaje').value.trim();

    if (!nombre || !email || !mensaje) {
        alert('Por favor, completa los campos obligatorios: Nombre, Email y Mensaje.');
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingresa un email valido.');
        return false;
    }

    const serviceNames = {
        fotografia: 'Solo Fotografia',
        video: 'Solo Video 4K',
        completo: 'Fotografia + Video',
        premium: 'Paquete Premium + Dron',
        dron: 'Solo Tomas con Dron',
        invitaciones: 'Invitaciones Personalizadas'
    };

    const lines = [
        'Hola Foro 7, quiero cotizar mi evento.',
        '',
        'Nombre: ' + nombre,
        telefono ? 'Telefono: ' + telefono : '',
        'Email: ' + email,
        fechaEvento ? 'Fecha del evento: ' + fechaEvento : '',
        servicio ? 'Servicio de interes: ' + (serviceNames[servicio] || servicio) : '',
        '',
        'Mensaje:',
        mensaje,
        '',
        'Enviado desde invitados.org'
    ].filter(Boolean);

    const subject = encodeURIComponent('Cotizacion Foro 7 - ' + nombre);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = 'mailto:foro7.producciones@hotmail.com?subject=' + subject + '&body=' + body;
    if (typeof trackContactForm === 'function') trackContactForm('email');
    return false;
}

function getServiceName(value) {
    const services = {
        'fotografia': '📸 Solo Fotografía',
        'video': '🎬 Solo Video 4K',
        'completo': '✨ Fotografía + Video',
        'premium': '🚁 Paquete Premium + Dron',
        'dron': '🚁 Solo Tomas con Dron',
        'invitaciones': '🎨 Invitaciones Personalizadas'
    };
    return services[value] || value;
}


// Preloader simple
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Smooth reveal para secciones
function revealSections() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionVisible = 100;
        
        if (sectionTop < window.innerHeight - sectionVisible) {
            section.classList.add('revealed');
        }
    });
}

// Función para inicializar reveal de secciones
function initSectionReveal() {
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    // CSS para secciones reveladas
    const style = document.createElement('style');
    style.textContent = `
        section.revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
    
    revealSections();
    window.addEventListener('scroll', revealSections, { passive: true });
}

// Registrar Service Worker para PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('./service-worker.js')
            .then(function(registration) {
                // console.log('ServiceWorker registrado exitosamente: ', registration.scope);
            }, function(err) {
                console.error('ServiceWorker falló al registrarse: ', err);
            });
    });
}

// Funciones para contadores animados
function initCounters() {
    // Solo seleccionar elementos que sean contadores numéricos, no botones de tabs
    const counters = document.querySelectorAll('[data-target]:not(.tab-btn)');
    // console.log('Contadores encontrados (excluyendo botones):', counters.length);
    const speed = 200;

    const updateCount = (counter) => {
        const targetValue = counter.getAttribute('data-target');
        const target = +targetValue;
        
        // Solo procesar si data-target es un número válido
        if (isNaN(target)) {
            // console.log('Saltando contador no numérico:', counter);
            return;
        }
        
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
            counter.innerText = Math.ceil(count + inc);
            setTimeout(() => updateCount(counter), 10);
        } else {
            counter.innerText = target;
        }
    };

    // Intersection Observer para activar contadores cuando sean visibles
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                if (!counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    updateCount(counter);
                }
            }
        });
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Funciones del Lightbox
let previouslyFocusedElement = null;

function openLightbox(index) {
    currentImageIndex = index;
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImage');
    const title = document.getElementById('lightboxTitle');
    const description = document.getElementById('lightboxDescription');

    const imageData = lightboxImages[currentImageIndex];
    img.src = imageData.src;
    img.alt = imageData.title;
    title.textContent = imageData.title;
    description.textContent = imageData.description;

    // GA4: Track gallery view
    if (typeof trackGalleryView === 'function') {
        trackGalleryView(imageData.title, imageData.category || 'general');
    }

    // Store previously focused element for accessibility
    previouslyFocusedElement = document.activeElement;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Set focus to close button for accessibility
    const closeBtn = modal.querySelector('.close');
    if (closeBtn) closeBtn.focus();

    // Enable focus trap
    modal.addEventListener('keydown', trapFocus);

    updateLightboxDots();
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';

    // Remove focus trap
    modal.removeEventListener('keydown', trapFocus);

    // Return focus to previously focused element
    if (previouslyFocusedElement) {
        previouslyFocusedElement.focus();
        previouslyFocusedElement = null;
    }
}

// Focus trap for modal accessibility
function trapFocus(e) {
    if (e.key !== 'Tab') return;

    const modal = document.getElementById('lightboxModal');
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (e.shiftKey) {
        // Shift + Tab: go to last element if at first
        if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        }
    } else {
        // Tab: go to first element if at last
        if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
}

// Web Share API - Share current lightbox image
async function shareImage() {
    const imageData = lightboxImages[currentImageIndex];
    const shareData = {
        title: imageData.title,
        text: `${imageData.title} - ${imageData.description}\n\nVer más en Producciones Foro 7`,
        url: window.location.origin + '/#portafolio'
    };

    // Check if Web Share API is supported
    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        try {
            await navigator.share(shareData);
            // Track share event
            if (typeof trackEvent === 'function') {
                trackEvent('share', {
                    method: 'web_share_api',
                    content_type: 'image',
                    item_id: imageData.title
                });
            }
        } catch (err) {
            // User cancelled or error occurred
            if (err.name !== 'AbortError') {
                console.log('Error sharing:', err);
                fallbackShare(shareData);
            }
        }
    } else {
        // Fallback for browsers without Web Share API
        fallbackShare(shareData);
    }
}

// Fallback share options
function fallbackShare(shareData) {
    const shareUrl = encodeURIComponent(shareData.url);
    const shareText = encodeURIComponent(shareData.text);

    // Create a simple share menu
    const shareMenu = document.createElement('div');
    shareMenu.className = 'share-menu';
    shareMenu.innerHTML = `
        <div class="share-menu-content">
            <h4>Compartir en:</h4>
            <a href="https://wa.me/?text=${shareText}%20${shareUrl}" target="_blank" rel="noopener" class="share-option whatsapp">
                <i class="fab fa-whatsapp"></i> WhatsApp
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=${shareUrl}" target="_blank" rel="noopener" class="share-option facebook">
                <i class="fab fa-facebook"></i> Facebook
            </a>
            <a href="https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}" target="_blank" rel="noopener" class="share-option twitter">
                <i class="fab fa-twitter"></i> Twitter
            </a>
            <button onclick="copyToClipboard('${shareData.url}')" class="share-option copy">
                <i class="fas fa-copy"></i> Copiar enlace
            </button>
            <button onclick="this.parentElement.parentElement.remove()" class="share-close">Cerrar</button>
        </div>
    `;

    document.body.appendChild(shareMenu);

    // Close on outside click
    shareMenu.addEventListener('click', (e) => {
        if (e.target === shareMenu) shareMenu.remove();
    });
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('¡Enlace copiado!');
        document.querySelector('.share-menu')?.remove();
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        alert('¡Enlace copiado!');
        document.querySelector('.share-menu')?.remove();
    });
}

function changeLightboxImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= lightboxImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = lightboxImages.length - 1;
    }
    
    const img = document.getElementById('lightboxImage');
    const title = document.getElementById('lightboxTitle');
    const description = document.getElementById('lightboxDescription');
    
    const imageData = lightboxImages[currentImageIndex];
    
    // Animación de transición
    img.style.opacity = '0';
    setTimeout(() => {
        img.src = imageData.src;
        img.alt = imageData.title;
        title.textContent = imageData.title;
        description.textContent = imageData.description;
        img.style.opacity = '1';
    }, 150);
    
    updateLightboxDots();
}

function generateLightboxDots() {
    const dotsContainer = document.querySelector('.lightbox-dots');
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        lightboxImages.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.className = 'lightbox-dot';
            dot.onclick = () => {
                currentImageIndex = index;
                changeLightboxImage(0);
            };
            dotsContainer.appendChild(dot);
        });
    }
}

function updateLightboxDots() {
    const dots = document.querySelectorAll('.lightbox-dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentImageIndex);
    });
}

// Funciones del Modal de Video
function openVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = modal.querySelector('iframe');
    iframe.src = 'https://www.youtube.com/embed/c6z6Fs1bxZ8?autoplay=1';
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    const modal = document.getElementById('videoModal');
    const iframe = modal.querySelector('iframe');
    iframe.src = '';
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Cerrar modales con Escape
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
        closeVideoModal();
        closePrivacyModal();
        closeCreditsModal();
    }
});

// Cerrar modal al hacer clic fuera del contenido
window.addEventListener('click', function(e) {
    const lightboxModal = document.getElementById('lightboxModal');
    const videoModal = document.getElementById('videoModal');
    const privacyModal = document.getElementById('privacyModal');
    const creditsModal = document.getElementById('creditsModal');
    
    if (e.target === lightboxModal) {
        closeLightbox();
    }
    if (e.target === videoModal) {
        closeVideoModal();
    }
    if (e.target === privacyModal) {
        closePrivacyModal();
    }
    if (e.target === creditsModal) {
        closeCreditsModal();
    }
});

// Navegación del lightbox con teclado
document.addEventListener('keydown', function(e) {
    const lightboxModal = document.getElementById('lightboxModal');
    if (lightboxModal.style.display === 'block') {
        if (e.key === 'ArrowLeft') {
            changeLightboxImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeLightboxImage(1);
        }
    }
});

// Función para mejorar UX
function initUXEnhancements() {
    // Agregar indicador de carga para formulario
    const submitBtn = document.querySelector('.submit-btn');
    const contactForm = document.getElementById('contactForm');
    if (submitBtn && contactForm) {
        const originalText = submitBtn.textContent;
        
        contactForm.addEventListener('submit', function() {
            submitBtn.textContent = 'Enviando...';
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Mejorar accesibilidad del menú móvil
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
        navToggle.setAttribute('role', 'button');
        navToggle.setAttribute('tabindex', '0');
        
        navToggle.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    }
}

// Funciones para Invitaciones Digitales
function initInvitationTabs() {
    // Usar setTimeout para asegurar que el DOM esté completamente cargado
    setTimeout(() => {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const invitationDemos = document.querySelectorAll('.invitation-demo');
        
        // console.log('Inicializando tabs de invitaciones:', tabBtns.length, 'botones encontrados');
        
        // PROTEGER CONTENIDO DE BOTONES ANTES DE CUALQUIER MANIPULACIÓN
        const correctContents = [
            '<i class="fas fa-heart"></i><span>Bodas</span>',
            '<i class="fas fa-crown"></i><span>XV Años</span>',
            '<i class="fas fa-baby"></i><span>Bautizos</span>'
        ];
        
        tabBtns.forEach((btn, index) => {
            // Restaurar contenido correcto inmediatamente
            // console.log(`Restaurando contenido correcto del botón ${index}: de "${btn.innerHTML}" a "${correctContents[index]}"`);
            btn.innerHTML = correctContents[index];
            
            // Crear MutationObserver para prevenir cambios no deseados
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'childList' || mutation.type === 'characterData') {
                        // Si el contenido cambió a algo que no sea el correcto, restaurarlo
                        if (btn.innerHTML !== correctContents[index] && (btn.innerHTML === 'NaN' || btn.innerHTML === '' || !btn.innerHTML.includes('span'))) {
                            // console.log(`Re-restaurando contenido del botón ${index} de "${btn.innerHTML}" a "${correctContents[index]}"`);
                            btn.innerHTML = correctContents[index];
                        }
                    }
                });
            });
            
            // Observar cambios en el botón
            observer.observe(btn, {
                childList: true,
                subtree: true,
                characterData: true
            });
            
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-target');
                
                // Remover active de todos los tabs y demos
                tabBtns.forEach(tab => tab.classList.remove('active'));
                invitationDemos.forEach(demo => demo.classList.remove('active'));
                
                // Activar el tab clickeado
                btn.classList.add('active');
                
                // Activar el demo correspondiente
                const targetDemo = document.querySelector(`[data-type="${target}"]`);
                if (targetDemo) {
                    targetDemo.classList.add('active');
                }
            });
        });
        
        // Verificación final - asegurar que todos los botones tengan contenido correcto
        setTimeout(() => {
            tabBtns.forEach((btn, index) => {
                if (btn.innerHTML === 'NaN' || btn.innerHTML === '' || !btn.innerHTML.includes('span')) {
                    // console.log(`Corrección final del botón ${index}`);
                    btn.innerHTML = correctContents[index];
                }
            });
        }, 200);
        
    }, 100); // Pequeño delay para asegurar carga completa
}

function initPriceCalculator() {
    const eventTypeSelect = document.getElementById('eventType');
    const checkboxes = document.querySelectorAll('.checkbox-item input[type="checkbox"]');
    const guestCountSlider = document.getElementById('guestCount');
    const guestDisplay = document.getElementById('guestDisplay');
    
    // Elementos de precio
    const basePrice = document.getElementById('basePrice');
    const extrasPrice = document.getElementById('extrasPrice');
    const discountPrice = document.getElementById('discountPrice');
    const totalPrice = document.getElementById('totalPrice');

    if (!eventTypeSelect || !guestCountSlider || !guestDisplay || !basePrice || !extrasPrice || !discountPrice || !totalPrice) {
        return;
    }
    
    function calculatePrice() {
        // Precio base del evento
        const selectedOption = eventTypeSelect.selectedOptions[0];
        const base = parseInt(selectedOption.getAttribute('data-price'));
        
        // Calcular extras
        let extras = 0;
        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                extras += parseInt(checkbox.getAttribute('data-price'));
            }
        });
        
        // Número de invitados
        const guests = parseInt(guestCountSlider.value);
        
        // Descuento por volumen (más de 200 invitados = 10% descuento)
        let discount = 0;
        if (guests > 200) {
            discount = (base + extras) * 0.1;
        }
        
        const total = base + extras - discount;
        
        // Actualizar display
        basePrice.textContent = `$${base.toLocaleString()}`;
        extrasPrice.textContent = `$${extras.toLocaleString()}`;
        discountPrice.textContent = discount > 0 ? `-$${discount.toLocaleString()}` : '';
        totalPrice.textContent = `$${total.toLocaleString()}`;
        
        // Mostrar/ocultar línea de descuento
        const discountLine = document.querySelector('.price-line.discount');
        discountLine.style.display = discount > 0 ? 'flex' : 'none';
    }
    
    // Event listeners
    if (eventTypeSelect) {
        eventTypeSelect.addEventListener('change', calculatePrice);
    }
    
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', calculatePrice);
    });
    
    if (guestCountSlider && guestDisplay) {
        guestCountSlider.addEventListener('input', () => {
            guestDisplay.textContent = guestCountSlider.value;
            calculatePrice();
        });
    }
    
    // Calcular precio inicial
    calculatePrice();
}

// Parallax Effect Avanzado
function initAdvancedParallax() {
    const parallaxElements = [
        { selector: '.hero-image', speed: 0.5 },
        { selector: '.phone-frame', speed: 0.3 },
        { selector: '.service-card', speed: 0.2 },
        // testimonial-card removido - causaba que las tarjetas se salieran de pantalla
        { selector: '.floating-icon', speed: 0.8 }
    ];
    
    function updateParallax() {
        const scrollTop = window.pageYOffset;
        
        parallaxElements.forEach(({ selector, speed }) => {
            const elements = document.querySelectorAll(selector);
            elements.forEach((element, index) => {
                const rect = element.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible) {
                    const yPos = -(scrollTop * speed);
                    const rotate = scrollTop * speed * 0.1;
                    
                    // Diferentes efectos para diferentes elementos
                    if (selector === '.floating-icon') {
                        element.style.transform = `translateY(${yPos}px) rotate(${rotate}deg) scale(${1 + Math.sin(scrollTop * 0.01) * 0.1})`;
                    } else if (selector === '.phone-frame') {
                        element.style.transform = `translateY(${yPos}px) rotateX(${rotate * 0.5}deg) rotateY(${rotate}deg)`;
                    } else {
                        element.style.transform = `translateY(${yPos}px)`;
                    }
                }
            });
        });
    }
    
    // Throttle para mejor performance
    let ticking = false;
    function requestParallaxUpdate() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestParallaxUpdate, { passive: true });
}

// Efectos 3D Avanzados
function init3DEffects() {
    // Efecto de mouse tracking solo para service-cards (más agresivo)
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });

    // Testimonial cards - solo resetear cualquier transform inline previo
    // El efecto hover ya está manejado por CSS (scale 1.02)
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        // Limpiar cualquier transform inline que pueda haber quedado
        card.style.transform = '';
    });
}

// Sistema de Chat Bot Inteligente
function initChatBot() {
    // Crear el chat bot
    const chatBot = document.createElement('div');
    chatBot.className = 'chat-bot';
    chatBot.innerHTML = `
        <div class="chat-header">
            <div class="chat-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="chat-info">
                <h4>Asistente Foro 7</h4>
                <span class="status">En línea</span>
            </div>
            <button class="chat-toggle" onclick="toggleChat()" aria-label="Cerrar chat">
                <i class="fas fa-times" aria-hidden="true"></i>
            </button>
        </div>
        <div class="chat-messages" id="chatMessages">
            <div class="message bot-message">
                <div class="message-content">
                    ¡Hola! 👋 Soy el asistente virtual de Foro 7. ¿En qué puedo ayudarte?
                </div>
                <div class="message-time">${new Date().toLocaleTimeString('es-MX', {hour: '2-digit', minute:'2-digit'})}</div>
            </div>
        </div>
        <div class="quick-options">
            <button class="quick-btn" onclick="sendQuickMessage('Quiero cotizar una boda')">
                💒 Cotizar Boda
            </button>
            <button class="quick-btn" onclick="sendQuickMessage('Me interesan las invitaciones digitales')">
                💌 Invitaciones
            </button>
            <button class="quick-btn" onclick="sendQuickMessage('Quiero ver el portafolio')">
                📸 Ver Portafolio
            </button>
        </div>
        <div class="chat-input">
            <input type="text" placeholder="Escribe tu mensaje..." id="chatInput" onkeypress="handleChatKeyPress(event)">
            <button onclick="sendMessage()" class="send-btn" aria-label="Enviar mensaje">
                <i class="fas fa-paper-plane" aria-hidden="true"></i>
            </button>
        </div>
    `;
    
    document.body.appendChild(chatBot);
    
    // Botón flotante del chat
    const chatFloatBtn = document.createElement('button');
    chatFloatBtn.className = 'chat-float-btn';
    chatFloatBtn.setAttribute('aria-label', 'Abrir chat de asistencia');
    chatFloatBtn.innerHTML = `
        <i class="fas fa-comment-alt" aria-hidden="true"></i>
        <div class="chat-notification" aria-hidden="true">1</div>
    `;
    chatFloatBtn.onclick = toggleChat;
    
    document.body.appendChild(chatFloatBtn);
}

// Funciones del Chat Bot
function toggleChat() {
    const chatBot = document.querySelector('.chat-bot');
    const floatBtn = document.querySelector('.chat-float-btn');
    
    if (chatBot.classList.contains('active')) {
        chatBot.classList.remove('active');
        floatBtn.style.display = 'flex';
    } else {
        chatBot.classList.add('active');
        floatBtn.style.display = 'none';
    }
}

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addMessage(message, 'user');
        input.value = '';
        
        // Simular respuesta del bot
        setTimeout(() => {
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 1000);
    }
}

function sendQuickMessage(message) {
    addMessage(message, 'user');
    setTimeout(() => {
        const response = getBotResponse(message);
        addMessage(response, 'bot');
    }, 500);
}

function addMessage(content, type) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;
    
    messageDiv.innerHTML = `
        <div class="message-content">${content}</div>
        <div class="message-time">${new Date().toLocaleTimeString('es-MX', {hour: '2-digit', minute:'2-digit'})}</div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('boda') || lowerMessage.includes('matrimonio')) {
        return `&iexcl;Perfecto! Nuestros paquetes de boda van desde $7,500 MXN e incluyen fotograf&iacute;a profesional y video 4K; el Premium suma tomas con dron. <a href="https://wa.me/5214779203776?text=Hola!%20Me%20interesa%20un%20paquete%20de%20boda" target="_blank" rel="noopener noreferrer">&iexcl;Contactar ahora!</a>`;
    } else if (lowerMessage.includes('invitacion') || lowerMessage.includes('digital')) {
        return `&iexcl;Excelente elecci&oacute;n! Las invitaciones digitales web van desde $1,800 MXN e incluyen dise&ntilde;o personalizado, RSVP digital y enlace para compartir. Puedes usar la calculadora para ver el precio exacto.`;
    } else if (lowerMessage.includes('precio') || lowerMessage.includes('costo')) {
        return `Nuestros precios base:<br>
        Fotograf&iacute;a + video para eventos: desde $7,500 MXN<br>
        Paquete Cl&aacute;sico (el m&aacute;s elegido): $9,000 MXN<br>
        Paquete Premium: $11,000 MXN<br>
        Invitaciones digitales: desde $1,800 MXN<br>
        <a href="https://wa.me/5214779203776?text=Hola!%20Quiero%20informacion%20sobre%20precios" target="_blank" rel="noopener noreferrer">&iexcl;Cotiza ahora!</a>`;
    } else if (lowerMessage.includes('portafolio') || lowerMessage.includes('trabajo')) {
        return `Claro. Puedes revisar el portafolio en la galer&iacute;a del sitio y en redes: Instagram @foro7, YouTube y Vimeo. Si buscas un tipo de evento espec&iacute;fico, dime si es boda, XV a&ntilde;os, evento social o empresa.`;
    } else {
        return `Gracias por tu mensaje. Para atenci&oacute;n personalizada, escr&iacute;benos por <a href="https://wa.me/5214779203776?text=Hola!%20Tengo%20una%20consulta" target="_blank" rel="noopener noreferrer">WhatsApp</a> o llama al 477-920-3776.`;
    }
}


function handleChatKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Sistema de Reservas Avanzado
let currentCalendarMonth = new Date();
let selectedDate = null;
let selectedTime = null;

// Horarios disponibles (formato 24h)
const availableTimeSlots = [
    '09:00', '10:00', '11:00', '12:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00'
];

// Días no disponibles (domingos)
const unavailableDays = [0]; // 0 = Domingo

function openReservationModal() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Inicializar calendario
    generateCalendar();
    resetAppointmentForm();
}

function closeReservationModal() {
    const modal = document.getElementById('reservationModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Reset selections
    selectedDate = null;
    selectedTime = null;
    updateAppointmentSummary();
}

function generateCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const monthHeader = document.getElementById('calendarMonth');
    
    // Limpiar calendario
    calendarGrid.innerHTML = '';
    
    // Configurar mes
    const year = currentCalendarMonth.getFullYear();
    const month = currentCalendarMonth.getMonth();
    
    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    
    monthHeader.textContent = `${monthNames[month]} ${year}`;
    
    // Headers de días
    const dayHeaders = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    dayHeaders.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day header';
        dayElement.textContent = day;
        calendarGrid.appendChild(dayElement);
    });
    
    // Primer día del mes y número de días
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    
    // Espacios vacíos para los días anteriores
    for (let i = 0; i < firstDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day';
        calendarGrid.appendChild(emptyDay);
    }
    
    // Días del mes
    for (let day = 1; day <= daysInMonth; day++) {
        const dayElement = document.createElement('div');
        const currentDate = new Date(year, month, day);
        const isPastDate = currentDate < today.setHours(0, 0, 0, 0);
        const isUnavailable = unavailableDays.includes(currentDate.getDay()) || isPastDate;
        
        dayElement.className = `calendar-day ${isUnavailable ? 'unavailable' : 'available'}`;
        dayElement.textContent = day;
        
        if (!isUnavailable) {
            dayElement.addEventListener('click', (e) => {
                selectDate(new Date(year, month, day), e.target);
            });
        }
        
        calendarGrid.appendChild(dayElement);
    }
}

function selectDate(date, element) {
    selectedDate = date;
    
    // Actualizar calendario visual
    document.querySelectorAll('.calendar-day.selected').forEach(day => {
        day.classList.remove('selected');
    });
    
    if (element) {
        element.classList.add('selected');
    }
    
    // Actualizar display de fecha seleccionada
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    document.getElementById('selectedDate').textContent = 
        date.toLocaleDateString('es-MX', options);
    
    // Generar horarios disponibles
    generateTimeSlots();
    updateAppointmentSummary();
}

function generateTimeSlots() {
    const timeGrid = document.getElementById('timeGrid');
    timeGrid.innerHTML = '';
    
    availableTimeSlots.forEach(time => {
        const timeElement = document.createElement('div');
        timeElement.className = 'time-slot available';
        timeElement.textContent = formatTime(time);
        
        timeElement.addEventListener('click', () => {
            selectTime(time, timeElement);
        });
        
        timeGrid.appendChild(timeElement);
    });
}

function selectTime(time, element) {
    selectedTime = time;
    
    // Actualizar visual
    document.querySelectorAll('.time-slot.selected').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    element.classList.add('selected');
    updateAppointmentSummary();
}

function formatTime(time24) {
    const [hours, minutes] = time24.split(':');
    const hour12 = hours % 12 || 12;
    const ampm = hours < 12 ? 'AM' : 'PM';
    return `${hour12}:${minutes} ${ampm}`;
}

function changeMonth(direction) {
    currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() + direction);
    
    // No permitir meses anteriores al actual
    const today = new Date();
    if (currentCalendarMonth < new Date(today.getFullYear(), today.getMonth(), 1)) {
        currentCalendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    }
    
    generateCalendar();
    
    // Reset selections si cambia el mes
    selectedDate = null;
    selectedTime = null;
    document.getElementById('selectedDate').textContent = 'Selecciona una fecha';
    document.getElementById('timeGrid').innerHTML = '';
    updateAppointmentSummary();
}

function updateAppointmentSummary() {
    const summaryDate = document.getElementById('summaryDate');
    const summaryTime = document.getElementById('summaryTime');
    const confirmBtn = document.getElementById('confirmBtn');
    
    if (selectedDate) {
        const options = { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        };
        summaryDate.textContent = selectedDate.toLocaleDateString('es-MX', options);
    } else {
        summaryDate.textContent = 'No seleccionada';
    }
    
    if (selectedTime) {
        summaryTime.textContent = formatTime(selectedTime);
    } else {
        summaryTime.textContent = 'No seleccionada';
    }
    
    // Habilitar/deshabilitar botón de confirmación
    confirmBtn.disabled = !selectedDate || !selectedTime;
}

function resetAppointmentForm() {
    document.getElementById('appointmentForm').reset();
    selectedDate = null;
    selectedTime = null;
    document.getElementById('selectedDate').textContent = 'Selecciona una fecha';
    document.getElementById('timeGrid').innerHTML = '';
    updateAppointmentSummary();
}

function confirmAppointment() {
    const form = document.getElementById('appointmentForm');
    const formData = new FormData(form);
    
    // Validar campos requeridos
    const clientName = document.getElementById('clientName').value.trim();
    const clientPhone = document.getElementById('clientPhone').value.trim();
    const eventType = document.getElementById('eventType').value;
    
    if (!clientName || !clientPhone || !eventType || !selectedDate || !selectedTime) {
        alert('Por favor, completa todos los campos requeridos y selecciona fecha y hora.');
        return;
    }
    
    // Crear mensaje para WhatsApp
    const dateStr = selectedDate.toLocaleDateString('es-MX', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const eventDate = document.getElementById('eventDate').value;
    const notes = document.getElementById('notes').value;
    
    let whatsappMessage = `🗓️ *SOLICITUD DE CITA - FORO 7*%0A%0A`;
    whatsappMessage += `👤 *Cliente:* ${clientName}%0A`;
    whatsappMessage += `📱 *Teléfono:* ${clientPhone}%0A`;
    whatsappMessage += `🎉 *Tipo de Evento:* ${getEventTypeName(eventType)}%0A%0A`;
    whatsappMessage += `📅 *Fecha de Cita Solicitada:*%0A${dateStr} a las ${formatTime(selectedTime)}%0A%0A`;
    
    if (eventDate) {
        whatsappMessage += `🎊 *Fecha del Evento:* ${eventDate}%0A%0A`;
    }
    
    if (notes) {
        whatsappMessage += `💬 *Comentarios:*%0A${notes}%0A%0A`;
    }
    
    whatsappMessage += `¡Gracias por elegir Producciones Foro 7! 📸✨%0A%0A`;
    whatsappMessage += `Enviado desde: www.foro7.com.mx`;
    
    // Abrir WhatsApp
    const whatsappUrl = `https://wa.me/5214779203776?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Mostrar confirmación y cerrar modal
    alert('¡Perfecto! Te redirigiremos a WhatsApp para confirmar tu cita. Te contactaremos pronto para confirmar la disponibilidad.');
    closeReservationModal();
}

function getEventTypeName(eventType) {
    const eventTypes = {
        'boda': '💒 Boda',
        'xv': '👑 XV Años',
        'bautizo': '👶 Bautizo',
        'social': '🎉 Evento Social',
        'corporativo': '🏢 Corporativo',
        'consulta': '💬 Consulta General'
    };
    return eventTypes[eventType] || eventType;
}

// Cerrar modal al hacer clic fuera
window.addEventListener('click', function(event) {
    const modal = document.getElementById('reservationModal');
    if (event.target === modal) {
        closeReservationModal();
    }
});

// Cerrar modal con tecla Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('reservationModal');
        if (modal && modal.style.display === 'block') {
            closeReservationModal();
        }
    }
});

// Función de debug para verificar botones
function debugTabButtons() {
    // Debug function - disabled in production
    // const tabBtns = document.querySelectorAll('.tab-btn');
    // console.log('=== DEBUG BOTONES ===');
    // tabBtns.forEach((btn, index) => {
    //     console.log(`Botón ${index}:`);
    //     console.log('- innerHTML:', btn.innerHTML);
    //     console.log('- textContent:', btn.textContent);
    //     console.log('- data-target:', btn.getAttribute('data-target'));
    //     console.log('---');
    // });
}

// Función para inicializar todos los efectos
function initAllEffects() {
    // Debug inicial
    setTimeout(() => {
        debugTabButtons();
    }, 500);

    initAdvancedParallax();
    init3DEffects();
    initChatBot();
}

// ==========================================
// MODERN WEB APIs
// ==========================================

// Service Worker Registration with update handling
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            const registration = await navigator.serviceWorker.register('/service-worker.js', {
                scope: '/',
                updateViaCache: 'none'
            });

            // Check for updates periodically
            setInterval(() => registration.update(), 60 * 60 * 1000); // Every hour

            // Handle updates
            registration.addEventListener('updatefound', () => {
                const newWorker = registration.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        // New version available
                        console.log('[App] Nueva versión disponible');
                    }
                });
            });

            console.log('[SW] Service Worker registrado exitosamente');
        } catch (error) {
            console.log('[SW] Error al registrar Service Worker:', error);
        }
    });
}

// Badge API - Show notification count
async function setBadge(count) {
    if ('setAppBadge' in navigator) {
        try {
            if (count > 0) {
                await navigator.setAppBadge(count);
            } else {
                await navigator.clearAppBadge();
            }
        } catch (error) {
            console.log('[Badge] API no disponible');
        }
    }
}

// Web Share API - Native sharing
async function shareContent(title, text, url) {
    const shareData = {
        title: title || 'Producciones Foro 7',
        text: text || 'Fotografía y video profesional para bodas y eventos',
        url: url || window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        try {
            await navigator.share(shareData);
            console.log('[Share] Contenido compartido exitosamente');
        } catch (error) {
            if (error.name !== 'AbortError') {
                console.log('[Share] Error al compartir:', error);
                fallbackShare(shareData);
            }
        }
    } else {
        fallbackShare(shareData);
    }
}

function fallbackShare(data) {
    // Fallback: Copy to clipboard
    const shareText = `${data.title}\n${data.text}\n${data.url}`;
    navigator.clipboard?.writeText(shareText).then(() => {
        alert('Enlace copiado al portapapeles');
    });
}

// Network Information API - Connection-aware loading
function getConnectionInfo() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
        return {
            effectiveType: connection.effectiveType, // '4g', '3g', '2g', 'slow-2g'
            downlink: connection.downlink, // Mbps
            saveData: connection.saveData, // User preference
            rtt: connection.rtt // Round-trip time in ms
        };
    }
    return null;
}

// Adapt loading based on connection
function adaptToConnection() {
    const conn = getConnectionInfo();
    if (conn) {
        const html = document.documentElement;
        if (conn.saveData || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g') {
            html.classList.add('save-data');
            console.log('[Network] Modo ahorro de datos activado');
        }
        if (conn.effectiveType === '4g' && conn.downlink > 5) {
            html.classList.add('high-bandwidth');
        }
    }
}

// Initialize connection-aware features
adaptToConnection();

// Listen for connection changes
if (navigator.connection) {
    navigator.connection.addEventListener('change', adaptToConnection);
}

// Visibility API - Pause heavy operations when hidden
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden - pause animations, etc.
        document.documentElement.classList.add('page-hidden');
    } else {
        // Page is visible again
        document.documentElement.classList.remove('page-hidden');
    }
});

// Wake Lock API - Keep screen on during video playback
let wakeLock = null;

async function requestWakeLock() {
    if ('wakeLock' in navigator) {
        try {
            wakeLock = await navigator.wakeLock.request('screen');
            console.log('[WakeLock] Pantalla activa');
        } catch (error) {
            console.log('[WakeLock] No disponible:', error);
        }
    }
}

async function releaseWakeLock() {
    if (wakeLock) {
        await wakeLock.release();
        wakeLock = null;
        console.log('[WakeLock] Liberado');
    }
}

// Screen Orientation API - Lock to portrait for certain views
async function lockOrientation(orientation = 'portrait-primary') {
    if (screen.orientation && screen.orientation.lock) {
        try {
            await screen.orientation.lock(orientation);
        } catch (error) {
            // Orientation lock not supported or not in fullscreen
        }
    }
}

// Fullscreen API helper
function toggleFullscreen(element) {
    if (!document.fullscreenElement) {
        element.requestFullscreen?.() ||
        element.webkitRequestFullscreen?.() ||
        element.msRequestFullscreen?.();
    } else {
        document.exitFullscreen?.() ||
        document.webkitExitFullscreen?.() ||
        document.msExitFullscreen?.();
    }
}

// Performance Observer - Monitor Core Web Vitals and send to GA4
if ('PerformanceObserver' in window) {
    // Send metric to GA4
    function sendWebVital(name, value, rating) {
        if (typeof gtag === 'function') {
            gtag('event', name, {
                event_category: 'Web Vitals',
                event_label: rating,
                value: Math.round(name === 'CLS' ? value * 1000 : value),
                non_interaction: true
            });
        }
    }

    // Get rating for metrics
    function getLCPRating(value) {
        return value <= 2500 ? 'good' : value <= 4000 ? 'needs-improvement' : 'poor';
    }
    function getFIDRating(value) {
        return value <= 100 ? 'good' : value <= 300 ? 'needs-improvement' : 'poor';
    }
    function getCLSRating(value) {
        return value <= 0.1 ? 'good' : value <= 0.25 ? 'needs-improvement' : 'poor';
    }
    function getINPRating(value) {
        return value <= 200 ? 'good' : value <= 500 ? 'needs-improvement' : 'poor';
    }
    function getTTFBRating(value) {
        return value <= 800 ? 'good' : value <= 1800 ? 'needs-improvement' : 'poor';
    }

    // Observe LCP
    try {
        const lcpObserver = new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];
            const value = lastEntry.startTime;
            console.log('[Perf] LCP:', Math.round(value), 'ms');
            sendWebVital('LCP', value, getLCPRating(value));
        });
        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {}

    // Observe CLS
    try {
        let clsValue = 0;
        let clsEntries = [];
        const clsObserver = new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                    clsEntries.push(entry);
                }
            }
        });
        clsObserver.observe({ type: 'layout-shift', buffered: true });

        // Report CLS on page hide
        addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden' && clsValue > 0) {
                console.log('[Perf] CLS:', clsValue.toFixed(4));
                sendWebVital('CLS', clsValue, getCLSRating(clsValue));
            }
        }, { once: true });
    } catch (e) {}

    // Observe FID
    try {
        const fidObserver = new PerformanceObserver((entryList) => {
            const firstInput = entryList.getEntries()[0];
            const value = firstInput.processingStart - firstInput.startTime;
            console.log('[Perf] FID:', Math.round(value), 'ms');
            sendWebVital('FID', value, getFIDRating(value));
        });
        fidObserver.observe({ type: 'first-input', buffered: true });
    } catch (e) {}

    // Observe INP (Interaction to Next Paint) - newer metric
    try {
        let maxINP = 0;
        const inpObserver = new PerformanceObserver((entryList) => {
            for (const entry of entryList.getEntries()) {
                if (entry.interactionId) {
                    const duration = entry.duration;
                    if (duration > maxINP) {
                        maxINP = duration;
                    }
                }
            }
        });
        inpObserver.observe({ type: 'event', buffered: true, durationThreshold: 16 });

        // Report INP on page hide
        addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'hidden' && maxINP > 0) {
                console.log('[Perf] INP:', Math.round(maxINP), 'ms');
                sendWebVital('INP', maxINP, getINPRating(maxINP));
            }
        }, { once: true });
    } catch (e) {}

    // Observe TTFB (Time to First Byte)
    try {
        const navEntry = performance.getEntriesByType('navigation')[0];
        if (navEntry) {
            const ttfb = navEntry.responseStart - navEntry.requestStart;
            console.log('[Perf] TTFB:', Math.round(ttfb), 'ms');
            sendWebVital('TTFB', ttfb, getTTFBRating(ttfb));
        }
    } catch (e) {}
}

// Report page load time
window.addEventListener('load', () => {
    setTimeout(() => {
        const navEntry = performance.getEntriesByType('navigation')[0];
        if (navEntry && typeof gtag === 'function') {
            gtag('event', 'page_load_time', {
                event_category: 'Performance',
                value: Math.round(navEntry.loadEventEnd - navEntry.startTime),
                non_interaction: true
            });
        }
    }, 0);
});

// ==========================================
// PWA INSTALL PROMPT
// ==========================================
let deferredPrompt;
let installPromptShown = false;

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing
    e.preventDefault();
    deferredPrompt = e;

    // Don't show if already installed or dismissed recently
    if (localStorage.getItem('pwa-install-dismissed')) {
        const dismissedTime = parseInt(localStorage.getItem('pwa-install-dismissed'));
        if (Date.now() - dismissedTime < 7 * 24 * 60 * 60 * 1000) return; // 7 days
    }

    // Show custom install prompt after user engagement
    setTimeout(() => {
        if (!installPromptShown) showInstallPrompt();
    }, 30000); // 30 seconds delay
});

function showInstallPrompt() {
    if (installPromptShown || !deferredPrompt) return;
    installPromptShown = true;

    const prompt = document.createElement('div');
    prompt.className = 'install-prompt';
    prompt.innerHTML = `
        <div class="install-prompt-content">
            <div class="install-prompt-icon">📷</div>
            <div class="install-prompt-text">
                <h4>Instala Foro 7</h4>
                <p>Accede rapido desde tu pantalla de inicio</p>
            </div>
        </div>
        <div class="install-prompt-actions">
            <button class="install-btn primary" onclick="installApp()">Instalar</button>
            <button class="install-btn secondary" onclick="dismissInstall()">Ahora no</button>
        </div>
    `;
    document.body.appendChild(prompt);

    // Animate in
    requestAnimationFrame(() => {
        prompt.classList.add('show');
    });

    // Track prompt shown
    if (typeof gtag === 'function') {
        gtag('event', 'pwa_install_prompt_shown', { event_category: 'PWA' });
    }
}

async function installApp() {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    // Track result
    if (typeof gtag === 'function') {
        gtag('event', 'pwa_install_' + outcome, { event_category: 'PWA' });
    }

    deferredPrompt = null;
    hideInstallPrompt();
}

function dismissInstall() {
    localStorage.setItem('pwa-install-dismissed', Date.now().toString());
    hideInstallPrompt();

    if (typeof gtag === 'function') {
        gtag('event', 'pwa_install_dismissed', { event_category: 'PWA' });
    }
}

function hideInstallPrompt() {
    const prompt = document.querySelector('.install-prompt');
    if (prompt) {
        prompt.classList.remove('show');
        setTimeout(() => prompt.remove(), 300);
    }
}

// Detect if app is installed
window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    hideInstallPrompt();

    if (typeof gtag === 'function') {
        gtag('event', 'pwa_installed', { event_category: 'PWA' });
    }
});

// Check if running as PWA
function isPWA() {
    return window.matchMedia('(display-mode: standalone)').matches ||
           window.navigator.standalone === true ||
           document.referrer.includes('android-app://');
}

if (isPWA()) {
    document.documentElement.classList.add('pwa-mode');
}

// ==========================================
// STORAGE PERSISTENCE API
// ==========================================
async function requestPersistentStorage() {
    if (navigator.storage && navigator.storage.persist) {
        const isPersisted = await navigator.storage.persisted();
        if (!isPersisted) {
            const result = await navigator.storage.persist();
            console.log('[Storage] Persistence:', result ? 'granted' : 'denied');
        }
    }
}
requestPersistentStorage();

// ==========================================
// CONTACT PICKER API (if supported)
// ==========================================
async function pickContact() {
    if ('contacts' in navigator && 'ContactsManager' in window) {
        try {
            const props = ['name', 'tel'];
            const opts = { multiple: false };
            const contacts = await navigator.contacts.select(props, opts);
            if (contacts.length > 0) {
                const contact = contacts[0];
                if (contact.name) document.getElementById('nombre').value = contact.name[0];
                if (contact.tel) document.getElementById('telefono').value = contact.tel[0];
            }
        } catch (err) {
            console.log('[Contacts] Picker cancelled or not supported');
        }
    }
}

// ==========================================
// REDUCED MOTION DETECTION
// ==========================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function handleReducedMotion() {
    if (prefersReducedMotion.matches) {
        document.documentElement.classList.add('reduced-motion');
        // Disable AOS animations
        if (typeof AOS !== 'undefined') {
            AOS.init({ disable: true });
        }
    } else {
        document.documentElement.classList.remove('reduced-motion');
    }
}

prefersReducedMotion.addEventListener('change', handleReducedMotion);
handleReducedMotion();

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================
document.addEventListener('keydown', (e) => {
    // Only if no input is focused
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    // Alt + H = Home
    if (e.altKey && e.key === 'h') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Alt + C = Contact
    if (e.altKey && e.key === 'c') {
        e.preventDefault();
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
    }
    // Alt + G = Gallery
    if (e.altKey && e.key === 'g') {
        e.preventDefault();
        document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth' });
    }
    // Alt + W = WhatsApp
    if (e.altKey && e.key === 'w') {
        e.preventDefault();
        window.open('https://wa.me/524779203776', '_blank');
    }
});

// ==========================================
// SCROLL RESTORATION API
// ==========================================
if ('scrollRestoration' in history) {
    // Manual scroll restoration for better control
    history.scrollRestoration = 'manual';

    // Save scroll position before unload
    window.addEventListener('beforeunload', () => {
        sessionStorage.setItem('scrollPosition', window.scrollY.toString());
    });

    // Restore scroll position on load
    window.addEventListener('load', () => {
        const savedPosition = sessionStorage.getItem('scrollPosition');
        if (savedPosition && !window.location.hash) {
            setTimeout(() => {
                window.scrollTo(0, parseInt(savedPosition));
            }, 100);
        }
    });
}

// ==========================================
// MEMORY PRESSURE DETECTION
// ==========================================
if ('deviceMemory' in navigator) {
    const memory = navigator.deviceMemory; // GB
    if (memory && memory < 4) {
        document.documentElement.classList.add('low-memory');
        console.log('[Device] Low memory device:', memory, 'GB');
    }
}

// ==========================================
// IDLE DETECTION API - Prefetch when idle
// ==========================================
async function prefetchWhenIdle() {
    if ('requestIdleCallback' in window) {
        requestIdleCallback(() => {
            // Prefetch important resources when browser is idle
            const links = [
                'images/gallery/fotografia-boda.webp',
                'images/gallery/video-4k-cinematografico.webp'
            ];
            links.forEach(href => {
                const link = document.createElement('link');
                link.rel = 'prefetch';
                link.href = href;
                link.as = 'image';
                document.head.appendChild(link);
            });
        }, { timeout: 5000 });
    }
}
prefetchWhenIdle();

// ==========================================
// ERROR BOUNDARY - Global error handling
// ==========================================
window.addEventListener('error', (event) => {
    // Log errors to analytics
    if (typeof gtag === 'function') {
        gtag('event', 'exception', {
            description: event.message,
            fatal: false
        });
    }
    console.error('[Error]', event.message, event.filename, event.lineno);
});

window.addEventListener('unhandledrejection', (event) => {
    if (typeof gtag === 'function') {
        gtag('event', 'exception', {
            description: 'Unhandled Promise: ' + event.reason,
            fatal: false
        });
    }
    console.error('[Promise Error]', event.reason);
});

// ==========================================
// NAVIGATION TIMING - Track user journey
// ==========================================
let pageEnterTime = Date.now();

window.addEventListener('beforeunload', () => {
    const timeOnPage = Math.round((Date.now() - pageEnterTime) / 1000);

    // Use sendBeacon for reliable analytics on unload
    if (navigator.sendBeacon && typeof gtag === 'function') {
        const data = JSON.stringify({
            event: 'time_on_page',
            value: timeOnPage
        });
        navigator.sendBeacon('/analytics', data); // Won't work on static but pattern is correct
    }
});

// ==========================================
// BACK/FORWARD CACHE (bfcache) SUPPORT
// ==========================================
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        // Page was restored from bfcache
        console.log('[bfcache] Page restored from cache');
        // Re-initialize any necessary state
        pageEnterTime = Date.now();
    }
});

window.addEventListener('pagehide', (event) => {
    if (event.persisted) {
        console.log('[bfcache] Page entering cache');
    }
});

// ==========================================
// PREFERS COLOR SCHEME LISTENER
// ==========================================
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function handleColorSchemeChange(e) {
    // Only auto-switch if user hasn't manually set theme
    if (!localStorage.getItem('theme')) {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    }
}

darkModeMediaQuery.addEventListener('change', handleColorSchemeChange);

// ==========================================
// COPY PROTECTION FOR GALLERY IMAGES
// ==========================================
document.querySelectorAll('.photo-item img, .gallery img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        // Show friendly message
        const toast = document.createElement('div');
        toast.textContent = 'Imagenes protegidas. Contactanos para licencias.';
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            z-index: 10000;
            animation: fadeInOut 3s ease;
        `;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    });

    // Prevent drag
    img.addEventListener('dragstart', (e) => e.preventDefault());
});

// Add animation keyframes for toast
const toastStyle = document.createElement('style');
toastStyle.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
        15% { opacity: 1; transform: translateX(-50%) translateY(0); }
        85% { opacity: 1; transform: translateX(-50%) translateY(0); }
        100% { opacity: 0; transform: translateX(-50%) translateY(-20px); }
    }
`;
document.head.appendChild(toastStyle);

// ==========================================
// EASTER EGG - Konami Code
// ==========================================
const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            konamiIndex = 0;
            activateEasterEgg();
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    document.body.style.transition = 'filter 0.5s';
    document.body.style.filter = 'hue-rotate(180deg)';

    const confetti = ['📷', '🎬', '💒', '✨', '🎉', '💐', '🥂', '💍'];
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const span = document.createElement('span');
            span.textContent = confetti[Math.floor(Math.random() * confetti.length)];
            span.style.cssText = `
                position: fixed;
                top: -50px;
                left: ${Math.random() * 100}vw;
                font-size: ${20 + Math.random() * 30}px;
                z-index: 10001;
                pointer-events: none;
                animation: fall ${3 + Math.random() * 2}s linear forwards;
            `;
            document.body.appendChild(span);
            setTimeout(() => span.remove(), 5000);
        }, i * 50);
    }

    setTimeout(() => {
        document.body.style.filter = 'none';
    }, 5000);
}

// Add fall animation
const fallStyle = document.createElement('style');
fallStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(110vh) rotate(${Math.random() * 360}deg);
        }
    }
`;
document.head.appendChild(fallStyle);

console.log('%c📷 Producciones Foro 7', 'font-size: 24px; font-weight: bold; color: #D2691E;');
console.log('%cCapturamos tu historia, fotograma a fotograma', 'font-size: 14px; color: #8B4513;');
console.log('%c🎮 Psst... prueba el codigo Konami ;)', 'font-size: 10px; color: #999;');