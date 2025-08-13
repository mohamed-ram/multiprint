document.addEventListener("DOMContentLoaded", function () {
  // تهيئة القائمة المتنقلة
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      this.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.style.overflow = navLinks.classList.contains("active")
        ? "hidden"
        : "";
    });

    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // تأثير التمرير للشريط العلوي
  const nav = document.querySelector(".nav");
  if (nav) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 50) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
  }

  // تأثيرات التمرير للعناصر
  const animateOnScroll = () => {
    const elements = document.querySelectorAll(
      ".feature, .step, .pricing-card, .section-title"
    );

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  };

  // تهيئة العناصر بالشفافية
  document.querySelectorAll(".feature, .step, .pricing-card").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  // إضافة مستمع لحدث التمرير
  window.addEventListener("scroll", animateOnScroll);
  window.addEventListener("load", animateOnScroll);

  // تهيئة نموذج الاتصال
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());
      console.log("Form submitted:", data);

      // عرض رسالة نجاح
      const successMsg = document.createElement("div");
      successMsg.className = "form-success";
      successMsg.textContent = "تم إرسال طلبك بنجاح! سنتواصل معك قريبًا.";
      contactForm.appendChild(successMsg);

      // إخفاء الرسالة بعد 5 ثواني
      setTimeout(() => {
        successMsg.style.opacity = "0";
        setTimeout(() => successMsg.remove(), 500);
      }, 5000);

      contactForm.reset();
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // إغلاق جميع العناصر الأخرى
      faqItems.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
        }
      });

      // تبديل العنصر الحالي
      item.classList.toggle("active");
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const testimonials = [
    {
      name: "مكتبة المهندس",
      text: "أي حد شغال في الطباعة لازم يستخدم برنامج MultiPrint، بيوفر وقت ومجهود وبنطبع الملفات كلها دفعة واحدة، بجد تسلم إيدك يا بشمهندس"
    },
    {
      name: "مكتبة خالد",
      text: "كنت بستخدم برامج كتير، بس حقيقي دا أفضل برنامج طباعة استخدمته وبرشحه طبعا لأي حد عنده مكتبة أو مركز طباعة."
    },
    {
      name: "مركز المتميز للطباعة",
      text: "دايما كنا بنعاني من التقييمات الخاصة بالطلبة؛ لأنهم مش محتاجين أول صفحة وآخر صفحة، دلوقت بضغطة واحدة بقدر احذفهم واطبع الملفات كلها بضغطة واحدة."
    },
    {
      name: "مكتبة قرطبة",
      text: "إحنا فعلا كنا منتظرين برنامج نقدر من خلاله نطبع بنظام الأوردر الواحد؛ علشان ننجز في الوقت ونشغل الطابعات كلها مع بعض، ودا اللي برنامج MultiPrint عمله."
    },
    {
      name: "مكتبات IBook",
      text: "بنستخدم البرنامج بشكل يومي، بيوفر علينا وقت ومجهود خرافي، وبيفرق معانا جدا وقت الزحمة."
    },
    {
      name: "مكتبة رسالة",
      text: "افضل استثمار عملته في المكتبة اني اشتركت في البرنامج دا، كل حاجة محتاجها في الطباعه بعملها من خلاله، سريع جدا، واحسن حاجة اني بطبع على كل الطابعات مرة واحدة"
    },
    {
      name: "مطبعة الأوائل",
      text: "فكرة انك تطبع على اكتر من طابعه في نفس الوقت، فكرة هايلة حقيقي. برنامج ممتاز."
    },
    {
      name: "مكتبة الجامعة",
      text: "برنامج هايل، برفع كل الملفات مرة واحدة، بدي اوردر واحد على كل الطابعات، تسلم يا هندسة."
    },
    {
      name: "مكتبة الطلبة",
      text: "برنامج سهل في التعامل وفيه كل خيارات الطباعة اللي محتاجينها، واحلى حاجة اني بقدر اطبع ملفات كتير بوكليت من غير ما افتحهم واحد واحد."
    },
    {
      name: "مكتبة الطلبة",
      text: "برنامج سهل في التعامل وفيه كل خيارات الطباعة اللي محتاجينها، واحلى حاجة اني بقدر اطبع ملفات كتير بوكليت من غير ما افتحهم واحد واحد."
    },
    {
      name: "مكتبة إقرأ",
      text: "اكيد طبعا برشح البرنامج لأي حد بيطبع كتير، وفعلا هيوفر عليه وقت ومجهود"
    },
    {
      name: "مركز CopyPrint",
      text: "فعلا البرنامج فرق معانا كتير خصوصا وقت الزحمة، واحسن حاجة عملتها في المركز عندي اني استخدمت برنامج MultiPrintK، تسلم إيدك يا هندسة"
    },
    {
      name: "مكتبة وحيد",
      text: "اعتدنا البرنامج في كل الفروع طبعا وبنرشحه لأي حد محتاج يسرع شغله وينجز معاه وقت الزحمة."
    },
    {
      name: "مكتبة الأهرام",
      text: "اشتركت في البرنامج من حوالي 3 شهور وبفضل الله بستخدمه بشكل يومي من وقتها، والبشمهندس متعاون معانا لو فيه حاجة مش مفهومة أو حاجة محتاجين نضيفها للبرنامج، تسلم ايديكم."
    }
  ];

  const track = document.querySelector(".testimonials-track");
  const viewport = document.querySelector(".testimonials-viewport");
  let currentIndex = 0;
  let cardWidth;
  let autoScrollInterval;

  function createCards() {
    track.innerHTML = "";
    testimonials.forEach((testimonial, index) => {
      const card = document.createElement("div");
      card.className = "testimonial-card";
      card.dataset.index = index;
      card.innerHTML = `
                <div class="client-info">
                    <div class="client-name">${testimonial.name}</div>
                </div>
                <div class="testimonial-text">"${testimonial.text}"</div>
            `;
      track.appendChild(card);
    });
    updateCardWidth();
    updateCarousel();
  }

  function updateCardWidth() {
    const viewportWidth = viewport.offsetWidth;
    cardWidth = viewportWidth * 0.33; // 30% من عرض viewport لكل بطاقة
    document.querySelectorAll(".testimonial-card").forEach((card) => {
      card.style.flex = `0 0 ${cardWidth - 20}px`;
    });
  }

  function updateCarousel() {
    const cards = Array.from(document.querySelectorAll(".testimonial-card"));

    // إعادة ترتيب الكروت ديناميكيًا
    const reorderedTestimonials = [];
    for (let i = -2; i <= 2; i++) {
      let index =
        (currentIndex + i + testimonials.length) % testimonials.length;
      reorderedTestimonials.push(testimonials[index]);
    }

    track.innerHTML = "";
    reorderedTestimonials.forEach((testimonial, i) => {
      const card = document.createElement("div");
      card.className = "testimonial-card";
      if (i === 1) card.classList.add("active"); // جعل البطاقة الوسطى هي النشطة
      card.innerHTML = `
                <div class="client-info">
                    <div class="client-name">${testimonial.name}</div>
                </div>
                <div class="testimonial-text">"${testimonial.text}"</div>
            `;
      track.appendChild(card);
    });

    // تحديث عرض البطاقات بعد إعادة الترتيب
    updateCardWidth();
  }

  function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      updateCarousel();
    }, 5000); // تحريك كل 5 ثواني
  }

  function stopAutoScroll() {
    clearInterval(autoScrollInterval);
  }

  // بدء التشغيل التلقائي عند تحميل الصفحة
  createCards();
  startAutoScroll();

  // إيقاف التشغيل التلقائي عند تمرير الماوس فوق الشهادات
  track.addEventListener("mouseenter", stopAutoScroll);
  track.addEventListener("mouseleave", startAutoScroll);

  window.addEventListener("resize", updateCardWidth);
});
