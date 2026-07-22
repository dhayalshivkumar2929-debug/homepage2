const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
    const btn = faq.querySelector(".faq-btn");
    const content = faq.querySelector(".faq-content");
    const icon = faq.querySelector(".icon");

    btn.addEventListener("click", () => {

        // Close all others
        faqs.forEach((item) => {
            if (item !== faq) {
                item.querySelector(".faq-content").style.maxHeight = null;
                item.querySelector(".icon").classList.remove("rotate-180");
            }
        });

        // Toggle current
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.classList.remove("rotate-180");
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            icon.classList.add("rotate-180");
        }

    });
});

document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('#menuButton');
  const mainNav = document.querySelector('#mainNav');

  menuButton?.addEventListener('click', () => {
    const open = mainNav.classList.toggle('max-[992px]:hidden');
    menuButton.setAttribute('aria-expanded', String(!open));
  });

  mainNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 992) {
        mainNav.classList.add('max-[992px]:hidden');
        menuButton?.setAttribute('aria-expanded', 'false');
      }
    });
  });
});