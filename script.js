// =====================================================
// ترجمات متعددة اللغات
// =====================================================
const translations = {
    ar: {
        loginTitle: 'تسجيل الدخول',
        nameLabel: 'الاسم',
        birthdateLabel: 'تاريخ الميلاد',
        loginBtn: 'دخول',
        dashboardTitle: 'حاسبة صحة المرأة',
        logoutBtn: 'خروج',
        cycleTitle: 'حساب الدورة الشهرية',
        ddrLabel: 'تاريخ أول يوم من آخر دورة (DDR)',
        cycleLengthLabel: 'طول الدورة (بالأيام)',
        calculateBtn: 'احسب',
        pregnancyTitle: 'حساب عمر الحمل (طريقة نايجل)',
        lmpLabel: 'تاريخ أول يوم من آخر دورة',
        pregnancyWarning: '⚠️ تاريخ الولادة تقريبي وقد يختلف من امرأة لأخرى',
        notesTitle: 'ملاحظاتك الشخصية',
        notesPlaceholder: 'أضف ملاحظاتك، أعراضك، أو مواعيدك الطبية هنا...',
        nextPeriod: 'تاريخ الدورة القادمة',
        ovulationDay: 'يوم التبويض',
        fertilityWindow: 'فترة الخصوبة',
        from: 'من',
        to: 'إلى',
        pregnancyAge: 'عمر الحمل',
        dueDate: 'تاريخ الولادة التقريبي',
        weeks: 'أسبوع',
        days: 'يوم',
        motivations: [
            'جسمك ذكي… استمعي له 💕',
            'أنتِ قوية وقادرة 🌸',
            'صحتك أولويتك 🤍',
            'كوني لطيفة مع نفسك 🌺',
            'أنتِ تستحقين الأفضل 💖',
            'اعتني بنفسك أولاً 🌹'
        ]
    },
    en: {
        loginTitle: 'Login',
        nameLabel: 'Name',
        birthdateLabel: 'Date of Birth',
        loginBtn: 'Login',
        dashboardTitle: "Women's Health Calculator",
        logoutBtn: 'Logout',
        cycleTitle: 'Menstrual Cycle Calculator',
        ddrLabel: 'First day of last period (LMP)',
        cycleLengthLabel: 'Cycle length (in days)',
        calculateBtn: 'Calculate',
        pregnancyTitle: "Pregnancy Age Calculator (Naegele's Rule)",
        lmpLabel: 'First day of last period',
        pregnancyWarning: '⚠️ Due date is approximate and may vary from woman to woman',
        notesTitle: 'Your Personal Notes',
        notesPlaceholder: 'Add your notes, symptoms, or medical appointments here...',
        nextPeriod: 'Next Period Date',
        ovulationDay: 'Ovulation Day',
        fertilityWindow: 'Fertility Window',
        from: 'From',
        to: 'To',
        pregnancyAge: 'Pregnancy Age',
        dueDate: 'Estimated Due Date',
        weeks: 'weeks',
        days: 'days',
        motivations: [
            'Your body is wise… listen to it 💕',
            'You are strong and capable 🌸',
            'Your health is your priority 🤍',
            'Be kind to yourself 🌺',
            'You deserve the best 💖',
            'Take care of yourself first 🌹'
        ]
    },
    fr: {
        loginTitle: 'Connexion',
        nameLabel: 'Nom',
        birthdateLabel: 'Date de naissance',
        loginBtn: 'Se connecter',
        dashboardTitle: 'Calculateur de Santé Féminine',
        logoutBtn: 'Déconnexion',
        cycleTitle: 'Calcul du Cycle Menstruel',
        ddrLabel: 'Date des dernières règles (DDR)',
        cycleLengthLabel: 'Durée du cycle (en jours)',
        calculateBtn: 'Calculer',
        pregnancyTitle: 'Calcul de l\'Âge de Grossesse (Règle de Naegele)',
        lmpLabel: 'Date des dernières règles',
        pregnancyWarning: '⚠️ La date d\'accouchement est approximative et peut varier d\'une femme à l\'autre',
        notesTitle: 'Vos Notes Personnelles',
        notesPlaceholder: 'Ajoutez vos notes, symptômes ou rendez-vous médicaux ici...',
        nextPeriod: 'Date des Prochaines Règles',
        ovulationDay: 'Jour d\'Ovulation',
        fertilityWindow: 'Période de Fertilité',
        from: 'Du',
        to: 'Au',
        pregnancyAge: 'Âge de Grossesse',
        dueDate: 'Date d\'Accouchement Estimée',
        weeks: 'semaines',
        days: 'jours',
        motivations: [
            'Votre corps est intelligent… écoutez-le 💕',
            'Vous êtes forte et capable 🌸',
            'Votre santé est votre priorité 🤍',
            'Soyez douce avec vous-même 🌺',
            'Vous méritez le meilleur 💖',
            'Prenez soin de vous d\'abord 🌹'
        ]
    }
};

