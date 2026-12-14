
'use strict';

/* =========================================================
   PROJECT GALLERY DATA
========================================================= */

const categories = {
    hris: {
        label: 'HRIS System',
        images: [
            { name: 'Dashboard', src: './assets/images/d1.png' },
            { name: 'Branches Page', src: './assets/images/d2.png' },
            { name: 'Employee Create Page', src: './assets/images/d3.png' },
            { name: 'Employee Page', src: './assets/images/d4.png' },
            { name: 'Attendace page', src: './assets/images/d5.png' },
            { name: 'Employee Schedule Page', src: './assets/images/d6.png' },
            { name: 'Live Monitoring Page', src: './assets/images/d7.png' },
            { name: 'Work Session Monitor', src: './assets/images/d8.png' },
            { name: 'Attendace Report', src: './assets/images/d9.png' },
            { name: 'Payroll Management Page', src: './assets/images/d10.png' },
            { name: 'User Page', src: './assets/images/d11.png' },
            { name: 'Role Page', src: './assets/images/d12.png' },
            { name: 'Employee Tracker Session page', src: './assets/images/d13.png' },
            { name: 'Employee Attendance Page', src: './assets/images/d14.png' },
            { name: 'Employee Schedule Page', src: './assets/images/d15.png' },
            { name: 'Employee Request Leave', src: './assets/images/d16.png' },
            { name: 'Employee Leave Page', src: './assets/images/d17.png' },
        ]
    },


    pos: {
        label: 'POS System',
        images: [
            { name: 'Dashboard', src: './assets/images/pos.png' },
        ]
    },

    regis: {
        label: 'CHMSU Enrollment System',
        images: [
            { name: 'Dashboard', src: './assets/images/chmsu1.png' },
        ]
    },

    'piva-3d': {
        label: 'Piva Marketing Static Website 3D',
        images: [
            { name: '3D Website Preview', src: './assets/images/w1.png' }
        ]
    },

    'remover': {
        label: 'Vocal Remover',
        images: [
            { name: '3D Website Preview', src: './assets/images/AIudio.png' }
        ]
    },

    'machine-learning': {
    label: 'Machine Learning Project',
    images: [
        { name: 'Machine Learning Project Preview', src: './assets/images/m1.png' },
        { name: 'Machine Learning Project Preview', src: './assets/images/m2.png' },
        { name: 'Machine Learning Project Preview', src: './assets/images/m3.png' }
    ]
},

    'piva-agency': {
        label: 'Piva Marketing Website',
        images: [
            { name: 'Marketing Website Preview', src: './assets/images/b1.png' }
        ]
    },

    adorns: {
        label: 'Adorns Website',
        images: [
            { name: 'Adorns Website Preview', src: './assets/images/h2.png' }
        ]
    },

    gis: {
        label: 'Geographic Information System',
        images: [
            { name: 'Register Page', src: './assets/images/p1.png' },
            { name: 'Login Page', src: './assets/images/p2.png' },
            { name: 'Dashboard Page', src: './assets/images/p3.png' },
            { name: 'Send Alert Page', src: './assets/images/p4.png' },
            { name: 'Geomap Page', src: './assets/images/p5.png' },
            { name: 'Modal Page', src: './assets/images/p6.png' },
            { name: 'Report PDF Page', src: './assets/images/p7.png' },
            { name: 'Monthly Report PDF Page', src: './assets/images/p8.png' },
            { name: 'Applicant Page', src: './assets/images/p9.png' },
            { name: 'SMS History Page', src: './assets/images/p10.png' },
            { name: 'Form Page', src: './assets/images/p11.png' },
            { name: 'Personal Modal Page', src: './assets/images/p12.png' },
            { name: 'Print Form PDF Page', src: './assets/images/p13.png' }
        ]
    },

    kargamoto: {
        label: 'Kargamoto Angkas Mobile App',
        images: [
            { name: 'Get Started Page', src: './assets/images/a.png' },
            { name: 'Login Page', src: './assets/images/a1.png' },
            { name: 'OTP Page', src: './assets/images/a2.png' },
            { name: 'Dashboard Page', src: './assets/images/a3.png' },
            { name: 'Personal Info Page', src: './assets/images/a4.png' },
            { name: 'Favorite Page', src: './assets/images/a5.png' },
            { name: 'Booking Page', src: './assets/images/a7.png' },
            { name: 'Location Page', src: './assets/images/a8.png' },
            { name: 'Confirm Booking Page', src: './assets/images/a9.png' },
            { name: 'Start Booking Page', src: './assets/images/aaa.png' }
        ]
    }
};

/* =========================================================
   GALLERY FUNCTIONS
========================================================= */

function openModal(category) {
    const data = categories[category];
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalGrid = document.getElementById('modalGrid');

    if (!data || !modal || !modalTitle || !modalGrid) return;

    modalTitle.textContent = data.label + ' — Screenshots';
    modalGrid.innerHTML = '';

    data.images.forEach(function (image, index) {
        const thumbnail = document.createElement('div');
        thumbnail.className = 'modal-thumb';

        const img = document.createElement('img');
        img.src = image.src;
        img.alt = image.name;
        img.loading = 'lazy';

        const label = document.createElement('div');
        label.className = 'modal-thumb-label';
        label.textContent = image.name;

        const overlay = document.createElement('div');
        overlay.className = 'modal-thumb-overlay';

        const zoomIcon = document.createElement('span');
        zoomIcon.className = 'zoom-icon';
        zoomIcon.textContent = '🔍';

        overlay.appendChild(zoomIcon);
        thumbnail.append(img, label, overlay);

        thumbnail.addEventListener('click', function () {
            openZoom(category, index);
        });

        modalGrid.appendChild(thumbnail);
    });

    modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('modal');

    if (modal) {
        modal.classList.add('hidden');
    }
}


