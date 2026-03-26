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


document.onkeydown = function(e) {
        if (e.keyCode == 123 || (e.ctrlKey && (e.keyCode == 85 || e.keyCode == 73 || e.keyCode == 74 || e.keyCode == 83))) {
            return false;
        }
    };

    setInterval(() => {
        const start = Date.now();
        debugger; 
        if (Date.now() - start > 100) {
            document.body.innerHTML = "<div style='text-align:center; padding-top:100px; font-family:sans-serif;'><h1>Access Denied</h1><p>Developer tools are not allowed.</p></div>";
        }
    }, 1000);
   // document.addEventListener("fullscreenchange", () => {
   // if (document.fullscreenElement && document.fullscreenElement.tagName === "VIDEO") {
 //      document.exitFullscreen();
 //  }
//});



function toggleFullscreenModal() {
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('modal-video');

    if (!document.fullscreenElement) {
        video.requestFullscreen().catch(err => {
            console.log("Error trying to enable full-screen mode:", err);
        });
    } else {
        document.exitFullscreen();
    }
}




  async function getUserIP(){
        try{
            let r = await fetch('https://api.ipify.org?format=json', { cache: "no-store" });
            let d = await r.json();
            return d.ip;
        }catch{ return null; }
    }

    function moveWatermark(id){
        let wm = document.getElementById(id);
        if(!wm) return;
        let box = wm.parentElement;

        function move(){
            const maxX = box.clientWidth - wm.clientWidth - 40;
            const maxY = box.clientHeight - wm.clientHeight - 40;
            wm.style.transition = "all 4s cubic-bezier(0.4, 0, 0.2, 1)";
            wm.style.left = Math.max(20, Math.random() * maxX) + "px";
            wm.style.top = Math.max(20, Math.random() * maxY) + "px";
        }
        move();
        setInterval(move, 6000); 
    }

    function getFileType(url){
        let ext = url.split('.').pop().toLowerCase().split('?')[0];
        if(['jpg','png','jpeg','webp'].includes(ext)) return 'image';
        if(ext==='pdf') return 'pdf';
        return 'video';
    }
   

