document.addEventListener('DOMContentLoaded', function () {
    const logic = window.PortfolioLogic;

    const TRANSLATIONS = {
        en: {
            pageTitle: 'Semih Eryücel | Electrical & Electronics Engineering',
            skip: 'Skip to main content',
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.education': 'Education',
            'nav.contact': 'Contact',
            'hero.rolePrefix': 'Electrical & Electronics Engineering Student at ',
            'hero.school': 'Ege University',
            'hero.roleSuffix': '',
            'about.heading': 'About',
            'about.lead': "Hi, I'm Semih. I have been studying Electrical & Electronics Engineering at Ege University since 2024.",
            'about.body': "I'm interested in embedded systems, hardware, and software development. So far, I have worked with STM32, C, and VHDL, and spent some time designing PCBs in KiCad. In my free time, I work on small personal projects to get more hands-on experience in these areas.",
            'edu.heading': 'Education',
            'edu.ege.years': '2024 - Present',
            'edu.ege.school': 'Ege University',
            'edu.ege.degree': 'Electrical & Electronics Engineering',
            'edu.ege.location': 'Bornova, İzmir',
            'edu.hs.school': 'Bilal Güngör Science High School',
            'edu.hs.location': 'Nallıhan, Ankara',
            'contact.heading': 'Contact',
            'contact.nameLabel': 'Name',
            'contact.namePlaceholder': 'Your name',
            'contact.emailLabel': 'Email',
            'contact.emailPlaceholder': 'email@example.com',
            'contact.messageLabel': 'Message',
            'contact.messagePlaceholder': 'Your message',
            'contact.submit': 'Send',
            'contact.sending': 'Sending...',
            'contact.success': 'Message sent, thanks.',
            'contact.fail': 'Could not send the message right now. Please try again later.',
            'contact.networkError': 'Connection error. Please try again.'
        },
        tr: {
            pageTitle: 'Semih Eryücel | Elektrik-Elektronik Mühendisliği',
            skip: 'Ana içeriğe geç',
            'nav.home': 'Ana Sayfa',
            'nav.about': 'Hakkımda',
            'nav.education': 'Eğitim',
            'nav.contact': 'İletişim',
            'hero.rolePrefix': '',
            'hero.school': 'Ege Üniversitesi',
            'hero.roleSuffix': ' Elektrik-Elektronik Mühendisliği Öğrencisi',
            'about.heading': 'Hakkımda',
            'about.lead': 'Merhaba, ben Semih. 2024 yılından beri Ege Üniversitesi Elektrik-Elektronik Mühendisliği bölümünde okuyorum.',
            'about.body': 'Gömülü sistemler, donanım ve yazılım tarafıyla ilgileniyorum. Şimdiye kadar STM32, C ve VHDL ile çalıştım; ayrıca KiCad kullanarak PCB tasarımı üzerine uğraştım. Zaman buldukça kendi küçük projelerimi geliştirip bu alanlarda pratik yapıyorum.',
            'edu.heading': 'Eğitim',
            'edu.ege.years': '2024 - Devam Ediyor',
            'edu.ege.school': 'Ege Üniversitesi',
            'edu.ege.degree': 'Elektrik-Elektronik Mühendisliği',
            'edu.ege.location': 'Bornova, İzmir',
            'edu.hs.school': 'Bilal Güngör Fen Lisesi',
            'edu.hs.location': 'Nallıhan, Ankara',
            'contact.heading': 'İletişim',
            'contact.nameLabel': 'Ad Soyad',
            'contact.namePlaceholder': 'Adınız',
            'contact.emailLabel': 'E-posta',
            'contact.emailPlaceholder': 'ornek@eposta.com',
            'contact.messageLabel': 'Mesaj',
            'contact.messagePlaceholder': 'Mesajınız',
            'contact.submit': 'Gönder',
            'contact.sending': 'Gönderiliyor...',
            'contact.success': 'Mesajınız gönderildi, teşekkürler.',
            'contact.fail': 'Mesaj şu an gönderilemedi. Lütfen daha sonra tekrar deneyin.',
            'contact.networkError': 'Bağlantı hatası oluştu. Lütfen tekrar deneyin.'
        }
    };

    function getInitialLanguage() {
        try {
            const saved = localStorage.getItem('site-lang');
            if (saved === 'en' || saved === 'tr') return saved;
        } catch (err) {
            // Ignore storage restrictions
        }
        return 'en';
    }

    let currentLang = getInitialLanguage();

    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const submitBtn = document.getElementById('submit-btn');
    const formStatus = document.getElementById('form-status');
    const gradeLabelEl = document.getElementById('ege-grade-label');
    const langToggle = document.getElementById('lang-toggle');

    function updateDynamicUniversityGrade() {
        if (!gradeLabelEl || !logic) return;
        gradeLabelEl.textContent = logic.formatUniversityYearLabel(new Date(), currentLang);
    }

    function applyLanguage(lang) {
        currentLang = lang === 'tr' ? 'tr' : 'en';
        const dict = TRANSLATIONS[currentLang];

        document.documentElement.lang = currentLang;
        document.title = dict.pageTitle;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });

        if (nameInput) nameInput.placeholder = dict['contact.namePlaceholder'];
        if (emailInput) emailInput.placeholder = dict['contact.emailPlaceholder'];
        if (messageInput) messageInput.placeholder = dict['contact.messagePlaceholder'];

        if (langToggle) {
            const nextLang = currentLang === 'tr' ? 'en' : 'tr';
            langToggle.textContent = nextLang.toUpperCase();
            langToggle.setAttribute(
                'aria-label',
                nextLang === 'tr' ? 'Türkçe sürüme geç' : 'Switch to English'
            );
        }

        updateDynamicUniversityGrade();

        // Clear transient validation/status messages when switching language
        [
            [nameInput, 'error-name'],
            [emailInput, 'error-email'],
            [messageInput, 'error-message']
        ].forEach(function (pair) {
            const errorEl = document.getElementById(pair[1]);
            if (pair[0]) pair[0].removeAttribute('aria-invalid');
            if (errorEl) {
                errorEl.textContent = '';
                errorEl.hidden = true;
            }
        });
        if (formStatus) formStatus.hidden = true;

        try {
            localStorage.setItem('site-lang', currentLang);
        } catch (err) {
            // Ignore storage restrictions
        }
    }

    if (langToggle) {
        langToggle.addEventListener('click', function () {
            applyLanguage(currentLang === 'tr' ? 'en' : 'tr');
        });
    }

    applyLanguage(currentLang);

    // 1. Active Section Tracking
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const trackedSections = Array.from(document.querySelectorAll('main section[id]'));

    function updateScrollState() {
        if (logic && trackedSections.length > 0) {
            const offsets = trackedSections.map(function (section) {
                return { id: section.id, offsetTop: section.offsetTop };
            });
            const activeId = logic.resolveActiveSection(
                offsets,
                window.scrollY,
                window.innerHeight,
                document.documentElement.scrollHeight
            );

            navLinks.forEach(function (link) {
                const target = link.getAttribute('data-section');
                link.classList.toggle('active', target === activeId);
            });
        }
    }

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    // 2. Accessible Mobile Drawer
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileDrawerLinks = document.querySelectorAll('.mobile-nav-link');

    function setDrawerOpen(open) {
        if (!menuToggle || !mobileDrawer) return;
        menuToggle.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        mobileDrawer.hidden = !open;
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', function () {
            const isCurrentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            setDrawerOpen(!isCurrentlyOpen);
        });

        mobileDrawerLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                setDrawerOpen(false);
            });
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setDrawerOpen(false);
            }
        });

        window.addEventListener('resize', function () {
            if (window.innerWidth > 768) {
                setDrawerOpen(false);
            }
        });
    }

    // 3. Contact Form Validation & Submission
    const contactForm = document.getElementById('contact-form');

    function setFieldError(inputEl, errorId, message) {
        const errorEl = document.getElementById(errorId);
        if (!inputEl || !errorEl) return;
        if (message) {
            inputEl.setAttribute('aria-invalid', 'true');
            errorEl.textContent = message;
            errorEl.hidden = false;
        } else {
            inputEl.removeAttribute('aria-invalid');
            errorEl.textContent = '';
            errorEl.hidden = true;
        }
    }

    function showFormStatus(type, text) {
        if (!formStatus) return;
        formStatus.className = `form-status ${type === 'success' ? 'is-success' : 'is-error'}`;
        formStatus.textContent = text;
        formStatus.hidden = false;
    }

    if (contactForm && nameInput && emailInput && messageInput) {
        [
            [nameInput, 'error-name'],
            [emailInput, 'error-email'],
            [messageInput, 'error-message']
        ].forEach(function (pair) {
            pair[0].addEventListener('input', function () {
                setFieldError(pair[0], pair[1], '');
            });
        });

        contactForm.addEventListener('submit', async function (event) {
            event.preventDefault();
            if (formStatus) formStatus.hidden = true;

            const dict = TRANSLATIONS[currentLang];
            const result = logic
                ? logic.validateContactInput({
                      name: nameInput.value,
                      email: emailInput.value,
                      message: messageInput.value
                  }, currentLang)
                : { valid: true, errors: {}, cleaned: {} };

            setFieldError(nameInput, 'error-name', result.errors.name || '');
            setFieldError(emailInput, 'error-email', result.errors.email || '');
            setFieldError(messageInput, 'error-message', result.errors.message || '');

            if (!result.valid) {
                const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = dict['contact.sending'];
            }

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(result.cleaned)
                });

                if (response.ok) {
                    contactForm.reset();
                    showFormStatus('success', dict['contact.success']);
                } else {
                    showFormStatus('error', dict['contact.fail']);
                }
            } catch (err) {
                showFormStatus('error', dict['contact.networkError']);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = dict['contact.submit'];
                }
            }
        });
    }
});