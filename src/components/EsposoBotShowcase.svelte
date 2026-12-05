<script>
	import { ESPOSOBOT_PILLARS } from '../data/esposobot-results.js';
	import { TELEGRAM_LINKS, trackTelegramClick } from '$lib/config.js';

	let {
		showResultsAnchor = true,
		placement = 'home_esposobot'
	} = $props();
</script>

<section id="esposobot" class="esposobot-section" aria-labelledby="esposobot-heading">
	<div class="esposobot-grid">
		<div class="esposobot-copy">
			<div class="esposobot-badge">
				<span class="esposobot-dot" aria-hidden="true"></span>
				<strong>Nuevo Bot</strong> · MiniApp No Custodial en Telegram
			</div>

			<h2 id="esposobot-heading">
				Conoce <span class="esposobot-highlight">EsposoBot</span> — Automatización Directa en tu Propia Cuenta
			</h2>

			<p class="esposobot-lead">
				<strong>EsposoBot</strong> es una herramienta adicional e independiente de nuestro Copytrading: un bot de ejecución automatizada sobre
				<strong>Exnova</strong> directamente desde Telegram, diseñado bajo arquitectura
				<strong>100% no custodial</strong> para que tú conserves control absoluto de tu bróker, tu importe y tu gestión de riesgo.
			</p>

			<div class="esposobot-pillars">
				{#each ESPOSOBOT_PILLARS as item}
					<article class="esposobot-pillar">
						<span class="esposobot-pillar__icon" aria-hidden="true">{item.icon}</span>
						<div>
							<h3>{item.title}</h3>
							<p>{item.text}</p>
						</div>
					</article>
				{/each}
			</div>

			<div class="esposobot-actions">
				<a
					class="btn btn-primary btn-pulse"
					href={TELEGRAM_LINKS.home}
					target="_blank"
					rel="noopener noreferrer"
					onclick={() => trackTelegramClick(placement)}
				>
					🚀 Acceder a EsposoBot en Telegram
				</a>
				{#if showResultsAnchor}
					<a class="btn btn-secondary" href="#resultados">
						📸 Ver Resultados Reales
					</a>
				{/if}
			</div>

			<p class="esposobot-footnote">
				Herramienta independiente del Copytrading · 0% custodia de capital · Sin promesas de rendimientos garantizados · Opera solo capital prescindible.
			</p>
		</div>

		<div class="esposobot-visual">
			<div class="esposobot-phone">
				<div class="esposobot-phone__bar">
					<span class="esposobot-phone__pill">● Conectado · Modo Real / Práctica</span>
					<span class="esposobot-phone__tag">Telegram MiniApp</span>
				</div>
				<picture>
					<source srcset="/assets/esposobot-results/esposobot-panel-01.webp" type="image/webp" />
					<img
						src="/assets/esposobot-results/esposobot-panel-01.jpg"
						alt="Captura real de la interfaz de EsposoBot en Telegram mostrando el botón de encendido, selector Práctica/Real e historial de operaciones"
						width="720"
						height="1557"
						loading="lazy"
						decoding="async"
					/>
				</picture>
			</div>

			<div class="esposobot-specs" aria-label="Especificaciones clave de EsposoBot">
				<div>
					<strong>0% Custodia</strong>
					<span>En tu propio bróker</span>
				</div>
				<div>
					<strong>Demo + Real</strong>
					<span>Control en 1 toque</span>
				</div>
				<div>
					<strong>Nube 24/7</strong>
					<span>Sin PC encendida</span>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	.esposobot-section {
		padding: clamp(3.5rem, 7vh, 6rem) clamp(1.25rem, 5vw, 4rem);
		max-width: 1200px;
		margin: 0 auto;
		width: 100%;
		box-sizing: border-box;
	}

	.esposobot-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
		gap: clamp(2rem, 4vw, 4rem);
		align-items: center;
	}

	.esposobot-copy {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		min-width: 0;
		max-width: 100%;
	}

	.esposobot-badge {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.45rem 0.5rem;
		background: rgba(74, 222, 128, 0.1);
		color: #4ade80;
		padding: 0.45rem 0.9rem;
		border-radius: 999px;
		font-size: 0.82rem;
		font-weight: 600;
		border: 1px solid rgba(74, 222, 128, 0.28);
		width: fit-content;
		max-width: 100%;
		box-sizing: border-box;
		line-height: 1.35;
	}

	.esposobot-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: #4ade80;
		box-shadow: 0 0 8px #4ade80;
		flex-shrink: 0;
	}

	.esposobot-copy h2 {
		font-size: clamp(1.75rem, 3.4vw, 2.75rem);
		line-height: 1.15;
	}

	.esposobot-highlight {
		background: linear-gradient(135deg, #ffd700, #ffa500);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.esposobot-lead {
		font-size: 1rem;
		line-height: 1.7;
		color: var(--clr-muted);
	}

	.esposobot-lead strong {
		color: var(--clr-text);
	}

	.esposobot-pillars {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.9rem;
	}

	.esposobot-pillar {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		background: var(--clr-surface);
		border: 1px solid var(--clr-border);
		border-radius: 14px;
		padding: 1rem;
		transition: border-color 0.2s ease, transform 0.2s ease;
	}

	.esposobot-pillar:hover {
		border-color: rgba(255, 215, 0, 0.25);
		transform: translateY(-2px);
	}

	.esposobot-pillar__icon {
		font-size: 1.35rem;
		line-height: 1;
		flex-shrink: 0;
		margin-top: 0.1rem;
	}

	.esposobot-pillar h3 {
		font-size: 0.95rem;
		margin-bottom: 0.3rem;
		color: var(--clr-text);
	}

	.esposobot-pillar p {
		font-size: 0.84rem;
		line-height: 1.5;
		color: var(--clr-muted);
	}

	.esposobot-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.85rem;
		margin-top: 0.25rem;
	}

	.esposobot-footnote {
		font-size: 0.78rem;
		line-height: 1.55;
		color: var(--clr-muted);
	}

	.esposobot-visual {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		min-width: 0;
		width: 100%;
		max-width: 100%;
	}

	.esposobot-phone {
		width: 100%;
		max-width: min(340px, 100%);
		box-sizing: border-box;
		background: #0d1322;
		border: 1px solid rgba(255, 215, 0, 0.22);
		border-radius: 24px;
		padding: 0.75rem;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
	}

	.esposobot-phone__bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.35rem 0.5rem;
		padding: 0.25rem 0.4rem 0.65rem;
		font-size: 0.72rem;
	}

	.esposobot-phone__pill {
		color: #4ade80;
		font-weight: 600;
	}

	.esposobot-phone__tag {
		color: var(--clr-muted);
		font-weight: 600;
	}

	.esposobot-phone img {
		display: block;
		width: 100%;
		height: auto;
		max-height: 540px;
		object-fit: cover;
		object-position: top;
		border-radius: 16px;
		border: 1px solid rgba(255, 255, 255, 0.08);
	}

	.esposobot-specs {
		width: 100%;
		max-width: min(340px, 100%);
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.6rem;
		box-sizing: border-box;
	}

	.esposobot-specs > div {
		background: var(--clr-surface);
		border: 1px solid var(--clr-border);
		border-radius: 12px;
		padding: 0.65rem 0.4rem;
		text-align: center;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		min-width: 0;
	}

	.esposobot-specs strong {
		font-size: 0.84rem;
		color: var(--clr-accent);
	}

	.esposobot-specs span {
		font-size: 0.7rem;
		color: var(--clr-muted);
		line-height: 1.25;
	}

	@media (max-width: 960px) {
		.esposobot-grid {
			grid-template-columns: minmax(0, 1fr);
		}
		.esposobot-visual {
			order: -1;
		}
	}

	@media (max-width: 600px) {
		.esposobot-pillars {
			grid-template-columns: minmax(0, 1fr);
		}
		.esposobot-badge {
			border-radius: 14px;
			font-size: 0.78rem;
		}
	}
</style>
