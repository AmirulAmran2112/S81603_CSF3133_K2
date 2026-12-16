document.addEventListener('DOMContentLoaded', () => {
    // 1. Kandungan Dinamik untuk Modal Servis
    const serviceModal = document.getElementById('serviceModal');
    if (serviceModal) {
        serviceModal.addEventListener('show.bs.modal', (event) => {
            const button = event.relatedTarget;
            const title = button.getAttribute('data-service');
            const description = button.getAttribute('data-desc');

            document.getElementById('modalServiceTitle').textContent = title;
            document.getElementById('modalServiceBody').textContent = description;
        });
    }

    // 2. Pengesahan Borang & Maklum Balas Interaktif
    const contactForm = document.getElementById('contactForm');
    const formAlert = document.getElementById('formAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (contactForm.checkValidity()) {
                formAlert.classList.remove('d-none');
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            } else {
                formAlert.classList.add('d-none');
                contactForm.classList.add('was-validated');
            }
        });
    }
});
