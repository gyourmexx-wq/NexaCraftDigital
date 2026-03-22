import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    resources: {
      en: {
        translation: {
          nav: {
            home: 'Home',
            about: 'About',
            aiVisibility: 'AI Visibility',
            solutions: 'Solutions',
            industries: 'Industries',
            services: 'Services',
            portfolio: 'Portfolio',
            contact: 'Contact',
            startProject: 'Start Project',
            searchPlaceholder: 'Search for services, solutions...'
          },
          home: {
            hero: {
              startProject: 'Start Your Project',
              viewWork: 'View Our Work',
              slides: [
                { title: "WEB MASTERY.", subtitle: "CRAFTING", accent: "DIGITAL", desc: "High-performance web applications built for scale and speed." },
                { title: "MOBILE FIRST.", subtitle: "INNOVATING", accent: "MOBILE", desc: "Intuitive iOS and Android apps that users love to engage with." },
                { title: "BRAND LEGACY.", subtitle: "BUILDING", accent: "VISUAL", desc: "Iconic branding that tells your story and captures your essence." },
                { title: "IT SOLUTIONS.", subtitle: "STRATEGIC", accent: "INFRA", desc: "Future-proof infrastructure for modern business operations." },
                { title: "UX EXCELLENCE.", subtitle: "DESIGNING", accent: "USER", desc: "Human-centric interfaces that convert and delight." },
                { title: "STORYTELLING.", subtitle: "DIGITAL", accent: "CONTENT", desc: "Compelling content that drives engagement and growth." }
              ]
            },
            process: {
              badge: "Our Process",
              title: "How We Bring Ideas To Life.",
              desc: "A systematic approach to digital excellence, ensuring every project is delivered with precision and impact.",
              steps: [
                { num: "01", title: "Discovery", desc: "We dive deep into your business goals, audience, and market landscape." },
                { num: "02", title: "Strategy", desc: "Crafting a bespoke roadmap that aligns technology with your vision." },
                { num: "03", title: "Design", desc: "Creating intuitive, high-fidelity interfaces that resonate with users." },
                { num: "04", title: "Build", desc: "Engineering robust, scalable solutions using cutting-edge tech stacks." },
                { num: "05", title: "Launch", desc: "Seamless deployment followed by continuous optimization and growth." }
              ]
            },
            services: {
              badge: "Core Offerings",
              title: "Solutions for the Digital Age",
              desc: "We provide a comprehensive suite of digital services designed to help your business thrive in an ever-evolving landscape.",
              items: [
                { title: "Web Development", desc: "Scalable, fast, and SEO-optimized websites and web applications built with modern frameworks." },
                { title: "App Development", desc: "Native and cross-platform mobile applications that provide intuitive and powerful user experiences." },
                { title: "Web & UI/UX Design", desc: "User-centered, modern, and responsive designs that provide seamless digital experiences." },
                { title: "Graphic Design & Branding", desc: "Logos, brand identity, and digital creatives that make your brand stand out from the crowd." },
                { title: "IT Solutions", desc: "Future-proof your business with our comprehensive IT solutions. We provide the technical infrastructure and support your need to operate efficiently and securely." },
                { title: "Content Creation", desc: "Visual storytelling, social media content, and motion graphics that engage your audience." }
              ]
            },
            why: {
              badge: "The Nexa Edge",
              title: "Why Forward-Thinking Brands Choose Us.",
              cta: "Let's Talk Strategy",
              features: [
                { title: "Global Reach", desc: "Serving clients across 15+ countries with localized digital strategies." },
                { title: "Secure by Design", desc: "Security isn't an afterthought; it's baked into every line of code we write." },
                { title: "Award Winning", desc: "Recognized for excellence in design and technical innovation." }
              ],
              stats: [
                { value: "10+", label: "Years of Innovation" },
                { value: "500+", label: "Happy Clients" }
              ]
            }
          }
        }
      },
      es: {
        translation: {
          nav: {
            home: 'Inicio',
            about: 'Nosotros',
            aiVisibility: 'Visibilidad IA',
            solutions: 'Soluciones',
            industries: 'Industrias',
            services: 'Servicios',
            portfolio: 'Portafolio',
            contact: 'Contacto',
            startProject: 'Iniciar Proyecto',
            searchPlaceholder: 'Buscar servicios, soluciones...'
          },
          home: {
            hero: {
              startProject: 'Inicia Tu Proyecto',
              viewWork: 'Ver Nuestro Trabajo',
              slides: [
                { title: "MAESTRÍA WEB.", subtitle: "CREANDO", accent: "DIGITAL", desc: "Aplicaciones web de alto rendimiento diseñadas para escala y velocidad." },
                { title: "MÓVIL PRIMERO.", subtitle: "INNOVANDO", accent: "MÓVIL", desc: "Aplicaciones intuitivas para iOS y Android que a los usuarios les encanta usar." },
                { title: "LEGADO DE MARCA.", subtitle: "CONSTRUYENDO", accent: "VISUAL", desc: "Branding icónico que cuenta tu historia y captura tu esencia." },
                { title: "SOLUCIONES IT.", subtitle: "ESTRATÉGICO", accent: "INFRA", desc: "Infraestructura preparada para el futuro para operaciones comerciales modernas." },
                { title: "EXCELENCIA UX.", subtitle: "DISEÑANDO", accent: "USUARIO", desc: "Interfaces centradas en el ser humano que convierten y deleitan." },
                { title: "NARRATIVA.", subtitle: "DIGITAL", accent: "CONTENIDO", desc: "Contenido convincente que impulsa el compromiso y el crecimiento." }
              ]
            },
            process: {
              badge: "Nuestro Proceso",
              title: "Cómo Damos Vida a las Ideas.",
              desc: "Un enfoque sistemático para la excelencia digital, asegurando que cada proyecto se entregue con precisión e impacto.",
              steps: [
                { num: "01", title: "Descubrimiento", desc: "Profundizamos en sus objetivos comerciales, audiencia y panorama del mercado." },
                { num: "02", title: "Estrategia", desc: "Elaboración de una hoja de ruta a medida que alinea la tecnología con su visión." },
                { num: "03", title: "Diseño", desc: "Creación de interfaces intuitivas y de alta fidelidad que resuenan con los usuarios." },
                { num: "04", title: "Construcción", desc: "Ingeniería de soluciones robustas y escalables utilizando pilas tecnológicas de vanguardia." },
                { num: "05", title: "Lanzamiento", desc: "Despliegue sin problemas seguido de optimización y crecimiento continuos." }
              ]
            },
            services: {
              badge: "Ofertas Principales",
              title: "Soluciones para la Era Digital",
              desc: "Ofrecemos un conjunto completo de servicios digitales diseñados para ayudar a su empresa a prosperar en un entorno en constante evolución.",
              items: [
                { title: "Desarrollo Web", desc: "Sitios y aplicaciones web escalables, rápidos y optimizados para SEO." },
                { title: "Desarrollo de Apps", desc: "Aplicaciones móviles nativas y multiplataforma con experiencias potentes." },
                { title: "Diseño UI/UX", desc: "Diseños modernos y centrados en el usuario para experiencias digitales fluidas." },
                { title: "Branding", desc: "Identidad de marca y creativos digitales que destacan entre la multitud." },
                { title: "Soluciones IT", desc: "Infraestructura técnica y soporte para operar de manera eficiente y segura." },
                { title: "Creación de Contenido", desc: "Narrativa visual y gráficos en movimiento que cautivan a su audiencia." }
              ]
            },
            why: {
              badge: "La Ventaja Nexa",
              title: "Por Qué las Marcas Visionarias Nos Eligen.",
              cta: "Hablemos de Estrategia",
              features: [
                { title: "Alcance Global", desc: "Sirviendo a clientes en más de 15 países con estrategias localizadas." },
                { title: "Seguro por Diseño", desc: "La seguridad está integrada en cada línea de código que escribimos." },
                { title: "Premiado", desc: "Reconocido por la excelencia en diseño e innovación técnica." }
              ],
              stats: [
                { value: "10+", label: "Años de Innovación" },
                { value: "500+", label: "Clientes Felices" }
              ]
            }
          }
        }
      },
      fr: {
        translation: {
          nav: {
            home: 'Accueil',
            about: 'À Propos',
            aiVisibility: 'Visibilité IA',
            solutions: 'Solutions',
            industries: 'Industries',
            services: 'Services',
            portfolio: 'Portfolio',
            contact: 'Contact',
            startProject: 'Démarrer Projet',
            searchPlaceholder: 'Rechercher des services, des solutions...'
          },
          home: {
            hero: {
              startProject: 'Démarrer Votre Projet',
              viewWork: 'Voir Nos Travaux',
              slides: [
                { title: "MAÎTRISE WEB.", subtitle: "FAÇONNER", accent: "DIGITAL", desc: "Applications web haute performance conçues pour l'échelle et la vitesse." },
                { title: "MOBILE D'ABORD.", subtitle: "INNOVER", accent: "MOBILE", desc: "Applications iOS et Android intuitives que les utilisateurs adorent utiliser." },
                { title: "HÉRITAGE DE MARQUE.", subtitle: "BÂTIR", accent: "VISUEL", desc: "Branding iconique qui raconte votre histoire et capture votre essence." },
                { title: "SOLUTIONS IT.", subtitle: "STRATÉGIQUE", accent: "INFRA", desc: "Infrastructure pérenne pour les opérations commerciales modernes." },
                { title: "EXCELLENCE UX.", subtitle: "CONCEVOIR", accent: "UTILISATEUR", desc: "Interfaces centrées sur l'humain qui convertissent et enchantent." },
                { title: "STORYTELLING.", subtitle: "DIGITAL", accent: "CONTENU", desc: "Contenu captivant qui stimule l'engagement et la croissance." }
              ]
            },
            process: {
              badge: "Notre Processus",
              title: "Comment Nous Donnons Vie aux Idées.",
              desc: "Une approche systématique de l'excellence numérique, garantissant que chaque projet est livré avec précision et impact.",
              steps: [
                { num: "01", title: "Découverte", desc: "Nous plongeons profondément dans vos objectifs commerciaux, votre public et le marché." },
                { num: "02", title: "Stratégie", desc: "Élaboration d'une feuille de route sur mesure qui aligne la technologie sur votre vision." },
                { num: "03", title: "Design", desc: "Création d'interfaces intuitives et haute fidélité qui résonnent avec les utilisateurs." },
                { num: "04", title: "Construction", desc: "Ingénierie de solutions robustes et évolutives utilisant des technologies de pointe." },
                { num: "05", title: "Lancement", desc: "Déploiement fluide suivi d'une optimisation et d'une croissance continues." }
              ]
            }
          }
        }
      },
      de: {
        translation: {
          nav: {
            home: 'Startseite',
            about: 'Über uns',
            aiVisibility: 'KI-Sichtbarkeit',
            solutions: 'Lösungen',
            industries: 'Branchen',
            services: 'Dienstleistungen',
            portfolio: 'Portfolio',
            contact: 'Kontakt',
            startProject: 'Projekt starten',
            searchPlaceholder: 'Suche nach Dienstleistungen, Lösungen...'
          },
          home: {
            hero: {
              startProject: 'Projekt Starten',
              viewWork: 'Unsere Arbeit',
              slides: [
                { title: "WEB-MEISTERSCHAFT.", subtitle: "GESTALTUNG", accent: "DIGITAL", desc: "Hochleistungs-Webanwendungen, gebaut für Skalierbarkeit und Geschwindigkeit." },
                { title: "MOBILE FIRST.", subtitle: "INNOVATION", accent: "MOBILE", desc: "Intuitive iOS- und Android-Apps, die Benutzer gerne nutzen." },
                { title: "MARKEN-VERMÄCHTNIS.", subtitle: "AUFBAU", accent: "VISUELL", desc: "Ikonisches Branding, das Ihre Geschichte erzählt und Ihr Wesen einfängt." },
                { title: "IT-LÖSUNGEN.", subtitle: "STRATEGISCH", accent: "INFRA", desc: "Zukunftssichere Infrastruktur für moderne Geschäftsabläufe." },
                { title: "UX-EXZELLENZ.", subtitle: "DESIGN", accent: "BENUTZER", desc: "Menschzentrierte Schnittstellen, die konvertieren und begeistern." },
                { title: "STORYTELLING.", subtitle: "DIGITAL", accent: "INHALT", desc: "Fesselnde Inhalte, die Engagement und Wachstum fördern." }
              ]
            },
            process: {
              badge: "Unser Prozess",
              title: "Wie wir Ideen zum Leben erwecken.",
              desc: "Ein systematischer Ansatz für digitale Exzellenz, der sicherstellt, dass jedes Projekt mit Präzision und Wirkung geliefert wird.",
              steps: [
                { num: "01", title: "Entdeckung", desc: "Wir tauchen tief in Ihre Geschäftsziele, Ihr Publikum und Ihre Marktlandschaft ein." },
                { num: "02", title: "Strategie", desc: "Erstellung einer maßgeschneiderten Roadmap, die Technologie mit Ihrer Vision in Einklang bringt." },
                { num: "03", title: "Design", desc: "Erstellung intuitiver, hochauflösender Schnittstellen, die bei den Benutzern Anklang finden." },
                { num: "04", title: "Bau", desc: "Entwicklung robuster, skalierbarer Lösungen unter Verwendung modernster Technologie-Stacks." },
                { num: "05", title: "Start", desc: "Nahtlose Bereitstellung gefolgt von kontinuierlicher Optimierung und Wachstum." }
              ]
            }
          }
        }
      },
      zh: {
        translation: {
          nav: {
            home: '首页',
            about: '关于我们',
            aiVisibility: 'AI 可见性',
            solutions: '解决方案',
            industries: '行业',
            services: '服务',
            portfolio: '作品集',
            contact: '联系我们',
            startProject: '开始项目',
            searchPlaceholder: '搜索服务、解决方案...'
          },
          home: {
            hero: {
              startProject: '开始您的项目',
              viewWork: '查看我们的作品',
              slides: [
                { title: "网页精通。", subtitle: "打造", accent: "数字化", desc: "为规模和速度而构建的高性能 Web 应用程序。" },
                { title: "移动优先。", subtitle: "创新", accent: "移动端", desc: "用户喜爱的直观 iOS 和 Android 应用程序。" },
                { title: "品牌遗产。", subtitle: "建立", accent: "视觉", desc: "讲述您的故事并捕捉您的本质的标志性品牌。" },
                { title: "IT 解决方案。", subtitle: "战略性", accent: "基础设施", desc: "面向现代业务运营的面向未来的基础设施。" },
                { title: "卓越体验。", subtitle: "设计", accent: "用户", desc: "以人为本的界面，实现转化和愉悦。" },
                { title: "故事讲述。", subtitle: "数字化", accent: "内容", desc: "推动参与和增长的引人入胜的内容。" }
              ]
            },
            process: {
              badge: "我们的流程",
              title: "我们如何将创意变为现实。",
              desc: "数字卓越的系统方法，确保每个项目都以精准和影响力交付。",
              steps: [
                { num: "01", title: "探索", desc: "我们深入研究您的业务目标、受众和市场格局。" },
                { num: "02", title: "策略", desc: "制定将技术与您的愿景相结合的定制路线图。" },
                { num: "03", title: "设计", desc: "创建直观、高保真的界面，引起用户共鸣。" },
                { num: "04", title: "构建", desc: "使用尖端技术栈工程化稳健、可扩展的解决方案。" },
                { num: "05", title: "发布", desc: "无缝部署，随后进行持续优化和增长。" }
              ]
            }
          }
        }
      },
      it: {
        translation: {
          nav: {
            home: 'Home',
            about: 'Chi Siamo',
            aiVisibility: 'Visibilità AI',
            solutions: 'Soluzioni',
            industries: 'Settori',
            services: 'Servizi',
            portfolio: 'Portfolio',
            contact: 'Contatti',
            startProject: 'Inizia Progetto',
            searchPlaceholder: 'Cerca servizi, soluzioni...'
          },
          home: {
            hero: {
              startProject: 'Inizia il Tuo Progetto',
              viewWork: 'Vedi i Nostri Lavori',
              slides: [
                { title: "MAESTRIA WEB.", subtitle: "CREAZIONE", accent: "DIGITALE", desc: "Applicazioni web ad alte prestazioni costruite per scalabilità e velocità." },
                { title: "MOBILE FIRST.", subtitle: "INNOVAZIONE", accent: "MOBILE", desc: "App iOS e Android intuitive che gli utenti amano utilizzare." },
                { title: "EREDITÀ DEL BRAND.", subtitle: "COSTRUZIONE", accent: "VISUALE", desc: "Branding iconico che racconta la tua storia e cattura la tua essenza." },
                { title: "SOLUZIONI IT.", subtitle: "STRATEGICO", accent: "INFRA", desc: "Infrastruttura a prova di futuro per le moderne operazioni aziendali." },
                { title: "ECCELLENZA UX.", subtitle: "DESIGN", accent: "UTENTE", desc: "Interfacce incentrate sull'uomo che convertono e deliziano." },
                { title: "STORYTELLING.", subtitle: "DIGITALE", accent: "CONTENUTO", desc: "Contenuti accattivanti che guidano l'engagement e la crescita." }
              ]
            },
            process: {
              badge: "Il Nostro Processo",
              title: "Come Diamo Vita alle Idee.",
              desc: "Un approccio sistematico all'eccellenza digitale, garantendo che ogni progetto sia consegnato con precisione e impatto.",
              steps: [
                { num: "01", title: "Scoperta", desc: "Ci immergiamo profondamente nei tuoi obiettivi aziendali, nel tuo pubblico e nel mercato." },
                { num: "02", title: "Strategia", desc: "Creazione di una roadmap personalizzata che allinea la tecnologia alla tua visione." },
                { num: "03", title: "Design", desc: "Creazione di interfacce intuitive e ad alta fedeltà che risuonano con gli utenti." },
                { num: "04", title: "Sviluppo", desc: "Ingegnerizzazione di soluzioni robuste e scalabili utilizzando stack tecnologici all'avanguardia." },
                { num: "05", title: "Lancio", desc: "Distribuzione fluida seguita da ottimizzazione e crescita continue." }
              ]
            }
          }
        }
      },
      ar: {
        translation: {
          nav: {
            home: 'الرئيسية',
            about: 'من نحن',
            aiVisibility: 'ظهور الذكاء الاصطناعي',
            solutions: 'الحلول',
            industries: 'الصناعات',
            services: 'الخدمات',
            portfolio: 'الأعمال',
            contact: 'اتصل بنا',
            startProject: 'ابدأ مشروعك',
            searchPlaceholder: 'ابحث عن الخدمات والحلول...'
          },
          home: {
            hero: {
              startProject: 'ابدأ مشروعك',
              viewWork: 'شاهد أعمالنا',
              slides: [
                { title: "إتقان الويب.", subtitle: "صياغة", accent: "رقمية", desc: "تطبيقات ويب عالية الأداء مصممة للتوسع والسرعة." },
                { title: "الجوال أولاً.", subtitle: "ابتكار", accent: "الجوال", desc: "تطبيقات iOS و Android بديهية يحب المستخدمون التفاعل معها." },
                { title: "إرث العلامة التجارية.", subtitle: "بناء", accent: "بصري", desc: "علامة تجارية أيقونية تحكي قصتك وتجسد جوهرك." },
                { title: "حلول تكنولوجيا المعلومات.", subtitle: "استراتيجي", accent: "بنية تحتية", desc: "بنية تحتية جاهزة للمستقبل لعمليات الأعمال الحديثة." },
                { title: "تميز تجربة المستخدم.", subtitle: "تصميم", accent: "مستخدم", desc: "واجهات تركز على الإنسان تحقق التحويل والبهجة." },
                { title: "رواية القصص.", subtitle: "رقمي", accent: "محتوى", desc: "محتوى مقنع يعزز التفاعل والنمو." }
              ]
            },
            process: {
              badge: "عمليتنا",
              title: "كيف نحول الأفكار إلى واقع.",
              desc: "نهج منهجي للتميز الرقمي، يضمن تسليم كل مشروع بدقة وتأثير.",
              steps: [
                { num: "01", title: "الاكتشاف", desc: "نتعمق في أهداف عملك وجمهورك ومشهد السوق." },
                { num: "02", title: "الاستراتيجية", desc: "صياغة خارطة طريق مخصصة توائم التكنولوجيا مع رؤيتك." },
                { num: "03", title: "التصميم", desc: "إنشاء واجهات بديهية وعالية الدقة تلقى صدى لدى المستخدمين." },
                { num: "04", title: "البناء", desc: "هندسة حلول قوية وقابلة للتوسع باستخدام أحدث التقنيات." },
                { num: "05", title: "الإطلاق", desc: "نشر سلس يتبعه تحسين ونمو مستمر." }
              ]
            }
          }
        }
      }
    }
  });

export default i18n;
