export function joinLeftPageFunc(data) {
    let html = `
      <div class="subscriptions-overview">
          <div class="sub-overview-header">
              <a href="../index.html">
                  <img src="../images/wip-logo.svg" alt="WIP logo"> ${data.brandName}
              </a>
          </div>
          <div class="sub-price-info">
              <div class="sub-price-info-header">
                  <h4>${data.subscribeHeading}</h4>
              </div>
              <div class="sub-price" id="main-price">
                  ${data.pricingMonthlyDisplay}<span>${data.pricingMonthlyPeriod}</span>
              </div>
              <div class="sub-price-discount" id="discount-info">
                  <p><span>${data.billing.annual.discountLineVisible}</span>${data.billing.annual.mainPriceHtml}</p>
              </div>
          </div>
      </div>
      <div class="pro-deal-card">
          <div class="pro-deal-title">
              <div class="pro-deal-info">
                  <h4>${data.membershipTitle}</h4>
                  <span>${data.membershipPriceLine}</span>
              </div>
              <p>${data.membershipBilled}</p>
          </div>
          <div class="pro-deal-benefits">
              <div class="deal-benefit-left">
                  <label class="toggle">
                      <input type="checkbox" id="billing-toggle">
                      <span class="toggle-slider"></span>
                  </label>
                  <span class="save-deal">${data.saveDeal}</span>
                  <p>${data.annualBillingHint}</p>
              </div>
              <div class="deal-benefit-right">
                  <p>${data.annualPerMonth}</p>
              </div>
          </div>
      </div>

      <div class="totals">
          <div class="sub-total">
              <p>${data.subtotalLabel}</p>
              <span id="sub-total-val">${data.billing.monthly.subTotal}</span>
          </div>
          <div class="total-due">
              <p>${data.totalDueLabel}</p>
              <span id="total-due-val">${data.billing.monthly.totalDue}</span>
          </div>
      </div>
    `;
    return html;
}

export function initBillingToggle() {
    const billingToggle = document.getElementById('billing-toggle');
    if (!billingToggle) return;

    const discountInfo = document.getElementById('discount-info');
    const mainPrice = document.getElementById('main-price');
    const subTotalVal = document.getElementById('sub-total-val');
    const totalDueVal = document.getElementById('total-due-val');
    const proDealBenefits = document.querySelector('.pro-deal-benefits');

    function updatePricing() {
        if (billingToggle.checked) {
            discountInfo.style.display = 'flex';
            mainPrice.innerHTML = '$199.00 <span>per year</span>';
            subTotalVal.innerText = 'US$199.00';
            totalDueVal.innerText = 'US$199.00';
            if (proDealBenefits) proDealBenefits.classList.add('active');
        } else {
            discountInfo.style.display = 'none';
            mainPrice.innerHTML = '$29.00 <span>per month</span>';
            subTotalVal.innerText = 'US$29.00';
            totalDueVal.innerText = 'US$29.00';
            if (proDealBenefits) proDealBenefits.classList.remove('active');
        }
    }

    billingToggle.addEventListener('change', updatePricing);
    updatePricing();
}

export default joinLeftPageFunc;
