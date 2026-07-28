/* ==========================================================================
   BANKING PENSIONER PLATFORM - MAIN APP MANAGER & SLIDE CONTROLLER
   ========================================================================== */

window.APP = {
  currentSlide: 1,
  totalSlides: 12,
  viewMode: 'presentation', // 'presentation' or 'sandbox'
  autoPlayTimer: null,
  chartInstance: null,

  init: function() {
    console.log("Initializing Banking Pensioner Platform Concept...");
    this.renderDotsNav();
    this.renderCurrentSlide();
    this.bindKeyboardShortcuts();
  },

  goToSlide: function(slideNum) {
    if (slideNum < 1 || slideNum > this.totalSlides) return;
    this.currentSlide = slideNum;
    this.renderCurrentSlide();
    this.updateDotsNav();
    this.updateHeaderCounter();
  },

  nextSlide: function() {
    if (this.currentSlide < this.totalSlides) {
      this.goToSlide(this.currentSlide + 1);
    } else {
      this.goToSlide(1); // loop back
    }
  },

  prevSlide: function() {
    if (this.currentSlide > 1) {
      this.goToSlide(this.currentSlide - 1);
    }
  },

  renderCurrentSlide: function() {
    const container = document.getElementById('slideViewport');
    if (!container) return;

    const rendererKey = `slide${this.currentSlide}`;
    if (window.SLIDE_RENDERERS && window.SLIDE_RENDERERS[rendererKey]) {
      container.innerHTML = `
        <div class="slide-card active" id="currentSlideCard">
          ${window.SLIDE_RENDERERS[rendererKey]()}
        </div>
      `;
    }

    // Refresh icons
    if (window.lucide) window.lucide.createIcons();

    // Trigger internal sub-screen renders if needed
    if (this.currentSlide === 3 || this.currentSlide === 5) {
      setTimeout(() => {
        window.FLOWS.renderMobileScreen('dashboard');
      }, 50);
    }

    // Render Admin Chart on Slide 9
    if (this.currentSlide === 9) {
      setTimeout(() => {
        this.renderAdminChart();
      }, 100);
    }
  },

  renderDotsNav: function() {
    const container = document.getElementById('slideDotsNav');
    if (!container) return;
    let html = '';
    for (let i = 1; i <= this.totalSlides; i++) {
      html += `<button class="dot-btn ${i === this.currentSlide ? 'active' : ''}" onclick="window.APP.goToSlide(${i})" title="Slide ${i}"></button>`;
    }
    container.innerHTML = html;
  },

  updateDotsNav: function() {
    const dots = document.querySelectorAll('.dot-btn');
    dots.forEach((dot, idx) => {
      if (idx + 1 === this.currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  },

  updateHeaderCounter: function() {
    const counter = document.getElementById('slideCounterText');
    if (counter) {
      counter.innerText = `SLIDE ${this.currentSlide} / ${this.totalSlides}`;
    }
  },

  bindKeyboardShortcuts: function() {
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        this.nextSlide();
      } else if (e.key === 'ArrowLeft') {
        this.prevSlide();
      } else if (e.key.toLowerCase() === 'f') {
        this.toggleFullscreen();
      }
    });
  },

  toggleFullscreen: function() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.log(err));
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
    }
  },

  toggleSandboxView: function() {
    if (this.viewMode === 'presentation') {
      this.viewMode = 'sandbox';
      document.getElementById('btnModePresentation').classList.remove('active');
      document.getElementById('btnModeSandbox').classList.add('active');
      window.FLOWS.showToast("Switched to Live Interactive Sandbox View");
      this.goToSlide(9); // Open Admin Web Portal Sandbox directly
    } else {
      this.viewMode = 'presentation';
      document.getElementById('btnModeSandbox').classList.remove('active');
      document.getElementById('btnModePresentation').classList.add('active');
      window.FLOWS.showToast("Switched to Slide Presentation View");
      this.goToSlide(1);
    }
  },

  setFontSize: function(size) {
    document.body.classList.remove('font-large', 'font-xlarge');
    if (size === 'large') document.body.classList.add('font-large');
    if (size === 'xlarge') document.body.classList.add('font-xlarge');
    window.FLOWS.showToast(`Senior Accessibility Font Scale: ${size.toUpperCase()}`);
  },

  renderAdminChart: function() {
    const canvas = document.getElementById('disbursementChartCanvas');
    if (!canvas || !window.Chart) return;
    if (this.chartInstance) this.chartInstance.destroy();

    const ctx = canvas.getContext('2d');
    this.chartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Monthly Pension Disbursement (₹ Cr)',
          data: [940.2, 948.5, 955.0, 962.4, 970.1, 977.8],
          borderColor: '#10B981',
          backgroundColor: 'rgba(16, 185, 129, 0.15)',
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointBackgroundColor: '#10B981'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          y: { ticks: { color: '#94A3B8' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        }
      }
    });
  }
};

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.APP.init();
});
