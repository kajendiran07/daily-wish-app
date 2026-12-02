// =========================================================================
// 0. LIVE SETTINGS (GOOGLE SHEET & YOUR MERCHANT UPI ID FOR TIPS)
// =========================================================================
const GOOGLE_SHEET_CSV_URL = "";

// Paytm Business Merchant UPI ID இணைக்கப்பட்டுள்ளது
const SUPPORT_UPI_ID = "paytm.s4ss730@pty";
const SUPPORT_PAYEE_NAME = "Daily Wish";

// Tailwind Custom Theme Tokens
if (typeof tailwind !== "undefined") {
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    cream: '#FBF8F1',
                    creamCard: '#F5EFE2',
                    sandHighlight: '#EFE4D2',
                    matte: '#E6DDD0',
                    espresso: '#2A211C',
                    taupe: '#7D6E63',
                    terracotta: '#B88652',
                    terracottaDark: '#9A6C3E',
                    borderSoft: '#E2D6C3',
                },
                fontFamily: {
                    serifEn: ['"Playfair Display"', '"Noto Serif Tamil"', 'Georgia', 'serif'],
                    serifTa: ['"Noto Serif Tamil"', '"Playfair Display"', 'serif'],
                    sansEn: ['"Inter"', '"Noto Sans Tamil"', 'sans-serif'],
                    sansTa: ['"Noto Sans Tamil"', '"Inter"', 'sans-serif'],
                }
            }
        }
    };
}

// =========================================================================
// 1. CURATED BILINGUAL COLLECTION: 30 Built-in Offline Fallback Wishes
// =========================================================================
const DAILY_WISHES = [
    {
        en: "May today unfold gently for you, bringing quiet moments of peace and reasons to smile.",
        ta: "இன்றைய நாள் உங்களுக்கு அமைதியையும், மனம் நிறைந்த சின்னச் சின்ன மகிழ்ச்சிகளையும் தரட்டும்."
    },
    {
        en: "Take a slow breath. You do not have to carry everything at once—just this one calm step.",
        ta: "நிதானமாக மூச்சு விடுங்கள். எல்லாவற்றையும் ஒரே நேரத்தில் சுமக்கத் தேவையில்லை; இன்றைய அடியை அமைதியாக எடுத்து வையுங்கள்."
    },
    {
        en: "Wishing you clarity in your thoughts, kindness in your path, and warmth in every conversation today.",
        ta: "இன்று உங்கள் சிந்தனையில் தெளிவும், பாதையில் நன்மையும், சந்திக்கும் மனிதர்களிடம் அன்பும் நிறைந்திருக்கட்டும்."
    },
    {
        en: "Even small progress is still progress. Be proud of how patiently you are showing up today.",
        ta: "சிறிய முன்னேற்றமும் பெரிய வெற்றிதான். பொறுமையோடு நீங்கள் வைக்கும் ஒவ்வொரு அடியும் மதிப்புமிக்கது."
    },
    {
        en: "May something unexpectedly good find its way to you before the sun sets today.",
        ta: "இன்றைய சூரியன் மறைவதற்குள் எதிர்பார்க்காத ஒரு நல்ல விஷயம் உங்களைத் தேடி வரட்டும்."
    },
    {
        en: "Give yourself permission to move at your own steady pace today. Calmness is a quiet strength.",
        ta: "இன்று உங்கள் வேகத்தில் நிதானமாகச் செயல்படுங்கள். மன அமைதியே மிகப்பெரிய பலம்."
    },
    {
        en: "May your heart feel lighter today, and may simple joys stay with you longer than worries.",
        ta: "இன்று உங்கள் மனம் லேசாக இருக்கட்டும்; கவலைகளை விட எளிய மகிழ்ச்சிகள் உங்களோடு நீண்ட நேரம் தங்கட்டும்."
    },
    {
        en: "Every sunrise is a gentle reminder that you can begin again with hope and grace.",
        ta: "ஒவ்வொரு விடியலும் நம்பிக்கையோடு புதிதாகத் தொடங்குவதற்கான ஒரு அழகான வாய்ப்பு."
    },
    {
        en: "Wishing you a day filled with unhurried moments, good energy, and peaceful focus.",
        ta: "அவசரமில்லாத நிமிடங்களும், நல்ல எண்ணங்களும், அமைதியான கவனமும் நிறைந்த நாளாக இன்று அமையட்டும்."
    },
    {
        en: "You are doing better than you think. Trust the quiet work you are putting in each day.",
        ta: "நீங்கள் நினைப்பதை விட சிறப்பாகவே செயல்படுகிறீர்கள். உங்கள் தினசரி முயற்சியின் மீது நம்பிக்கை வையுங்கள்."
    },
    {
        en: "May kindness return to you in small, comforting ways throughout this day.",
        ta: "நீங்கள் மற்றவர்களுக்குக் காட்டும் அன்பு, இன்று பல அழகான வழிகளில் உங்களிடமே திரும்ப வரட்டும்."
    },
    {
        en: "Let today be simple: do what matters, rest when needed, and notice what is already good.",
        ta: "இன்றைய நாளை எளிமையாக ஆக்குங்கள்: தேவையானதைச் செய்யுங்கள், தேவைப்படும்போது ஓய்வெடுங்கள், நல்லவற்றை ரசியுங்கள்."
    },
    {
        en: "May your mind stay calm like morning light, clear enough to see the beauty in ordinary things.",
        ta: "காலை ஒளியைப் போல உங்கள் மனம் தெளிவாக இருக்கட்டும்; சாதாரண விஷயங்களிலும் அழகைக் காணும் பார்வை கிடைக்கட்டும்."
    },
    {
        en: "Wishing you steady courage for your goals and gentle rest for your spirit today.",
        ta: "இன்று உங்கள் இலக்குகளுக்கு உறுதியான துணிச்சலும், மனதிற்கு இதமான ஓய்வும் கிடைக்கட்டும்."
    },
    {
        en: "Not every day needs to be rushed to be meaningful. Quiet days build strong roots.",
        ta: "ஒவ்வொரு நாளும் அவசரமாக நகர வேண்டியதில்லை; அமைதியான நாட்களே உறுதியான அடித்தளத்தை அமைக்கின்றன."
    },
    {
        en: "May good health, calm patience, and genuine warmth surround you from morning till night.",
        ta: "காலை முதல் இரவு வரை நல்ல ஆரோக்கியமும், அமைதியான பொறுமையும், உண்மையான அன்பும் உங்களைச் சூழ்ந்திருக்கட்டும்."
    },
    {
        en: "Be gentle with yourself today; you are learning, growing, and doing your best.",
        ta: "இன்று உங்களிடம் அன்பாக நடந்து கொள்ளுங்கள்; நீங்கள் கற்றுக் கொண்டும், வளர்ந்து கொண்டும் இருக்கிறீர்கள்."
    },
    {
        en: "May a quiet answer come to something you have been patiently thinking about.",
        ta: "நீங்கள் பொறுமையோடு சிந்தித்துக் கொண்டிருக்கும் ஒரு விஷயத்திற்கு இன்று அமைதியான தெளிவு கிடைக்கட்டும்."
    },
    {
        en: "Wishing you peaceful mornings, purposeful afternoons, and grateful evenings.",
        ta: "அமைதியான காலையும், பயனுள்ள மதியமும், நன்றி உணர்வு நிறைந்த மாலையும் இன்று உங்களுக்கு அமையட்டும்."
    },
    {
        en: "May your home and heart be filled with comfort, harmony, and soft laughter today.",
        ta: "இன்று உங்கள் இல்லமும் உள்ளமும் நிம்மதியாலும், நல்லிணக்கத்தாலும், மென்மையான புன்னகையாலும் நிறையட்டும்."
    },
    {
        en: "You deserve moments of stillness without guilt. Let your mind breathe freely today.",
        ta: "எந்தக் குற்ற உணர்வும் இல்லாமல் அமைதியாக ஓய்வெடுக்க உங்களுக்கு உரிமை உண்டு; இன்று மனம் விட்டு மூச்சு விடுங்கள்."
    },
    {
        en: "May every step you take today bring you closer to what truly brings you peace.",
        ta: "இன்று நீங்கள் எடுத்து வைக்கும் ஒவ்வொரு அடியும் உங்களுக்கு உண்மையான நிம்மதியைத் தரும் திசையில் அழைத்துச் செல்லட்டும்."
    },
    {
        en: "Keep your heart open to small wonders—a kind word, a warm cup, a quiet sky.",
        ta: "அன்பான ஒரு வார்த்தை, இதமான தேநீர், அமைதியான வானம் என சின்னச் சின்ன அழகுகளை இன்று ரசியுங்கள்."
    },
    {
        en: "Wishing you strength that feels calm, wisdom that feels natural, and joy that feels effortless.",
        ta: "அமைதியான வலிமையும், இயல்பான ஞானமும், எளிமையான மகிழ்ச்சியும் இன்று உங்களுடன் இருக்கட்டும்."
    },
    {
        en: "May today remind you of how resilient, capable, and quietly strong you truly are.",
        ta: "நீங்கள் எவ்வளவு மனவலிமையும் திறமையும் கொண்டவர் என்பதை இன்றைய நாள் உங்களுக்கு நினைவூட்டட்டும்."
    },
    {
        en: "Let go of what you cannot control today, and pour your energy into what brings peace.",
        ta: "உங்கள் கட்டுப்பாட்டில் இல்லாதவற்றை விட்டுவிடுங்கள்; மன அமைதி தரும் செயல்களில் மட்டும் கவனம் செலுத்துங்கள்."
    },
    {
        en: "May blessings arrive in simple forms today—good news, clear focus, and a restful heart.",
        ta: "நல்ல செய்தி, தெளிவான கவனம், நிம்மதியான மனம் என எளிய வடிவங்களில் இன்று ஆசீர்வாதங்கள் வரட்டும்."
    },
    {
        en: "Wishing you the quiet confidence to walk your own path without comparing your pace.",
        ta: "மற்றவர்களோடு ஒப்பிடாமல் உங்கள் பாதையில் நம்பிக்கையோடு நடக்கும் அமைதியான துணிச்சல் இன்று கிடைக்கட்டும்."
    },
    {
        en: "May today hold more ease than effort, more clarity than doubt, and more peace than noise.",
        ta: "சந்தேகத்தை விடத் தெளிவும், சத்தத்தை விட அமைதியும், சிரமத்தை விட எளிமையும் நிறைந்த நாளாக இன்று அமையட்டும்."
    },
    {
        en: "End this day knowing you showed up with kindness—and that is always enough.",
        ta: "இன்று நீங்கள் அன்போடும் நேர்மையோடும் செயல்பட்டீர்கள் என்ற மனநிறைவோடு இந்த நாளை நிறைவு செய்யுங்கள்."
    }
];

// =========================================================================
// 2. DATE, UI TRANSLATIONS & STATE
// =========================================================================
const EN_DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const EN_MONTHS_SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

const TA_DAYS = ["ஞாயிறு", "திங்கள்", "செவ்வாய்", "புதன்", "வியாழன்", "வெள்ளி", "சனி"];
const TA_MONTHS = ["ஜனவரி", "பிப்ரவரி", "மார்ச்", "ஏப்ரல்", "மே", "ஜூன்", "ஜூலை", "ஆகஸ்ட்", "செப்டம்பர்", "அக்டோபர்", "நவம்பர்", "டிசம்பர்"];

