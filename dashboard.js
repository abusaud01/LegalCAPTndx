document.addEventListener('DOMContentLoaded', async () => {
    // --- إعدادات Supabase ---
    const SUPABASE_URL = 'https://ohqkoyzmphwmnntrprzn.supabase.co';
    const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9ocWtveXptcGh3bW5tdHJwcnpuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIwMDk2NjAsImV4cCI6MjA3NzU4NTY2MH0.eafNJPC2E2SBlGjoVa6nsNMNjaEACZT_5xeY6tABmc4';
    const _supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY );

    // --- عناصر الصفحة ---
    const welcomeMessage = document.getElementById('welcome-message');
    const logoutButton = document.getElementById('logout-button');

    // --- حماية الصفحة وجلب بيانات المستخدم ---
    const { data: { session } } = await _supabase.auth.getSession();
    if (session) {
        const user = session.user;
        const fullName = user.user_metadata.full_name || user.email;
        welcomeMessage.textContent = `مرحباً، ${fullName}`;
    } else {
        window.location.href = 'signup.html';
    }

    // --- معالج تسجيل الخروج ---
    logoutButton.addEventListener('click', async () => {
        await _supabase.auth.signOut();
        window.location.href = 'signup.html';
    });
});
