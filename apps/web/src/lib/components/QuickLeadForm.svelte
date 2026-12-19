<script lang="ts">
  import CheckIcon from '@lucide/svelte/icons/check';
  import MessageCircleIcon from '@lucide/svelte/icons/message-circle';
  import type { Snippet } from 'svelte';
  import { trackEvent } from '$lib/analytics';
  import Turnstile from '$lib/components/Turnstile.svelte';
  import { Button, buttonVariants } from '$lib/components/ui/button';
  import { captchaPending, TURNSTILE_HEADER } from '$lib/turnstile';
  import { cn } from '$lib/utils';

  /**
   * The short lead form at the top of a landing page: a name, a WhatsApp number
   * and the one or two answers that page needs, with WhatsApp beside it.
   *
   * The full form stays at the foot of the page for visitors who have read it
   * all. This one exists because most never scroll that far.
   */

  type Field = (key: string) => string;

  interface Copy {
    title: string;
    name: string;
    phone: string;
    phonePlaceholder: string;
    submit: string;
    sending: string;
    error: string;
    doneTitle: string;
    doneBody: string;
    whatsapp: string;
  }

  interface Props {
    /** The unlocalized route, so both languages report as one page. */
    sourcePath: string;
    copy: Copy;
    whatsappHref: string;
    /** Builds the lead's message from the page's own fields. */
    message: (field: Field) => string;
    /** The page's own fields. Receives an id prefix and the shared input class. */
    fields?: Snippet<[string, string]>;
    class?: string;
  }

  let {
    sourcePath,
    copy,
    whatsappHref,
    message,
    fields,
    class: className
  }: Props = $props();

  const uid = $props.id();

  let sending = $state(false);
  let captcha = $state<ReturnType<typeof Turnstile> | null>(null);
  let captchaToken = $state('');
  let submitted = $state(false);
  let errorMessage = $state('');

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (sending) return;

    const data = new FormData(event.currentTarget as HTMLFormElement);
    const field: Field = (key) => String(data.get(key) ?? '').trim();

    sending = true;
    errorMessage = '';

    try {
      const response = await fetch('/api/contact-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', [TURNSTILE_HEADER]: captchaToken },
        body: JSON.stringify({
          name: field('name'),
          phone: field('phone'),
          message: message(field),
          source_path: sourcePath
        })
      });

      if (!response.ok) {
        errorMessage = copy.error;
        return;
      }

      submitted = true;
      trackEvent('generate_lead', { source_path: sourcePath, form: 'top' });
    } catch {
      errorMessage = copy.error;
    } finally {
      sending = false;
      // Tokens are single-use, so every attempt needs a fresh one.
      captcha?.reset();
    }
  }

  const inputClass =
    'w-full rounded-md border border-input bg-background px-3 py-2.5 text-[15px] placeholder:text-muted-foreground/60 focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring/30';
</script>

<!-- Tight padding on phones: the captcha widget cannot go below 300px wide. -->
<div class={cn('rounded-md bg-background p-4 text-base text-foreground shadow-xl sm:p-6', className)}>
  {#if submitted}
    <div class="flex flex-col items-center gap-3 py-6 text-center" role="status">
      <span class="flex size-12 items-center justify-center rounded-full bg-brand-gold-soft text-brand-gold-hover">
        <CheckIcon size={24} />
      </span>
      <p class="font-display text-lg font-semibold">{copy.doneTitle}</p>
      <p class="text-[15px] leading-7 text-muted-foreground">{copy.doneBody}</p>
    </div>
  {:else}
    <h2 class="font-display text-xl font-semibold">{copy.title}</h2>
    <form onsubmit={submit} class="mt-4 grid gap-3">
      {@render fields?.(uid, inputClass)}
      <div class="grid gap-1.5">
        <label for="{uid}-name" class="text-[13px] font-medium">{copy.name}</label>
        <input
          id="{uid}-name"
          name="name"
          required
          minlength="2"
          autocomplete="name"
          class={inputClass}
        />
      </div>
      <div class="grid gap-1.5">
        <label for="{uid}-phone" class="text-[13px] font-medium">{copy.phone}</label>
        <input
          id="{uid}-phone"
          name="phone"
          type="tel"
          required
          autocomplete="tel"
          placeholder={copy.phonePlaceholder}
          class={inputClass}
        />
      </div>
      {#if errorMessage}
        <p role="alert" class="text-sm text-destructive">{errorMessage}</p>
      {/if}
      <Turnstile bind:this={captcha} bind:token={captchaToken} />
      <Button
        type="submit"
        variant="gold"
        size="lg"
        class="w-full"
        disabled={sending || captchaPending(captchaToken)}
      >
        {sending ? copy.sending : copy.submit}
      </Button>
    </form>
  {/if}
  <a href={whatsappHref} class={cn(buttonVariants({ variant: 'whatsapp', size: 'lg' }), 'mt-3 w-full')}>
    <MessageCircleIcon size={18} />
    {copy.whatsapp}
  </a>
</div>