const UI_STRINGS = {
    en: {
        shareBtn: "Share Today's Wish",
        supportBtn: "Support Daily Wish",
        modalTitle: "Share Stamp Card",
        nameLabel: "Your Name (appears on stamp)",
        namePlaceholder: "e.g. Karthik",
        shareStamp: "Share Stamp Image",
        downloadStamp: "Download Stamp",
        copyText: "Copy Text",
        wishesFromPrefix: "Warm wishes, ",
        stampFromHeader: "WITH WARM WISHES FROM",
        stampDefaultSignoff: "Wishing you a peaceful day",
        stampImprint: "Daily Wish  •  Get your daily note",
        shareInviteLine: "Get your own daily wish — Search \"Daily Wish\"",
        savedToast: "Stamp card saved!",
        sharedToast: "Stamp card shared!",
        copiedToast: "Wish copied to clipboard!",
        upiCopiedToast: "UPI ID copied! Open GPay / PhonePe to send.",
        upiPlaceholderToast: "Set your UPI ID in app.js first!",
        qrSavedToast: "QR saved! Open GPay / PhonePe → Scan from Gallery.",
        errorToast: "Something went wrong. Please try again.",
        reminderTitle: "Morning Reminder",
        reminderSubtitle: "If you don't pick a custom time, you'll automatically get a gentle reminder at 9:00 AM inviting you inside to read your wish.",
        reminderToggleTitle: "Daily Morning Wish",
        reminderOnPrefix: "Scheduled for ",
        reminderOffText: "Reminder paused",
        reminderTimeLabel: "Choose Morning Time (Default: 9:00 AM)",
        customTimeLabel: "Custom Time",
        testNotifBtn: "Preview Morning Notification",
        reminderOfflineNote: "Your actual wish stays hidden until you open the app—and works 100% offline.",
        reminderSavedToast: "Reminder updated!",
        notifBlockedToast: "Please allow Notifications for Daily Wish in Phone Settings!",
        notifSentBarToast: "Notification sent to your phone's top bar!",
        supportTitle: "Support Daily Wish",
        supportIntro: "Daily Wish is kept calm and completely ad-free. If a quiet morning note brightens your day, you can leave a small tip to support its journey.",
        tierTeaTitle: "A Cup of Tea",
        tierTeaSub: "A warm little thank-you",
        tierCoffeeTitle: "A Cup of Coffee",
        tierCoffeeSub: "Helps keep the app ad-free",
        tierSpecialTitle: "Special Support",
        tierSpecialSub: "Generous boost for future updates",
        supportFootnote: "100% voluntary reader support via UPI (GPay, PhonePe, Paytm).",
        paymentHeader: "UPI Support",
        playBack: "Back",
        playMethod: "UPI ID",
        copyUpiBtn: "Copy UPI ID",
        downloadQrBtn: "Save QR to Scan in GPay / PhonePe",
        playConfirm: "Open UPI App Directly",
        markPaidBtn: "I've Sent the Tip ✓",
        playProcessing: "Opening...",
        playPreviewNote: "Tip: Save the QR code & scan from gallery in GPay / PhonePe, or copy the UPI ID for zero warnings.",
        thankYouTitle: "Thank you for supporting Daily Wish!",
        thankYouDesc: "Your kindness helps keep Daily Wish calm, simple, and completely ad-free for everyone.",
        thankYouDone: "Done"
    },
    ta: {
        shareBtn: "இன்றைய வாழ்த்தைப் பகிர்",
        supportBtn: "Daily Wish-க்கு ஆதரவு தாருங்கள்",
        modalTitle: "ஸ்டாம்ப் கார்டு பகிர்வு",
        nameLabel: "உங்கள் பெயர் (ஸ்டாம்ப் கார்டில் தெரியும்)",
        namePlaceholder: "உ-ம்: கார்த்திக்",
        shareStamp: "ஸ்டாம்ப் கார்டு பகிர்",
        downloadStamp: "படமாக சேமி",
        copyText: "எழுத்தை காப்பி செய்",
        wishesFromPrefix: "அன்புடன், ",
        stampFromHeader: "அன்புடன் வாழ்த்துபவர்",
        stampDefaultSignoff: "இனிய நாளாக அமைய வாழ்த்துகள்",
        stampImprint: "Daily Wish  •  தினசரி அன்பான வாழ்த்து",
        shareInviteLine: "தினமும் உங்களுக்கான வாழ்த்தைப் பெற \"Daily Wish\" தேடுங்கள்",
        savedToast: "ஸ்டாம்ப் கார்டு சேமிக்கப்பட்டது!",
        sharedToast: "ஸ்டாம்ப் கார்டு பகிரப்பட்டது!",
        copiedToast: "வாழ்த்து காப்பி செய்யப்பட்டது!",
        upiCopiedToast: "UPI ID காப்பி ஆனது! GPay / PhonePe-ல் அனுப்பலாம்.",
        upiPlaceholderToast: "app.js கோடில் உன் UPI ID-யை முதலில் சேர்க்கவும்!",
        qrSavedToast: "QR படம் சேமிக்கப்பட்டது! GPay / PhonePe-ல் Scan from Gallery மூலம் அனுப்பலாம்.",
        errorToast: "சிறிய பிழை ஏற்பட்டது. மீண்டும் முயலவும்.",
        reminderTitle: "காலை நினைவூட்டல்",
        reminderSubtitle: "நீங்கள் தனிப்பட்ட நேரத்தைத் தேர்வு செய்யாவிட்டால், தினமும் காலை 9:00 மணிக்கு ஆப் உள்ளே வந்து வாழ்த்தைப் படிக்க அழைப்பு வரும்.",
        reminderToggleTitle: "தினசரி காலை அழைப்பு",
        reminderOnPrefix: "தினசரி நேரம்: ",
        reminderOffText: "நினைவூட்டல் நிறுத்தப்பட்டுள்ளது",
        reminderTimeLabel: "காலை நேரத்தைத் தேர்ந்தெடு (இயல்புநிலை: 9:00 AM)",
        customTimeLabel: "விருப்ப நேரம்",
        testNotifBtn: "காலை நோட்டிஃபிகேஷன் மாதிரி பார்",
        reminderOfflineNote: "ஆப்பைத் திறக்கும் வரை வாழ்த்து மறைந்திருக்கும் — இது ஆஃப்லைனிலும் 100% வேலை செய்யும்.",
        reminderSavedToast: "காலை நேரம் சேமிக்கப்பட்டது!",
        notifBlockedToast: "போன் Settings-ல் Daily Wish-க்கு Notification அனுமதி வழங்கவும்!",
        notifSentBarToast: "மொபைல் நோட்டிஃபிகேஷன் பாரில் அனுப்பப்பட்டது!",
        supportTitle: "Daily Wish-க்கு ஆதரவு",
        supportIntro: "விளம்பரங்கள் இல்லாமல் அமைதியாக இயங்கும் Daily Wish உங்களுக்குப் பிடித்திருந்தால், சிறிய அன்பளிப்பு மூலம் ஆதரவளிக்கலாம்.",
        tierTeaTitle: "ஒரு கப் தேநீர்",
        tierTeaSub: "சிறிய அன்பான நன்றி",
        tierCoffeeTitle: "ஒரு கப் காபி",
        tierCoffeeSub: "விளம்பரமில்லா ஆப்பைத் தொடர உதவும்",
        tierSpecialTitle: "சிறப்பு ஆதரவு",
        tierSpecialSub: "புதிய மேம்பாடுகளுக்குப் பெரிய ஊக்கம்",
        supportFootnote: "UPI (GPay, PhonePe, Paytm) வழியாக விருப்பத்தின் பேரில் ஆதரவு வழங்கலாம்.",
        paymentHeader: "UPI ஆதரவு",
        playBack: "பின்செல்",
        playMethod: "UPI ID",
        copyUpiBtn: "UPI ID காப்பி",
        downloadQrBtn: "QR படமாக சேமி (GPay / PhonePe)",
        playConfirm: "நேரடியாக UPI ஆப் திற",
        markPaidBtn: "அன்பளிப்பு அனுப்பிவிட்டேன் ✓",
        playProcessing: "திறக்கிறது...",
        playPreviewNote: "குறிப்பு: QR படத்தை சேமித்து GPay / PhonePe-ல் ஸ்கேன் செய்தோ அல்லது UPI ID-யை காப்பி செய்தோ எளிதாக அனுப்பலாம்.",
        thankYouTitle: "உங்கள் அன்பான ஆதரவுக்கு மிக்க நன்றி!",
        thankYouDesc: "Daily Wish அனைவருக்கும் அமைதியாகவும் விளம்பரமில்லாமலும் தொடர உங்கள் ஆதரவு பெரிதும் உதவும்.",
        thankYouDone: "சரி"
    }
};

const NOTIFICATION_TEASERS = [
    {
        en: "A quiet wish is waiting for you today. Tap to open and read your note ✦",
        ta: "இன்றைய நாளுக்கான ஒரு அழகான வாழ்த்து உங்களுக்காகக் காத்திருக்கிறது. உள்ளே வந்து படியுங்கள் ✦"
    },
    {
        en: "Your morning note for today has arrived. Come inside for a calm moment ✦",
        ta: "இன்றைய காலை வாழ்த்து வந்துவிட்டது. ஒரு நிமிடம் அமைதியாக உள்ளே வந்து பாருங்கள் ✦"
    },
    {
        en: "A gentle thought was picked just for your day. Tap to reveal it inside ✦",
        ta: "உங்கள் நாளை இனிமையாக்க ஒரு மென்மையான வாழ்த்து காத்திருக்கிறது. உள்ளே வந்து படியுங்கள் ✦"
    }
];

const SUPPORT_TIERS = {
    tea: { icon: "🍵", price: "₹29", numericAmount: "29", productId: "daily_wish_tip_29" },
    coffee: { icon: "☕", price: "₹49", numericAmount: "49", productId: "daily_wish_tip_49" },
    special: { icon: "✨", price: "₹99", numericAmount: "99", productId: "daily_wish_tip_99" }
};

let currentLang = "en";
let userName = "";
let reminderEnabled = true;
let reminderTime = "09:00";
let teaserCycleIdx = 0;
let sheetWishesList = [];
let selectedTierKey = "coffee";

function safeGetStorage(key, fallback) {
    try {
        const val = localStorage.getItem(key);
        return val !== null ? val : fallback;
    } catch (e) {
        return fallback;
    }
}

function safeSetStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {}
}

function getUserUniqueSeed() {
    let seed = safeGetStorage("dw_user_seed", "");
    if (!seed) {
        seed = "dw_" + Math.random().toString(36).substring(2, 10) + "_" + Date.now().toString(36);
        safeSetStorage("dw_user_seed", seed);
    }
    return seed;
}

