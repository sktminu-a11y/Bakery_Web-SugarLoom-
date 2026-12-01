
document.addEventListener("DOMContentLoaded", () => {

  // ==================================
  // 1. PRODUCT CATEGORY FILTERS
  // ==================================

  const filterButtons =
    document.querySelectorAll(".filter-btn");

  const productItems =
    document.querySelectorAll(".product-item");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const selected = button.dataset.filter;

      // Update active filter button
      filterButtons.forEach(btn => {
        btn.classList.toggle("active", btn === button);
      });

      // Filter products
      productItems.forEach(item => {

        const shouldShow =
          selected === "all" ||
          item.dataset.category === selected;

        item.classList.toggle("d-none", !shouldShow);

      });

    });

  });


  // ==================================
  // 2. SHOPPING BAG FUNCTIONALITY
  // ==================================

  let cart = [];

  const cartCount =
    document.getElementById("cartCount");

  const cartButton =
    document.getElementById("cartButton");

  const toast =
    document.getElementById("toastMessage");


  // Display notification message
  function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    window.clearTimeout(showToast.timer);

    showToast.timer = window.setTimeout(() => {

      toast.classList.remove("show");

    }, 2400);

  }


  // Add products to shopping bag
  document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", () => {

      const product = {

        name: button.dataset.name,

        price: Number(button.dataset.price)

      };

      cart.push(product);

      // Update cart quantity
      cartCount.textContent = cart.length;

      showToast(
        `${product.name} added to your bag ✳`
      );

    });

  });


  // Display cart summary
  cartButton.addEventListener("click", () => {

    if (cart.length === 0) {

      showToast(
        "Your bag is waiting for something sweet!"
      );

      return;

    }

    // Calculate total price
    const total = cart.reduce((sum, item) => {

      return sum + item.price;

    }, 0);

    // Get product names
    const summary = cart.map(item => {

      return item.name;

    }).join(", ");

    showToast(
      `${cart.length} item(s) · ${summary} · Total ₹${total}`
    );

  });


  // ==================================
  // 3. NEWSLETTER FUNCTIONALITY
  // ==================================

  const newsletterForm =
    document.getElementById("newsletterForm");

  const emailInput =
    document.getElementById("emailInput");

  const newsletterMessage =
    document.getElementById("newsletterMessage");


  newsletterForm.addEventListener("submit", event => {

    // Prevent page reload
    event.preventDefault();

    // Validate email
    if (!emailInput.checkValidity()) {

      emailInput.reportValidity();

      return;

    }

    // Display success message
    newsletterMessage.textContent =
      "You're on the list! Sweet notes coming your way. ♡";

    // Clear input
    newsletterForm.reset();

  });


  // ==================================
  // 4. MOBILE NAVBAR FUNCTIONALITY
  // ==================================

  const navLinks =
    document.querySelectorAll(".navbar-nav .nav-link");

  const navCollapse =
    document.getElementById("mainNav");


  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      if (
        window.innerWidth < 992 &&
        navCollapse.classList.contains("show")
      ) {

        bootstrap.Collapse
          .getOrCreateInstance(navCollapse)
          .hide();

      }

    });

  });

});
