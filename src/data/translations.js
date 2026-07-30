// UI chrome strings. Lesson content lives in curriculum.js.
export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
]

export const translations = {
  en: {
    appName: 'BeginFin',
    tagline: 'Financial Literacy Fundamentals',
    nav: {
      dashboard: 'Dashboard',
      curriculum: 'Curriculum',
      certificate: 'Certificate',
      guide: 'Quick Start',
      settings: 'Settings',
    },
    welcome: {
      eyebrow: 'Free • Interactive • Self-Paced',
      heroTitle: 'Financial Literacy Fundamentals',
      heroSubtitle:
        'A free, interactive curriculum that teaches real-world money skills — budgeting, taxes, credit, investing, and more — and rewards you with a national certificate of completion.',
      ctaPrimary: 'Get Started',
      ctaSecondary: 'View Curriculum',
      trustedBy: 'As featured by and partnered with',
      valuePropsTitle: 'Why BeginFin',
      valueProps: [
        {
          title: 'Free Interactive Curriculum',
          body: '9 comprehensive modules covering everything from budgeting to retirement — no cost, no account required, ever.',
        },
        {
          title: 'National Certification',
          body: 'Pass every knowledge check to earn a printable certificate of completion you can share with schools or employers.',
        },
        {
          title: 'Learn at Your Own Pace',
          body: 'Your progress is saved automatically in your browser, so you can pick up right where you left off.',
        },
        {
          title: 'Built for Real Life',
          body: 'Practical, plain-language lessons on U.S. taxes, credit, insurance, and consumer rights — the things school often skips.',
        },
      ],
      footerCta: 'Ready to build your financial future?',
      footerCtaButton: 'Start Learning Now',
    },
    dashboard: {
      title: 'Your Dashboard',
      subtitle: 'Track your progress through the 9 pillars of financial literacy.',
      progressLabel: 'Modules Completed',
      of: 'of',
      completed: 'Completed',
      inProgress: 'In Progress',
      notStarted: 'Not Started',
      startModule: 'Start Module',
      continueModule: 'Continue',
      reviewModule: 'Review',
      moduleLabel: 'Module',
      certificateReady: 'All modules complete! Your certificate is ready.',
      viewCertificate: 'View Certificate',
    },
    curriculum: {
      title: 'Full Curriculum',
      subtitle: 'Nine pillars, each broken into focused sub-topics.',
      subtopics: 'Sub-topics',
      backToDashboard: 'Back to Dashboard',
    },
    module: {
      back: 'Back to Dashboard',
      quizTitle: 'Knowledge Check',
      quizSubtitle: 'Answer all questions correctly to complete this module.',
      submit: 'Submit Answers',
      retake: 'Retake Quiz',
      passed: 'Great work! You passed the knowledge check.',
      failed: 'Not quite — review the lesson and try again.',
      yourScore: 'Your score',
      nextModule: 'Next Module',
      backToDashboard: 'Back to Dashboard',
      moduleComplete: 'Module Complete',
      question: 'Question',
    },
    certificate: {
      title: 'Certificate of Completion',
      locked: 'Complete all 9 modules to unlock your certificate.',
      lockedProgress: 'modules remaining',
      presentedTo: 'This certifies that',
      completedText: 'has successfully completed the BeginFin Financial Literacy Fundamentals curriculum, demonstrating proficiency across all 9 core pillars of personal finance.',
      dateLabel: 'Date of Completion',
      signatureLabel: 'BeginFin Program',
      print: 'Print Certificate',
      enterName: 'Enter your full name',
      namePlaceholder: 'Your full name',
      backToDashboard: 'Back to Dashboard',
    },
    guide: {
      title: 'Quick Start Guide',
      subtitle: 'Everything you need to know to get the most out of BeginFin.',
      steps: [
        {
          title: '1. Explore the Curriculum',
          body: 'Visit the Curriculum page to preview all 9 modules and their sub-topics before you dive in, so you know what to expect.',
        },
        {
          title: '2. Work Through a Module',
          body: 'From your Dashboard, click any module card to open its lesson. Read through each section at your own pace — there is no time limit.',
        },
        {
          title: '3. Pass the Knowledge Check',
          body: 'Each module ends with a short quiz. Answer at least 75% of the questions correctly to mark the module as complete. You can retake a quiz as many times as you need.',
        },
        {
          title: '4. Track Your Progress',
          body: 'Your Dashboard shows a live progress bar and marks each completed module with a checkmark. Everything is saved automatically in your browser — no account needed.',
        },
        {
          title: '5. Earn Your Certificate',
          body: 'Once all 9 modules are complete, your printable Certificate of Completion unlocks. Enter your name and print it directly from the Certificate page.',
        },
        {
          title: '6. Switch Languages Anytime',
          body: 'Open Settings from the navigation bar to switch between English, Spanish, and Bengali at any point — your progress carries over.',
        },
      ],
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms of Service',
      lastUpdated: 'Last updated',
      privacySections: [
        {
          heading: 'Overview',
          body: 'BeginFin is a fully client-side application. We do not operate a backend server and we do not collect, transmit, or sell your personal data.',
        },
        {
          heading: 'What We Store',
          body: 'Your quiz scores, module completion status, selected language, and certificate name are stored only in your browser\'s local storage. This information never leaves your device and is never sent to us or any third party.',
        },
        {
          heading: 'Clearing Your Data',
          body: 'You can erase all saved progress at any time from Settings → Reset All Progress, or by clearing your browser\'s site data for this page.',
        },
        {
          heading: 'Third-Party Content',
          body: 'Some images (logos and the certificate seal) are loaded from third-party URLs. Loading these images may expose your IP address to those hosts, consistent with normal web browsing.',
        },
        {
          heading: 'Changes to This Policy',
          body: 'If this policy changes, the updated version will be posted on this page with a revised "last updated" date.',
        },
      ],
      termsSections: [
        {
          heading: 'Acceptance of Terms',
          body: 'By using BeginFin, you agree to use the curriculum for personal educational purposes.',
        },
        {
          heading: 'Educational Purpose Only',
          body: 'BeginFin provides general financial education and does not constitute personalized financial, tax, legal, or investment advice. Consult a qualified professional before making financial decisions.',
        },
        {
          heading: 'No Warranty',
          body: 'Content is provided "as is" without warranties of any kind. While we aim for accuracy, financial rules and tax laws change, and BeginFin may not reflect the most current regulations at all times.',
        },
        {
          heading: 'Certificate of Completion',
          body: 'The certificate issued by BeginFin acknowledges completion of this self-paced curriculum. It is not an accredited degree, license, or professional certification.',
        },
        {
          heading: 'Limitation of Liability',
          body: 'BeginFin and its creators are not liable for any decisions made based on information presented in this application.',
        },
      ],
    },
    settings: {
      title: 'Settings',
      language: 'Language',
      resetProgress: 'Reset All Progress',
      resetConfirm: 'This will erase all saved progress and quiz scores. This cannot be undone.',
      close: 'Close',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      guide: 'Quick Start Guide',
    },
    common: {
      close: 'Close',
      cancel: 'Cancel',
      confirm: 'Confirm',
      correct: 'Correct',
      incorrect: 'Incorrect',
    },
  },
  es: {
    appName: 'BeginFin',
    tagline: 'Fundamentos de Educación Financiera',
    nav: {
      dashboard: 'Panel',
      curriculum: 'Plan de Estudios',
      certificate: 'Certificado',
      guide: 'Guía Rápida',
      settings: 'Configuración',
    },
    welcome: {
      eyebrow: 'Gratis • Interactivo • A tu Ritmo',
      heroTitle: 'Fundamentos de Educación Financiera',
      heroSubtitle:
        'Un plan de estudios gratuito e interactivo que enseña habilidades financieras del mundo real — presupuestos, impuestos, crédito, inversiones y más — y te recompensa con un certificado nacional de finalización.',
      ctaPrimary: 'Comenzar',
      ctaSecondary: 'Ver Plan de Estudios',
      trustedBy: 'Presentado y en colaboración con',
      valuePropsTitle: 'Por Qué BeginFin',
      valueProps: [
        {
          title: 'Plan de Estudios Gratuito',
          body: '9 módulos completos que cubren desde presupuestos hasta la jubilación — sin costo, sin necesidad de cuenta, nunca.',
        },
        {
          title: 'Certificación Nacional',
          body: 'Aprueba cada evaluación para obtener un certificado de finalización imprimible que puedes compartir con escuelas o empleadores.',
        },
        {
          title: 'Aprende a tu Propio Ritmo',
          body: 'Tu progreso se guarda automáticamente en tu navegador, para que puedas continuar justo donde lo dejaste.',
        },
        {
          title: 'Diseñado para la Vida Real',
          body: 'Lecciones prácticas y claras sobre impuestos, crédito, seguros y derechos del consumidor en EE. UU. — lo que la escuela suele omitir.',
        },
      ],
      footerCta: '¿Listo para construir tu futuro financiero?',
      footerCtaButton: 'Empieza a Aprender',
    },
    dashboard: {
      title: 'Tu Panel',
      subtitle: 'Sigue tu progreso a través de los 9 pilares de la educación financiera.',
      progressLabel: 'Módulos Completados',
      of: 'de',
      completed: 'Completado',
      inProgress: 'En Progreso',
      notStarted: 'No Iniciado',
      startModule: 'Comenzar Módulo',
      continueModule: 'Continuar',
      reviewModule: 'Repasar',
      moduleLabel: 'Módulo',
      certificateReady: '¡Todos los módulos completos! Tu certificado está listo.',
      viewCertificate: 'Ver Certificado',
    },
    curriculum: {
      title: 'Plan de Estudios Completo',
      subtitle: 'Nueve pilares, cada uno dividido en subtemas concretos.',
      subtopics: 'Subtemas',
      backToDashboard: 'Volver al Panel',
    },
    module: {
      back: 'Volver al Panel',
      quizTitle: 'Evaluación de Conocimientos',
      quizSubtitle: 'Responde correctamente todas las preguntas para completar este módulo.',
      submit: 'Enviar Respuestas',
      retake: 'Repetir Evaluación',
      passed: '¡Buen trabajo! Aprobaste la evaluación.',
      failed: 'Casi — repasa la lección e inténtalo de nuevo.',
      yourScore: 'Tu puntuación',
      nextModule: 'Siguiente Módulo',
      backToDashboard: 'Volver al Panel',
      moduleComplete: 'Módulo Completado',
      question: 'Pregunta',
    },
    certificate: {
      title: 'Certificado de Finalización',
      locked: 'Completa los 9 módulos para desbloquear tu certificado.',
      lockedProgress: 'módulos restantes',
      presentedTo: 'Se certifica que',
      completedText: 'ha completado con éxito el plan de estudios de Fundamentos de Educación Financiera de BeginFin, demostrando competencia en los 9 pilares principales de las finanzas personales.',
      dateLabel: 'Fecha de Finalización',
      signatureLabel: 'Programa BeginFin',
      print: 'Imprimir Certificado',
      enterName: 'Ingresa tu nombre completo',
      namePlaceholder: 'Tu nombre completo',
      backToDashboard: 'Volver al Panel',
    },
    guide: {
      title: 'Guía de Inicio Rápido',
      subtitle: 'Todo lo que necesitas saber para aprovechar al máximo BeginFin.',
      steps: [
        {
          title: '1. Explora el Plan de Estudios',
          body: 'Visita la página de Plan de Estudios para conocer los 9 módulos y sus subtemas antes de comenzar, para saber qué esperar.',
        },
        {
          title: '2. Completa un Módulo',
          body: 'Desde tu Panel, haz clic en cualquier tarjeta de módulo para abrir su lección. Lee cada sección a tu propio ritmo — no hay límite de tiempo.',
        },
        {
          title: '3. Aprueba la Evaluación de Conocimientos',
          body: 'Cada módulo termina con una breve evaluación. Responde correctamente al menos el 75% de las preguntas para marcar el módulo como completo. Puedes repetir la evaluación las veces que necesites.',
        },
        {
          title: '4. Sigue tu Progreso',
          body: 'Tu Panel muestra una barra de progreso en vivo y marca cada módulo completado con una marca de verificación. Todo se guarda automáticamente en tu navegador — no se necesita cuenta.',
        },
        {
          title: '5. Obtén tu Certificado',
          body: 'Una vez completados los 9 módulos, se desbloquea tu Certificado de Finalización imprimible. Ingresa tu nombre e imprímelo directamente desde la página del Certificado.',
        },
        {
          title: '6. Cambia de Idioma en Cualquier Momento',
          body: 'Abre Configuración desde la barra de navegación para cambiar entre inglés, español y bengalí en cualquier momento — tu progreso se mantiene.',
        },
      ],
    },
    legal: {
      privacyTitle: 'Política de Privacidad',
      termsTitle: 'Términos de Servicio',
      lastUpdated: 'Última actualización',
      privacySections: [
        {
          heading: 'Resumen',
          body: 'BeginFin es una aplicación completamente del lado del cliente. No operamos un servidor backend y no recopilamos, transmitimos ni vendemos tus datos personales.',
        },
        {
          heading: 'Qué Almacenamos',
          body: 'Tus puntuaciones de evaluación, estado de finalización de módulos, idioma seleccionado y nombre del certificado se almacenan solo en el almacenamiento local de tu navegador. Esta información nunca sale de tu dispositivo.',
        },
        {
          heading: 'Borrar tus Datos',
          body: 'Puedes borrar todo el progreso guardado en cualquier momento desde Configuración → Restablecer Todo el Progreso, o borrando los datos del sitio en tu navegador.',
        },
        {
          heading: 'Contenido de Terceros',
          body: 'Algunas imágenes (logotipos y el sello del certificado) se cargan desde URLs de terceros. Cargar estas imágenes puede exponer tu dirección IP a esos servidores, como en la navegación web normal.',
        },
        {
          heading: 'Cambios a Esta Política',
          body: 'Si esta política cambia, la versión actualizada se publicará en esta página con una fecha de "última actualización" revisada.',
        },
      ],
      termsSections: [
        {
          heading: 'Aceptación de Términos',
          body: 'Al usar BeginFin, aceptas usar el plan de estudios con fines educativos personales.',
        },
        {
          heading: 'Solo con Fines Educativos',
          body: 'BeginFin ofrece educación financiera general y no constituye asesoría financiera, fiscal, legal o de inversión personalizada. Consulta a un profesional calificado antes de tomar decisiones financieras.',
        },
        {
          heading: 'Sin Garantía',
          body: 'El contenido se proporciona "tal cual" sin garantías de ningún tipo. Aunque buscamos precisión, las normas financieras y fiscales cambian, y BeginFin puede no reflejar siempre la normativa más reciente.',
        },
        {
          heading: 'Certificado de Finalización',
          body: 'El certificado emitido por BeginFin reconoce la finalización de este plan de estudios autodirigido. No es un título acreditado, licencia o certificación profesional.',
        },
        {
          heading: 'Limitación de Responsabilidad',
          body: 'BeginFin y sus creadores no son responsables de ninguna decisión tomada con base en la información presentada en esta aplicación.',
        },
      ],
    },
    settings: {
      title: 'Configuración',
      language: 'Idioma',
      resetProgress: 'Restablecer Todo el Progreso',
      resetConfirm: 'Esto borrará todo el progreso guardado y las puntuaciones de las evaluaciones. Esta acción no se puede deshacer.',
      close: 'Cerrar',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      privacy: 'Política de Privacidad',
      terms: 'Términos de Servicio',
      guide: 'Guía de Inicio Rápido',
    },
    common: {
      close: 'Cerrar',
      cancel: 'Cancelar',
      confirm: 'Confirmar',
      correct: 'Correcto',
      incorrect: 'Incorrecto',
    },
  },
  bn: {
    appName: 'BeginFin',
    tagline: 'আর্থিক সাক্ষরতার মূলনীতি',
    nav: {
      dashboard: 'ড্যাশবোর্ড',
      curriculum: 'পাঠ্যক্রম',
      certificate: 'সার্টিফিকেট',
      guide: 'দ্রুত শুরু',
      settings: 'সেটিংস',
    },
    welcome: {
      eyebrow: 'বিনামূল্যে • ইন্টারঅ্যাক্টিভ • নিজের গতিতে',
      heroTitle: 'আর্থিক সাক্ষরতার মূলনীতি',
      heroSubtitle:
        'একটি বিনামূল্যের, ইন্টারঅ্যাক্টিভ পাঠ্যক্রম যা বাজেট, কর, ক্রেডিট, বিনিয়োগ এবং আরও অনেক কিছুর বাস্তব জীবনের আর্থিক দক্ষতা শেখায় — এবং সম্পন্ন করলে একটি জাতীয় সার্টিফিকেট প্রদান করে।',
      ctaPrimary: 'শুরু করুন',
      ctaSecondary: 'পাঠ্যক্রম দেখুন',
      trustedBy: 'যাদের সাথে অংশীদারিত্ব ও প্রচারিত',
      valuePropsTitle: 'কেন BeginFin',
      valueProps: [
        {
          title: 'বিনামূল্যে ইন্টারঅ্যাক্টিভ পাঠ্যক্রম',
          body: 'বাজেট থেকে অবসর পরিকল্পনা পর্যন্ত সবকিছু নিয়ে ৯টি বিস্তৃত মডিউল — কোনো খরচ নেই, অ্যাকাউন্টের প্রয়োজন নেই।',
        },
        {
          title: 'জাতীয় সার্টিফিকেশন',
          body: 'প্রতিটি জ্ঞান যাচাই পাস করে একটি প্রিন্টযোগ্য সমাপ্তি সার্টিফিকেট অর্জন করুন যা স্কুল বা নিয়োগকর্তার সাথে শেয়ার করা যায়।',
        },
        {
          title: 'নিজের গতিতে শিখুন',
          body: 'আপনার অগ্রগতি স্বয়ংক্রিয়ভাবে ব্রাউজারে সংরক্ষিত হয়, তাই আপনি যেখানে ছেড়েছিলেন সেখান থেকেই আবার শুরু করতে পারেন।',
        },
        {
          title: 'বাস্তব জীবনের জন্য তৈরি',
          body: 'মার্কিন কর, ক্রেডিট, বীমা এবং ভোক্তা অধিকার নিয়ে সহজ ভাষার ব্যবহারিক পাঠ — যা স্কুলে প্রায়ই শেখানো হয় না।',
        },
      ],
      footerCta: 'আপনার আর্থিক ভবিষ্যৎ গড়তে প্রস্তুত?',
      footerCtaButton: 'এখনই শেখা শুরু করুন',
    },
    dashboard: {
      title: 'আপনার ড্যাশবোর্ড',
      subtitle: 'আর্থিক সাক্ষরতার ৯টি স্তম্ভের মাধ্যমে আপনার অগ্রগতি দেখুন।',
      progressLabel: 'মডিউল সম্পন্ন হয়েছে',
      of: 'এর মধ্যে',
      completed: 'সম্পন্ন',
      inProgress: 'চলমান',
      notStarted: 'শুরু হয়নি',
      startModule: 'মডিউল শুরু করুন',
      continueModule: 'চালিয়ে যান',
      reviewModule: 'পর্যালোচনা',
      moduleLabel: 'মডিউল',
      certificateReady: 'সব মডিউল সম্পন্ন! আপনার সার্টিফিকেট প্রস্তুত।',
      viewCertificate: 'সার্টিফিকেট দেখুন',
    },
    curriculum: {
      title: 'সম্পূর্ণ পাঠ্যক্রম',
      subtitle: 'নয়টি স্তম্ভ, প্রতিটি নির্দিষ্ট উপ-বিষয়ে বিভক্ত।',
      subtopics: 'উপ-বিষয়',
      backToDashboard: 'ড্যাশবোর্ডে ফিরুন',
    },
    module: {
      back: 'ড্যাশবোর্ডে ফিরুন',
      quizTitle: 'জ্ঞান যাচাই',
      quizSubtitle: 'এই মডিউলটি সম্পন্ন করতে সব প্রশ্নের সঠিক উত্তর দিন।',
      submit: 'উত্তর জমা দিন',
      retake: 'পুনরায় দিন',
      passed: 'চমৎকার! আপনি জ্ঞান যাচাই পাস করেছেন।',
      failed: 'ঠিক হয়নি — পাঠটি পর্যালোচনা করে আবার চেষ্টা করুন।',
      yourScore: 'আপনার স্কোর',
      nextModule: 'পরবর্তী মডিউল',
      backToDashboard: 'ড্যাশবোর্ডে ফিরুন',
      moduleComplete: 'মডিউল সম্পন্ন',
      question: 'প্রশ্ন',
    },
    certificate: {
      title: 'সমাপ্তি সার্টিফিকেট',
      locked: 'আপনার সার্টিফিকেট আনলক করতে সব ৯টি মডিউল সম্পন্ন করুন।',
      lockedProgress: 'মডিউল বাকি',
      presentedTo: 'এই মর্মে প্রত্যয়ন করা হচ্ছে যে',
      completedText: 'BeginFin আর্থিক সাক্ষরতার মূলনীতি পাঠ্যক্রম সফলভাবে সম্পন্ন করেছেন, ব্যক্তিগত অর্থব্যবস্থার সবগুলো ৯টি মূল স্তম্ভে দক্ষতা প্রদর্শন করে।',
      dateLabel: 'সমাপ্তির তারিখ',
      signatureLabel: 'BeginFin প্রোগ্রাম',
      print: 'সার্টিফিকেট প্রিন্ট করুন',
      enterName: 'আপনার পুরো নাম লিখুন',
      namePlaceholder: 'আপনার পুরো নাম',
      backToDashboard: 'ড্যাশবোর্ডে ফিরুন',
    },
    guide: {
      title: 'দ্রুত শুরুর গাইড',
      subtitle: 'BeginFin থেকে সর্বাধিক সুবিধা পেতে আপনার যা জানা দরকার।',
      steps: [
        {
          title: '১. পাঠ্যক্রম অন্বেষণ করুন',
          body: 'শুরু করার আগে সব ৯টি মডিউল ও তাদের উপ-বিষয় দেখতে পাঠ্যক্রম পাতা দেখুন, যাতে আপনি জানেন কী আশা করবেন।',
        },
        {
          title: '২. একটি মডিউল সম্পন্ন করুন',
          body: 'আপনার ড্যাশবোর্ড থেকে, যেকোনো মডিউল কার্ডে ক্লিক করে এর পাঠ খুলুন। নিজের গতিতে প্রতিটি অংশ পড়ুন — কোনো সময়সীমা নেই।',
        },
        {
          title: '৩. জ্ঞান যাচাই পাস করুন',
          body: 'প্রতিটি মডিউল একটি সংক্ষিপ্ত কুইজ দিয়ে শেষ হয়। মডিউলটি সম্পন্ন হিসেবে চিহ্নিত করতে অন্তত ৭৫% প্রশ্নের সঠিক উত্তর দিন। প্রয়োজনে যতবার ইচ্ছা কুইজ পুনরায় দিতে পারেন।',
        },
        {
          title: '৪. আপনার অগ্রগতি ট্র্যাক করুন',
          body: 'আপনার ড্যাশবোর্ড একটি লাইভ অগ্রগতি বার দেখায় এবং প্রতিটি সম্পন্ন মডিউল একটি চেকমার্ক দিয়ে চিহ্নিত করে। সবকিছু স্বয়ংক্রিয়ভাবে আপনার ব্রাউজারে সংরক্ষিত হয় — কোনো অ্যাকাউন্টের প্রয়োজন নেই।',
        },
        {
          title: '৫. আপনার সার্টিফিকেট অর্জন করুন',
          body: 'সব ৯টি মডিউল সম্পন্ন হলে, আপনার প্রিন্টযোগ্য সমাপ্তি সার্টিফিকেট আনলক হয়। আপনার নাম লিখুন এবং সার্টিফিকেট পাতা থেকে সরাসরি প্রিন্ট করুন।',
        },
        {
          title: '৬. যেকোনো সময় ভাষা পরিবর্তন করুন',
          body: 'যেকোনো সময় ইংরেজি, স্প্যানিশ ও বাংলার মধ্যে পরিবর্তন করতে নেভিগেশন বার থেকে সেটিংস খুলুন — আপনার অগ্রগতি বজায় থাকবে।',
        },
      ],
    },
    legal: {
      privacyTitle: 'গোপনীয়তা নীতি',
      termsTitle: 'পরিষেবার শর্তাবলী',
      lastUpdated: 'সর্বশেষ আপডেট',
      privacySections: [
        {
          heading: 'সংক্ষিপ্ত বিবরণ',
          body: 'BeginFin সম্পূর্ণরূপে ক্লায়েন্ট-সাইড অ্যাপ্লিকেশন। আমরা কোনো ব্যাকএন্ড সার্ভার পরিচালনা করি না এবং আপনার ব্যক্তিগত তথ্য সংগ্রহ, প্রেরণ বা বিক্রি করি না।',
        },
        {
          heading: 'আমরা কী সংরক্ষণ করি',
          body: 'আপনার কুইজ স্কোর, মডিউল সমাপ্তির অবস্থা, নির্বাচিত ভাষা এবং সার্টিফিকেটের নাম শুধুমাত্র আপনার ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত হয়। এই তথ্য কখনো আপনার ডিভাইস ছেড়ে যায় না।',
        },
        {
          heading: 'আপনার তথ্য মুছে ফেলা',
          body: 'আপনি যেকোনো সময় সেটিংস → সব অগ্রগতি রিসেট করুন থেকে সব সংরক্ষিত অগ্রগতি মুছে ফেলতে পারেন, অথবা এই পাতার জন্য আপনার ব্রাউজারের সাইট ডেটা মুছে ফেলতে পারেন।',
        },
        {
          heading: 'তৃতীয়-পক্ষের বিষয়বস্তু',
          body: 'কিছু ছবি (লোগো ও সার্টিফিকেট সীল) তৃতীয়-পক্ষের URL থেকে লোড করা হয়। এই ছবিগুলো লোড করা স্বাভাবিক ওয়েব ব্রাউজিংয়ের মতোই সেই হোস্টগুলোতে আপনার IP ঠিকানা প্রকাশ করতে পারে।',
        },
        {
          heading: 'এই নীতির পরিবর্তন',
          body: 'যদি এই নীতি পরিবর্তিত হয়, আপডেট হওয়া সংস্করণ একটি সংশোধিত "সর্বশেষ আপডেট" তারিখসহ এই পাতায় পোস্ট করা হবে।',
        },
      ],
      termsSections: [
        {
          heading: 'শর্তাবলীর গ্রহণযোগ্যতা',
          body: 'BeginFin ব্যবহার করে, আপনি ব্যক্তিগত শিক্ষাগত উদ্দেশ্যে পাঠ্যক্রম ব্যবহার করতে সম্মত হন।',
        },
        {
          heading: 'শুধুমাত্র শিক্ষাগত উদ্দেশ্যে',
          body: 'BeginFin সাধারণ আর্থিক শিক্ষা প্রদান করে এবং ব্যক্তিগতকৃত আর্থিক, কর, আইনি বা বিনিয়োগ পরামর্শ গঠন করে না। আর্থিক সিদ্ধান্ত নেওয়ার আগে একজন যোগ্য পেশাদারের সাথে পরামর্শ করুন।',
        },
        {
          heading: 'কোনো ওয়ারেন্টি নেই',
          body: 'বিষয়বস্তু কোনো ধরনের ওয়ারেন্টি ছাড়াই "যেমন আছে" প্রদান করা হয়। আমরা নির্ভুলতার লক্ষ্য রাখলেও, আর্থিক নিয়ম ও কর আইন পরিবর্তিত হয়, এবং BeginFin সবসময় সর্বশেষ নিয়মকানুন প্রতিফলিত নাও করতে পারে।',
        },
        {
          heading: 'সমাপ্তি সার্টিফিকেট',
          body: 'BeginFin কর্তৃক প্রদত্ত সার্টিফিকেট এই স্ব-গতির পাঠ্যক্রম সম্পন্ন হওয়ার স্বীকৃতি দেয়। এটি একটি স্বীকৃত ডিগ্রি, লাইসেন্স বা পেশাদার সার্টিফিকেশন নয়।',
        },
        {
          heading: 'দায়বদ্ধতার সীমাবদ্ধতা',
          body: 'BeginFin এবং এর নির্মাতারা এই অ্যাপ্লিকেশনে উপস্থাপিত তথ্যের ভিত্তিতে নেওয়া কোনো সিদ্ধান্তের জন্য দায়ী নয়।',
        },
      ],
    },
    settings: {
      title: 'সেটিংস',
      language: 'ভাষা',
      resetProgress: 'সব অগ্রগতি রিসেট করুন',
      resetConfirm: 'এটি সমস্ত সংরক্ষিত অগ্রগতি এবং কুইজ স্কোর মুছে ফেলবে। এটি পূর্বাবস্থায় ফেরানো যাবে না।',
      close: 'বন্ধ করুন',
    },
    footer: {
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
      privacy: 'গোপনীয়তা নীতি',
      terms: 'পরিষেবার শর্তাবলী',
      guide: 'দ্রুত শুরুর গাইড',
    },
    common: {
      close: 'বন্ধ করুন',
      cancel: 'বাতিল',
      confirm: 'নিশ্চিত করুন',
      correct: 'সঠিক',
      incorrect: 'ভুল',
    },
  },
}

export function t(lang, path) {
  const dict = translations[lang] || translations.en
  const fallback = translations.en
  const segments = path.split('.')
  let node = dict
  let fallbackNode = fallback
  for (const seg of segments) {
    node = node?.[seg]
    fallbackNode = fallbackNode?.[seg]
  }
  return node ?? fallbackNode ?? path
}