function hashString(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

function formatTime12Hour(time24) {
    if (!time24 || !time24.includes(":")) return "9:00 AM";
    const [hStr, mStr] = time24.split(":");
    let h = parseInt(hStr, 10);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${mStr} ${ampm}`;
}

async function syncReminderWithServiceWorker() {
    try {
        if ("caches" in window) {
            const cache = await caches.open("daily-wish-config");
            const payload = {
                reminderEnabled: reminderEnabled,
                reminderTime: reminderTime,
                currentLang: currentLang,
                lastNotifiedDate: safeGetStorage("dw_notified_date", "")
            };
            await cache.put(
                "/dw-notif-config.json",
                new Response(JSON.stringify(payload), {
                    headers: { "Content-Type": "application/json" }
                })
            );
        }
    } catch (e) {}
}

// =========================================================================
// 3. STORE ICON, MANIFEST & SW.JS GENERATOR (FOR PWABUILDER & APP STORES)
// =========================================================================
function downloadManifestJsonFile() {
    const manifestObj = {
        id: "/",
        name: "Daily Wish",
        short_name: "Daily Wish",
        description: "A calm, ad-free daily wish in English and Tamil with shareable vintage postage stamps.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#FBF8F1",
        theme_color: "#FBF8F1",
        lang: "en",
        dir: "ltr",
        categories: ["lifestyle", "health"],
        icons: [
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png",
                purpose: "any"
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "any"
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "maskable"
            }
        ]
    };
    const blob = new Blob([JSON.stringify(manifestObj, null, 2)], { type: "application/manifest+json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "manifest.json";
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function downloadServiceWorkerFile() {
    const swCode = `const CACHE_NAME = 'daily-wish-v7';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/app.js',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== 'daily-wish-config').map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

async function checkAndShowBackgroundWish() {
  try {
    const cache = await caches.open('daily-wish-config');
    const res = await cache.match('/dw-notif-config.json');
    if (!res) return;
    const config = await res.json();
    if (!config.reminderEnabled) return;

    const now = new Date();
    const todayStr = \`\${now.getFullYear()}-\${String(now.getMonth() + 1).padStart(2, '0')}-\${String(now.getDate()).padStart(2, '0')}\`;
    if (config.lastNotifiedDate === todayStr) return;

    const [targetH, targetM] = (config.reminderTime || '09:00').split(':').map(Number);
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const targetMins = targetH * 60 + targetM;

    if (nowMins >= targetMins) {
      const isTa = config.currentLang === 'ta';
      const body = isTa
        ? 'இன்றைய நாளுக்கான ஒரு அழகான வாழ்த்து உங்களுக்காகக் காத்திருக்கிறது. உள்ளே வந்து படியுங்கள் ✦'
        : 'A quiet wish is waiting for you today. Tap to open and read your note ✦';

      await self.registration.showNotification('Daily Wish', {
        body: body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: 'daily-wish-morning-teaser',
        renotify: true,
        vibrate: [150, 80, 150],
        data: { url: '/' }
      });

      config.lastNotifiedDate = todayStr;
      await cache.put('/dw-notif-config.json', new Response(JSON.stringify(config)));
    }
  } catch (e) {}
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.waitUntil(checkAndShowBackgroundWish());
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)).catch(() => {});
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'daily-wish-check') {
    event.waitUntil(checkAndShowBackgroundWish());
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'daily-wish-check') {
    event.waitUntil(checkAndShowBackgroundWish());
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow('/');
    })
  );
});
`;
    const blob = new Blob([swCode], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "sw.js";
    link.href = url;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function generateStoreIconCanvas(size) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d");
    const s = size / 512;

    ctx.fillStyle = "#FBF8F1";
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = "rgba(184, 134, 82, 0.48)";
    ctx.lineWidth = Math.max(2, 6 * s);
    ctx.strokeRect(32 * s, 32 * s, 448 * s, 448 * s);

    ctx.strokeStyle = "rgba(184, 134, 82, 0.25)";
    ctx.lineWidth = Math.max(1, 3 * s);
    ctx.strokeRect(48 * s, 48 * s, 416 * s, 416 * s);

    ctx.beginPath();
    ctx.arc(256 * s, 256 * s, 118 * s, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(239, 228, 210, 0.72)";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(256 * s, 148 * s);
    ctx.lineTo(278 * s, 234 * s);
    ctx.lineTo(364 * s, 256 * s);
    ctx.lineTo(278 * s, 278 * s);
    ctx.lineTo(256 * s, 364 * s);
    ctx.lineTo(234 * s, 278 * s);
    ctx.lineTo(148 * s, 256 * s);
    ctx.lineTo(234 * s, 234 * s);
    ctx.closePath();
    ctx.fillStyle = "#B88652";
    ctx.fill();

    return c;
}

function generateHighResAppIconDataUrl() {
    return generateStoreIconCanvas(512).toDataURL("image/png");
}

function downloadStoreIconPng(size) {
    const c = generateStoreIconCanvas(size);
    const link = document.createElement("a");
    link.download = `icon-${size}.png`;
    link.href = c.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function downloadFeatureBannerPng() {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 500;
    const ctx = c.getContext("2d");

    const grad = ctx.createLinearGradient(0, 0, 1024, 500);
    grad.addColorStop(0, "#FBF8F1");
    grad.addColorStop(1, "#F3EBDD");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 500);

    ctx.strokeStyle = "rgba(184, 134, 82, 0.45)";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 968, 444);

    ctx.strokeStyle = "rgba(184, 134, 82, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, 940, 416);

    ctx.beginPath();
    ctx.arc(512, 165, 58, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(239, 228, 210, 0.85)";
    ctx.fill();

    drawFourPointStar(ctx, 512, 165, 34, 10, "#B88652");

    ctx.textAlign = "center";
    ctx.fillStyle = "#2A211C";
    ctx.font = '600 62px "Playfair Display", Georgia, serif';
    ctx.fillText("Daily Wish", 512, 292);

    ctx.fillStyle = "#7D6E63";
    ctx.font = '500 24px "Inter", sans-serif';
    ctx.fillText("A quiet daily wish in English & Tamil", 512, 344);

    drawEditorialOrnament(ctx, 512, 392, 140);

    const link = document.createElement("a");
    link.download = "banner-1024x500.png";
    link.href = c.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

async function registerRealServiceWorker() {
    if ("serviceWorker" in navigator) {
        try {
            const reg = await navigator.serviceWorker.register("./sw.js");
            await navigator.serviceWorker.ready;

            if ("periodicSync" in reg) {
                const status = await navigator.permissions.query({
                    name: "periodic-background-sync",
                });
                if (status.state === "granted") {
                    await reg.periodicSync.register("daily-wish-check", {
                        minInterval: 15 * 60 * 1000,
                    });
                }
            }
            if ("sync" in reg) {
                await reg.sync.register("daily-wish-check").catch(() => {});
            }
        } catch (e) {}
    }
}

// =========================================================================
// 4. GOOGLE SHEET CSV PARSER & OFFLINE CACHE SYNC
// =========================================================================
function parseCSVRows(csvText) {
    const rows = [];
    let currentRow = [];
    let currentCell = "";
    let insideQuotes = false;

    for (let i = 0; i < csvText.length; i++) {
        const ch = csvText[i];
        const nextCh = csvText[i + 1];

        if (ch === '"') {
            if (insideQuotes && nextCh === '"') {
                currentCell += '"';
                i++;
            } else {
                insideQuotes = !insideQuotes;
            }
        } else if (ch === "," && !insideQuotes) {
            currentRow.push(currentCell.trim());
            currentCell = "";
        } else if ((ch === "\r" || ch === "\n") && !insideQuotes) {
            if (ch === "\r" && nextCh === "\n") i++;
            currentRow.push(currentCell.trim());
            if (currentRow.some(cell => cell.length > 0)) {
                rows.push(currentRow);
            }
            currentRow = [];
            currentCell = "";
        } else {
            currentCell += ch;
        }
    }

    if (currentCell.length > 0 || currentRow.length > 0) {
        currentRow.push(currentCell.trim());
        if (currentRow.some(cell => cell.length > 0)) {
            rows.push(currentRow);
        }
    }

    const parsedWishes = [];
    for (let r = 0; r < rows.length; r++) {
        const cols = rows[r];
        if (cols.length >= 3) {
            const enText = cols[1];
            const taText = cols[2];
            if (
                enText.toLowerCase() === "english" ||
                taText.toLowerCase() === "tamil" ||
                cols[0].toLowerCase() === "no"
            ) {
                continue;
            }
            if (enText && taText) {
                parsedWishes.push({ en: enText, ta: taText });
            }
        } else if (cols.length === 2) {
            const enText = cols[0];
            const taText = cols[1];
            if (enText.toLowerCase() === "english") continue;
            if (enText && taText) {
                parsedWishes.push({ en: enText, ta: taText });
            }
        }
    }
    return parsedWishes;
}

async function loadWishesFromGoogleSheet() {
    const cachedRaw = safeGetStorage("dw_cached_sheet_wishes", "");
    if (cachedRaw) {
        try {
            const parsedCache = JSON.parse(cachedRaw);
            if (Array.isArray(parsedCache) && parsedCache.length > 0) {
                sheetWishesList = parsedCache;
            }
        } catch (e) {}
    }

    if (!GOOGLE_SHEET_CSV_URL) return;
    try {
        const response = await fetch(GOOGLE_SHEET_CSV_URL, { cache: "no-store" });
        if (!response.ok) return;
        const csvText = await response.text();
        const freshWishes = parseCSVRows(csvText);
        if (freshWishes.length > 0) {
            sheetWishesList = freshWishes;
            safeSetStorage("dw_cached_sheet_wishes", JSON.stringify(freshWishes));
            renderMainScreen(false);
        }
    } catch (e) {}
}

// =========================================================================
// 5. DAILY WISH SELECTION & DATE FORMATTING
// =========================================================================
function getActiveWishPool() {
    if (typeof EMBEDDED_DAILY_WISHES !== "undefined" && Array.isArray(EMBEDDED_DAILY_WISHES) && EMBEDDED_DAILY_WISHES.length > 0) {
        return EMBEDDED_DAILY_WISHES;
    }
    return sheetWishesList.length > 0 ? sheetWishesList : DAILY_WISHES;
}

function getTodayKey() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}

function getDailyEditionNumber() {
    const now = new Date();
    const todayLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const todayStr = getTodayKey();

    let firstDateStr = safeGetStorage("dw_first_open_date", "");
    if (!firstDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(firstDateStr)) {
        firstDateStr = todayStr;
        safeSetStorage("dw_first_open_date", firstDateStr);
    }

    const parts = firstDateStr.split("-").map(Number);
    const firstLocal = new Date(parts[0], parts[1] - 1, parts[2]);
    const diffMs = todayLocal.getTime() - firstLocal.getTime();
    const diffDays = Math.max(0, Math.round(diffMs / 86400000));
    return diffDays + 1;
}

function getWishForToday() {
    const pool = getActiveWishPool();
    const seed = getUserUniqueSeed();
    const todayKey = getTodayKey();
    const idx = hashString(`${seed}::${todayKey}`) % pool.length;
    return pool[idx] || DAILY_WISHES[0];
}

function formatTodayDate(lang) {
    const now = new Date();
    const dayIdx = now.getDay();
    const dateNum = now.getDate();
    const monthIdx = now.getMonth();
    const year = now.getFullYear();

    if (lang === "ta") {
        return `${TA_DAYS[dayIdx]}, ${dateNum} ${TA_MONTHS[monthIdx]} ${year}`;
    }
    return `${EN_DAYS[dayIdx]}, ${EN_MONTHS[monthIdx]} ${dateNum}, ${year}`;
}

function formatPostmarkStampDate() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, "0");
    const mon = EN_MONTHS_SHORT[now.getMonth()];
    const yyyy = now.getFullYear();
    return `${dd} ${mon} ${yyyy}`;
}

function getTimeOfDayGreeting(lang) {
    const hour = new Date().getHours();
    if (lang === "ta") {
        if (hour < 12) return "காலை வணக்கம்";
        if (hour < 17) return "மதிய வணக்கம்";
        return "மாலை வணக்கம்";
    }
    if (hour < 12) return "GOOD MORNING";
    if (hour < 17) return "GOOD AFTERNOON";
    return "GOOD EVENING";
}

function pulseWishCard() {
    const box = document.getElementById("wishHighlightBox");
    if (!box) return;
    box.classList.remove("wish-reveal-pulse");
    void box.offsetWidth;
    box.classList.add("wish-reveal-pulse");
    setTimeout(() => {
        box.classList.remove("wish-reveal-pulse");
    }, 650);
}

// =========================================================================
// 6. MAIN SCREEN RENDERING & AUTO-FIT TYPOGRAPHY (KEEPS SUPPORT BUTTON VISIBLE)
// =========================================================================
function renderMainScreen(animate = false) {
    const wrapper = document.getElementById("wishContentWrapper");
    const greetingEl = document.getElementById("greetingEyebrow");
    const datePillEl = document.getElementById("datePillWrap");
    const dateEl = document.getElementById("dateDisplay");
    const wishBoxEl = document.getElementById("wishHighlightBox");
    const wishTopBarEl = document.getElementById("wishTopBar");
    const wishStarDividerEl = document.getElementById("wishStarDivider");
    const wishEl = document.getElementById("wishDisplay");
    const shareLabel = document.getElementById("shareBtnLabel");
    const supportLabel = document.getElementById("supportBtnLabel");
    const btnEn = document.getElementById("btnLangEn");
    const btnTa = document.getElementById("btnLangTa");

    const applyContent = () => {
        const strings = UI_STRINGS[currentLang];
        const todayWish = getWishForToday();
        const activeText = currentLang === "ta" ? todayWish.ta : todayWish.en;
        const textLen = activeText.length;

        if (greetingEl) greetingEl.textContent = getTimeOfDayGreeting(currentLang);
        dateEl.textContent = formatTodayDate(currentLang);
        wishEl.textContent = activeText;
        shareLabel.textContent = strings.shareBtn;
        supportLabel.textContent = strings.supportBtn;

        const isCompact = textLen > 125;
        const isVeryLong = textLen > 185;

        if (datePillEl) {
            datePillEl.className = isCompact
                ? "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-creamCard/95 border border-borderSoft/90 shadow-2xs mb-3.5"
                : "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-creamCard/95 border border-borderSoft/90 shadow-2xs mb-5";
        }
        if (wishBoxEl) {
            wishBoxEl.className = isCompact
                ? "wish-highlight-box cursor-pointer relative w-full rounded-[1.75rem] border border-terracotta/35 px-5 py-5"
                : "wish-highlight-box cursor-pointer relative w-full rounded-[1.85rem] border border-terracotta/35 px-6 py-7";
        }
        if (wishTopBarEl) {
            wishTopBarEl.className = isCompact
                ? "w-9 h-1 rounded-full bg-terracotta/65 mx-auto mb-3"
                : "w-10 h-1 rounded-full bg-terracotta/65 mx-auto mb-4";
        }
        if (wishStarDividerEl) {
            wishStarDividerEl.className = isCompact
                ? "flex items-center justify-center gap-2.5 mt-3.5"
                : "flex items-center justify-center gap-2.5 mt-5";
        }

        if (currentLang === "ta") {
            if (greetingEl) greetingEl.className = "text-xs font-semibold tracking-wide text-terracottaDark/90 mb-1.5 font-sansTa";
            dateEl.className = "text-xs font-medium tracking-wide text-taupe font-sansTa";
            const taSizeClass = isVeryLong
                ? "text-[16px] leading-[1.58]"
                : isCompact
                    ? "text-[17.5px] leading-[1.62]"
                    : "text-[20px] leading-[1.68]";
            wishEl.className = `relative z-10 text-espresso font-medium font-serifTa ${taSizeClass}`;
            shareLabel.className = "font-sansTa";
            supportLabel.className = "font-sansTa";

            btnTa.className = "px-3 py-1.5 rounded-full text-xs font-medium font-sansTa bg-espresso text-cream shadow-sm transition-all duration-200 focus:outline-none";
            btnEn.className = "px-3 py-1.5 rounded-full text-xs font-medium font-sansEn text-taupe hover:text-espresso transition-all duration-200 focus:outline-none";
        } else {
            if (greetingEl) greetingEl.className = "text-[11px] font-semibold tracking-[0.18em] uppercase text-terracottaDark/90 mb-1.5 font-sansEn";
            dateEl.className = "text-xs font-medium tracking-wide text-taupe font-sansEn";
            const enSizeClass = isVeryLong
                ? "text-[18px] leading-[1.46]"
                : isCompact
                    ? "text-[20px] leading-[1.50]"
                    : "text-[23px] leading-[1.55]";
            wishEl.className = `relative z-10 text-espresso font-medium font-serifEn ${enSizeClass}`;
            shareLabel.className = "font-sansEn";
            supportLabel.className = "font-sansEn";

            btnEn.className = "px-3 py-1.5 rounded-full text-xs font-medium font-sansEn bg-espresso text-cream shadow-sm transition-all duration-200 focus:outline-none";
            btnTa.className = "px-3 py-1.5 rounded-full text-xs font-medium font-sansTa text-taupe hover:text-espresso transition-all duration-200 focus:outline-none";
        }

        updateReminderModalStrings();
        updateShareModalStrings();
        updateSupportModalStrings();
    };

    if (animate && wrapper) {
        wrapper.classList.remove("fade-in");
        wrapper.classList.add("fade-out");
        setTimeout(() => {
            applyContent();
            wrapper.classList.remove("fade-out");
            wrapper.classList.add("fade-in");
        }, 170);
    } else {
        applyContent();
    }
}

function setLanguage(lang) {
    if (lang !== "en" && lang !== "ta") return;
    if (currentLang === lang) return;
    currentLang = lang;
    safeSetStorage("dw_lang", currentLang);
    syncReminderWithServiceWorker();
    scheduleNativeDailyReminder();
    renderMainScreen(true);

    const shareModal = document.getElementById("shareModal");
    if (shareModal && !shareModal.classList.contains("hidden")) {
        renderStampCanvas();
    }
}

// =========================================================================
// 7. MORNING REMINDER BELL & MOBILE NOTIFICATION BAR DISPATCHER
// =========================================================================
function requestSystemNotificationPermission() {
    try {
        if ("Notification" in window) {
            if (Notification.permission === "default") {
                return Notification.requestPermission().catch(() => "default");
            }
            return Promise.resolve(Notification.permission);
        }
    } catch (e) {}
    return Promise.resolve("unsupported");
}

function updateReminderModalStrings() {
    const strings = UI_STRINGS[currentLang];
    const formattedTime = formatTime12Hour(reminderTime);

    document.getElementById("reminderModalTitle").textContent = strings.reminderTitle;
    document.getElementById("reminderSubtitle").textContent = strings.reminderSubtitle;
    document.getElementById("reminderToggleTitle").textContent = strings.reminderToggleTitle;
    document.getElementById("reminderToggleStatus").textContent = reminderEnabled
        ? `${strings.reminderOnPrefix}${formattedTime}`
        : strings.reminderOffText;
    document.getElementById("reminderTimeLabel").textContent = strings.reminderTimeLabel;
    document.getElementById("customTimeLabel").textContent = strings.customTimeLabel;
    document.getElementById("testNotifBtnLabel").textContent = strings.testNotifBtn;
    document.getElementById("reminderOfflineNote").textContent = strings.reminderOfflineNote;

    const switchBtn = document.getElementById("reminderSwitchBtn");
    const switchKnob = document.getElementById("reminderSwitchKnob");
    const bellDot = document.getElementById("bellActiveDot");
    const timeSection = document.getElementById("reminderTimeSection");

    if (reminderEnabled) {
        switchBtn.classList.remove("bg-matte");
        switchBtn.classList.add("bg-espresso");
        switchBtn.setAttribute("aria-checked", "true");
        switchKnob.classList.remove("translate-x-0");
        switchKnob.classList.add("translate-x-5");
        bellDot.classList.remove("hidden");
        timeSection.classList.remove("opacity-45", "pointer-events-none");
    } else {
        switchBtn.classList.remove("bg-espresso");
        switchBtn.classList.add("bg-matte");
        switchBtn.setAttribute("aria-checked", "false");
        switchKnob.classList.remove("translate-x-5");
        switchKnob.classList.add("translate-x-0");
        bellDot.classList.add("hidden");
        timeSection.classList.add("opacity-45", "pointer-events-none");
    }

    const presetBtns = document.querySelectorAll(".time-preset-btn");
    presetBtns.forEach(btn => {
        const t = btn.getAttribute("data-time");
        if (t === reminderTime) {
            btn.className = "time-preset-btn py-2.5 px-3 rounded-xl border border-espresso bg-espresso text-cream text-xs font-semibold shadow-sm transition-all";
        } else {
            btn.className = "time-preset-btn py-2.5 px-3 rounded-xl border border-borderSoft bg-creamCard/80 text-espresso hover:border-terracotta/50 text-xs font-medium transition-all";
        }
    });

    const customInput = document.getElementById("customReminderTimeInput");
    if (customInput) customInput.value = reminderTime;
}

function openReminderModal() {
    requestSystemNotificationPermission();
    updateReminderModalStrings();
    const modal = document.getElementById("reminderModal");
    const backdrop = document.getElementById("reminderBackdrop");
    const sheet = document.getElementById("reminderSheet");

    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
        backdrop.classList.remove("opacity-0");
        backdrop.classList.add("opacity-100");
        sheet.classList.remove("translate-y-full", "opacity-0");
        sheet.classList.add("translate-y-0", "opacity-100");
    });
}

function closeReminderModal() {
    const modal = document.getElementById("reminderModal");
    const backdrop = document.getElementById("reminderBackdrop");
    const sheet = document.getElementById("reminderSheet");

    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0");
    sheet.classList.remove("translate-y-0", "opacity-100");
    sheet.classList.add("translate-y-full", "opacity-0");

    setTimeout(() => {
        modal.classList.add("hidden");
    }, 280);
}

function toggleReminderEnabled() {
    reminderEnabled = !reminderEnabled;
    safeSetStorage("dw_reminder_enabled", reminderEnabled ? "1" : "0");
    if (reminderEnabled) requestSystemNotificationPermission();
    syncReminderWithServiceWorker();
    scheduleNativeDailyReminder();
    updateReminderModalStrings();
    showToast(UI_STRINGS[currentLang].reminderSavedToast);
}

function selectReminderTime(timeVal) {
    if (!timeVal) return;
    reminderTime = timeVal;
    reminderEnabled = true;
    safeSetStorage("dw_reminder_time", reminderTime);
    safeSetStorage("dw_reminder_enabled", "1");
    requestSystemNotificationPermission();
    syncReminderWithServiceWorker();
    scheduleNativeDailyReminder();
    updateReminderModalStrings();
    showToast(UI_STRINGS[currentLang].reminderSavedToast);
}

let notifHideTimeout = null;
function getCapacitorPlugin(name) {
    try {
        if (window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins[name]) {
            return window.Capacitor.Plugins[name];
        }
    } catch (e) {}
    return null;
}

async function scheduleNativeDailyReminder() {
    const LocalNotifications = getCapacitorPlugin("LocalNotifications");
    if (!LocalNotifications) return false;
    try {
        const perm = await LocalNotifications.requestPermissions();
        if (perm && perm.display !== "granted") return false;
        await LocalNotifications.cancel({ notifications: [{ id: 1001 }] }).catch(() => {});
        if (!reminderEnabled) return true;

        const [hStr, mStr] = (reminderTime || "09:00").split(":");
        const hour = parseInt(hStr, 10) || 9;
        const minute = parseInt(mStr, 10) || 0;
        const isTa = currentLang === "ta";
        const bodyText = isTa
            ? "இன்றைய நாளுக்கான ஒரு அழகான வாழ்த்து உங்களுக்காகக் காத்திருக்கிறது. உள்ளே வந்து படியுங்கள் ✦"
            : "A quiet wish is waiting for you today. Tap to open and read your note ✦";

        await LocalNotifications.schedule({
            notifications: [
                {
                    id: 1001,
                    title: "Daily Wish",
                    body: bodyText,
                    schedule: {
                        on: { hour: hour, minute: minute },
                        repeats: true,
                        allowWhileIdle: true
                    },
                    smallIcon: "ic_launcher",
                    iconColor: "#B88652"
                }
            ]
        });
        return true;
    } catch (e) {
        return false;
    }
}

async function dispatchMorningTeaserNotification(alsoSystemNotify = true, isManualTest = false) {
    const teaser = NOTIFICATION_TEASERS[teaserCycleIdx % NOTIFICATION_TEASERS.length];
    teaserCycleIdx++;
    const bodyText = currentLang === "ta" ? teaser.ta : teaser.en;
    const strings = UI_STRINGS[currentLang];

    const banner = document.getElementById("notifBanner");
    const bannerTime = document.getElementById("notifBannerTime");
    const bannerText = document.getElementById("notifBannerText");

    bannerTime.textContent = formatTime12Hour(reminderTime);
    bannerText.textContent = bodyText;

    banner.classList.remove("hidden");
    requestAnimationFrame(() => {
        banner.classList.remove("pointer-events-none", "opacity-0", "-translate-y-4");
        banner.classList.add("pointer-events-auto", "opacity-100", "translate-y-0");
    });

    if (notifHideTimeout) clearTimeout(notifHideTimeout);
    notifHideTimeout = setTimeout(() => {
        hideNotificationBanner();
    }, 6500);

    if (!alsoSystemNotify) return;

    // 1. Native Android LocalNotifications (for Capacitor APK)
    const LocalNotifications = getCapacitorPlugin("LocalNotifications");
    if (LocalNotifications) {
        try {
            const perm = await LocalNotifications.requestPermissions();
            if (perm && perm.display === "granted") {
                await LocalNotifications.schedule({
                    notifications: [
                        {
                            id: Math.floor(2000 + Math.random() * 7000),
                            title: "Daily Wish",
                            body: bodyText,
                            schedule: { at: new Date(Date.now() + 500) },
                            smallIcon: "ic_launcher",
                            iconColor: "#B88652"
                        }
                    ]
                });
                if (isManualTest) showToast(strings.notifSentBarToast);
                return;
            } else {
                if (isManualTest) showToast(strings.notifBlockedToast);
                return;
            }
        } catch (nativeErr) {}
    }

    // 2. Web / PWA Fallback
    if (!("Notification" in window)) return;

    const perm = await requestSystemNotificationPermission();
    if (perm === "denied") {
        if (isManualTest) showToast(strings.notifBlockedToast);
        return;
    }

    if (perm === "granted") {
        const notifOptions = {
            body: bodyText,
            tag: "daily-wish-morning-teaser",
            renotify: true,
            icon: "/icon-192.png",
            badge: "/icon-192.png",
            vibrate: [150, 80, 150],
            data: { url: "/" }
        };

        try {
            if ("serviceWorker" in navigator) {
                const reg = await navigator.serviceWorker.ready;
                if (reg && typeof reg.showNotification === "function") {
                    await reg.showNotification("Daily Wish", notifOptions);
                    if (isManualTest) showToast(strings.notifSentBarToast);
                    return;
                }
            }
        } catch (swErr) {}

        try {
            const sysNotif = new Notification("Daily Wish", {
                body: bodyText,
                tag: "daily-wish-morning-teaser",
                icon: generateHighResAppIconDataUrl()
            });
            sysNotif.onclick = () => {
                window.focus();
                handleNotificationTap();
                sysNotif.close();
            };
            if (isManualTest) showToast(strings.notifSentBarToast);
        } catch (e) {}
    }
}

async function triggerTestMorningNotification() {
    closeReminderModal();
    await dispatchMorningTeaserNotification(true, true);
}

function checkScheduledMorningNotification() {
    if (!reminderEnabled) return;
    const now = new Date();
    const currentHHMM = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const todayKey = getTodayKey();
    const lastNotifiedDate = safeGetStorage("dw_notified_date", "");

    if (currentHHMM === reminderTime && lastNotifiedDate !== todayKey) {
        safeSetStorage("dw_notified_date", todayKey);
        syncReminderWithServiceWorker();
        dispatchMorningTeaserNotification(true, false);
    }
}

function hideNotificationBanner() {
    const banner = document.getElementById("notifBanner");
    banner.classList.remove("pointer-events-auto", "opacity-100", "translate-y-0");
    banner.classList.add("pointer-events-none", "opacity-0", "-translate-y-4");
    setTimeout(() => {
        banner.classList.add("hidden");
    }, 300);
}

function handleNotificationTap() {
    hideNotificationBanner();
    pulseWishCard();
}

// =========================================================================
// 8. VINTAGE POSTAGE STAMP CARD CANVAS RENDERER & SHARE ACTIONS
// =========================================================================
function updateShareModalStrings() {
    const strings = UI_STRINGS[currentLang];
    document.getElementById("modalTitle").textContent = strings.modalTitle;
    document.getElementById("nameInputLabel").textContent = strings.nameLabel;
    document.getElementById("userNameInput").placeholder = strings.namePlaceholder;
    document.getElementById("shareStampLabel").textContent = strings.shareStamp;
    document.getElementById("downloadStampLabel").textContent = strings.downloadStamp;
    document.getElementById("copyTextLabel").textContent = strings.copyText;
}

function openShareModal() {
    updateShareModalStrings();
    const input = document.getElementById("userNameInput");
    const clearBtn = document.getElementById("clearNameBtn");
    if (input) {
        input.value = userName;
        if (userName.trim().length > 0) {
            clearBtn.classList.remove("hidden");
        } else {
            clearBtn.classList.add("hidden");
        }
    }

    renderStampCanvas();
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => renderStampCanvas());
    }

    const modal = document.getElementById("shareModal");
    const backdrop = document.getElementById("shareBackdrop");
    const sheet = document.getElementById("shareSheet");

    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
        backdrop.classList.remove("opacity-0");
        backdrop.classList.add("opacity-100");
        sheet.classList.remove("translate-y-full", "opacity-0");
        sheet.classList.add("translate-y-0", "opacity-100");
    });
}