function toggleFullscreen(el){
    if (!document.fullscreenElement) {
        el.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}
function openModal(url, clientName){
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('modal-video');
    const wm = document.getElementById('modal-wm');

    video.src = url + "#t=0.1";
    wm.innerText = clientName;

    modal.style.display = "flex";
    video.play();

    // استرجاع السرعة المحفوظة أو 0.5
   let savedSpeed = localStorage.getItem("videoSpeed") || 0.5;

   video.playbackRate = savedSpeed;
   speedBtn.innerText = savedSpeed + "x";

    setTimeout(() => {
    controls.classList.add('hide');
    }, 2000);
    
}

    async function init(){
        let spinner = document.getElementById('loading-spinner');
        let {data:{user}} = await _supabase.auth.getUser();
        
        if(!user){
            location = 'index.html';
            return;
        }

        let device_id = getDeviceFingerprint();
let { data: profile, error } = await _supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single();

if(error || !profile){
    spinner.innerText = "خطأ في جلب بيانات المستخدم.";
    return;
}

if(profile.is_banned){
    alert("تم تقييد هذا الحساب من الادارة بسبب مخالفته لشروط والاحكام.");
    location = 'index.html';
    return;
}

// زيادة عداد الزيارات
await _supabase
    .from('profiles')
    .update({ view_count: (profile.view_count || 0) + 1 })
    .eq('id', user.id);

// أول تسجيل للجهاز
if(!profile.device_id){
    await _supabase.from('profiles')
        .update({ device_id: device_id })
        .eq('id', user.id);
    profile.device_id = device_id; // تحديث محلي لتفادي توقف الكود
}

// تحقق من device_id فقط
if(profile.device_id !== device_id){
    document.body.innerHTML = `
    <div style='text-align:center; padding:100px;'>
        <h1>🚫 تم رفض الدخول</h1>
        <p>هذا الجهاز غير مصرح به للاستمرار, سجل دخول من جهازك الاول. المسموح به جهاز واحد فقط.</p>
        <button onclick='logout()' class='btn-logout'>خروج</button>
    </div>`;
    return;
}

        let {data:accessData} = await _supabase
            .from('user_access')
            .select(`custom_name, videos(title, video_url)`)
            .eq('user_id', user.id);

        if(!accessData || accessData.length === 0){
            spinner.innerText = "لا يوجد محتوى متاح حالياً.";
            return;
        }

        const clientName = accessData[0].custom_name;
        document.getElementById('greeting').innerText = "مرحباً، " + clientName;
        document.getElementById('user-display').innerText = clientName;
        spinner.style.display = 'none';

        let grid = document.getElementById('content-grid');

        await Promise.all(accessData.map(async item => {
            if(!item.videos) return;
            
            let filePath = item.videos.video_url.trim();
            let {data:sData} = await _supabase.storage.from('videos').createSignedUrl(filePath, 3600);

            if(!sData) return;

            let id = Math.random().toString(36).slice(2, 9);
            let type = getFileType(filePath);
            let mediaHtml = '';

            if(type === 'video'){
  mediaHtml = `
<div class="video-wrapper" style="position:relative;">

    <!-- صورة الفيديو -->
    <video 
        src="${sData.signedUrl}#t=1"
        style="width:100%; height:100%; object-fit:cover;"
        muted
        preload="metadata"
        onclick="openModal('${sData.signedUrl}', '${clientName}')"
    ></video>

    <!-- العلامة المائية -->
    <div class="preview-watermark">
    ${clientName}
</div>

    <!-- زر التكبير -->
    <button class="fullscreen-btn" onclick="openModal('${sData.signedUrl}', '${clientName}')">🔍</button>

</div>`;




            } else if(type === 'pdf'){
                mediaHtml = `<div class="protection-overlay"></div><iframe src="${sData.signedUrl}#toolbar=0" style="width:100%; height:100%; border:none;"></iframe>`;
            } else {
                mediaHtml = `<img src="${sData.signedUrl}" draggable="false" style="width:100%; height:100%; object-fit:contain;">`;
            }

            grid.innerHTML += `
                <div class="content-card">
                    <div class="media-wrapper">
                        ${mediaHtml}
                        
                    </div>
                    <div class="info-panel">
                        <h3>${item.videos.title}</h3>
                    </div>
                </div>`;

        }));
    }

    async function logout(){
        await _supabase.auth.signOut();
        location = 'index.html';
    }
    function getDeviceFingerprint(){
    let data = [
        navigator.userAgent,
        navigator.language,
        screen.width + "x" + screen.height,
        new Date().getTimezoneOffset(),
        navigator.platform,
        navigator.hardwareConcurrency || 'cpu',
    ].join("||");

    let hash = 0;
    for (let i = 0; i < data.length; i++) {
        let chr = data.charCodeAt(i);
        hash = ((hash << 5) - hash) + chr;
        hash |= 0;
    }

    return "DEV_" + Math.abs(hash);
}
let lastTap = 0;

function handleDoubleTapUnified(event, el) {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;

    if (tapLength < 300 && tapLength > 0) {
        toggleFullscreen(el);
        if (event.type.startsWith("touch")) {
            event.preventDefault(); // يمنع zoom افتراضي على الموبايل
        }
    }

    lastTap = currentTime;
}
function openModal(url, clientName){
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('modal-video');
    const wm = document.getElementById('modal-wm');
    video.src = url + "#t=0.1";
    wm.innerText = clientName; // تحديث اسم العميل
    modal.style.display = "flex";
    video.play();
    const playPauseBtn = document.getElementById('play-pause-btn');
    const forwardBtn = document.getElementById('forward-btn');
    const backwardBtn = document.getElementById('backward-btn');
    const progressBar = document.getElementById('progress-bar');

    video.src = url + "#t=0.1";
    wm.innerText = clientName;

    modal.style.display = "flex";
    video.play();

    playPauseBtn.innerText = "⏸";

    // تشغيل / إيقاف
    playPauseBtn.onclick = function() {
        if(video.paused){
            video.play();
            playPauseBtn.innerText = "⏸";
        } else {
            video.pause();
            playPauseBtn.innerText = "▶";
        }
    };

    // تقديم 5 ثواني
    forwardBtn.onclick = function(){
        video.currentTime += 5;
    };

    // رجوع 5 ثواني
    backwardBtn.onclick = function(){
        video.currentTime -= 5;
    };

    // تحديث شريط التقدم
    video.ontimeupdate = function(){
        const value = (video.currentTime / video.duration) * 100;
        progressBar.value = value || 0;
    };

    // التحكم من الشريط
    progressBar.oninput = function(){
        const time = (progressBar.value / 100) * video.duration;
        video.currentTime = time;
    };
}

const speedBtn = document.getElementById('speed-btn');
const speedMenu = document.getElementById('speed-menu');

// فتح / إغلاق القائمة
speedBtn.onclick = () => {
    speedMenu.style.display = 
        speedMenu.style.display === 'flex' ? 'none' : 'flex';
};

// تغيير السرعة
function setSpeed(speed){
    const video = document.getElementById('modal-video');
    video.playbackRate = speed;
    speedBtn.innerText = speed + "x";
    speedMenu.style.display = "none";
}

function closeModal(){
    const modal = document.getElementById('video-modal');
    const video = document.getElementById('modal-video');
    video.pause();
    video.src = "";
    modal.style.display = "none";
}

const cinemaBtn = document.getElementById('cinema-btn');
let isCinema = false;

cinemaBtn.onclick = () => {
    const container = document.querySelector('#video-modal > div');

    isCinema = !isCinema;

    if(isCinema){
        container.classList.add('fullscreen-mode');
        cinemaBtn.innerText = "❎"; // خروج
    } else {
        container.classList.remove('fullscreen-mode');
        cinemaBtn.innerText = "⛶";
    }
};

let controlsTimeout;
const controls = document.getElementById('video-controls');
const video = document.getElementById('modal-video');

function showControls(){
    controls.classList.remove('hide');

    clearTimeout(controlsTimeout);
    controlsTimeout = setTimeout(() => {
        controls.classList.add('hide');
    }, 3000); // تختفي بعد 3 ثواني
}

// عند لمس الفيديو أو الشاشة
video.addEventListener('click', showControls);

// كمان لو لمس أي مكان داخل المودال
document.getElementById('video-modal').addEventListener('click', showControls);


// سكربت فول اسمرين


    init();