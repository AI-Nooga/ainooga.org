<script lang="ts">
  import { apiPost } from '$lib/api';
  import { getTurnstileService } from '$lib/context';
  import { whenTurnstileReady } from '$lib/turnstile.js';

  let { onclose }: { onclose: () => void } = $props();

  // Contact form state
  let formName = $state('');
  let formPhone = $state('');
  let formDate = $state('');
  let formTime = $state('');
  let formSubmitted = $state(false);
  let formError = $state<string | null>(null);
  let turnstileWidgetId = $state<string | null>(null);
  let turnstileContainer = $state<HTMLDivElement | null>(null);

  let turnstile = $state(getTurnstileService());

  function renderTurnstile() {
    if (turnstileContainer && turnstileWidgetId === null) {
      const id = turnstile.render(turnstileContainer!);
      if (id) {
        turnstileWidgetId = id;
      } else {
        whenTurnstileReady().then(() => {
          if (turnstileContainer && turnstileWidgetId === null) {
            turnstileWidgetId = turnstile.render(turnstileContainer!);
          }
        });
      }
    }
  }

  async function handleSubmit(e: Event) {
    e.preventDefault();
    formError = null;

    if (!formName.trim() || !formPhone.trim()) {
      formError = 'Name and phone number required.';
      return;
    }
    const phoneClean = formPhone.replace(/[\s()-]/g, '');
    if (phoneClean.length < 7) {
      formError = 'Enter a valid phone number.';
      return;
    }

    const turnstileToken = turnstileWidgetId
      ? turnstile.getResponse(turnstileWidgetId)
      : '';
    if (!turnstileToken) {
      formError = 'Please complete the verification.';
      return;
    }

    const result = await apiPost('contact-sponsor', {
      name: formName,
      phone: formPhone,
      preferredDate: formDate || undefined,
      preferredTime: formTime || undefined,
      turnstileToken,
    });

    if (result.ok) {
      formSubmitted = true;
    } else {
      formError = result.error ?? 'Something went wrong.';
    }
  }

  function resetForm() {
    onclose();
    formName = '';
    formPhone = '';
    formDate = '';
    formTime = '';
    formSubmitted = false;
    formError = null;
    if (turnstileWidgetId) {
      turnstile.reset(turnstileWidgetId);
    }
  }

  $effect(() => {
    if (turnstileContainer) {
      renderTurnstile();
    }
  });
</script>

{#if formSubmitted}
  <div class="form-success">
    <h2 class="section__title">Thank you</h2>
    <p>We'll call you back at {formPhone} to discuss sponsorship opportunities.</p>
    <button
      class="btn btn-outline"
      onclick={resetForm}
      style="margin-top: var(--space-lg)">Send another</button
    >
  </div>
{:else}
  <p class="section__label">Contact us</p>
  <h2 class="section__title">Let's talk</h2>
  <p class="contact-intro">
    Leave your details and we'll call you back to discuss sponsorship options.
  </p>
  <form class="contact-form" onsubmit={handleSubmit}>
    <label class="form-field">
      <span class="form-label">Name</span>
      <input
        type="text"
        class="form-input"
        bind:value={formName}
        placeholder="Your name"
        required
      />
    </label>
    <label class="form-field">
      <span class="form-label">Phone number</span>
      <input
        type="tel"
        class="form-input"
        bind:value={formPhone}
        placeholder="(423) 555-0123"
        required
      />
    </label>
    <label class="form-field">
      <span class="form-label">Best date to call</span>
      <input type="date" class="form-input" bind:value={formDate} />
    </label>
    <label class="form-field">
      <span class="form-label">Best time to call</span>
      <input type="time" class="form-input" bind:value={formTime} />
    </label>
    <div bind:this={turnstileContainer}></div>
    {#if formError}
      <p class="error-msg">{formError}</p>
    {/if}
    <div class="form-actions">
      <button type="submit" class="btn btn-primary">Send request</button>
      <button
        type="button"
        class="btn btn-outline"
        onclick={onclose}>Cancel</button
      >
    </div>
  </form>
{/if}

<style>
  .contact-intro {
    font-size: var(--text-lg);
    color: var(--color-text-secondary);
    line-height: var(--leading-relaxed);
    max-width: 600px;
    margin-bottom: var(--space-lg);
  }

  .contact-form {
    max-width: 480px;
  }

  .form-field {
    display: block;
    margin-bottom: var(--space-md);
  }

  .form-label {
    display: block;
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-text-secondary);
    margin-bottom: var(--space-xs);
  }

  .form-input {
    width: 100%;
    padding: var(--space-sm) var(--space-md);
    font-family: var(--font-body);
    font-size: var(--text-base);
    color: var(--color-text);
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-sm);
    transition: border-color 0.15s ease;
  }

  .form-input:focus {
    outline: none;
    border-color: var(--color-accent);
    box-shadow: 0 0 0 2px var(--color-accent-subtle);
  }

  .form-actions {
    display: flex;
    gap: var(--space-md);
    margin-top: var(--space-lg);
  }

  .form-success {
    text-align: center;
  }

  .form-success p {
    color: var(--color-text-secondary);
  }

  .contact-form .error-msg {
    margin-top: var(--space-sm);
  }
</style>