// =====================================================
// متغيرات عامة
// =====================================================
let currentLang = localStorage.getItem('language') || 'ar';
let userData = JSON.parse(localStorage.getItem('userData')) || null;

// =====================================================
// تهيئة الموقع عند التحميل
// =====================================================
document.addEventListener('DOMContentLoaded', function() {
    // تحقق من حالة المستخدم
    if (userData) {
        showScreen('dashboardScreen');
        initDashboard();
    } else if (currentLang) {
        showScreen('loginScreen');
        updateLanguage();
    } else {
        showScreen('languageScreen');
    }
    
    // تحميل الملاحظات المحفوظة
    loadNotes();
    
    // إضافة مستمعين للأحداث
    addEventListeners();
});

// =====================================================
// اختيار اللغة
// =====================================================
function selectLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // تحديث اتجاه الصفحة
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
    }
    
    updateLanguage();
    showScreen('loginScreen');
}

// =====================================================
// تحديث النصوص حسب اللغة
// =====================================================
function updateLanguage() {
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[currentLang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[currentLang][key];
            } else {
                el.textContent = translations[currentLang][key];
            }
        }
    });
}

// =====================================================
// التنقل بين الشاشات
// =====================================================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// =====================================================
// إضافة مستمعي الأحداث
// =====================================================
function addEventListeners() {
    // نموذج تسجيل الدخول
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('userName').value;
        const birthdate = document.getElementById('userBirthdate').value;
        
        userData = { name, birthdate };
        localStorage.setItem('userData', JSON.stringify(userData));
        
        showScreen('dashboardScreen');
        initDashboard();
    });
    
    // نموذج الدورة الشهرية
    document.getElementById('cycleForm').addEventListener('submit', function(e) {
        e.preventDefault();
        calculateCycle();
    });
    
    // نموذج الحمل
    document.getElementById('pregnancyForm').addEventListener('submit', function(e) {
        e.preventDefault();
        calculatePregnancy();
    });
    
    // حفظ الملاحظات تلقائياً
    document.getElementById('personalNotes').addEventListener('input', function() {
        localStorage.setItem('personalNotes', this.value);
    });
}

// =====================================================
// تهيئة لوحة التحكم
// =====================================================
function initDashboard() {
    updateClock();
    setInterval(updateClock, 1000);
    updateDates();
    showMotivation();
    setInterval(showMotivation, 10000); // تغيير كل 10 ثواني
}

// =====================================================
// تحديث الساعة
// =====================================================
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}

// =====================================================
// تحديث التواريخ (ميلادي وهجري)
// =====================================================
function updateDates() {
    const now = new Date();
    
    // التاريخ الميلادي
    const gregorianOptions = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        weekday: 'long'
    };
    const gregorian = now.toLocaleDateString(currentLang === 'ar' ? 'ar-TN' : currentLang === 'fr' ? 'fr-FR' : 'en-US', gregorianOptions);
    document.getElementById('gregorianDate').textContent = gregorian;
    
    // التاريخ الهجري
    try {
        const islamicOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            calendar: 'islamic'
        };
        const islamic = now.toLocaleDateString('ar-TN-u-ca-islamic', islamicOptions);
        document.getElementById('islamicDate').textContent = islamic;
    } catch (e) {
        // احتياطي إذا فشل التحويل
        document.getElementById('islamicDate').textContent = 'التاريخ الهجري';
    }
}

// =====================================================
// عرض جملة تحفيزية عشوائية
// =====================================================
function showMotivation() {
    const motivations = translations[currentLang].motivations;
    const randomIndex = Math.floor(Math.random() * motivations.length);
    document.getElementById('motivationText').textContent = motivations[randomIndex];
}

