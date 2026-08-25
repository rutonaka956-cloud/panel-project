// ฟังก์ชัน 1: ยิงตัว (Shoot Function)
function shootFunction() {
    const content = document.getElementById('content');
    const messages = [
        '🎯 บูม! ยิงตัวสำเร็จ!',
        '💥 ฮิต! ตัวเดินหัว',
        '🚀 บาม! พลังเต็มแรง',
        '⚡ ซูบ! ยิงสะเบ็ดมาเต็มๆ',
        '🎪 วิ่นๆ ตัวโดนหัวแล้ว!'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    content.textContent = randomMessage;
    content.classList.remove('transparent');
    content.classList.add('visible');
    
    // เอฟเฟค animation
    content.style.animation = 'none';
    setTimeout(() => {
        content.style.animation = 'pulse 0.6s ease';
    }, 10);
    
    showNotification('ยิงตัวเปิดมองทะลุ! ✨');
}

// ฟังก์ชัน 2: มองทะลุ (Transparent Function)
function transparentFunction() {
    const content = document.getElementById('content');
    const messages = [
        '👁️ มองทะลุ... เห็นแล้ว!',
        '🔍 โปร่งแสงขึ้น',
        '✨ เห็นทะลุ ชัดเจนขึ้น',
        '🌟 ภาพชัด ปลายรูปร่าง',
        '🎬 ฉากจะชัดขึ้นเรื่อยๆ'
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    content.textContent = randomMessage;
    content.classList.remove('visible');
    content.classList.add('transparent');
    
    showNotification('มองทะลุเปิดแล้ว! 👁️');
}

// แสดง Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// CSS Animation สำหรับ pulse effect
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);