document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Animations (스크롤 시 요소 나타남)
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (entry.target.id === 'storeCounter') startCounter();
            }
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));

    // 2. 3D Tilt Effect (메뉴 카드 기울기 효과)
    const cards = document.querySelectorAll('.menu-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left - rect.width/2) / 10;
            const y = (e.clientY - rect.top - rect.height/2) / 10;
            card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    });

    // 3. Counter (매장 수 카운팅 애니메이션)
    function startCounter() {
        const counter = document.getElementById('storeCounter');
        if (counter.innerText !== "0") return;
        let count = 0;
        const target = 350;
        const timer = setInterval(() => {
            count += 5;
            counter.innerText = count;
            if (count >= target) clearInterval(timer);
        }, 20);
    }
});

/**
 * 메뉴 필터링 기능
 * @param {string} category 필터링할 카테고리
 */
function filterMenu(category) {
    const items = document.querySelectorAll('.menu-card');
    const btns = document.querySelectorAll('.tab-item');
    
    // 버튼 활성화 상태 업데이트
    btns.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // 아이템 필터링
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

/**
 * 쿠폰 다운로드 시뮬레이션
 * @param {HTMLElement} btn 클릭된 버튼 요소
 */
function downloadCoupon(btn) {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = '#28a745';
    const card = btn.closest('.coupon-card');
    if (card) {
        card.style.borderColor = '#28a745';
    }
}