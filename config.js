/* ============================================================
   الجمعية هوم — كل حاجة بتتغير من هنا (مكان واحد)
   ============================================================ */
window.MOUNA_CONFIG = {
  // وضع تجريبي: لما يبقى true بيظهر شريط فوق المتجر وكل أوردر بيتسجل معلّم «تجريبي».
  // خليها false أول ما الأسعار والمخزون يبقوا حقيقيين.
  demoMode: true,
  brand: {
    name: "الجمعية",
    sub: "هوم",
    nameEn: "Algam3ya Home",
    domain: "algam3yahome.com",
    tagline: "بقالة البيت على بابك",
    city: "المحلة الكبرى",
    promise: "توصيل لحد باب البيت في المحلة الكبرى",
    // رقم المتجر — سايبه فاضي لحد ما يبقى في رقم منفصل للمتجر (الأزرار بتختفي لوحده)
    whatsapp: "",
    phone: "",
    freeDeliveryOver: 300,
    deliveryFee: 25
  },
  // رابط الخلفية (Google Apps Script Web App). سايبه فاضي = الموقع هيشتغل بالبيانات المدمجة
  api: { url: "https://script.google.com/macros/s/AKfycbxrEKKDzl6WgB8iXpb4pIWkk8b2TVBx-5Yft62I0rWS9Ps9AVNFA_Yz9JnsC0r8n4r7/exec" },
  // لوحة الإدارة: كلمة السر بتتحقق عند السيرفر (Apps Script) — مفيش أي سر متخزن في الملف ده.
  // لتغيير كلمة السر: غيّر ADMIN_HASH جوه سكربت الشيت.
  admin: {}
};
