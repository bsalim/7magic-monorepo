import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import { afterEach, describe, expect, it, vi } from 'vitest';

// The form renders the Turnstile widget, which reads its site key from here.
vi.mock('$env/dynamic/public', () => ({ env: {} }));
import QuickLeadForm from './QuickLeadForm.svelte';

const props = {
  sourcePath: '/bali-event-organizer',
  whatsappHref: 'https://wa.me/6289628614447?text=Halo',
  copy: {
    title: 'Minta proposal',
    name: 'Nama Anda',
    phone: 'Nomor WhatsApp',
    phonePlaceholder: '08xx',
    submit: 'Kirim',
    sending: 'Mengirim…',
    error: 'Pengiriman gagal',
    doneTitle: 'Sudah kami terima',
    doneBody: 'Kami akan kembali.',
    whatsapp: 'WhatsApp kami'
  },
  message: (field: (key: string) => string) => `Lead dari ${field('name')}`
};

async function fillAndSend() {
  await fireEvent.input(screen.getByLabelText('Nama Anda'), { target: { value: ' Rina ' } });
  await fireEvent.input(screen.getByLabelText('Nomor WhatsApp'), { target: { value: '0812' } });
  await fireEvent.submit(screen.getByRole('button', { name: 'Kirim' }).closest('form')!);
}

describe('QuickLeadForm', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete window.gtag;
  });

  it('sends the lead with its page, and counts it once it is accepted', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response('{}', { status: 201 }));
    vi.stubGlobal('fetch', fetchMock);
    const gtag = vi.fn();
    window.gtag = gtag;
    render(QuickLeadForm, { props });

    await fillAndSend();

    await screen.findByText('Sudah kami terima');
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/contact-lead');
    expect(JSON.parse(init.body)).toEqual({
      name: 'Rina',
      phone: '0812',
      message: 'Lead dari Rina',
      source_path: '/bali-event-organizer'
    });
    expect(gtag).toHaveBeenCalledWith('event', 'generate_lead', {
      source_path: '/bali-event-organizer',
      form: 'top'
    });
  });

  it('keeps the form and counts nothing when the lead is refused', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 422 })));
    const gtag = vi.fn();
    window.gtag = gtag;
    render(QuickLeadForm, { props });

    await fillAndSend();

    await waitFor(() => expect(screen.getByRole('alert').textContent).toBe('Pengiriman gagal'));
    expect(screen.getByLabelText('Nama Anda')).toBeTruthy();
    expect(gtag).not.toHaveBeenCalled();
  });

  it('offers WhatsApp beside the form', () => {
    render(QuickLeadForm, { props });
    expect(screen.getByRole('link', { name: 'WhatsApp kami' }).getAttribute('href')).toBe(
      props.whatsappHref
    );
  });
});
