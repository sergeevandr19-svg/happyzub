function showPage(pageId) {
    document.querySelectorAll('.page').forEach(function (page) {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

function scrollToSection(id) {
    showPage('home');
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

document.querySelectorAll('nav a[data-page]').forEach(function (link) {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        showPage(pageId);
    });
});

function handleForm(formId, nameId, phoneId, messageId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById(nameId).value.trim();
        const phone = document.getElementById(phoneId).value.trim();
        const message = document.getElementById(messageId);

        if (name === '' || phone === '') {
            message.style.color = 'red';
            message.textContent = 'Пожалуйста, заполните имя и телефон.';
        } else {
            message.style.color = 'green';
            message.textContent = 'Спасибо, ' + name + '! Мы свяжемся с вами по номеру ' + phone + '.';
            this.reset();
        }
    });
}

handleForm('bookingForm', 'name', 'phone', 'formMessage');
handleForm('bookingForm2', 'name2', 'phone2', 'formMessage2');
handleForm('bookingForm3', 'name3', 'phone3', 'formMessage3');