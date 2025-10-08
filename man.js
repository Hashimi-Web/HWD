 window.addEventListener ("load",()=>{setTimeout(()=>{const intro = 
      document.getElementById("flag-intro"); 
      intro.style.transition ="opacity 4s ease-in-out"; 
      intro.style.opacity = "0";
      setTimeout(()=>{
        intro.style.display = "none";
        document.getElementById("main-content").style.display = "block";
      }, 4000);
    }); })
  

// ساده و سبک: منو موبایل، فیلتر نمونه‌کار و ارسال فرم با اعتبارسنجی ساده
document.addEventListener('DOMContentLoaded', () => {
    // منو موبایل
    const menuBtn = document.getElementById('menuBtn');
    const nav = document.getElementById('nav');
    menuBtn.addEventListener('click', () => {
      if (nav.style.display === 'flex') {
        nav.style.display = 'none';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.gap = '10px';
        nav.style.background = 'rgba(2,6,23,0.9)';
        nav.style.padding = '12px';
        nav.style.position = 'absolute';
        nav.style.right = '16px';
        nav.style.top = '60px';
        nav.style.borderRadius = '8px';
      }
    });
  
    // فیلتر نمونه‌کارها
    const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
    const projects = Array.from(document.querySelectorAll('.project'));
  
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        projects.forEach(p => {
          if (filter === 'all' || p.dataset.type === filter) {
            p.style.display = '';
            // انیمیشن ورود
            requestAnimationFrame(()=> p.classList.add('inview'));
          } else {
            p.style.display = 'none';
          }
        });
      });
    });
  
    // اعتبارسنجی فرم (نمونه)
    const form = document.getElementById('contactForm');
    const formNote = document.getElementById('formNote');
  
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if (!name || !email) {
        formNote.textContent = 'please fill the blank space.';
        return;
      }
      // شبیه‌سازی ارسال (در عمل باید با fetch به سرور بفرستی)
      formNote.textContent = 'Sending ......';
      setTimeout(() => {
        formNote.textContent = 'Your request has been saved successfully we will contact you!';
        form.reset();
      }, 900);
    });
  
    // ورود المان‌ها هنگام اسکرول: intersection observer ساده
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('inview');
          // یکبار اجرا شود
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  
    document.querySelectorAll('.section, .hero-text, .card, .service-card, .project').forEach(el => observer.observe(el));
  });

  function toggleMode() {
    document.getElementById("mainSection").classList.toggle("dark");
  }