<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title> منصة | هاني طومر </title>



    <style>
        :root {
            --apple-bg: #f5f5f7;
            --apple-card: rgba(255, 255, 255, 0.72);
            --apple-text: #1d1d1f;
            --apple-secondary-text: #86868b;
            --apple-blue: #0071e3;
            --apple-border: rgba(0, 0, 0, 0.1);
            --danger-bg: rgba(255, 59, 48, 0.1);
            --danger-text: #ff3b30;
            --blur: 20px;
        }

        body {
            margin: 0;
            background-color: var(--apple-bg);
            color: var(--apple-text);
            font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
            user-select: none;
            overflow-x: hidden;
            -webkit-font-smoothing: antialiased;
        }

        .navbar {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(var(--blur)) saturate(180%);
            -webkit-backdrop-filter: blur(var(--blur)) saturate(180%);
            padding: 0 5%;
            height: 52px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 1000;
            border-bottom: 0.5px solid var(--apple-border);
        }

        .nav-left { display: flex; align-items: center; gap: 15px; }
        
        /* إضافة شعار آبل */
        .apple-logo {
            width: 18px;
            height: 18px;
            fill: var(--apple-text);
            opacity: 0.9;
        }

        .nav-title { 
            font-weight: 600; 
            font-size: 1.1rem; 
            letter-spacing: -0.02em;
        }

        .btn-logout {
            background: var(--danger-bg);
            color: var(--danger-text);
            border: none;
            padding: 6px 14px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 500;
            font-size: 0.85rem;
            transition: all 0.2s ease;
        }

        .btn-logout:hover { 
            background: var(--danger-text);
            color: white;
        }

        .container { 
            padding: 60px 8%; 
            max-width: 1200px; 
            margin: 0 auto; 
            animation: fadeIn 0.8s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .welcome-section { margin-bottom: 50px; text-align: center; }
        .welcome-section h1 { 
            font-size: 3rem; 
            font-weight: 700; 
            letter-spacing: -0.04em;
            margin-bottom: 8px;
        }
        .welcome-section p { font-size: 1.2rem; color: var(--apple-secondary-text); }

        .content-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 30px;
        }

        /* كرت المحتوى بتصميم Apple Modern */
        .content-card {
            background: var(--apple-card);
            border-radius: 24px;
            overflow: hidden;
            box-shadow: 0 4px 24px rgba(0,0,0,0.04);
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            border: 1px solid rgba(255,255,255,0.4);
            display: flex;
            flex-direction: column;
        }

        .content-card:hover {
            transform: scale(1.02);
            box-shadow: 0 20px 40px rgba(0,0,0,0.08);
            background: rgba(255, 255, 255, 1);
        }

        .media-wrapper {
            position: relative;
            background: #000;
            aspect-ratio: 16/9;
            overflow: hidden;
        }

        .watermark {
            position: absolute;
            color: rgba(233, 250, 0, 0.338); 
            font-size: 4.9rem;
            font-weight: 600;
            pointer-events: none;
            /* z-index عالٍ جداً لضمان الظهور فوق مشغل الفيديو في وضع التكبير */
            z-index: 2147483647; 
            white-space: nowrap;
            letter-spacing: 0.05em;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
        }

       {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
    
            color: rgba(21, 21, 20, 0.263);
            font-size: 2rem;
            font-weight: 600;
            letter-spacing: 2px;

            text-shadow: 1px 1px 4px rgba(0,0,0,0.8);
    
            pointer-events: none;
            white-space: nowrap;
            z-index: 324342;
         }

        .info-panel { 
            padding: 24px; 
            background: rgba(.preview-watermark 255, 255, 255, 0.4);
            backdrop-filter: blur(10px);
        }
        
        .info-panel h3 { 
            margin: 0; 
            font-size: 1.1rem; 
            font-weight: 600;
            letter-spacing: -0.01em;
        }

        #loading-spinner { 
            text-align: center; 
            padding: 100px; 
            color: var(--apple-secondary-text);
            font-size: 1.1rem;
        }

        .nav-logo {
    width: 45px;
    height: 45px;
    object-fit: contain;
}

       .contact-btn {
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 500;
    padding: 6px 12px;
    border-radius: 8px;
    transition: 0.2s;
}

.whatsapp {
    background: rgba(37, 211, 102, 0.1);
    color: #25d366;
}
.whatsapp:hover {
    background: #25d366;
    color: white;
}

.telegram {
    background: rgba(0, 136, 204, 0.1);
    color: #0088cc;
}
.telegram:hover {
    background: #0088cc;
    color: white;
}

.fullscreen-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    background: rgba(0,0,0,0.4);
    color: white;
    border: none;
    border-radius: 6px;
    padding: 4px 8px;
    font-size: 1rem;
    cursor: pointer;
    z-index: 1000;
    transition: background 0.2s;
}

.fullscreen-btn:hover { background: rgba(0,0,0,0.7); }    

/* تصميم أزرار الفيديو بأسلوب Apple Modern */
#video-modal button {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255,255,255,0.3);
    border-radius: 12px;
    color: white;
    font-weight: 600;
    font-size: 1rem;
    padding: 8px 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    transform: rotate(0deg);
}

/* تأثير التحويم: دوران طفيف + تكبير + ظل أفضل */
#video-modal button:hover {
    background: rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 20px rgba(0,0,0,0.5);
    transform: rotate(-5deg) scale(1.05);
}