function closeShareModal() {
    const modal = document.getElementById("shareModal");
    const backdrop = document.getElementById("shareBackdrop");
    const sheet = document.getElementById("shareSheet");

    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0");
    sheet.classList.remove("translate-y-0", "opacity-100");
    sheet.classList.add("translate-y-full", "opacity-0");

    setTimeout(() => {
        modal.classList.add("hidden");
    }, 280);
}

function handleNameChange(val) {
    userName = val;
    safeSetStorage("dw_user_name", userName);
    const clearBtn = document.getElementById("clearNameBtn");
    if (userName.trim().length > 0) {
        clearBtn.classList.remove("hidden");
    } else {
        clearBtn.classList.add("hidden");
    }
    renderStampCanvas();
}

function clearUserName() {
    userName = "";
    safeSetStorage("dw_user_name", "");
    const input = document.getElementById("userNameInput");
    if (input) {
        input.value = "";
        input.focus();
    }
    document.getElementById("clearNameBtn").classList.add("hidden");
    renderStampCanvas();
}

function drawFourPointStar(ctx, cx, cy, outerR, innerR, color) {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4 - Math.PI / 2;
        const r = i % 2 === 0 ? outerR : innerR;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
}

function drawCurvedArcText(ctx, text, radius, startAngle, endAngle, isBottom) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const chars = text.split("");
    const count = chars.length;
    if (count === 0) {
        ctx.restore();
        return;
    }
    const step = count > 1 ? (endAngle - startAngle) / (count - 1) : 0;
    for (let i = 0; i < count; i++) {
        const angle = count > 1 ? startAngle + i * step : (startAngle + endAngle) / 2;
        ctx.save();
        ctx.rotate(angle);
        if (isBottom) {
            ctx.translate(0, radius);
        } else {
            ctx.translate(0, -radius);
        }
        ctx.fillText(chars[i], 0, 0);
        ctx.restore();
    }
    ctx.restore();
}

