let activeDropdown = null;

document.addEventListener("click", (e) => {
  // Three-dot-post logic
  const dot = e.target.closest(".three-dot-post");
  if (dot) {
    e.stopPropagation();
    const dropdown = dot.querySelector(".three-dot-click");

    // Close other active dropdowns
    if (activeDropdown && activeDropdown !== dropdown) {
      activeDropdown.classList.remove("active");
    }

    dropdown.classList.toggle("active");
    activeDropdown = dropdown.classList.contains("active") ? dropdown : null;
    return;
  }

  // Like button logic
  const likeBtn = e.target.closest(".like-btn");
  if (likeBtn) {
    const textNode = likeBtn.childNodes[likeBtn.childNodes.length - 1];
    let count = parseInt(textNode.textContent.trim()) || 0;

    if (likeBtn.classList.contains("liked")) {
      count -= 1;
      likeBtn.classList.remove("liked");
      likeBtn.style.color = "";
      likeBtn.style.backgroundColor = "";
      likeBtn.style.border = "";
    } else {
      count += 1;
      likeBtn.classList.add("liked");
      likeBtn.style.color = "oklch(0.637 0.237 25.331)";
      likeBtn.style.backgroundColor = "oklch(0.936 0.032 17.717)";
      likeBtn.style.border = "1px solid oklch(0.637 0.237 25.331)";
    }

    textNode.textContent = " " + count;
    return;
  }

  // Pop-up trigger logic (Event Delegation)
  if (e.target.closest(".join-now")) {
    const popUpBackground = document.querySelector(".pop-up-background");
    if (popUpBackground) popUpBackground.style.display = "block";
    return;
  }

  // Pop-up close logic
  if (e.target.closest(".pop-up-close-btn")) {
    const popUpBackground = document.querySelector(".pop-up-background");
    if (popUpBackground) popUpBackground.style.display = "none";
    return;
  }

  // Close active dropdown or pop-up when clicking elsewhere
  const activePopUp = document.querySelector(".pop-up-background");
  if (e.target === activePopUp) {
    activePopUp.style.display = "none";
  }

  if (activeDropdown) {
    activeDropdown.classList.remove("active");
    activeDropdown = null;
  }
});

// Billing Toggle Logic for Join Page
const billingToggle = document.getElementById('billing-toggle');
if (billingToggle) {
    const discountInfo = document.getElementById('discount-info');
    const mainPrice = document.getElementById('main-price');
    const subTotalVal = document.getElementById('sub-total-val');
    const totalDueVal = document.getElementById('total-due-val');
    const proDealBenefits = document.querySelector('.pro-deal-benefits');

    function updatePricing() {
        if (billingToggle.checked) {
            // Annual billing
            discountInfo.style.display = 'flex';
            mainPrice.innerHTML = '$199.00 <span>per year</span>';
            subTotalVal.innerText = 'US$199.00';
            totalDueVal.innerText = 'US$199.00';
            if (proDealBenefits) proDealBenefits.classList.add('active');
        } else {
            // Monthly billing
            discountInfo.style.display = 'none';
            mainPrice.innerHTML = '$29.00 <span>per month</span>';
            subTotalVal.innerText = 'US$29.00';
            totalDueVal.innerText = 'US$29.00';
            if (proDealBenefits) proDealBenefits.classList.remove('active');
        }
    }

    billingToggle.addEventListener('change', updatePricing);
    
    // Initial state
    updatePricing();
}
