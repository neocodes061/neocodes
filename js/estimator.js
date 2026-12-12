(() => {
  const config = window.PRICING_CONFIG;
  const section = document.getElementById('lets-talk');
  if (!config || !section) return;

  const { currency, whatsappNumber, estimator } = config;
  const formatPrice = (amount) => `${currency}${amount.toLocaleString('en-IN')}`;
  const formatDays = (days) => `${days} ${days === 1 ? 'day' : 'days'}`;
  const base = document.getElementById('estimatorBase');
  const pages = document.getElementById('estimatorPages');
  const addons = document.getElementById('estimatorAddons');
  const items = document.getElementById('estimateItems');
  const total = document.getElementById('estimateTotal');
  const daysOutput = document.getElementById('estimateDays');
  const quoteLink = document.getElementById('sendCustomQuote');
  const copyButton = document.getElementById('copyEstimate');
  const feedback = document.getElementById('estimateFeedback');
  const pageInputId = 'extraPageCount';

  base.className = 'estimator-base-item';
  base.innerHTML = '<div><span class="estimator-lock">Included base</span><strong></strong></div><b></b>';
  base.querySelector('strong').textContent = estimator.baseLabel;
  base.querySelector('b').textContent = formatPrice(estimator.basePrice);

  const pageControl = document.createElement('div');
  pageControl.className = 'page-stepper';
  pageControl.innerHTML = `
    <div class="page-stepper-copy">
      <strong></strong>
      <span></span>
      <small></small>
    </div>
    <div class="stepper-controls">
      <button type="button" class="stepper-button" data-page-step="-1" aria-label="Remove one page">−</button>
      <output id="${pageInputId}" aria-live="polite">0</output>
      <button type="button" class="stepper-button" data-page-step="1" aria-label="Add one page">+</button>
    </div>`;
  pageControl.querySelector('strong').textContent = estimator.extraPage.label;
  pageControl.querySelector('span').textContent = estimator.extraPage.description;
  pageControl.querySelector('small').textContent =
    `${formatPrice(estimator.extraPage.pricePerUnit)} per page`;
  pages.append(pageControl);

  estimator.addons.forEach((addon) => {
    const label = document.createElement('label');
    label.className = 'estimator-addon';
    label.htmlFor = `addon-${addon.id}`;
    label.innerHTML = `
      <input type="checkbox" id="addon-${addon.id}" data-addon-id="${addon.id}">
      <span class="addon-checkmark" aria-hidden="true"></span>
      <span class="addon-copy"><strong></strong><small></small></span>
      <b></b>`;
    label.querySelector('input').checked = addon.defaultChecked;
    label.querySelector('strong').textContent = addon.name;
    label.querySelector('small').textContent = addon.description;
    label.querySelector('b').textContent = `+${formatPrice(addon.price)}`;
    addons.append(label);
  });

  const selectedPages = () => Number(document.getElementById(pageInputId).value);
  const selectedAddons = () => estimator.addons.filter((addon) =>
    document.getElementById(`addon-${addon.id}`).checked
  );
  const getEstimate = () => {
    const pageCount = selectedPages();
    const chosenAddons = selectedAddons();
    const pageTotal = pageCount * estimator.extraPage.pricePerUnit;
    const price = estimator.basePrice + pageTotal +
      chosenAddons.reduce((sum, addon) => sum + addon.price, 0);
    const days = estimator.baseDays + pageCount * estimator.extraPage.daysPerUnit +
      chosenAddons.reduce((sum, addon) => sum + addon.daysAdded, 0);
    return { pageCount, chosenAddons, pageTotal, price, days };
  };
  const buildEstimateText = () => {
    const estimate = getEstimate();
    const clientName = document.getElementById('estimateClientName').value.trim();
    const businessType = document.getElementById('estimateBusinessType').value.trim();
    const lines = [
      'Hi NeoCodes Launch! I’d like a custom website quote.',
      clientName ? `Client name: ${clientName}` : '',
      businessType ? `Business type: ${businessType}` : '',
      '',
      `Base package: ${estimator.baseLabel} — ${formatPrice(estimator.basePrice)}`,
      `Additional pages: ${estimate.pageCount} × ${formatPrice(estimator.extraPage.pricePerUnit)} = ${formatPrice(estimate.pageTotal)}`,
      ...estimate.chosenAddons.map((addon) => `${addon.name} — ${formatPrice(addon.price)}`),
      `Total estimated price: ${formatPrice(estimate.price)}`,
      `Estimated delivery: ${formatDays(estimate.days)}`
    ];
    return lines.filter((line) => line !== '').join('\n');
  };

  const updateEstimate = () => {
    const estimate = getEstimate();
    items.replaceChildren();

    const addLine = (label, amount, detail = '') => {
      const row = document.createElement('div');
      row.className = 'estimate-line';
      const description = document.createElement('span');
      description.textContent = detail ? `${label} (${detail})` : label;
      const price = document.createElement('strong');
      price.textContent = formatPrice(amount);
      row.append(description, price);
      items.append(row);
    };

    addLine(estimator.baseLabel, estimator.basePrice);
    addLine(estimator.extraPage.label, estimate.pageTotal, `${estimate.pageCount} × ${formatPrice(estimator.extraPage.pricePerUnit)}`);
    estimate.chosenAddons.forEach((addon) => addLine(addon.name, addon.price));
    total.textContent = formatPrice(estimate.price);
    daysOutput.textContent = formatDays(estimate.days);
    quoteLink.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(buildEstimateText())}`;
  };

  pageControl.addEventListener('click', (event) => {
    const button = event.target.closest('[data-page-step]');
    if (!button) return;
    const output = document.getElementById(pageInputId);
    const next = Math.max(0, Math.min(estimator.extraPage.maxUnits,
      selectedPages() + Number(button.dataset.pageStep)));
    output.value = String(next);
    updateEstimate();
  });
  addons.addEventListener('change', updateEstimate);
  document.getElementById('estimateClientName').addEventListener('input', updateEstimate);
  document.getElementById('estimateBusinessType').addEventListener('input', updateEstimate);

  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(buildEstimateText());
      feedback.textContent = 'Copied!';
      copyButton.textContent = 'Copied!';
      window.setTimeout(() => {
        feedback.textContent = '';
        copyButton.textContent = 'Copy Estimate';
      }, 1800);
    } catch (error) {
      feedback.textContent = 'Could not copy. Please copy the estimate from your browser manually.';
      console.error('Unable to copy estimate:', error);
    }
  });

  updateEstimate();
})();
