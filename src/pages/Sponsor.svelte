<script lang="ts">
  import { onMount, tick } from 'svelte';
  import Skeleton from '../components/Skeleton.svelte';
  import SeasonStrip from '../components/sponsor/SeasonStrip.svelte';
  import SponsorContactForm from '../components/sponsor/SponsorContactForm.svelte';
  import { fetchData } from '$lib/fetch';
  import { groupEvents, type EventIndexItem } from '$lib/events';
  import { formatEventCardRange } from '$lib/utils';
  import {
    sponsorStats,
    sponsorTiers,
    sponsorOffers,
    sponsorFunds,
    sponsorRules,
    sponsorContactEmail,
  } from '$lib/sponsor-tiers';

  let upcoming = $state<EventIndexItem[]>([]);
  let loading = $state(true);
  let error = $state<string | null>(null);
  let showForm = $state(false);
  let formAnchor = $state<HTMLElement | null>(null);

  async function load() {
    loading = true;
    error = null;
    try {
      const data = await fetchData<{ items: EventIndexItem[] }>(
        '/data/events/index.json',
      );
      upcoming = groupEvents(data.items).upcoming.slice(0, 3);
    } catch (e) {
      error = e instanceof Error ? e.message : 'Failed to load events';
    } finally {
      loading = false;
    }
  }

  async function openForm() {
    showForm = true;
    await tick();
    formAnchor?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onMount(load);
</script>

<div class="sponsor">
  <header class="sponsor-top">
    <div class="container sponsor-top__inner">
      <div>
        <p class="section__label sponsor-top__label">Sponsorship</p>
        <h1 class="sponsor-top__title">
          Sponsor AI Nooga, Chattanooga's AI Collective chapter
        </h1>
        <p class="sponsor-top__lede">
          Hands-on monthly meetups across education, policy, networking and research, run
          by volunteers. Every sponsor dollar stays local and goes to food, space, compute
          and prizes for the people who show up.
        </p>
        <p class="sponsor-top__contact">
          Talk to us about sponsoring:
          <a href="mailto:{sponsorContactEmail}">{sponsorContactEmail}</a>
        </p>
      </div>
      <dl class="sponsor-stats">
        {#each sponsorStats as stat, i (stat.label)}
          <div class="sponsor-stat" class:sponsor-stat--key={i === 0}>
            <dt class="sponsor-stat__value">{stat.value}</dt>
            <dd class="sponsor-stat__label">{stat.label}</dd>
          </div>
        {/each}
      </dl>
    </div>
  </header>

  <section class="section">
    <div class="container">
      <h2 class="section__title">How far each tier carries you through the year</h2>
      <SeasonStrip />
      <p class="sponsor-note">
        Single-meetup tiers cover one meetup of your choice. Quarterly and up put your
        name on every meetup in that stretch as "presented by." Hero adds the whole
        Southeast region.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="section__title">Seven ways in, each building on the last</h2>
      <div class="tier-grid">
        {#each sponsorTiers as tier (tier.name)}
          <article class="tier-card tier-card--{tier.level}">
            <h3 class="tier-card__name">{tier.name}</h3>
            <p class="tier-card__amount">{tier.amount}</p>
            <p class="tier-card__reach">{tier.reach}</p>
            {#if tier.inherits}
              <p class="tier-card__inherits">{tier.inherits}</p>
            {/if}
            <ul class="tier-card__list">
              {#each tier.benefits as benefit (benefit)}
                <li>{benefit}</li>
              {/each}
            </ul>
          </article>
        {/each}
      </div>
      <p class="sponsor-inkind">
        <strong>Cash or in-kind.</strong> A tier's value can come as money or as the thing
        itself at the same worth, like a room for the night, API credits for a hands-on
        session, or catered food.
      </p>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container sponsor-columns">
      <div>
        <h2 class="sponsor-columns__title">We shape each package around you</h2>
        <p class="sponsor-columns__intro">
          The tiers are a starting point. Here's what we can put together, depending on
          what matters to your team.
        </p>
        <ul class="sponsor-offers">
          {#each sponsorOffers as offer (offer)}
            <li>{offer}</li>
          {/each}
        </ul>
      </div>
      <div>
        <h2 class="sponsor-columns__title">Where your support goes</h2>
        <dl class="sponsor-funds">
          {#each sponsorFunds as fund (fund.name)}
            <div class="sponsor-fund">
              <dt>{fund.name}</dt>
              <dd>{fund.detail}</dd>
            </div>
          {/each}
        </dl>
        <h2 class="sponsor-columns__title">How we work with sponsors</h2>
        <ul class="sponsor-rules">
          {#each sponsorRules as rule (rule)}
            <li>{rule}</li>
          {/each}
        </ul>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <h2 class="section__title">Coming up</h2>
      {#if loading}
        <div class="sponsor-events">
          {#each [1, 2, 3] as _, i (i)}
            <div class="card"><Skeleton height="6rem" /></div>
          {/each}
        </div>
      {:else if error}
        <p class="error-msg">
          Could not load events. <button onclick={load} class="link-btn">Retry</button>
        </p>
      {:else if upcoming.length === 0}
        <p class="sponsor-note">
          New meetups are posted on the <a href="/events">events page</a>.
        </p>
      {:else}
        <div class="sponsor-events">
          {#each upcoming as event (event.slug)}
            <a href="/events/{event.slug}" class="sponsor-event card">
              <span class="sponsor-event__date">
                {formatEventCardRange(event.date, event.endDate)}
              </span>
              <span class="sponsor-event__title">{event.title}</span>
              {#if event.excerpt}
                <span class="sponsor-event__excerpt">{event.excerpt}</span>
              {/if}
            </a>
          {/each}
        </div>
      {/if}
    </div>
  </section>

  <section class="sponsor-cta">
    <div class="container sponsor-cta__inner">
      <div>
        <h2 class="sponsor-cta__title">Let's find the right fit</h2>
        <p class="sponsor-cta__text">
          Tell us what you'd like your team to get out of it, and we'll put the package
          together with you.
        </p>
      </div>
      <div class="sponsor-cta__actions">
        <button class="btn btn-primary sponsor-cta__btn" onclick={openForm}>
          Request a call
        </button>
        <p class="sponsor-cta__email">
          And email <a href="mailto:{sponsorContactEmail}">{sponsorContactEmail}</a>
        </p>
      </div>
    </div>
  </section>

  {#if showForm}
    <section class="section" bind:this={formAnchor}>
      <div class="container sponsor-form">
        <SponsorContactForm onclose={() => (showForm = false)} />
      </div>
    </section>
  {/if}
</div>

<style>
  /* Title band */
  .sponsor-top {
    background: var(--color-primary);
    color: var(--color-surface);
    padding: var(--space-4xl) 0;
  }

  .sponsor-top__inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: var(--space-3xl);
    align-items: center;
  }

  .sponsor-top__label {
    color: var(--color-accent-light);
  }

  .sponsor-top__title {
    font-family: var(--font-heading);
    font-size: var(--text-5xl);
    line-height: var(--leading-tight);
    margin-bottom: var(--space-lg);
  }

  .sponsor-top__lede {
    font-size: var(--text-lg);
    line-height: var(--leading-relaxed);
    color: var(--color-accent-subtle);
    margin-bottom: var(--space-lg);
  }

  .sponsor-top__contact a,
  .sponsor-cta__email a {
    color: var(--color-accent-light);
    font-weight: var(--font-weight-semibold);
  }

  .sponsor-stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
  }

  .sponsor-stat {
    background: var(--color-primary-light);
    border-radius: var(--radius-md);
    padding: var(--space-lg);
  }

  .sponsor-stat--key {
    background: var(--color-accent);
  }

  .sponsor-stat__value {
    font-family: var(--font-heading);
    font-size: var(--text-3xl);
    line-height: var(--leading-tight);
  }

  .sponsor-stat__label {
    font-size: var(--text-sm);
    margin: var(--space-xs) 0 0;
  }

  .sponsor-note {
    color: var(--color-text-secondary);
    margin-top: var(--space-lg);
    max-width: var(--content-narrow);
  }

  /* Tier cards */
  .tier-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-lg);
    margin-top: var(--space-xl);
  }

  .tier-card {
    background: var(--color-surface);
    border: var(--border-width-thin) solid var(--color-border);
    border-radius: var(--radius-lg);
    padding: var(--space-xl);
  }

  .tier-card--stretch {
    border-color: var(--color-accent);
  }

  .tier-card--year {
    border: var(--border-width-strong) solid var(--color-primary);
  }

  .tier-card--hero {
    grid-column: 1 / -1;
    background: var(--color-primary);
    border-color: var(--color-primary);
    color: var(--color-surface);
  }

  .tier-card__name {
    font-family: var(--font-heading);
    font-size: var(--text-xl);
  }

  .tier-card__amount {
    font-family: var(--font-heading);
    font-size: var(--text-4xl);
    color: var(--color-accent);
    line-height: var(--leading-tight);
    margin: var(--space-xs) 0;
  }

  .tier-card--hero .tier-card__amount {
    color: var(--color-accent-light);
  }

  .tier-card__reach {
    font-size: var(--text-sm);
    color: var(--color-text-muted);
    margin-bottom: var(--space-md);
  }

  .tier-card__inherits {
    font-size: var(--text-sm);
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--space-xs);
  }

  .tier-card--hero .tier-card__reach,
  .tier-card--hero .tier-card__inherits {
    color: var(--color-accent-subtle);
  }

  .tier-card__list {
    padding-left: var(--space-lg);
    line-height: var(--leading-relaxed);
  }

  .sponsor-inkind {
    background: var(--color-accent-subtle);
    border-radius: var(--radius-md);
    padding: var(--space-lg);
    margin-top: var(--space-xl);
  }

  /* Offers, funds, rules */
  .sponsor-columns {
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: var(--space-3xl);
  }

  .sponsor-columns__title {
    font-family: var(--font-heading);
    font-size: var(--text-2xl);
    margin-bottom: var(--space-md);
  }

  .sponsor-columns__intro {
    color: var(--color-text-secondary);
    margin-bottom: var(--space-lg);
  }

  .sponsor-offers {
    columns: 2;
    column-gap: var(--space-xl);
    padding-left: var(--space-lg);
    line-height: var(--leading-relaxed);
  }

  .sponsor-offers li {
    break-inside: avoid;
    margin-bottom: var(--space-xs);
  }

  .sponsor-funds {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-md);
    margin-bottom: var(--space-2xl);
  }

  .sponsor-fund {
    background: var(--color-surface);
    border-radius: var(--radius-md);
    padding: var(--space-md);
  }

  .sponsor-fund dt {
    font-weight: var(--font-weight-semibold);
    color: var(--color-accent);
  }

  .sponsor-fund dd {
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
    margin: var(--space-xs) 0 0;
  }

  .sponsor-rules {
    padding-left: var(--space-lg);
    line-height: var(--leading-relaxed);
  }

  /* Coming up */
  .sponsor-events {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-lg);
    margin-top: var(--space-xl);
  }

  .sponsor-event {
    display: flex;
    flex-direction: column;
    gap: var(--space-xs);
    color: var(--color-text);
    text-decoration: none;
  }

  .sponsor-event__date {
    font-family: var(--font-heading);
    font-size: var(--text-2xl);
    color: var(--color-accent);
  }

  .sponsor-event__title {
    font-weight: var(--font-weight-semibold);
    font-size: var(--text-lg);
  }

  .sponsor-event__excerpt {
    font-size: var(--text-sm);
    color: var(--color-text-secondary);
  }

  /* Call to action */
  .sponsor-cta {
    background: var(--color-primary);
    color: var(--color-surface);
    padding: var(--space-4xl) 0;
  }

  .sponsor-cta__inner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: var(--space-2xl);
    flex-wrap: wrap;
  }

  .sponsor-cta__title {
    font-family: var(--font-heading);
    font-size: var(--text-4xl);
    margin-bottom: var(--space-sm);
  }

  .sponsor-cta__text {
    max-width: var(--content-narrow);
    color: var(--color-accent-subtle);
  }

  .sponsor-cta__btn {
    background: var(--color-accent);
    border-color: var(--color-accent);
  }

  .sponsor-cta__email {
    margin-top: var(--space-md);
  }

  .sponsor-form {
    max-width: var(--content-narrow);
  }

  @media (max-width: 900px) {
    .sponsor-top__inner,
    .sponsor-columns {
      grid-template-columns: 1fr;
    }

    .tier-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .sponsor-top__title {
      font-size: var(--text-4xl);
    }

    .tier-grid,
    .sponsor-events,
    .sponsor-funds {
      grid-template-columns: 1fr;
    }

    .sponsor-offers {
      columns: 1;
    }
  }
</style>