function drawVintageDatePostmark(ctx, cx, cy, dateStr, angleDeg) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angleDeg * Math.PI) / 180);

    const inkDark = "rgba(146, 94, 49, 0.84)";
    const inkMid = "rgba(154, 108, 62, 0.62)";
    const inkSoft = "rgba(154, 108, 62, 0.34)";

    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(239, 228, 210, 0.36)";
    ctx.fill();

    ctx.strokeStyle = inkMid;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 48, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = inkSoft;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 39, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = inkMid;
    ctx.font = '700 8.5px "Inter", sans-serif';
    drawCurvedArcText(ctx, "DAILY WISH", 43.5, -0.78, 0.78, false);
    drawCurvedArcText(ctx, "✦ POSTMARK ✦", 43.5, 0.72, -0.72, true);

    ctx.fillStyle = "#FCF9F2";
    ctx.fillRect(-43, -11.5, 86, 23);

    ctx.strokeStyle = inkMid;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-43, -11.5);
    ctx.lineTo(43, -11.5);
    ctx.moveTo(-43, 11.5);
    ctx.lineTo(43, 11.5);
    ctx.stroke();

    ctx.fillStyle = inkDark;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '700 12px "Inter", sans-serif';
    ctx.fillText(dateStr, 0, 0.5);

    ctx.strokeStyle = inkSoft;
    ctx.lineWidth = 1.5;
    const waveYs = [-18, -6, 6, 18];
    waveYs.forEach(wy => {
        ctx.beginPath();
        for (let wx = 50; wx <= 126; wx += 4) {
            const py = wy + Math.sin((wx - 50) * 0.16) * 2.8;
            if (wx === 50) ctx.moveTo(wx, py);
            else ctx.lineTo(wx, py);
        }
        ctx.stroke();
    });

    ctx.restore();
}

function drawStampPerforatedPath(ctx, x, y, w, h, toothRadius, toothSpacing) {
    ctx.beginPath();
    ctx.moveTo(x, y);

    const topCount = Math.floor(w / toothSpacing);
    const topStep = w / topCount;
    for (let i = 0; i < topCount; i++) {
        const cx = x + (i + 0.5) * topStep;
        ctx.lineTo(cx - toothRadius, y);
        ctx.arc(cx, y, toothRadius, Math.PI, 0, true);
        ctx.lineTo(x + (i + 1) * topStep, y);
    }

    const rightCount = Math.floor(h / toothSpacing);
    const rightStep = h / rightCount;
    for (let i = 0; i < rightCount; i++) {
        const cy = y + (i + 0.5) * rightStep;
        ctx.lineTo(x + w, cy - toothRadius);
        ctx.arc(x + w, cy, toothRadius, -Math.PI / 2, Math.PI / 2, true);
        ctx.lineTo(x + w, y + (i + 1) * rightStep);
    }

    for (let i = topCount - 1; i >= 0; i--) {
        const cx = x + (i + 0.5) * topStep;
        ctx.lineTo(cx + toothRadius, y + h);
        ctx.arc(cx, y + h, toothRadius, 0, Math.PI, true);
        ctx.lineTo(x + i * topStep, y + h);
    }

    for (let i = rightCount - 1; i >= 0; i--) {
        const cy = y + (i + 0.5) * rightStep;
        ctx.lineTo(x, cy + toothRadius);
        ctx.arc(x, cy, toothRadius, Math.PI / 2, -Math.PI / 2, true);
        ctx.lineTo(x, y + i * rightStep);
    }

    ctx.closePath();
}

