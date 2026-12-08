
'use strict';

/* =========================================================
   SHARED HELPERS
========================================================= */

const toggleActive = (element) => {
    if (element) element.classList.toggle('active');
};

/* =========================================================
   SIDEBAR
========================================================= */

document.addEventListener('click', function (event) {
    const sidebarButton = event.target.closest('[data-sidebar-btn]');

    if (sidebarButton) {
        const sidebar = document.querySelector('[data-sidebar]');
        toggleActive(sidebar);
    }
});

/* =========================================================
   TESTIMONIAL MODAL
========================================================= */

document.addEventListener('click', function (event) {
    const testimonial = event.target.closest('[data-testimonials-item]');
    const closeButton = event.target.closest('[data-modal-close-btn]');
    const overlay = event.target.closest('[data-overlay]');

    const modalContainer = document.querySelector('[data-modal-container]');
    const modalOverlay = document.querySelector('[data-overlay]');

    if (!modalContainer || !modalOverlay) return;

    // Open testimonial
    if (testimonial) {
        const avatar = testimonial.querySelector('[data-testimonials-avatar]');
        const title = testimonial.querySelector('[data-testimonials-title]');
        const text = testimonial.querySelector('[data-testimonials-text]');

        const modalImg = document.querySelector('[data-modal-img]');
        const modalTitle = document.querySelector('[data-modal-title]');
        const modalText = document.querySelector('[data-modal-text]');

        if (avatar && modalImg) {
            modalImg.src = avatar.src;
            modalImg.alt = avatar.alt;
        }

        if (title && modalTitle) {
            modalTitle.innerHTML = title.innerHTML;
        }

        if (text && modalText) {
            modalText.innerHTML = text.innerHTML;
        }

        modalContainer.classList.add('active');
        modalOverlay.classList.add('active');
    }

    // Close testimonial
    if (closeButton || overlay) {
        modalContainer.classList.remove('active');
        modalOverlay.classList.remove('active');
    }
});

/* =========================================================
   PROJECT FILTERS
========================================================= */

function filterProjects(category) {
    document.querySelectorAll('[data-filter-item]').forEach(function (item) {
        const itemCategory = item.dataset.category;

        if (category === 'all' || itemCategory === category) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

document.addEventListener('click', function (event) {
    // Desktop filter buttons
    const filterButton = event.target.closest('[data-filter-btn]');

    if (filterButton) {
        document.querySelectorAll('[data-filter-btn]').forEach(function (button) {
            button.classList.remove('active');
        });

        filterButton.classList.add('active');

        const category = filterButton.dataset.filter || 'all';

        filterProjects(category);

        const selectValue = document.querySelector('[data-selecct-value]');
        if (selectValue) {
            selectValue.textContent = filterButton.textContent.trim();
        }
    }

    // Mobile/custom select options
    const selectItem = event.target.closest('[data-select-item]');

    if (selectItem) {
        const category = selectItem.dataset.filter || 'all';

        const selectValue = document.querySelector('[data-selecct-value]');
        const select = document.querySelector('[data-select]');

        if (selectValue) {
            selectValue.textContent = selectItem.textContent.trim();
        }

        if (select) {
            select.classList.remove('active');
        }

        filterProjects(category);
    }

    // Custom select toggle
    const selectButton = event.target.closest('[data-select]');

    if (selectButton && !event.target.closest('[data-select-item]')) {
        selectButton.classList.toggle('active');
    }
});

/* =========================================================
   SKILLS TABS
========================================================= */

// Supports existing inline calls such as:
// onclick="show('frontend', this)"

window.show = function (id, button) {
    document.querySelectorAll('.sk-panel').forEach(function (panel) {
        panel.classList.remove('active');
    });

    document.querySelectorAll('.sk-tab').forEach(function (tab) {
        tab.classList.remove('active');
    });

    const selectedPanel = document.getElementById(id);

    if (selectedPanel) {
        selectedPanel.classList.add('active');
    }

    if (button) {
        button.classList.add('active');
    }
};

/* =========================================================
   CONTACT FORM VALIDATION
========================================================= */

document.addEventListener('input', function (event) {
    if (!event.target.matches('[data-form-input]')) return;

    const form = event.target.closest('[data-form]');
    if (!form) return;

    const button = form.querySelector('[data-form-btn]');

    if (!button) return;

    button.disabled = !form.checkValidity();
});



/* =========================================================
   BLOG IMAGE PREVIEW
========================================================= */

document.addEventListener('click', function (event) {

    const blogImage = event.target.closest('.blog-banner-box img');

    // Prevent placeholder links from changing the page URL
    const blogLink = event.target.closest('.blog-post-item a');

    if (blogLink) {
        event.preventDefault();
    }

    if (!blogImage) return;

    const blogCard = blogImage.closest('.blog-post-item');

    if (!blogCard) return;

    // Create preview only once
    let lightbox = document.getElementById('blogImageLightbox');

    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.id = 'blogImageLightbox';
        lightbox.className = 'blog-image-lightbox';

        lightbox.innerHTML = `
            <button class="blog-lightbox-close"
                    type="button"
                    aria-label="Close image">
                &times;
            </button>

            <div class="blog-lightbox-content">
                <img class="blog-lightbox-image" src="" alt="">
                <div class="blog-lightbox-caption"></div>
            </div>
        `;

        document.body.appendChild(lightbox);

        // Close button
        lightbox.querySelector('.blog-lightbox-close')
            .addEventListener('click', function () {
                lightbox.classList.remove('active');
            });

        // Close when clicking outside the image
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });
    }

    const previewImage = lightbox.querySelector('.blog-lightbox-image');
    const caption = lightbox.querySelector('.blog-lightbox-caption');

    previewImage.src = blogImage.src;
    previewImage.alt = blogImage.alt;

    // Preserve existing blog captions and descriptions
    const captionParts = [
        blogCard.querySelector('.blog-category')?.textContent.trim(),
        blogCard.querySelector('time')?.textContent.trim(),
        blogCard.querySelector('.blog-item-title')?.textContent.trim(),
        blogCard.querySelector('.blog-text')?.textContent.trim()
    ].filter(Boolean);

    caption.textContent = captionParts.length
        ? captionParts.join(' · ')
        : blogImage.alt;

    lightbox.classList.add('active');

});

// Close preview using Escape
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        document.getElementById('blogImageLightbox')
            ?.classList.remove('active');
    }
});


/* ===== References carousel ===== */
(function () {
  let index = 0;

  function move(direction) {
    const viewport = document.querySelector('.ref-viewport');
    const track = document.getElementById('refTrack');
    if (!viewport || !track || !track.children.length) return;

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = track.children[0].offsetWidth + gap;
    if (!step) return;

    const visible = Math.max(1, Math.round((viewport.clientWidth + gap) / step));
    const maxIndex = Math.max(0, track.children.length - visible);

    index += direction;
    if (index > maxIndex) index = 0;   // loop to start
    if (index < 0) index = maxIndex;   // loop to end

    track.style.transform = `translateX(${-index * step}px)`;
  }

  // Works even if the buttons are added to the page later
  document.addEventListener('click', function (e) {
    if (e.target.closest('#refPrev')) move(-1);
    if (e.target.closest('#refNext')) move(1);
  });

  window.addEventListener('resize', () => move(0));
})();