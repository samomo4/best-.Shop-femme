function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');
}

function changeLanguage(lang) {
  alert('تم تغيير اللغة إلى: ' + (lang === 'ar' ? 'العربية' : 'English'));
}

function buyNow(product, price) {
  alert(`تمت إضافة \"${product}\" إلى السلة. المبلغ: ${price} دج`);
  // يمكنك لاحقًا ربط هذه العملية بقاعدة بيانات أو التخزين المحلي
}

function openSettings() {
  alert('إعدادات قيد التطوير...');
}