function wrapCanvasLines(ctx, text, maxWidth) {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let currentLine = "";

    for (let i = 0; i < words.length; i++) {
        const testLine = currentLine ? `${currentLine} ${words[i]}` : words[i];
        if (ctx.measureText(testLine).width <= maxWidth) {
            currentLine = testLine;
        } else {
            if (currentLine) lines.push(currentLine);
            currentLine = words[i];
        }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

function drawMiniAppIcon(ctx, x, y, size) {
    ctx.save();
    drawRoundedRectPath(ctx, x, y, size, size, size * 0.26);
    ctx.fillStyle = "#FCF9F2";
    ctx.fill();
    ctx.strokeStyle = "rgba(184, 134, 82, 0.65)";
    ctx.lineWidth = Math.max(1.4, size * 0.04);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size * 0.27, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(239, 228, 210, 0.85)";
    ctx.fill();

    drawFourPointStar(ctx, x + size / 2, y + size / 2, size * 0.25, size * 0.08, "#B88652");
    ctx.restore();
}

function drawSubtlePaperTexture(ctx, x, y, w, h) {
    ctx.save();
    ctx.fillStyle = "rgba(125, 110, 99, 0.032)";
    let seed = 4219;
    for (let i = 0; i < 420; i++) {
        seed = (seed * 16807) % 2147483647;
        const px = x + (seed % Math.floor(w));
        seed = (seed * 16807) % 2147483647;
        const py = y + (seed % Math.floor(h));
        const size = (i % 3 === 0) ? 2 : 1.3;
        ctx.fillRect(px, py, size, size);
    }
    ctx.restore();
}

function drawEditorialOrnament(ctx, cx, cy, halfSpan) {
    ctx.save();
    const gradLeft = ctx.createLinearGradient(cx - halfSpan, cy, cx - 18, cy);
    gradLeft.addColorStop(0, "rgba(184, 134, 82, 0.05)");
    gradLeft.addColorStop(1, "rgba(184, 134, 82, 0.55)");
    ctx.strokeStyle = gradLeft;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - halfSpan, cy);
    ctx.lineTo(cx - 18, cy);
    ctx.stroke();

    const gradRight = ctx.createLinearGradient(cx + 18, cy, cx + halfSpan, cy);
    gradRight.addColorStop(0, "rgba(184, 134, 82, 0.55)");
    gradRight.addColorStop(1, "rgba(184, 134, 82, 0.05)");
    ctx.strokeStyle = gradRight;
    ctx.beginPath();
    ctx.moveTo(cx + 18, cy);
    ctx.lineTo(cx + halfSpan, cy);
    ctx.stroke();

    drawFourPointStar(ctx, cx, cy, 8, 2.6, "#B88652");
    ctx.restore();
}

function renderStampCanvas() {
    const canvas = document.getElementById("stampCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const isTa = currentLang === "ta";
    const strings = UI_STRINGS[currentLang];
    const wishObj = getWishForToday();
    const wishText = isTa ? wishObj.ta : wishObj.en;
    const editionStr = String(getDailyEditionNumber()).padStart(2, "0");

    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = "alphabetic";

    const bgGrad = ctx.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H / 2, 920);
    bgGrad.addColorStop(0, "#F2EAE0");
    bgGrad.addColorStop(1, "#E2D5C3");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const sx = 76;
    const sy = 84;
    const sw = W - sx * 2;
    const sh = H - sy * 2;

    ctx.save();
    ctx.shadowColor = "rgba(42, 33, 28, 0.20)";
    ctx.shadowBlur = 36;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 18;
    drawStampPerforatedPath(ctx, sx, sy, sw, sh, 11, 38);
    ctx.fillStyle = "#FCF9F2";
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawStampPerforatedPath(ctx, sx, sy, sw, sh, 11, 38);
    ctx.clip();
    drawSubtlePaperTexture(ctx, sx, sy, sw, sh);
    ctx.restore();

    ctx.save();
    drawStampPerforatedPath(ctx, sx, sy, sw, sh, 11, 38);
    ctx.strokeStyle = "rgba(184, 134, 82, 0.34)";
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.restore();

    const fx = sx + 46;
    const fy = sy + 46;
    const fw = sw - 92;
    const fh = sh - 92;

    ctx.strokeStyle = "rgba(184, 134, 82, 0.52)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(fx, fy, fw, fh);

    ctx.strokeStyle = "rgba(184, 134, 82, 0.24)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(fx + 14, fy + 14, fw - 28, fh - 28);

    const cornerInset = 14;
    const bracketLen = 22;
    ctx.strokeStyle = "rgba(184, 134, 82, 0.72)";
    ctx.lineWidth = 2.2;
    const corners = [
        [fx + cornerInset, fy + cornerInset, 1, 1],
        [fx + fw - cornerInset, fy + cornerInset, -1, 1],
        [fx + cornerInset, fy + fh - cornerInset, 1, -1],
        [fx + fw - cornerInset, fy + fh - cornerInset, -1, -1]
    ];
    corners.forEach(([cx, cy, dx, dy]) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy + dy * bracketLen);
        ctx.lineTo(cx, cy);
        ctx.lineTo(cx + dx * bracketLen, cy);
        ctx.stroke();
    });

    const innerPadX = fx + 52;
    const innerRightX = fx + fw - 52;

    ctx.textAlign = "left";
    ctx.fillStyle = "#9A6C3E";
    ctx.font = '600 14px "Inter", sans-serif';
    ctx.fillText(isTa ? "இன்றைய வாழ்த்து" : "TODAY'S NOTE", innerPadX, fy + 66);

    ctx.fillStyle = "#5E5148";
    ctx.font = isTa
        ? '500 20px "Noto Sans Tamil", sans-serif'
        : '500 20px "Inter", sans-serif';
    ctx.fillText(formatTodayDate(currentLang), innerPadX, fy + 98);

    const boxW = 98;
    const boxH = 60;
    const boxX = innerRightX - boxW;
    const boxY = fy + 44;

    ctx.save();
    ctx.fillStyle = "rgba(239, 228, 210, 0.55)";
    ctx.fillRect(boxX, boxY, boxW, boxH);

    ctx.strokeStyle = "rgba(154, 108, 62, 0.62)";
    ctx.lineWidth = 1.8;
    ctx.strokeRect(boxX, boxY, boxW, boxH);

    ctx.setLineDash([2.5, 2.5]);
    ctx.strokeStyle = "rgba(154, 108, 62, 0.38)";
    ctx.lineWidth = 1;
    ctx.strokeRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8);
    ctx.setLineDash([]);

    ctx.fillStyle = "#9A6C3E";
    ctx.textAlign = "center";
    ctx.font = '600 10.5px "Inter", sans-serif';
    ctx.fillText("EDITION", boxX + boxW / 2, boxY + 23);

    ctx.fillStyle = "#2A211C";
    ctx.font = '600 20px "Playfair Display", Georgia, serif';
    ctx.fillText(`No. ${editionStr}`, boxX + boxW / 2, boxY + 47);
    ctx.restore();

    drawVintageDatePostmark(
        ctx,
        boxX - 70,
        boxY + 34,
        formatPostmarkStampDate(),
        -11
    );

    const headerBottomY = fy + 144;
    const signatureTopY = fy + fh - 182;
    const availableCenterH = signatureTopY - headerBottomY;
    const plaqueW = fw - 104;
    const plaqueX = fx + 52;
    const textMaxWidth = plaqueW - 76;

    let fontSize = isTa ? 34 : 42;
    let lines = [];
    let lineHeight = 0;

    while (fontSize >= 23) {
        ctx.font = isTa
            ? `500 ${fontSize}px "Noto Serif Tamil", serif`
            : `500 ${fontSize}px "Playfair Display", Georgia, serif`;
        lines = wrapCanvasLines(ctx, wishText, textMaxWidth);
        lineHeight = Math.round(fontSize * (isTa ? 1.68 : 1.48));
        if (lines.length * lineHeight <= availableCenterH - 190) break;
        fontSize -= 2;
    }

    const totalTextH = lines.length * lineHeight;
    const plaquePadTop = 74;
    const plaquePadBottom = 52;
    const plaqueH = totalTextH + plaquePadTop + plaquePadBottom;
    const ornamentOffset = 34;
    const totalCenterBlockH = plaqueH + ornamentOffset;

    const plaqueY = Math.round(headerBottomY + (availableCenterH - totalCenterBlockH) / 2);
    const firstLineY = plaqueY + plaquePadTop + fontSize * 0.78;

    ctx.save();
    ctx.shadowColor = "rgba(154, 108, 62, 0.11)";
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 10;
    drawRoundedRectPath(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 28);
    const plaqueGrad = ctx.createLinearGradient(plaqueX, plaqueY, plaqueX + plaqueW, plaqueY + plaqueH);
    plaqueGrad.addColorStop(0, "#F6ECDC");
    plaqueGrad.addColorStop(1, "#EFE1CB");
    ctx.fillStyle = plaqueGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRectPath(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 28);
    ctx.strokeStyle = "rgba(184, 134, 82, 0.44)";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    drawRoundedRectPath(ctx, plaqueX + 7, plaqueY + 7, plaqueW - 14, plaqueH - 14, 22);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    drawRoundedRectPath(ctx, W / 2 - 28, plaqueY + 24, 56, 4.5, 2.25);
    ctx.fillStyle = "rgba(184, 134, 82, 0.72)";
    ctx.fill();
    ctx.restore();

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(184, 134, 82, 0.34)";
    ctx.font = '600 56px "Playfair Display", Georgia, serif';
    ctx.fillText("“", W / 2, plaqueY + 66);

    ctx.fillStyle = "#231A15";
    ctx.font = isTa
        ? `500 ${fontSize}px "Noto Serif Tamil", serif`
        : `500 ${fontSize}px "Playfair Display", Georgia, serif`;

    lines.forEach((line, index) => {
        ctx.fillText(line, W / 2, firstLineY + index * lineHeight);
    });

    drawEditorialOrnament(ctx, W / 2, plaqueY + plaqueH + ornamentOffset, 136);

    const trimmedName = userName.trim();
    ctx.textAlign = "center";

    if (trimmedName.length > 0) {
        ctx.fillStyle = "#9A6C3E";
        ctx.font = isTa
            ? '600 15px "Noto Sans Tamil", sans-serif'
            : '600 14px "Inter", sans-serif';
        ctx.fillText(strings.stampFromHeader, W / 2, signatureTopY);

        ctx.fillStyle = "#2A211C";
        ctx.font = isTa
            ? '600 32px "Noto Serif Tamil", serif'
            : 'italic 600 38px "Playfair Display", Georgia, serif';
        ctx.fillText(`— ${trimmedName}`, W / 2, signatureTopY + 48);
    } else {
        ctx.fillStyle = "#6E5F55";
        ctx.font = isTa
            ? '500 22px "Noto Serif Tamil", serif'
            : 'italic 500 25px "Playfair Display", Georgia, serif';
        ctx.fillText(`— ${strings.stampDefaultSignoff}`, W / 2, signatureTopY + 28);
    }

    const imprintY = fy + fh - 56;
    ctx.strokeStyle = "rgba(184, 134, 82, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(fx + 140, imprintY - 26);
    ctx.lineTo(fx + fw - 140, imprintY - 26);
    ctx.stroke();

    const iconSize = 24;
    const gap = 10;
    ctx.font = isTa
        ? '500 16px "Noto Sans Tamil", sans-serif'
        : '500 16px "Inter", sans-serif';
    const imprintText = strings.stampImprint;
    const textW = ctx.measureText(imprintText).width;
    const totalImprintW = iconSize + gap + textW;
    const startImprintX = (W - totalImprintW) / 2;

    drawMiniAppIcon(ctx, startImprintX, imprintY - 17, iconSize);

    ctx.textAlign = "left";
    ctx.fillStyle = "#7D6E63";
    ctx.fillText(imprintText, startImprintX + iconSize + gap, imprintY + 1);
}

