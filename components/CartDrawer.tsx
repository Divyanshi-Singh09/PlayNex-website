'use client';
import Link from 'next/link';
import {useEffect, useState} from 'react';
import {useCart, price} from './CartProvider';

export default function CartDrawer() {
  const {items, count, total, currency, remove, update, open, setOpen} = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) setError('');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  async function handleCheckoutClick() {
    setError('');
    setBusy(true);

    try {
      if (!items.length) throw Error('Your bag is empty.');

      const r = await fetch('/api/shopify/cart', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          lines: items.map((i) => ({merchandiseId: i.id, quantity: i.quantity}))
        })
      });
      const data = await r.json();
      if (!r.ok || !data.checkoutUrl) {
        throw new Error(data.error || 'Online checkout is currently unavailable. Please contact us to order.');
      }
      const url = new URL(data.checkoutUrl);
      if (url.protocol !== 'https:') throw new Error('Invalid checkout destination');
      location.assign(url.toString());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not begin checkout. Please try again.');
      setBusy(false);
    }
  }

  return (
    <>
      <div className={`bag-backdrop ${open ? 'shown' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        className={`bag-drawer ${open ? 'shown' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Your shopping bag"
        aria-hidden={!open}
      >
        <div className="bag-head">
          <div>
            <span className="micro-label">YOUR SELECTIONS</span>
            <h2>
              Your bag <span>({count})</span>
            </h2>
          </div>
          <button
            type="button"
            className="round-icon"
            onClick={() => setOpen(false)}
            aria-label="Close shopping bag"
          >
            ×
          </button>
        </div>

        <div className="bag-content">
          {items.length ? (
            <div className="bag-items-list">
              {items.map((item) => (
                <div className="bag-line" key={item.id}>
                  <div className="bag-thumb">{item.image ? <img src={item.image} alt="" /> : <span>✳</span>}</div>
                  <div className="bag-line-copy">
                    <span className="micro-label">PLAYNEX</span>
                    <strong>{item.title}</strong>
                    <small>{item.variantTitle === 'Default Title' ? '' : item.variantTitle}</small>
                    <span>{price(Number(item.amount) * item.quantity, item.currency)}</span>
                    <div className="bag-controls">
                      <button onClick={() => update(item.id, item.quantity - 1)} aria-label={`Remove one ${item.title}`}>
                        −
                      </button>
                      <b>{item.quantity}</b>
                      <button onClick={() => update(item.id, item.quantity + 1)} aria-label={`Add one ${item.title}`}>
                        +
                      </button>
                      <button className="bag-remove" onClick={() => remove(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bag-empty">
              <span>✳</span>
              <h3>There’s room for something wonderful</h3>
              <p>Your bag is empty. Explore what PlayNex has to offer.</p>
              <Link href="/shop" onClick={() => setOpen(false)} className="button button-blue">
                Explore the shop ↗
              </Link>
            </div>
          )}
        </div>

        <div className="bag-footer">
          <div className="bag-subtotal">
            <span>Subtotal</span>
            <strong>{price(total, currency)}</strong>
          </div>
          <p>
            Shipping and applicable taxes are confirmed when ordering opens.
          </p>
          {error && (
            <div className="bag-error" role="alert">
              {error}
            </div>
          )}
          <button
            className="button button-blue bag-checkout"
            disabled={busy || !items.length}
            onClick={handleCheckoutClick}
          >
            {busy ? 'Connecting…' : 'Proceed to Checkout ↗'}
          </button>
          <button type="button" className="bag-continue" onClick={() => setOpen(false)}>
            Continue exploring
          </button>
        </div>
      </aside>
    </>
  );
}
