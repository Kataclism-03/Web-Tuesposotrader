<script>
	import { ESPOSOBOT_RESULTS } from '../data/esposobot-results.js';
	import { TELEGRAM_LINKS, trackTelegramClick } from '$lib/config.js';

	let activeFilter = $state('all');
	let selectedIndex = $state(-1);
	/** @type {HTMLButtonElement | null} */
	let closeButtonEl = $state(null);
	/** @type {HTMLElement | null} */
	let lastTriggerEl = null;

	const FILTERS = [
		{ id: 'all', label: `Todos (${ESPOSOBOT_RESULTS.length})` },
		{
			id: 'panel',
			label: `Panel EsposoBot (${ESPOSOBOT_RESULTS.filter((r) => r.category === 'panel').length})`
		},
		{
			id: 'comunidad',
			label: `Comunidad Real (${ESPOSOBOT_RESULTS.filter((r) => r.category === 'comunidad').length})`
		}
	];

	let visibleItems = $derived(
		activeFilter === 'all'
			? ESPOSOBOT_RESULTS
			: ESPOSOBOT_RESULTS.filter((item) => item.category === activeFilter)
	);

	let activeItem = $derived(
		selectedIndex >= 0 && selectedIndex < visibleItems.length ? visibleItems[selectedIndex] : null
	);

	/**
	 * @param {number} idx
	 * @param {MouseEvent} event
	 */
	function openModal(idx, event) {
		lastTriggerEl = event.currentTarget instanceof HTMLElement ? event.currentTarget : null;
		selectedIndex = idx;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = 'hidden';
		}
		setTimeout(() => {
			if (closeButtonEl) closeButtonEl.focus();
		}, 10);
	}

	function closeModal() {
		selectedIndex = -1;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
		if (lastTriggerEl) {
			lastTriggerEl.focus();
		}
	}

	/**
	 * @param {number} delta
	 */
	function stepModal(delta) {
		if (visibleItems.length === 0) return;
		selectedIndex = (selectedIndex + delta + visibleItems.length) % visibleItems.length;
	}

	/**
	 * @param {KeyboardEvent} event
	 */
	function handleWindowKeydown(event) {
		if (!activeItem) return;
		if (event.key === 'Escape') {
			event.preventDefault();
			closeModal();
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			stepModal(1);
		} else if (event.key === 'ArrowLeft') {
			event.preventDefault();
			stepModal(-1);
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

<section id="resultados" class="results-section" aria-labelledby="resultados-heading">
	<header class="results-header">
		<span class="results-kicker">Evidencia Visual Verificada · Diciembre 2026</span>
		<h2 id="resultados-heading">Resultados Reales de EsposoBot y la Comunidad</h2>
		<p>
			Capturas directas de la MiniApp en Telegram (modo Real y Práctica) y mensajes reales de alumnos operando desde sus propias cuentas (nombres e identidades difuminados por privacidad). Haz clic en cualquier imagen para verla en tamaño completo.
		</p>
	</header>

	<div class="results-filters" role="group" aria-label="Filtrar capturas de resultados">
		{#each FILTERS as filter}
			<button
				type="button"
				class="results-filter-btn"
				class:is-active={activeFilter === filter.id}
				aria-pressed={activeFilter === filter.id}
				onclick={() => {
					activeFilter = filter.id;
					selectedIndex = -1;
				}}
			>
				{filter.label}
			</button>
		{/each}
	</div>

	<div class="results-grid">
		{#each visibleItems as item, idx (item.id)}
			<button
				type="button"
				class="result-card"
				aria-label={`Ampliar captura: ${item.title}`}
				onclick={(e) => openModal(idx, e)}
			>
				<div class="result-card__media">
					<picture>
						<source srcset={item.webp} type="image/webp" />
						<img
							src={item.jpg}
							alt={item.alt}
							width={item.width}
							height={item.height}
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<span class="result-card__badge" class:is-community={item.category === 'comunidad'}>
						{item.badge}
					</span>
					<span class="result-card__zoom" aria-hidden="true">🔍 Ampliar</span>
				</div>
				<div class="result-card__body">
					<h3>{item.title}</h3>
					<p>{item.caption}</p>
				</div>
			</button>
		{/each}
	</div>

	<div class="results-disclaimer" role="note" aria-label="Aviso de transparencia y riesgo">
		<strong>Aviso de Transparencia y Riesgo:</strong> Las capturas mostradas corresponden a sesiones reales y mensajes espontáneos de usuarios operando en sus cuentas personales externas (modo Real y Práctica), e incluyen tanto operaciones positivas como negativas propias del mercado. El desempeño histórico no garantiza resultados futuros; operar instrumentos de corto plazo y activos -OTC conlleva alto riesgo de capital. Recomendamos arriesgar como máximo el 2% por operación y usar únicamente capital prescindible.
	</div>

	<div class="results-cta">
		<a
			class="btn btn-primary"
			href={TELEGRAM_LINKS.home}
			target="_blank"
			rel="noopener noreferrer"
			onclick={() => trackTelegramClick('results_gallery_cta')}
		>
			🚀 Ir al Telegram Oficial
		</a>
	</div>
</section>

{#if activeItem}
	<div
		class="lightbox-backdrop"
		role="dialog"
		tabindex="-1"
		aria-modal="true"
		aria-labelledby="lightbox-title"
		onclick={(e) => {
			if (e.target === e.currentTarget) closeModal();
		}}
		onkeydown={(e) => {
			if (e.key === 'Escape') closeModal();
		}}
	>
		<div class="lightbox-panel">
			<div class="lightbox-top">
				<div>
					<span class="lightbox-counter">{selectedIndex + 1} / {visibleItems.length} · {activeItem.badge}</span>
					<h3 id="lightbox-title">{activeItem.title}</h3>
				</div>
				<button
					bind:this={closeButtonEl}
					type="button"
					class="lightbox-close"
					aria-label="Cerrar vista ampliada"
					onclick={closeModal}
				>
					✕
				</button>
			</div>

			<div class="lightbox-stage">
				<button
					type="button"
					class="lightbox-nav"
					aria-label="Captura anterior"
					onclick={() => stepModal(-1)}
				>
					‹
				</button>
				<picture class="lightbox-pic">
					<source srcset={activeItem.webp} type="image/webp" />
					<img src={activeItem.jpg} alt={activeItem.alt} />
				</picture>
				<button
					type="button"
					class="lightbox-nav"
					aria-label="Captura siguiente"
					onclick={() => stepModal(1)}
				>
					›
				</button>
			</div>

			<p class="lightbox-caption">{activeItem.caption}</p>
		</div>
	</div>
{/if}

<style>
	.results-section {
		padding: clamp(3.5rem, 7vh, 6rem) clamp(1.25rem, 5vw, 4rem);
		max-width: 1200px;
		margin: 0 auto;
		width: 100%;
	}

	.results-header {
		text-align: center;
		max-width: 760px;
		margin: 0 auto 2rem;
	}

	.results-kicker {
		display: inline-block;
		font-size: 0.76rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--clr-accent);
		margin-bottom: 0.6rem;
	}

	.results-header h2 {
		font-size: clamp(1.75rem, 3.5vw, 2.6rem);
		margin-bottom: 0.75rem;
	}

	.results-header p {
		font-size: 1rem;
		line-height: 1.7;
		color: var(--clr-muted);
	}

	.results-filters {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 0.65rem;
		margin-bottom: 2rem;
	}

	.results-filter-btn {
		background: var(--clr-surface);
		color: var(--clr-muted);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 999px;
		padding: 0.55rem 1.2rem;
		font-size: 0.86rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.results-filter-btn:hover {
		color: var(--clr-text);
		border-color: rgba(255, 215, 0, 0.35);
	}

	.results-filter-btn.is-active {
		background: var(--clr-primary);
		color: #ffffff;
		border-color: var(--clr-primary);
	}

	.results-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.result-card {
		background: var(--clr-surface);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 16px;
		overflow: hidden;
		padding: 0;
		text-align: left;
		cursor: pointer;
		display: flex;
		flex-direction: column;
		transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
		color: inherit;
		font: inherit;
	}

	.result-card:hover,
	.result-card:focus-visible {
		transform: translateY(-4px);
		border-color: rgba(255, 215, 0, 0.38);
		box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
		outline: none;
	}

	.result-card__media {
		position: relative;
		width: 100%;
		aspect-ratio: 4 / 5;
		background: #0d1322;
		overflow: hidden;
	}

	.result-card__media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transition: transform 0.3s ease;
	}

	.result-card:hover .result-card__media img {
		transform: scale(1.03);
	}

	.result-card__badge {
		position: absolute;
		top: 0.75rem;
		left: 0.75rem;
		background: rgba(11, 14, 20, 0.88);
		color: #ffd700;
		border: 1px solid rgba(255, 215, 0, 0.35);
		font-size: 0.72rem;
		font-weight: 700;
		padding: 0.28rem 0.65rem;
		border-radius: 999px;
		backdrop-filter: blur(6px);
	}

	.result-card__badge.is-community {
		color: #4ade80;
		border-color: rgba(74, 222, 128, 0.35);
	}

	.result-card__zoom {
		position: absolute;
		bottom: 0.75rem;
		right: 0.75rem;
		background: rgba(11, 14, 20, 0.85);
		color: #ffffff;
		font-size: 0.74rem;
		font-weight: 600;
		padding: 0.3rem 0.65rem;
		border-radius: 8px;
		border: 1px solid rgba(255, 255, 255, 0.14);
	}

	.result-card__body {
		padding: 1.05rem 1.15rem 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		flex: 1;
	}

	.result-card__body h3 {
		font-size: 0.98rem;
		line-height: 1.35;
		color: var(--clr-text);
	}

	.result-card__body p {
		font-size: 0.83rem;
		line-height: 1.55;
		color: var(--clr-muted);
	}

	.results-disclaimer {
		margin-top: 2rem;
		background: rgba(255, 215, 0, 0.05);
		border: 1px solid rgba(255, 215, 0, 0.22);
		border-radius: 14px;
		padding: 1rem 1.25rem;
		font-size: 0.82rem;
		line-height: 1.6;
		color: var(--clr-muted);
	}

	.results-disclaimer strong {
		color: var(--clr-accent);
	}

	.results-cta {
		margin-top: 1.75rem;
		text-align: center;
	}

	/* Lightbox modal */
	.lightbox-backdrop {
		position: fixed;
		inset: 0;
		z-index: 10000;
		background: rgba(6, 9, 15, 0.92);
		backdrop-filter: blur(8px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
	}

	.lightbox-panel {
		background: #121722;
		border: 1px solid rgba(255, 255, 255, 0.14);
		border-radius: 18px;
		max-width: 820px;
		width: 100%;
		max-height: 92vh;
		display: flex;
		flex-direction: column;
		padding: 1rem 1.25rem 1.25rem;
		gap: 0.85rem;
	}

	.lightbox-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
	}

	.lightbox-counter {
		display: block;
		font-size: 0.75rem;
		font-weight: 700;
		color: var(--clr-accent);
		margin-bottom: 0.2rem;
	}

	.lightbox-top h3 {
		font-size: 1.05rem;
	}

	.lightbox-close {
		background: rgba(255, 255, 255, 0.08);
		color: #ffffff;
		border: 1px solid rgba(255, 255, 255, 0.16);
		border-radius: 10px;
		width: 38px;
		height: 38px;
		font-size: 1.05rem;
		cursor: pointer;
		flex-shrink: 0;
	}

	.lightbox-close:hover {
		background: rgba(255, 255, 255, 0.18);
	}

	.lightbox-stage {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		min-height: 0;
		flex: 1;
	}

	.lightbox-pic {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
		max-height: 68vh;
		overflow: hidden;
	}

	.lightbox-pic img {
		max-height: 68vh;
		max-width: 100%;
		width: auto;
		height: auto;
		object-fit: contain;
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.lightbox-nav {
		background: rgba(255, 255, 255, 0.08);
		color: #ffffff;
		border: 1px solid rgba(255, 255, 255, 0.15);
		border-radius: 12px;
		width: 42px;
		height: 48px;
		font-size: 1.6rem;
		line-height: 1;
		cursor: pointer;
		flex-shrink: 0;
	}

	.lightbox-nav:hover {
		background: var(--clr-primary);
		border-color: var(--clr-primary);
	}

	.lightbox-caption {
		font-size: 0.85rem;
		line-height: 1.55;
		color: var(--clr-muted);
		text-align: center;
	}

	@media (max-width: 960px) {
		.results-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.results-grid {
			grid-template-columns: 1fr;
		}
		.lightbox-nav {
			width: 34px;
			height: 40px;
			font-size: 1.35rem;
		}
	}
</style>
