import { defineStore } from 'pinia'
import { ref } from "vue";

export const usePersonInformationStore = defineStore('personInformation', {
  state: () => {
    return {
      language: 'fa',
        fa: {
            name: "مهدی چاوشی",
            role: "توسعه‌دهنده فرانت‌اند",

            aboutSummary:
                    "توسعه‌دهنده فرانت‌اند با بیش از چهار سال تجربه حرفه‌ای در طراحی و توسعه وب‌اپلیکیشن‌های مدرن، مقیاس‌پذیر و کاربرمحور. علاقه‌مند به خلق تجربه‌های دیجیتال باکیفیت و تبدیل ایده‌ها به راهکارهای نرم‌افزاری کاربردی.",

            aboutDetailed:
                    "من مهدی چاوشی، توسعه‌دهنده فرانت‌اند و مهندس کامپیوتر هستم. تخصص من طراحی و توسعه وب‌اپلیکیشن‌های مدرن، مقیاس‌پذیر، واکنش‌گرا و کاربرمحور با استفاده از فناوری‌هایی مانند Angular، React، Next.js، Vue.js، Nuxt.js، TypeScript، Tailwind CSS و Vuetify است.\n" +
                    "\n" +
                    "با بیش از چهار سال تجربه حرفه‌ای در توسعه فرانت‌اند، در طراحی و پیاده‌سازی سامانه‌های سازمانی، داشبوردهای مدیریتی، پلتفرم‌های تأمین مالی جمعی، فروشگاه‌های اینترنتی و اپلیکیشن‌های پیش‌رونده وب (PWA) مشارکت داشته‌ام. در این مدت، در توسعه بیش از ۱۰ پروژه عملیاتی (Production) و طراحی بیش از ۲۰۰ کامپوننت رابط کاربری قابل استفاده مجدد نقش داشته‌ام. علاوه بر توسعه فرانت‌اند، تجربه عملی همکاری در توسعه بک‌اند با Node.js، Express.js، PostgreSQL، Prisma ORM، Next.js و Nuxt.js را نیز دارم.\n" +
                    "\n" +
                    "دارای مدرک کارشناسی ارشد معماری سیستم‌های کامپیوتری از دانشگاه تبریز هستم. موضوع پایان‌نامه من ترکیب منطق فازی و فناوری بلاک‌چین با یادگیری فدرال، با هدف محافظت از مدل جهانی در برابر به‌روزرسانی‌های آلوده (Poisoned Updates) بوده است. همچنین نویسنده اول مقاله‌ای با عنوان «پیاده‌سازی بهینه یک مدل سبک هوش مصنوعی برای تشخیص دست‌خط روی FPGA» هستم که در کنفرانس IEEE منتشر شده است.\n" +
                    "\n" +
                    "به یادگیری فناوری‌های جدید، به‌کارگیری اصول معماری نرم‌افزار تمیز، بهینه‌سازی عملکرد اپلیکیشن‌ها و ایجاد تجربه‌های کاربری باکیفیت علاقه‌مندم. همواره از مواجهه با چالش‌های فنی و مشارکت در توسعه راهکارهای نوآورانه، به‌ویژه در حوزه توسعه مدرن فرانت‌اند، استقبال می‌کنم.",

            address:
                    "ایران، تبریز، چایکنار، بعد از پل منصور، روبروی شهرداری منطقه یک، برج مشاوران، واحد B5",
            phoneNumber: "۰۹۱۴۱۰۲۳۶۸۲",
            emailAddress: "Mahdichavoshi14@gmail.com",
            englishPhoneNumber: "+989141023682",
            addressUrl:
                    "https://www.google.com/maps/place/Moshaveran+Tower/@38.0763484,46.3095145,21z/data=!4m6!3m5!1s0x401a052aefbfeee9:0x3faa45e6647041dd!8m2!3d38.0763197!4d46.3093364!16s%2Fg%2F1pp2wz0_x?entry=ttu",

            socialMedias: [
                {
                    title: "instagram",
                    iconClass: { "pi-instagram": true },
                    link: "https://instagram.com/mahdi_turrkk",
                },
                {
                    title: "github",
                    iconClass: { "pi-github": true },
                    link: "https://github.com/mahdi-chavoshi80",
                },
                {
                    title: "linkedin",
                    iconClass: { "pi-linkedin": true },
                    link: "https://linkedin.com/in/mahdi-chavoshi",
                },
                {
                    title: "telegram",
                    iconClass: { "pi-telegram": true },
                    link: "https://t.me/mahdi_turrkk",
                },
            ],

            skills: [
                {
                    title: "Angular",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/7330accdbc47e2dc0c19789a48533c4a3c50fe58/icons/angular/angular-original.svg",
                },
                {
                    title: "Vue.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/vuejs/vuejs-original.svg",
                },
                {
                    title: "React",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/7330accdbc47e2dc0c19789a48533c4a3c50fe58/icons/react/react-original.svg",
                },
                {
                    title: "Nuxt.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/nuxtjs/nuxtjs-original.svg",
                },
                {
                    title: "Tailwind CSS",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/tailwindcss/tailwindcss-plain.svg",
                },
                {
                    title: "Vuetify",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/vuetify/vuetify-original.svg",
                },
                {
                    title: "JavaScript",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/javascript/javascript-original.svg",
                },
                {
                    title: "TypeScript",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/typescript/typescript-original.svg",
                },
                {
                    title: "Figma",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/figma/figma-original.svg",
                },
                {
                    title: "Node.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/nodejs/nodejs-original.svg",
                },
                {
                    title: "Express.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/express/express-original.svg",
                },
                {
                    title: "Linux",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/linux/linux-original.svg",
                },
            ],

            educations: [
                {
                    fieldOfStudy: "معماری سیستم‌های کامپیوتری",
                    degree: "کارشناسی ارشد",
                    start: "۱۴۰۲",
                    end: "۱۴۰۴",
                    institution: "دانشگاه تبریز",
                    institutionLogo: "/tabrizUniversity.png",
                },
                {
                    fieldOfStudy: "مهندسی کامپیوتر",
                    degree: "کارشناسی",
                    start: "۱۳۹۸",
                    end: "۱۴۰۲",
                    institution: "دانشگاه تبریز",
                    institutionLogo: "/tabrizUniversity.png",
                },
            ],

            experiences: [
                {
                    companyName: "شرکت توسعه‌دهندگان نرم‌افزار درناتک",
                    role: "هم‌بنیان‌گذار و توسعه‌دهنده فرانت‌اند",
                    start: "۱۴۰۱",
                    end: "تاکنون",
                    projects: "Merkato24.com - Dornatech.ir",
                },
                {
                    companyName: "فعالیت فریلنسری",
                    role: "توسعه‌دهنده فرانت‌اند",
                    start: "۱۴۰۱",
                    end: "تاکنون",
                    projects:
                            "X-UI Panel Manager - Danayan Crowd - Zarin Crowd - Award Maven - Consulting Platform",
                },
            ],

            projects: [
                {
                    title: "همیار (سامانه جستجوی مربی برای فرزندان)",
                    imgSrc: "/hamyar.webp",
                    link: "https://hamyar.mortazapashapour.com",
                    description:
                            "مشارکت در طراحی و توسعه فرانت‌اند سامانه‌ای برای جستجو و انتخاب مربی مناسب برای فرزندان با استفاده از Vue.js، Tailwind CSS و TypeScript. همچنین توسعه سرویس‌های بک‌اند با Nuxt.js، PostgreSQL و Prisma ORM، شامل پیاده‌سازی APIهای RESTful، طراحی مدل‌های پایگاه داده، احراز هویت، قابلیت‌های مدیریتی، پردازش داده‌ها و رابط‌های کاربری واکنش‌گرا.",
                    technologies:
                            "Vue.js، TypeScript، Nuxt.js، Tailwind CSS، PostgreSQL، Prisma ORM، REST API",
                    role: "توسعه‌دهنده بک‌اند و مشارکت در توسعه فرانت‌اند",
                },
                {
                    title: "سامانه سفارش آنلاین غذا",
                    imgSrc: "/food-ordering.webp",
                    description:
                            "مشارکت در طراحی و توسعه فرانت‌اند یک سامانه ماژولار سفارش آنلاین غذا با استفاده از Angular و TypeScript. همچنین توسعه بک‌اند با Node.js، Express.js، PostgreSQL و Prisma ORM، شامل پیاده‌سازی APIهای RESTful، طراحی مدل‌های پایگاه داده، احراز هویت، مدیریت منو، پردازش سفارش‌ها و توسعه رابط‌های کاربری واکنش‌گرا.",
                    technologies:
                            "Angular، TypeScript، Node.js، Express.js، PostgreSQL، Prisma ORM، REST API",
                    role: "توسعه‌دهنده فرانت‌اند و بک‌اند",
                },
                {
                    title: "پلتفرم فروشگاهی ماژولار شخصی (در حال توسعه)",
                    imgSrc: "/personal-shop.webp",
                    description:
                            "طراحی و توسعه یک پلتفرم فروشگاهی ماژولار با استفاده از Nuxt.js و TypeScript. پیاده‌سازی سیستم احراز هویت، پنل مدیریت، مدیریت محصولات و بیش از ۱۰۰ کامپوننت قابل استفاده مجدد. همچنین مشارکت در توسعه بک‌اند مبتنی بر Java و Spring Boot و پیاده‌سازی APIهای RESTful.",
                    technologies:
                            "Nuxt.js، TypeScript، Tailwind CSS، Java، Spring Boot، REST API",
                    role: "توسعه‌دهنده فرانت‌اند و مشارکت‌کننده در توسعه بک‌اند",
                },
                {
                    title: "وب‌سایت شرکت درناتک",
                    link: "https://dornatech.ir",
                    imgSrc: "/dornatech.webp",
                    description:
                            "توسعه و نگهداری وب‌سایت شرکت با استفاده از Nuxt.js، Vue.js، Tailwind CSS و Vuetify. طراحی و پیاده‌سازی بیش از ۲۰ کامپوننت قابل استفاده مجدد، یکپارچه‌سازی APIهای RESTful، بهینه‌سازی سئو و شاخص‌های Core Web Vitals و بهبود محسوس سرعت بارگذاری صفحات.",
                    technologies: "Nuxt.js، Vue.js، Vuetify، Tailwind CSS",
                    role: "هم‌بنیان‌گذار و توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "مرکاتو۲۴",
                    link: "https://merkato24.mahdichavoshi.ir",
                    imgSrc: "/merkato24.webp",
                    description:
                            "توسعه یک پلتفرم بازار آنلاین در مقیاس بزرگ شامل صفحات عمومی، پنل کاربران و پنل مدیریت. طراحی و پیاده‌سازی بیش از ۳۰ صفحه واکنش‌گرا و ۵۰ کامپوننت قابل استفاده مجدد، یکپارچه‌سازی با APIهای بک‌اند و بهینه‌سازی عملکرد و تجربه کاربری سامانه.",
                    technologies: "Nuxt.js، Vue.js، Vuetify، PWA",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "دانایان کراد",
                    link: "https://crowd.danayan.broker",
                    imgSrc: "/danayan-main.webp",
                    description:
                            "توسعه داشبوردهای سرمایه‌گذاران و صاحبان پروژه، پنل مدیریت و صفحات عمومی پلتفرم تأمین مالی جمعی. طراحی و پیاده‌سازی بیش از ۳۵ صفحه و ۶۰ کامپوننت قابل استفاده مجدد، یکپارچه‌سازی APIهای RESTful و پیاده‌سازی قابلیت‌های نمایش و مدیریت داده‌های مالی.",
                    technologies: "Vue.js، Tailwind CSS، REST API",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "زرین کراد",
                    link: "https://zarincrowd.com",
                    imgSrc: "/zarin-main.webp",
                    description:
                            "پیاده‌سازی داشبوردهای تأمین مالی جمعی، صفحات عمومی و پنل مدیریت. توسعه بیش از ۳۵ صفحه واکنش‌گرا و ۶۰ کامپوننت قابل استفاده مجدد و بهینه‌سازی تجربه کاربری و عملکرد سامانه.",
                    technologies: "Vue.js، Tailwind CSS، REST API",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "Award Maven",
                    link: "https://awardmaven.com/portal",
                    imgSrc: "/awardMaven.webp",
                    description:
                            "مشارکت در مهاجرت پورتال قدیمی مبتنی بر معماری MVC به یک معماری مدرن فرانت‌اند. رفع بیش از ۱۰۰ مشکل رابط کاربری، مشارکت در مهاجرت فناوری‌های Vue.js و Laravel به Next.js، بهینه‌سازی عملکرد و بازآرایی معماری فرانت‌اند و بک‌اند.",
                    technologies: "Vue.js، Next.js، Laravel، Tailwind CSS، React",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "پلتفرم مشاوره آنلاین (NDA)",
                    imgSrc: "/consulting.webp",
                    description:
                            "توسعه یک اپلیکیشن پیش‌رونده وب (PWA) با استفاده از Nuxt.js و یکپارچه‌سازی آن با Flutter WebView. پیاده‌سازی سیستم اعلان‌ها، قابلیت‌های اختصاصی موبایل و دسکتاپ، رابط‌های کاربری واکنش‌گرا و بیش از ۷۰ کامپوننت قابل استفاده مجدد.",
                    technologies: "Nuxt.js، Vue.js، Flutter WebView، PWA",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "پلتفرم پخش آنلاین فیلم و سریال",
                    link: "https://azanten.ir",
                    imgSrc: "/azanten.webp",
                    description:
                            "توسعه فرانت‌اند یک پلتفرم پخش آنلاین فیلم و سریال شامل قابلیت جستجو، دسته‌بندی محتوا، صفحات جزئیات فیلم و سریال، پروفایل کاربران و رابط‌های کاربری واکنش‌گرا و سازگار با دستگاه‌های مختلف.",
                    technologies: "Vue.js، Tailwind CSS",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "پلتفرم خبری و تحلیلی ویدیومحور",
                    link: "https://azarpayam.tv",
                    imgSrc: "/azarpayam.webp",
                    description:
                            "توسعه فرانت‌اند یک سامانه خبری و تحلیلی مبتنی بر ویدیو شامل صفحات اخبار، تحلیل‌ها و دسته‌بندی محتوا. یکپارچه‌سازی با APIهای RESTful و بهینه‌سازی عملکرد و تجربه کاربری سامانه.",
                    technologies: "Vue.js، Tailwind CSS، REST API",
                    role: "توسعه‌دهنده فرانت‌اند",
                },
                {
                    title: "پنل مدیریت X-UI",
                    link: "https://panel.gixmetir.online:5002",
                    imgSrc: "/x-uiPanelManager.webp",
                    description:
                            "توسعه یک پنل مدیریتی برای کنترل و مدیریت سرورهای X-UI، شامل مدیریت کاربران، کنترل سطوح دسترسی، پیکربندی سرورها و بهینه‌سازی عملکرد داشبورد برای پشتیبانی از تعداد بالای کاربران.",
                    technologies: "Vue.js، Tailwind CSS، PWA",
                    role: "توسعه‌دهنده فرانت‌اند",
                    github: "https://github.com/mahdi-turrkk/x-ui-panel-manager",
                },
            ],

            emailURL: "https://mahdichavoshi.ir",
            emailDestination: "mahdichavoshi14@gmail.com",

            achievements: [
                {
                    title: "مقاله کنفرانسی IEEE",
                    description:
                            "پیاده‌سازی بهینه یک مدل سبک هوش مصنوعی برای تشخیص دست‌خط روی FPGA",
                    year: "۱۴۰۳",
                    organization:
                            "2024 IEEE East-West Design & Test Symposium (EWDTS)",
                    link: "https://doi.org/10.1109/EWDTS63723.2024.10873796",
                },
            ],
        },
        en: {
            name: "Mahdi Chavoshi",
            role: "Frontend Developer",

            aboutSummary:
                    "Frontend Developer with over four years of professional experience building modern, scalable, and user-focused web applications. Passionate about creating seamless digital experiences and turning ideas into high-quality software solutions.",

            aboutDetailed:
                    "I'm Mahdi Chavoshi, a Frontend Developer and Computer Engineer specializing in building modern, scalable, responsive, and user-centric web applications. My primary technologies include Angular, React, Next.js, Vue.js, Nuxt.js, TypeScript, Tailwind CSS, and Vuetify.\n" +
                    "\n" +
                    "With over four years of professional experience in frontend development, I have contributed to the design and development of enterprise applications, administrative dashboards, crowdfunding platforms, e-commerce solutions, and Progressive Web Applications (PWAs). I have worked on more than 10 production projects and developed over 200 reusable UI components. In addition to frontend development, I have hands-on experience contributing to backend development using Node.js, Express.js, PostgreSQL, Prisma ORM, Next.js, and Nuxt.js.\n" +
                    "\n" +
                    "I hold a Master's degree in Computer Systems Architecture from the University of Tabriz. My thesis focused on combining fuzzy logic and blockchain technology with federated learning to protect the global model against poisoned updates. I am also the first author of an IEEE conference paper titled \"Efficient Implementation of a Lightweight AI Classification Model for Handwriting Detection on FPGA.\"\n" +
                    "\n" +
                    "I am passionate about exploring new technologies, applying clean software architecture principles, optimizing application performance, and delivering high-quality user experiences. I enjoy taking on challenging projects and contributing to innovative solutions, particularly in modern frontend development.",

            address:
                    "B5, Moshaveran Tower, Chaykenar St., Tabriz, East Azerbaijan Province, Iran",
            phoneNumber: "09141023682",
            emailAddress: "Mahdichavoshi14@gmail.com",
            englishPhoneNumber: "+989141023682",
            addressUrl:
                    "https://www.google.com/maps/place/Moshaveran+Tower/@38.0763484,46.3095145,21z/data=!4m6!3m5!1s0x401a052aefbfeee9:0x3faa45e6647041dd!8m2!3d38.0763197!4d46.3093364!16s%2Fg%2F1pp2wz0_x?entry=ttu",

            socialMedias: [
                {
                    title: "instagram",
                    iconClass: { "pi-instagram": true },
                    link: "https://instagram.com/mahdi_turrkk",
                },
                {
                    title: "github",
                    iconClass: { "pi-github": true },
                    link: "https://github.com/mahdi-chavoshi80",
                },
                {
                    title: "linkedin",
                    iconClass: { "pi-linkedin": true },
                    link: "https://linkedin.com/in/mahdi-chavoshi",
                },
                {
                    title: "telegram",
                    iconClass: { "pi-telegram": true },
                    link: "https://t.me/mahdi_turrkk",
                },
            ],

            skills: [
                {
                    title: "Angular",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/7330accdbc47e2dc0c19789a48533c4a3c50fe58/icons/angular/angular-original.svg",
                },
                {
                    title: "Vue.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/vuejs/vuejs-original.svg",
                },
                {
                    title: "React",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/7330accdbc47e2dc0c19789a48533c4a3c50fe58/icons/react/react-original.svg",
                },
                {
                    title: "Nuxt.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/nuxtjs/nuxtjs-original.svg",
                },
                {
                    title: "Tailwind CSS",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/tailwindcss/tailwindcss-plain.svg",
                },
                {
                    title: "Vuetify",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/vuetify/vuetify-original.svg",
                },
                {
                    title: "JavaScript",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/javascript/javascript-original.svg",
                },
                {
                    title: "TypeScript",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/typescript/typescript-original.svg",
                },
                {
                    title: "Figma",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/figma/figma-original.svg",
                },
                {
                    title: "Node.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/nodejs/nodejs-original.svg",
                },
                {
                    title: "Express.js",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/express/express-original.svg",
                },
                {
                    title: "Linux",
                    imgSrc:
                            "https://raw.githubusercontent.com/devicons/devicon/55609aa5bd817ff167afce0d965585c92040787a/icons/linux/linux-original.svg",
                },
            ],

            educations: [
                {
                    fieldOfStudy: "Computer Systems Architecture",
                    degree: "Master's Degree",
                    start: "2023",
                    end: "2025",
                    institution: "University of Tabriz",
                    institutionLogo: "/tabrizUniversity.png",
                },
                {
                    fieldOfStudy: "Computer Engineering",
                    degree: "Bachelor's Degree",
                    start: "2019",
                    end: "2023",
                    institution: "University of Tabriz",
                    institutionLogo: "/tabrizUniversity.png",
                },
            ],

            experiences: [
                {
                    companyName: "DornaTech Software Developers",
                    role: "Co-Founder & Frontend Developer",
                    start: "2022",
                    end: "Present",
                    projects: "Merkato24.com - DornaTech.ir",
                },
                {
                    companyName: "Freelance",
                    role: "Freelance Frontend Developer",
                    start: "2022",
                    end: "Present",
                    projects:
                            "X-UI Panel Manager - Danayan Crowd - Zarin Crowd - Award Maven - Consulting Platform",
                },
            ],

            projects: [
                {
                    title: "Hamyar (Child Tutor Search Platform)",
                    imgSrc: "/hamyar.webp",
                    link: "https://hamyar.mortazapashapour.com",
                    description:
                            "Contributed to the frontend development of a platform that helps parents find suitable tutors for their children, using Vue.js, Tailwind CSS, and TypeScript. Also developed backend services using Nuxt.js, PostgreSQL, and Prisma ORM, including RESTful API endpoints, database models, authentication, administrative functionality, data processing, and responsive user interfaces.",
                    technologies:
                            "Vue.js, TypeScript, Nuxt.js, Tailwind CSS, PostgreSQL, Prisma ORM, REST API",
                    role: "Backend Developer & Frontend Contributor",
                },
                {
                    title: "Online Food Ordering Platform",
                    imgSrc: "/food-ordering.webp",
                    description:
                            "Contributed to the frontend development of a modular online food ordering platform using Angular and TypeScript. Also developed backend services using Node.js, Express.js, PostgreSQL, and Prisma ORM, including RESTful APIs, database models, authentication, menu management, order processing, and responsive user interfaces.",
                    technologies:
                            "Angular, TypeScript, Node.js, Express.js, PostgreSQL, Prisma ORM, REST API",
                    role: "Frontend & Backend Developer",
                },
                {
                    title: "Personal Modular E-commerce Platform (In Development)",
                    imgSrc: "/personal-shop.webp",
                    description:
                            "Designed and developed a modular e-commerce platform using Nuxt.js and TypeScript. Implemented authentication, an administrative dashboard, product management, and over 100 reusable components. Also contributed to backend development using Java and Spring Boot, including RESTful API development.",
                    technologies:
                            "Nuxt.js, TypeScript, Tailwind CSS, Java, Spring Boot, REST API",
                    role: "Frontend Developer & Backend Contributor",
                },
                {
                    title: "DornaTech Company Website",
                    link: "https://dornatech.ir",
                    imgSrc: "/dornatech.webp",
                    description:
                            "Developed and maintained the company website using Nuxt.js, Vue.js, Tailwind CSS, and Vuetify. Built over 20 reusable components, integrated RESTful APIs, optimized SEO and Core Web Vitals, and significantly improved page loading performance.",
                    technologies: "Nuxt.js, Vue.js, Vuetify, Tailwind CSS",
                    role: "Co-Founder & Frontend Developer",
                },
                {
                    title: "Merkato24",
                    link: "https://merkato24.mahdichavoshi.ir",
                    imgSrc: "/merkato24.webp",
                    description:
                            "Developed a large-scale online marketplace featuring public-facing pages, user dashboards, and an administrative panel. Implemented over 30 responsive pages and 50 reusable components, integrated backend APIs, and optimized application performance and user experience.",
                    technologies: "Nuxt.js, Vue.js, Vuetify, PWA",
                    role: "Frontend Developer",
                },
                {
                    title: "Danayan Crowd",
                    link: "https://crowd.danayan.broker",
                    imgSrc: "/danayan-main.webp",
                    description:
                            "Developed dashboards for investors and project owners, an administrative panel, and public-facing pages for a crowdfunding platform. Built over 35 pages and 60 reusable components, integrated RESTful APIs, and implemented financial data presentation and management features.",
                    technologies: "Vue.js, Tailwind CSS, REST API",
                    role: "Frontend Developer",
                },
                {
                    title: "Zarin Crowd",
                    link: "https://zarincrowd.com",
                    imgSrc: "/zarin-main.webp",
                    description:
                            "Developed crowdfunding dashboards, public-facing pages, and an administrative panel. Built over 35 responsive pages and 60 reusable components while improving the overall user experience and application performance.",
                    technologies: "Vue.js, Tailwind CSS, REST API",
                    role: "Frontend Developer",
                },
                {
                    title: "Award Maven",
                    link: "https://awardmaven.com/portal",
                    imgSrc: "/awardMaven.webp",
                    description:
                            "Contributed to migrating a legacy MVC-based portal to a modern frontend architecture. Resolved over 100 UI issues, participated in the migration from Vue.js and Laravel to Next.js, optimized application performance, and contributed to frontend and backend architecture improvements.",
                    technologies:
                            "Vue.js, Next.js, Laravel, Tailwind CSS, React",
                    role: "Frontend Developer",
                },
                {
                    title: "Online Consulting Platform (NDA)",
                    imgSrc: "/consulting.webp",
                    description:
                            "Developed a Progressive Web Application (PWA) using Nuxt.js and integrated it with Flutter WebView. Implemented notifications, mobile- and desktop-specific features, responsive layouts, and over 70 reusable UI components.",
                    technologies: "Nuxt.js, Vue.js, Flutter WebView, PWA",
                    role: "Frontend Developer",
                },
                {
                    title: "Video Streaming Platform",
                    link: "https://azanten.ir",
                    imgSrc: "/azanten.webp",
                    description:
                            "Developed the frontend of an online movie and TV streaming platform, implementing search functionality, content categories, movie and series detail pages, user profiles, and responsive interfaces optimized for different devices.",
                    technologies: "Vue.js, Tailwind CSS",
                    role: "Frontend Developer",
                },
                {
                    title: "Video-Based News & Analysis Platform",
                    link: "https://azarpayam.tv",
                    imgSrc: "/azarpayam.webp",
                    description:
                            "Developed the frontend of a video-based news and analysis platform, including news pages, analytical content, content categorization, RESTful API integration, and improvements to application performance and user experience.",
                    technologies: "Vue.js, Tailwind CSS, REST API",
                    role: "Frontend Developer",
                },
                {
                    title: "X-UI Panel Manager",
                    link: "https://panel.gixmetir.online:5002",
                    imgSrc: "/x-uiPanelManager.webp",
                    description:
                            "Developed an administrative dashboard for managing X-UI servers, featuring user management, role-based access control, and server configuration. Also optimized dashboard performance to support a large number of users.",
                    technologies: "Vue.js, Tailwind CSS, PWA",
                    role: "Frontend Developer",
                    github: "https://github.com/mahdi-turrkk/x-ui-panel-manager",
                },
            ],

            emailURL: "https://mahdichavoshi.ir",
            emailDestination: "mahdichavoshi14@gmail.com",

            achievements: [
                {
                    title: "IEEE Conference Paper",
                    description:
                            "Efficient Implementation of a Lightweight AI Classification Model for Handwriting Detection on FPGA",
                    year: "2024",
                    organization:
                            "2024 IEEE East-West Design & Test Symposium (EWDTS)",
                    link: "https://doi.org/10.1109/EWDTS63723.2024.10873796",
                },
            ],
        },
    }
  },
  getters: {
    getPersonInfo() {
      return this[this.language]
    },
  },
  actions: {
    changeLanguage(payload) {
      this.language = payload[1]
    },
  }
})