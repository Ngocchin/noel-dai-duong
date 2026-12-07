/**
 * 界面：加载遮罩、上传按钮、首次引导、保存图片、快捷键、状态条。
 */
import { STATE } from './config.js';
import { handleImageUpload } from './photos.js';
import { saveImage } from './capture.js';
import { isDemoMode } from './demo.js';

const SEEN_KEY = 'ocean-christmas-tree:onboarded';
const GREETINGS = [
    'Chúc bạn một mùa Giáng Sinh an lành. Mong những người bạn thương luôn ở gần, nỗi lo dần khép lại và lòng bạn còn đủ dịu dàng để tin vào điều tốt đẹp.',
    'Sau một năm nhiều cố gắng, mong bạn có những ngày thật chậm: được nghỉ ngơi, được lắng nghe và được ở bên những người khiến mình thấy bình yên.',
    'Mong ánh đèn đêm nay nhắc bạn rằng sau ngày dài vẫn có vòng tay ấm, một mái nhà chờ đón và những khởi đầu mới đang ở phía trước.',
    'Chúc bạn can đảm bắt đầu điều mình hằng mong, bình yên buông điều đã cũ và đủ may mắn để gặp đúng người vào đúng thời điểm.',
    'Dẫu năm qua có lúc chông chênh, mong bạn nhớ mình đã đi xa đến nhường nào. Chúc bạn được yêu thương, nghỉ ngơi và mỉm cười nhiều hơn.',
    'Chúc gia đình bạn một mùa lễ bình an. Mong những chuyến đi đều trở về, khoảng cách được rút ngắn và tiếng cười lại đầy trong căn nhà.',
    'Mong những điều tử tế bạn âm thầm trao đi sẽ quay về đúng lúc, như con sóng xanh luôn tìm được đường trở lại bờ.',
    'Chúc bạn luôn có ánh sáng để bước tiếp, có người để sẻ chia và một nơi trở về khiến trái tim thấy mình được yêu thương.',
    'Mùa đông này, mong bạn thôi phải vội vàng. Hãy dành chút thời gian cho bản thân và nhận ra hạnh phúc đôi khi chỉ là được bình yên.',
    'Chúc những ước mơ còn dang dở tìm được ngày nở hoa. Cứ đi từng bước thôi; biển rộng cũng bắt đầu từ một giọt nước.',
    'Mong năm mới đem đến cho bạn những cuộc gặp chân thành, những cơ hội xứng đáng và đủ bình yên để tận hưởng điều mình đã có.',
    'Chúc những người xa nhau sớm có dịp sum vầy; chúc những trái tim mỏi mệt tìm lại niềm vui và cảm giác mình không phải một mình.',
];

let statusEl = null;
let debugEl = null;
let onboardingEl = null;

export function initUI() {
    statusEl = document.getElementById('status-info');
    debugEl = document.getElementById('debug-info');
    onboardingEl = document.getElementById('onboarding');
    showRandomGreeting();

    document.getElementById('file-input').addEventListener('change', handleImageUpload);
    document.getElementById('folder-input').addEventListener('change', handleImageUpload);
    document.getElementById('save-btn').addEventListener('click', onSave);
    document.getElementById('help-btn').addEventListener('click', () => toggleOnboarding(true));
    document.getElementById('onboarding-close').addEventListener('click', () => toggleOnboarding(false));

    window.addEventListener('keydown', onKeyDown);

    if (!isDemoMode() && !hasSeenOnboarding()) toggleOnboarding(true);
}

/* ---------- 首次引导 ---------- */

function hasSeenOnboarding() {
    // 隐私模式下 localStorage 会直接抛异常，读不到就当没看过，无伤大雅
    try {
        return localStorage.getItem(SEEN_KEY) === '1';
    } catch {
        return false;
    }
}

function toggleOnboarding(show) {
    if (!onboardingEl) return;
    onboardingEl.hidden = !show;
    document.body.classList.toggle('onboarding-open', show);

    if (show) return;
    try {
        localStorage.setItem(SEEN_KEY, '1');
    } catch {
        // 存不下就算了，下次再弹一遍也不是什么大问题
    }
}

function showRandomGreeting() {
    const greeting = GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    document.getElementById('greeting-text').textContent = greeting;
    document.getElementById('onboarding-greeting-text').textContent = greeting;
}

/* ---------- 保存图片 ---------- */

async function onSave(e) {
    const btn = e.currentTarget;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Đang lưu…';

    try {
        const ok = await saveImage();
        btn.textContent = ok ? 'Đã lưu' : 'Lỗi';
    } catch (err) {
        console.error('[tree] 保存图片失败', err);
        btn.textContent = 'Lỗi';
    }

    setTimeout(() => {
        btn.textContent = label;
        btn.disabled = false;
    }, 1600);
}

/* ---------- 快捷键 ---------- */

function onKeyDown(e) {
    // 在输入框里打字时不触发快捷键
    if (e.target instanceof HTMLInputElement) return;
    // 放过一切组合键：Cmd/Ctrl+S 是「保存网页」，不该把树炸开；
    // Cmd+H 是 macOS 的隐藏窗口，Ctrl+D 是加书签，都不该被我们截胡。
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    // 演示模式接管了形态切换，按键掺和进来只会打架
    if (isDemoMode()) return;

    if (e.key === 'Escape') {
        toggleOnboarding(false);
        return;
    }

    switch (e.key.toLowerCase()) {
        case 'h':
            // 隐藏全部 UI，方便截图 / 录屏当壁纸
            document.body.classList.toggle('ui-hidden-all');
            break;
        case 'd':
            // 手势调试数值默认藏起来，需要调阈值时按 D 打开
            document.body.classList.toggle('debug-visible');
            break;
        case 't':
            STATE.mode = 'TREE';
            STATE.focusTarget = null;
            break;
        case 's':
            STATE.mode = 'SCATTER';
            STATE.focusTarget = null;
            break;
    }
}

/* ---------- 状态显示 ---------- */

/** 面向用户的一行提示。 */
export function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
}

/** 手势原始数值，只有按过 D 才可见。 */
export function setDebug(text) {
    if (debugEl) debugEl.textContent = text;
}

export function hideLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 800);
}
