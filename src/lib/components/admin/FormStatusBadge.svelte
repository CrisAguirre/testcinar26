<script lang="ts">
  let { status = 'borrador' } = $props();

  const statusConfig = {
    borrador: { color: 'badge-blue', text: 'Borrador', icon: '✏️' },
    enviado: { color: 'badge-yellow', text: 'Enviado', icon: '📤' },
    recibido: { color: 'badge-green', text: 'Recibido', icon: '📥' },
    aprobado: { color: 'badge-green', text: 'Aprobado', icon: '✅' },
    rechazado: { color: 'badge-red', text: 'Rechazado', icon: '❌' },
    revisado: { color: 'badge-green', text: 'Revisado', icon: '👀' },
    activo: { color: 'badge-blue', text: 'Activo', icon: '🔄' },
    cerrado: { color: 'badge-gray', text: 'Cerrado', icon: '🔒' },
    firmado: { color: 'badge-purple', text: 'Firmado', icon: '✍️' },
    entregado: { color: 'badge-green', text: 'Entregado', icon: '✅' }
  };

  const current = $derived(statusConfig[status] || statusConfig.borrador);
</script>

<span class="badge {current.color}">
  <span class="icon">{current.icon}</span>
  {current.text}
</span>

<style>
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 600;
    white-space: nowrap;
  }
  
  .icon { font-size: 0.8rem; }
  
  .badge-blue { background: var(--color-info-bg); color: var(--color-info-text); }
  .badge-yellow { background: var(--color-warning-bg); color: var(--color-warning-text); }
  .badge-green { background: var(--color-success-bg); color: var(--color-success-text); }
  .badge-red { background: var(--color-error-bg); color: var(--color-error-text); }
  .badge-gray { background: var(--color-surface-alt); color: var(--color-text-secondary); }
  .badge-purple { background: var(--color-purple-bg); color: var(--color-purple-text); }
</style>
