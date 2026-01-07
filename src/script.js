// Navbar Fixed
window.onscroll = function () {
  const header = document.querySelector('header');
  const fixedNav = header.offsetTop;
  const backToTop = document.getElementById('backToTop');

  if (window.pageYOffset > fixedNav) {
    header.classList.add('navbar-fixed');
    header.classList.add('backdrop-blur-md', 'bg-white/80', 'dark:bg-slate-900/80');
  } else {
    header.classList.remove('navbar-fixed');
    header.classList.remove('backdrop-blur-md', 'bg-white/80', 'dark:bg-slate-900/80');
  }

  // Back to Top button visibility
  if (window.scrollY > 300) {
    backToTop.classList.remove('opacity-0', 'invisible');
    backToTop.classList.add('opacity-100', 'visible');
  } else {
    backToTop.classList.add('opacity-0');
    setTimeout(() => {
      if (backToTop.classList.contains('opacity-0')) {
        backToTop.classList.add('invisible');
      }
    }, 300);
  }
};

// Hamburger Menu
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
if (hamburger) {
  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
  });
}

// Dark Mode Toggle
const html = document.documentElement;
const darkToggle = document.getElementById('dark-toggle');

// Load saved theme
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
  html.classList.add('dark');
} else {
  html.classList.remove('dark');
}

// Toggle dark mode
if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    html.classList.toggle('dark');
    localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
  });
}

// Back to Top
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
}

// Typing Effect - UPDATED
const typingText = document.getElementById('typingText');
if (typingText) {
  const words = ['Mahasiswa Fasilkom', 'Web Developer', 'UI/UX Designer', 'Tech Content Creator', 'Freelancer'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  let deletingSpeed = 50;
  let pauseTime = 1500;

  function typeEffect() {
    const currentWord = words[wordIndex];

    // Reset jika tidak ada kata
    if (!currentWord) return;

    if (!isDeleting && charIndex < currentWord.length) {
      // Typing - TAMBAHKAN karakter
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(typeEffect, typingSpeed);
    } else if (!isDeleting && charIndex === currentWord.length) {
      // Selesai mengetik, tunggu sebentar
      isDeleting = true;
      setTimeout(typeEffect, pauseTime);
    } else if (isDeleting && charIndex > 0) {
      // Deleting - KURANGI karakter
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(typeEffect, deletingSpeed);
    } else if (isDeleting && charIndex === 0) {
      // Selesai menghapus, pindah ke kata berikutnya
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeEffect, 500);
    }
  }

  // Start typing effect setelah page loads
  window.addEventListener('load', () => {
    // Pastikan teks awal kosong
    typingText.textContent = '';
    setTimeout(typeEffect, 1000);
  });
}

// Preloader
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.style.opacity = '0';
    preloader.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
      preloader.style.display = 'none';
    }, 500);
  }
});

// Gallery Filter Functionality
document.querySelectorAll('.gallery-filters button').forEach((button) => {
  button.addEventListener('click', function () {
    // Remove active class from all buttons
    document.querySelectorAll('.gallery-filters button').forEach((btn) => {
      btn.classList.remove('bg-sky-600', 'text-white');
      btn.classList.add('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
    });

    // Add active class to clicked button
    this.classList.remove('bg-slate-200', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
    this.classList.add('bg-sky-600', 'text-white');

    // Filter functionality would go here
    // This is a placeholder - implement actual filtering logic as needed
  });
});

// Animate progress bars on scroll
function animateProgressBars() {
  const progressBars = document.querySelectorAll('.h-2.bg-sky-600');

  progressBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = '0%';

    setTimeout(() => {
      bar.style.transition = 'width 1.5s ease-in-out';
      bar.style.width = width;
    }, 300);
  });
}

// Trigger animation when skills section is in view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateProgressBars();
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

const skillsSection = document.getElementById('skills');
if (skillsSection) {
  observer.observe(skillsSection);
}