// =====================================================
// حساب الدورة الشهرية
// =====================================================
function calculateCycle() {
    const ddrDate = new Date(document.getElementById('ddrDate').value);
    const cycleLength = parseInt(document.getElementById('cycleLength').value);
    
    if (!ddrDate || !cycleLength) {
        alert('الرجاء إدخال جميع البيانات');
        return;
    }
    
    // حساب الدورة القادمة
    const nextPeriod = new Date(ddrDate);
    nextPeriod.setDate(nextPeriod.getDate() + cycleLength);
    
    // حساب يوم التبويض
    const ovulationDay = new Date(ddrDate);
    ovulationDay.setDate(ovulationDay.getDate() + (cycleLength - 14));
    
    // حساب فترة الخصوبة (3 أيام قبل و 3 أيام بعد)
    const fertilityStart = new Date(ovulationDay);
    fertilityStart.setDate(fertilityStart.getDate() - 3);
    
    const fertilityEnd = new Date(ovulationDay);
    fertilityEnd.setDate(fertilityEnd.getDate() + 3);
    
    // إنشاء مصفوفة أيام الخصوبة
    const fertilityDates = [];
    for (let d = new Date(fertilityStart); d <= fertilityEnd; d.setDate(d.getDate() + 1)) {
        fertilityDates.push(formatDate(new Date(d)));
    }
    
    // عرض النتائج
    const resultsHTML = `
        <div class="result-item">
            <div class="result-label">${translations[currentLang].nextPeriod}:</div>
            <div class="result-value">${formatDate(nextPeriod)}</div>
        </div>
        <div class="result-item">
            <div class="result-label">${translations[currentLang].ovulationDay}:</div>
            <div class="result-value">${formatDate(ovulationDay)}</div>
        </div>
        <div class="fertility-window">
            <div class="result-label">${translations[currentLang].fertilityWindow}:</div>
            <div class="result-value">${translations[currentLang].from} ${formatDate(fertilityStart)} ${translations[currentLang].to} ${formatDate(fertilityEnd)}</div>
            <div class="fertility-dates">
                ${fertilityDates.map(date => `<span class="fertility-date">${date}</span>`).join('')}
            </div>
        </div>
    `;
    
    document.getElementById('cycleResults').innerHTML = resultsHTML;
}

// =====================================================
// حساب عمر الحمل (طريقة نايجل)
// =====================================================
function calculatePregnancy() {
    const lmpDate = new Date(document.getElementById('lmpDate').value);
    
    if (!lmpDate) {
        alert('الرجاء إدخال التاريخ');
        return;
    }
    
    // حساب تاريخ الولادة المتوقع (طريقة نايجل)
    // LMP + 7 أيام - 3 أشهر + سنة
    const dueDate = new Date(lmpDate);
    dueDate.setDate(dueDate.getDate() + 7);
    dueDate.setMonth(dueDate.getMonth() - 3);
    dueDate.setFullYear(dueDate.getFullYear() + 1);
    
    // حساب عمر الحمل الحالي
    const today = new Date();
    const diffTime = Math.abs(today - lmpDate);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    
    // عرض النتائج
    const resultsHTML = `
        <div class="result-item">
            <div class="result-label">${translations[currentLang].pregnancyAge}:</div>
            <div class="result-value">${weeks} ${translations[currentLang].weeks} ${translations[currentLang].days > 0 ? `+ ${days} ${translations[currentLang].days}` : ''}</div>
        </div>
        <div class="result-item">
            <div class="result-label">${translations[currentLang].dueDate}:</div>
            <div class="result-value">${formatDate(dueDate)}</div>
        </div>
    `;
    
    document.getElementById('pregnancyResults').innerHTML = resultsHTML;
}

// =====================================================
// تنسيق التاريخ
// =====================================================
function formatDate(date) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString(
        currentLang === 'ar' ? 'ar-TN' : currentLang === 'fr' ? 'fr-FR' : 'en-US', 
        options
    );
}

// =====================================================
// تحميل الملاحظات المحفوظة
// =====================================================
function loadNotes() {
    const notes = localStorage.getItem('personalNotes');
    if (notes) {
        document.getElementById('personalNotes').value = notes;
    }
}

// =====================================================
// تسجيل الخروج
// =====================================================
function logout() {
    if (confirm(currentLang === 'ar' ? 'هل تريد تسجيل الخروج؟' : currentLang === 'fr' ? 'Voulez-vous vous déconnecter?' : 'Do you want to logout?')) {
        localStorage.removeItem('userData');
        userData = null;
        showScreen('loginScreen');
    }
}