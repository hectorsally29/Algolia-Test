/**
 * InstantSearch passes `bindEvent` as the second argument (with `html`, `sendEvent`, …),
 * not `{ bindEvent }`.
 *
 * @see https://www.algolia.com/doc/guides/sending-events
 */

function parsePrice(value) {
  if (value === null || value === undefined || value === '') {
    return NaN;
  }
  const n = typeof value === 'number' ? value : parseFloat(String(value), 10);
  return Number.isFinite(n) ? n : NaN;
}

function formatPrice(n) {
  if (!Number.isFinite(n)) {
    return '';
  }
  return Math.round(n * 100) % 100 ? n.toFixed(2) : String(n);
}

export default function resultHit(hit, params) {
  const bindEvent =
    typeof params === 'function' ? params : params && params.bindEvent;
  const viewAttrs =
    typeof bindEvent === 'function'
      ? bindEvent('click', hit, 'Product details viewed')
      : '';
  const cartAttrs =
    typeof bindEvent === 'function'
      ? bindEvent('conversion', hit, 'Add to cart')
      : '';

  const after = parsePrice(hit.price);
  const before = parsePrice(hit.price_before_discount);
  const showWasNow =
    Number.isFinite(after) && Number.isFinite(before) && before > after;

  const priceHtml = showWasNow
    ? `<div class="result-hit__pricing">
          <div class="result-hit__price-row">
            <span class="result-hit__price-label">Was</span>
            <span class="result-hit__price-was">$${formatPrice(before)}</span>
          </div>
          <div class="result-hit__price-row result-hit__price-row--now">
            <span class="result-hit__price-label">Now</span>
            <span class="result-hit__price-now">$${formatPrice(after)}</span>
            <span class="result-hit__price-badge">20% off</span>
          </div>
        </div>`
    : `<p class="result-hit__price">$${formatPrice(after)}</p>`;

  return `
  <article class="result-hit">
    <div class="result-hit__main">
      <div class="result-hit__image-container">
        <img class="result-hit__image" src="${hit.image}" alt="" />
      </div>
      <div class="result-hit__details">
        <h3 class="result-hit__name">${hit._highlightResult.name.value}</h3>
        ${priceHtml}
      </div>
    </div>
    <div class="result-hit__controls">
      <button type="button" class="result-hit__view" ${viewAttrs}>View</button>
      <button type="button" class="result-hit__cart" ${cartAttrs}>Add To Cart</button>
    </div>
  </article>`;
}
