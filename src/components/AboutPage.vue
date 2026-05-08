<template>
  <div class="page-container about-page">
    <div class="page-header">
      <span class="hero-badge">Our story</span>
      <h1 class="page-title">
        Plan B is building a smarter, safer, brighter home experience.
      </h1>
      <p class="page-subtitle">
        A smart home energy system designed by the Plan B team to bring clarity, control, and confidence into every household.
      </p>
    </div>

    <div class="content-grid grid-2">
      <div class="card overview-card">
        <div class="section-top">
          <p class="eyebrow">Project Vision</p>
          <h2 class="section-heading">Power that feels effortless.</h2>
        </div>

        <p class="section-text">
          We combine real-time sensor monitoring, automatic energy analytics, and intuitive controls to help families reduce costs and stay safe. The goal is a home that works smarter, not harder.
        </p>

        <ul class="feature-list">
          <li><span class="icon-check">✓</span> Real-time voltage & current tracking</li>
          <li><span class="icon-check">✓</span> Remote control for 8 independent outlets</li>
          <li><span class="icon-check">✓</span> Automated billing and energy insights</li>
        </ul>
      </div>

      <div class="card objectives-card">
        <div class="section-top">
          <p class="eyebrow">Core Objectives</p>
          <h2 class="section-heading">Designed for comfort and confidence.</h2>
        </div>

        <div class="objectives-list">
          <div class="objective-item">
            <h4>Efficiency</h4>
            <p>Make every watt count with smarter usage insights.</p>
          </div>
          <div class="objective-item">
            <h4>Safety</h4>
            <p>Protect your home from overloads and unstable voltage.</p>
          </div>
          <div class="objective-item">
            <h4>Clarity</h4>
            <p>See your energy performance in a clear, friendly way.</p>
          </div>
        </div>
      </div>
    </div>

    <div class="tech-section">
      <div class="section-top centered">
        <p class="eyebrow">The Technology Stack</p>
        <h2 class="section-heading">Modern tools powering Plan B.</h2>
      </div>

      <div class="tech-grid grid-4">
        <div class="card tech-card">
          <div class="tech-name vue">Vue.js</div>
          <p class="tech-desc">Interactive frontend</p>
        </div>
        <div class="card tech-card">
          <div class="tech-name firebase">Firebase</div>
          <p class="tech-desc">Real-time database</p>
        </div>
        <div class="card tech-card">
          <div class="tech-name esp">ESP32</div>
          <p class="tech-desc">IoT controller</p>
        </div>
        <div class="card tech-card">
          <div class="tech-name analytics">Analytics</div>
          <p class="tech-desc">Energy insights</p>
        </div>
      </div>
    </div>

    <div class="footer-note">
      Designed and developed with ❤️ by <strong>Plan B Team</strong> — 2026 Graduation Project.
    </div>
  </div>
</template>

<script setup>
// No script logic needed for this static about page.
</script>

<style scoped>
.page-container {
  padding: 2.5rem 1.5rem;
  color: #fff;
}

.page-header {
  max-width: 760px;
  margin: 0 auto 2.5rem;
  text-align: center;
}

.hero-badge {
  display: inline-flex;
  padding: 0.7rem 1.15rem;
  border-radius: 999px;
  border: 1px solid rgba(45, 212, 191, 0.22);
  background: rgba(45, 212, 191, 0.12);
  color: var(--accent);
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.page-title {
  margin: 1rem auto 0.75rem;
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.05;
  letter-spacing: -0.04em;
}

.page-subtitle {
  max-width: 720px;
  margin: 0 auto;
  color: var(--text);
  opacity: 0.88;
  font-size: 1rem;
  line-height: 1.8;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.card {
  position: relative;
  border-radius: 22px;
  background: var(--card);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
  padding: 2rem;
  overflow: hidden;
}

.section-top {
  margin-bottom: 1.5rem;
}

.section-top.centered {
  text-align: center;
}

.eyebrow {
  display: inline-block;
  margin-bottom: 0.85rem;
  color: var(--accent);
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-size: 0.75rem;
  font-weight: 700;
}

.section-heading {
  margin: 0;
  font-size: 1.5rem;
  line-height: 1.25;
}

.section-text {
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.8;
  margin-bottom: 1.5rem;
}

.feature-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: 0.9rem;
}

.icon-check {
  color: var(--accent);
  margin-right: 0.85rem;
  font-weight: 700;
}

.objectives-list {
  display: grid;
  gap: 1rem;
}

.objective-item {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  padding: 1.2rem;
}

.objective-item h4 {
  margin: 0 0 0.6rem;
  font-size: 1.1rem;
}

.objective-item p {
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  line-height: 1.7;
}

.tech-section {
  margin-top: 2.5rem;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.25rem;
  margin-top: 1.5rem;
}

.tech-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 1.5rem;
  min-height: 140px;
}

.tech-name {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 0.8rem 0;
  border-radius: 999px;
  margin-bottom: 1rem;
  font-weight: 700;
}

.tech-desc {
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  text-align: center;
}

.tech-name.vue { background: rgba(94, 218, 198, 0.16); color: #5eead4; }
.tech-name.firebase { background: rgba(251, 191, 36, 0.14); color: #fbbf24; }
.tech-name.esp { background: rgba(59, 130, 246, 0.14); color: #3b82f6; }
.tech-name.analytics { background: rgba(139, 92, 246, 0.14); color: #8b5cf6; }

.footer-note {
  margin-top: 2.5rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.65);
  font-size: 0.95rem;
}

@media (max-width: 640px) {
  .page-container {
    padding: 1.5rem 1rem;
  }

  .card {
    padding: 1.75rem;
  }
}
</style>