/* ============================================
   GameHub - Gaming Dashboard Scripts
   ============================================ */

(function () {
  'use strict';

  // --- DOM Elements ---
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const menuToggle = document.getElementById('menuToggle');
  const sidebarClose = document.getElementById('sidebarClose');
  const topbarTitle = document.getElementById('topbarTitle');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.content-section');
  const sectionLinks = document.querySelectorAll('[data-section]');

  // --- Section Titles ---
  const sectionTitles = {
    'dashboard': 'Dashboard',
    'my-games': 'My Games',
    'statistics': 'Statistics',
    'achievements': 'Achievements',
    'goals': 'Goals',
    'settings': 'Settings'
  };

  // --- Mobile Sidebar Toggle ---
  function openSidebar() {
    sidebar.classList.add('open');
    sidebarOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('visible');
    document.body.style.overflow = '';
  }

  menuToggle.addEventListener('click', openSidebar);
  sidebarClose.addEventListener('click', closeSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // --- Section Navigation ---
  function navigateTo(sectionId) {
    // Update nav items
    navItems.forEach(function (item) {
      item.classList.toggle('active', item.getAttribute('data-section') === sectionId);
    });

    // Update visible section
    sections.forEach(function (section) {
      section.classList.toggle('active', section.id === 'section-' + sectionId);
    });

    // Update topbar title
    topbarTitle.textContent = sectionTitles[sectionId] || 'Dashboard';

    // Close mobile sidebar
    if (window.innerWidth <= 768) {
      closeSidebar();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navItems.forEach(function (item) {
    item.addEventListener('click', function (e) {
      e.preventDefault();
      navigateTo(this.getAttribute('data-section'));
    });
  });

  sectionLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var target = this.getAttribute('data-section');
      if (target) {
        navigateTo(target);
      }
    });
  });

  // --- Animate progress bars on load ---
  function animateBars() {
    var bars = document.querySelectorAll('.game-card-bar-fill, .goal-progress-fill');
    bars.forEach(function (bar) {
      var targetWidth = bar.style.width;
      bar.style.width = '0%';
      setTimeout(function () {
        bar.style.width = targetWidth;
      }, 200);
    });
  }

  // Run animation on page load
  animateBars();

  // Re-animate when switching sections
  var originalNavigateTo = navigateTo;
  navigateTo = function (sectionId) {
    originalNavigateTo(sectionId);
    animateBars();
  };

  // Re-bind nav items after wrapping navigateTo
  navItems.forEach(function (item) {
    item.removeEventListener('click', arguments.callee);
  });

  // --- Keyboard shortcut: Escape closes sidebar ---
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSidebar();
    }
  });

})();