/* إغلاق الفيديو بشكل مميز */
#video-modal > button {
    background: rgba(255,255,255,0.8);
    color: #1d1d1f;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
    padding: 0;
    top: 16px;
    right: 16px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}

#video-modal > button:hover {
    transform: rotate(15deg) scale(1.1);
    background: rgba(255,255,255,1);
}

#play-pause-btn:hover {
    transform: translateX(-50%) scale(1.05) rotate(-5deg);
    background: rgba(255,255,255,0.2);
    box-shadow: 0 8px 20px rgba(0,0,0,0.5);
}


/* وضع التكبير الكامل */
.fullscreen-mode {
    position: fixed !important;
    top: 0;
    left: 0;
    width: 100vw !important;
    height: 100vh !important;
    z-index: 999999;
    background: black;
}
/* الفيديو يتمدد */
.fullscreen-mode video {
    width: 100% !important;
    height: 100% !important;
    object-fit: contain;
}

/* تكبير العلامة المائية */
.fullscreen-mode #modal-wm {
    font-size: 5rem;
}

/* تكبير الأزرار */
.fullscreen-mode #video-controls {
    bottom: 30px;
}

#video-controls {
    opacity: 1;
    transition: opacity 0.4s ease;
}

#video-controls.hide {
    opacity: 0;
    pointer-events: none;
}

 

#video-modal:fullscreen video {
    width: 100vw !important;
    height: 100vh !important;
    object-fit: contain; /* أو cover حسب رغبتك */
}

#video-modal:fullscreen #modal-wm {
    font-size: 5rem; /* تكبير العلامة المائية */
}



    </style>
</head>

<body oncontextmenu="return false;"> 

<nav class="navbar">
    <div class="nav-left">
        <img src="logo(1).png" class="nav-logo">
        <div class="nav-title">منصه الشهيد طومر</div>
    </div>
    <div style="display: flex; align-items: center; gap: 15px;">
    
    <!-- واتساب -->
    <a href="https://wa.me/+966538290623" target="_blank" class="contact-btn whatsapp">واتساب</a>

    <!-- تيليجرام -->
    <a href="https://t.me/toedod" target="_blank" class="contact-btn telegram">تيليجرام</a>

</div>
        <span id="user-display" style="font-size: 0.85rem; font-weight: 500; color: var(--apple-secondary-text);"></span>
        <button class="btn-logout" onclick="logout()">خروج</button>
    </div>
</nav>

<div class="container">
    <div class="welcome-section">
        <h1 id="greeting">مرحباً</h1>
        <p>اللهم ارحم اخي الشهيد هاني طومر واجعل مثواه الجنة، ووفق الطلاب للنجاح والتفوق.
        </p>
    </div>

    <div id="loading-spinner">
        <p>جاري مزامنة بياناتك...</p>
    </div>

    <div id="content-grid" class="content-grid"></div>
</div>
<div id="video-modal" style="display:none; justify-content:center; align-items:center; position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.9); z-index:2000;">
    <button onclick="closeModal()" style="position:absolute; top:20px; right:20px; padding:6px 12px; border-radius:6px; font-size:1rem; background:rgba(255,255,255,0.7); border:none; cursor:pointer; z-index:1002;">❌ إغلاق</button>
    <div style="position:relative; width:95%; max-width:900px; aspect-ratio:16/9;">
        <video id="modal-video" style="width:100%; height:100%;"></video>
        <div id="modal-wm" style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); font-size:4rem; font-weight:600; color:rgba(233,250,0,0.3); pointer-events:none; z-index:1001;">اسم العميل</div>
        <!-- زر واحد ذكي للتشغيل/الإيقاف -->
<div id="video-controls" style="
    position:absolute;
    bottom:20px;
    width:100%;
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:10px;
">

    <!-- شريط التقدم -->
    <input id="progress-bar" type="range" value="0" min="0" max="100" style="
    width:90%;
    cursor:pointer;
    direction:ltr;
">

 <!-- الأزرار -->
   <div style="
        display:flex;
        justify-content:space-between;
        align-items:center;
        width:90%;
        direction: ltr;

     ">
    <button id="cinema-btn" class="apple-btn" onclick="toggleFullscreenModal()">⛶</button> 

    <button id="forward-btn" class="apple-btn">⏩</button>

    <button id="play-pause-btn" class="apple-btn play">▶</button>

    <button id="backward-btn" class="apple-btn">⏪</button>

    <button id="speed-btn" class="apple-btn">1x</button>
    
    


</div>

<div id="speed-menu" style="
    position:absolute;
    bottom:100px;
    right:30px;
    background:rgba(0,0,0,0.7);
    backdrop-filter: blur(10px);
    border-radius:10px;
    padding:10px;
    display:none;
    flex-direction:column;
    gap:5px;
">

    <div onclick="setSpeed(0.5)">0.5x</div>
    <div onclick="setSpeed(1)">1x</div>
    <div onclick="setSpeed(1.25)">1.25x</div>
    <div onclick="setSpeed(1.5)">1.5x</div>
    <div onclick="setSpeed(2)">2x</div>

</div>

</div>
    </div>
</div>    
</div>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<script src="config.js"></script>

<script src="js/nano.js" defer></script>
</body>
</html>