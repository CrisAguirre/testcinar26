<script lang="ts">
  import { motion } from '@humanspeak/svelte-motion';
  import { goto } from '$app/navigation';

  let {
    icon,
    title,
    description,
    href = '/',
    boldTitle = false,
    noButton = false,
    color = 'blue',
    customLogo = null,
    disabled = false
  }: {
    icon: string;
    title: string;
    description: string;
    href?: string;
    boldTitle?: boolean;
    noButton?: boolean;
    color?: 'blue' | 'red' | 'green' | 'purple';
    customLogo?: string | null;
    disabled?: boolean;
  } = $props();

  const stars = $state(
    Array.from({ length: 3 }, () => ({
      top: `${Math.random() * 70 + 5}%`,
      left: `${Math.random() * 70 + 5}%`
    }))
  );

  function tilt(node: HTMLElement) {
    let rafId: number | null = null;
    let currentTx = 0;
    let currentTy = 0;
    let targetTx = 0;
    let targetTy = 0;

    function handleMouseMove(e: MouseEvent) {
      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      targetTx = ((e.clientY - centerY) / rect.height) * -15;
      targetTy = ((e.clientX - centerX) / rect.width) * 15;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      currentTx += (targetTx - currentTx) * 0.15;
      currentTy += (targetTy - currentTy) * 0.15;
      node.style.setProperty('--tx', `${currentTx}deg`);
      node.style.setProperty('--ty', `${currentTy}deg`);
      if (Math.abs(currentTx - targetTx) > 0.01 || Math.abs(currentTy - targetTy) > 0.01) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    function handleMouseLeave() {
      targetTx = 0;
      targetTy = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    node.addEventListener('mousemove', handleMouseMove);
    node.addEventListener('mouseleave', handleMouseLeave);
    return {
      destroy() {
        node.removeEventListener('mousemove', handleMouseMove);
        node.removeEventListener('mouseleave', handleMouseLeave);
        if (rafId) cancelAnimationFrame(rafId);
      }
    };
  }
</script>

{#if noButton && !disabled}
<a
  href={href}
  class="subject-card clickable"
  class:red={color === 'red'}
  class:green={color === 'green'}
  class:purple={color === 'purple'}
>
  <motion.div
    class="subject-glow"
    initial={{ opacity: 0 }}
    whileHover={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  />
  <motion.div
    class="subject-glow-border"
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
  />
  <div class="subject-content">
    <div class="subject-text">
      <motion.span
        class="subject-icon"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {icon}
      </motion.span>
      <motion.h2
        class="subject-title {boldTitle ? 'bold' : ''}"
        style="font-weight: 700; font-size: 1.55rem;"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {title}
      </motion.h2>
      <motion.p
        class="subject-desc"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {description}
      </motion.p>
    </div>
    <img
      class="subject-logo"
      src={customLogo || '/svelte.webp'}
      alt="logo"
    />
    <div class="subject-decor">
      {#each stars as star, i}
        <span class="shooting-star {`s${i + 1}`}" style="top: {star.top}; left: {star.left};"></span>
      {/each}
      <span class="code-sym sym-1">&lt;/&gt;</span>
      <span class="code-sym sym-2">{'{\u00A0}'}</span>
      <span class="code-sym sym-3">//</span>
      <span class="code-sym sym-4">&lt;!-- --&gt;</span>
      <span class="code-sym sym-5">JS</span>
      <span class="code-sym sym-6">CSS</span>
      <span class="code-sym sym-7">☁️</span>
      <span class="code-sym sym-8">📱</span>
    </div>
  </div>
</a>
{:else}
<div
  class="subject-card"
  class:red={color === 'red'}
  class:green={color === 'green'}
  class:disabled
  use:tilt
>
  <motion.div
    class="subject-glow"
    initial={{ opacity: 0 }}
    whileHover={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  />
  <motion.div
    class="subject-glow-border"
    animate={{ opacity: [0.3, 0.6, 0.3] }}
    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
  />
  <div class="subject-content">
    <div class="subject-text">
      <motion.span
        class="subject-icon"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {icon}
      </motion.span>
      <motion.h2
        class="subject-title {boldTitle ? 'bold' : ''}"
        style="font-weight: 700; font-size: 1.55rem;"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {title}
      </motion.h2>
      <motion.p
        class="subject-desc"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.5 }}
      >
        {description}
      </motion.p>
      {#if !noButton}
      <motion.button
        type="button"
        onclick={() => goto(href)}
        class="subject-cta"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
      >
        Entrar <span class="cta-arrow">→</span>
      </motion.button>
      {/if}
    </div>
    <img
      class="subject-logo"
      src={customLogo || '/svelte.webp'}
      alt="logo"
    />
    <div class="subject-decor">
      {#each stars as star, i}
        <span class="shooting-star {`s${i + 1}`}" style="top: {star.top}; left: {star.left};"></span>
      {/each}
      <span class="code-sym sym-1">&lt;/&gt;</span>
      <span class="code-sym sym-2">{'{\u00A0}'}</span>
      <span class="code-sym sym-3">//</span>
      <span class="code-sym sym-4">&lt;!-- --&gt;</span>
      <span class="code-sym sym-5">JS</span>
      <span class="code-sym sym-6">CSS</span>
      <span class="code-sym sym-7">☁️</span>
      <span class="code-sym sym-8">📱</span>
    </div>
  </div>
</div>
{/if}

<style>
  .subject-card {
    --glow-color: rgba(59,130,246,0.25);
    --border-color: rgba(59,130,246,0.15);
    --gradient-bg: linear-gradient(135deg, #0066FF, #003399, #001a4d, #003399, #0066FF);
    --shadow-color: 0 4px 20px rgba(0, 102, 255, 0.3);
    --shadow-hover-1: 0 12px 40px rgba(0, 102, 255, 0.4);
    --shadow-hover-2: 0 0 30px rgba(0, 102, 255, 0.15);
    display: block;
    position: relative;
    perspective: 800px;
    text-decoration: none;
    color: inherit;
    transform: rotateX(var(--tx, 0deg)) rotateY(var(--ty, 0deg));
    transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
    outline: none;
  }

  .subject-card.red {
    --glow-color: rgba(220,38,38,0.25);
    --border-color: rgba(220,38,38,0.15);
    --gradient-bg: linear-gradient(135deg, #DC2626, #991B1B, #450A0A, #991B1B, #DC2626);
    --shadow-color: 0 4px 20px rgba(220, 38, 38, 0.3);
    --shadow-hover-1: 0 12px 40px rgba(220, 38, 38, 0.4);
    --shadow-hover-2: 0 0 30px rgba(220, 38, 38, 0.15);
  }

  .subject-card.green {
    --glow-color: rgba(16,185,129,0.25);
    --border-color: rgba(16,185,129,0.15);
    --gradient-bg: linear-gradient(135deg, #10B981, #047857, #064E3B, #047857, #10B981);
    --shadow-color: 0 4px 20px rgba(16, 185, 129, 0.3);
    --shadow-hover-1: 0 12px 40px rgba(16, 185, 129, 0.4);
    --shadow-hover-2: 0 0 30px rgba(16, 185, 129, 0.15);
  }

  .subject-card.purple {
    --glow-color: rgba(124,58,237,0.25);
    --border-color: rgba(124,58,237,0.15);
    --gradient-bg: linear-gradient(135deg, #8B5CF6, #7C3AED, #4C1D95, #7C3AED, #8B5CF6);
    --shadow-color: 0 4px 20px rgba(124, 58, 237, 0.3);
    --shadow-hover-1: 0 12px 40px rgba(124, 58, 237, 0.4);
    --shadow-hover-2: 0 0 30px rgba(124, 58, 237, 0.15);
  }

  .subject-card.disabled {
    opacity: 0.6;
    pointer-events: none;
    filter: grayscale(0.5);
  }

  .clickable {
    cursor: pointer;
  }

  .subject-card:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
    border-radius: 20px;
  }

  .subject-glow {
    position: absolute;
    inset: -4px;
    border-radius: 20px;
    background: radial-gradient(ellipse at 50% 50%, var(--glow-color) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    filter: blur(8px);
  }

  .subject-glow-border {
    position: absolute;
    inset: -2px;
    border-radius: 18px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, transparent 40%, var(--border-color) 60%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }

  .subject-content {
    background: var(--gradient-bg);
    background-size: 400% 400%;
    animation: gradientShift 15s ease infinite;
    border-radius: var(--radius-xl);
    padding: 2.5rem;
    color: white;
    position: relative;
    overflow: hidden;
    z-index: 1;
    box-shadow: var(--shadow-color);
    transition: box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }

  .subject-card:hover .subject-content {
    box-shadow:
      var(--shadow-hover-1),
      var(--shadow-hover-2);
  }

  .subject-card:active .subject-content {
    transform: translateY(-1px);
  }

  .subject-text {
    flex: 1;
    min-width: 0;
  }

  .subject-logo {
    width: 96px;
    height: 96px;
    object-fit: contain;
    flex-shrink: 0;
    border-radius: 16px;
    filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.15));
    animation: logoFloat 4s ease-in-out infinite, logoGlow 3s ease-in-out infinite;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .subject-card:hover .subject-logo {
    transform: scale(1.12) rotate(-4deg);
    animation-duration: 2s, 1.5s;
  }

  @keyframes logoFloat {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  @keyframes logoGlow {
    0%, 100% { filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.15)); }
    50% { filter: drop-shadow(0 0 18px rgba(255, 255, 255, 0.35)); }
  }

  .subject-icon {
    font-size: 2.8rem;
    margin-bottom: 0.75rem;
    display: inline-block;
  }

  .subject-title {
    font-size: 1.55rem;
    margin: 0 0 0.35rem;
    font-weight: 700;
    color: white;
    letter-spacing: -0.02em;
    filter: drop-shadow(0 0 12px rgba(147, 197, 253, 0.25));
  }

  .subject-desc {
    font-size: 0.85rem;
    color: var(--color-surface);
    margin: 0 0 1.25rem;
    animation: subjectDescIn 0.8s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  @keyframes subjectDescIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .subject-cta {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.85rem;
    font-weight: 700;
    color: white;
    background: linear-gradient(135deg, #5B9BD5, #1A365D, #0B0E14, #1A365D, #5B9BD5);
    background-size: 400% 400%;
    animation: gradientShift 15s ease infinite;
    padding: 0.5rem 1.2rem;
    border-radius: 999px;
    border: 1.5px solid rgba(255, 255, 255, 0.25);
    cursor: pointer;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.2);
  }

  .cta-arrow {
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .subject-decor {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 0;
  }

  .shooting-star {
    position: absolute;
    width: 4px;
    height: 4px;
    background: var(--color-surface);
    border-radius: 50%;
    box-shadow: 0 0 6px 2px rgba(255, 255, 255, 0.3);
    opacity: 0;
  }

  .shooting-star::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 60px;
    height: 1.5px;
    background: linear-gradient(to left, rgba(255, 255, 255, 0.08), transparent);
    transform: translate(-50%, -50%) rotate(var(--star-angle, 135deg));
  }

  .s1 {
    --star-angle: 135deg;
    animation: shootStarBL 3s 1s infinite;
  }

  .s2 {
    --star-angle: -45deg;
    animation: shootStarTR 4s 2.5s infinite;
  }

  .s3 {
    --star-angle: -135deg;
    animation: shootStarBR 3.5s 4s infinite;
  }

  @keyframes shootStarBL {
    0% { transform: translate(0, 0); opacity: 0; }
    5% { opacity: 1; }
    25% { transform: translate(-180px, 180px); opacity: 1; }
    30% { transform: translate(-220px, 220px); opacity: 0; }
    100% { transform: translate(-220px, 220px); opacity: 0; }
  }

  @keyframes shootStarTR {
    0% { transform: translate(0, 0); opacity: 0; }
    5% { opacity: 1; }
    25% { transform: translate(160px, -160px); opacity: 1; }
    30% { transform: translate(200px, -200px); opacity: 0; }
    100% { transform: translate(200px, -200px); opacity: 0; }
  }

  @keyframes shootStarBR {
    0% { transform: translate(0, 0); opacity: 0; }
    5% { opacity: 1; }
    25% { transform: translate(150px, 150px); opacity: 1; }
    30% { transform: translate(190px, 190px); opacity: 0; }
    100% { transform: translate(190px, 190px); opacity: 0; }
  }

  .code-sym {
    position: absolute;
    font-family: 'Fira Mono', 'Courier New', monospace;
    font-weight: 700;
    color: var(--color-surface);
    pointer-events: none;
    user-select: none;
    font-size: 1rem;
    transition: color 0.4s ease;
  }

  .subject-card:hover .code-sym {
    color: var(--color-surface);
  }

  .sym-1 {
    top: 8%;
    left: 8%;
    font-size: 1.3rem;
    animation: codeDrift 7s 0.5s ease-in-out infinite;
  }

  .sym-2 {
    bottom: 12%;
    left: 20%;
    font-size: 1.1rem;
    animation: codeDrift 8s 1.2s ease-in-out infinite;
  }

  .sym-3 {
    top: 45%;
    left: 5%;
    font-size: 0.9rem;
    animation: codeDrift 6s 2s ease-in-out infinite;
  }

  .sym-4 {
    bottom: 20%;
    right: 25%;
    font-size: 0.85rem;
    animation: codeDrift 9s 0.8s ease-in-out infinite;
  }

  .sym-5 {
    top: 25%;
    right: 8%;
    font-size: 1rem;
    animation: codeDrift 7.5s 1.8s ease-in-out infinite;
  }

  .sym-6 {
    bottom: 8%;
    right: 35%;
    font-size: 0.9rem;
    animation: codeDrift 8.5s 3s ease-in-out infinite;
  }

  .sym-7 {
    top: 50%;
    left: 50%;
    font-size: 1.2rem;
    animation: codeDrift 10s 0.3s ease-in-out infinite;
  }

  .sym-8 {
    top: 15%;
    right: 40%;
    font-size: 1.1rem;
    animation: codeDrift 9s 1.5s ease-in-out infinite;
  }

  @keyframes codeDrift {
    0%, 100% {
      transform: translateY(0) rotate(0deg);
    }
    25% {
      transform: translateY(-12px) rotate(2deg);
    }
    50% {
      transform: translateY(-6px) rotate(-1deg);
    }
    75% {
      transform: translateY(-16px) rotate(1deg);
    }
  }

  @media (max-width: 600px) {
    .subject-content {
      padding: 1.5rem;
      flex-direction: column;
      text-align: center;
      gap: 1rem;
    }

  .subject-logo {
      width: 72px;
      height: 72px;
    }

    h2 {
      font-size: 1.15rem;
    }

    .subject-cta {
      justify-content: center;
    }
  }
</style>
