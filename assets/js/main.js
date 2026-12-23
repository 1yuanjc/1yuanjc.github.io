/* ==========================================================================
   一元机场 · 轻量交互脚本
   - 移动端导航开合
   - FAQ 手风琴单开模式(可选)
   - 返回顶部
   - 锚点高亮(关键词跳转)
   - 无框架、无依赖, 尊重 prefers-reduced-motion
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. 移动端导航 ---------- */
  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? '展开导航菜单' : '收起导航菜单');
      nav.classList.toggle('is-open', !open);
    });

    // 点击导航项后收起
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && window.innerWidth < 900) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      }
    });

    // Esc 收起
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ---------- 2. FAQ 手风琴 ---------- */
  function initFaq() {
    var items = document.querySelectorAll('.faq-list .faq-item');
    if (!items.length) return;

    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        // 同组内保持只开一项(可由 data-multi="true" 关闭该行为)
        var group = item.closest('.faq-list');
        if (group && group.dataset.multi !== 'true') {
          group.querySelectorAll('.faq-item[open]').forEach(function (other) {
            if (other !== item) other.open = false;
          });
        }
      });
    });
  }

  /* ---------- 3. 返回顶部 ---------- */
  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;
    var shown = false;

    function update() {
      var should = window.scrollY > 600;
      if (should === shown) return;
      shown = should;
      btn.hidden = !should;
    }

    window.addEventListener('scroll', update, { passive: true });
    update();

    btn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
      var brand = document.querySelector('.brand');
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  /* ---------- 4. 锚点目标高亮 ---------- */
  function initHashHighlight() {
    function highlight() {
      var id = window.location.hash.slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      target.classList.add('hash-flash');
      window.setTimeout(function () { target.classList.remove('hash-flash'); }, 1600);
    }
    window.addEventListener('hashchange', highlight);
    highlight();
  }

  /* ---------- 5. 关键词云分步揭示(非必需, 无 JS 也可读) ---------- */
  function initCloudReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    var clouds = document.querySelectorAll('.keyword-cloud');
    if (!clouds.length) return;

    clouds.forEach(function (cloud) {
      cloud.style.opacity = '0';
      cloud.style.transform = 'translateY(6px)';
      cloud.style.transition = 'opacity .4s cubic-bezier(.16,1,.3,1), transform .4s cubic-bezier(.16,1,.3,1)';
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    clouds.forEach(function (cloud) { io.observe(cloud); });
  }

  /* ---------- 6. 初始化 ---------- */
  function init() {
    initNav();
    initFaq();
    initBackToTop();
    initHashHighlight();
    initCloudReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