/* =========================================================
   ZOOM IMAGE NAVIGATION
========================================================= */

let currentZoomCategory = null;
let currentZoomIndex = 0;

function openZoom(category, index) {
    const data = categories[category];

    if (!data || !data.images[index]) return;

    currentZoomCategory = category;
    currentZoomIndex = index;

    renderZoomImage();
}

function renderZoomImage() {
    const data = categories[currentZoomCategory];

    if (!data || !data.images[currentZoomIndex]) return;

    const image = data.images[currentZoomIndex];

    const zoomWrap = document.getElementById('zoomWrap');
    const zoomCaption = document.getElementById('zoomCaption');
    const zoomBackdrop = document.getElementById('zoomBackdrop');

    if (!zoomWrap || !zoomCaption || !zoomBackdrop) return;

    const img = document.createElement('img');

    img.src = image.src;
    img.alt = image.name;

    zoomWrap.replaceChildren(img);

    // KEEP THE ORIGINAL CAPTION
    zoomCaption.textContent = image.name + ' · ' + data.label;

    zoomBackdrop.classList.remove('hidden');
}

function previousZoom() {
    const data = categories[currentZoomCategory];

    if (!data || !data.images.length) return;

    currentZoomIndex--;

    if (currentZoomIndex < 0) {
        currentZoomIndex = data.images.length - 1;
    }

    renderZoomImage();
}

function nextZoom() {
    const data = categories[currentZoomCategory];

    if (!data || !data.images.length) return;

    currentZoomIndex++;

    if (currentZoomIndex >= data.images.length) {
        currentZoomIndex = 0;
    }

    renderZoomImage();
}

function closeZoom() {
    const zoomBackdrop = document.getElementById('zoomBackdrop');

    if (zoomBackdrop) {
        zoomBackdrop.classList.add('hidden');
    }
}


/* =========================================================
   GALLERY CLICK EVENTS
========================================================= */

document.addEventListener('click', function (event) {
    // Open a project gallery.
    const galleryButton = event.target.closest('[data-gallery]');

    if (galleryButton) {
        openModal(galleryButton.dataset.gallery);
    }

    // Close gallery when clicking its backdrop.
    const modal = document.getElementById('modal');

    if (modal && event.target === modal) {
        closeModal();
    }

    // Close zoom when clicking its backdrop.
    const zoomBackdrop = document.getElementById('zoomBackdrop');

    if (zoomBackdrop && event.target === zoomBackdrop) {
        closeZoom();
    }

    // Optional close buttons.
    if (event.target.closest('[data-close-gallery]')) {
        closeModal();
    }

    if (event.target.closest('[data-close-zoom]')) {
        closeZoom();
    }
});

/* =========================================================
   ESCAPE KEY
========================================================= */


document.addEventListener('keydown', function (event) {

    const zoomBackdrop = document.getElementById('zoomBackdrop');

    if (event.key === 'Escape') {
        closeZoom();
        closeModal();
    }

    if (zoomBackdrop && !zoomBackdrop.classList.contains('hidden')) {

        if (event.key === 'ArrowLeft') {
            previousZoom();
        }

        if (event.key === 'ArrowRight') {
            nextZoom();
        }
    }
});


/* =========================================================
   CONTACT FORM — FORMSPREE
========================================================= */

document.addEventListener('submit', async function (event) {
    const form = event.target;

    if (form.id !== 'contactForm') return;

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const submitButton = form.querySelector('[data-form-btn]');
    const originalButtonText = submitButton
        ? submitButton.innerHTML
        : '';

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';
    }

    try {
        const response = await fetch('https://formspree.io/f/meenkrbk', {
            method: 'POST',
            body: new FormData(form),
            headers: {
                Accept: 'application/json'
            }
        });

        const result = await response.json();

        if (response.ok) {
            if (typeof Swal !== 'undefined') {
                await Swal.fire({
                    icon: 'success',
                    title: 'Message Sent!',
                    text: 'Thank you for reaching out. I will get back to you soon.',
                    confirmButtonText: 'OK',
                    confirmButtonColor: '#1a1a1a'
                });
            } else {
                alert('Message sent successfully!');
            }

            form.reset();

            if (submitButton) {
                submitButton.disabled = true;
            }
        } else {
            const errorMessage = result.errors
                ? result.errors.map(error => error.message).join(', ')
                : 'Something went wrong. Please try again.';

            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: 'error',
                    title: 'Oops!',
                    text: errorMessage,
                    confirmButtonColor: '#1a1a1a'
                });
            } else {
                alert(errorMessage);
            }
        }
    } catch (error) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                icon: 'error',
                title: 'Network Error',
                text: 'Could not send your message. Please check your connection.',
                confirmButtonColor: '#1a1a1a'
            });
        } else {
            alert('Could not send your message. Please check your connection.');
        }
    } finally {
        if (submitButton) {
            submitButton.disabled = !form.checkValidity();
            submitButton.innerHTML = originalButtonText;
        }
    }
});

/* =========================================================
   GLOBAL FUNCTIONS
========================================================= */

window.openModal = openModal;
window.closeModal = closeModal;
window.openZoom = openZoom;
window.closeZoom = closeZoom;
window.previousZoom = previousZoom;
window.nextZoom = nextZoom;
