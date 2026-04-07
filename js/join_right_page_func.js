export function joinRightPageFunc(data) {
    let html = `
      <div class="sub-fill-in">
          <div class="fill-in-header">
              <h4>${data.contactHeading}</h4>
          </div>
          <div class="email-input">
              <label for="email">Email</label>
              <input type="email" id="email" placeholder="email@example.com">
          </div>
          <div class="fill-in-payment">
              <h4>${data.paymentMethodHeading}</h4>
          </div>
          <div class="payment-fill-info">
              <div class="card-info">
                  <div class="stripe-card-group">
                      <label>Card information</label>
                      <div class="stripe-card-box">
                          <div class="stripe-card-top">
                              <input type="text" id="card-num" placeholder="1234 1234 1234 1234">
                              <div class="card-type-icons">
                                  <img src="../images/visa.svg" alt="Visa">
                                  <img src="../images/mastercard.svg" alt="Mastercard">
                                  <img src="../images/amex.svg" alt="Amex">
                                  <img src="../images/jcb.svg" alt="JCB">
                              </div>
                          </div>
                          <div class="stripe-card-bottom">
                              <input type="text" class="card-year" placeholder="MM / YY">
                              <input type="text" class="card-cvc" placeholder="CVC">
                          </div>
                      </div>
                  </div>
                  <div class="card-holder input-group">
                      <label for="card-holder">Cardholder name</label>
                      <input type="text" id="card-holder" placeholder="Full name on card">
                  </div>
                  <div class="region input-group">
                      <label for="region">Country or region</label>
                      <select id="region">
                          <option value="Singapore">Singapore</option>
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                      </select>
                  </div>
              </div>
          </div>
      </div>

      <div class="sub-fill-in-footer">
          <div class="save-info-card">
              <label class="custom-checkbox">
                  <input type="checkbox">
                  <span class="checkmark"></span>
                  <span class="checkbox-text">
                      <span class="cb-title">${data.saveInfoTitle}</span>
                      <span class="cb-desc">${data.saveInfoDesc}</span>
                  </span>
              </label>
          </div>
          <div class="terms-card">
              <label class="custom-checkbox">
                  <input type="checkbox">
                  <span class="checkmark"></span>
                  <span class="checkbox-text">
                      <span class="cb-desc">I agree to WIP's <a href="#">Terms of Service</a>.</span>
                  </span>
              </label>
          </div>
          <button class="subscribe-btn">${data.subscribeButton}</button>
          <p class="sub-description">${data.subscribeDisclaimer}</p>
          <div class="power-by-footer">
              <div class="power-left">
                  <span>Powered by <strong>stripe</strong></span>
              </div>
              <div class="power-right">
                  <a href="#">${data.footerTerms}</a>
                  <a href="#">${data.footerPrivacy}</a>
              </div>
          </div>
      </div>
    `;

    return html;
}

export default joinRightPageFunc;