function getFormattedShareText() {
    const strings = UI_STRINGS[currentLang];
    const wishObj = getWishForToday();
    const wishText = currentLang === "ta" ? wishObj.ta : wishObj.en;
    const dateStr = formatTodayDate(currentLang);
    const trimmedName = userName.trim();

    let msg = `✦ Daily Wish (${dateStr})\n\n“${wishText}”`;
    if (trimmedName.length > 0) {
        msg += `\n\n— ${strings.wishesFromPrefix}${trimmedName}`;
    }
    msg += `\n\n${strings.shareInviteLine}`;
    return msg;
}

async function saveCanvasToNativeFile(canvas, fileName) {
    const Filesystem = getCapacitorPlugin("Filesystem");
    if (!Filesystem) return null;
    try {
        const dataUrl = canvas.toDataURL("image/png");
        const base64Data = dataUrl.split(",")[1];
        const res = await Filesystem.writeFile({
            path: fileName,
            data: base64Data,
            directory: "CACHE"
        });
        return res && res.uri ? res.uri : null;
    } catch (e) {
        return null;
    }
}

async function shareStampImage() {
    const strings = UI_STRINGS[currentLang];
    renderStampCanvas();
    const canvas = document.getElementById("stampCanvas");
    const fileName = `daily-wish-stamp-${getTodayKey()}.png`;
    const shareText = getFormattedShareText();

    // 1. Native Android Share Sheet via Capacitor Share + Filesystem
    const SharePlugin = getCapacitorPlugin("Share");
    if (SharePlugin) {
        try {
            const fileUri = await saveCanvasToNativeFile(canvas, fileName);
            if (fileUri) {
                await SharePlugin.share({
                    title: "Daily Wish",
                    text: shareText,
                    url: fileUri,
                    dialogTitle: "Daily Wish"
                });
                showToast(strings.sharedToast);
                return;
            }
        } catch (capErr) {
            if (capErr && String(capErr.message || "").toLowerCase().includes("cancel")) return;
        }
    }

    // 2. Web Share API fallback
    try {
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Canvas blob failed");

        const file = new File([blob], fileName, { type: "image/png" });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                files: [file],
                title: "Daily Wish",
                text: shareText
            });
            showToast(strings.sharedToast);
            return;
        }

        downloadStampImage();
    } catch (err) {
        if (err && err.name === "AbortError") return;
        downloadStampImage();
    }
}

async function downloadStampImage() {
    const strings = UI_STRINGS[currentLang];
    renderStampCanvas();
    const canvas = document.getElementById("stampCanvas");
    const fileName = `daily-wish-stamp-${getTodayKey()}.png`;

    // Native Android save to Documents / Pictures via Capacitor Filesystem
    const Filesystem = getCapacitorPlugin("Filesystem");
    if (Filesystem) {
        try {
            const dataUrl = canvas.toDataURL("image/png");
            const base64Data = dataUrl.split(",")[1];
            await Filesystem.writeFile({
                path: `DailyWish/${fileName}`,
                data: base64Data,
                directory: "DOCUMENTS",
                recursive: true
            });
            showToast(strings.savedToast);
            return;
        } catch (fsErr) {}
    }

    try {
        const dataUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.download = fileName;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(strings.savedToast);
    } catch (e) {
        showToast(strings.errorToast);
    }
}

async function copyWishText() {
    const strings = UI_STRINGS[currentLang];
    const textToCopy = getFormattedShareText();
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
        } else {
            const ta = document.createElement("textarea");
            ta.value = textToCopy;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
        }
        showToast(strings.copiedToast);
    } catch (e) {
        showToast(strings.errorToast);
    }
}

// =========================================================================
// 9. SUPPORT / TIP JAR MODAL & OFFLINE MERCHANT UPI QR GENERATOR
// =========================================================================
function buildUpiPaymentUri(amountStr) {
    const cleanId = (SUPPORT_UPI_ID || "").trim();
    const txnRef = "DW" + Date.now();
    return `upi://pay?pa=${encodeURIComponent(cleanId)}&pn=${encodeURIComponent(SUPPORT_PAYEE_NAME)}&tr=${txnRef}&tn=${encodeURIComponent("Daily Wish Support")}&am=${encodeURIComponent(amountStr)}&cu=INR`;
}

function generateQrMatrix(text) {
    const bytes = Array.from(new TextEncoder().encode(text));
    const versions = [
        { v: 1, size: 21, dataBytes: 19, ecBytes: 7, align: [] },
        { v: 2, size: 25, dataBytes: 34, ecBytes: 10, align: [6, 18] },
        { v: 3, size: 29, dataBytes: 55, ecBytes: 15, align: [6, 22] },
        { v: 4, size: 33, dataBytes: 80, ecBytes: 20, align: [6, 26] },
        { v: 5, size: 37, dataBytes: 108, ecBytes: 26, align: [6, 30] },
        { v: 6, size: 41, dataBytes: 136, ecBytes: 36, align: [6, 34] }
    ];
    const spec = versions.find(s => bytes.length + 2 <= s.dataBytes) || versions[versions.length - 1];
    const maxPayload = spec.dataBytes - 2;
    const payload = bytes.slice(0, maxPayload);

    const bits = [];
    const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4);
    pushBits(payload.length, 8);
    payload.forEach(b => pushBits(b, 8));
    pushBits(0, Math.min(4, spec.dataBytes * 8 - bits.length));
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
        let byte = 0;
        for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
        codewords.push(byte);
    }
    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < spec.dataBytes) {
        codewords.push(pads[padIdx % 2]);
        padIdx++;
    }

    const exp = new Uint8Array(512);
    const log = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
        exp[i] = x;
        log[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];

    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : exp[log[a] + log[b]]);
    let gen = [1];
    for (let i = 0; i < spec.ecBytes; i++) {
        const nextGen = new Array(gen.length + 1).fill(0);
        for (let j = 0; j < gen.length; j++) {
            nextGen[j] ^= gen[j];
            nextGen[j + 1] ^= gfMul(gen[j], exp[i]);
        }
        gen = nextGen;
    }

    const msg = codewords.concat(new Array(spec.ecBytes).fill(0));
    for (let i = 0; i < codewords.length; i++) {
        const coef = msg[i];
        if (coef !== 0) {
            for (let j = 1; j < gen.length; j++) {
                msg[i + j] ^= gfMul(gen[j], coef);
            }
        }
    }
    const allBytes = codewords.concat(msg.slice(codewords.length));
    const allBits = [];
    allBytes.forEach(b => {
        for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1);
    });

    const N = spec.size;
    const mod = Array.from({ length: N }, () => new Uint8Array(N));
    const isFunc = Array.from({ length: N }, () => new Uint8Array(N));

    const setFunc = (r, c, v) => {
        if (r >= 0 && r < N && c >= 0 && c < N) {
            mod[r][c] = v ? 1 : 0;
            isFunc[r][c] = 1;
        }
    };

    const placeFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
            for (let dc = -1; dc <= 7; dc++) {
                const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
                const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
                const inInner = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
                setFunc(r0 + dr, c0 + dc, inOuter && (onBorder || inInner) ? 1 : 0);
            }
        }
    };
    placeFinder(0, 0);
    placeFinder(0, N - 7);
    placeFinder(N - 7, 0);

    for (let i = 8; i < N - 8; i++) {
        setFunc(6, i, i % 2 === 0 ? 1 : 0);
        setFunc(i, 6, i % 2 === 0 ? 1 : 0);
    }

    for (const ar of spec.align) {
        for (const ac of spec.align) {
            if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= N - 9) || (ar >= N - 9 && ac <= 8)) {
                continue;
            }
            for (let dr = -2; dr <= 2; dr++) {
                for (let dc = -2; dc <= 2; dc++) {
                    const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
                    setFunc(ar + dr, ac + dc, dark ? 1 : 0);
                }
            }
        }
    }

    for (let i = 0; i <= 8; i++) {
        if (!isFunc[8][i]) setFunc(8, i, 0);
        if (!isFunc[i][8]) setFunc(i, 8, 0);
    }
    for (let i = 0; i < 8; i++) {
        setFunc(8, N - 1 - i, 0);
        if (i < 7) setFunc(N - 1 - i, 8, 0);
    }
    setFunc(N - 8, 8, 1);

    const fmt = 0x77c4;
    for (let i = 0; i < 15; i++) {
        const bit = (fmt >> (14 - i)) & 1;
        if (i < 6) setFunc(8, i, bit);
        else if (i === 6) setFunc(8, 7, bit);
        else if (i === 7) setFunc(8, 8, bit);
        else if (i === 8) setFunc(7, 8, bit);
        else setFunc(14 - i, 8, bit);

        if (i < 7) setFunc(N - 1 - i, 8, bit);
        else setFunc(8, N - 15 + i, bit);
    }

    let bitIdx = 0;
    let dir = -1;
    let col = N - 1;
    while (col > 0) {
        if (col === 6) col--;
        for (let step = 0; step < N; step++) {
            const r = dir === -1 ? N - 1 - step : step;
            for (let dc = 0; dc < 2; dc++) {
                const c = col - dc;
                if (!isFunc[r][c]) {
                    const rawBit = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
                    const maskedBit = rawBit ^ ((r + c) % 2 === 0 ? 1 : 0);
                    mod[r][c] = maskedBit;
                }
            }
        }
        dir = -dir;
        col -= 2;
    }
    return mod;
}

function renderSupportQrCanvas(amountStr) {
    const canvas = document.getElementById("upiQrCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const uri = buildUpiPaymentUri(amountStr);
    const matrix = generateQrMatrix(uri);
    const count = matrix.length;
    const quiet = 2;
    const cell = size / (count + quiet * 2);

    ctx.fillStyle = "#FBF8F1";
    ctx.fillRect(0, 0, size, size);

    ctx.fillStyle = "#2A211C";
    for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
            if (matrix[r][c]) {
                ctx.fillRect(
                    Math.floor((c + quiet) * cell),
                    Math.floor((r + quiet) * cell),
                    Math.ceil(cell),
                    Math.ceil(cell)
                );
            }
        }
    }
}

