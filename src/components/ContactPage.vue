<template>
  <div class="page-container contact-page">
    <div class="page-header">
      <span class="hero-badge">Let's connect</span>
      <h1 class="page-title">
        Bright ideas start with a <span class="text-highlight">hello</span>
      </h1>
      <p class="page-subtitle">
        Whether you want to improve your energy efficiency, explore the smart home system, or just say hi—our team is ready to guide you with clarity and optimism.
      </p>
    </div>

    <div class="content-grid grid-2">
      <div class="card info-card">
        <div class="info-card-top">
          <p class="eyebrow">Contact Information</p>
          <h2>We're here for your next smart home step.</h2>
        </div>

        <p class="info-copy">
          Fast support, thoughtful answers, and a friendly hand for every question about Plan B.
        </p>

        <div class="contact-details">
          <div class="contact-row">
            <span class="contact-icon">📍</span>
            <div>
              <p class="contact-label">Campus Office</p>
              <p>Faculty of Engineering, Alexandria, Egypt</p>
            </div>
          </div>

          <div class="contact-row">
            <span class="contact-icon">✉️</span>
            <div>
              <p class="contact-label">Email</p>
              <p>contact@planb-energy.com</p>
              <a href="mailto:ahmedolek2004@gmail.com" class="contact-link">Send an email</a>
            </div>
          </div>

          <div class="contact-row">
            <span class="contact-icon">💬</span>
            <div>
              <p class="contact-label">Support</p>
              <p>Available 9 AM – 6 PM, Sun–Thu</p>
            </div>
          </div>
        </div>

        <div class="social-links">
          <a href="https://github.com/ahmedolek2004" class="social-pill">GitHub</a>
          <a href="https://www.linkedin.com/in/ahmed-abdelhlem-b98504375?utm_source=share_via&utm_content=profile&utm_medium=member_android" class="social-pill">LinkedIn</a>
          <a href="https://www.instagram.com/ahmedabdelhalimolek" class="social-pill">Instagram</a>
          <a href="https://github.com/yaonlye/PlanB_Team_WebSite_Project" class="social-pill">Project</a>
          <a href="https://www.facebook.com/share/1TmyVjDmAt/" class="social-pill">Facebook</a>
        </div>
      </div>

      <div class="card form-card">
        <div class="form-header">
          <span class="eyebrow">Send a message</span>
          <h2>Tell us what you need.</h2>
        </div>

        <form @submit.prevent="handleSubmit" class="form-grid">
          <div class="form-group">
            <label class="form-label">Full name</label>
            <input type="text" v-model="form.name" class="form-control" placeholder="John Doe" />
          </div>

          <div class="form-group">
            <label class="form-label">Email address</label>
            <input type="email" v-model="form.email" class="form-control" placeholder="example@mail.com" />
          </div>

          <div class="form-group">
            <label class="form-label">Your message</label>
            <textarea v-model="form.message" rows="5" class="form-control" placeholder="How can we help you?"></textarea>
          </div>

          <button type="submit" class="btn btn-primary btn-block">
            Send message
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const form = ref({
  name: '',
  email: '',
  message: ''
});

const handleSubmit = () => {
  if (form.value.name && form.value.email && form.value.message) {
    alert(`Thank you ${form.value.name}! Your message is on its way to Plan B. We'll reply soon.`);
    form.value.name = '';
    form.value.email = '';
    form.value.message = '';
  } else {
    alert('Please fill in all fields so we can reply quickly.');
  }
};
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

.text-highlight {
  color: var(--accent);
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

.info-card {
  border-color: rgba(45, 212, 191, 0.22);
  background: linear-gradient(180deg, rgba(8, 21, 45, 0.98), rgba(17, 36, 70, 0.96));
}

.info-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top left, rgba(45, 212, 191, 0.16), transparent 35%), radial-gradient(circle at bottom right, rgba(56, 189, 248, 0.12), transparent 28%);
  pointer-events: none;
}

.info-card-top {
  position: relative;
  z-index: 1;
  margin-bottom: 1.6rem;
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

.info-copy {
  position: relative;
  z-index: 1;
  margin-bottom: 1.75rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.8;
}

.contact-details {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 1rem;
}

.contact-row {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 1rem 1.1rem;
  border-radius: 18px;
}

.contact-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: rgba(45, 212, 191, 0.16);
  color: #d7fff5;
  font-size: 1.05rem;
}

.contact-label {
  margin-bottom: 0.2rem;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 700;
}

.contact-row p:last-child {
  margin: 0;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.6;
}

.social-links {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.75rem;
}

.social-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.2rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: #e2f9f0;
  font-size: 0.95rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s ease, background 0.2s ease;
}

.social-pill:hover {
  transform: translateY(-1px);
  background: rgba(45, 212, 191, 0.18);
}

.form-card {
  overflow: hidden;
}

.form-card::before {
  content: '';
  position: absolute;
  top: -40px;
  right: -40px;
  width: 180px;
  height: 180px;
  border-radius: 50%;
  background: rgba(56, 189, 248, 0.18);
}

.form-card::after {
  content: '';
  position: absolute;
  bottom: -30px;
  left: -30px;
  width: 110px;
  height: 110px;
  border-radius: 50%;
  background: rgba(45, 212, 191, 0.14);
}

.form-header {
  margin-bottom: 1.8rem;
}

.form-grid {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 1.25rem;
}

.form-group {
  display: grid;
  gap: 0.6rem;
}

.form-control {
  width: 100%;
  min-height: 52px;
  padding: 0.95rem 1rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  color: #fff;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.form-control:focus {
  border-color: rgba(45, 212, 191, 0.8);
  box-shadow: 0 0 0 4px rgba(45, 212, 191, 0.12);
}

textarea.form-control {
  min-height: 132px;
  resize: vertical;
}

.btn-primary {
  border: none;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--accent), #22d3ee);
  color: #08151c;
  padding: 1rem 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 18px 30px rgba(45, 212, 191, 0.22);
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