// Static curriculum data: 9 modules, each with lesson content and a knowledge-check quiz.

export const curriculum = [
  {
    id: 'personal-finance-fundamentals',
    icon: 'Wallet',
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

  {
    id: 'job-finance-usa-taxes',
    icon: 'Briefcase',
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
        explanation: 'A W-2 employer withholds taxes automatically, while a 1099 contractor is responsible for calculating and paying their own taxes, often quarterly.',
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

  {
    id: 'investing-basics',
    icon: 'TrendingUp',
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
        options: ['Younger investors pay lower taxes automatically', 'Compound interest has more time to work', 'Stock prices are always lower for young people', "It doesn't actually make a difference"],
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
        options: ['Inflation entirely', "One investment's poor performance sinking your whole portfolio", 'Having to pay taxes on gains', 'Market hours changing'],
        correct: 1,
        explanation: 'Spreading investments across many assets means no single bad performer can wipe out your overall portfolio.',
      },
    ],
  },

  {
    id: 'debt-credit-mastery',
    icon: 'CreditCard',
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

  {
    id: 'retirement-planning-taxes',
    icon: 'PiggyBank',
    title: 'Retirement Planning & Taxes',
    description: "Learn 401(k)s, IRAs, Roth vs. traditional accounts, and Social Security.",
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
        explanation: "An employer match is essentially free money; not claiming the full match means giving up a guaranteed return.",
      },
      {
        question: 'What is the key difference between a Traditional and a Roth retirement account?',
        options: ['Roth accounts are only for employers', 'Traditional is taxed pre-contribution; Roth is taxed pre-withdrawal, then tax-free', 'Traditional accounts have no contribution limits', 'There is no real difference'],
        correct: 1,
        explanation: 'Traditional contributions reduce taxable income now but are taxed on withdrawal, while Roth contributions are taxed now but grow and withdraw tax-free.',
      },
      {
        question: 'How is a Social Security benefit amount primarily determined?',
        options: ['A flat rate for everyone', 'Your highest 35 years of earnings', 'Your age when you graduated', "Your employer's size"],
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

  {
    id: 'filing-taxes-roadmap',
    icon: 'FileText',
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
        options: ["Your entire income is taxed at your highest bracket's rate", "Each portion of income is taxed only at its own bracket's rate", 'Everyone pays the same flat rate', 'Only income above $1 million is taxed'],
        correct: 1,
        explanation: "Only the income within each bracket range is taxed at that bracket's rate — a raise never reduces your overall take-home pay.",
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

  {
    id: 'insurance-risk-management',
    icon: 'ShieldCheck',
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
        options: ["Guaranteeing you'll never lose money", 'Pooling risk so many small premiums cover a few large, unpredictable losses', 'A savings account with a different name', 'A government benefit only'],
        correct: 1,
        explanation: "Insurance spreads risk across many premium-paying participants so the few who suffer major losses aren't left covering the full cost alone.",
      },
      {
        question: 'What is a deductible?',
        options: ['The monthly fee to keep a policy active', 'The amount you pay out of pocket before insurance coverage kicks in', 'A fixed fee for a doctor visit', 'The maximum insurance will ever pay'],
        correct: 1,
        explanation: "A deductible is the amount you're responsible for before your insurance starts paying its share.",
      },
      {
        question: "Does a landlord's insurance policy typically cover a renter's personal belongings?",
        options: ['Yes, always automatically', 'No, renters need their own renters insurance to cover their belongings', 'Only for items over $10,000', 'Only in certain states'],
        correct: 1,
        explanation: "A landlord's policy covers the building, not a tenant's possessions, which is why separate renters insurance is important.",
      },
      {
        question: 'Why is term life insurance usually cheaper than whole life insurance for the same death benefit?',
        options: ['Term life only covers accidents', 'Term life covers a fixed period rather than your entire life', 'Whole life has no cash value', 'Term life is illegal in most states'],
        correct: 1,
        explanation: 'Term life provides coverage for a set number of years rather than a lifetime guarantee, which keeps premiums significantly lower.',
      },
    ],
  },

  {
    id: 'consumer-rights-philanthropy',
    icon: 'Scale',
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
        explanation: "These resources show what portion of a charity's funds go directly to its mission versus administrative and fundraising costs.",
      },
    ],
  },

  {
    id: 'medical-finances',
    icon: 'HeartPulse',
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
]

export function getModule(id) {
  return curriculum.find((m) => m.id === id)
}
