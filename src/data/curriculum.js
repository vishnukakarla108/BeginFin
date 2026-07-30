// Static curriculum data. Each module carries full translations for en/es/bn:
// title, description, subtopics, lesson sections, and a knowledge-check quiz.

export const curriculum = [
  // 1 ---------------------------------------------------------------------
  {
    id: 'personal-finance-fundamentals',
    icon: 'Wallet',
    translations: {
      en: {
        title: 'Personal Finance Fundamentals',
        description: 'Build the foundation: budgeting, saving, and banking basics everyone needs.',
        subtopics: ['Budgeting Basics', 'The 50/30/20 Rule', 'Emergency Funds', 'Needs vs. Wants', 'Choosing a Bank Account'],
        sections: [
          {
            heading: 'Budgeting: Telling Your Money Where to Go',
            body: "A budget is simply a plan for your income. Every dollar gets a job before you spend it. Start by listing your monthly income, then your fixed expenses (rent, phone, subscriptions), variable expenses (groceries, gas), and savings goals. A popular starting framework is the 50/30/20 rule: 50% of after-tax income to needs, 30% to wants, and 20% to savings and debt payoff. The exact split matters less than the habit of checking in regularly — weekly is ideal when you're starting out.",
          },
          {
            heading: 'Needs vs. Wants',
            body: "Needs keep you safe, housed, fed, and employed — rent, utilities, groceries, transportation to work, minimum debt payments. Wants make life enjoyable but aren't essential — dining out, streaming services, new gadgets. Neither is 'bad'; the goal is intentionality. Before a purchase, ask: would I still buy this if I had to wait 24 hours? Small, repeated 'want' purchases (a daily coffee, frequent delivery fees) often add up to more than one big purchase, so track patterns, not just single transactions.",
          },
          {
            heading: 'Emergency Funds & Choosing a Bank',
            body: "An emergency fund is 3–6 months of essential expenses saved in an account you can access quickly, kept separate from everyday spending money so it isn't tempting to dip into. Start with a smaller goal, like $500–$1,000, then build from there. When choosing a bank, compare monthly fees, minimum balance requirements, ATM network size, and — for savings — the interest rate (APY). Online banks often offer higher APYs and lower fees than traditional branches because they have lower overhead.",
          },
        ],
        quiz: [
          {
            question: 'In the 50/30/20 budgeting rule, what does the 20% represent?',
            options: ['Wants and entertainment', 'Savings and debt payoff', 'Housing costs only', 'Taxes withheld'],
            correct: 1,
            explanation: 'The 20% portion is dedicated to savings and paying down debt beyond the minimum.',
          },
          {
            question: 'Which of these is best classified as a "need" rather than a "want"?',
            options: ['A streaming subscription', 'A daily takeout coffee', 'Rent on your apartment', 'The newest phone model'],
            correct: 2,
            explanation: 'Rent keeps you housed, making it a core need, while the others are discretionary wants.',
          },
          {
            question: 'What is a reasonable first milestone when starting an emergency fund?',
            options: ['A full year of expenses', '$500–$1,000', '$50,000', 'Whatever is left over at year-end'],
            correct: 1,
            explanation: 'A small starter goal like $500–$1,000 covers many common emergencies and builds momentum toward the full 3–6 month fund.',
          },
          {
            question: 'Why might an online-only bank offer a higher savings APY than a traditional branch bank?',
            options: ['They are riskier by law', 'They have lower overhead costs', 'They only serve businesses', 'They do not insure deposits'],
            correct: 1,
            explanation: 'Without physical branches, online banks have lower operating costs and often pass those savings on as higher interest rates.',
          },
        ],
      },
      es: {
        title: 'Fundamentos de Finanzas Personales',
        description: 'Construye la base: presupuestos, ahorro y conceptos bancarios esenciales.',
        subtopics: ['Conceptos Básicos de Presupuesto', 'La Regla 50/30/20', 'Fondos de Emergencia', 'Necesidades vs. Deseos', 'Elegir una Cuenta Bancaria'],
        sections: [
          {
            heading: 'Presupuestar: Dile a tu Dinero a Dónde Ir',
            body: 'Un presupuesto es un plan para tus ingresos: cada dólar tiene un propósito antes de gastarlo. Comienza listando tu ingreso mensual, gastos fijos (renta, teléfono, suscripciones), gastos variables (comida, gasolina) y metas de ahorro. Un marco popular es la regla 50/30/20: 50% del ingreso neto a necesidades, 30% a deseos y 20% a ahorro y pago de deudas. Lo importante no es la división exacta, sino revisar tu presupuesto con regularidad, idealmente cada semana al comenzar.',
          },
          {
            heading: 'Necesidades vs. Deseos',
            body: 'Las necesidades te mantienen seguro, con vivienda, alimentado y empleado: renta, servicios, comida, transporte al trabajo, pagos mínimos de deuda. Los deseos hacen la vida agradable pero no son esenciales: salir a comer, servicios de streaming, gadgets nuevos. Ninguno es "malo"; la meta es ser intencional. Antes de comprar, pregúntate: ¿lo compraría igual si esperara 24 horas? Los gastos pequeños y repetidos suelen sumar más que una compra grande, así que observa patrones, no solo transacciones individuales.',
          },
          {
            heading: 'Fondos de Emergencia y Elegir un Banco',
            body: 'Un fondo de emergencia cubre de 3 a 6 meses de gastos esenciales, guardado en una cuenta accesible pero separada del dinero de uso diario. Comienza con una meta pequeña, como $500–$1,000, y crece desde ahí. Al elegir un banco, compara comisiones mensuales, saldo mínimo requerido, red de cajeros y, para ahorros, la tasa de interés (APY). Los bancos en línea suelen ofrecer mejores tasas y menos comisiones porque tienen menos costos operativos.',
          },
        ],
        quiz: [
          {
            question: 'En la regla de presupuesto 50/30/20, ¿qué representa el 20%?',
            options: ['Deseos y entretenimiento', 'Ahorro y pago de deudas', 'Solo gastos de vivienda', 'Impuestos retenidos'],
            correct: 1,
            explanation: 'El 20% se destina al ahorro y a pagar deudas más allá del mínimo requerido.',
          },
          {
            question: '¿Cuál de estas se clasifica mejor como "necesidad" y no como "deseo"?',
            options: ['Una suscripción de streaming', 'Un café diario para llevar', 'La renta de tu apartamento', 'El modelo de teléfono más nuevo'],
            correct: 2,
            explanation: 'La renta te mantiene con vivienda, por lo que es una necesidad básica, mientras las otras son deseos opcionales.',
          },
          {
            question: '¿Cuál es una meta inicial razonable al comenzar un fondo de emergencia?',
            options: ['Un año completo de gastos', '$500–$1,000', '$50,000', 'Lo que sobre al final del año'],
            correct: 1,
            explanation: 'Una meta inicial pequeña como $500–$1,000 cubre muchas emergencias comunes y genera impulso hacia el fondo completo de 3 a 6 meses.',
          },
          {
            question: '¿Por qué un banco en línea podría ofrecer un APY de ahorro más alto que un banco tradicional?',
            options: ['Son más riesgosos por ley', 'Tienen menores costos operativos', 'Solo atienden a empresas', 'No aseguran los depósitos'],
            correct: 1,
            explanation: 'Sin sucursales físicas, los bancos en línea tienen menores costos operativos y suelen traducir ese ahorro en tasas de interés más altas.',
          },
        ],
      },
      bn: {
        title: 'ব্যক্তিগত অর্থব্যবস্থার মূলনীতি',
        description: 'ভিত্তি তৈরি করুন: বাজেট, সঞ্চয় ও ব্যাংকিং সম্পর্কিত মৌলিক বিষয়।',
        subtopics: ['বাজেটের মূল বিষয়', '৫০/৩০/২০ নিয়ম', 'জরুরি তহবিল', 'প্রয়োজন বনাম চাহিদা', 'ব্যাংক অ্যাকাউন্ট নির্বাচন'],
        sections: [
          {
            heading: 'বাজেট: আপনার টাকাকে দিকনির্দেশ দিন',
            body: 'বাজেট হলো আপনার আয়ের একটি পরিকল্পনা — খরচের আগেই প্রতিটি টাকার একটি উদ্দেশ্য থাকে। মাসিক আয়, স্থায়ী খরচ (ভাড়া, ফোন, সাবস্ক্রিপশন), পরিবর্তনশীল খরচ (মুদি, জ্বালানি) এবং সঞ্চয়ের লক্ষ্য তালিকাভুক্ত করে শুরু করুন। একটি জনপ্রিয় কাঠামো হলো ৫০/৩০/২০ নিয়ম: করের পরের আয়ের ৫০% প্রয়োজনে, ৩০% চাহিদায় এবং ২০% সঞ্চয় ও ঋণ পরিশোধে। সঠিক অনুপাতের চেয়ে নিয়মিত পর্যালোচনার অভ্যাসই বেশি গুরুত্বপূর্ণ।',
          },
          {
            heading: 'প্রয়োজন বনাম চাহিদা',
            body: 'প্রয়োজন আপনাকে নিরাপদ, আবাসস্থল, খাদ্য ও কর্মসংস্থান নিশ্চিত করে — ভাড়া, ইউটিলিটি, মুদি, কাজে যাতায়াত, ন্যূনতম ঋণ পরিশোধ। চাহিদা জীবনকে উপভোগ্য করে কিন্তু অপরিহার্য নয় — বাইরে খাওয়া, স্ট্রিমিং সেবা, নতুন গ্যাজেট। কোনোটিই "খারাপ" নয়; লক্ষ্য হলো সচেতনতা। কেনার আগে নিজেকে জিজ্ঞাসা করুন: ২৪ ঘণ্টা অপেক্ষা করলেও কি এটি কিনতাম? ছোট, বারবার করা খরচ প্রায়ই একটি বড় কেনাকাটার চেয়ে বেশি হয়ে যায়।',
          },
          {
            heading: 'জরুরি তহবিল ও ব্যাংক নির্বাচন',
            body: 'জরুরি তহবিল হলো ৩–৬ মাসের অপরিহার্য খরচ, যা দ্রুত ব্যবহারযোগ্য কিন্তু দৈনন্দিন খরচের অ্যাকাউন্ট থেকে আলাদা একটি অ্যাকাউন্টে রাখা হয়। ছোট লক্ষ্য দিয়ে শুরু করুন, যেমন $৫০০–$১,০০০, তারপর ধীরে ধীরে বাড়ান। ব্যাংক নির্বাচনের সময় মাসিক ফি, ন্যূনতম ব্যালেন্স প্রয়োজনীয়তা, এটিএম নেটওয়ার্ক এবং সঞ্চয়ের জন্য সুদের হার (APY) তুলনা করুন। অনলাইন ব্যাংকগুলো প্রায়ই কম খরচের কারণে বেশি APY ও কম ফি দেয়।',
          },
        ],
        quiz: [
          {
            question: '৫০/৩০/২০ বাজেট নিয়মে ২০% কী প্রতিনিধিত্ব করে?',
            options: ['চাহিদা ও বিনোদন', 'সঞ্চয় ও ঋণ পরিশোধ', 'শুধু আবাসন খরচ', 'কর কর্তন'],
            correct: 1,
            explanation: '২০% অংশ সঞ্চয় এবং ন্যূনতমের বাইরে ঋণ পরিশোধের জন্য নির্ধারিত।',
          },
          {
            question: 'নিচের কোনটি "চাহিদা" নয় বরং "প্রয়োজন" হিসেবে শ্রেণীবদ্ধ হবে?',
            options: ['স্ট্রিমিং সাবস্ক্রিপশন', 'প্রতিদিনের টেকআউট কফি', 'আপনার অ্যাপার্টমেন্টের ভাড়া', 'সর্বশেষ ফোন মডেল'],
            correct: 2,
            explanation: 'ভাড়া আপনাকে আবাসস্থল দেয়, তাই এটি একটি মূল প্রয়োজন, বাকিগুলো ঐচ্ছিক চাহিদা।',
          },
          {
            question: 'জরুরি তহবিল শুরু করার সময় একটি যুক্তিসঙ্গত প্রথম লক্ষ্য কী?',
            options: ['পুরো এক বছরের খরচ', '$৫০০–$১,০০০', '$৫০,০০০', 'বছরের শেষে যা বেঁচে থাকে'],
            correct: 1,
            explanation: '$৫০০–$১,০০০ এর মতো একটি ছোট প্রাথমিক লক্ষ্য অনেক সাধারণ জরুরি অবস্থা কভার করে এবং পূর্ণ তহবিলের দিকে গতি তৈরি করে।',
          },
          {
            question: 'কেন একটি অনলাইন ব্যাংক ঐতিহ্যবাহী ব্যাংকের চেয়ে বেশি সঞ্চয় APY দিতে পারে?',
            options: ['আইন অনুযায়ী তারা বেশি ঝুঁকিপূর্ণ', 'তাদের পরিচালন খরচ কম', 'তারা শুধু ব্যবসাকে সেবা দেয়', 'তারা আমানত বীমা করে না'],
            correct: 1,
            explanation: 'শাখা না থাকায় অনলাইন ব্যাংকের পরিচালন খরচ কম, এবং তারা প্রায়ই সেই সঞ্চয় বেশি সুদের হার হিসেবে দেয়।',
          },
        ],
      },
    },
  },

  // 2 ---------------------------------------------------------------------
  {
    id: 'job-finance-usa-taxes',
    icon: 'Briefcase',
    translations: {
      en: {
        title: 'Job Finance & USA Taxes',
        description: 'Decode your paycheck, payroll taxes, and the benefits your employer offers.',
        subtopics: ['Reading a Pay Stub', 'W-2 vs. 1099 Workers', 'FICA & Payroll Taxes', 'Employee Benefits', 'Setting Your W-4'],
        sections: [
          {
            heading: 'Reading Your Pay Stub',
            body: "Your pay stub shows gross pay (before deductions) and net pay (what actually hits your bank account). Between the two sit deductions: federal and state income tax withholding, FICA taxes, and voluntary items like health insurance premiums or 401(k) contributions. 'Gross' minus 'deductions' equals 'net' — and net pay, not gross pay, is what you should budget with. Review your stub each pay period to catch errors early, like an incorrect hourly rate or missed overtime.",
          },
          {
            heading: 'W-2 Employee vs. 1099 Contractor',
            body: "A W-2 employee has taxes withheld automatically by their employer, who also pays half of Social Security and Medicare taxes on their behalf. A 1099 independent contractor receives gross pay with nothing withheld, and is responsible for paying both the employee and employer share of those taxes themselves — often via quarterly estimated tax payments. Contractors generally have more flexibility but more administrative responsibility, including tracking deductible business expenses.",
          },
          {
            heading: 'FICA, Benefits, and Your W-4',
            body: "FICA stands for the Federal Insurance Contributions Act — it funds Social Security (6.2%) and Medicare (1.45%) and is withheld from every paycheck. Employer benefits can include health insurance, retirement matching, and paid time off; a strong benefits package can be worth thousands of dollars a year beyond salary. Your Form W-4 tells your employer how much federal tax to withhold — claiming too few allowances means a big refund (an interest-free loan to the government), while too many can leave you owing at tax time.",
          },
        ],
        quiz: [
          {
            question: 'Which figure on a pay stub should you use to build your monthly budget?',
            options: ['Gross pay', 'Net pay', 'Overtime pay only', 'Employer 401(k) match'],
            correct: 1,
            explanation: 'Net pay is what actually deposits into your bank account after all deductions, making it the realistic number to budget with.',
          },
          {
            question: 'What is a key difference between a W-2 employee and a 1099 contractor?',
            options: ['Contractors never pay taxes', 'Employees have taxes withheld automatically; contractors must pay them independently', 'Employees receive gross pay with nothing withheld', 'Contractors automatically get health insurance'],
            correct: 1,
            explanation: "A W-2 employer withholds taxes automatically, while a 1099 contractor is responsible for calculating and paying their own taxes, often quarterly.",
          },
          {
            question: 'FICA taxes fund which two federal programs?',
            options: ['Unemployment and disability insurance', 'Social Security and Medicare', 'State income tax and sales tax', 'Federal student loans and housing aid'],
            correct: 1,
            explanation: 'FICA withholding funds Social Security and Medicare, split between the 6.2% and 1.45% rates.',
          },
          {
            question: 'What does your Form W-4 control?',
            options: ['Your hourly wage', 'How much federal income tax your employer withholds', 'Your eligibility for overtime', 'Your 401(k) investment choices'],
            correct: 1,
            explanation: 'The W-4 tells your employer how much federal income tax to withhold from each paycheck based on your situation.',
          },
        ],
      },
      es: {
        title: 'Finanzas Laborales e Impuestos en EE. UU.',
        description: 'Descifra tu recibo de pago, los impuestos de nómina y los beneficios de tu empleador.',
        subtopics: ['Leer un Recibo de Pago', 'Empleado W-2 vs. Contratista 1099', 'FICA e Impuestos de Nómina', 'Beneficios del Empleado', 'Configurar tu W-4'],
        sections: [
          {
            heading: 'Cómo Leer tu Recibo de Pago',
            body: 'Tu recibo de pago muestra el salario bruto (antes de deducciones) y el neto (lo que realmente llega a tu cuenta bancaria). Entre ambos están las deducciones: retención de impuestos federales y estatales, impuestos FICA y elementos voluntarios como seguro médico o aportes al 401(k). "Bruto" menos "deducciones" es igual a "neto" — y es el neto, no el bruto, con el que debes presupuestar. Revisa tu recibo en cada período de pago para detectar errores a tiempo.',
          },
          {
            heading: 'Empleado W-2 vs. Contratista 1099',
            body: 'A un empleado W-2 se le retienen impuestos automáticamente, y su empleador también paga la mitad de los impuestos de Seguro Social y Medicare. Un contratista independiente 1099 recibe el pago bruto sin retenciones y es responsable de pagar ambas partes de esos impuestos por su cuenta, normalmente mediante pagos trimestrales estimados. Los contratistas suelen tener más flexibilidad pero más responsabilidad administrativa, incluyendo el seguimiento de gastos deducibles.',
          },
          {
            heading: 'FICA, Beneficios y tu W-4',
            body: 'FICA financia el Seguro Social (6.2%) y Medicare (1.45%), y se retiene de cada cheque de pago. Los beneficios del empleador pueden incluir seguro médico, aportes equivalentes a la jubilación y tiempo libre pagado; un buen paquete de beneficios puede valer miles de dólares al año además del salario. Tu Formulario W-4 indica a tu empleador cuánto impuesto federal retener — reclamar muy pocas exenciones genera un gran reembolso (un préstamo sin intereses al gobierno), mientras que reclamar demasiadas puede hacer que debas dinero al declarar impuestos.',
          },
        ],
        quiz: [
          {
            question: '¿Qué cifra de tu recibo de pago deberías usar para armar tu presupuesto mensual?',
            options: ['El salario bruto', 'El salario neto', 'Solo el pago de horas extra', 'El aporte equivalente del empleador al 401(k)'],
            correct: 1,
            explanation: 'El salario neto es lo que realmente se deposita en tu cuenta bancaria después de todas las deducciones.',
          },
          {
            question: '¿Cuál es una diferencia clave entre un empleado W-2 y un contratista 1099?',
            options: ['Los contratistas nunca pagan impuestos', 'A los empleados se les retienen impuestos automáticamente; los contratistas deben pagarlos por su cuenta', 'Los empleados reciben el pago bruto sin retenciones', 'Los contratistas reciben seguro médico automáticamente'],
            correct: 1,
            explanation: 'Un empleador W-2 retiene impuestos automáticamente, mientras que un contratista 1099 debe calcular y pagar sus propios impuestos, a menudo trimestralmente.',
          },
          {
            question: '¿Qué dos programas federales financian los impuestos FICA?',
            options: ['Seguro de desempleo y discapacidad', 'Seguro Social y Medicare', 'Impuesto estatal sobre la renta y de ventas', 'Préstamos estudiantiles federales y ayuda de vivienda'],
            correct: 1,
            explanation: 'La retención FICA financia el Seguro Social y Medicare, dividida entre las tasas de 6.2% y 1.45%.',
          },
          {
            question: '¿Qué controla tu Formulario W-4?',
            options: ['Tu salario por hora', 'Cuánto impuesto federal retiene tu empleador', 'Tu elegibilidad para horas extra', 'Tus opciones de inversión del 401(k)'],
            correct: 1,
            explanation: 'El W-4 indica a tu empleador cuánto impuesto federal retener de cada cheque según tu situación.',
          },
        ],
      },
      bn: {
        title: 'চাকরির অর্থব্যবস্থা ও মার্কিন কর',
        description: 'আপনার পে স্টাব, বেতন কর এবং নিয়োগকর্তার সুবিধাগুলো বুঝুন।',
        subtopics: ['পে স্টাব পড়া', 'W-2 বনাম 1099 কর্মী', 'FICA ও বেতন কর', 'কর্মচারী সুবিধা', 'আপনার W-4 নির্ধারণ'],
        sections: [
          {
            heading: 'আপনার পে স্টাব পড়া',
            body: 'আপনার পে স্টাবে মোট বেতন (কর্তনের আগে) এবং নিট বেতন (যা প্রকৃতপক্ষে ব্যাংক অ্যাকাউন্টে যায়) দেখানো হয়। এর মাঝে থাকে কর্তন: ফেডারেল ও রাজ্য আয়কর কর্তন, FICA কর, এবং স্বেচ্ছামূলক আইটেম যেমন স্বাস্থ্য বীমা প্রিমিয়াম বা 401(k) অবদান। "মোট" বিয়োগ "কর্তন" সমান "নিট" — এবং বাজেট তৈরির জন্য নিট বেতনই ব্যবহার করা উচিত। প্রতিটি বেতন পর্বে আপনার স্টাব পর্যালোচনা করুন যাতে ভুল দ্রুত ধরা পড়ে।',
          },
          {
            heading: 'W-2 কর্মচারী বনাম 1099 ঠিকাদার',
            body: 'একজন W-2 কর্মচারীর কর স্বয়ংক্রিয়ভাবে কর্তন হয়, এবং নিয়োগকর্তাও সামাজিক নিরাপত্তা ও মেডিকেয়ার করের অর্ধেক প্রদান করেন। একজন 1099 স্বাধীন ঠিকাদার কোনো কর্তন ছাড়াই মোট বেতন পান এবং নিজেকেই উভয় অংশের কর পরিশোধ করতে হয়, সাধারণত ত্রৈমাসিক আনুমানিক কর প্রদানের মাধ্যমে। ঠিকাদারদের সাধারণত বেশি নমনীয়তা থাকে কিন্তু বেশি প্রশাসনিক দায়িত্বও থাকে।',
          },
          {
            heading: 'FICA, সুবিধা ও আপনার W-4',
            body: 'FICA সামাজিক নিরাপত্তা (৬.২%) এবং মেডিকেয়ার (১.৪৫%) অর্থায়ন করে এবং প্রতিটি বেতন থেকে কর্তন হয়। নিয়োগকর্তার সুবিধায় স্বাস্থ্য বীমা, অবসর ম্যাচিং এবং বেতনসহ ছুটি অন্তর্ভুক্ত থাকতে পারে; একটি শক্তিশালী সুবিধা প্যাকেজ বেতনের বাইরে বছরে হাজার হাজার ডলারের মূল্য রাখতে পারে। আপনার W-4 ফর্ম নিয়োগকর্তাকে জানায় কত ফেডারেল কর কর্তন করতে হবে।',
          },
        ],
        quiz: [
          {
            question: 'মাসিক বাজেট তৈরির জন্য পে স্টাবের কোন সংখ্যা ব্যবহার করা উচিত?',
            options: ['মোট বেতন', 'নিট বেতন', 'শুধু ওভারটাইম বেতন', 'নিয়োগকর্তার 401(k) ম্যাচ'],
            correct: 1,
            explanation: 'সব কর্তনের পর নিট বেতনই প্রকৃতপক্ষে আপনার ব্যাংক অ্যাকাউন্টে জমা হয়।',
          },
          {
            question: 'W-2 কর্মচারী ও 1099 ঠিকাদারের মধ্যে একটি মূল পার্থক্য কী?',
            options: ['ঠিকাদাররা কখনো কর দেয় না', 'কর্মচারীদের কর স্বয়ংক্রিয়ভাবে কর্তন হয়; ঠিকাদারদের নিজেরাই পরিশোধ করতে হয়', 'কর্মচারীরা কোনো কর্তন ছাড়াই মোট বেতন পান', 'ঠিকাদাররা স্বয়ংক্রিয়ভাবে স্বাস্থ্য বীমা পান'],
            correct: 1,
            explanation: 'একজন W-2 নিয়োগকর্তা স্বয়ংক্রিয়ভাবে কর কর্তন করেন, আর একজন 1099 ঠিকাদারকে নিজের কর হিসাব করে পরিশোধ করতে হয়।',
          },
          {
            question: 'FICA কর কোন দুটি ফেডারেল প্রোগ্রামে অর্থায়ন করে?',
            options: ['বেকারত্ব ও অক্ষমতা বীমা', 'সামাজিক নিরাপত্তা ও মেডিকেয়ার', 'রাজ্য আয়কর ও বিক্রয় কর', 'ফেডারেল ছাত্রঋণ ও আবাসন সহায়তা'],
            correct: 1,
            explanation: 'FICA কর্তন সামাজিক নিরাপত্তা ও মেডিকেয়ারে অর্থায়ন করে, যা ৬.২% ও ১.৪৫% হারে বিভক্ত।',
          },
          {
            question: 'আপনার W-4 ফর্ম কী নিয়ন্ত্রণ করে?',
            options: ['আপনার ঘণ্টাভিত্তিক মজুরি', 'নিয়োগকর্তা কত ফেডারেল আয়কর কর্তন করবেন', 'ওভারটাইমের জন্য আপনার যোগ্যতা', 'আপনার 401(k) বিনিয়োগ পছন্দ'],
            correct: 1,
            explanation: 'W-4 আপনার পরিস্থিতি অনুযায়ী নিয়োগকর্তাকে প্রতিটি চেক থেকে কত ফেডারেল কর কর্তন করতে হবে তা জানায়।',
          },
        ],
      },
    },
  },

  // 3 ---------------------------------------------------------------------
  {
    id: 'investing-basics',
    icon: 'TrendingUp',
    translations: {
      en: {
        title: 'Investing Basics',
        description: 'Understand stocks, bonds, compound growth, and how to invest wisely.',
        subtopics: ['Stocks & Bonds', 'Index Funds & ETFs', 'Compound Interest', 'Risk & Diversification', 'Getting Started Investing'],
        sections: [
          {
            heading: 'What Investing Actually Is',
            body: "Investing means putting money to work today so it can grow into more money later, in exchange for accepting some risk. A stock is a small ownership share in a company; a bond is essentially a loan you make to a company or government that pays you interest. Historically, stocks have offered higher long-term returns than bonds, but with more short-term ups and downs. The earlier you start, the less you need to contribute overall, because time does much of the heavy lifting.",
          },
          {
            heading: 'Compound Interest — Your Best Friend',
            body: "Compound interest is growth on your growth: your original investment earns returns, and then those returns earn returns of their own. $1,000 invested at a 7% average annual return roughly doubles every 10 years without adding another cent. This is why starting at 22 instead of 32 can result in dramatically more wealth by retirement, even with smaller total contributions — the extra decade of compounding matters more than the amount invested.",
          },
          {
            heading: 'Diversification and Index Funds',
            body: "Diversification means spreading money across many investments so that one company's bad news doesn't sink your whole portfolio. An index fund or ETF (exchange-traded fund) pools money from many investors to buy a broad slice of the market — like all 500 companies in the S&P 500 — in one purchase. This gives instant diversification at low cost and is widely recommended for beginners over picking individual stocks, which requires far more research and carries more concentrated risk.",
          },
        ],
        quiz: [
          {
            question: 'What is the fundamental difference between a stock and a bond?',
            options: ['A stock is a loan; a bond is ownership', 'A stock is ownership in a company; a bond is a loan you make', 'They are two names for the same thing', 'Bonds are only issued by individuals'],
            correct: 1,
            explanation: 'A stock represents partial ownership of a company, while a bond represents a loan made to a company or government in exchange for interest.',
          },
          {
            question: 'Why does starting to invest at age 22 instead of 32 make such a big difference?',
            options: ['Younger investors pay lower taxes automatically', 'Compound interest has more time to work', 'Stock prices are always lower for young people', 'It doesn\'t actually make a difference'],
            correct: 1,
            explanation: 'An extra decade lets compound growth work longer, often outweighing the impact of contributing a larger amount later.',
          },
          {
            question: 'What is the main benefit of an index fund or ETF for a beginner investor?',
            options: ['It guarantees profits', 'It offers instant diversification at low cost', 'It avoids all market risk', 'It only invests in one company'],
            correct: 1,
            explanation: 'Index funds spread your money across many companies in one purchase, reducing the impact of any single company underperforming.',
          },
          {
            question: 'What does diversification primarily protect against?',
            options: ['Inflation entirely', 'One investment\'s poor performance sinking your whole portfolio', 'Having to pay taxes on gains', 'Market hours changing'],
            correct: 1,
            explanation: 'Spreading investments across many assets means no single bad performer can wipe out your overall portfolio.',
          },
        ],
      },
      es: {
        title: 'Fundamentos de Inversión',
        description: 'Comprende las acciones, bonos, el crecimiento compuesto y cómo invertir con sabiduría.',
        subtopics: ['Acciones y Bonos', 'Fondos Índice y ETF', 'Interés Compuesto', 'Riesgo y Diversificación', 'Cómo Empezar a Invertir'],
        sections: [
          {
            heading: 'Qué Es Realmente Invertir',
            body: 'Invertir significa poner tu dinero a trabajar hoy para que crezca en el futuro, a cambio de asumir cierto riesgo. Una acción es una pequeña parte de propiedad de una empresa; un bono es esencialmente un préstamo que le haces a una empresa o gobierno a cambio de intereses. Históricamente, las acciones han ofrecido mejores rendimientos a largo plazo que los bonos, aunque con más altibajos a corto plazo. Cuanto antes empieces, menos necesitas aportar en total, porque el tiempo hace gran parte del trabajo.',
          },
          {
            heading: 'Interés Compuesto — Tu Mejor Aliado',
            body: 'El interés compuesto es crecimiento sobre tu crecimiento: tu inversión original genera rendimientos, y esos rendimientos generan los suyos propios. $1,000 invertidos con un rendimiento promedio anual del 7% se duplican aproximadamente cada 10 años sin aportar un centavo más. Por eso comenzar a los 22 años en lugar de a los 32 puede generar mucha más riqueza para la jubilación, incluso con aportes totales menores — la década extra de capitalización importa más que el monto invertido.',
          },
          {
            heading: 'Diversificación y Fondos Índice',
            body: 'Diversificar significa repartir el dinero entre muchas inversiones para que una mala noticia de una sola empresa no hunda toda tu cartera. Un fondo índice o ETF agrupa dinero de muchos inversionistas para comprar una amplia porción del mercado — como las 500 empresas del S&P 500 — en una sola compra. Esto ofrece diversificación instantánea a bajo costo y se recomienda ampliamente para principiantes en lugar de elegir acciones individuales, que requiere mucha más investigación y conlleva un riesgo más concentrado.',
          },
        ],
        quiz: [
          {
            question: '¿Cuál es la diferencia fundamental entre una acción y un bono?',
            options: ['Una acción es un préstamo; un bono es propiedad', 'Una acción es propiedad de una empresa; un bono es un préstamo que haces', 'Son dos nombres para lo mismo', 'Los bonos solo los emiten personas individuales'],
            correct: 1,
            explanation: 'Una acción representa propiedad parcial de una empresa, mientras que un bono representa un préstamo hecho a una empresa o gobierno a cambio de intereses.',
          },
          {
            question: '¿Por qué comenzar a invertir a los 22 años en lugar de a los 32 marca tanta diferencia?',
            options: ['Los inversionistas jóvenes pagan menos impuestos automáticamente', 'El interés compuesto tiene más tiempo para trabajar', 'Los precios de las acciones siempre son más bajos para jóvenes', 'En realidad no hace ninguna diferencia'],
            correct: 1,
            explanation: 'Una década adicional permite que el crecimiento compuesto trabaje más tiempo, superando a menudo el efecto de aportar más dinero después.',
          },
          {
            question: '¿Cuál es el principal beneficio de un fondo índice o ETF para un inversionista principiante?',
            options: ['Garantiza ganancias', 'Ofrece diversificación instantánea a bajo costo', 'Evita todo riesgo de mercado', 'Solo invierte en una empresa'],
            correct: 1,
            explanation: 'Los fondos índice reparten tu dinero entre muchas empresas en una sola compra, reduciendo el impacto de que una sola empresa tenga un mal desempeño.',
          },
          {
            question: '¿Contra qué protege principalmente la diversificación?',
            options: ['La inflación por completo', 'Que el mal desempeño de una inversión hunda toda tu cartera', 'Tener que pagar impuestos sobre ganancias', 'Los cambios en el horario del mercado'],
            correct: 1,
            explanation: 'Repartir las inversiones entre muchos activos significa que ningún mal desempeño individual puede arruinar toda tu cartera.',
          },
        ],
      },
      bn: {
        title: 'বিনিয়োগের মূলনীতি',
        description: 'স্টক, বন্ড, চক্রবৃদ্ধি প্রবৃদ্ধি এবং বুদ্ধিমানের সাথে বিনিয়োগ করার উপায় বুঝুন।',
        subtopics: ['স্টক ও বন্ড', 'ইনডেক্স ফান্ড ও ETF', 'চক্রবৃদ্ধি সুদ', 'ঝুঁকি ও বৈচিত্র্যকরণ', 'বিনিয়োগ শুরু করা'],
        sections: [
          {
            heading: 'বিনিয়োগ আসলে কী',
            body: 'বিনিয়োগ মানে আজ টাকা কাজে লাগানো যাতে ভবিষ্যতে তা আরও বড় হয়, বিনিময়ে কিছু ঝুঁকি গ্রহণ করে। স্টক হলো একটি কোম্পানির ছোট মালিকানার অংশ; বন্ড মূলত একটি কোম্পানি বা সরকারকে দেওয়া ঋণ যার বিনিময়ে সুদ পাওয়া যায়। ঐতিহাসিকভাবে, স্টক বন্ডের চেয়ে দীর্ঘমেয়াদে বেশি রিটার্ন দিয়েছে, তবে স্বল্পমেয়াদে বেশি ওঠানামা সহ। যত আগে শুরু করবেন, মোট যত কম অবদান দিতে হবে, কারণ সময়ই বেশিরভাগ কাজ করে।',
          },
          {
            heading: 'চক্রবৃদ্ধি সুদ — আপনার সেরা বন্ধু',
            body: 'চক্রবৃদ্ধি সুদ হলো আপনার প্রবৃদ্ধির উপর প্রবৃদ্ধি: আপনার মূল বিনিয়োগ রিটার্ন অর্জন করে, এবং সেই রিটার্ন নিজের রিটার্ন অর্জন করে। বার্ষিক গড় ৭% রিটার্নে $১,০০০ বিনিয়োগ প্রতি ১০ বছরে প্রায় দ্বিগুণ হয়, আরও একটি সেন্ট যোগ না করেই। এ কারণেই ৩২ বছরের পরিবর্তে ২২ বছর বয়সে শুরু করলে অবসরের সময় অনেক বেশি সম্পদ হতে পারে।',
          },
          {
            heading: 'বৈচিত্র্যকরণ ও ইনডেক্স ফান্ড',
            body: 'বৈচিত্র্যকরণ মানে অনেক বিনিয়োগে টাকা ছড়িয়ে দেওয়া যাতে একটি কোম্পানির খারাপ খবর পুরো পোর্টফোলিও ডুবিয়ে না দেয়। একটি ইনডেক্স ফান্ড বা ETF অনেক বিনিয়োগকারীর টাকা একত্র করে বাজারের একটি বিস্তৃত অংশ কেনে — যেমন S&P 500-এর সব ৫০০টি কোম্পানি — একবারেই। এটি কম খরচে তাৎক্ষণিক বৈচিত্র্য দেয় এবং নতুনদের জন্য একক স্টক বাছাইয়ের চেয়ে বহুলভাবে সুপারিশ করা হয়।',
          },
        ],
        quiz: [
          {
            question: 'স্টক ও বন্ডের মধ্যে মৌলিক পার্থক্য কী?',
            options: ['স্টক একটি ঋণ; বন্ড মালিকানা', 'স্টক কোম্পানির মালিকানা; বন্ড আপনার দেওয়া ঋণ', 'দুটি একই জিনিসের ভিন্ন নাম', 'বন্ড শুধু ব্যক্তিরা ইস্যু করে'],
            correct: 1,
            explanation: 'স্টক একটি কোম্পানির আংশিক মালিকানা প্রতিনিধিত্ব করে, আর বন্ড সুদের বিনিময়ে কোম্পানি বা সরকারকে দেওয়া ঋণ প্রতিনিধিত্ব করে।',
          },
          {
            question: '৩২ বছরের পরিবর্তে ২২ বছর বয়সে বিনিয়োগ শুরু করলে কেন এত বড় পার্থক্য হয়?',
            options: ['কম বয়সী বিনিয়োগকারীরা স্বয়ংক্রিয়ভাবে কম কর দেয়', 'চক্রবৃদ্ধি সুদের কাজ করার জন্য বেশি সময় থাকে', 'তরুণদের জন্য স্টকের দাম সবসময় কম থাকে', 'আসলে কোনো পার্থক্য হয় না'],
            correct: 1,
            explanation: 'অতিরিক্ত এক দশক চক্রবৃদ্ধি প্রবৃদ্ধিকে আরও দীর্ঘ সময় কাজ করতে দেয়, যা প্রায়ই পরে বেশি অর্থ বিনিয়োগের চেয়ে বেশি গুরুত্বপূর্ণ হয়।',
          },
          {
            question: 'একজন নতুন বিনিয়োগকারীর জন্য ইনডেক্স ফান্ড বা ETF-এর প্রধান সুবিধা কী?',
            options: ['এটি মুনাফা নিশ্চিত করে', 'এটি কম খরচে তাৎক্ষণিক বৈচিত্র্য দেয়', 'এটি সব বাজার ঝুঁকি এড়ায়', 'এটি শুধু একটি কোম্পানিতে বিনিয়োগ করে'],
            correct: 1,
            explanation: 'ইনডেক্স ফান্ড একবারের কেনাকাটায় অনেক কোম্পানিতে আপনার টাকা ছড়িয়ে দেয়, যা একক কোম্পানির খারাপ পারফরম্যান্সের প্রভাব কমায়।',
          },
          {
            question: 'বৈচিত্র্যকরণ প্রধানত কীসের বিরুদ্ধে রক্ষা করে?',
            options: ['সম্পূর্ণরূপে মুদ্রাস্ফীতি', 'একটি বিনিয়োগের খারাপ পারফরম্যান্স পুরো পোর্টফোলিও ডুবিয়ে দেওয়া', 'লাভের উপর কর দেওয়া', 'বাজারের সময় পরিবর্তন'],
            correct: 1,
            explanation: 'অনেক সম্পদে বিনিয়োগ ছড়িয়ে দেওয়ার মানে একক কোনো খারাপ পারফরমার পুরো পোর্টফোলিও ধ্বংস করতে পারে না।',
          },
        ],
      },
    },
  },

  // 4 ---------------------------------------------------------------------
  {
    id: 'debt-credit-mastery',
    icon: 'CreditCard',
    translations: {
      en: {
        title: 'Debt & Credit Mastery',
        description: 'Understand credit scores, credit reports, and how to use credit responsibly.',
        subtopics: ['Credit Scores Explained', 'Reading a Credit Report', 'Good Debt vs. Bad Debt', 'Credit Cards 101', 'Avoiding Debt Traps'],
        sections: [
          {
            heading: 'How Credit Scores Work',
            body: "A credit score (typically 300–850 under the FICO model) predicts how likely you are to repay borrowed money. The biggest factors are payment history (about 35%) and credit utilization — the percentage of your available credit you're using (about 30%). The rest comes from length of credit history, credit mix, and new credit inquiries. A higher score can mean lower interest rates on loans, easier apartment approvals, and sometimes even better insurance rates, so it affects far more than just credit cards.",
          },
          {
            heading: 'Good Debt vs. Bad Debt',
            body: "Not all debt is equal. 'Good' debt typically finances something that grows in value or earning power — a reasonable mortgage, student loans for a in-demand field, or a small business loan — and often carries lower interest rates. 'Bad' debt finances depreciating assets or consumption at high interest rates, like carrying a credit card balance for everyday purchases. The distinction isn't absolute, but a useful rule of thumb: debt is riskier the higher its interest rate and the faster the asset it buys loses value.",
          },
          {
            heading: 'Using Credit Cards Without the Trap',
            body: "Used well, a credit card builds your credit history and offers rewards and fraud protection. Used poorly, it becomes expensive fast: average credit card interest rates run well above 20% APR. The single most important habit is paying your full statement balance every month — carrying a balance means interest compounds on interest. If you can't pay in full, pay more than the minimum, since minimum payments are designed to keep you in debt longer and maximize interest paid.",
          },
        ],
        quiz: [
          {
            question: 'What are the two largest factors in a typical FICO credit score?',
            options: ['Age and income', 'Payment history and credit utilization', 'Zip code and employer', 'Number of bank accounts'],
            correct: 1,
            explanation: 'Payment history (~35%) and credit utilization (~30%) together make up roughly two-thirds of a FICO score.',
          },
          {
            question: 'Which of these is typically considered "good debt"?',
            options: ['A high-interest credit card balance for daily purchases', 'A reasonable mortgage on a home', 'A payday loan', 'Financing a vacation on a credit card'],
            correct: 1,
            explanation: 'A reasonable mortgage finances an appreciating asset at relatively low interest, which is why it is generally categorized as good debt.',
          },
          {
            question: 'What is the single most important habit for using a credit card responsibly?',
            options: ['Applying for as many cards as possible', 'Paying the full statement balance every month', 'Only using it for large purchases', 'Never checking your balance'],
            correct: 1,
            explanation: 'Paying the full balance avoids interest entirely, which is what keeps a credit card cost-free to use.',
          },
          {
            question: 'Why are minimum payments on a credit card considered a "debt trap"?',
            options: ['They pay off the balance fastest', 'They are designed to extend the time you carry a balance and maximize interest paid', 'They are illegal in most states', 'They immediately raise your credit score'],
            correct: 1,
            explanation: 'Minimum payments are calculated to keep balances outstanding much longer, generating far more interest over time.',
          },
        ],
      },
      es: {
        title: 'Dominio de Deuda y Crédito',
        description: 'Comprende los puntajes de crédito, los informes crediticios y el uso responsable del crédito.',
        subtopics: ['Puntajes de Crédito Explicados', 'Leer un Informe de Crédito', 'Deuda Buena vs. Deuda Mala', 'Tarjetas de Crédito 101', 'Evitar Trampas de Deuda'],
        sections: [
          {
            heading: 'Cómo Funcionan los Puntajes de Crédito',
            body: 'Un puntaje de crédito (típicamente entre 300 y 850 bajo el modelo FICO) predice qué tan probable es que pagues el dinero prestado. Los factores más importantes son el historial de pagos (~35%) y la utilización de crédito, el porcentaje de tu crédito disponible que usas (~30%). El resto proviene de la duración del historial crediticio, la combinación de créditos y las nuevas solicitudes. Un puntaje más alto puede significar tasas de interés más bajas, aprobaciones de alquiler más fáciles y a veces mejores tarifas de seguro.',
          },
          {
            heading: 'Deuda Buena vs. Deuda Mala',
            body: 'No toda deuda es igual. La deuda "buena" suele financiar algo que aumenta de valor o capacidad de generar ingresos — una hipoteca razonable, préstamos estudiantiles para un campo demandado o un préstamo para un pequeño negocio — y suele tener tasas de interés más bajas. La deuda "mala" financia activos que se deprecian o consumo a tasas de interés altas, como mantener un saldo de tarjeta de crédito para compras diarias. Cuanto mayor sea la tasa de interés y más rápido pierda valor lo comprado, más riesgosa es la deuda.',
          },
          {
            heading: 'Usar Tarjetas de Crédito Sin Caer en la Trampa',
            body: 'Bien usada, una tarjeta de crédito construye tu historial crediticio y ofrece recompensas y protección contra fraude. Mal usada, se vuelve costosa rápidamente: las tasas promedio de interés de tarjetas de crédito superan el 20% anual. El hábito más importante es pagar el saldo completo cada mes — mantener un saldo significa que el interés se acumula sobre el interés. Si no puedes pagar todo, paga más del mínimo, ya que los pagos mínimos están diseñados para mantenerte endeudado por más tiempo.',
          },
        ],
        quiz: [
          {
            question: '¿Cuáles son los dos factores más importantes en un puntaje de crédito FICO típico?',
            options: ['Edad e ingresos', 'Historial de pagos y utilización de crédito', 'Código postal y empleador', 'Número de cuentas bancarias'],
            correct: 1,
            explanation: 'El historial de pagos (~35%) y la utilización de crédito (~30%) juntos forman aproximadamente dos tercios de un puntaje FICO.',
          },
          {
            question: '¿Cuál de estas se considera típicamente "deuda buena"?',
            options: ['Un saldo de tarjeta de crédito de alto interés para compras diarias', 'Una hipoteca razonable sobre una vivienda', 'Un préstamo de día de pago', 'Financiar unas vacaciones con tarjeta de crédito'],
            correct: 1,
            explanation: 'Una hipoteca razonable financia un activo que se aprecia a un interés relativamente bajo, por lo que se clasifica generalmente como deuda buena.',
          },
          {
            question: '¿Cuál es el hábito más importante para usar una tarjeta de crédito responsablemente?',
            options: ['Solicitar la mayor cantidad de tarjetas posible', 'Pagar el saldo completo del estado de cuenta cada mes', 'Usarla solo para compras grandes', 'Nunca revisar tu saldo'],
            correct: 1,
            explanation: 'Pagar el saldo completo evita el interés por completo, lo que mantiene el uso de la tarjeta sin costo.',
          },
          {
            question: '¿Por qué se consideran los pagos mínimos de una tarjeta de crédito una "trampa de deuda"?',
            options: ['Pagan el saldo más rápido', 'Están diseñados para extender el tiempo que mantienes un saldo y maximizar el interés pagado', 'Son ilegales en la mayoría de los estados', 'Aumentan tu puntaje de crédito de inmediato'],
            correct: 1,
            explanation: 'Los pagos mínimos están calculados para mantener saldos pendientes mucho más tiempo, generando mucho más interés a lo largo del tiempo.',
          },
        ],
      },
      bn: {
        title: 'ঋণ ও ক্রেডিট দক্ষতা',
        description: 'ক্রেডিট স্কোর, ক্রেডিট রিপোর্ট এবং দায়িত্বশীলভাবে ক্রেডিট ব্যবহার বুঝুন।',
        subtopics: ['ক্রেডিট স্কোর ব্যাখ্যা', 'ক্রেডিট রিপোর্ট পড়া', 'ভালো ঋণ বনাম খারাপ ঋণ', 'ক্রেডিট কার্ড ১০১', 'ঋণের ফাঁদ এড়ানো'],
        sections: [
          {
            heading: 'ক্রেডিট স্কোর কীভাবে কাজ করে',
            body: 'একটি ক্রেডিট স্কোর (FICO মডেলে সাধারণত ৩০০–৮৫০) পূর্বাভাস দেয় আপনি ধার করা টাকা কতটা পরিশোধ করবেন। সবচেয়ে বড় উপাদান হলো পেমেন্ট ইতিহাস (~৩৫%) এবং ক্রেডিট ব্যবহার — আপনার উপলব্ধ ক্রেডিটের কত শতাংশ ব্যবহার করছেন (~৩০%)। বাকিটা আসে ক্রেডিট ইতিহাসের দৈর্ঘ্য, ক্রেডিট মিশ্রণ এবং নতুন অনুসন্ধান থেকে। বেশি স্কোর মানে ঋণে কম সুদের হার, সহজ অ্যাপার্টমেন্ট অনুমোদন এবং কখনো কখনো ভালো বীমা হার।',
          },
          {
            heading: 'ভালো ঋণ বনাম খারাপ ঋণ',
            body: 'সব ঋণ সমান নয়। "ভালো" ঋণ সাধারণত এমন কিছুতে অর্থায়ন করে যার মূল্য বা আয়ের ক্ষমতা বৃদ্ধি পায় — যুক্তিসঙ্গত বন্ধকী ঋণ, চাহিদাসম্পন্ন ক্ষেত্রের জন্য ছাত্রঋণ, বা ছোট ব্যবসার ঋণ — এবং প্রায়ই কম সুদের হার বহন করে। "খারাপ" ঋণ মূল্যহ্রাসপ্রাপ্ত সম্পদ বা উচ্চ সুদে ভোগে অর্থায়ন করে, যেমন দৈনন্দিন কেনাকাটার জন্য ক্রেডিট কার্ড ব্যালেন্স বহন করা।',
          },
          {
            heading: 'ফাঁদ ছাড়া ক্রেডিট কার্ড ব্যবহার',
            body: 'ভালোভাবে ব্যবহার করলে, একটি ক্রেডিট কার্ড আপনার ক্রেডিট ইতিহাস তৈরি করে এবং পুরস্কার ও জালিয়াতি সুরক্ষা দেয়। খারাপভাবে ব্যবহার করলে, এটি দ্রুত ব্যয়বহুল হয়ে ওঠে: গড় ক্রেডিট কার্ড সুদের হার ২০% বার্ষিকের অনেক বেশি। সবচেয়ে গুরুত্বপূর্ণ অভ্যাস হলো প্রতি মাসে সম্পূর্ণ বিবৃতি ব্যালেন্স পরিশোধ করা — ব্যালেন্স বহন করা মানে সুদের উপর সুদ যোগ হওয়া।',
          },
        ],
        quiz: [
          {
            question: 'সাধারণ FICO ক্রেডিট স্কোরের দুটি সবচেয়ে বড় উপাদান কী কী?',
            options: ['বয়স ও আয়', 'পেমেন্ট ইতিহাস ও ক্রেডিট ব্যবহার', 'জিপ কোড ও নিয়োগকর্তা', 'ব্যাংক অ্যাকাউন্টের সংখ্যা'],
            correct: 1,
            explanation: 'পেমেন্ট ইতিহাস (~৩৫%) এবং ক্রেডিট ব্যবহার (~৩০%) একসাথে FICO স্কোরের প্রায় দুই-তৃতীয়াংশ গঠন করে।',
          },
          {
            question: 'নিচের কোনটি সাধারণত "ভালো ঋণ" হিসেবে বিবেচিত হয়?',
            options: ['দৈনন্দিন কেনাকাটার জন্য উচ্চ-সুদের ক্রেডিট কার্ড ব্যালেন্স', 'একটি বাড়ির উপর যুক্তিসঙ্গত বন্ধকী ঋণ', 'একটি পে-ডে ঋণ', 'ক্রেডিট কার্ডে ছুটি অর্থায়ন করা'],
            correct: 1,
            explanation: 'একটি যুক্তিসঙ্গত বন্ধকী ঋণ তুলনামূলক কম সুদে একটি মূল্যবৃদ্ধিশীল সম্পদে অর্থায়ন করে, তাই এটি সাধারণত ভালো ঋণ হিসেবে শ্রেণীবদ্ধ হয়।',
          },
          {
            question: 'দায়িত্বশীলভাবে ক্রেডিট কার্ড ব্যবহারের সবচেয়ে গুরুত্বপূর্ণ অভ্যাস কী?',
            options: ['যতটা সম্ভব বেশি কার্ডের জন্য আবেদন করা', 'প্রতি মাসে সম্পূর্ণ বিবৃতি ব্যালেন্স পরিশোধ করা', 'শুধু বড় কেনাকাটার জন্য এটি ব্যবহার করা', 'কখনো ব্যালেন্স চেক না করা'],
            correct: 1,
            explanation: 'সম্পূর্ণ ব্যালেন্স পরিশোধ সুদ সম্পূর্ণরূপে এড়ায়, যা ক্রেডিট কার্ড ব্যবহারকে খরচ-মুক্ত রাখে।',
          },
          {
            question: 'কেন ক্রেডিট কার্ডের ন্যূনতম পেমেন্টকে "ঋণের ফাঁদ" বলা হয়?',
            options: ['তারা ব্যালেন্স দ্রুততম পরিশোধ করে', 'তারা ব্যালেন্স বহনের সময় বাড়াতে এবং সুদ সর্বাধিক করতে ডিজাইন করা', 'তারা বেশিরভাগ রাজ্যে অবৈধ', 'তারা তাৎক্ষণিকভাবে ক্রেডিট স্কোর বাড়ায়'],
            correct: 1,
            explanation: 'ন্যূনতম পেমেন্ট ব্যালেন্স অনেক বেশি সময় বকেয়া রাখার জন্য গণনা করা হয়, যা সময়ের সাথে অনেক বেশি সুদ তৈরি করে।',
          },
        ],
      },
    },
  },

  // 5 ---------------------------------------------------------------------
  {
    id: 'retirement-planning-taxes',
    icon: 'PiggyBank',
    translations: {
      en: {
        title: 'Retirement Planning & Taxes',
        description: 'Learn 401(k)s, IRAs, Roth vs. traditional accounts, and Social Security.',
        subtopics: ['401(k) & IRA Basics', 'Traditional vs. Roth', 'Employer Matching', 'Social Security', 'Long-Term Tax Strategy'],
        sections: [
          {
            heading: 'Retirement Accounts Explained',
            body: "A 401(k) is an employer-sponsored retirement account that lets you contribute directly from your paycheck, often with an employer match. An IRA (Individual Retirement Account) is opened on your own, outside an employer, with its own annual contribution limit. Both offer tax advantages that regular brokerage accounts don't. The single biggest retirement mistake is leaving free money on the table: if your employer matches 401(k) contributions up to a percentage, not contributing enough to get the full match is passing up guaranteed, instant returns.",
          },
          {
            heading: 'Traditional vs. Roth',
            body: "The difference is when you pay taxes. Traditional 401(k)/IRA contributions are made pre-tax, lowering your taxable income now, but withdrawals in retirement are taxed as ordinary income. Roth contributions are made after-tax, so they don't reduce income now, but qualified withdrawals in retirement — including all the growth — are completely tax-free. Roth accounts tend to favor people who expect to be in a higher tax bracket later, such as early-career workers.",
          },
          {
            heading: 'Social Security and the Long Game',
            body: "Social Security is a government program funded by payroll taxes that provides income in retirement based on your highest 35 years of earnings. You can claim as early as 62, but benefits increase the longer you wait, up to age 70. It's designed as one leg of a three-legged stool alongside employer retirement plans and personal savings — not a full replacement for a paycheck. Because retirement accounts grow tax-advantaged over decades, starting contributions early, even small ones, compounds into significant long-term savings.",
          },
        ],
        quiz: [
          {
            question: 'What is generally considered the biggest retirement savings mistake to avoid?',
            options: ['Contributing to a Roth IRA', 'Not contributing enough to get a full employer 401(k) match', 'Opening an IRA too early', 'Reviewing your statements'],
            correct: 1,
            explanation: 'An employer match is essentially free money; not claiming the full match means giving up a guaranteed return.',
          },
          {
            question: 'What is the key difference between a Traditional and a Roth retirement account?',
            options: ['Roth accounts are only for employers', 'Traditional is taxed pre-contribution; Roth is taxed pre-withdrawal, then tax-free', 'Traditional accounts have no contribution limits', 'There is no real difference'],
            correct: 1,
            explanation: 'Traditional contributions reduce taxable income now but are taxed on withdrawal, while Roth contributions are taxed now but grow and withdraw tax-free.',
          },
          {
            question: 'How is a Social Security benefit amount primarily determined?',
            options: ['A flat rate for everyone', 'Your highest 35 years of earnings', 'Your age when you graduated', 'Your employer\'s size'],
            correct: 1,
            explanation: 'Social Security benefits are calculated from your highest-earning 35 years in the workforce.',
          },
          {
            question: 'Why might a young, early-career worker favor a Roth account?',
            options: ['They cannot use Traditional accounts', 'They likely expect to be in a higher tax bracket later, making tax-free withdrawals more valuable', 'Roth accounts have higher contribution limits for everyone', 'Employers only match Roth contributions'],
            correct: 1,
            explanation: 'Paying tax now at a lower bracket, then withdrawing tax-free later at a potentially higher bracket, is the core advantage Roth accounts offer early-career savers.',
          },
        ],
      },
      es: {
        title: 'Planificación de Jubilación e Impuestos',
        description: 'Aprende sobre 401(k), IRA, cuentas Roth vs. tradicionales y el Seguro Social.',
        subtopics: ['Fundamentos de 401(k) e IRA', 'Tradicional vs. Roth', 'Aporte Equivalente del Empleador', 'Seguro Social', 'Estrategia Fiscal a Largo Plazo'],
        sections: [
          {
            heading: 'Cuentas de Jubilación Explicadas',
            body: 'Un 401(k) es una cuenta de jubilación patrocinada por el empleador que te permite aportar directamente desde tu cheque, a menudo con un aporte equivalente del empleador. Una IRA se abre por tu cuenta, fuera del empleador, con su propio límite anual de aportes. El mayor error de jubilación es dejar dinero gratis sobre la mesa: si tu empleador iguala aportes al 401(k) hasta cierto porcentaje, no aportar lo suficiente para obtener la igualación completa es renunciar a un rendimiento garantizado e inmediato.',
          },
          {
            heading: 'Tradicional vs. Roth',
            body: 'La diferencia está en cuándo pagas impuestos. Los aportes tradicionales se hacen antes de impuestos, reduciendo tu ingreso gravable ahora, pero los retiros en la jubilación se gravan como ingreso ordinario. Los aportes Roth se hacen después de impuestos, así que no reducen tu ingreso ahora, pero los retiros calificados en la jubilación — incluyendo todo el crecimiento — son completamente libres de impuestos. Las cuentas Roth suelen favorecer a quienes esperan estar en una categoría impositiva más alta después, como los trabajadores al inicio de su carrera.',
          },
          {
            heading: 'Seguro Social y el Juego a Largo Plazo',
            body: 'El Seguro Social es un programa gubernamental financiado por impuestos de nómina que provee ingresos en la jubilación según tus 35 años de mayores ingresos. Puedes reclamarlo desde los 62 años, pero los beneficios aumentan cuanto más esperes, hasta los 70. Está diseñado como una de tres patas junto con los planes de jubilación del empleador y los ahorros personales — no como un reemplazo total del salario. Comenzar aportes temprano, incluso pequeños, se acumula en ahorros significativos a largo plazo.',
          },
        ],
        quiz: [
          {
            question: '¿Cuál se considera generalmente el mayor error de ahorro para la jubilación?',
            options: ['Aportar a una IRA Roth', 'No aportar lo suficiente para obtener la igualación completa del empleador en el 401(k)', 'Abrir una IRA demasiado pronto', 'Revisar tus estados de cuenta'],
            correct: 1,
            explanation: 'El aporte equivalente del empleador es esencialmente dinero gratis; no reclamarlo por completo significa renunciar a un rendimiento garantizado.',
          },
          {
            question: '¿Cuál es la diferencia clave entre una cuenta Tradicional y una Roth?',
            options: ['Las cuentas Roth son solo para empleadores', 'La Tradicional se grava antes del aporte; la Roth se grava antes del retiro, luego es libre de impuestos', 'Las cuentas tradicionales no tienen límite de aportes', 'No hay diferencia real'],
            correct: 1,
            explanation: 'Los aportes tradicionales reducen el ingreso gravable ahora pero se gravan al retirar, mientras los aportes Roth se gravan ahora pero crecen y se retiran libres de impuestos.',
          },
          {
            question: '¿Cómo se determina principalmente el monto del beneficio del Seguro Social?',
            options: ['Una tasa fija para todos', 'Tus 35 años de mayores ingresos', 'Tu edad al graduarte', 'El tamaño de tu empleador'],
            correct: 1,
            explanation: 'Los beneficios del Seguro Social se calculan a partir de tus 35 años de mayores ingresos en la fuerza laboral.',
          },
          {
            question: '¿Por qué un trabajador joven al inicio de su carrera podría preferir una cuenta Roth?',
            options: ['No puede usar cuentas Tradicionales', 'Probablemente espera estar en una categoría impositiva más alta después, haciendo más valiosos los retiros libres de impuestos', 'Las cuentas Roth tienen límites de aporte más altos para todos', 'Los empleadores solo igualan aportes Roth'],
            correct: 1,
            explanation: 'Pagar impuestos ahora en una categoría más baja, y retirar libre de impuestos después en una categoría potencialmente más alta, es la ventaja principal de las cuentas Roth para trabajadores jóvenes.',
          },
        ],
      },
      bn: {
        title: 'অবসর পরিকল্পনা ও কর',
        description: '401(k), IRA, Roth বনাম ঐতিহ্যবাহী অ্যাকাউন্ট এবং সামাজিক নিরাপত্তা শিখুন।',
        subtopics: ['401(k) ও IRA মূল বিষয়', 'ঐতিহ্যবাহী বনাম Roth', 'নিয়োগকর্তার ম্যাচিং', 'সামাজিক নিরাপত্তা', 'দীর্ঘমেয়াদী কর কৌশল'],
        sections: [
          {
            heading: 'অবসর অ্যাকাউন্ট ব্যাখ্যা',
            body: '401(k) হলো একটি নিয়োগকর্তা-স্পনসরড অবসর অ্যাকাউন্ট যা আপনাকে সরাসরি বেতন থেকে অবদান রাখতে দেয়, প্রায়ই নিয়োগকর্তার ম্যাচসহ। একটি IRA নিজে থেকেই খোলা হয়, নিয়োগকর্তার বাইরে, নিজস্ব বার্ষিক অবদান সীমাসহ। সবচেয়ে বড় ভুল হলো বিনামূল্যের টাকা ছেড়ে দেওয়া: নিয়োগকর্তা যদি একটি শতাংশ পর্যন্ত ম্যাচ করেন এবং আপনি পূর্ণ ম্যাচ পাওয়ার জন্য যথেষ্ট অবদান না রাখেন, তবে তা নিশ্চিত তাৎক্ষণিক রিটার্ন হারানো।',
          },
          {
            heading: 'ঐতিহ্যবাহী বনাম Roth',
            body: 'পার্থক্যটি হলো কখন আপনি কর দেন। ঐতিহ্যবাহী অবদান কর-পূর্ব করা হয়, এখন আপনার করযোগ্য আয় কমায়, কিন্তু অবসরে উত্তোলন সাধারণ আয় হিসেবে করযোগ্য। Roth অবদান কর-পরবর্তী করা হয়, তাই এখন আয় কমায় না, কিন্তু অবসরে যোগ্য উত্তোলন — সমস্ত প্রবৃদ্ধিসহ — সম্পূর্ণ কর-মুক্ত। Roth অ্যাকাউন্ট সাধারণত তাদের জন্য ভালো যারা পরে উচ্চতর কর বন্ধনীতে থাকার আশা করেন।',
          },
          {
            heading: 'সামাজিক নিরাপত্তা ও দীর্ঘমেয়াদী পরিকল্পনা',
            body: 'সামাজিক নিরাপত্তা একটি সরকারি প্রোগ্রাম যা বেতন কর দ্বারা অর্থায়িত হয় এবং আপনার সর্বোচ্চ ৩৫ বছরের আয়ের উপর ভিত্তি করে অবসরে আয় প্রদান করে। আপনি ৬২ বছর বয়স থেকে দাবি করতে পারেন, কিন্তু যত বেশি অপেক্ষা করবেন (৭০ বছর পর্যন্ত), সুবিধা তত বাড়ে। এটি নিয়োগকর্তার অবসর পরিকল্পনা ও ব্যক্তিগত সঞ্চয়ের পাশাপাশি তিন-পায়ের একটি — সম্পূর্ণ বেতনের বিকল্প নয়।',
          },
        ],
        quiz: [
          {
            question: 'অবসর সঞ্চয়ের সবচেয়ে বড় ভুল হিসেবে সাধারণত কী বিবেচিত হয়?',
            options: ['Roth IRA-তে অবদান রাখা', 'নিয়োগকর্তার পূর্ণ 401(k) ম্যাচ পাওয়ার জন্য যথেষ্ট অবদান না রাখা', 'খুব তাড়াতাড়ি IRA খোলা', 'আপনার বিবৃতি পর্যালোচনা করা'],
            correct: 1,
            explanation: 'নিয়োগকর্তার ম্যাচ মূলত বিনামূল্যের টাকা; পূর্ণ ম্যাচ না নেওয়া মানে নিশ্চিত রিটার্ন ছেড়ে দেওয়া।',
          },
          {
            question: 'ঐতিহ্যবাহী ও Roth অবসর অ্যাকাউন্টের মূল পার্থক্য কী?',
            options: ['Roth অ্যাকাউন্ট শুধু নিয়োগকর্তাদের জন্য', 'ঐতিহ্যবাহী অবদানের আগে করযোগ্য; Roth উত্তোলনের আগে করযোগ্য, তারপর কর-মুক্ত', 'ঐতিহ্যবাহী অ্যাকাউন্টের কোনো অবদান সীমা নেই', 'কোনো প্রকৃত পার্থক্য নেই'],
            correct: 1,
            explanation: 'ঐতিহ্যবাহী অবদান এখন করযোগ্য আয় কমায় কিন্তু উত্তোলনে করযোগ্য, আর Roth অবদান এখন করযোগ্য কিন্তু বৃদ্ধি ও উত্তোলন কর-মুক্ত।',
          },
          {
            question: 'সামাজিক নিরাপত্তা সুবিধার পরিমাণ প্রধানত কীভাবে নির্ধারিত হয়?',
            options: ['সবার জন্য একটি নির্দিষ্ট হার', 'আপনার সর্বোচ্চ ৩৫ বছরের আয়', 'স্নাতক হওয়ার সময় আপনার বয়স', 'আপনার নিয়োগকর্তার আকার'],
            correct: 1,
            explanation: 'সামাজিক নিরাপত্তা সুবিধা কর্মজীবনের সর্বোচ্চ-উপার্জনকারী ৩৫ বছর থেকে গণনা করা হয়।',
          },
          {
            question: 'কেন একজন তরুণ, ক্যারিয়ারের শুরুতে থাকা কর্মী Roth অ্যাকাউন্ট পছন্দ করতে পারেন?',
            options: ['তারা ঐতিহ্যবাহী অ্যাকাউন্ট ব্যবহার করতে পারেন না', 'তারা সম্ভবত পরে উচ্চতর কর বন্ধনীতে থাকবেন, তাই কর-মুক্ত উত্তোলন বেশি মূল্যবান', 'Roth অ্যাকাউন্টে সবার জন্য বেশি অবদান সীমা আছে', 'নিয়োগকর্তারা শুধু Roth অবদান ম্যাচ করেন'],
            correct: 1,
            explanation: 'এখন কম বন্ধনীতে কর দেওয়া, পরে সম্ভাব্য উচ্চতর বন্ধনীতে কর-মুক্ত উত্তোলন করা — এটিই ক্যারিয়ারের শুরুতে থাকা সঞ্চয়কারীদের জন্য Roth-এর মূল সুবিধা।',
          },
        ],
      },
    },
  },

  // 6 ---------------------------------------------------------------------
  {
    id: 'filing-taxes-roadmap',
    icon: 'FileText',
    translations: {
      en: {
        title: 'Filing Taxes Roadmap',
        description: 'Step-by-step guidance on brackets, deductions, forms, and filing your return.',
        subtopics: ['Tax Brackets Explained', 'Standard vs. Itemized Deductions', 'Filing Status', 'Key Tax Forms', 'Refunds & Deadlines'],
        sections: [
          {
            heading: 'How Tax Brackets Actually Work',
            body: "The U.S. uses a progressive, marginal tax system: your income is divided into brackets, and each portion is taxed at that bracket's rate — not your entire income at your top rate. If the first $11,000 is taxed at 10% and the next chunk at 12%, only the money within each range is taxed at that range's rate. This means earning a raise that pushes you into a higher bracket never reduces your take-home pay overall; only the additional income above the threshold is taxed at the new rate.",
          },
          {
            heading: 'Deductions and Credits',
            body: "Deductions reduce the income you're taxed on; credits reduce your tax bill directly, dollar for dollar, making credits generally more valuable. Most filers take the standard deduction — a flat amount set by the IRS each year — because it's simpler and often larger than itemizing individual expenses like mortgage interest or charitable donations. Itemizing only makes sense if your eligible expenses add up to more than the standard deduction.",
          },
          {
            heading: 'Filing Your Return Step by Step',
            body: "Gather your documents (W-2s, 1099s, receipts for deductions), choose your filing status (single, married filing jointly, head of household, etc.), and pick a filing method — tax software, a paid preparer, or the IRS Free File program for eligible incomes. The main form is the 1040. File by the mid-April deadline, or request an extension for more time to file (note: an extension to file is not an extension to pay what you owe). A refund means you overpaid through withholding during the year; it isn't a bonus, it's your own money coming back.",
          },
        ],
        quiz: [
          {
            question: 'How does a progressive marginal tax system actually tax your income?',
            options: ['Your entire income is taxed at your highest bracket\'s rate', 'Each portion of income is taxed only at its own bracket\'s rate', 'Everyone pays the same flat rate', 'Only income above $1 million is taxed'],
            correct: 1,
            explanation: 'Only the income within each bracket range is taxed at that bracket\'s rate — a raise never reduces your overall take-home pay.',
          },
          {
            question: 'What is the key difference between a tax deduction and a tax credit?',
            options: ['They are exactly the same thing', 'A deduction reduces taxable income; a credit reduces the tax bill directly, dollar for dollar', 'Credits are only for businesses', 'Deductions are always more valuable than credits'],
            correct: 1,
            explanation: 'A credit lowers your tax bill dollar-for-dollar, while a deduction only lowers the income that gets taxed, generally making credits more valuable.',
          },
          {
            question: 'When does itemizing deductions make more sense than taking the standard deduction?',
            options: ['Always', 'Never', 'When your eligible itemized expenses exceed the standard deduction amount', 'Only if you are self-employed'],
            correct: 2,
            explanation: 'Itemizing is only worthwhile when the sum of eligible expenses is larger than the flat standard deduction.',
          },
          {
            question: 'What does receiving a tax refund actually mean?',
            options: ['The government gave you a bonus', 'You overpaid taxes through withholding and are getting your own money back', 'You owe additional money', 'Your tax bracket decreased'],
            correct: 1,
            explanation: 'A refund simply returns money you already overpaid throughout the year via paycheck withholding.',
          },
        ],
      },
      es: {
        title: 'Guía para Declarar Impuestos',
        description: 'Guía paso a paso sobre tramos impositivos, deducciones, formularios y cómo declarar.',
        subtopics: ['Tramos Impositivos Explicados', 'Deducción Estándar vs. Detallada', 'Estado Civil Tributario', 'Formularios Clave', 'Reembolsos y Plazos'],
        sections: [
          {
            heading: 'Cómo Funcionan Realmente los Tramos Impositivos',
            body: 'Estados Unidos usa un sistema progresivo y marginal: tu ingreso se divide en tramos, y cada porción se grava a la tasa de ese tramo — no todo tu ingreso a tu tasa más alta. Si los primeros $11,000 se gravan al 10% y el siguiente tramo al 12%, solo el dinero dentro de cada rango se grava a esa tasa. Esto significa que un aumento que te lleve a un tramo más alto nunca reduce tu salario neto total; solo el ingreso adicional por encima del umbral se grava a la nueva tasa.',
          },
          {
            heading: 'Deducciones y Créditos',
            body: 'Las deducciones reducen el ingreso sobre el que pagas impuestos; los créditos reducen tu factura fiscal directamente, dólar por dólar, por lo que los créditos suelen ser más valiosos. La mayoría de los declarantes toman la deducción estándar — un monto fijo establecido por el IRS cada año — porque es más simple y a menudo mayor que detallar gastos individuales como intereses hipotecarios o donaciones caritativas.',
          },
          {
            heading: 'Cómo Declarar tu Impuesto Paso a Paso',
            body: 'Reúne tus documentos (W-2, 1099, recibos de deducciones), elige tu estado civil tributario y un método de declaración — software fiscal, un preparador pagado o el programa IRS Free File para ingresos elegibles. El formulario principal es el 1040. Declara antes de la fecha límite de mediados de abril, o solicita una prórroga (nota: una prórroga para declarar no es una prórroga para pagar lo que debes). Un reembolso significa que pagaste de más durante el año; no es un bono, es tu propio dinero regresando.',
          },
        ],
        quiz: [
          {
            question: '¿Cómo grava realmente tu ingreso un sistema impositivo progresivo y marginal?',
            options: ['Todo tu ingreso se grava a la tasa de tu tramo más alto', 'Cada porción de ingreso se grava solo a la tasa de su propio tramo', 'Todos pagan la misma tasa fija', 'Solo se grava el ingreso superior a $1 millón'],
            correct: 1,
            explanation: 'Solo el ingreso dentro de cada rango de tramo se grava a esa tasa — un aumento nunca reduce tu salario neto total.',
          },
          {
            question: '¿Cuál es la diferencia clave entre una deducción fiscal y un crédito fiscal?',
            options: ['Son exactamente lo mismo', 'Una deducción reduce el ingreso gravable; un crédito reduce la factura fiscal directamente, dólar por dólar', 'Los créditos son solo para empresas', 'Las deducciones siempre son más valiosas que los créditos'],
            correct: 1,
            explanation: 'Un crédito reduce tu factura fiscal dólar por dólar, mientras que una deducción solo reduce el ingreso gravado, por lo que los créditos suelen ser más valiosos.',
          },
          {
            question: '¿Cuándo tiene más sentido detallar deducciones que tomar la deducción estándar?',
            options: ['Siempre', 'Nunca', 'Cuando tus gastos detallados elegibles superan el monto de la deducción estándar', 'Solo si trabajas por cuenta propia'],
            correct: 2,
            explanation: 'Detallar solo vale la pena cuando la suma de gastos elegibles es mayor que la deducción estándar fija.',
          },
          {
            question: '¿Qué significa realmente recibir un reembolso de impuestos?',
            options: ['El gobierno te dio un bono', 'Pagaste de más impuestos mediante retenciones y te devuelven tu propio dinero', 'Debes dinero adicional', 'Tu tramo impositivo disminuyó'],
            correct: 1,
            explanation: 'Un reembolso simplemente devuelve dinero que ya pagaste de más durante el año a través de la retención de tu cheque.',
          },
        ],
      },
      bn: {
        title: 'কর দাখিলের রোডম্যাপ',
        description: 'কর বন্ধনী, কর্তন, ফর্ম ও আপনার রিটার্ন দাখিল সম্পর্কে ধাপে ধাপে নির্দেশনা।',
        subtopics: ['কর বন্ধনী ব্যাখ্যা', 'স্ট্যান্ডার্ড বনাম আইটেমাইজড কর্তন', 'দাখিলের অবস্থা', 'মূল কর ফর্ম', 'রিফান্ড ও সময়সীমা'],
        sections: [
          {
            heading: 'কর বন্ধনী আসলে কীভাবে কাজ করে',
            body: 'মার্কিন যুক্তরাষ্ট্র একটি প্রগ্রেসিভ, মার্জিনাল কর ব্যবস্থা ব্যবহার করে: আপনার আয় বন্ধনীতে বিভক্ত হয়, এবং প্রতিটি অংশ সেই বন্ধনীর হারে করযোগ্য — পুরো আয় সর্বোচ্চ হারে নয়। এর অর্থ হলো একটি বেতন বৃদ্ধি যা আপনাকে উচ্চতর বন্ধনীতে ঠেলে দেয় তা কখনো আপনার সামগ্রিক নিট বেতন কমায় না; শুধু সীমার উপরের অতিরিক্ত আয় নতুন হারে করযোগ্য হয়।',
          },
          {
            heading: 'কর্তন ও ক্রেডিট',
            body: 'কর্তন আপনার করযোগ্য আয় কমায়; ক্রেডিট সরাসরি আপনার কর বিল ডলারে ডলারে কমায়, তাই ক্রেডিট সাধারণত বেশি মূল্যবান। বেশিরভাগ দাখিলকারী স্ট্যান্ডার্ড কর্তন নেয় — IRS প্রতি বছর নির্ধারিত একটি নির্দিষ্ট পরিমাণ — কারণ এটি সহজ এবং প্রায়ই বন্ধকী সুদ বা দাতব্য দানের মতো পৃথক খরচ তালিকাভুক্ত করার চেয়ে বড়।',
          },
          {
            heading: 'ধাপে ধাপে আপনার রিটার্ন দাখিল',
            body: 'আপনার নথি সংগ্রহ করুন (W-2, 1099, কর্তনের রসিদ), আপনার দাখিলের অবস্থা বেছে নিন এবং একটি দাখিল পদ্ধতি বেছে নিন — কর সফটওয়্যার, একজন পেইড প্রস্তুতকারী, বা যোগ্য আয়ের জন্য IRS ফ্রি ফাইল প্রোগ্রাম। মূল ফর্মটি হলো 1040। এপ্রিলের মাঝামাঝি সময়সীমার মধ্যে দাখিল করুন, অথবা একটি এক্সটেনশনের অনুরোধ করুন। রিফান্ড মানে আপনি বছরে বেশি কর্তনের মাধ্যমে বেশি টাকা দিয়েছেন; এটি বোনাস নয়, এটি আপনার নিজের টাকা ফিরে আসা।',
          },
        ],
        quiz: [
          {
            question: 'একটি প্রগ্রেসিভ মার্জিনাল কর ব্যবস্থা আসলে আপনার আয়ের উপর কীভাবে কর ধার্য করে?',
            options: ['আপনার সম্পূর্ণ আয় সর্বোচ্চ বন্ধনীর হারে করযোগ্য হয়', 'আয়ের প্রতিটি অংশ শুধু নিজস্ব বন্ধনীর হারে করযোগ্য হয়', 'সবাই একই নির্দিষ্ট হার প্রদান করে', 'শুধু $১ মিলিয়নের বেশি আয় করযোগ্য'],
            correct: 1,
            explanation: 'শুধু প্রতিটি বন্ধনী পরিসরের মধ্যের আয় সেই বন্ধনীর হারে করযোগ্য — বেতন বৃদ্ধি কখনো সামগ্রিক নিট বেতন কমায় না।',
          },
          {
            question: 'কর কর্তন ও কর ক্রেডিটের মধ্যে মূল পার্থক্য কী?',
            options: ['তারা ঠিক একই জিনিস', 'কর্তন করযোগ্য আয় কমায়; ক্রেডিট সরাসরি কর বিল ডলারে ডলারে কমায়', 'ক্রেডিট শুধু ব্যবসার জন্য', 'কর্তন সবসময় ক্রেডিটের চেয়ে বেশি মূল্যবান'],
            correct: 1,
            explanation: 'ক্রেডিট আপনার কর বিল ডলারে ডলারে কমায়, যেখানে কর্তন শুধু করযোগ্য আয় কমায়, তাই ক্রেডিট সাধারণত বেশি মূল্যবান।',
          },
          {
            question: 'কখন স্ট্যান্ডার্ড কর্তনের চেয়ে আইটেমাইজড কর্তন বেশি অর্থবহ হয়?',
            options: ['সবসময়', 'কখনোই না', 'যখন আপনার যোগ্য আইটেমাইজড খরচ স্ট্যান্ডার্ড কর্তনের পরিমাণ ছাড়িয়ে যায়', 'শুধু আপনি স্ব-নিযুক্ত হলে'],
            correct: 2,
            explanation: 'আইটেমাইজিং শুধুমাত্র তখনই মূল্যবান যখন যোগ্য খরচের সমষ্টি নির্দিষ্ট স্ট্যান্ডার্ড কর্তনের চেয়ে বড়।',
          },
          {
            question: 'কর রিফান্ড পাওয়ার অর্থ আসলে কী?',
            options: ['সরকার আপনাকে বোনাস দিয়েছে', 'আপনি কর্তনের মাধ্যমে বেশি কর দিয়েছেন এবং আপনার নিজের টাকা ফেরত পাচ্ছেন', 'আপনি অতিরিক্ত টাকা বাকি রেখেছেন', 'আপনার কর বন্ধনী কমে গেছে'],
            correct: 1,
            explanation: 'রিফান্ড শুধু বছরে বেতন কর্তনের মাধ্যমে আপনি যে অতিরিক্ত টাকা দিয়েছেন তা ফেরত দেয়।',
          },
        ],
      },
    },
  },

  // 7 ---------------------------------------------------------------------
  {
    id: 'insurance-risk-management',
    icon: 'ShieldCheck',
    translations: {
      en: {
        title: 'Insurance & Risk Management',
        description: 'Learn how health, auto, renters, and life insurance protect your finances.',
        subtopics: ['Why Insurance Exists', 'Health Insurance Basics', 'Auto & Renters Insurance', 'Life Insurance', 'Premiums & Deductibles'],
        sections: [
          {
            heading: 'Why Insurance Exists',
            body: "Insurance is risk-pooling: many people pay a small, predictable amount (a premium) into a shared pool so that the few who experience a costly, unpredictable event (a car accident, house fire, major illness) don't face the full cost alone. It trades a small guaranteed loss for protection against a large, unlikely one. The core insight is that most people will never need to make a major claim in a given year, but nobody knows in advance who will, which is exactly why everyone shares the risk.",
          },
          {
            heading: 'Key Insurance Vocabulary',
            body: "A premium is what you pay regularly (monthly or annually) to keep coverage active. A deductible is what you pay out of pocket before insurance starts covering costs. A copay is a fixed fee for a specific service, like a doctor's visit. Generally, plans with lower premiums have higher deductibles, and vice versa — the trade-off is between predictable monthly cost and potential out-of-pocket risk if something happens. There's also an out-of-pocket maximum: the most you'll pay in a year before insurance covers 100%.",
          },
          {
            heading: 'Choosing the Right Coverage',
            body: "Renters insurance is inexpensive and protects your belongings and provides liability coverage if someone is injured in your home — many people wrongly assume a landlord's policy covers their stuff (it doesn't). Auto insurance is legally required in most states and typically includes liability, collision, and comprehensive coverage. Life insurance mainly makes sense once someone depends on your income, like a spouse or child; term life (coverage for a set period) is usually far cheaper than whole life for the same death benefit.",
          },
        ],
        quiz: [
          {
            question: 'What is the core concept behind how insurance works?',
            options: ['Guaranteeing you\'ll never lose money', 'Pooling risk so many small premiums cover a few large, unpredictable losses', 'A savings account with a different name', 'A government benefit only'],
            correct: 1,
            explanation: 'Insurance spreads risk across many premium-paying participants so the few who suffer major losses aren\'t left covering the full cost alone.',
          },
          {
            question: 'What is a deductible?',
            options: ['The monthly fee to keep a policy active', 'The amount you pay out of pocket before insurance coverage kicks in', 'A fixed fee for a doctor visit', 'The maximum insurance will ever pay'],
            correct: 1,
            explanation: 'A deductible is the amount you\'re responsible for before your insurance starts paying its share.',
          },
          {
            question: 'Does a landlord\'s insurance policy typically cover a renter\'s personal belongings?',
            options: ['Yes, always automatically', 'No, renters need their own renters insurance to cover their belongings', 'Only for items over $10,000', 'Only in certain states'],
            correct: 1,
            explanation: 'A landlord\'s policy covers the building, not a tenant\'s possessions, which is why separate renters insurance is important.',
          },
          {
            question: 'Why is term life insurance usually cheaper than whole life insurance for the same death benefit?',
            options: ['Term life only covers accidents', 'Term life covers a fixed period rather than your entire life', 'Whole life has no cash value', 'Term life is illegal in most states'],
            correct: 1,
            explanation: 'Term life provides coverage for a set number of years rather than a lifetime guarantee, which keeps premiums significantly lower.',
          },
        ],
      },
      es: {
        title: 'Seguros y Gestión de Riesgos',
        description: 'Aprende cómo los seguros de salud, auto, inquilinos y vida protegen tus finanzas.',
        subtopics: ['Por Qué Existen los Seguros', 'Fundamentos del Seguro de Salud', 'Seguro de Auto e Inquilinos', 'Seguro de Vida', 'Primas y Deducibles'],
        sections: [
          {
            heading: 'Por Qué Existen los Seguros',
            body: 'El seguro es una agrupación de riesgos: muchas personas pagan una cantidad pequeña y predecible (una prima) en un fondo compartido para que los pocos que sufren un evento costoso e impredecible (un accidente automovilístico, un incendio, una enfermedad grave) no enfrenten el costo completo solos. Se cambia una pequeña pérdida garantizada por protección contra una grande e improbable.',
          },
          {
            heading: 'Vocabulario Clave de Seguros',
            body: 'Una prima es lo que pagas regularmente para mantener activa la cobertura. Un deducible es lo que pagas de tu bolsillo antes de que el seguro comience a cubrir costos. Un copago es una tarifa fija por un servicio específico, como una visita al médico. Generalmente, los planes con primas más bajas tienen deducibles más altos, y viceversa. También existe un máximo de gastos de bolsillo: lo máximo que pagarás en un año antes de que el seguro cubra el 100%.',
          },
          {
            heading: 'Elegir la Cobertura Adecuada',
            body: 'El seguro de inquilinos es económico y protege tus pertenencias, además de brindar cobertura de responsabilidad civil — muchos asumen erróneamente que la póliza del propietario cubre sus objetos personales (no lo hace). El seguro de auto es legalmente obligatorio en la mayoría de los estados. El seguro de vida tiene sentido principalmente cuando alguien depende de tu ingreso; el seguro de vida a término suele ser mucho más barato que el de vida entera para el mismo beneficio por fallecimiento.',
          },
        ],
        quiz: [
          {
            question: '¿Cuál es el concepto central detrás de cómo funciona el seguro?',
            options: ['Garantizar que nunca perderás dinero', 'Agrupar riesgos para que muchas primas pequeñas cubran unas pocas pérdidas grandes e impredecibles', 'Una cuenta de ahorros con otro nombre', 'Solo un beneficio gubernamental'],
            correct: 1,
            explanation: 'El seguro distribuye el riesgo entre muchos participantes que pagan primas, para que los pocos que sufren grandes pérdidas no las cubran solos.',
          },
          {
            question: '¿Qué es un deducible?',
            options: ['La tarifa mensual para mantener una póliza activa', 'El monto que pagas de tu bolsillo antes de que la cobertura del seguro comience', 'Una tarifa fija por una visita al médico', 'El máximo que pagará el seguro alguna vez'],
            correct: 1,
            explanation: 'Un deducible es el monto del que eres responsable antes de que tu seguro comience a pagar su parte.',
          },
          {
            question: '¿La póliza de seguro de un propietario generalmente cubre las pertenencias personales de un inquilino?',
            options: ['Sí, siempre automáticamente', 'No, los inquilinos necesitan su propio seguro de inquilinos para cubrir sus pertenencias', 'Solo artículos de más de $10,000', 'Solo en ciertos estados'],
            correct: 1,
            explanation: 'La póliza del propietario cubre el edificio, no las pertenencias del inquilino, por eso es importante un seguro de inquilinos separado.',
          },
          {
            question: '¿Por qué el seguro de vida a término suele ser más barato que el de vida entera para el mismo beneficio por fallecimiento?',
            options: ['El seguro a término solo cubre accidentes', 'El seguro a término cubre un período fijo en lugar de toda la vida', 'El seguro de vida entera no tiene valor en efectivo', 'El seguro a término es ilegal en la mayoría de los estados'],
            correct: 1,
            explanation: 'El seguro a término ofrece cobertura por un número determinado de años en lugar de una garantía de por vida, lo que mantiene las primas mucho más bajas.',
          },
        ],
      },
      bn: {
        title: 'বীমা ও ঝুঁকি ব্যবস্থাপনা',
        description: 'স্বাস্থ্য, গাড়ি, ভাড়াটে ও জীবন বীমা কীভাবে আপনার অর্থ রক্ষা করে তা শিখুন।',
        subtopics: ['কেন বীমা বিদ্যমান', 'স্বাস্থ্য বীমার মূল বিষয়', 'গাড়ি ও ভাড়াটে বীমা', 'জীবন বীমা', 'প্রিমিয়াম ও ডিডাক্টিবল'],
        sections: [
          {
            heading: 'কেন বীমা বিদ্যমান',
            body: 'বীমা হলো ঝুঁকি-পুলিং: অনেক মানুষ একটি ছোট, পূর্বানুমেয় পরিমাণ (প্রিমিয়াম) একটি ভাগাভাগি তহবিলে প্রদান করে যাতে যারা ব্যয়বহুল, অপ্রত্যাশিত ঘটনার (গাড়ি দুর্ঘটনা, বাড়িতে আগুন, বড় অসুস্থতা) সম্মুখীন হন তারা একা পুরো খরচ বহন না করেন। এটি একটি ছোট নিশ্চিত ক্ষতির বিনিময়ে একটি বড়, অসম্ভাব্য ক্ষতির বিরুদ্ধে সুরক্ষা দেয়।',
          },
          {
            heading: 'মূল বীমা শব্দভাণ্ডার',
            body: 'প্রিমিয়াম হলো কভারেজ সক্রিয় রাখতে আপনি নিয়মিত যা প্রদান করেন। ডিডাক্টিবল হলো বীমা খরচ কভার শুরু করার আগে আপনি নিজের পকেট থেকে যা প্রদান করেন। কোপে একটি নির্দিষ্ট সেবার জন্য একটি নির্দিষ্ট ফি, যেমন ডাক্তারের ভিজিট। সাধারণত, কম প্রিমিয়ামের পরিকল্পনায় বেশি ডিডাক্টিবল থাকে, এবং বিপরীতভাবে। একটি আউট-অফ-পকেট সর্বোচ্চও রয়েছে: বীমা ১০০% কভার করার আগে আপনি এক বছরে সর্বোচ্চ যা প্রদান করবেন।',
          },
          {
            heading: 'সঠিক কভারেজ নির্বাচন',
            body: 'ভাড়াটে বীমা সস্তা এবং আপনার জিনিসপত্র রক্ষা করে ও দায় কভারেজ প্রদান করে — অনেকে ভুলভাবে ধরে নেন বাড়িওয়ালার পলিসি তাদের জিনিসপত্র কভার করে (এটি করে না)। বেশিরভাগ রাজ্যে গাড়ি বীমা আইনত বাধ্যতামূলক। জীবন বীমা প্রধানত তখনই অর্থবহ হয় যখন কেউ আপনার আয়ের উপর নির্ভরশীল; একই মৃত্যু সুবিধার জন্য টার্ম লাইফ সাধারণত হোল লাইফের চেয়ে অনেক সস্তা।',
          },
        ],
        quiz: [
          {
            question: 'বীমা কীভাবে কাজ করে তার মূল ধারণা কী?',
            options: ['নিশ্চিত করা যে আপনি কখনো টাকা হারাবেন না', 'ঝুঁকি একত্র করা যাতে অনেক ছোট প্রিমিয়াম কয়েকটি বড়, অপ্রত্যাশিত ক্ষতি কভার করে', 'ভিন্ন নামে একটি সঞ্চয় অ্যাকাউন্ট', 'শুধু একটি সরকারি সুবিধা'],
            correct: 1,
            explanation: 'বীমা অনেক প্রিমিয়াম-প্রদানকারী অংশগ্রহণকারীর মধ্যে ঝুঁকি ছড়িয়ে দেয় যাতে কয়েকজন যারা বড় ক্ষতির সম্মুখীন হন তারা একা পূর্ণ খরচ বহন না করেন।',
          },
          {
            question: 'ডিডাক্টিবল কী?',
            options: ['পলিসি সক্রিয় রাখতে মাসিক ফি', 'বীমা কভারেজ শুরু হওয়ার আগে আপনি নিজের পকেট থেকে যে পরিমাণ প্রদান করেন', 'ডাক্তারের ভিজিটের জন্য একটি নির্দিষ্ট ফি', 'বীমা কখনো সর্বোচ্চ যা প্রদান করবে'],
            correct: 1,
            explanation: 'ডিডাক্টিবল হলো সেই পরিমাণ যার জন্য আপনি দায়ী থাকেন আগে আপনার বীমা তার অংশ প্রদান শুরু করে।',
          },
          {
            question: 'বাড়িওয়ালার বীমা পলিসি কি সাধারণত ভাড়াটের ব্যক্তিগত জিনিসপত্র কভার করে?',
            options: ['হ্যাঁ, সবসময় স্বয়ংক্রিয়ভাবে', 'না, ভাড়াটেদের নিজস্ব ভাড়াটে বীমা প্রয়োজন তাদের জিনিসপত্র কভার করতে', 'শুধু $১০,০০০-এর বেশি মূল্যের জিনিস', 'শুধু নির্দিষ্ট কিছু রাজ্যে'],
            correct: 1,
            explanation: 'বাড়িওয়ালার পলিসি ভবন কভার করে, ভাড়াটের জিনিসপত্র নয়, তাই আলাদা ভাড়াটে বীমা গুরুত্বপূর্ণ।',
          },
          {
            question: 'একই মৃত্যু সুবিধার জন্য টার্ম লাইফ বীমা কেন সাধারণত হোল লাইফের চেয়ে সস্তা?',
            options: ['টার্ম লাইফ শুধু দুর্ঘটনা কভার করে', 'টার্ম লাইফ সারাজীবনের পরিবর্তে একটি নির্দিষ্ট সময়কাল কভার করে', 'হোল লাইফের কোনো নগদ মূল্য নেই', 'টার্ম লাইফ বেশিরভাগ রাজ্যে অবৈধ'],
            correct: 1,
            explanation: 'টার্ম লাইফ আজীবন গ্যারান্টির পরিবর্তে নির্দিষ্ট সংখ্যক বছরের জন্য কভারেজ প্রদান করে, যা প্রিমিয়াম উল্লেখযোগ্যভাবে কম রাখে।',
          },
        ],
      },
    },
  },

  // 8 ---------------------------------------------------------------------
  {
    id: 'consumer-rights-philanthropy',
    icon: 'Scale',
    translations: {
      en: {
        title: 'Consumer Rights & Philanthropy',
        description: 'Know your protections against fraud and how to give back responsibly.',
        subtopics: ['Consumer Protection Laws', 'Identity Theft & Fraud', 'Dispute & Return Rights', 'Charitable Giving', 'Ethical Spending'],
        sections: [
          {
            heading: 'Know Your Consumer Rights',
            body: "U.S. consumers are protected by laws like the Fair Credit Reporting Act (accurate credit reports, dispute rights), the Fair Debt Collection Practices Act (limits on how debt collectors can contact and treat you), and the Truth in Lending Act (clear disclosure of loan and credit terms). You have the right to dispute inaccurate charges and errors on your credit report for free, and the right to one free credit report per year from each major bureau at annualcreditreport.com — the only federally authorized source.",
          },
          {
            heading: 'Protecting Yourself From Fraud',
            body: "Common scams include phishing emails or texts impersonating banks or government agencies, fake tech support calls, and 'too good to be true' investment pitches promising guaranteed high returns. Legitimate organizations never ask for payment via gift cards or wire transfers, and rarely demand immediate action under threat. If you suspect identity theft, freeze your credit with all three bureaus (Equifax, Experian, TransUnion) immediately — this is free and prevents new accounts from being opened in your name.",
          },
          {
            heading: 'Giving Back Responsibly',
            body: "Before donating, verify a charity's legitimacy and how efficiently it uses funds using resources like Charity Navigator or GuideStar, which show what percentage of donations go directly to programs versus overhead and fundraising. Ethical spending also means considering where your everyday purchases go — supporting local businesses or companies with fair labor practices. Philanthropy isn't only about money: donating time or skills can be just as impactful, especially early in your financial life when disposable income is limited.",
          },
        ],
        quiz: [
          {
            question: 'What does the Fair Credit Reporting Act primarily protect?',
            options: ['Your right to a specific interest rate', 'The accuracy of your credit report and your right to dispute errors', 'Free college tuition', 'Guaranteed loan approval'],
            correct: 1,
            explanation: 'The FCRA governs how credit information is collected and reported, and guarantees your right to dispute inaccuracies.',
          },
          {
            question: 'What is the only federally authorized website for a free annual credit report?',
            options: ['creditkarma.com', 'annualcreditreport.com', 'freecreditscore.com', 'experian.com'],
            correct: 1,
            explanation: 'annualcreditreport.com is the sole site authorized by federal law to provide free annual credit reports from all three bureaus.',
          },
          {
            question: 'Which of these is a red flag for a scam?',
            options: ['A company mailing a paper statement', 'A request to pay via gift cards under urgent threat', 'A bank sending a fraud alert text you did not respond to yet', 'A charity providing a tax receipt'],
            correct: 1,
            explanation: 'Legitimate organizations never demand payment via gift cards or wire transfer under pressure — this is a classic scam tactic.',
          },
          {
            question: 'What do resources like Charity Navigator or GuideStar help you evaluate?',
            options: ['Stock market performance', 'How efficiently a charity uses donations for its programs versus overhead', 'Your personal credit score', 'Tax brackets'],
            correct: 1,
            explanation: 'These resources show what portion of a charity\'s funds go directly to its mission versus administrative and fundraising costs.',
          },
        ],
      },
      es: {
        title: 'Derechos del Consumidor y Filantropía',
        description: 'Conoce tus protecciones contra el fraude y cómo retribuir responsablemente.',
        subtopics: ['Leyes de Protección al Consumidor', 'Robo de Identidad y Fraude', 'Derechos de Disputa y Devolución', 'Donaciones Caritativas', 'Gasto Ético'],
        sections: [
          {
            heading: 'Conoce Tus Derechos del Consumidor',
            body: 'Los consumidores en EE. UU. están protegidos por leyes como la Ley de Informe Justo de Crédito (informes de crédito precisos, derechos de disputa), la Ley de Prácticas Justas de Cobro de Deudas (límites sobre cómo los cobradores pueden contactarte) y la Ley de Veracidad en los Préstamos (divulgación clara de los términos de crédito). Tienes derecho a disputar cargos inexactos gratis, y a un informe de crédito gratuito al año de cada agencia principal en annualcreditreport.com — la única fuente autorizada federalmente.',
          },
          {
            heading: 'Protegerte del Fraude',
            body: 'Las estafas comunes incluyen correos o textos de phishing que suplantan bancos o agencias gubernamentales, llamadas falsas de soporte técnico y ofertas de inversión "demasiado buenas para ser verdad" con rendimientos garantizados altos. Las organizaciones legítimas nunca piden pago mediante tarjetas de regalo o transferencias bancarias, y rara vez exigen acción inmediata bajo amenaza. Si sospechas robo de identidad, congela tu crédito con las tres agencias inmediatamente — esto es gratis.',
          },
          {
            heading: 'Retribuir Responsablemente',
            body: 'Antes de donar, verifica la legitimidad de una organización benéfica y qué tan eficientemente usa los fondos con recursos como Charity Navigator o GuideStar, que muestran qué porcentaje de las donaciones va directamente a programas versus gastos generales. El gasto ético también significa considerar a dónde va tu dinero cotidiano. La filantropía no se trata solo de dinero: donar tiempo o habilidades puede ser igual de impactante.',
          },
        ],
        quiz: [
          {
            question: '¿Qué protege principalmente la Ley de Informe Justo de Crédito?',
            options: ['Tu derecho a una tasa de interés específica', 'La precisión de tu informe de crédito y tu derecho a disputar errores', 'Matrícula universitaria gratuita', 'Aprobación garantizada de préstamos'],
            correct: 1,
            explanation: 'La FCRA rige cómo se recopila y reporta la información crediticia, y garantiza tu derecho a disputar inexactitudes.',
          },
          {
            question: '¿Cuál es el único sitio web autorizado federalmente para un informe de crédito anual gratuito?',
            options: ['creditkarma.com', 'annualcreditreport.com', 'freecreditscore.com', 'experian.com'],
            correct: 1,
            explanation: 'annualcreditreport.com es el único sitio autorizado por ley federal para proporcionar informes de crédito anuales gratuitos de las tres agencias.',
          },
          {
            question: '¿Cuál de estas es una señal de alerta de estafa?',
            options: ['Una empresa enviando un estado de cuenta en papel', 'Una solicitud de pago mediante tarjetas de regalo bajo amenaza urgente', 'Un banco enviando un texto de alerta de fraude que aún no respondiste', 'Una organización benéfica dando un recibo fiscal'],
            correct: 1,
            explanation: 'Las organizaciones legítimas nunca exigen pago mediante tarjetas de regalo o transferencia bancaria bajo presión — es una táctica clásica de estafa.',
          },
          {
            question: '¿Qué te ayudan a evaluar recursos como Charity Navigator o GuideStar?',
            options: ['El desempeño del mercado bursátil', 'Qué tan eficientemente una organización benéfica usa las donaciones para sus programas versus gastos generales', 'Tu puntaje de crédito personal', 'Los tramos impositivos'],
            correct: 1,
            explanation: 'Estos recursos muestran qué parte de los fondos de una organización benéfica va directamente a su misión versus costos administrativos.',
          },
        ],
      },
      bn: {
        title: 'ভোক্তা অধিকার ও জনহিতৈষণা',
        description: 'জালিয়াতির বিরুদ্ধে আপনার সুরক্ষা এবং দায়িত্বশীলভাবে ফিরিয়ে দেওয়ার উপায় জানুন।',
        subtopics: ['ভোক্তা সুরক্ষা আইন', 'পরিচয় চুরি ও জালিয়াতি', 'বিরোধ ও ফেরত অধিকার', 'দাতব্য দান', 'নৈতিক ব্যয়'],
        sections: [
          {
            heading: 'আপনার ভোক্তা অধিকার জানুন',
            body: 'মার্কিন ভোক্তারা ফেয়ার ক্রেডিট রিপোর্টিং অ্যাক্ট (সঠিক ক্রেডিট রিপোর্ট, বিরোধ অধিকার), ফেয়ার ডেট কালেকশন প্র্যাকটিসেস অ্যাক্ট (ঋণ আদায়কারীরা কীভাবে যোগাযোগ করতে পারে তার সীমা), এবং ট্রুথ ইন লেন্ডিং অ্যাক্টের মতো আইন দ্বারা সুরক্ষিত। আপনার বিনামূল্যে ভুল চার্জ বিরোধ করার অধিকার আছে, এবং annualcreditreport.com থেকে বছরে একটি বিনামূল্যে ক্রেডিট রিপোর্ট পাওয়ার অধিকার আছে।',
          },
          {
            heading: 'জালিয়াতি থেকে নিজেকে রক্ষা করা',
            body: 'সাধারণ প্রতারণার মধ্যে রয়েছে ব্যাংক বা সরকারি সংস্থার ছদ্মবেশে ফিশিং ইমেইল বা টেক্সট, ভুয়া টেক সাপোর্ট কল, এবং "সত্য হতে খুব ভালো" বিনিয়োগ প্রস্তাব যা নিশ্চিত উচ্চ রিটার্নের প্রতিশ্রুতি দেয়। বৈধ প্রতিষ্ঠানগুলো কখনো গিফট কার্ড বা ওয়্যার ট্রান্সফারের মাধ্যমে অর্থ প্রদান চায় না। পরিচয় চুরির সন্দেহ হলে অবিলম্বে তিনটি ব্যুরোর সাথে আপনার ক্রেডিট ফ্রিজ করুন — এটি বিনামূল্যে।',
          },
          {
            heading: 'দায়িত্বশীলভাবে ফিরিয়ে দেওয়া',
            body: 'দান করার আগে, Charity Navigator বা GuideStar-এর মতো সম্পদ ব্যবহার করে একটি দাতব্য প্রতিষ্ঠানের বৈধতা এবং তহবিল কতটা দক্ষতার সাথে ব্যবহার করা হয় তা যাচাই করুন। নৈতিক ব্যয়ের অর্থ হলো আপনার প্রতিদিনের কেনাকাটা কোথায় যায় তাও বিবেচনা করা — স্থানীয় ব্যবসা বা ন্যায্য শ্রম অনুশীলনসহ কোম্পানিকে সমর্থন করা। জনহিতৈষণা শুধু অর্থ নয়: সময় বা দক্ষতা দান করাও সমান প্রভাবশালী হতে পারে।',
          },
        ],
        quiz: [
          {
            question: 'ফেয়ার ক্রেডিট রিপোর্টিং অ্যাক্ট প্রধানত কী সুরক্ষা দেয়?',
            options: ['একটি নির্দিষ্ট সুদের হারের আপনার অধিকার', 'আপনার ক্রেডিট রিপোর্টের নির্ভুলতা ও ভুল বিরোধ করার অধিকার', 'বিনামূল্যে কলেজ শিক্ষা', 'নিশ্চিত ঋণ অনুমোদন'],
            correct: 1,
            explanation: 'FCRA কীভাবে ক্রেডিট তথ্য সংগ্রহ ও রিপোর্ট করা হয় তা নিয়ন্ত্রণ করে এবং ভুল বিরোধ করার অধিকার নিশ্চিত করে।',
          },
          {
            question: 'বিনামূল্যে বার্ষিক ক্রেডিট রিপোর্টের জন্য একমাত্র ফেডারেলভাবে অনুমোদিত ওয়েবসাইট কোনটি?',
            options: ['creditkarma.com', 'annualcreditreport.com', 'freecreditscore.com', 'experian.com'],
            correct: 1,
            explanation: 'annualcreditreport.com হলো ফেডারেল আইন দ্বারা অনুমোদিত একমাত্র সাইট যা তিনটি ব্যুরো থেকে বিনামূল্যে বার্ষিক ক্রেডিট রিপোর্ট প্রদান করে।',
          },
          {
            question: 'নিচের কোনটি প্রতারণার একটি সতর্কতা চিহ্ন?',
            options: ['একটি কোম্পানি কাগজের বিবৃতি পাঠাচ্ছে', 'জরুরি হুমকির অধীনে গিফট কার্ডের মাধ্যমে পেমেন্টের অনুরোধ', 'একটি ব্যাংক জালিয়াতি সতর্কতা টেক্সট পাঠিয়েছে যার আপনি এখনো উত্তর দেননি', 'একটি দাতব্য প্রতিষ্ঠান কর রসিদ প্রদান করছে'],
            correct: 1,
            explanation: 'বৈধ প্রতিষ্ঠানগুলো কখনো চাপের মধ্যে গিফট কার্ড বা ওয়্যার ট্রান্সফারের মাধ্যমে পেমেন্ট দাবি করে না — এটি একটি ক্লাসিক প্রতারণা কৌশল।',
          },
          {
            question: 'Charity Navigator বা GuideStar-এর মতো সম্পদ আপনাকে কী মূল্যায়ন করতে সাহায্য করে?',
            options: ['শেয়ার বাজারের কার্যক্ষমতা', 'একটি দাতব্য প্রতিষ্ঠান তার প্রোগ্রামের জন্য দান কতটা দক্ষতার সাথে ব্যবহার করে', 'আপনার ব্যক্তিগত ক্রেডিট স্কোর', 'কর বন্ধনী'],
            correct: 1,
            explanation: 'এই সম্পদগুলো দেখায় একটি দাতব্য প্রতিষ্ঠানের তহবিলের কোন অংশ সরাসরি তার লক্ষ্যে যায় বনাম প্রশাসনিক খরচে।',
          },
        ],
      },
    },
  },

  // 9 ---------------------------------------------------------------------
  {
    id: 'medical-finances',
    icon: 'HeartPulse',
    translations: {
      en: {
        title: 'Medical Finances',
        description: 'Navigate health insurance terms, HSAs/FSAs, surprise billing, and medical debt.',
        subtopics: ['Health Insurance Terms', 'HSA vs. FSA', 'The No Surprises Act', 'Medical Debt', 'Negotiating Medical Bills'],
        sections: [
          {
            heading: 'Decoding Health Insurance',
            body: "Beyond premiums, deductibles, and copays, health plans use coinsurance — after you meet your deductible, you and the insurer split remaining costs by a percentage (e.g., you pay 20%, insurer pays 80%) until you hit your out-of-pocket maximum. In-network providers have negotiated lower rates with your insurer; out-of-network care can cost dramatically more or not be covered at all. Always confirm a provider is in-network before a non-emergency procedure — a single out-of-network specialist during an in-network visit is a common source of surprise bills.",
          },
          {
            heading: 'HSA vs. FSA',
            body: "A Health Savings Account (HSA) is available only with a high-deductible health plan; contributions are pre-tax, grow tax-free, and can be withdrawn tax-free for medical expenses — and unlike an FSA, HSA funds roll over indefinitely and can even be invested. A Flexible Spending Account (FSA) is offered with more plan types, is also pre-tax, but typically must be spent within the plan year or a short grace period, or the money is forfeited ('use it or lose it'). If you qualify for an HSA, it's often considered a stealth retirement account because of its triple tax advantage.",
          },
          {
            heading: 'The No Surprises Act & Managing Medical Debt',
            body: "The No Surprises Act (effective 2022) protects patients from most surprise out-of-network bills for emergency care and for out-of-network providers working at in-network facilities — you generally can't be charged more than your in-network cost-sharing amount in these cases. If you receive a medical bill you believe is wrong or excessive, you can request an itemized bill, dispute errors, and negotiate directly with the billing department — hospitals often have financial assistance programs, and many will accept reduced lump-sum payments. Medical debt under $500 is also excluded from credit reports as of recent credit bureau policy changes.",
          },
        ],
        quiz: [
          {
            question: 'What does coinsurance typically mean in a health insurance plan?',
            options: ['A fixed dollar fee for every visit', 'A percentage split of costs between you and the insurer after the deductible is met', 'The total premium you pay annually', 'A discount for using an HSA'],
            correct: 1,
            explanation: 'Coinsurance is the percentage split of costs (e.g., 20/80) that applies after your deductible is met, up to your out-of-pocket maximum.',
          },
          {
            question: 'What is a key advantage of an HSA over an FSA?',
            options: ['HSAs require a high-deductible plan and always expire funds yearly', 'HSA funds roll over indefinitely and can be invested, unlike most FSAs', 'FSAs offer better tax advantages', 'HSAs are only for people over 65'],
            correct: 1,
            explanation: 'Unlike FSA funds, which are typically "use it or lose it," HSA balances carry over year to year and can even be invested for growth.',
          },
          {
            question: 'What does the No Surprises Act primarily protect against?',
            options: ['All medical bills of any kind', 'Most surprise out-of-network bills during emergency care or at in-network facilities', 'Rising insurance premiums', 'Prescription drug costs'],
            correct: 1,
            explanation: 'The law targets specific surprise billing scenarios, like an out-of-network anesthesiologist at an in-network hospital, limiting what patients can be charged.',
          },
          {
            question: 'What is one effective step when facing a medical bill you believe is incorrect or unaffordable?',
            options: ['Ignore it and hope it goes away', 'Request an itemized bill and negotiate directly with the billing department', 'Immediately declare bankruptcy', 'Pay it in full without question to protect your credit'],
            correct: 1,
            explanation: 'Requesting an itemized bill can reveal errors, and many hospitals offer financial assistance or will negotiate a reduced payment.',
          },
        ],
      },
      es: {
        title: 'Finanzas Médicas',
        description: 'Comprende los términos de seguro médico, HSA/FSA, facturación sorpresa y deuda médica.',
        subtopics: ['Términos de Seguro Médico', 'HSA vs. FSA', 'La Ley de No Sorpresas', 'Deuda Médica', 'Negociar Facturas Médicas'],
        sections: [
          {
            heading: 'Descifrando el Seguro Médico',
            body: 'Más allá de primas, deducibles y copagos, los planes de salud usan coseguro — después de alcanzar tu deducible, tú y la aseguradora dividen los costos restantes por un porcentaje (por ejemplo, tú pagas 20%, la aseguradora 80%) hasta llegar a tu máximo de gastos de bolsillo. Los proveedores dentro de la red han negociado tarifas más bajas; la atención fuera de la red puede costar drásticamente más. Siempre confirma que un proveedor esté dentro de la red antes de un procedimiento no urgente.',
          },
          {
            heading: 'HSA vs. FSA',
            body: 'Una Cuenta de Ahorros de Salud (HSA) solo está disponible con un plan de deducible alto; los aportes son antes de impuestos, crecen libres de impuestos, y se pueden retirar libres de impuestos para gastos médicos — a diferencia de una FSA, los fondos de HSA se acumulan indefinidamente y pueden invertirse. Una Cuenta de Gastos Flexibles (FSA) también es antes de impuestos, pero típicamente debe gastarse dentro del año del plan o se pierde el dinero.',
          },
          {
            heading: 'La Ley de No Sorpresas y Manejo de Deuda Médica',
            body: 'La Ley de No Sorpresas (vigente desde 2022) protege a los pacientes de la mayoría de las facturas sorpresa fuera de la red para atención de emergencia y proveedores fuera de la red que trabajan en instalaciones dentro de la red. Si recibes una factura médica que crees incorrecta, puedes solicitar una factura detallada, disputar errores y negociar directamente con el departamento de facturación — los hospitales a menudo tienen programas de asistencia financiera.',
          },
        ],
        quiz: [
          {
            question: '¿Qué significa típicamente el coseguro en un plan de seguro médico?',
            options: ['Una tarifa fija en dólares por cada visita', 'Una división porcentual de costos entre tú y la aseguradora después de alcanzar el deducible', 'La prima total que pagas anualmente', 'Un descuento por usar una HSA'],
            correct: 1,
            explanation: 'El coseguro es la división porcentual de costos (por ejemplo, 20/80) que aplica después de alcanzar tu deducible, hasta tu máximo de gastos de bolsillo.',
          },
          {
            question: '¿Cuál es una ventaja clave de una HSA sobre una FSA?',
            options: ['Las HSA requieren un plan de deducible alto y siempre pierden los fondos anualmente', 'Los fondos de HSA se acumulan indefinidamente y se pueden invertir, a diferencia de la mayoría de las FSA', 'Las FSA ofrecen mejores ventajas fiscales', 'Las HSA son solo para personas mayores de 65 años'],
            correct: 1,
            explanation: 'A diferencia de los fondos de FSA, que típicamente se pierden si no se usan, los saldos de HSA se transfieren de año en año y pueden invertirse.',
          },
          {
            question: '¿Contra qué protege principalmente la Ley de No Sorpresas?',
            options: ['Todas las facturas médicas de cualquier tipo', 'La mayoría de las facturas sorpresa fuera de la red durante atención de emergencia o en instalaciones dentro de la red', 'El aumento de las primas de seguro', 'Los costos de medicamentos recetados'],
            correct: 1,
            explanation: 'La ley se enfoca en escenarios específicos de facturación sorpresa, limitando lo que se puede cobrar a los pacientes.',
          },
          {
            question: '¿Cuál es un paso efectivo al enfrentar una factura médica que crees incorrecta o inasequible?',
            options: ['Ignorarla y esperar que desaparezca', 'Solicitar una factura detallada y negociar directamente con el departamento de facturación', 'Declararte en bancarrota inmediatamente', 'Pagarla en su totalidad sin cuestionarla para proteger tu crédito'],
            correct: 1,
            explanation: 'Solicitar una factura detallada puede revelar errores, y muchos hospitales ofrecen asistencia financiera o negocian un pago reducido.',
          },
        ],
      },
      bn: {
        title: 'চিকিৎসা অর্থব্যবস্থা',
        description: 'স্বাস্থ্য বীমার শর্তাবলী, HSA/FSA, বিস্ময় বিল ও চিকিৎসা ঋণ বুঝুন।',
        subtopics: ['স্বাস্থ্য বীমার শর্তাবলী', 'HSA বনাম FSA', 'নো সারপ্রাইজেস অ্যাক্ট', 'চিকিৎসা ঋণ', 'চিকিৎসা বিল নিয়ে দরকষাকষি'],
        sections: [
          {
            heading: 'স্বাস্থ্য বীমা বোঝা',
            body: 'প্রিমিয়াম, ডিডাক্টিবল ও কোপে ছাড়াও, স্বাস্থ্য পরিকল্পনাগুলো কোইনস্যুরেন্স ব্যবহার করে — ডিডাক্টিবল পূরণ হওয়ার পর, আপনি ও বীমাকারী একটি শতাংশ অনুযায়ী বাকি খরচ ভাগ করেন (যেমন, আপনি ২০%, বীমাকারী ৮০%) যতক্ষণ না আপনি আউট-অফ-পকেট সর্বোচ্চে পৌঁছান। ইন-নেটওয়ার্ক প্রদানকারীরা আপনার বীমাকারীর সাথে কম হার আলোচনা করেছেন; আউট-অফ-নেটওয়ার্ক যত্ন অনেক বেশি খরচ করতে পারে।',
          },
          {
            heading: 'HSA বনাম FSA',
            body: 'একটি হেলথ সেভিংস অ্যাকাউন্ট (HSA) শুধুমাত্র উচ্চ-ডিডাক্টিবল স্বাস্থ্য পরিকল্পনার সাথে উপলব্ধ; অবদান কর-পূর্ব, কর-মুক্ত বৃদ্ধি পায়, এবং চিকিৎসা খরচের জন্য কর-মুক্ত উত্তোলন করা যায় — FSA-এর বিপরীতে, HSA তহবিল অনির্দিষ্টকালের জন্য গড়িয়ে যায় এবং এমনকি বিনিয়োগও করা যায়। একটি ফ্লেক্সিবল স্পেন্ডিং অ্যাকাউন্ট (FSA) সাধারণত পরিকল্পনা বছরের মধ্যে ব্যয় করতে হয়, নাহলে টাকা বাজেয়াপ্ত হয়।',
          },
          {
            heading: 'নো সারপ্রাইজেস অ্যাক্ট ও চিকিৎসা ঋণ ব্যবস্থাপনা',
            body: 'নো সারপ্রাইজেস অ্যাক্ট (২০২২ থেকে কার্যকর) জরুরি সেবা এবং ইন-নেটওয়ার্ক সুবিধায় কর্মরত আউট-অফ-নেটওয়ার্ক প্রদানকারীদের জন্য বেশিরভাগ বিস্ময় বিল থেকে রোগীদের রক্ষা করে। যদি আপনি এমন একটি চিকিৎসা বিল পান যা আপনি ভুল বা অতিরিক্ত মনে করেন, আপনি একটি বিস্তারিত বিলের অনুরোধ করতে পারেন, ভুল বিরোধ করতে পারেন এবং বিলিং বিভাগের সাথে সরাসরি দরকষাকষি করতে পারেন — হাসপাতালগুলোর প্রায়ই আর্থিক সহায়তা কর্মসূচি থাকে।',
          },
        ],
        quiz: [
          {
            question: 'স্বাস্থ্য বীমা পরিকল্পনায় কোইনস্যুরেন্স সাধারণত কী বোঝায়?',
            options: ['প্রতিটি ভিজিটের জন্য একটি নির্দিষ্ট ডলার ফি', 'ডিডাক্টিবল পূরণ হওয়ার পর আপনার ও বীমাকারীর মধ্যে খরচের একটি শতাংশ বিভাজন', 'আপনি বার্ষিক যে মোট প্রিমিয়াম প্রদান করেন', 'HSA ব্যবহারের জন্য একটি ছাড়'],
            correct: 1,
            explanation: 'কোইনস্যুরেন্স হলো খরচের শতাংশ বিভাজন (যেমন, ২০/৮০) যা ডিডাক্টিবল পূরণ হওয়ার পর প্রযোজ্য হয়, আপনার আউট-অফ-পকেট সর্বোচ্চ পর্যন্ত।',
          },
          {
            question: 'FSA-এর তুলনায় HSA-এর একটি মূল সুবিধা কী?',
            options: ['HSA-এর জন্য উচ্চ-ডিডাক্টিবল পরিকল্পনা প্রয়োজন এবং সবসময় বার্ষিক তহবিল হারায়', 'HSA তহবিল অনির্দিষ্টকালের জন্য গড়িয়ে যায় এবং বিনিয়োগ করা যায়, বেশিরভাগ FSA-এর বিপরীতে', 'FSA ভালো কর সুবিধা দেয়', 'HSA শুধু ৬৫ বছরের বেশি বয়সীদের জন্য'],
            correct: 1,
            explanation: 'FSA তহবিলের বিপরীতে, যা সাধারণত ব্যবহার না করলে হারিয়ে যায়, HSA ব্যালেন্স বছর থেকে বছর গড়িয়ে যায় এবং এমনকি বিনিয়োগও করা যায়।',
          },
          {
            question: 'নো সারপ্রাইজেস অ্যাক্ট প্রধানত কীসের বিরুদ্ধে সুরক্ষা দেয়?',
            options: ['যেকোনো ধরনের সব চিকিৎসা বিল', 'জরুরি সেবা বা ইন-নেটওয়ার্ক সুবিধায় বেশিরভাগ বিস্ময় আউট-অফ-নেটওয়ার্ক বিল', 'বাড়তে থাকা বীমা প্রিমিয়াম', 'প্রেসক্রিপশন ওষুধের খরচ'],
            correct: 1,
            explanation: 'আইনটি নির্দিষ্ট বিস্ময় বিলিং পরিস্থিতি লক্ষ্য করে, রোগীদের কাছ থেকে কী চার্জ করা যায় তা সীমিত করে।',
          },
          {
            question: 'একটি চিকিৎসা বিল যা আপনি ভুল বা বহন অসাধ্য মনে করেন তার মুখোমুখি হলে একটি কার্যকর পদক্ষেপ কী?',
            options: ['এটি উপেক্ষা করুন এবং আশা করুন এটি চলে যাবে', 'একটি বিস্তারিত বিলের অনুরোধ করুন এবং বিলিং বিভাগের সাথে সরাসরি দরকষাকষি করুন', 'অবিলম্বে দেউলিয়া ঘোষণা করুন', 'ক্রেডিট রক্ষা করতে প্রশ্ন ছাড়াই সম্পূর্ণ পরিশোধ করুন'],
            correct: 1,
            explanation: 'একটি বিস্তারিত বিলের অনুরোধ ভুল প্রকাশ করতে পারে, এবং অনেক হাসপাতাল আর্থিক সহায়তা প্রদান করে বা কমানো পেমেন্টের জন্য দরকষাকষি করে।',
          },
        ],
      },
    },
  },
]

export function getModule(id) {
  return curriculum.find((m) => m.id === id)
}

export function getModuleContent(moduleData, lang) {
  return moduleData.translations[lang] || moduleData.translations.en
}