async function downloadSupportQrImage() {
    const strings = UI_STRINGS[currentLang];
    if (!SUPPORT_UPI_ID || SUPPORT_UPI_ID === "yourname@upi") {
        showToast(strings.upiPlaceholderToast);
        return;
    }
    const tier = SUPPORT_TIERS[selectedTierKey] || SUPPORT_TIERS.coffee;
    renderSupportQrCanvas(tier.numericAmount);
    const canvas = document.getElementById("upiQrCanvas");
    if (!canvas) return;
    const qrFileName = `daily-wish-upi-qr-${tier.numericAmount}.png`;
    const Filesystem = getCapacitorPlugin("Filesystem");
    if (Filesystem) {
        try {
            const base64Data = canvas.toDataURL("image/png").split(",")[1];
            await Filesystem.writeFile({
                path: `DailyWish/${qrFileName}`,
                data: base64Data,
                directory: "DOCUMENTS",
                recursive: true
            });
            showToast(strings.qrSavedToast);
            return;
        } catch (fsErr) {}
    }
    try {
        const link = document.createElement("a");
        link.download = qrFileName;
        link.href = canvas.toDataURL("image/png");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showToast(strings.qrSavedToast);
    } catch (e) {
        showToast(strings.errorToast);
    }
}

function updateSupportModalStrings() {
    const strings = UI_STRINGS[currentLang];
    document.getElementById("supportModalTitle").textContent = strings.supportTitle;
    document.getElementById("supportIntroNote").textContent = strings.supportIntro;
    document.getElementById("tierTeaTitle").textContent = strings.tierTeaTitle;
    document.getElementById("tierTeaSub").textContent = strings.tierTeaSub;
    document.getElementById("tierCoffeeTitle").textContent = strings.tierCoffeeTitle;
    document.getElementById("tierCoffeeSub").textContent = strings.tierCoffeeSub;
    document.getElementById("tierSpecialTitle").textContent = strings.tierSpecialTitle;
    document.getElementById("tierSpecialSub").textContent = strings.tierSpecialSub;
    document.getElementById("supportPlayFootnote").textContent = strings.supportFootnote;
    document.getElementById("paymentSheetHeader").textContent = strings.paymentHeader;
    document.getElementById("playBackBtn").textContent = strings.playBack;
    document.getElementById("playMethodLabel").textContent = strings.playMethod;
    document.getElementById("copyUpiBtnLabel").textContent = strings.copyUpiBtn;
    const dlQrLabel = document.getElementById("downloadQrBtnLabel");
    if (dlQrLabel) dlQrLabel.textContent = strings.downloadQrBtn;
    document.getElementById("markPaidBtnLabel").textContent = strings.markPaidBtn;
    document.getElementById("playPreviewNote").textContent = strings.playPreviewNote;
    document.getElementById("thankYouTitle").textContent = strings.thankYouTitle;
    document.getElementById("thankYouDesc").textContent = strings.thankYouDesc;
    document.getElementById("thankYouDoneLabel").textContent = strings.thankYouDone;

    const upiDisplay = document.getElementById("upiIdDisplay");
    if (upiDisplay) upiDisplay.textContent = SUPPORT_UPI_ID;
}

function openSupportModal() {
    updateSupportModalStrings();
    backToSupportTiers();

    const modal = document.getElementById("supportModal");
    const backdrop = document.getElementById("supportBackdrop");
    const sheet = document.getElementById("supportSheet");

    modal.classList.remove("hidden");
    requestAnimationFrame(() => {
        backdrop.classList.remove("opacity-0");
        backdrop.classList.add("opacity-100");
        sheet.classList.remove("translate-y-full", "opacity-0");
        sheet.classList.add("translate-y-0", "opacity-100");
    });
}

function closeSupportModal() {
    const modal = document.getElementById("supportModal");
    const backdrop = document.getElementById("supportBackdrop");
    const sheet = document.getElementById("supportSheet");

    backdrop.classList.remove("opacity-100");
    backdrop.classList.add("opacity-0");
    sheet.classList.remove("translate-y-0", "opacity-100");
    sheet.classList.add("translate-y-full", "opacity-0");

    setTimeout(() => {
        modal.classList.add("hidden");
    }, 280);
}

function selectSupportTier(tierKey) {
    selectedTierKey = tierKey;
    const tier = SUPPORT_TIERS[tierKey] || SUPPORT_TIERS.coffee;
    const strings = UI_STRINGS[currentLang];

    const titleMap = {
        tea: strings.tierTeaTitle,
        coffee: strings.tierCoffeeTitle,
        special: strings.tierSpecialTitle
    };

    document.getElementById("selectedTierIcon").textContent = tier.icon;
    document.getElementById("selectedTierName").textContent = titleMap[tierKey];
    document.getElementById("selectedTierPrice").textContent = tier.price;
    document.getElementById("upiIdDisplay").textContent = SUPPORT_UPI_ID;
    renderSupportQrCanvas(tier.numericAmount);

    const confirmBtn = document.getElementById("playConfirmBtn");
    confirmBtn.disabled = false;
    document.getElementById("playConfirmBtnLabel").textContent = `${strings.playConfirm} (${tier.price})`;

    document.getElementById("supportTiersView").classList.add("hidden");
    document.getElementById("supportThankYouView").classList.add("hidden");
    document.getElementById("playBillingView").classList.remove("hidden");
}

function backToSupportTiers() {
    document.getElementById("playBillingView").classList.add("hidden");
    document.getElementById("supportThankYouView").classList.add("hidden");
    document.getElementById("supportTiersView").classList.remove("hidden");
}

async function copySupportUpiId() {
    const strings = UI_STRINGS[currentLang];
    if (!SUPPORT_UPI_ID || SUPPORT_UPI_ID === "yourname@upi") {
        showToast(strings.upiPlaceholderToast);
        return;
    }
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(SUPPORT_UPI_ID);
        } else {
            const ta = document.createElement("textarea");
            ta.value = SUPPORT_UPI_ID;
            ta.style.position = "fixed";
            ta.style.opacity = "0";
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
        }
        showToast(strings.upiCopiedToast);
    } catch (e) {
        showToast(strings.errorToast);
    }
}

function showSupportThankYou() {
    document.getElementById("playBillingView").classList.add("hidden");
    document.getElementById("supportThankYouView").classList.remove("hidden");
}

async function confirmSupportPayment() {
    const strings = UI_STRINGS[currentLang];
    const tier = SUPPORT_TIERS[selectedTierKey] || SUPPORT_TIERS.coffee;

    if (!SUPPORT_UPI_ID || SUPPORT_UPI_ID === "yourname@upi") {
        showToast(strings.upiPlaceholderToast);
        return;
    }

    const upiUrl = buildUpiPaymentUri(tier.numericAmount);
    const link = document.createElement("a");
    link.href = upiUrl;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// =========================================================================
// 10. GENTLE TOAST, EVENT BINDINGS & APP INITIALIZATION
// =========================================================================
let toastTimeout = null;
function showToast(msg) {
    const toastEl = document.getElementById("toast");
    const msgEl = document.getElementById("toastMessage");
    if (!toastEl || !msgEl) return;

    msgEl.textContent = msg;
    toastEl.classList.remove("opacity-0", "translate-y-2");
    toastEl.classList.add("opacity-100", "translate-y-0");

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toastEl.classList.remove("opacity-100", "translate-y-0");
        toastEl.classList.add("opacity-0", "translate-y-2");
    }, 2800);
}

let eventsBound = false;
function bindUIEvents() {
    if (eventsBound) return;
    eventsBound = true;

    const bindClick = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("click", fn);
    };

    bindClick("btnDownloadManifest", downloadManifestJsonFile);
    bindClick("btnDownloadSw", downloadServiceWorkerFile);
    bindClick("btnDownloadIcon512", () => downloadStoreIconPng(512));
    bindClick("btnDownloadIcon192", () => downloadStoreIconPng(192));
    bindClick("btnDownloadBanner", downloadFeatureBannerPng);

    bindClick("notifBannerBtn", handleNotificationTap);
    bindClick("bellBtn", openReminderModal);
    bindClick("btnLangEn", () => setLanguage("en"));
    bindClick("btnLangTa", () => setLanguage("ta"));

    const wishBox = document.getElementById("wishHighlightBox");
    if (wishBox) {
        wishBox.addEventListener("click", pulseWishCard);
        wishBox.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                pulseWishCard();
            }
        });
    }

    bindClick("shareBtn", openShareModal);
    bindClick("supportTriggerBtn", openSupportModal);

    bindClick("reminderBackdrop", closeReminderModal);
    bindClick("closeReminderBtn", closeReminderModal);
    bindClick("reminderSwitchBtn", toggleReminderEnabled);
    document.querySelectorAll(".time-preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => selectReminderTime(btn.getAttribute("data-time")));
    });
    const customTimeInput = document.getElementById("customReminderTimeInput");
    if (customTimeInput) {
        customTimeInput.addEventListener("change", (e) => selectReminderTime(e.target.value));
    }
    bindClick("testNotifBtn", triggerTestMorningNotification);

    bindClick("shareBackdrop", closeShareModal);
    bindClick("closeShareBtn", closeShareModal);
    const nameInput = document.getElementById("userNameInput");
    if (nameInput) {
        nameInput.addEventListener("input", (e) => handleNameChange(e.target.value));
    }
    bindClick("clearNameBtn", clearUserName);
    bindClick("shareStampBtn", shareStampImage);
    bindClick("downloadStampBtn", downloadStampImage);
    bindClick("copyTextBtn", copyWishText);

    bindClick("supportBackdrop", closeSupportModal);
    bindClick("closeSupportBtn", closeSupportModal);
    document.querySelectorAll(".support-tier-btn").forEach((btn) => {
        btn.addEventListener("click", () => selectSupportTier(btn.getAttribute("data-tier")));
    });
    bindClick("playBackBtn", backToSupportTiers);
    bindClick("downloadQrBtn", downloadSupportQrImage);
    bindClick("copyUpiBtn", copySupportUpiId);
    bindClick("playConfirmBtn", confirmSupportPayment);
    bindClick("markPaidBtn", showSupportThankYou);
    bindClick("thankYouDoneBtn", closeSupportModal);
}

function initApp() {
    bindUIEvents();

    const params = new URLSearchParams(window.location.search);
    if (params.get("assets") === "1") {
        const overlay = document.getElementById("assetExporterOverlay");
        if (overlay) overlay.classList.remove("hidden");
    }

    const savedLang = safeGetStorage("dw_lang", "en");
    currentLang = savedLang === "ta" ? "ta" : "en";

    userName = safeGetStorage("dw_user_name", "");
    reminderEnabled = safeGetStorage("dw_reminder_enabled", "1") !== "0";
    reminderTime = safeGetStorage("dw_reminder_time", "09:00");

    if ("Notification" in window && Notification.permission === "default") {
        const askOnceOnFirstTap = () => {
            requestSystemNotificationPermission();
            document.removeEventListener("pointerdown", askOnceOnFirstTap);
        };
        document.addEventListener("pointerdown", askOnceOnFirstTap, { once: true });
    }

    getDailyEditionNumber();
    registerRealServiceWorker();
    syncReminderWithServiceWorker();
    scheduleNativeDailyReminder();
    renderMainScreen(false);
    loadWishesFromGoogleSheet();

    checkScheduledMorningNotification();
    setInterval(checkScheduledMorningNotification, 15000);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}