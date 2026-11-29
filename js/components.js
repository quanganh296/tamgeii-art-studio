/* ==========================================================================
   TÂM ART STUDIO — Shared UI Components & Interactive Cart / Inquiry Drawer
   ========================================================================== */

(function () {
  const DATA = window.TAM_ART_DATA;
  const CART_KEY = "tam_art_studio_cart_v1";

  function formatVND(num) {
    return new Intl.NumberFormat("vi-VN").format(num) + "₫";
  }

  /* ==================== CART STATE ==================== */
  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveCart(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartUI();
  }

  function addToCart(productId, variantLabel, price) {
    const product = DATA.products.find((p) => p.id === productId);
    if (!product) return;
    const cart = getCart();
    const label = variantLabel || product.variants[0].label;
    const unitPrice = price || product.price;
    const existing = cart.find(
      (item) => item.id === productId && item.variant === label
    );
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        title: product.title,
        image: product.image,
        variant: label,
        price: unitPrice,
        qty: 1
      });
    }
    saveCart(cart);
    showToast(`Đã thêm "${product.title}" vào danh sách đặt tranh`);
  }

  function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  /* ==================== TOAST ==================== */
  let toastTimer = null;
  function showToast(message) {
    let el = document.getElementById("site-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "site-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("is-visible");
    }, 3000);
  }

  /* ==================== HEADER & MOBILE NAV ==================== */
  function renderHeader(activeKey) {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const navItems = [
      { key: "home", label: "Trang Chủ", href: "index.html" },
      { key: "about", label: "Giới thiệu", href: "gioi-thieu.html" },
      { key: "products", label: "Sản phẩm", href: "san-pham.html" },
      { key: "news", label: "Tin tức/Tuyển dụng", href: "tin-tuc.html" },
      { key: "contact", label: "Liên hệ", href: "lien-he.html" }
    ];

    const navHtml = navItems
      .map(
        (item) =>
          `<li><a href="${item.href}" class="${
            activeKey === item.key ? "is-active" : ""
          }">${item.label}</a></li>`
      )
      .join("");

    const AUTH = window.TamArtAuth;
    const currentUser = AUTH ? AUTH.getCurrentUser() : null;
    const firstName = currentUser
      ? currentUser.name.trim().split(/\s+/).slice(-1)[0]
      : "";

    const authDesktopHtml = currentUser
      ? `
        <div class="user-menu auth-desktop-only" id="header-user-menu">
          <button type="button" class="user-pill" id="user-pill-btn" aria-expanded="false" aria-haspopup="menu">
            <span class="user-pill__avatar">${AUTH.getInitials(currentUser.name)}</span>
            <span>${firstName}</span>
            <span aria-hidden="true" style="font-size:0.7rem;opacity:0.75;">▾</span>
          </button>
          <div class="user-dropdown" id="user-dropdown" role="menu">
            <div class="user-dropdown__head">
              <strong>${currentUser.name}</strong>
              <span>${currentUser.email}</span>
            </div>
            <a href="tai-khoan.html" role="menuitem">Hồ sơ thành viên</a>
            <a href="tai-khoan.html?panel=orders" role="menuitem">Lịch sử đặt tranh</a>
            <button type="button" class="is-danger" id="header-logout-btn" role="menuitem">Đăng xuất</button>
          </div>
        </div>
      `
      : `
        <a href="tai-khoan.html?tab=login" class="btn btn--outline btn--sm auth-desktop-only">Đăng nhập</a>
        <a href="tai-khoan.html?tab=register" class="btn btn--primary btn--sm auth-desktop-only">Đăng ký</a>
      `;

    const authMobileHtml = currentUser
      ? `
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:8px;">
          <a href="tai-khoan.html" class="btn btn--dark btn--full">Tài khoản: ${currentUser.name}</a>
          <button type="button" id="mobile-logout-btn" class="btn btn--outline btn--full">Đăng xuất</button>
        </div>
      `
      : `
        <div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--border-subtle);display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <a href="tai-khoan.html?tab=login" class="btn btn--outline btn--full">Đăng nhập</a>
          <a href="tai-khoan.html?tab=register" class="btn btn--primary btn--full">Đăng ký</a>
        </div>
      `;

    mount.innerHTML = `
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand" aria-label="Tâm Art Studio — Trang chủ">
            <span class="brand__seal" aria-hidden="true">TÂM</span>
            <span class="brand__text">
              <span class="brand__name">Tâm Art Studio</span>
              <span class="brand__sub">Fanart &amp; Fine Art Prints</span>
            </span>
          </a>

          <nav aria-label="Điều hướng chính">
            <ul class="nav-links">${navHtml}</ul>
          </nav>

          <div class="header-actions">
            <button type="button" class="cart-btn" id="open-cart-btn" aria-label="Mở giỏ đặt tranh">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span>Đặt tranh</span>
              <span class="cart-count" id="header-cart-count">0</span>
            </button>
            ${authDesktopHtml}
            <button type="button" class="mobile-toggle" id="mobile-nav-toggle" aria-label="Mở menu" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-menu" id="mobile-menu" aria-label="Menu di động">
        <ul>${navHtml}</ul>
        ${authMobileHtml}
      </div>

      <div class="drawer-backdrop" id="cart-backdrop"></div>
      <aside class="drawer" id="cart-drawer" aria-label="Danh sách tranh đã chọn">
        <div class="drawer__header">
          <div>
            <h3 style="font-size:1.25rem;">Bộ sưu tập đang chọn</h3>
            <p style="font-size:0.8rem;color:var(--ink-muted);margin:2px 0 0;">Kiểm tra tác phẩm và gửi yêu cầu đặt hàng nhanh</p>
          </div>
          <button type="button" id="close-cart-btn" class="btn btn--outline btn--sm" aria-label="Đóng">Đóng</button>
        </div>
        <div class="drawer__body" id="cart-drawer-body"></div>
        <div class="drawer__footer" id="cart-drawer-footer"></div>
      </aside>
    `;

    // User dropdown & logout bindings
    const pillBtn = document.getElementById("user-pill-btn");
    const dropdown = document.getElementById("user-dropdown");
    if (pillBtn && dropdown) {
      pillBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dropdown.classList.toggle("is-open");
        pillBtn.setAttribute("aria-expanded", String(open));
      });
      document.addEventListener("click", () => {
        dropdown.classList.remove("is-open");
        pillBtn.setAttribute("aria-expanded", "false");
      });
    }

    function handleHeaderLogout() {
      if (AUTH) AUTH.logout();
      showToast("Đã đăng xuất tài khoản.");
      if (activeKey === "account") {
        window.location.href = "tai-khoan.html";
        return;
      }
      renderHeader(activeKey);
      window.dispatchEvent(new CustomEvent("tamart:authchange"));
    }

    const headerLogoutBtn = document.getElementById("header-logout-btn");
    const mobileLogoutBtn = document.getElementById("mobile-logout-btn");
    if (headerLogoutBtn) headerLogoutBtn.addEventListener("click", handleHeaderLogout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", handleHeaderLogout);

    // Mobile toggle
    const toggleBtn = document.getElementById("mobile-nav-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    if (toggleBtn && mobileMenu) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = mobileMenu.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Drawer events
    const openCartBtn = document.getElementById("open-cart-btn");
    const closeCartBtn = document.getElementById("close-cart-btn");
    const backdrop = document.getElementById("cart-backdrop");
    const drawer = document.getElementById("cart-drawer");

    function setDrawerOpen(open) {
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
    }

    openCartBtn.addEventListener("click", () => setDrawerOpen(true));
    closeCartBtn.addEventListener("click", () => setDrawerOpen(false));
    backdrop.addEventListener("click", () => setDrawerOpen(false));

    updateCartUI();
  }

  function updateCartUI() {
    const cart = getCart();
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    const badge = document.getElementById("header-cart-count");
    if (badge) badge.textContent = String(totalQty);

    const body = document.getElementById("cart-drawer-body");
    const footer = document.getElementById("cart-drawer-footer");
    if (!body || !footer) return;

    if (cart.length === 0) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--ink-muted);">
          <p style="font-family:var(--font-serif);font-size:1.15rem;color:var(--ink-primary);margin-bottom:8px;">Chưa có bức tranh nào được chọn</p>
          <p style="font-size:0.88rem;margin-bottom:20px;">Khám phá 5 dòng sản phẩm tranh vẽ Fanart &amp; Fine Art Print độc quyền của Tâm Art Studio.</p>
          <a href="san-pham.html" class="btn btn--primary btn--sm">Xem danh mục sản phẩm</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="drawer-item">
          <img src="${item.image}" alt="${item.title}">
          <div>
            <strong style="display:block;font-size:0.9rem;line-height:1.3;">${item.title}</strong>
            <span style="display:block;font-size:0.78rem;color:var(--ink-muted);margin:3px 0;">${item.variant} × ${item.qty}</span>
            <span style="font-family:var(--font-mono);font-size:0.84rem;color:var(--accent-vermilion);font-weight:600;">${formatVND(item.price * item.qty)}</span>
          </div>
          <button type="button" class="btn btn--outline btn--sm" data-remove-cart="${idx}" aria-label="Xóa">×</button>
        </div>
      `
      )
      .join("");

    body.querySelectorAll("[data-remove-cart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(Number(btn.getAttribute("data-remove-cart")));
      });
    });

    const summaryQuery = encodeURIComponent(
      cart.map((c) => `${c.title} (${c.variant} x${c.qty})`).join("; ")
    );

    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
        <span style="font-size:0.9rem;color:var(--ink-secondary);">Tạm tính (${totalQty} tác phẩm)</span>
        <strong style="font-family:var(--font-mono);font-size:1.15rem;">${formatVND(totalAmount)}</strong>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <a href="lien-he.html?sanpham=${summaryQuery}" class="btn btn--primary btn--full">Gửi yêu cầu đặt tranh ngay</a>
        <button type="button" class="btn btn--outline btn--sm btn--full" id="clear-cart-btn">Xóa toàn bộ danh sách</button>
      </div>
    `;

    const clearBtn = document.getElementById("clear-cart-btn");
    if (clearBtn) clearBtn.addEventListener("click", clearCart);
  }

  /* ==================== PRODUCT CARD BUILDER ==================== */
  function buildProductCard(product) {
    return `
      <article class="product-card" data-category="${product.category}">
        <div class="product-card__mat">
          <span class="product-card__edition">${product.edition}</span>
          <a href="chi-tiet-san-pham.html?id=${product.id}" class="product-card__frame" aria-label="Xem chi tiết ${product.title}">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
          </a>
        </div>
        <div class="product-card__body">
          <div class="product-card__cat">${product.categoryLabel}</div>
          <h3 class="product-card__title">
            <a href="chi-tiet-san-pham.html?id=${product.id}">${product.title}</a>
          </h3>
          <p class="product-card__excerpt">${product.shortDesc}</p>
          <div class="product-card__footer">
            <div class="product-card__price">
              ${product.priceFormatted}
              <small>${product.code} • Sẵn hàng</small>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn--outline btn--sm" data-quick-add="${product.id}" title="Thêm vào giỏ đặt tranh">+ Chọn</button>
              <a href="chi-tiet-san-pham.html?id=${product.id}" class="btn btn--dark btn--sm">Chi tiết</a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function bindQuickAddButtons(root) {
    (root || document).querySelectorAll("[data-quick-add]").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-quick-add");
        addToCart(id);
      });
    });
  }

  /* ==================== NEWS CARD BUILDER ==================== */
  function buildNewsCard(article) {
    const isJob = article.type === "recruitment";
    return `
      <article class="news-card ${isJob ? "news-card--recruitment" : ""}">
        <a href="chi-tiet-tin-tuc.html?id=${article.id}" class="news-card__media">
          <img src="${article.image}" alt="${article.title}" loading="lazy">
        </a>
        <div class="news-card__body">
          <div class="news-card__meta">
            <span class="badge ${isJob ? "badge--recruitment" : "badge--vermilion"}">${article.typeLabel}</span>
            <span>${article.date}</span>
          </div>
          <h3 class="news-card__title">
            <a href="chi-tiet-tin-tuc.html?id=${article.id}">${article.title}</a>
          </h3>
          <p class="news-card__excerpt">${article.excerpt}</p>
          <a href="chi-tiet-tin-tuc.html?id=${article.id}" class="news-card__link">
            ${isJob ? "Xem chi tiết &amp; Ứng tuyển" : "Đọc bài viết"} →
          </a>
        </div>
      </article>
    `;
  }

  /* ==================== SHARED SECTION 1.3: TIN TỨC ==================== */
  function renderNewsSection(mountId, options = {}) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    const limit = options.limit || 3;
    const items = DATA.articles.slice(0, limit);
    // Ensure recruitment post is always visible in 3-card preview? Wait: show latest 2 news + 1 recruitment or first 3
    const previewItems =
      limit === 3
        ? [DATA.articles[0], DATA.articles[1], DATA.articles[4]]
        : items;

    mount.innerHTML = `
      <section class="section ${options.stone ? "section--stone" : ""}">
        <div class="container">
          <div class="section-header">
            <div class="section-header__copy">
              <div class="eyebrow">1.3 Tin tức &amp; Tuyển dụng</div>
              <h2 class="section-title">Chuyện từ xưởng vẽ &amp; Cơ hội đồng hành</h2>
              <p class="section-desc">Cập nhật triển lãm fanart mới nhất, bí quyết bảo quản tranh Fine Art và cơ hội nghề nghiệp dành cho họa sĩ minh họa.</p>
            </div>
            <a href="tin-tuc.html" class="btn btn--outline">Xem tất cả 5 bài viết →</a>
          </div>
          <div class="news-grid">
            ${previewItems.map(buildNewsCard).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ==================== SHARED SECTION 1.4: K/H NÓI VỀ CHÚNG TÔI ==================== */
  function renderTestimonialsSection(mountId, options = {}) {
    const mount = document.getElementById(mountId);
    if (!mount) return;
    const dark = options.dark !== false;

    mount.innerHTML = `
      <section class="section ${dark ? "section--ink" : "section--stone"}">
        <div class="container">
          <div class="section-header">
            <div class="section-header__copy">
              <div class="eyebrow">1.4 Khách hàng nói về chúng tôi</div>
              <h2 class="section-title">Cảm nhận từ cộng đồng sưu tầm Fanart</h2>
              <p class="section-desc">Hơn 2.400 bức tranh Fine Art và đơn đặt vẽ Commission đã đến tay người yêu hội họa trên khắp Việt Nam.</p>
            </div>
            <a href="lien-he.html" class="btn ${dark ? "btn--outline-light" : "btn--outline"}">Đặt tranh ngay hôm nay</a>
          </div>
          <div class="testimonials-grid">
            ${DATA.testimonials
              .map(
                (t) => `
              <article class="testimonial-card">
                <div class="testimonial-card__stars" aria-label="Đánh giá 5 trên 5 sao">★★★★★</div>
                <p class="testimonial-card__quote">“${t.quote}”</p>
                <div class="testimonial-card__author">
                  <div class="testimonial-avatar" aria-hidden="true">${t.initials}</div>
                  <div>
                    <div class="testimonial-author__name">${t.name}</div>
                    <div class="testimonial-author__meta">${t.role}</div>
                    <div class="testimonial-author__meta" style="margin-top:2px;opacity:0.85;">${t.artwork}</div>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ==================== SHARED SECTION 1.5: ĐỐI TÁC CỦA CHÚNG TÔI ==================== */
  function renderPartnersSection(mountId) {
    const mount = document.getElementById(mountId);
    if (!mount) return;

    mount.innerHTML = `
      <section class="section section--compact section--stone">
        <div class="container">
          <div class="section-header" style="margin-bottom:30px;">
            <div class="section-header__copy">
              <div class="eyebrow">1.5 Đối tác của chúng tôi</div>
              <h2 class="section-title" style="font-size:clamp(1.6rem,2.6vw,2.15rem);">Đồng hành cùng những thương hiệu mỹ thuật hàng đầu</h2>
            </div>
          </div>
          <div class="partners-grid">
            ${DATA.partners
              .map(
                (p) => `
              <div class="partner-tile">
                <div class="partner-tile__mark">${p.name}</div>
                <div class="partner-tile__role">${p.role}</div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ==================== SHARED SECTION 1.6: FOOTER ==================== */
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const c = DATA.company;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand">
                <span class="brand__seal" aria-hidden="true">TÂM</span>
                <span class="brand__text">
                  <span class="brand__name" style="color:#F7F4EE;">${c.name}</span>
                  <span class="brand__sub" style="color:#B6B0BF;">Fanart &amp; Fine Art Prints</span>
                </span>
              </a>
              <p>${c.legalName} — Xưởng sáng tác tranh vẽ Fanart, in ấn Giclée chuẩn bảo tàng và nhận vẽ Commission theo yêu cầu từ năm ${c.founded}.</p>
            </div>

            <div class="footer-col">
              <h4>Cấu trúc trang</h4>
              <ul class="footer-links">
                <li><a href="index.html">Trang Chủ</a></li>
                <li><a href="gioi-thieu.html">Giới thiệu doanh nghiệp</a></li>
                <li><a href="san-pham.html">Sản phẩm (5 tác phẩm)</a></li>
                <li><a href="tin-tuc.html">Tin tức &amp; Tuyển dụng</a></li>
                <li><a href="lien-he.html">Liên hệ &amp; Bản đồ</a></li>
                <li><a href="tai-khoan.html">Đăng nhập / Đăng ký</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Danh mục tranh</h4>
              <ul class="footer-links">
                <li><a href="san-pham.html?cat=anime">Tranh Fanart Anime</a></li>
                <li><a href="san-pham.html?cat=game">Tranh Fanart Game</a></li>
                <li><a href="san-pham.html?cat=watercolor">Tranh Màu Nước Thủ Công</a></li>
                <li><a href="san-pham.html?cat=commission">Chibi &amp; Commission</a></li>
                <li><a href="chi-tiet-tin-tuc.html?id=td-01">Tuyển dụng Họa sĩ</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Thông tin liên hệ</h4>
              <ul class="footer-links">
                <li><strong>Địa chỉ:</strong> ${c.address}</li>
                <li><strong>Điện thoại:</strong> <a href="${c.hotlineHref}">${c.phone}</a></li>
                <li><strong>Email:</strong> <a href="mailto:${c.email}">${c.email}</a></li>
                <li><strong>Giờ mở cửa:</strong> ${c.hours}</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 ${c.legalName}. Bảo lưu mọi quyền.</span>
            <span>Thiết kế chuẩn cấu trúc 5 trang &amp; KPIs • Sẵn sàng triển khai GitHub Pages</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* ==================== EXPORT API ==================== */
  window.TamArtUI = {
    formatVND,
    renderHeader,
    renderFooter,
    renderNewsSection,
    renderTestimonialsSection,
    renderPartnersSection,
    buildProductCard,
    buildNewsCard,
    bindQuickAddButtons,
    addToCart,
    showToast
  };
})();

