/* ==========================================================================
   TÂM ART STUDIO — Client-side Authentication & Member Account Store
   - Supports Đăng ký, Đăng nhập, Đăng xuất, Cập nhật hồ sơ, Đổi mật khẩu
   - Records submitted orders/inquiries per logged-in user
   - Pre-seeds 1 demo member account for instant testing
   ========================================================================== */

(function () {
  const USERS_KEY = "tam_art_users_v1";
  const SESSION_KEY = "tam_art_session_v1";
  const ORDERS_KEY = "tam_art_orders_v1";

  // Simple deterministic SHA-256 helper with graceful fallback
  async function hashPassword(plain) {
    try {
      if (window.crypto && window.crypto.subtle) {
        const enc = new TextEncoder().encode("tam-art-salt::" + plain);
        const buf = await window.crypto.subtle.digest("SHA-256", enc);
        return Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
    } catch {
      // fallback below
    }
    let h = 2166136261;
    const s = "tam-art-salt::" + plain;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return "fnv_" + (h >>> 0).toString(16);
  }

  function getInitials(name) {
    const parts = (name || "KH").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getUsers() {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getAllOrders() {
    try {
      return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveAllOrders(orders) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  async function ensureDemoAccount() {
    const users = getUsers();
    const demoEmail = "khachhang@tamartstudio.vn";
    if (!users.some((u) => u.email === demoEmail)) {
      const passwordHash = await hashPassword("123456");
      users.push({
        id: "usr_demo_01",
        name: "Nguyễn Minh Anh",
        email: demoEmail,
        phone: "0912 345 678",
        address: "42 Lý Tự Trọng, Quận 1, TP. Hồ Chí Minh",
        tier: "Thành viên Bạc • Tâm Art Club",
        createdAt: "15/10/2026",
        passwordHash
      });
      saveUsers(users);
    }

    const orders = getAllOrders();
    if (!orders.some((o) => o.email === demoEmail)) {
      orders.unshift({
        id: "DH-261108",
        email: demoEmail,
        date: "08/11/2026",
        topic: "Đặt mua tranh in Fanart / Fine Art có sẵn",
        summary: "Kiếm Sĩ Hoa Anh Đào — Sakura Ronin (Bản in A3 + Khung gỗ sồi tự nhiên)",
        status: "Đã xác nhận"
      });
      saveAllOrders(orders);
    }
  }

  function getSession() {
    try {
      const raw =
        localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function getCurrentUser() {
    const sess = getSession();
    if (!sess || !sess.email) return null;
    const users = getUsers();
    return users.find((u) => u.email === sess.email) || null;
  }

  function setSession(user, remember = true) {
    const payload = JSON.stringify({
      id: user.id,
      email: user.email,
      loginAt: new Date().toISOString()
    });
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    if (remember) {
      localStorage.setItem(SESSION_KEY, payload);
    } else {
      sessionStorage.setItem(SESSION_KEY, payload);
    }
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  async function register({ name, email, phone, password }) {
    await ensureDemoAccount();
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || cleanName.length < 2) {
      return { ok: false, error: "Vui lòng nhập Họ và tên hợp lệ (ít nhất 2 ký tự)." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: "Địa chỉ Email chưa đúng định dạng." };
    }
    const phoneDigits = cleanPhone.replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      return { ok: false, error: "Số điện thoại cần gồm 9 đến 11 chữ số hợp lệ." };
    }
    if (!password || password.length < 6) {
      return { ok: false, error: "Mật khẩu phải có ít nhất 6 ký tự." };
    }

    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return {
        ok: false,
        error: "Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập."
      };
    }

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    const passwordHash = await hashPassword(password);
    const newUser = {
      id: "usr_" + Date.now(),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      address: "",
      tier: "Thành viên Mới • Tâm Art Club",
      createdAt: dateStr,
      passwordHash
    };

    users.push(newUser);
    saveUsers(users);
    setSession(newUser, true);
    return { ok: true, user: newUser };
  }

  async function login({ email, password, remember = true }) {
    await ensureDemoAccount();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: "Vui lòng nhập đầy đủ Email và Mật khẩu." };
    }
    const users = getUsers();
    const user = users.find((u) => u.email === cleanEmail);
    if (!user) {
      return {
        ok: false,
        error: "Không tìm thấy tài khoản với Email này. Bạn có thể đăng ký mới hoặc dùng tài khoản Demo."
      };
    }
    const hash = await hashPassword(password);
    if (user.passwordHash !== hash) {
      return { ok: false, error: "Mật khẩu chưa chính xác. Vui lòng thử lại." };
    }
    setSession(user, remember);
    return { ok: true, user };
  }

  function updateProfile({ name, phone, address }) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: "Phiên đăng nhập đã hết hạn." };
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === current.email);
    if (idx === -1) return { ok: false, error: "Không tìm thấy hồ sơ người dùng." };

    users[idx].name = (name || "").trim() || users[idx].name;
    users[idx].phone = (phone || "").trim() || users[idx].phone;
    users[idx].address = (address || "").trim();
    saveUsers(users);
    return { ok: true, user: users[idx] };
  }

  async function changePassword({ oldPassword, newPassword }) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: "Vui lòng đăng nhập lại." };
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, error: "Mật khẩu mới phải có ít nhất 6 ký tự." };
    }
    const oldHash = await hashPassword(oldPassword);
    if (current.passwordHash !== oldHash) {
      return { ok: false, error: "Mật khẩu hiện tại không đúng." };
    }
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === current.email);
    users[idx].passwordHash = await hashPassword(newPassword);
    saveUsers(users);
    return { ok: true };
  }

  function addOrderRecord({ topic, summary }) {
    const current = getCurrentUser();
    if (!current) return null;
    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;
    const record = {
      id: "DH-" + String(Date.now()).slice(-6),
      email: current.email,
      date: dateStr,
      topic: topic || "Yêu cầu đặt tranh / tư vấn",
      summary: (summary || "").trim().slice(0, 220),
      status: "Đang tiếp nhận"
    };
    const orders = getAllOrders();
    orders.unshift(record);
    saveAllOrders(orders);
    return record;
  }

  function getUserOrders() {
    const current = getCurrentUser();
    if (!current) return [];
    return getAllOrders().filter((o) => o.email === current.email);
  }

  // Initialize demo account eagerly
  ensureDemoAccount();

  window.TamArtAuth = {
    ensureDemoAccount,
    getCurrentUser,
    getInitials,
    register,
    login,
    logout,
    updateProfile,
    changePassword,
    addOrderRecord,
    getUserOrders
  };
})();
