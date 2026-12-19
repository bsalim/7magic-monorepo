import { afterEach, describe, expect, it, vi } from 'vitest';

import { trackEvent, trackWhatsappClick } from './analytics';

describe('trackEvent', () => {
  afterEach(() => {
    delete window.gtag;
  });

  it('stays silent when the gtag script never loaded', () => {
    // The common case off production, and for anyone running a blocker.
    expect(() => trackEvent('Venue Viewed', { venue: 'Dome of The Harvest' })).not.toThrow();
  });

  it('forwards the event name with its properties as the event params', () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    trackEvent('Venue Viewed', { venue: 'Dome of The Harvest', city: 'Tangerang', stars: 5 });

    expect(gtag).toHaveBeenCalledWith('event', 'Venue Viewed', {
      venue: 'Dome of The Harvest',
      city: 'Tangerang',
      stars: 5
    });
  });

  it('sends undefined params when there are no properties', () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    trackEvent('Venue Quote Requested');

    expect(gtag).toHaveBeenCalledWith('event', 'Venue Quote Requested', undefined);
  });
});

describe('trackWhatsappClick', () => {
  const gtag = vi.fn();

  function click(html: string, selector: string) {
    window.gtag = gtag;
    document.body.innerHTML = html;
    document.addEventListener('click', listener, { once: true });
    document.querySelector<HTMLElement>(selector)!.click();
  }

  function listener(event: MouseEvent) {
    event.preventDefault();
    trackWhatsappClick(event, '/perjanjian-pranikah');
  }

  afterEach(() => {
    delete window.gtag;
    gtag.mockReset();
    document.body.innerHTML = '';
  });

  it('counts a click on the icon inside a WhatsApp link', () => {
    click('<a href="https://wa.me/62896?text=Halo"><svg></svg><span>Chat</span></a>', 'span');

    expect(gtag).toHaveBeenCalledWith('event', 'whatsapp_click', {
      source_path: '/perjanjian-pranikah'
    });
  });

  it('ignores every other link', () => {
    click('<a href="/contact">Kontak</a>', 'a');

    expect(gtag).not.toHaveBeenCalled();
  });
});
