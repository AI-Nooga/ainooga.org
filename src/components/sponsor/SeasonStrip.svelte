<script lang="ts">
  import { seasonMonths, seasonSpans } from '$lib/sponsor-tiers';
</script>

<div
  class="season"
  role="img"
  aria-label="How many meetups each sponsor tier covers in a year"
>
  <div class="season__row season__months" aria-hidden="true">
    <span></span>
    {#each seasonMonths as month (month)}
      <span class="season__month">{month}</span>
    {/each}
  </div>
  {#each seasonSpans as span, i (span.name)}
    <div class="season__row">
      <span class="season__name">
        {span.name}
        <small class="season__amount">{span.amount}</small>
      </span>
      <span
        class="season__bar season__bar--{span.level}"
        style:grid-column="{span.start + 2} / span {span.months}"
        style:animation-delay="{i * 0.12}s">{span.label}</span
      >
    </div>
  {/each}
</div>

<style>
  .season {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
  }

  .season__row {
    display: grid;
    grid-template-columns: var(--space-5xl) repeat(12, minmax(0, 1fr));
    gap: var(--space-xs);
    align-items: center;
  }

  .season__month {
    font-size: var(--text-xs);
    color: var(--color-text-muted);
    text-align: center;
  }

  .season__name {
    font-size: var(--text-sm);
    font-weight: var(--font-weight-semibold);
    white-space: nowrap;
  }

  .season__amount {
    display: block;
    font-size: var(--text-xs);
    font-weight: 400;
    color: var(--color-text-secondary);
  }

  .season__bar {
    display: flex;
    align-items: center;
    min-height: var(--space-xl);
    padding: 0 var(--space-sm);
    border-radius: var(--radius-sm);
    font-size: var(--text-xs);
    font-weight: var(--font-weight-semibold);
    white-space: nowrap;
    overflow: hidden;
    background: var(--color-accent-subtle);
    color: var(--color-text);
  }

  .season__bar--year {
    background: var(--color-primary);
    color: var(--color-surface);
  }

  .season__bar--hero {
    background: var(--color-accent);
    color: var(--color-surface);
  }

  @media (prefers-reduced-motion: no-preference) {
    .season__bar {
      transform-origin: left;
      animation: season-grow 0.7s ease-out both;
    }
  }

  @keyframes season-grow {
    from {
      transform: scaleX(0.05);
    }
    to {
      transform: scaleX(1);
    }
  }

  @media (max-width: 768px) {
    .season__row {
      grid-template-columns: var(--space-4xl) repeat(12, minmax(0, 1fr));
    }

    .season__amount {
      display: none;
    }

    .season__bar {
      padding: 0 var(--space-xs);
    }
  }
</style>
