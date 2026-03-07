console.log("Ahmadi Parts Website Loaded");

// اضافه کردن تاریخ شمسی به فوتر (اختیاری)
const footer = document.querySelector('footer');
const year = new Date().getFullYear();
footer.innerHTML = `© Ahmadi Parts - تمامی حقوق محفوظ است (${year})`;
