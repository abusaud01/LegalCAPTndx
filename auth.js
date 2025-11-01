document.addEventListener('DOMContentLoaded', () => {
    // --- الإعدادات (العنوان الصحيح والمؤكد) ---
    const SUPABASE_URL = 'https://ohqkoyzmphwmnntrprzn.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ocWtveXptcGh3bW5tdHJwcnpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDk2NjAsImV4cCI6MjA3NzU4NTY2MH0.eafNJPC2E2SBlGjoVa6nsNMNjaEACZT_5xeY6tABmc4';
    const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY );

    // --- نافذة التنبيه المخصصة ---
    const customAlert = document.getElementById('custom-alert');
    const alertMessage = document.getElementById('alert-message');
    
    document.getElementById('alert-close').addEventListener('click', () => {
        customAlert.classList.remove('flex');
    });

    function showAlert(message) {
        alertMessage.textContent = message;
        customAlert.classList.add('flex');
    }

    // --- منطق التبويبات ---
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabContents = document.querySelectorAll('.tab-content');
    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const tabId = link.dataset.tab;
            tabLinks.forEach(l => l.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            link.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // --- عناصر النماذج ---
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const userTypeSelect = document.getElementById('register-user-type');
    const licenseFirmContainer = document.getElementById('license-firm-container');
    const licenseLawyerContainer = document.getElementById('license-lawyer-container');
    const termsCheckbox = document.getElementById('terms-checkbox');

    // --- إظهار وإخفاء خانات التراخيص ---
    if(userTypeSelect) {
        userTypeSelect.addEventListener('change', (e) => {
            const userType = e.target.value;
            licenseFirmContainer.classList.add('hidden');
            licenseLawyerContainer.classList.add('hidden');
            
            if (userType === 'law_firm' || userType === 'law_institution') {
                licenseFirmContainer.classList.remove('hidden');
            } else if (userType === 'lawyer') {
                licenseLawyerContainer.classList.remove('hidden');
            }
        });
    }

    // --- معالج تسجيل الدخول ---
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = loginForm.querySelector('#login-email').value;
            const password = loginForm.querySelector('#login-password').value;
            
            const { data, error } = await _supabase.auth.signInWithPassword({
                email: email,
                password: password,
            });

            if (error) {
                showAlert('فشل تسجيل الدخول: ' + error.message);
            } else if (data.user) {
                window.location.href = 'dashboard.html';
            } else {
                showAlert('حدث خطأ غير متوقع.');
            }
        });
    }

    // --- معالج إنشاء الحساب ---
    if(registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (!termsCheckbox.checked) {
                showAlert('يجب الموافقة على الشروط والخصوصية أولاً.');
                return;
            }
            const name = registerForm.querySelector('#register-name').value;
            const email = registerForm.querySelector('#register-email').value;
            const phone = registerForm.querySelector('#register-phone').value;
            const password = registerForm.querySelector('#register-password').value;
            
            const { data, error } = await _supabase.auth.signUp({
                email: email,
                password: password,
                phone: phone,
                options: {
                    data: {
                        full_name: name,
                        user_type: registerForm.querySelector('#register-user-type').value,
                        specialization: registerForm.querySelector('#register-specialization').value,
                        license_firm: registerForm.querySelector('#register-license-firm').value,
                        license_lawyer: registerForm.querySelector('#register-license-lawyer').value,
                    }
                }
            });

            if (error) {
                showAlert('فشل التسجيل: ' + error.message);
            } else {
                showAlert('تم التسجيل بنجاح! يرجى التحقق من بريدك الإلكتروني لتفعيل الحساب.');
            }
        });
    }
});
