 // 1. استدعاء القيم من بيئة Vercel (Environment Variables)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY || process.env.SUPABASE_KEY;

// 2. التحقق من أن المفاتيح وصلت بنجاح
if (!supabaseUrl || !supabaseKey) {
    console.error("⚠️ تنبيه: مفاتيح الاتصال غير موجودة. تأكدي من إعدادات Environment Variables في Vercel.");
}

// 3. إنشاء عميل Supabase (هذا السطر هو الأهم للربط)
const supabase = supabasejs.createClient(supabaseUrl, supabaseKey);

// ... بعد هذا السطر يكمل باقي كود الـ nano.js الخاص بكِ (مثل دالة login أو fetch data)
 
 function toggleModal(show) {
            document.getElementById('policyModal').style.display = show ? 'block' : 'none';
        }

        window.onclick = function(event) {
            if (event.target == document.getElementById('policyModal')) toggleModal(false);
        }

        // الحماية من الاختصارات
        document.onkeydown = function(e) {
            if(e.keyCode == 123 || (e.ctrlKey && (e.keyCode == 85 || e.keyCode == 83))) return false;
        };

         // دعم Enter
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    emailInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            passwordInput.focus();
        }
    });

    passwordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleLogin();
        }
    });
        async function handleLogin() {
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            const btn = document.getElementById('loginBtn');
            const errorDiv = document.getElementById('error-msg');

            if (!email || !password) {
                showError("يرجى ملء كافة الحقول");
                return;
            }

            btn.innerText = "جاري الاتصال...";
            btn.disabled = true;
            errorDiv.style.display = 'none';

            try {
                const { data, error } = await _supabase.auth.signInWithPassword({
                    email: email, password: password
                });

                if (error) {
                    showError("فشل تسجيل الدخول. تأكد من البيانات.");
                    resetBtn(btn);
                    return;
                }

                const { data: profile } = await _supabase
                    .from('profiles')
                    .select('is_banned')
                    .eq('id', data.user.id)
                    .single();

                if (profile && profile.is_banned) {
                    await _supabase.auth.signOut();
                    showError("تم تقيد الحسابك بسبب مخالفه الشروط والاحكام");
                    resetBtn(btn);
                    return;
                }

                btn.innerText = "تم التحقق";
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 600);

            } catch (e) {
                showError("حدث خطأ في الشبكة");
                resetBtn(btn);
            }
        }

        function showError(msg) {
            const errorDiv = document.getElementById('error-msg');
            errorDiv.innerText = msg;
            errorDiv.style.display = 'block';
        }

        function resetBtn(btn) {
            btn.innerText = "متابعة";
            btn.disabled = false;
        }