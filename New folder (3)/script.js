const translations = {
  fa: {
    brand: "استایل شیک گالری",
    tagline: "فروشگاه حرفه‌ای لباس",
    home: "خانه",
    profile: "صفحه شخصی",
    tshirt: "تیشرت",
    pants: "شلوار",
    set: "ست تیشرت شلوار",
    couple: "ست کاپلی",
    cart: "سبد خرید",
    poll: "نظرسنجی",
    heroTitle: "استایل شیک گالری",
    heroText: "مجموعه‌ای حرفه‌ای از لباس‌های شیک با طراحی مدرن و دسترسی سریع.",
    shopNow: "مشاهده محصولات",
    viewCart: "رفتن به سبد خرید",
    featured: "ویژه امروز",
    featuredText: "به‌روزرسانی سریع محصولات، نمایش عکس، و تجربه خرید حرفه‌ای.",
    uploadImg: "تغییر عکس",
    addToCart: "افزودن به سبد خرید",
    total: "مجموع:",
    clearCart: "خالی کردن سبد",
    pollQuestion: "کدام دسته را بیشتر دوست دارید؟",
    submitVote: "ثبت نظر",
    name: "نام فروشگاه:",
    support: "پشتیبانی:",
    delivery: "ارسال:"
  },
  en: {
    brand: "Style Chic Gallery",
    tagline: "Professional clothing store",
    home: "Home",
    profile: "Profile",
    tshirt: "T-Shirts",
    pants: "Pants",
    set: "T-Shirt & Pants Set",
    couple: "Couple Set",
    cart: "Cart",
    poll: "Poll",
    heroTitle: "Style Chic Gallery",
    heroText: "A professional clothing collection with modern design and fast access.",
    shopNow: "View Products",
    viewCart: "Go to Cart",
    featured: "Featured Today",
    featuredText: "Fast product updates, image display, and a professional shopping experience.",
    uploadImg: "Change Image",
    addToCart: "Add to Cart",
    total: "Total:",
    clearCart: "Clear Cart",
    pollQuestion: "Which category do you like most?",
    submitVote: "Submit Vote",
    name: "Store Name:",
    support: "Support:",
    delivery: "Delivery:"
  },
  tr: {
    brand: "Şık Stil Galeri",
    tagline: "Profesyonel giyim mağazası",
    home: "Ana Sayfa",
    profile: "Profil",
    tshirt: "Tişört",
    pants: "Pantolon",
    set: "Tişört Pantolon Takımı",
    couple: "Çift Takımı",
    cart: "Sepet",
    poll: "Anket",
    heroTitle: "Şık Stil Galeri",
    heroText: "Modern tasarım ve hızlı erişim ile profesyonel giyim koleksiyonu.",
    shopNow: "Ürünleri Gör",
    viewCart: "Sepete Git",
    featured: "Bugünün Öne Çıkanı",
    featuredText: "Hızlı ürün güncellemeleri, görsel gösterimi ve profesyonel alışveriş deneyimi.",
    uploadImg: "Resmi Değiştir",
    addToCart: "Sepete Ekle",
    total: "Toplam:",
    clearCart: "Sepeti Temizle",
    pollQuestion: "En çok hangi kategoriyi seviyorsunuz?",
    submitVote: "Oyu Gönder",
    name: "Mağaza Adı:",
    support: "Destek:",
    delivery: "Teslimat:"
  }
};

let currentLang = "fa";
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function applyLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang === "fa" ? "fa" : lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  renderCart();
}

function previewImage(event, imgId){
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    document.getElementById(imgId).src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart(){
  const cartItems = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");
  const labels = {
    fa: ["حذف", "تومان"],
    en: ["Remove", "Toman"],
    tr: ["Sil", "Toman"]
  };

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div>
        <strong>${item.name}</strong><br>
        <small>${item.price.toLocaleString()} ${labels[currentLang][1]}</small>
      </div>
      <button class="btn danger" onclick="removeFromCart(${index})">${labels[currentLang][0]}</button>
    `;
    cartItems.appendChild(div);
  });

  totalEl.textContent = total.toLocaleString();
  saveCart();
}

function removeFromCart(index){
  cart.splice(index, 1);
  renderCart();
}

document.querySelectorAll(".lang-btn").forEach(btn => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    cart.push({
      name: btn.dataset.name,
      price: Number(btn.dataset.price)
    });
    renderCart();
  });
});

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.getElementById("poll-form").addEventListener("submit", e => {
  e.preventDefault();
  const selected = document.querySelector('input[name="vote"]:checked');
  document.getElementById("poll-result").textContent = selected
    ? `✅ ${selected.value} ثبت شد.`
    : "لطفاً یک گزینه را انتخاب کنید.";
});

applyLanguage("fa");
renderCart();
window.removeFromCart = removeFromCart;
window.previewImage = previewImage;