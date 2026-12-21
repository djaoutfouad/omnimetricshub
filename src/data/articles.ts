import { ArticleItem } from '../types';

export const ARTICLE_CATEGORY_BADGE_CLASSES: Record<string, string> = {
  PAYMENTS: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  PRICING: 'bg-blue-50 text-blue-800 border border-blue-200',
  MARKETING: 'bg-rose-50 text-rose-800 border border-rose-200',
  FINANCE: 'bg-amber-50 text-amber-800 border border-amber-200',
  FREELANCE: 'bg-indigo-50 text-indigo-800 border border-indigo-200',
  INVESTING: 'bg-teal-50 text-teal-800 border border-teal-200',
  'E-COMMERCE': 'bg-cyan-50 text-cyan-800 border border-cyan-200',
  PAYROLL: 'bg-purple-50 text-purple-800 border border-purple-200',
};

const RAW_ARTICLES_DATA: ArticleItem[] = [
  {
    id: 'article-1',
    slug: 'payment-gateway-fees-breakdown',
    title: 'How Payment Processing Fees Work: Stripe vs. PayPal & Gross-Up Math',
    category: 'PAYMENTS',
    readTime: '',
    snippet: 'Every card payment accepted online passes through acquiring processors and card networks that deduct interchange, assessment, and gateway fees before funds settle into your bank account. Learn the gross-up formula to protect your margins.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYMENTS,
    heroImageUrl: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Online card payment checkout terminal representing merchant processing fees and settlement math',
    relatedToolIds: ['calc-fees', 'calc-margin', 'calc-freelance'],
    relatedArticleSlugs: ['payment-gateway-fees-compared', 'margin-vs-markup-guide'],
    faqs: [
      {
        q: 'Why does passing on payment processing fees require a special formula?',
        a: 'Because payment processors charge a percentage of the total transaction amount charged to the customer, not just the original invoice amount. If you simply add 2.9% to a $1,000 invoice ($1,029), the fee is charged on $1,029, leaving you short. The gross-up formula accounts for this circular calculation.',
      },
      {
        q: 'Are payment gateway fees tax-deductible for businesses?',
        a: 'In most jurisdictions, merchant processing fees, gateway charges, and interchange surcharges are legitimate ordinary business expenses that reduce your taxable net income. Consult a tax professional regarding your local reporting requirements.',
      },
    ],
    sections: [
      {
        heading: '1. The Anatomy of Modern Card Processing Fees',
        content: 'When a customer checks out on your digital storefront or settles an invoice online, three distinct entities claim a portion of the transaction value (estimates vary by card type, region, and merchant agreement):\n• Card Issuing Bank: Collects the interchange fee (commonly around 1.5% – 2.5% in the US based on card type, rewards tier, and consumer vs. corporate classification; regulated regions such as the EEA/UK have lower consumer caps).\n• Card Networks (Visa, Mastercard, Amex, Discover): Collect network assessment and brand fees (often roughly 0.13% – 0.15%; exact schedules vary by network).\n• Payment Gateway / Aggregator (Stripe, PayPal, Adyen, Square): Packages the technology, compliance, fraud prevention, and merchant account into a simplified, blended rate structure.',
      },
      {
        heading: '2. Standard Schedule Comparison (Domestic Rates)',
        content: 'Here is how standard published US domestic online transaction rates compare across two major tier-1 payment gateways for typical transaction sizes (illustrative examples in USD; check each provider\'s official pricing page for current schedules):',
        table: {
          headers: ['Transaction Tier', 'Stripe Standard (2.9% + $0.30)', 'PayPal Standard (3.49% + $0.49)', 'Difference (Merchant Savings)'],
          rows: [
            ['$25 Micro-sale', '$1.03 (Net: $23.97)', '$1.36 (Net: $23.64)', '+$0.33 saved on Stripe'],
            ['$100 Retail Order', '$3.20 (Net: $96.80)', '$3.98 (Net: $96.02)', '+$0.78 saved on Stripe'],
            ['$500 Consulting Invoice', '$14.80 (Net: $485.20)', '$17.94 (Net: $482.06)', '+$3.14 saved on Stripe'],
            ['$1,000 High-Ticket Sale', '$29.30 (Net: $970.70)', '$35.39 (Net: $964.61)', '+$6.09 saved on Stripe'],
          ],
        },
      },
      {
        heading: '3. Grossing Up: The Reverse Invoice Gross-Up Formula',
        content: 'A frequent challenge for agencies, contractors, and merchants is: "How much must I charge so that after payment fees are deducted, I receive my exact target net amount?"\n\nIf you simply add 2.9% to a $1,000 invoice ($1,029.00), the processor deducts 2.9% from the new $1,029.00 total ($29.84) plus $0.30 = $30.14, leaving you with only $998.86. Instead, you must use the mathematical gross-up formula:',
        formula: 'Required Invoice Amount = (Desired Net Payout + Fixed Fee) / (1 - (Percentage Rate / 100))',
      },
      {
        heading: '4. Step-by-Step Mathematical Walkthrough',
        content: 'Suppose you wish to receive an exact net sum of $750.00 via standard US Stripe (2.9% + $0.30, worked example in USD):\n\nStep 1: Identify variables: Target = $750.00, Fixed Fee = $0.30, Rate = 0.029\nStep 2: Add numerator: $750.00 + $0.30 = $750.30\nStep 3: Calculate denominator: 1 - 0.029 = 0.971\nStep 4: Divide: $750.30 / 0.971 = $772.71\n\nVerification Check:\nStripe fee on $772.71 = ($772.71 × 0.029) + $0.30 = $22.41 + $0.30 = $22.71.\nNet Payout to Merchant = $772.71 - $22.71 = $750.00 exactly.',
        bulletPoints: [
          'Specify gross-up payment terms in consulting contracts or enterprise sales agreements when clients pay via credit card (where permitted by local surcharge rules).',
          'For international clients, factor in cross-border assessment fees (often around 1.0% – 1.5%, though exact fees vary by processor).',
          'Encourage ACH direct debit or bank wire transfers for large transactions (e.g., above $2,000) to keep processing costs predictable.',
        ],
      },
    ],
  },
  {
    id: 'article-2',
    slug: 'margin-vs-markup-guide',
    title: 'Margin vs. Markup: The Comprehensive Guide to Pricing for Profit',
    category: 'PRICING',
    readTime: '',
    snippet: 'Margin and markup both describe profitability, but are calculated from completely different baselines. Mixing them up causes major pricing errors that erode business cash flow and unit economics.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PRICING,
    heroImageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Financial spreadsheets and calculator illustrating retail profit margin and product markup calculations',
    relatedToolIds: ['calc-margin', 'calc-breakeven', 'calc-landed-cost'],
    relatedArticleSlugs: ['how-to-price-a-product', 'how-to-calculate-break-even'],
    faqs: [
      {
        q: 'Can profit margin ever exceed 100%?',
        a: 'No. Gross profit margin is calculated as (Profit / Revenue) × 100. Because profit cannot exceed the total selling price (unless costs were negative), gross margin is mathematically capped at 100%. Markup, however, can easily exceed 100%, 500%, or 1,000%.',
      },
      {
        q: 'What is keystone pricing in retail?',
        a: 'Keystone pricing is a traditional retail pricing strategy where merchandise is priced at exactly 100% markup over wholesale cost (Cost × 2), resulting in an exact 50% gross profit margin.',
      },
    ],
    sections: [
      {
        heading: '1. The Fundamental Mathematical Difference',
        content: 'While profit margin and markup utilize the exact same absolute dollar profit figure, they evaluate that profit against different baselines:\n• Markup is the percentage added on top of your product cost.\n• Margin is the percentage of the final retail selling price retained as gross profit.',
      },
      {
        heading: '2. The Core Mathematical Formulas',
        content: 'Memorize these foundational formulas to avoid under-pricing inventory:',
        formula: 'Profit Margin (%) = ((Selling Price - Cost) / Selling Price) × 100\nMarkup Percentage (%) = ((Selling Price - Cost) / Cost) × 100\nTarget Selling Price = Cost / (1 - (Target Margin % / 100))',
      },
      {
        heading: '3. Margin vs. Markup Conversion Table',
        content: 'Use this quick reference lookup table when setting retail pricing strategies:',
        table: {
          headers: ['Desired Profit Margin (%)', 'Required Markup (%)', 'Pricing Multiplier', 'Example ($50 Cost Item)'],
          rows: [
            ['20.0% Margin', '25.0% Markup', '1.25x Cost', 'Sells for $62.50 ($12.50 profit)'],
            ['33.3% Margin', '50.0% Markup', '1.50x Cost', 'Sells for $75.00 ($25.00 profit)'],
            ['40.0% Margin', '66.7% Markup', '1.67x Cost', 'Sells for $83.33 ($33.33 profit)'],
            ['50.0% Margin', '100.0% Markup (Keystone)', '2.00x Cost', 'Sells for $100.00 ($50.00 profit)'],
            ['60.0% Margin', '150.0% Markup', '2.50x Cost', 'Sells for $125.00 ($75.00 profit)'],
            ['75.0% Margin', '300.0% Markup', '4.00x Cost', 'Sells for $200.00 ($150.00 profit)'],
          ],
        },
      },
      {
        heading: '4. The Classic 50% "Margin Trap"',
        content: 'The most frequent mistake made by new e-commerce store owners is wanting a 50% profit margin and multiplying product cost by 1.5. If a candle costs $36 to make and is sold for $54, your markup is 50%, but your actual margin is only 33.3% ($18 profit / $54 revenue). To attain a true 50% margin, you must double the cost to $72.\n\nWorked example in USD.',
        bulletPoints: [
          'Keystone pricing in retail refers to a 100% markup (Cost × 2), yielding an exact 50% gross profit margin.',
          'Typical gross margins vary widely by industry and business model: digital products and SaaS often sustain 70%–85%+ margins, while physical consumer goods commonly fall around 40%–60% (estimates vary by category).',
          'Factor in variable selling costs such as payment gateway fees (often around 2.9%–3.5%) and return allowances (which vary by category) on top of baseline product costs.',
        ],
      },
    ],
  },
  {
    id: 'article-3',
    slug: 'how-to-calculate-roas',
    title: 'How to Calculate ROAS: Understanding Return on Ad Spend & Break-Even ROAS',
    category: 'MARKETING',
    readTime: '',
    snippet: 'Learn how to calculate Return on Ad Spend (ROAS), find your campaign Break-Even ROAS threshold, and measure true bottom-line profitability after product COGS and fulfillment expenses.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
    heroImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Digital marketing analytics dashboard showing advertising revenue and Return on Ad Spend metrics',
    relatedToolIds: ['calc-roas', 'calc-cr-cpa', 'calc-ltv'],
    relatedArticleSlugs: ['what-is-a-good-roas', 'customer-ltv-guide'],
    faqs: [
      {
        q: 'Is a 3.0x ROAS always profitable?',
        a: 'Not necessarily. If your product cost of goods sold (COGS) and fulfillment represent 75% of retail price (a 25% gross margin), your Break-Even ROAS is 1 / 0.25 = 4.0x. In that case, a 3.0x ROAS produces a net cash loss.',
      },
      {
        q: 'What is the difference between ROAS and MER (Marketing Efficiency Ratio)?',
        a: 'ROAS measures platform-attributed ad revenue divided by ad spend on that specific platform. MER (or Blended ROAS) measures total store-wide revenue divided by total paid ad spend across all channels, capturing organic brand lift and cross-channel conversions.',
      },
    ],
    sections: [
      {
        heading: '1. What is ROAS and Why Does it Matter?',
        content: 'Return on Ad Spend (ROAS) is a primary digital marketing metric that tracks gross revenue generated for every dollar spent on paid advertising campaigns (Meta Ads, Google Ads, TikTok Ads, Amazon PPC). It indicates the top-line conversion efficiency of your creative and targeting assets.',
      },
      {
        heading: '2. The ROAS Formula & Break-Even ROAS',
        content: 'Top-line ROAS is calculated by dividing attributed advertising revenue by total ad spend. However, determining whether a campaign is actually profitable requires calculating your Break-Even ROAS threshold based on your product gross margin:',
        formula: 'ROAS Multiplier = Attributed Revenue / Total Ad Spend\nROAS Percentage (%) = (Attributed Revenue / Total Ad Spend) × 100\nBreak-Even ROAS = 1 / (Gross Profit Margin % / 100)',
      },
      {
        heading: '3. Margin vs. Break-Even ROAS Benchmark Table',
        content: 'Here is the mathematical minimum Return on Ad Spend (ROAS) required to avoid losing money across illustrative gross margin profiles:',
        table: {
          headers: ['Product Gross Margin (%)', 'Cost of Goods Sold (COGS)', 'Break-Even ROAS Required', 'Outcome at 2.5x ROAS'],
          rows: [
            ['30% Gross Margin', '70% COGS', '3.33x ROAS', 'Net Loss (-$0.25 per $1 spent)'],
            ['40% Gross Margin', '60% COGS', '2.50x ROAS', 'Exact Break-Even ($0.00 profit)'],
            ['50% Gross Margin', '50% COGS', '2.00x ROAS', 'Profitable (+$0.25 profit per $1 spent)'],
            ['60% Gross Margin', '40% COGS', '1.67x ROAS', 'Profitable (+$0.50 profit per $1 spent)'],
            ['80% Gross Margin (Digital)', '20% COGS', '1.25x ROAS', 'Highly Profitable (+$1.00 profit per $1 spent)'],
          ],
        },
      },
      {
        heading: '4. True Net Profit After Product COGS',
        content: 'To find true bottom-line campaign profit, you must subtract both advertising spend and product manufacturing costs (COGS) from attributed revenue:\n\nExample (in USD):\n• Ad Spend: $2,000\n• Revenue Generated: $8,000 (4.0x ROAS)\n• Product COGS (40%): $3,200\n• True Net Profit = $8,000 - $2,000 - $3,200 = $2,800.\n• True Campaign ROI = ($2,800 / $5,200 total costs) × 100 = 53.8%.',
        bulletPoints: [
          'Never evaluate advertising performance on top-line ROAS alone without verifying your product gross margin.',
          'Track blended Marketing Efficiency Ratio (MER = Total Store Revenue / Total Ad Spend) to capture cross-channel organic lift.',
          'Consider customer lifetime value (LTV): brands with high repeat purchase rates can often sustain lower first-order ROAS.',
        ],
      },
    ],
  },
  {
    id: 'article-4',
    slug: 'how-to-calculate-break-even',
    title: 'How to Calculate Your Business Break-Even Point in Units and Revenue',
    category: 'FINANCE',
    readTime: '',
    snippet: 'Determine the operational milestone where total business revenues equal total operating overhead and variable expenses. Master unit contribution margins and safety buffer planning.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
    heroImageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Business growth chart and financial planning documents illustrating break-even point analysis',
    relatedToolIds: ['calc-breakeven', 'calc-margin', 'calc-roas'],
    relatedArticleSlugs: ['margin-vs-markup-guide', 'how-to-calculate-roas'],
    faqs: [
      {
        q: 'What happens to the break-even point if variable costs rise?',
        a: 'When variable costs rise (such as supplier price hikes or shipping surcharges), unit contribution margin drops. As a result, the business must sell more units and generate higher revenue to cover the same fixed overhead.',
      },
      {
        q: 'How should businesses account for one-time capital expenses in break-even analysis?',
        a: 'One-time capital investments (like machinery or office buildouts) should be amortized or depreciated across their useful operating lifespan and included as monthly depreciation in fixed overhead.',
      },
    ],
    sections: [
      {
        heading: '1. What is Break-Even Analysis?',
        content: 'Break-even analysis identifies the exact operating threshold where total business revenue equals total expenses (both fixed overhead and variable costs). At this point, net operating profit is zero. Every unit sold past the break-even milestone contributes directly to pre-tax profit.',
      },
      {
        heading: '2. Understanding Fixed vs. Variable Costs',
        content: 'Before performing break-even math, categorize all business expenses cleanly:\n• Fixed Costs: Expenses that do not change regardless of production volume (office rent, base salaries, software subscriptions, liability insurance).\n• Variable Costs: Expenses incurred directly with each individual unit produced and shipped (raw materials, packaging, transaction processing fees, per-unit fulfillment freight).',
      },
      {
        heading: '3. The Core Break-Even Formulas',
        content: 'Unit contribution margin is the selling price minus the variable cost per unit. Dividing total fixed costs by this unit contribution margin gives your break-even unit volume:',
        formula: 'Unit Contribution Margin = Selling Price - Variable Cost per Unit\nContribution Margin Ratio (%) = (Unit Contribution Margin / Selling Price) × 100\nBreak-Even Units = Total Fixed Costs / Unit Contribution Margin\nBreak-Even Revenue = Break-Even Units × Selling Price',
      },
      {
        heading: '4. Practical Step-by-Step Example',
        content: 'Suppose an online retail business has $4,000.00 in monthly fixed overhead (warehouse lease, marketing tools, software). It sells a product for $50.00 with $20.00 in variable production and packaging costs (worked example in USD):\n\n1. Unit Contribution Margin = $50.00 - $20.00 = $30.00 per unit.\n2. Contribution Margin Ratio = ($30.00 / $50.00) × 100 = 60.0%.\n3. Exact Break-Even Units = $4,000.00 / $30.00 = 133.33 units (exact break-even revenue: $6,666.67). Since you cannot sell a fraction of a unit, round up to 134 whole units per month.\n4. Revenue at 134 Units = 134 units × $50.00 = $6,700.00 per month (yielding $20.00 in operating profit after $4,000.00 fixed costs and $2,680.00 variable costs).',
        bulletPoints: [
          'Always round physical break-even unit targets up to the nearest whole integer so fixed costs are fully covered.',
          'Build a safety buffer (often 20% to 30%, depending on seasonality and demand stability) into monthly sales targets.',
          'Lower your break-even hurdle by converting fixed overhead into variable costs where possible.',
        ],
      },
    ],
  },
  {
    id: 'article-5',
    slug: 'freelancer-pricing-formula',
    title: 'The Freelancer\'s Pricing Formula: Setting Sustainable Hourly & Daily Rates',
    category: 'FREELANCE',
    readTime: '',
    snippet: 'Salaried employees switching to freelancing frequently underprice themselves by dividing annual salary by 2,080 hours. Learn how factoring non-billable overhead, self-employment taxes, and health coverage stabilizes cash flow.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FREELANCE,
    heroImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Independent consultants working on laptops to plan freelance billing rates and annual overhead',
    relatedToolIds: ['calc-freelance', 'calc-fees', 'calc-salary'],
    relatedArticleSlugs: ['payment-gateway-fees-breakdown', 'salary-to-hourly-and-take-home-pay'],
    faqs: [
      {
        q: 'Why should freelancers quote day or weekly rates instead of hourly?',
        a: 'Hourly billing penalizes speed and efficiency: as you become faster and more skilled, you bill fewer hours for the same valuable outcome. Day and project-based pricing align incentives around value delivered rather than time spent.',
      },
      {
        q: 'How much should freelancers set aside for taxes?',
        a: 'In the United States, freelancers commonly set aside roughly 25% to 35% of gross income (estimates vary by income bracket, filing status, deductions, and state) to cover self-employment tax (15.3% FICA) plus federal and state income taxes. In other countries, local self-employment tax schedules apply.',
      },
    ],
    sections: [
      {
        heading: '1. Why Standard Salaried Hourly Math Fails',
        content: 'When an employee earning $75,000/year decides to freelance, they frequently divide $75,000 by 2,080 salaried hours (40 hrs/week × 52 weeks) to arrive at $36/hour. Charging $36/hour as a freelancer results in severe financial deficit because solopreneurs must fund their own taxes, health insurance, paid vacation, and business overheads.',
      },
      {
        heading: '2. Accounting for Hidden Solopreneur Overhead',
        content: 'A sustainable freelance rate must factor in four critical cost layers (illustrative US ranges; actual figures vary widely by country, tax bracket, and personal circumstances):',
        table: {
          headers: ['Expense Category', 'Illustrative Annual Cost (USD)', 'Typical Share of Gross Income (Estimates Vary)', 'Why It Matters'],
          rows: [
            ['Self-Employment & Income Tax', '$20,000 – $35,000', '25% – 35%', 'Covers federal, state, and FICA/SE taxes'],
            ['Healthcare & Disability', '$6,000 – $12,000', '8% – 12%', 'Zero employer healthcare subsidies'],
            ['Software, Gear & Office', '$4,000 – $8,000', '5% – 8%', 'Design tools, web hosting, equipment, accounting'],
            ['Unpaid Time Off & Sickness', 'Equivalent to 4 – 6 weeks', '8% – 12%', 'Must be pre-funded across billable weeks'],
          ],
        },
      },
      {
        heading: '3. The 1,000 Billable Hours Planning Rule',
        content: 'Full-time consultants often spend only about 50% to 60% of their weekly working hours on billable client work (estimates vary by specialty and sales pipeline). The remainder is devoted to business development, proposals, invoicing, administrative tasks, and ongoing learning. As a practical planning baseline, many full-time freelancers budget around 1,000 billable hours per year (roughly 20–25 billable hrs/week across 46 active weeks).',
        formula: 'Minimum Hourly Rate = (Target Take-Home + Taxes & Health + Overheads & Buffer) / 1,000 Billable Hours',
      },
      {
        heading: '4. Sample Worked Calculation',
        content: 'Suppose you desire a comfortable $70,000 net take-home salary (worked example in USD):\n\n1. Target Take-Home: $70,000\n2. Estimated Taxes & Healthcare: $20,000\n3. Software, Hardware & Accounting: $10,000\nTotal Required Gross Revenue = $100,000 per year.\n\nMinimum Hourly Rate: $100,000 / 1,000 hours = $100.00 / hour.\nStandard Day Rate (8 hours): $800.00 / day.\nWeekly Rate (25 billable hrs): $2,500.00 / week.',
        bulletPoints: [
          'Quote project or value-based fixed fees derived from your daily rate baseline.',
          'Require an upfront deposit (commonly 30%–50%) before commencing work on any milestone.',
          'Review your rates annually to reflect inflation, overhead changes, and deepened expertise.',
        ],
      },
    ],
  },
  {
    id: 'article-6',
    slug: 'customer-ltv-guide',
    title: 'Understanding Customer LTV & The 3:1 LTV:CAC Ratio',
    category: 'MARKETING',
    readTime: '',
    snippet: 'Customer LTV is the core metric for subscription and e-commerce growth. Learn how to calculate Profit LTV and benchmark Customer Acquisition Cost (CAC) for sustainable scaling.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
    heroImageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Business strategy team reviewing customer retention curves and LTV to CAC benchmarks',
    relatedToolIds: ['calc-ltv', 'calc-roas', 'calc-cr-cpa'],
    relatedArticleSlugs: ['how-to-calculate-roas', 'margin-vs-markup-guide'],
    faqs: [
      {
        q: 'Why should CAC be benchmarked against Profit LTV instead of Revenue LTV?',
        a: 'Revenue LTV ignores the cost of delivering goods or services. If your gross margin is 40%, spending $100 to acquire a customer with $120 in revenue LTV results in a significant net cash loss ($120 × 0.40 = $48 gross profit vs. $100 CAC).',
      },
      {
        q: 'What is payback period and how does it relate to LTV?',
        a: 'Payback period is the number of months required for gross profit from a customer to equal the CAC spent to acquire them. In high-growth SaaS, many operators target a CAC payback period under 12 months, though targets vary by funding and retention profile.',
      },
    ],
    sections: [
      {
        heading: '1. What is Customer LTV?',
        content: 'LTV = Lifetime Value. Customer LTV measures the total gross revenue and net profit an individual customer account generates throughout the duration of their relationship with your business. It serves as the foundation for setting sustainable marketing acquisition budgets.',
      },
      {
        heading: '2. The Core LTV Formula',
        content: 'To calculate Customer LTV accurately, combine Average Order Value (AOV), annual purchase frequency, customer lifespan in years, and your gross profit margin percentage:',
        formula: 'Annual Customer Revenue = Average Order Value (AOV) × Annual Purchase Frequency\nGross LTV = Annual Customer Revenue × Customer Lifespan (Years)\nNet Profit LTV = Gross LTV × (Gross Profit Margin % / 100)\nRecommended Max CAC (3:1 Target) = Net Profit LTV / 3',
      },
      {
        heading: '3. The LTV:CAC Ratio Benchmark Table',
        content: 'Comparing Profit LTV against Customer Acquisition Cost (CAC) provides immediate insight into unit economics health (indicative ranges; ideal thresholds vary by industry and payback horizon):',
        table: {
          headers: ['LTV : CAC Ratio', 'Business Health Status', 'Strategic Interpretation', 'Recommended Action'],
          rows: [
            ['Below 1:1', 'Critical Cash Drain', 'Losing money on every acquired customer', 'Pause paid acquisition; fix retention and pricing'],
            ['1:1 to 2:1', 'Fragile Economics', 'Minimal contribution after acquisition costs', 'Lower CAC, raise AOV, or improve gross margin'],
            ['2:1 to 3:1', 'Developing Viability', 'Profitable unit economics, but tighter buffer for overhead', 'Optimize funnel conversion and repeat purchase rate'],
            ['3:1 to 4:1', 'Healthy Target Benchmark', 'Balanced, sustainable growth engine for most models', 'Maintain acquisition efficiency while scaling steadily'],
            ['4:1 to 5:1', 'Strong Efficiency', 'High return per acquired customer with room to expand', 'Test higher-volume channels while monitoring payback'],
            ['Above 5:1', 'Potentially Under-Invested', 'Growth may be constrained by under-spending on acquisition', 'Carefully increase marketing budget to capture market share'],
          ],
        },
      },
      {
        heading: '4. Practical Example & Strategies to Lift LTV',
        content: 'Worked example (in USD): An e-commerce brand has an AOV of $60.00, purchase frequency of 4 orders/year, average customer retention lifespan of 3 years, and 60% gross profit margin:\n\n• Annual Revenue = $60 × 4 = $240/year\n• Gross LTV = $240 × 3 = $720\n• Net Profit LTV = $720 × 0.60 = $432\n• Maximum Sustainable CAC (3:1) = $432 / 3 = $144.00.',
        bulletPoints: [
          'Always benchmark CAC against Profit LTV rather than Gross Revenue LTV.',
          'In widely cited research by Bain & Company (Frederick Reichheld), a 5% improvement in customer retention was associated with 25% to 95% higher profits—though actual impact varies substantially by industry and cost structure.',
          'Deploy post-purchase email flows, subscription options, and loyalty incentives to lift repeat purchase frequency.',
        ],
      },
    ],
  },
  {
    id: 'article-7',
    slug: 'compound-interest-explained',
    title: 'How Compound Interest Works: Mathematical Projections & Wealth Building',
    category: 'INVESTING',
    readTime: '',
    snippet: 'Explore the mathematics of compound interest and recurring monthly contributions. Discover how exponential compounding accelerates wealth creation over multi-year investment horizons.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.INVESTING,
    heroImageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Upward financial market chart illustrating long-term compound interest portfolio growth',
    relatedToolIds: ['calc-compound', 'calc-loan-emi'],
    relatedArticleSlugs: ['understanding-loan-amortization-emi'],
    faqs: [
      {
        q: 'What is the difference between APR and APY?',
        a: 'APR (Annual Percentage Rate) reflects the simple annualized interest rate without compounding. APY (Annual Percentage Yield) reflects the true annual return accounting for the compounding frequency (daily, monthly, quarterly) within the year.',
      },
      {
        q: 'Does compound interest factor in inflation?',
        a: 'Standard nominal compound interest projections do not deduct inflation. To estimate real purchasing power growth, subtract your expected annual inflation rate (estimates vary by economy and period) from your nominal return rate.',
      },
    ],
    sections: [
      {
        heading: '1. The Power of Exponential Compounding',
        content: 'Compound interest represents interest earned on both the initial principal investment and on all accumulated interest from prior periods. Unlike simple interest, which grows linearly, compound interest produces an exponential growth curve where interest earnings eventually exceed the principal deposits themselves.',
      },
      {
        heading: '2. The Future Value Annuity Formula',
        content: 'The combined future value formula projects growth for an initial lump-sum deposit combined with ongoing end-of-month recurring contributions compounded monthly:',
        formula: 'Future Value (FV) = P × (1 + r/n)^(n×t) + PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]\n\nWhere:\n• P = Initial Principal Deposit\n• PMT = Monthly Recurring Contribution\n• r = Annual Return Rate (decimal)\n• n = Compounding Frequency per Year (12 for monthly)\n• t = Investment Time Horizon in Years',
      },
      {
        heading: '3. Wealth Growth Projection Table ($5,000 Start + $300/mo at 8% Compounded Monthly)',
        content: 'Computed directly from the monthly-compounding formula above (end-of-month contributions, illustrative 8% nominal annual rate in USD):',
        table: {
          headers: ['Time Horizon', 'Total Principal Deposited', 'Total Compound Interest Earned', 'Final Portfolio Balance', 'Interest Share (%)'],
          rows: [
            ['5 Years', '$23,000.00', '$6,492.29', '$29,492.29', '22.0% from interest'],
            ['10 Years', '$41,000.00', '$24,982.01', '$65,982.01', '37.9% from interest'],
            ['15 Years', '$59,000.00', '$61,346.07', '$120,346.07', '51.0% from interest'],
            ['20 Years', '$77,000.00', '$124,340.14', '$201,340.14', '61.8% from interest'],
            ['25 Years', '$95,000.00', '$227,008.80', '$322,008.80', '70.5% from interest'],
          ],
        },
      },
      {
        heading: '4. The Rule of 72 & Key Principles',
        content: 'The Rule of 72 is a quick mental math approximation: divide 72 by your expected annual rate of return to estimate how many years it takes for a lump sum to double. At an 8.0% annual return, a lump sum doubles in roughly 72 / 8 = 9 years.',
        bulletPoints: [
          'Starting early is vastly more impactful than waiting to invest larger sums later due to exponential compounding curves.',
          'Automate recurring monthly contributions on paycheck day to practice disciplined dollar-cost averaging.',
          'Reinvest all dividends and capital distributions to avoid interrupting the compounding engine.',
        ],
      },
    ],
  },
  {
    id: 'article-8',
    slug: 'understanding-loan-amortization-emi',
    title: 'Understanding Loan Amortization: How Monthly EMI, Principal Reduction, and Interest Schedules Work',
    category: 'FINANCE',
    readTime: '',
    snippet: 'Demystify loan amortization math. Understand how Equated Monthly Installments (EMI) allocate payments between interest and principal over time, and how extra payments save thousands in borrowing costs.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
    heroImageUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Desk calculator and loan schedule paperwork illustrating monthly EMI amortization math',
    relatedToolIds: ['calc-loan-emi', 'calc-compound'],
    relatedArticleSlugs: ['compound-interest-explained', 'how-to-calculate-break-even'],
    faqs: [
      {
        q: 'Why is early loan amortization heavily weighted toward interest?',
        a: 'Monthly interest is calculated on the remaining outstanding principal balance. In the early years of a loan, the principal balance is at its highest, meaning the required interest payment is large. As principal is gradually paid down, interest charges decrease and principal reduction accelerates.',
      },
      {
        q: 'How much interest does one extra annual payment save on a 30-year mortgage?',
        a: 'Making one additional monthly payment per year (or paying 1/12th extra toward principal each month) can often shorten a 30-year fixed loan by roughly 4 to 6 years and save tens of thousands in lifetime interest, though exact savings vary with your interest rate, loan size, and prepayment terms.',
      },
    ],
    sections: [
      {
        heading: '1. What is an Amortized Loan?',
        content: 'An amortized loan is a debt financing arrangement where the borrower repays the obligation through equal periodic installments (Equated Monthly Installments or EMIs). Each fixed payment consists of two components: interest charged on the remaining principal balance, and principal repayment that reduces the outstanding loan balance.',
      },
      {
        heading: '2. The Mathematical EMI Formula',
        content: 'The standard formula for calculating the periodic monthly payment on a fixed-rate loan is derived from the present value of an ordinary annuity:',
        formula: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]\n\nWhere:\n• P = Loan Principal Amount\n• r = Monthly Interest Rate (Annual Rate / 12 / 100)\n• n = Total Number of Monthly Payments (Loan Term in Years × 12)',
      },
      {
        heading: '3. Amortization Schedule Shift Across Time ($250,000 Loan at 6.5% for 30 Years)',
        content: 'Observe how the proportion of principal and interest shifts over the exact amortization schedule ($1,580.17 monthly EMI, worked example in USD):',
        table: {
          headers: ['Year Milestone', 'Monthly Payment', 'Principal Portion', 'Interest Portion', 'Remaining Principal Balance'],
          rows: [
            ['Year 1 (Month 1)', '$1,580.17', '$226.00 (14.3%)', '$1,354.17 (85.7%)', '$249,774.00'],
            ['Year 5 (Month 60)', '$1,580.17', '$310.84 (19.7%)', '$1,269.33 (80.3%)', '$234,027.44'],
            ['Year 15 (Month 180)', '$1,580.17', '$594.38 (37.6%)', '$985.79 (62.4%)', '$181,397.85'],
            ['Year 20 (Month 233 — Crossover)', '$1,580.17', '$791.42 (50.1%)', '$788.75 (49.9%)', '$144,824.47'],
            ['Year 29 (Month 348)', '$1,580.17', '$1,473.01 (93.2%)', '$107.16 (6.8%)', '$18,310.96'],
          ],
        },
      },
      {
        heading: '4. Strategic Rules for Debt Management',
        content: 'Because interest charges dominate the early years of an amortization schedule, making extra principal prepayments early in the loan lifecycle delivers the largest interest reduction.',
        bulletPoints: [
          'Verify with your lender that extra monthly payments are explicitly applied directly toward principal rather than future scheduled interest.',
          'Compare total interest costs across loan terms: a 15-year fixed loan often carries a lower interest rate and can reduce total lifetime interest by over 50%–60% compared to a 30-year schedule (exact savings vary by rate).',
          'Always factor in closing costs, lender origination fees, property taxes, and insurance when evaluating true borrowing cost.',
        ],
      },
    ],
  },
  {
    id: 'article-9',
    slug: 'landed-cost-and-tariffs-guide',
    title: 'Understanding Total Landed Cost: How Import Tariffs, Ocean Freight, and Packaging Impact Product Margins',
    category: 'E-COMMERCE',
    readTime: '',
    snippet: 'Manufacturing FOB cost is only the beginning. Discover how customs duties, port drayage, ocean freight, cargo insurance, and packaging fees determine true unit profitability for e-commerce imports.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES['E-COMMERCE'],
    heroImageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Warehouse logistics shelves and cargo inventory illustrating import landed cost calculations',
    relatedToolIds: ['calc-landed-cost', 'calc-margin', 'calc-breakeven'],
    relatedArticleSlugs: ['how-to-price-a-product', 'margin-vs-markup-guide'],
    faqs: [
      {
        q: 'What does FOB mean in international shipping?',
        a: 'FOB stands for "Free On Board." It means the supplier pays to manufacture the goods and load them onto the transport vessel at the port of origin. Once loaded, the buyer assumes all financial liability and costs for freight, insurance, tariffs, and customs clearance.',
      },
      {
        q: 'Are import tariffs calculated on shipping costs or only the product value?',
        a: 'In the United States, customs tariffs are generally assessed on the FOB commercial invoice value (cost of goods). In the European Union and United Kingdom (CIF valuation), duties and VAT are assessed on the combined Cost, Insurance, and Freight total.',
      },
    ],
    sections: [
      {
        heading: '1. Why Unit FOB Cost is Deceptive',
        content: 'When sourcing manufactured goods overseas, factories typically quote an FOB (Free On Board) unit cost. Sourcing a product for $10.00 FOB from a supplier does not mean your true unit cost is $10.00. Failing to account for freight forwarding, customs duties, port handling, and domestic warehousing will quickly turn projected profits into operational losses.',
      },
      {
        heading: '2. The Total Landed Cost Equation',
        content: 'Total landed cost represents the complete, all-inclusive expense of manufacturing an item, transporting it internationally, clearing customs, and delivering it to your fulfillment warehouse ready for sale:',
        formula: 'Total Landed Cost = FOB Manufacturing + Per-Unit Shipping + Customs Tariffs + Cargo Insurance + Per-Unit Packaging & Handling\n\nTariff Amount ($) = FOB Cost × (Tariff Rate % / 100)\nTrue Gross Margin (%) = ((Selling Price - Total Landed Cost) / Selling Price) × 100',
      },
      {
        heading: '3. Landed Cost Breakdown Example (1,000 Units Production Run)',
        content: 'Here is an illustrative cost allocation in USD for a $12.00 FOB consumer product imported via ocean container freight (example rates only; check official tariff schedules and carrier quotes):',
        table: {
          headers: ['Cost Element', 'Total Batch Expense', 'Per-Unit Cost', 'Percentage of Total Landed Cost'],
          rows: [
            ['FOB Manufacturing Cost', '$12,000.00', '$12.00', '63.2%'],
            ['Ocean Freight Forwarding & Drayage', '$3,500.00', '$3.50', '18.4%'],
            ['Customs Import Tariffs (15% HTS Duty Example)', '$1,800.00', '$1.80', '9.5%'],
            ['Marine Cargo Insurance (2% Example)', '$240.00', '$0.24', '1.3%'],
            ['Custom Retail Packaging & Inserts', '$1,450.00', '$1.45', '7.6%'],
            ['Total Landed Cost', '$18,990.00', '$18.99', '100.0%'],
          ],
        },
      },
      {
        heading: '4. Critical Sourcing and Pricing Rules',
        content: 'In this example, the true landed cost is $18.99—nearly 58% higher than the initial $12.00 FOB quote. Pricing the item at $24.00 expecting a 50% margin would actually yield a dangerously thin 20.8% gross margin ($5.01 gross profit).',
        bulletPoints: [
          'Always verify the exact Harmonized Tariff Schedule (HTS / HS code) with your customs authority or a licensed customs broker before finalizing purchase orders.',
          'Consolidate sea freight shipments into Full Container Loads (FCL) where volume allows to reduce per-unit freight costs compared to LCL.',
          'Recalculate landed costs whenever fuel surcharges, tariffs, or ocean freight quotes change.',
        ],
      },
    ],
  },
  {
    id: 'article-10',
    slug: 'late-payment-interest-and-commercial-debt',
    title: 'Late Payment Interest & Statutory Compensation on Overdue Commercial Invoices',
    category: 'FINANCE',
    readTime: '',
    snippet: 'Late B2B invoice payments drain agency and contractor cash flow. Learn how UK and EU statutory interest rules, simple daily interest math, and fixed recovery fees protect your business.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
    heroImageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Commercial invoice paperwork and pen representing B2B late payment interest and debt recovery rules',
    relatedToolIds: ['calc-late-interest', 'calc-freelance', 'calc-fees'],
    relatedArticleSlugs: ['net-30-payment-terms-explained', 'freelancer-pricing-formula'],
    faqs: [
      {
        q: 'How do UK and EU statutory commercial late-payment rules differ?',
        a: 'In the United Kingdom, the Late Payment of Commercial Debts (Interest) Act 1998 sets statutory interest at the Bank of England base rate plus 8.0% per annum, alongside three fixed recovery compensation tiers (£40 for debts under £1,000, £70 for £1,000–£9,999.99, and £100 for £10,000 or more). Across the European Union, Directive 2011/7/EU entitles B2B creditors to statutory interest at the European Central Bank (or national central bank) reference rate plus at least 8 percentage points, plus a minimum fixed compensation sum of €40 per overdue invoice (plus reasonable recovery costs exceeding €40).',
      },
      {
        q: 'Can statutory commercial late payment interest be charged to consumer clients (B2C)?',
        a: 'No. Both the UK Late Payment of Commercial Debts (Interest) Act 1998 and the EU Late Payment Directive 2011/7/EU apply only to commercial transactions between businesses or with public authorities. Late charges on consumer (B2C) contracts in the UK and EU are restricted by consumer protection and unfair contract terms legislation and must be fair, proportionate, and explicitly agreed before purchase.',
      },
    ],
    sections: [
      {
        heading: '1. Commercial Payment Delinquency: UK vs. EU Statutory Frameworks',
        content: 'Late-paying corporate clients force small businesses, digital agencies, and independent contractors to act as interest-free credit lines. Both the United Kingdom and the European Union provide statutory remedies for overdue B2B invoices, though their fixed-fee rules differ:\n• United Kingdom — Late Payment of Commercial Debts (Interest) Act 1998: Entitles businesses to claim statutory interest at the Bank of England base rate + 8.0% per annum, plus tiered fixed debt recovery compensation of £40 (under £1,000), £70 (£1,000 to £9,999.99), or £100 (£10,000 or more).\n• European Union — Late Payment Directive 2011/7/EU: Entitles B2B creditors to statutory interest at the applicable central bank reference rate + at least 8 percentage points, plus a minimum fixed compensation sum of €40 per overdue invoice (along with reasonable additional recovery costs). Member states may set higher protections in national law—always check current official central bank rates.',
      },
      {
        heading: '2. Simple Daily Interest Math',
        content: 'Commercial late payment interest is calculated daily based on the overdue invoice principal balance, the agreed or statutory annual interest rate, and the exact number of calendar days past the net payment due date:',
        formula: 'Daily Interest Rate = Annual Interest Rate (%) / 365\nTotal Interest Accrued = Overdue Invoice Amount × (Daily Interest Rate / 100) × Days Overdue\nTotal Debt Owed = Overdue Invoice Amount + Total Interest Accrued + Fixed Compensation Fee',
      },
      {
        heading: '3. UK Statutory Fixed Recovery Compensation Tiers (Worked Examples at 12.80% p.a.)',
        content: 'Under the UK Late Payment of Commercial Debts (Interest) Act 1998, creditors may claim tiered fixed recovery fees per overdue B2B invoice in GBP. Every example below is calculated consistently at an illustrative statutory rate of 12.80% per annum (e.g., 4.80% Bank of England base rate + 8.0%; check the official Bank of England reference rate for the active 6-month statutory period):',
        table: {
          headers: ['UK Overdue Invoice Tier (GBP)', 'UK Statutory Compensation Fee', 'Illustrative Annual Rate (Base + 8%)', 'Worked Example at 12.80% p.a.', 'Total Debt Owed'],
          rows: [
            ['Under £1,000', '£40.00 fixed', '12.80% p.a. (example)', '£600 invoice 45 days late: £40.00 fee + £9.47 interest', '£649.47'],
            ['£1,000 to £9,999.99', '£70.00 fixed', '12.80% p.a. (example)', '£5,000 invoice 60 days late: £70.00 fee + £105.21 interest', '£5,175.21'],
            ['£10,000 or more', '£100.00 fixed', '12.80% p.a. (example)', '£25,000 invoice 30 days late: £100.00 fee + £263.01 interest', '£25,363.01'],
          ],
        },
      },
      {
        heading: '4. Best Practices for Enforcing Invoicing Terms',
        content: 'To maintain healthy accounts receivable and discourage late payments across UK, EU, and international B2B contracts:',
        bulletPoints: [
          'Clearly state payment terms (e.g., "Net 14 Days" or "Net 30 Days") and the exact calendar due date prominently on every invoice header and agreement.',
          'Reference the applicable contractual or statutory late-payment framework in your B2B terms of business before issuing work.',
          'Send polite payment reminders before the due date, on the due date, and at 7 and 14 days overdue before issuing a formal statutory interest notice.',
        ],
      },
    ],
  },
  {
    id: 'article-11',
    slug: 'salary-to-hourly-and-take-home-pay',
    title: 'Gross vs. Net Pay: Understanding Effective Tax Rates, Paycheck Withholdings, and Hourly Conversion',
    category: 'PAYROLL',
    readTime: '',
    snippet: 'Translate annual gross salary into actual take-home paycheck earnings. Understand federal/state income tax brackets, FICA/social security withholdings, and how hourly wages compare to annual compensation.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYROLL,
    heroImageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Personal finance budget and savings imagery illustrating gross salary to net take-home paycheck math',
    relatedToolIds: ['calc-salary', 'calc-freelance', 'calc-compound'],
    relatedArticleSlugs: ['freelancer-pricing-formula', 'compound-interest-explained'],
    faqs: [
      {
        q: 'What is the difference between marginal tax rate and effective tax rate?',
        a: 'Your marginal tax rate is the highest bracket applied to your last dollar of income. Your effective tax rate is the actual percentage of total income paid in taxes (Total Tax Paid / Total Gross Income), which is always lower than your marginal rate due to progressive brackets and deductions.',
      },
      {
        q: 'How many work hours are in a standard salaried year?',
        a: 'A standard full-time salaried year is calculated as 40 hours/week × 52 weeks = 2,080 working hours.',
      },
    ],
    sections: [
      {
        heading: '1. Why Gross Salary Does Not Match Take-Home Cash',
        content: 'When accepting an employment offer or planning a personal budget, evaluating compensation solely on top-line gross salary is misleading. Mandatory payroll withholdings (income taxes, social security, medicare) and pre-tax benefit deductions (health insurance, retirement contributions) significantly reduce the actual cash deposited into your bank account.',
      },
      {
        heading: '2. The Salary Paycheck Conversion Math',
        content: 'To convert annual gross salary into regular paycheck cycles and net take-home earnings:',
        formula: 'Hourly Base Rate = Annual Gross Salary / 2,080 Hours (Standard Full-Time)\nBi-Weekly Gross = Annual Gross Salary / 26 Pay Periods\nMonthly Gross = Annual Gross Salary / 12 Months\nEstimated Net Pay = Gross Pay × (1 - (Effective Tax Rate % / 100)) - Benefit Deductions',
      },
      {
        heading: '3. Paycheck Frequency Comparison Table ($85,000 Gross Salary with Illustrative 24% Effective Tax)',
        content: 'Here is how an $85,000 annual salary breaks down across standard corporate pay schedules (worked example in USD; actual tax rates vary by jurisdiction and filing status):',
        table: {
          headers: ['Pay Cycle Frequency', 'Gross Pay per Period', 'Estimated Taxes & FICA (24%)', 'Net Take-Home Pay'],
          rows: [
            ['Annual (1 Year)', '$85,000.00', '$20,400.00', '$64,600.00'],
            ['Monthly (12 Paychecks)', '$7,083.33', '$1,700.00', '$5,383.33'],
            ['Semi-Monthly (24 Paychecks)', '$3,541.67', '$850.00', '$2,691.67'],
            ['Bi-Weekly (26 Paychecks)', '$3,269.23', '$784.62', '$2,484.61'],
            ['Weekly (52 Paychecks)', '$1,634.62', '$392.31', '$1,242.31'],
            ['Hourly (2,080 hrs/yr)', '$40.87 / hr', '$9.81 / hr', '$31.06 / hr net'],
          ],
        },
      },
      {
        heading: '4. Critical Planning Takeaways',
        content: 'Understanding your effective take-home pay allows for accurate budgeting and fair job offer comparisons.',
        bulletPoints: [
          'Factor in employer non-cash benefits: health coverage, retirement matching, and paid time off can add roughly 15% to 30% to total compensation value (estimates vary by employer and country).',
          'If comparing salaried employment to independent contracting (US 1099), remember that self-employed contractors cover both halves of FICA (15.3% self-employment tax).',
          'Review your payroll tax withholdings when major life events occur (marriage, dependents, home purchase) to avoid unexpected tax bills or oversized zero-interest refunds.',
        ],
      },
    ],
  },
  {
    id: 'article-12',
    slug: 'conversion-rate-and-cpa-guide',
    title: 'The Mathematics of Conversion Rate (CR) and Cost Per Acquisition (CPA)',
    category: 'MARKETING',
    readTime: '',
    snippet: 'Understand the mathematical mechanics of website conversion rate (CR), cost per click (CPC), and cost per acquisition (CPA). Discover how small conversion rate uplifts drive substantial reductions in acquisition cost.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
    heroImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Conversion funnel charts and web analytics metrics showing CPA and conversion rate sensitivity',
    relatedToolIds: ['calc-cr-cpa', 'calc-roas', 'calc-ltv'],
    relatedArticleSlugs: ['how-to-calculate-roas', 'customer-ltv-guide'],
    faqs: [
      {
        q: 'How does improving conversion rate directly reduce customer acquisition cost (CPA)?',
        a: 'Cost Per Acquisition (CPA) is mathematically equal to Cost Per Click (CPC) divided by Conversion Rate (CPA = CPC / CR). Because conversion rate sits in the denominator, doubling your conversion rate cuts your CPA in half without increasing your advertising budget or changing your ad creative.',
      },
      {
        q: 'What is a good conversion rate benchmark for digital commerce and lead generation?',
        a: 'Benchmarks vary widely by industry, product price point, traffic source, and device. As broad indicative ranges, e-commerce purchase conversion rates often fall around 1.5% to 3.5%, while high-intent search landing pages and lead-capture funnels may reach 5.0% to 12.0%+.',
      },
    ],
    sections: [
      {
        heading: '1. The Core Conversion Mechanics',
        content: 'Customer acquisition economics depend on two primary drivers: the cost of purchasing visitor traffic (CPC or CPM) and the efficiency with which your landing page converts those visitors into paying customers (Conversion Rate). While lowering CPC often requires competitive bidding sacrifices, lifting your on-site conversion rate permanently reduces acquisition cost across every paid channel.',
      },
      {
        heading: '2. The Fundamental Conversion Formulas',
        content: 'To model your acquisition funnel and calculate required website traffic volume:',
        formula: 'Conversion Rate (CR %) = (Total Conversions / Total Unique Visitors) × 100\nCost Per Acquisition (CPA) = Total Ad Spend / Total Conversions\nEffective CPA = Cost Per Click (CPC) / (Conversion Rate % / 100)\nRequired Visitors for N Sales = Target Conversions / (Conversion Rate % / 100)',
      },
      {
        heading: '3. Conversion Rate vs. CPA Sensitivity Table ($1.50 Cost Per Click Example)',
        content: 'Observe how incremental conversion rate improvements create sharp inverse-proportional reductions in customer acquisition cost (worked example in USD):',
        table: {
          headers: ['Conversion Rate (CR %)', 'Cost Per Click (CPC)', 'Acquisition Cost (CPA)', 'Ad Spend for 100 Orders', 'Acquisition Efficiency'],
          rows: [
            ['0.50% (Low)', '$1.50', '$300.00 / order', '$30,000.00', 'Extremely high acquisition hurdle'],
            ['1.00% (Baseline)', '$1.50', '$150.00 / order', '$15,000.00', 'Illustrative baseline for cold display traffic'],
            ['2.00% (Healthy)', '$1.50', '$75.00 / order', '$7,500.00', '50% CPA reduction compared to 1.0% baseline'],
            ['3.00% (Optimized)', '$1.50', '$50.00 / order', '$5,000.00', '66.7% CPA reduction ($10,000 savings per 100 orders)'],
            ['5.00% (High-Intent)', '$1.50', '$30.00 / order', '$3,000.00', '80% CPA reduction ($12,000 savings per 100 orders)'],
          ],
        },
      },
      {
        heading: '4. High-Impact Conversion Rate Optimization (CRO) Levers',
        content: 'To increase conversion rates without inflating media spend:',
        bulletPoints: [
          'Eliminate checkout friction: enable one-click digital wallets (Apple Pay, Google Pay, Shop Pay) to reduce mobile cart abandonment.',
          'Optimize mobile page load speed: industry performance reports (such as Akamai retail speed studies) have estimated that even a 100ms delay can reduce conversion rates by up to ~7%, though exact impact varies by store and audience.',
          'Align ad headline messaging with landing page copy to maintain clear continuity and reduce bounce rates.',
        ],
      },
    ],
  },
  {
    id: 'article-13',
    slug: 'payment-gateway-fees-compared',
    title: 'Stripe vs PayPal vs Square: Payment Gateway Fees Compared (2026)',
    category: 'PAYMENTS',
    readTime: '',
    snippet: 'Compare standard published US online transaction fees for Stripe, PayPal, and Square side by side. See exact fee examples on $100 and $1,000 sales and learn how fixed fees affect small orders.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYMENTS,
    heroImageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Credit card and online checkout screen comparing Stripe, PayPal, and Square payment gateway fees',
    disclaimer: 'All processor rates and fee examples shown above are standard published US domestic examples for educational illustration only and may change without notice; always confirm current fee schedules on Stripe, PayPal, and Square\'s official websites before making commercial decisions.',
    relatedToolIds: ['calc-fees', 'calc-margin', 'calc-freelance'],
    relatedArticleSlugs: ['payment-gateway-fees-breakdown', 'freelancer-pricing-formula'],
    faqs: [
      {
        q: 'Which processor has the lowest standard published online card fee?',
        a: 'Based on standard published US domestic online checkout schedules, Stripe (2.9% + $0.30) and Square Online standard checkout (2.9% + $0.30) share a lower baseline rate than PayPal Standard Online Checkout (3.49% + $0.49). However, custom volume pricing, card-present rates, invoicing tiers, and regional schedules differ—always check each provider\'s official pricing page for current rates.',
      },
      {
        q: 'Why do small transactions have a much higher effective processing rate?',
        a: 'Every card transaction includes a fixed per-order surcharge (such as $0.30 or $0.49) regardless of order size. On a $10 order, a $0.30 fixed fee alone adds 3.0% on top of the percentage rate, pushing the effective rate far above the headline percentage.',
      },
    ],
    sections: [
      {
        heading: '1. Standard Published Online Rates Compared',
        content: 'Online payment gateways typically combine a percentage fee with a fixed per-transaction charge. The table below compares standard published US domestic online checkout rates as illustrative examples (worked in USD). International cards, currency conversion, invoicing links, and enterprise contracts carry different schedules—always check Stripe, PayPal, and Square\'s official websites for current pricing in your region.',
        table: {
          headers: ['Processor (Standard Published US Online Rate)', 'Published Fee Formula (Example)', 'Fee on $100.00 Sale', 'Fee on $1,000.00 Sale'],
          rows: [
            ['Stripe Standard Online', '2.90% + $0.30', '$3.20 (Net: $96.80 • 3.20% eff.)', '$29.30 (Net: $970.70 • 2.93% eff.)'],
            ['Square Online Standard Checkout', '2.90% + $0.30', '$3.20 (Net: $96.80 • 3.20% eff.)', '$29.30 (Net: $970.70 • 2.93% eff.)'],
            ['Square Online Invoices (Example Tier)', '3.30% + $0.30', '$3.60 (Net: $96.40 • 3.60% eff.)', '$33.30 (Net: $966.70 • 3.33% eff.)'],
            ['PayPal Standard Online Checkout', '3.49% + $0.49', '$3.98 (Net: $96.02 • 3.98% eff.)', '$35.39 (Net: $964.61 • 3.54% eff.)'],
          ],
        },
      },
      {
        heading: '2. Fee & Effective Rate Formulas',
        content: 'Use these standard equations to calculate the exact processor deduction and effective fee percentage on any transaction:',
        formula: 'Total Processing Fee = (Transaction Amount × Percentage Rate / 100) + Fixed Fee\nNet Settled Payout = Transaction Amount - Total Processing Fee\nEffective Processing Rate (%) = (Total Processing Fee / Transaction Amount) × 100',
      },
      {
        heading: '3. How Fixed Fees Impact Small Transactions (Worked Example)',
        content: 'Headline percentage rates can hide the true cost of low-ticket sales because the fixed fee does not shrink on small orders. Consider a $10.00 digital download (worked example in USD using standard published rates):\n\n• Stripe / Square Online (2.9% + $0.30): ($10.00 × 0.029) + $0.30 = $0.29 + $0.30 = $0.59 fee → 5.90% effective rate ($9.41 net).\n• PayPal Standard Checkout (3.49% + $0.49): ($10.00 × 0.0349) + $0.49 = $0.35 + $0.49 = $0.84 fee → 8.39% effective rate ($9.16 net).\n\nCompare that to a $1,000.00 invoice on Stripe ($29.30 fee = 2.93% effective rate): as ticket size rises, the fixed fee becomes negligible and the effective rate converges toward the percentage rate.',
      },
      {
        heading: '4. Choosing the Right Gateway for Your Business',
        content: 'Beyond headline rates, evaluate checkout conversion, payout speed, dispute handling, and whether you sell in person as well as online. Use our Payment Gateway Fees calculator below to compare any two custom rates or calculate reverse gross-up invoices.',
        bulletPoints: [
          'Bundle low-priced products or encourage multi-item carts to dilute the fixed per-transaction fee.',
          'Check international card surcharges (often around +1.0% to +1.5%, depending on processor) and currency conversion spreads separately from domestic rates.',
          'For high-value B2B invoices, offer ACH bank transfer or wire options alongside cards to reduce processing costs.',
        ],
      },
    ],
  },
  {
    id: 'article-14',
    slug: 'what-is-a-good-roas',
    title: 'What Is a Good ROAS? Benchmarks and How to Improve Yours',
    category: 'MARKETING',
    readTime: '',
    snippet: 'Understand what makes a ROAS profitable, how ROAS differs from true campaign ROI, how to calculate your Break-Even ROAS from gross margin, and indicative benchmarks by business model.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
    heroImageUrl: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Marketing performance desk and campaign analytics representing ROAS benchmarks and ROI optimization',
    disclaimer: 'All benchmark ranges and numerical examples in this guide are indicative educational illustrations only; verify actual ad costs, attribution settings, and pricing on each advertising platform\'s official documentation and consult a qualified advisor for financial planning.',
    relatedToolIds: ['calc-roas', 'calc-margin', 'calc-cr-cpa'],
    relatedArticleSlugs: ['how-to-calculate-roas', 'customer-ltv-guide'],
    faqs: [
      {
        q: 'Is a 4:1 (4.0x) ROAS good for every business?',
        a: 'No. Whether 4.0x ROAS is profitable depends entirely on your gross profit margin. A business with a 60% gross margin breaks even at 1.67x ROAS and earns strong profit at 4.0x, whereas a low-margin reseller with a 20% gross margin needs 5.0x ROAS just to break even.',
      },
      {
        q: 'Why can a campaign show positive ROAS but negative ROI?',
        a: 'ROAS only divides attributed revenue by ad spend and ignores product costs (COGS), shipping, and payment fees. ROI accounts for both ad spend and COGS, so any campaign operating below its Break-Even ROAS will generate a negative ROI even when ROAS exceeds 1.0x.',
      },
    ],
    sections: [
      {
        heading: '1. ROAS vs. ROI: Why the Distinction Matters',
        content: 'Return on Ad Spend (ROAS) measures gross revenue generated for each unit of currency spent on advertising. Return on Investment (ROI) measures net profit generated relative to total campaign investment, including both ad spend and Cost of Goods Sold (COGS).\n\nBecause ROAS excludes product and fulfillment costs, a "good" ROAS cannot be judged in isolation—it must always be compared against your exact Break-Even ROAS.',
      },
      {
        heading: '2. Break-Even ROAS Formula & Worked Example',
        content: 'Your Break-Even ROAS is the inverse of your gross profit margin before ad spend:\n\nWorked example (in USD): Suppose an online store sells a product for $80.00, with $48.00 in unit COGS, shipping, and payment fees. Gross profit is $32.00 per order, giving a 40% gross margin ($32.00 / $80.00).\n• Break-Even ROAS = 1 / 0.40 = 2.50x (250%).\n• If the store spends $2,000.00 on ads and generates $7,000.00 in revenue, ROAS is $7,000 / $2,000 = 3.50x.\n• Subtracting 60% COGS ($4,200.00) and ad spend ($2,000.00) leaves $800.00 in net campaign profit.\n• Campaign ROI = ($800.00 / ($2,000.00 + $4,200.00)) × 100 = 12.90%.',
        formula: 'ROAS = Attributed Ad Revenue / Total Ad Spend\nBreak-Even ROAS = 1 / (Gross Profit Margin % / 100)\nCampaign ROI (%) = [Net Campaign Profit / (Ad Spend + COGS)] × 100',
      },
      {
        heading: '3. Indicative ROAS Benchmarks by Business Type',
        content: 'The ranges below are indicative examples only—not guarantees or industry standards. Actual targets depend on your exact gross margin, repeat purchase rate (LTV), and ad platform dynamics. Always check official platform reporting definitions and your own unit economics.',
        table: {
          headers: ['Business Model (Indicative Example)', 'Typical Gross Margin Example', 'Approx. Break-Even ROAS', 'Indicative Target ROAS Range'],
          rows: [
            ['Digital Products / SaaS', '75% – 85%', '1.18x – 1.33x', '2.0x – 3.5x (Indicative)'],
            ['Direct-to-Consumer E-Commerce', '50% – 65%', '1.54x – 2.00x', '3.0x – 4.5x (Indicative)'],
            ['B2B Services / Lead Generation', '60% – 75%', '1.33x – 1.67x', '3.0x – 5.0x (Indicative)'],
            ['Consumer Electronics / Reselling', '25% – 35%', '2.86x – 4.00x', '5.0x – 7.0x (Indicative)'],
          ],
        },
      },
      {
        heading: '4. Common Mistakes & Practical Ways to Improve ROAS',
        content: 'Improving ROAS requires optimizing both ad efficiency and post-click unit economics. Model your exact numbers in our ROAS & Ad Spend calculator below before scaling campaign budgets.',
        bulletPoints: [
          'Avoid judging campaigns on top-line ROAS without deducting COGS, fulfillment, returns, and payment gateway fees.',
          'Increase Average Order Value (AOV) with bundles, tiered free-shipping thresholds, or relevant upsells so each paid click produces more revenue.',
          'Improve landing page speed and checkout conversion rate—lifting conversion rate lowers CPA and raises ROAS without changing ad bids.',
          'Separate branded search from cold prospecting campaigns so branded demand does not mask unprofitable acquisition spend.',
        ],
      },
    ],
  },
  {
    id: 'article-15',
    slug: 'how-to-price-a-product',
    title: 'How to Price a Product: The Complete Cost-Plus Pricing Guide',
    category: 'PRICING',
    readTime: '',
    snippet: 'Learn how to build retail prices from the ground up using Total Landed Cost, understand the exact relationship between markup and margin, and avoid costly pricing errors.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PRICING,
    heroImageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Retail point-of-sale counter illustrating cost-plus product pricing and gross margin planning',
    disclaimer: 'All unit costs, tariff rates, and margin tiers above are educational examples only. Always confirm current supplier quotes, freight rates, and official customs duty schedules with your providers or a licensed customs broker.',
    relatedToolIds: ['calc-landed-cost', 'calc-margin', 'calc-breakeven'],
    relatedArticleSlugs: ['margin-vs-markup-guide', 'landed-cost-and-tariffs-guide'],
    faqs: [
      {
        q: 'Why should product pricing start with Total Landed Cost instead of factory cost?',
        a: 'Factory (FOB) quotes exclude ocean or air freight, import customs tariffs, marine insurance, and retail packaging. Pricing solely off factory cost routinely overstates gross margin by 15 to 30 percentage points once shipping and duties arrive (estimates vary by shipping lane and product category).',
      },
      {
        q: 'What is the difference between cost-plus markup pricing and target-margin pricing?',
        a: 'Markup pricing multiplies your landed cost by (1 + Markup %), while target-margin pricing divides your landed cost by (1 - Target Margin %). Both produce a valid selling price, but confusing the two percentages causes severe underpricing—for example, a 50% markup yields only a 33.3% gross margin.',
      },
    ],
    sections: [
      {
        heading: '1. Step One: Calculate Your Total Landed Cost',
        content: 'Before choosing a retail selling price, every direct unit expense required to get the product ready for sale must be added together into your Total Landed Cost:\n• Unit Manufacturing (FOB) Cost\n• Per-Unit International Freight & Drayage\n• Customs Duties & Import Tariffs (verify official HTS/HS codes with your customs authority or licensed broker)\n• Cargo Insurance\n• Packaging, Labeling, and Warehouse Receiving Fees',
      },
      {
        heading: '2. Cost-Plus Pricing Formulas (Markup vs. Margin)',
        content: 'Once Total Landed Cost is known, you can set your retail price either by adding a markup percentage on top of cost or by solving for a target gross profit margin percentage:',
        formula: 'Total Landed Cost = Manufacturing + Freight + Import Duty + Insurance + Packaging\nSelling Price (Markup Method) = Total Landed Cost × (1 + Markup % / 100)\nSelling Price (Target Margin Method) = Total Landed Cost / (1 - Target Margin % / 100)',
      },
      {
        heading: '3. Worked Example: From Factory Cost to Retail Price',
        content: 'Worked example in USD (illustrative rates—check official carrier, tariff, and supplier quotes for your actual shipment):\n\nSuppose a merchant imports a consumer product with these per-unit costs:\n• Manufacturing FOB: $10.00\n• Ocean Freight Allocation: $2.50\n• Import Tariff (10% example duty on FOB): $1.00\n• Cargo Insurance: $0.30\n• Retail Packaging & Inserts: $1.20\n→ Total Landed Cost = $10.00 + $2.50 + $1.00 + $0.30 + $1.20 = $15.00 per unit.\n\nIf the merchant targets a 60% gross margin (equivalent to a 150% markup):\n• Retail Selling Price = $15.00 / (1 - 0.60) = $15.00 / 0.40 = $37.50.\n• Gross Profit per Unit = $37.50 - $15.00 = $22.50 (60.0% margin, 150.0% markup).',
        table: {
          headers: ['Target Gross Margin (Example)', 'Equivalent Markup', 'Selling Price on $15.00 Landed Cost', 'Gross Profit per Unit'],
          rows: [
            ['40.0% Margin', '66.7% Markup', '$25.00', '$10.00'],
            ['50.0% Margin (Keystone)', '100.0% Markup', '$30.00', '$15.00'],
            ['60.0% Margin', '150.0% Markup', '$37.50', '$22.50'],
            ['70.0% Margin', '233.3% Markup', '$50.00', '$35.00'],
          ],
        },
      },
      {
        heading: '4. Common Product Pricing Mistakes to Avoid',
        content: 'Use both our Landed Cost & Pricing calculator and Profit Margin calculator linked below to test cost changes, tariff shifts, and target margins before publishing your retail catalog.',
        bulletPoints: [
          'Forgetting post-sale variable costs such as payment processing fees (often around 2.9%–3.5%), outbound shipping subsidies, and return allowances.',
          'Applying a desired margin percentage directly as a markup multiplier (e.g., multiplying cost by 1.60 instead of dividing by 0.40 for a 60% margin).',
          'Leaving zero room for promotional discounts, wholesale tiers, or paid customer acquisition costs (CAC).',
          'Failing to revisit retail prices when freight rates, supplier materials, or import tariffs increase.',
        ],
      },
    ],
  },
  {
    id: 'article-16',
    slug: 'net-30-payment-terms-explained',
    title: 'Net 30 Payment Terms Explained: Invoice Due Dates and Late Fees',
    category: 'FINANCE',
    readTime: '',
    snippet: 'Learn how Net 15, Net 30, and Net 60 invoice terms work, how to document a written late-payment policy, how statutory interest works in general terms, and how to write a polite late-fee clause.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
    heroImageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80&fm=webp',
    heroImageAlt: 'Invoice calendar and accounting review desk representing Net 30 payment terms and due dates',
    disclaimer: 'All example interest rates, payment term scenarios, and sample contract wording above are provided for general educational purposes only and do not constitute legal or accounting advice. Verify current statutory rates and enforceable contract terms with official local sources or a qualified attorney.',
    relatedToolIds: ['calc-late-interest', 'calc-freelance', 'calc-fees'],
    relatedArticleSlugs: ['late-payment-interest-and-commercial-debt', 'freelancer-pricing-formula'],
    faqs: [
      {
        q: 'Does Net 30 mean 30 business days or 30 calendar days?',
        a: 'In standard commercial invoicing, Net 30 means payment is due within 30 calendar days of the invoice date (including weekends and holidays), unless the contract explicitly specifies business days.',
      },
      {
        q: 'Can I charge late fees if I never mentioned them before sending the invoice?',
        a: 'In many jurisdictions, contractual late fees require prior written agreement (such as in a signed contract, proposal, or terms of service). Some regions also grant statutory B2B late-interest rights by law—check your local commercial regulations or consult a legal professional.',
      },
    ],
    sections: [
      {
        heading: '1. Comparing Net 15, Net 30, and Net 60 Payment Terms',
        content: 'A "Net" payment term tells the client how many calendar days they have to settle an invoice in full from the invoice issue date. Always print the exact calendar due date on the invoice so there is no ambiguity.',
        table: {
          headers: ['Payment Term', 'Days to Pay', 'Example Due Date (Issued May 1)', 'Typical Commercial Use (Example)'],
          rows: [
            ['Net 15', '15 calendar days', 'May 16', 'Freelancers, retainers, and smaller B2B projects'],
            ['Net 30', '30 calendar days', 'May 31', 'Standard B2B consulting, agencies, and wholesale orders'],
            ['Net 60', '60 calendar days', 'June 30', 'Large enterprise procurement and supply-chain accounts'],
          ],
        },
      },
      {
        heading: '2. Written Late-Payment Policies & Statutory Interest Basics',
        content: 'A clear written late-payment policy protects working capital and sets professional expectations before work begins. Specify the payment term, accepted payment methods, any short grace period, and the exact late-interest rate in your initial agreement and on every invoice.\n\nIn general terms, many jurisdictions also recognize statutory commercial late-payment interest for overdue B2B invoices (for example, UK law references the Bank of England base rate + 8% with £40/£70/£100 recovery tiers, while EU Directive 2011/7/EU provides a central bank reference rate + at least 8 percentage points plus a minimum €40 compensation fee). Always verify current statutory rates and legal requirements on official government websites or with qualified legal counsel.',
        formula: 'Daily Interest Rate = Annual Interest Rate (%) / 365\nAccrued Late Interest = Overdue Invoice Principal × (Annual Rate / 100) × (Days Overdue / 365)\nTotal Amount Due = Overdue Invoice Principal + Accrued Late Interest',
      },
      {
        heading: '3. Worked Example & Polite Late-Fee Clause Sample',
        content: 'Worked example in USD (illustrative contractual rate example only):\nSuppose a $4,000.00 Net 30 invoice goes unpaid for 45 calendar days past its due date under an agreed 12.0% annual late-interest rate (1.0% per month):\n• Daily Interest = $4,000.00 × (0.12 / 365) = $1.3151 per day\n• Accrued Interest (45 days) = $4,000.00 × (0.12 / 365) × 45 = $59.18\n• Total Balance Due = $4,000.00 + $59.18 = $4,059.18\n\nPolite Sample Late-Fee Clause (Illustrative Template — Not Legal Advice):\n"Payment is due within 30 calendar days of the invoice date (Net 30). Invoices remaining unpaid after the due date may accrue simple late interest at [X]% per annum (or the maximum rate permitted by applicable law, whichever is lower) from the due date until paid in full. Please reach out prior to the due date if you need to coordinate payment timing."',
      },
      {
        heading: '4. Practical Tips for Getting Paid on Time',
        content: 'Calculate exact overdue interest balances using our Invoice Late Interest calculator below.',
        bulletPoints: [
          'Confirm the client\'s accounts payable email address, purchase order (PO) requirements, and billing cut-off dates before issuing the first invoice.',
          'State both the payment term (e.g., Net 30) and the explicit calendar due date prominently at the top of every invoice.',
          'Send a courteous reminder 3 to 5 days before the due date, on the due date, and at 7 days overdue before escalating to formal late-interest notices.',
          'For new clients or large engagements, request an upfront deposit (commonly 30%–50%) with Net 15 or Net 30 applied only to milestone balances.',
        ],
      },
    ],
  },
  {
    id: 'article-17',
    slug: 'stripe-fee-on-1000',
    title: 'How Much Does Stripe Take From $1,000?',
    category: 'PAYMENTS',
    readTime: '',
    snippet: 'On standard US pricing for an online domestic card payment, Stripe takes $29.30 from a $1,000 payment and you keep $970.70. Here is the fee at common amounts and the amount to charge to receive exactly $1,000.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYMENTS,
    relatedToolIds: ['calc-fees', 'calc-margin'],
    relatedArticleSlugs: ['paypal-vs-stripe-fees-on-500', 'payment-gateway-fees-compared'],
    publishedDate: '21 December 2026',
    lastReviewedDate: '21 December 2026',
    sources: [{ label: 'Stripe official pricing (US), checked 20 December 2026', url: 'https://stripe.com/pricing' }],
    disclaimer: 'Fees checked against Stripe published US pricing on 20 December 2026. This page is general information, not financial advice.',
    faqs: [
      { q: 'How much does Stripe take from $1,000?', a: 'On standard US online domestic card pricing of 2.9% + $0.30, Stripe takes $29.30 and you keep $970.70.' },
      { q: 'What should I charge to receive exactly $1,000?', a: 'Charge $1,030.18 using the formula (amount you want + $0.30) divided by 0.971, where surcharging is permitted.' },
      { q: 'Why is the effective rate higher on small payments?', a: 'The fixed $0.30 is a larger share of a small payment: it makes the effective rate 5.9% on $10 but 2.93% on $1,000.' },
    ],
    sections: [
      { heading: 'Short answer', content: 'On standard US pricing for an online domestic card payment, Stripe takes $29.30 from a $1,000 payment, and you keep $970.70.\n\nThat is 2.9% of $1,000 ($29.00) plus the fixed $0.30 per successful transaction. Use our Payment Gateway Fees Calculator at /tools/payment-gateway-fees/ to work out your own amount.' },
      { heading: 'The fee at common amounts', content: 'Notice the fixed $0.30 hurts small payments most: on $10 the effective rate is 5.9%, while on $1,000 it is 2.93%.', table: { headers: ['Customer pays', 'Stripe fee (2.9% + $0.30)', 'You keep'], rows: [['$10','$0.59','$9.41'],['$50','$1.75','$48.25'],['$100','$3.20','$96.80'],['$250','$7.55','$242.45'],['$500','$14.80','$485.20'],['$1,000','$29.30','$970.70'],['$2,500','$72.80','$2,427.20'],['$5,000','$145.30','$4,854.70']] } },
      { heading: 'Want to receive exactly $1,000?', content: 'Charge $1,030.18. The formula is (amount you want + $0.30) divided by 0.971. For exactly $100 in your account, charge $103.30.\n\nBefore adding the fee on top of your price, check the card-network rules and your local law — surcharging is restricted in some places. Many sellers simply build the fee into their price instead.', formula: 'Charge amount = (Amount you want to keep + $0.30) / 0.971' },
      { heading: 'When the fee is higher', content: 'The 2.9% + $0.30 rate is Stripe standard US pricing for online payments with a domestic card. It goes up when the card is international (+1.5%), currency conversion is needed (+1%), or the card number is entered manually (+0.5%). Rates differ by country and by payment method, so check your own Stripe pricing page before quoting a client.', bulletPoints: ['International card: +1.5%', 'Currency conversion: +1%', 'Manually entered card: +0.5%'] },
      { heading: 'Work out your own amount', content: 'Use the free Payment Gateway Fees Calculator on OmniMetrics Hub: enter the amount, pick the gateway, and see the fee and what you actually keep — including the amount to charge if you want an exact payout. No sign-up.' },
    ],
  },
  {
    id: 'article-18',
    slug: 'paypal-vs-stripe-fees-on-500',
    title: 'PayPal vs Stripe Fees on $500: Which Costs Less?',
    category: 'PAYMENTS',
    readTime: '',
    snippet: 'On a $500 US domestic online payment, Stripe standard pricing costs $14.80 and you keep $485.20, while PayPal standard pricing costs $17.94 and you keep $482.06 — a $3.14 difference.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYMENTS,
    relatedToolIds: ['calc-fees', 'calc-margin', 'calc-freelance'],
    relatedArticleSlugs: ['stripe-fee-on-1000', 'payment-gateway-fees-breakdown'],
    publishedDate: '21 December 2026',
    lastReviewedDate: '21 December 2026',
    sources: [
      { label: 'Stripe official pricing (US), checked 21 December 2026', url: 'https://stripe.com/pricing' },
      { label: 'PayPal merchant fees (US), checked 21 December 2026', url: 'https://www.paypal.com/us/webapps/mpp/merchant-fees' },
    ],
    disclaimer: 'Standard published US domestic online rates checked 21 December 2026. Your account, country, payment method and card type can change the fee.',
    faqs: [
      { q: 'Which is cheaper on $500, PayPal or Stripe?', a: 'At the standard US rates used here, Stripe costs $14.80 and PayPal costs $17.94, so Stripe is $3.14 cheaper on $500.' },
      { q: 'What do I charge to receive exactly $500?', a: 'Charge $515.24 through Stripe or $518.59 through PayPal at these rates, where passing the fee on is permitted.' },
      { q: 'Are these rates the same in every country?', a: 'No. Both providers publish country-specific pricing, and international cards and currency conversion usually add percentage points.' },
    ],
    sections: [
      { heading: 'Direct answer', content: 'On a $500 payment at standard published US domestic online rates, Stripe costs less. Stripe charges 2.9% + $0.30, which is $14.50 + $0.30 = $14.80, so you keep $485.20. PayPal charges 3.49% + $0.49, which is $17.45 + $0.49 = $17.94, so you keep $482.06. The difference is $3.14 on this one payment. That sounds small until you repeat it: a freelancer or store taking twenty $500 payments a month would keep about $62.80 more per month at the Stripe rate, before any other costs. Fees are not the only reason to choose a payment provider — checkout conversion, payout speed, dispute handling and where your customers already have accounts all matter — but the fee itself is the one part you can calculate exactly before you decide, and that is what this page does.' },
      { heading: 'The $500 calculation, step by step', content: 'Both fees have the same shape: a percentage of the amount the customer pays, plus a fixed fee per successful transaction. For Stripe, multiply $500 by 0.029 to get $14.50, then add $0.30 for a total fee of $14.80 and a payout of $485.20. For PayPal, multiply $500 by 0.0349 to get $17.45, then add $0.49 for a total fee of $17.94 and a payout of $482.06. Notice that the percentage part creates most of the gap: the rate difference is 0.59 percentage points, which is $2.95 on $500, and the fixed-fee difference adds another $0.19. On larger payments the percentage gap matters even more, while on very small payments the fixed fee is the bigger burden for both providers.', formula: 'Fee = (Amount × Percentage rate) + Fixed fee\nYou keep = Amount − Fee', table: { headers: ['Provider (US standard)', 'Rate', 'Fee on $500', 'You keep'], rows: [['Stripe','2.9% + $0.30','$14.80','$485.20'],['PayPal','3.49% + $0.49','$17.94','$482.06'],['Difference','—','$3.14 less with Stripe','—']] } },
      { heading: 'What to charge to receive exactly $500', content: 'Sometimes the question runs the other way: you have agreed a $500 fee and want $500 to land in your account. Adding the percentage on top does not work, because the provider charges its percentage on the new, larger amount too. The correct method is the gross-up formula: divide the amount you want plus the fixed fee by one minus the percentage rate. For Stripe that is ($500 + $0.30) / 0.971 = $515.24. For PayPal it is ($500 + $0.49) / 0.9651 = $518.59. Before charging a client extra for card payment, check card-network rules and your local law, because surcharging is restricted in some places and for some payment methods. Many businesses simply build an allowance for fees into their normal prices instead, which avoids the conversation entirely.', formula: 'Charge amount = (Amount you want to keep + Fixed fee) / (1 − Percentage rate)' },
      { heading: 'When the standard rate does not apply', content: 'The rates above are the standard published US rates for domestic online payments, checked on 21 December 2026. Real fees can be higher. International cards usually add a percentage point or more, currency conversion adds another charge, and manually keyed card numbers cost extra because the fraud risk is higher. PayPal also has different rates for some checkout products, invoicing, and payments funded in particular ways, and Stripe has separate pricing for in-person payments, ACH debits and additional services such as billing and fraud tools. If most of your customers are outside the United States, look up both providers pricing for your own country and your customers countries before comparing, because the ranking can change. Our Payment Gateway Fees Calculator lets you enter your own percentage and fixed fee, so you can model the exact rate on your account rather than the headline rate.', bulletPoints: ['International cards and currency conversion usually add percentage points.', 'In-person, ACH and invoicing products often have different rates.', 'Always compare using your own country pricing pages.'] },
      { heading: 'How to decide', content: 'Start with the arithmetic: run your typical payment size through the Payment Gateway Fees Calculator at /tools/payment-gateway-fees/ for both providers and look at what you keep, not just the headline percentage. Then weigh the things arithmetic cannot capture. If your customers already trust and use PayPal, offering it may win sales that a cheaper checkout would lose. If you sell subscriptions or need detailed developer control, Stripe tooling may matter more than a few dollars of fees. Many businesses offer both and let the customer choose, accepting the higher fee on some orders in exchange for not losing them. Whatever you choose, revisit the numbers when your average order value changes: a rate that is fine at $500 can be painful at $15, where the fixed fee dominates, and almost invisible at $5,000, where the percentage is nearly everything.' },
    ],
  },
  {
    id: 'article-19',
    slug: 'break-even-roas-calculator-guide',
    title: 'Break-Even ROAS Calculator: The Number Your Ads Must Beat',
    category: 'MARKETING',
    readTime: '',
    snippet: 'Your break-even ROAS is 1 divided by your gross margin: at 25% margin you need 4.00x, at 40% you need 2.50x, and at 60% you need 1.67x before ads make money.',
    tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
    relatedToolIds: ['calc-roas', 'calc-margin', 'calc-breakeven'],
    relatedArticleSlugs: ['how-to-calculate-roas', 'what-is-a-good-roas'],
    publishedDate: '21 December 2026',
    lastReviewedDate: '21 December 2026',
    disclaimer: 'Worked examples in USD. Gross margin here means margin before ad spend; include shipping, fees and returns in your own margin for a stricter threshold.',
    faqs: [
      { q: 'How do I calculate break-even ROAS?', a: 'Divide 1 by your gross margin as a decimal. A 40% margin gives 1 / 0.40 = 2.50x.' },
      { q: 'Is a 3x ROAS always profitable?', a: 'No. At a 25% gross margin your break-even ROAS is 4.00x, so 3x still loses money before other costs.' },
      { q: 'What costs belong in the margin?', a: 'Product cost, shipping you pay, payment fees, packaging and expected returns. The more complete the margin, the more honest the threshold.' },
    ],
    sections: [
      { heading: 'Direct answer', content: 'Your break-even ROAS is 1 divided by your gross margin. If your gross margin is 25%, you need a ROAS of 4.00x just to break even. At a 40% margin you need 2.50x. At a 60% margin you need only 1.67x. This is why comparing ROAS numbers between businesses is meaningless without the margin: a 3x ROAS is comfortably profitable for a digital product with a 60% margin and a money-loser for a store working on a 25% margin. Before you judge any campaign, calculate the one number it must beat. Our ROAS calculator at /tools/roas-calculator/ does this from your revenue and ad spend, and the profit margin calculator at /tools/profit-margin/ gives you the margin to start from.' },
      { heading: 'The formula and where it comes from', content: 'ROAS is revenue divided by ad spend. Gross profit is revenue multiplied by gross margin. A campaign breaks even when gross profit exactly covers ad spend, that is when revenue × margin = ad spend. Rearranging, revenue / ad spend = 1 / margin, and revenue / ad spend is ROAS. So break-even ROAS = 1 / gross margin, with the margin written as a decimal. The margin must be measured before ad spend but after the direct costs of the sale: product cost, shipping you absorb, packaging, payment processing fees and an allowance for returns. If you leave those costs out, your margin looks bigger than it is, your break-even ROAS looks lower than it is, and you will scale campaigns that quietly lose money.', formula: 'Break-Even ROAS = 1 / Gross Margin (as a decimal)\nExample: 1 / 0.40 = 2.50x', table: { headers: ['Gross margin', 'Break-even ROAS', 'At 3.00x ROAS'], rows: [['25%','4.00x','Losing money'],['40%','2.50x','Profitable before overheads'],['60%','1.67x','Profitable before overheads']] } },
      { heading: 'Worked example', content: 'Suppose you sell a product for $80. The product costs $38, shipping you pay costs $7, packaging is $2 and payment fees are about $2.60, so direct costs total $49.60 and gross profit is $30.40 per order. Your gross margin is $30.40 / $80 = 38%. Your break-even ROAS is 1 / 0.38 = 2.63x. Now suppose a campaign spends $1,000 and brings in $3,000 of revenue, a 3.00x ROAS. Gross profit on that revenue is $3,000 × 38% = $1,140. Subtract the $1,000 ad spend and the campaign contributed $140 before rent, salaries and software. If the same campaign had returned only $2,400, a 2.40x ROAS that still sounds respectable, gross profit would be $912 and the campaign would have lost $88. The threshold, not the headline ROAS, tells you which side of the line you are on.' },
      { heading: 'Common mistakes', content: 'The first mistake is using markup instead of margin. A 100% markup is a 50% margin, and using 100% in the formula would tell you a 1.00x ROAS breaks even, which is wrong by a factor of two. The second mistake is forgetting returns and refunds: if 10% of orders come back, your effective revenue and margin are both lower. The third is judging a campaign on platform-reported ROAS alone when attribution windows overlap between channels, double-counting the same sale. A useful cross-check is blended ROAS, sometimes called marketing efficiency ratio: total store revenue divided by total ad spend across all channels. It is less precise per campaign but harder to fool. Finally, remember break-even means zero contribution: a campaign exactly at break-even ROAS pays for its ads and product costs but contributes nothing to overheads or profit, so your target should sit comfortably above the threshold.', bulletPoints: ['Use margin, not markup, in the formula.', 'Include shipping, fees, packaging and returns in direct costs.', 'Set your target above break-even, not on it.'] },
      { heading: 'Put it into practice', content: 'Work out your margin per product with the profit margin calculator, divide 1 by that margin to get your break-even ROAS, and write the number where you will see it before opening your ads manager. Then check each campaign against it with the ROAS calculator. If a campaign sits below the threshold, you have three levers: raise prices or margin, improve the campaign so revenue per dollar of spend rises, or stop spending. If it sits well above, you can test increasing budget in small steps while watching whether ROAS holds. Revisit the threshold whenever product costs, shipping rates or prices change, because a margin that slips from 40% to 32% moves your break-even ROAS from 2.50x to 3.13x, and campaigns that used to be safe may no longer be.' },
    ],
  },
{
  "id": "article-20",
  "slug": "stripe-fee-gross-up-receive-100",
  "title": "Stripe Fee Gross-Up: What to Charge to Receive $100",
  "category": "PAYMENTS",
  "readTime": "",
  "snippet": "To receive exactly $100 through Stripe at standard US pricing, charge $103.30 — not $103.20, because the fee applies to the larger amount too.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYMENTS,
  "relatedToolIds": [
    "calc-fees",
    "calc-margin"
  ],
  "relatedArticleSlugs": [
    "stripe-fee-on-1000",
    "paypal-vs-stripe-fees-on-500"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "sources": [
    {
      "label": "Stripe official pricing (US), checked 21 December 2026",
      "url": "https://stripe.com/pricing"
    }
  ],
  "disclaimer": "Standard US pricing checked 21 December 2026. General information, not financial or legal advice.",
  "faqs": [
    {
      "q": "What do I charge to receive $100 after Stripe fees?",
      "a": "Charge $103.30 at 2.9% + $0.30 standard US pricing."
    },
    {
      "q": "Why is adding $3.20 not enough?",
      "a": "Stripe charges 2.9% on the new total as well, so you would keep slightly less than $100."
    },
    {
      "q": "Can I pass the fee to customers?",
      "a": "Only where card rules and local law allow surcharging; many sellers build fees into prices instead."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "To receive exactly $100 after Stripe standard US fee of 2.9% + $0.30, charge $103.30. Check: 2.9% of $103.30 is $3.00 (rounded), plus $0.30 gives a $3.30 fee, leaving $100.00. Simply adding the $3.20 fee on $100 gives $103.20, but Stripe then charges 2.9% of $103.20, which is $2.99, plus $0.30, a $3.29 fee, leaving $99.91. The nine-cent gap is small on one sale and real money across thousands of sales."
    },
    {
      "heading": "The gross-up formula",
      "content": "Divide the amount you want to keep, plus the fixed fee, by one minus the percentage rate. The formula works for any gateway once you know its percentage and fixed fee. Our Payment Gateway Fees Calculator at /tools/payment-gateway-fees/ performs this gross-up for you.",
      "formula": "Charge = (Amount to keep + $0.30) / (1 - 0.029)",
      "table": {
        "headers": [
          "You want to keep",
          "Charge",
          "Fee"
        ],
        "rows": [
          [
            "$50",
            "$51.80",
            "$1.80"
          ],
          [
            "$100",
            "$103.30",
            "$3.30"
          ],
          [
            "$250",
            "$257.78",
            "$7.78"
          ],
          [
            "$500",
            "$515.24",
            "$15.24"
          ],
          [
            "$1,000",
            "$1,030.18",
            "$30.18"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "A consultant agrees a $250 fee and wants $250 to land in the account. Charge = ($250 + $0.30) / 0.971 = $257.78. Stripe fee on $257.78 is $7.48 + $0.30 = $7.78, leaving $250.00. If instead she charged $250 flat, the fee would be $7.25 + $0.30 = $7.55 and she would keep $242.45. The choice is not really about arithmetic; it is about who absorbs the cost of card payment. Quoting one all-in price and building an allowance for fees into it is usually cleaner than adding a visible surcharge, and in some places surcharging is restricted by law or card-network rules."
    },
    {
      "heading": "Before you surcharge",
      "content": "Check three things: your local law, the card-network rules for the cards you accept, and your contract with the client. If any of them forbids passing the fee on, build it into your price instead. Also remember international cards and currency conversion raise the percentage, so a gross-up based on the domestic rate will fall short on those payments.",
      "bulletPoints": [
        "Verify surcharging rules before adding fees on top.",
        "Use your own account rate, not only the headline rate.",
        "Revisit prices when your average payment size changes."
      ]
    }
  ]
},
{
  "id": "article-21",
  "slug": "roas-3x-vs-4x-profit",
  "title": "ROAS 3x vs 4x: What the Difference Means in Profit",
  "category": "MARKETING",
  "readTime": "",
  "snippet": "At a 40% gross margin and $1,000 ad spend, 3x ROAS contributes $200 before overheads while 4x contributes $600 — three times the profit, not one third more.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
  "relatedToolIds": [
    "calc-roas",
    "calc-margin",
    "calc-breakeven"
  ],
  "relatedArticleSlugs": [
    "break-even-roas-calculator-guide",
    "how-to-calculate-roas"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Worked examples in USD; margin is before ad spend.",
  "faqs": [
    {
      "q": "How much profit is 3x ROAS?",
      "a": "It depends on margin. At 40% margin on $3,000 revenue from $1,000 spend, gross profit is $1,200 and contribution after ads is $200."
    },
    {
      "q": "Is 4x ROAS good?",
      "a": "At most margins yes, but a 20% margin business breaks even at 5x, so 4x would still lose money."
    },
    {
      "q": "Why does profit jump so fast?",
      "a": "Ad spend is fixed in the comparison, so extra gross profit falls straight to contribution."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Suppose your gross margin is 40% and you spend $1,000 on ads. At 3x ROAS you make $3,000 revenue, $1,200 gross profit, and $200 contribution after ad spend. At 4x ROAS you make $4,000 revenue, $1,600 gross profit, and $600 contribution. Revenue rose by one third, but contribution tripled, because the $1,000 ad bill stayed the same while every extra sale carried its margin with it. This leverage works in reverse too: slipping from 3x to 2.5x at a 40% margin takes contribution from $200 to zero."
    },
    {
      "heading": "The comparison in numbers",
      "content": "Break-even ROAS at a 40% margin is 1 / 0.40 = 2.50x. Everything above that line is contribution; everything below it is a loss before overheads. Use the ROAS calculator at /tools/roas-calculator/ with your own spend and revenue.",
      "formula": "Contribution = (Revenue x Gross Margin) - Ad Spend",
      "table": {
        "headers": [
          "ROAS",
          "Revenue on $1,000 spend",
          "Gross profit at 40%",
          "Contribution"
        ],
        "rows": [
          [
            "2.50x",
            "$2,500",
            "$1,000",
            "$0"
          ],
          [
            "3.00x",
            "$3,000",
            "$1,200",
            "$200"
          ],
          [
            "4.00x",
            "$4,000",
            "$1,600",
            "$600"
          ],
          [
            "5.00x",
            "$5,000",
            "$2,000",
            "$1,000"
          ]
        ]
      }
    },
    {
      "heading": "Worked example with a thinner margin",
      "content": "Now take a store with a 25% gross margin. Break-even ROAS is 4.00x. At 3x on $1,000 spend, revenue is $3,000, gross profit is $750, and the campaign loses $250 before overheads. At 4x it exactly breaks even. At 5x it contributes $250. The same ROAS numbers that looked healthy for the 40% margin business are marginal here, which is why no universal good ROAS exists. Your margin sets the bar; the campaign only tells you whether you cleared it."
    },
    {
      "heading": "What to do with this",
      "content": "Calculate your margin honestly, including shipping, packaging, payment fees and returns, then set your target ROAS comfortably above break-even to leave room for overheads and profit. When a campaign beats the target, scale budget in small steps and watch whether ROAS holds. When it misses, improve the offer, the landing page or the margin before spending more.",
      "bulletPoints": [
        "Margin first, ROAS second.",
        "Small ROAS changes near break-even swing profit hard.",
        "Recompute when costs or prices change."
      ]
    }
  ]
},
{
  "id": "article-22",
  "slug": "50-percent-markup-not-50-percent-margin",
  "title": "50% Markup Is Not 50% Margin — Here Is the Math",
  "category": "PRICING",
  "readTime": "",
  "snippet": "A 50% markup on a $60 cost gives a $90 price and only a 33.3% margin. For a true 50% margin you must charge $120.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PRICING,
  "relatedToolIds": [
    "calc-margin",
    "calc-breakeven"
  ],
  "relatedArticleSlugs": [
    "margin-vs-markup-guide",
    "how-to-price-a-product"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Worked examples in USD.",
  "faqs": [
    {
      "q": "What margin does a 50% markup give?",
      "a": "33.3%: profit $30 on a $90 price."
    },
    {
      "q": "What markup gives a 50% margin?",
      "a": "A 100% markup: double the cost."
    },
    {
      "q": "Which should I use?",
      "a": "Either, if you know which one you are using. Margin is easier to compare with costs stated as a share of revenue."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Markup and margin measure the same profit against different bases. Markup divides profit by cost. Margin divides profit by selling price. Take a product that costs $60. A 50% markup adds $30 and sets the price at $90. Profit is $30, but margin is $30 / $90 = 33.3%, not 50%. To earn a true 50% margin on a $60 cost, the price must be $120, which is a 100% markup. Confusing the two is one of the most common and most expensive pricing errors in small business."
    },
    {
      "heading": "The two formulas",
      "content": "Price from markup multiplies cost. Price from target margin divides cost. Our profit margin calculator at /tools/profit-margin/ converts between them instantly.",
      "formula": "Price (markup) = Cost x (1 + Markup %)\nPrice (margin) = Cost / (1 - Margin %)",
      "table": {
        "headers": [
          "Cost $60",
          "Price",
          "Profit",
          "Margin"
        ],
        "rows": [
          [
            "50% markup",
            "$90",
            "$30",
            "33.3%"
          ],
          [
            "100% markup",
            "$120",
            "$60",
            "50.0%"
          ],
          [
            "150% markup",
            "$150",
            "$90",
            "60.0%"
          ]
        ]
      }
    },
    {
      "heading": "Why it matters in money",
      "content": "Suppose you plan prices assuming a 50% margin but actually apply a 50% markup. On every $90 sale you expected $45 of gross profit and receive $30. Across 1,000 sales that is $15,000 of expected profit that never arrives, while rent, ads and wages were budgeted against it. The error also distorts break-even: fixed costs divided by a contribution you overestimated gives a sales target that is too low, so you can hit your target and still lose money."
    },
    {
      "heading": "A safe habit",
      "content": "State which one you mean every time: 50% markup on cost, or 50% margin on price. When a supplier or a course quotes a percentage, ask which base it uses. Then verify with the calculator before printing prices.",
      "bulletPoints": [
        "Markup is measured on cost.",
        "Margin is measured on price.",
        "Margin is always the smaller number for the same profit."
      ]
    }
  ]
},
{
  "id": "article-23",
  "slug": "units-to-cover-5000-fixed-costs",
  "title": "How Many Units Must You Sell to Cover $5,000 in Fixed Costs?",
  "category": "PRICING",
  "readTime": "",
  "snippet": "With a $50 price and $30 variable cost, each unit contributes $20, so you must sell 250 units to cover $5,000 of fixed costs.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PRICING,
  "relatedToolIds": [
    "calc-breakeven",
    "calc-margin"
  ],
  "relatedArticleSlugs": [
    "how-to-calculate-break-even",
    "50-percent-markup-not-50-percent-margin"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Worked examples in USD.",
  "faqs": [
    {
      "q": "How is break-even units calculated?",
      "a": "Fixed costs divided by contribution per unit: $5,000 / $20 = 250 units."
    },
    {
      "q": "What revenue is that?",
      "a": "250 units at $50 is $12,500 of revenue."
    },
    {
      "q": "What if price rises to $55?",
      "a": "Contribution becomes $25 and break-even falls to 200 units."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Divide fixed costs by contribution per unit. If you sell at $50 and each unit costs $30 in variable costs, contribution is $20. Covering $5,000 of fixed costs needs $5,000 / $20 = 250 units, which is $12,500 of revenue. Sell 251 units and the business starts making operating profit; sell 200 and it loses $1,000. Our break-even calculator at /tools/break-even/ does this for any combination."
    },
    {
      "heading": "The formula",
      "content": "Fixed costs are the bills you pay even at zero sales: rent, salaries, software, insurance. Variable costs rise with each unit: product, packaging, shipping you absorb, payment fees.",
      "formula": "Break-Even Units = Fixed Costs / (Price - Variable Cost per Unit)",
      "table": {
        "headers": [
          "Price",
          "Variable cost",
          "Contribution",
          "Units to cover $5,000"
        ],
        "rows": [
          [
            "$45",
            "$30",
            "$15",
            "334 units"
          ],
          [
            "$50",
            "$30",
            "$20",
            "250 units"
          ],
          [
            "$55",
            "$30",
            "$25",
            "200 units"
          ],
          [
            "$50",
            "$25",
            "$25",
            "200 units"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "A small workshop pays $5,000 a month in rent, one salary and software. It sells a product at $50 with $30 of materials, packaging and fees per unit. Contribution is $20, so break-even is 250 units a month, roughly 9 units a day over 28 selling days. If the owner negotiates materials down so variable cost falls to $25, contribution rises to $25 and break-even falls to 200 units. A $5 cost saving is worth as much as a $5 price rise here, and often easier to win."
    },
    {
      "heading": "Watch the assumptions",
      "content": "Break-even assumes price and variable cost stay constant and that everything produced is sold. Discounts, returns and waste all reduce real contribution. Recalculate whenever a major cost changes, and treat break-even as a floor to clear with room to spare, not a target to aim at exactly.",
      "bulletPoints": [
        "Include payment fees in variable cost.",
        "Round units up; you cannot sell part of a unit.",
        "Fixed costs step up when you hire or expand."
      ]
    }
  ]
},
{
  "id": "article-24",
  "slug": "freelance-75-hour-salary",
  "title": "Freelance Rate to Salary: What $75 an Hour Really Means",
  "category": "FREELANCE",
  "readTime": "",
  "snippet": "$75 an hour at 1,000 billable hours is $75,000 of revenue before tax, costs and unpaid time — not a $75,000 salary.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FREELANCE,
  "relatedToolIds": [
    "calc-freelance",
    "calc-salary"
  ],
  "relatedArticleSlugs": [
    "freelancer-pricing-formula",
    "salary-to-hourly-and-take-home-pay"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Illustrative figures in USD; tax depends on country and status.",
  "faqs": [
    {
      "q": "What salary is $75 an hour?",
      "a": "At 1,000 billable hours it is $75,000 revenue; after tax and business costs, take-home is far lower."
    },
    {
      "q": "Why not multiply by 2,080 hours?",
      "a": "Freelancers cannot bill every working hour; marketing, admin and holidays are unpaid."
    },
    {
      "q": "How many billable hours is realistic?",
      "a": "Many freelancers bill 800 to 1,200 hours a year; use your own tracked number."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "$75 an hour sounds like a strong salary until you count billable hours. Employees are paid for roughly 2,080 hours a year including holidays and sick days. A freelancer bills only the hours clients pay for. At 1,000 billable hours, $75 an hour produces $75,000 of revenue. From that come income tax, health insurance, retirement saving, software, equipment and the unpaid hours spent marketing and doing admin. The rate is not the salary; it is the top line of a small business."
    },
    {
      "heading": "From rate to revenue",
      "content": "Our freelance rate calculator at /tools/freelance-rate/ works backwards from the income you need to the rate you must charge.",
      "formula": "Annual Revenue = Hourly Rate x Billable Hours",
      "table": {
        "headers": [
          "Billable hours",
          "Revenue at $75/hour"
        ],
        "rows": [
          [
            "800 hours",
            "$60,000"
          ],
          [
            "1,000 hours",
            "$75,000"
          ],
          [
            "1,200 hours",
            "$90,000"
          ],
          [
            "1,500 hours",
            "$112,500"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Suppose a designer bills 1,000 hours at $75, earning $75,000. Business costs are $6,000, leaving $69,000 before tax. If tax and social charges take an effective 25% of that, take-home is about $51,750. Compare an employee on a $60,000 salary whose employer also pays payroll taxes, insurance and pension contributions on top. The freelancer at $75 an hour and the employee at $60,000 may end in a similar place, which surprises people who compare the hourly rate directly with a salary divided by 2,080."
    },
    {
      "heading": "Setting your rate properly",
      "content": "Start from the take-home income you need, add tax and business costs, add a buffer for quiet months, then divide by realistic billable hours. If the resulting rate looks high, the honest levers are more billable hours, lower costs, or higher-value work — not pretending every hour is billable.",
      "bulletPoints": [
        "Track billable hours for a month before trusting an estimate.",
        "Price in holidays and sick days yourself; no employer does it.",
        "Review the rate yearly as costs change."
      ]
    }
  ]
},
{
  "id": "article-25",
  "slug": "landed-cost-12-dollar-product",
  "title": "Landed Cost Example: From $12 Product to True Unit Cost",
  "category": "E-COMMERCE",
  "readTime": "",
  "snippet": "A $12 factory product can cost $16.64 landed once freight, duty, insurance and packaging are added — price from $16.64, not $12.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES['E-COMMERCE'],
  "relatedToolIds": [
    "calc-landed-cost",
    "calc-margin"
  ],
  "relatedArticleSlugs": [
    "landed-cost-and-tariffs-guide",
    "how-to-price-a-product"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Example rates only; confirm duty and freight for your shipment.",
  "faqs": [
    {
      "q": "What is landed cost?",
      "a": "The full cost of getting one unit ready to sell: product, freight, duty, insurance and packaging."
    },
    {
      "q": "How much above factory price is typical?",
      "a": "In this example 38.7% above; it varies by lane, duty rate and order size."
    },
    {
      "q": "Why does order size matter?",
      "a": "Fixed shipment costs spread over more units lower the per-unit freight and fees."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "A product quoted at $12 from the factory rarely costs $12 by the time it sits in your stockroom. Add freight of $2.40 per unit, import duty of $1.20 (10% of the $12 value in this example), insurance of $0.24 and packaging of $0.80, and the true landed cost is $16.64 per unit. Pricing from $12 instead of $16.64 overstates your margin by $4.64 on every sale. Our landed cost calculator at /tools/landed-cost/ builds this up line by line."
    },
    {
      "heading": "The build-up",
      "content": "Duty rates and freight quotes are specific to product, origin and destination; the percentages here are an example, so confirm your own with your carrier and customs authority.",
      "formula": "Landed Cost = Product + Freight + Duty + Insurance + Packaging",
      "table": {
        "headers": [
          "Cost line",
          "Per unit"
        ],
        "rows": [
          [
            "Factory price",
            "$12.00"
          ],
          [
            "Freight",
            "$2.40"
          ],
          [
            "Import duty (10% example)",
            "$1.20"
          ],
          [
            "Insurance",
            "$0.24"
          ],
          [
            "Packaging",
            "$0.80"
          ],
          [
            "Total landed cost",
            "$16.64"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Order 500 units. Total landed spend is 500 x $16.64 = $8,320, against a factory invoice of $6,000. If you price for a 50% margin from the true cost, price is $16.64 / 0.50 = $33.28. If you mistakenly price for 50% margin from $12, you charge $24.00 and your real margin is ($24.00 - $16.64) / $24.00 = 30.7%. The product did not change; only the honesty of the cost base did."
    },
    {
      "heading": "Reducing landed cost",
      "content": "Larger orders spread fixed fees, slower freight usually costs less per unit, and correct tariff classification avoids overpaying duty. Each saving drops straight into margin if price stays put.",
      "bulletPoints": [
        "Get freight quotes per unit at your real order size.",
        "Confirm duty classification before shipping.",
        "Reprice when freight rates move."
      ]
    }
  ]
},
{
  "id": "article-26",
  "slug": "late-payment-interest-2000-invoice",
  "title": "Late Payment Interest on a $2,000 Invoice, 30 Days Late",
  "category": "FINANCE",
  "readTime": "",
  "snippet": "At an agreed 12.75% annual rate, a $2,000 invoice paid 30 days late accrues $20.96 of interest, before any recovery fee.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
  "relatedToolIds": [
    "calc-late-interest",
    "calc-freelance"
  ],
  "relatedArticleSlugs": [
    "late-payment-interest-and-commercial-debt",
    "net-30-payment-terms-explained"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "sources": [
    {
      "label": "UK late payment legislation (GOV.UK)",
      "url": "https://www.gov.uk/late-commercial-payments-interest-debt-recovery"
    }
  ],
  "disclaimer": "General information, not legal advice; verify rates and rights locally.",
  "faqs": [
    {
      "q": "How much interest on $2,000 for 30 days?",
      "a": "At 12.75% a year: $2,000 x 0.1275 x 30/365 = $20.96."
    },
    {
      "q": "What is the daily amount?",
      "a": "About $0.70 per day at that rate."
    },
    {
      "q": "Can I always charge it?",
      "a": "Only if your contract allows it or local law grants statutory interest; agree terms before work starts."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Interest on a late invoice is principal multiplied by the annual rate, scaled by the fraction of the year overdue. For a $2,000 invoice, 30 days late, at an agreed 12.75% annual rate: $2,000 x 0.1275 x 30 / 365 = $20.96. The daily accrual is about $0.70. If your contract also allows a fixed recovery fee, that is added on top. Our late payment interest calculator at /tools/late-payment-interest/ computes exact figures for your dates and rate."
    },
    {
      "heading": "The formula",
      "content": "Use the rate in your contract or the statutory rate where one applies. In the UK, for example, statutory interest for late commercial payments is the Bank of England base rate plus 8%, with fixed compensation tiers; other countries differ, so check official guidance.",
      "formula": "Interest = Principal x Annual Rate x Days Late / 365",
      "table": {
        "headers": [
          "Days late",
          "Interest at 12.75% on $2,000"
        ],
        "rows": [
          [
            "15 days",
            "$10.48"
          ],
          [
            "30 days",
            "$20.96"
          ],
          [
            "60 days",
            "$41.92"
          ],
          [
            "90 days",
            "$62.88"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "A freelancer invoices $2,000 on Net 30 terms with a written late-interest clause at 12.75% a year. The client pays 30 days after the due date. Interest is $20.96, so the correct settlement is $2,020.96 plus any agreed recovery fee. The amount is modest; the real value of the clause is behavioural. Clients who know interest accrues daily tend to pay closer to the due date, and the clause gives you a professional, pre-agreed basis for the conversation instead of an awkward surprise."
    },
    {
      "heading": "Protect yourself before the invoice",
      "content": "Agree payment terms and late interest in writing before work begins, print the exact due date on the invoice, and send reminders before and on the due date. Interest you never had the right to charge helps nobody.",
      "bulletPoints": [
        "Written terms first, invoice second.",
        "Remind before the due date, not only after.",
        "Check statutory rights in your country."
      ]
    }
  ]
},
{
  "id": "article-27",
  "slug": "compound-interest-10000-10-years",
  "title": "Compound Interest: $10,000 at 8% for 10 Years, With and Without Monthly Saving",
  "category": "INVESTING",
  "readTime": "",
  "snippet": "$10,000 at 8% for 10 years grows to about $21,589 alone; adding $500 a month takes it to about $113,669.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.INVESTING,
  "relatedToolIds": [
    "calc-compound",
    "calc-salary"
  ],
  "relatedArticleSlugs": [
    "compound-interest-explained"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Illustration only, not investment advice; returns are not guaranteed.",
  "faqs": [
    {
      "q": "What does $10,000 become at 8% in 10 years?",
      "a": "About $21,589 with monthly compounding and no additions."
    },
    {
      "q": "What does adding $500 a month do?",
      "a": "It brings the total to about $113,669, of which $70,000 is money paid in."
    },
    {
      "q": "Is 8% guaranteed?",
      "a": "No. It is an illustration; real returns vary and can be negative."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Compound growth rewards time and regular additions. $10,000 invested at an assumed 8% annual return, compounded monthly, becomes about $21,589 after 10 years with nothing added. Add $500 every month and the same account reaches about $113,669. Of that, $70,000 is money paid in ($10,000 initial plus 120 payments of $500) and about $43,669 is growth. The monthly habit contributes more than the starting lump sum, which is encouraging news for people starting small. Our compound interest calculator at /tools/compound-interest/ models your own numbers."
    },
    {
      "heading": "The formula",
      "content": "Each month the balance grows by the monthly rate, then your contribution is added. Small rate differences compound into large gaps over long periods.",
      "formula": "Future Value = P(1+r)^n + PMT x [((1+r)^n - 1) / r]",
      "table": {
        "headers": [
          "Scenario",
          "Paid in",
          "Value after 10 years"
        ],
        "rows": [
          [
            "$10,000 only",
            "$10,000",
            "About $21,589"
          ],
          [
            "$10,000 + $250/month",
            "$40,000",
            "About $67,629"
          ],
          [
            "$10,000 + $500/month",
            "$70,000",
            "About $113,669"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Why does the $500-a-month version grow so much faster? Because contributions made early compound for almost the full decade, and growth itself starts earning growth. By the final years, the annual increase on a balance above $100,000 at 8% is over $8,000, more than the $6,000 contributed that year. That crossover, where growth out-earns contributions, is the point compounding becomes visible. Starting five years earlier usually beats doubling contributions later, because time is the one input money cannot buy back."
    },
    {
      "heading": "Honest caveats",
      "content": "An 8% return is an assumption, not a promise. Markets fall as well as rise, fees and tax reduce returns, and inflation erodes purchasing power. Use the calculator to compare habits and timelines, not to forecast a guaranteed balance.",
      "bulletPoints": [
        "Start early; time does heavy lifting.",
        "Automate contributions so they survive busy months.",
        "Keep fees low; they compound too."
      ]
    }
  ]
},
{
  "id": "article-28",
  "slug": "loan-20000-monthly-payment",
  "title": "Borrowing $20,000: What the Monthly Payment Really Costs",
  "category": "FINANCE",
  "readTime": "",
  "snippet": "A $20,000 loan at 6% over 5 years costs $386.66 a month and $3,199.36 in total interest.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.FINANCE,
  "relatedToolIds": [
    "calc-loan-emi",
    "calc-compound"
  ],
  "relatedArticleSlugs": [
    "understanding-loan-amortization-emi"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Illustrative figures; your lender quote governs.",
  "faqs": [
    {
      "q": "What is the payment on $20,000 at 6% for 5 years?",
      "a": "$386.66 per month over 60 payments."
    },
    {
      "q": "How much interest in total?",
      "a": "About $3,199.36 over the life of the loan."
    },
    {
      "q": "Does a longer term help?",
      "a": "It lowers the payment but raises total interest; compare both numbers."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "A $20,000 loan at 6% annual interest repaid over 5 years costs $386.66 a month. Over 60 payments you hand back $23,199.36, meaning interest totals $3,199.36. The monthly payment is the number lenders advertise; the total interest is the number that tells you what borrowing actually cost. Our loan EMI calculator at /tools/loan-emi/ shows both for any amount, rate and term."
    },
    {
      "heading": "How the payment is set",
      "content": "Each payment covers that month interest on the remaining balance plus a slice of principal. Early payments are interest-heavy; later payments mostly repay principal.",
      "formula": "EMI = P x r x (1+r)^n / ((1+r)^n - 1)",
      "table": {
        "headers": [
          "Term at 6% on $20,000",
          "Monthly payment",
          "Total interest"
        ],
        "rows": [
          [
            "3 years",
            "$608.44",
            "About $1,903.84"
          ],
          [
            "5 years",
            "$386.66",
            "About $3,199.36"
          ],
          [
            "7 years",
            "$292.17",
            "About $4,542.28"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Stretching the same loan from 5 years to 7 years drops the payment by about $94 a month, which can feel like relief. But total interest rises from about $3,199 to about $4,542, an extra $1,343 for the same $20,000. Shortening to 3 years raises the payment to $608.44 and cuts interest to about $1,904. Neither choice is automatically right; the question is whether the lower payment protects your cash flow enough to justify the extra interest. Compare total cost, not only the monthly figure, and check for arrangement fees and early-repayment charges that sit outside the interest rate."
    },
    {
      "heading": "Before you sign",
      "content": "Confirm the APR, total repayable amount, fees and early-repayment terms in writing. If you can overpay without penalty, even small extra payments early in the term cut interest disproportionately, because they reduce the balance every later month interest is charged on.",
      "bulletPoints": [
        "Compare total repayable, not just monthly payment.",
        "Check fees and early-repayment penalties.",
        "Overpay early if the contract allows it free."
      ]
    }
  ]
},
{
  "id": "article-29",
  "slug": "conversion-rate-cpa-example",
  "title": "Conversion Rate and CPA: 10,000 Visitors, 250 Sales",
  "category": "MARKETING",
  "readTime": "",
  "snippet": "10,000 visitors producing 250 sales is a 2.5% conversion rate; $1,500 of ad spend for those sales is a $6.00 cost per acquisition.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
  "relatedToolIds": [
    "calc-cr-cpa",
    "calc-roas"
  ],
  "relatedArticleSlugs": [
    "conversion-rate-and-cpa-guide",
    "roas-3x-vs-4x-profit"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Worked examples in USD.",
  "faqs": [
    {
      "q": "What is a 2.5% conversion rate?",
      "a": "250 sales from 10,000 visitors: 250 / 10,000 = 2.5%."
    },
    {
      "q": "How is CPA calculated?",
      "a": "Ad spend divided by sales: $1,500 / 250 = $6.00 per sale."
    },
    {
      "q": "What CPA can I afford?",
      "a": "Less than gross profit per order; at $32 gross profit, a $6 CPA leaves room for overheads."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Conversion rate is sales divided by visitors. If 10,000 visitors produce 250 sales, conversion rate is 2.5%. Cost per acquisition (CPA) is ad spend divided by sales: $1,500 of spend for 250 sales is $6.00 per sale. Together these two numbers tell you whether traffic is turning into customers and what each customer costs. Our conversion rate and CPA calculator at /tools/conversion-rate-cpa/ computes both from your figures."
    },
    {
      "heading": "The formulas",
      "content": "Judge CPA against gross profit per order, not revenue. A $6 CPA is excellent on an order with $32 of gross profit and fatal on one with $4.",
      "formula": "Conversion Rate = Sales / Visitors\nCPA = Ad Spend / Sales",
      "table": {
        "headers": [
          "Visitors",
          "Sales",
          "Conversion rate",
          "CPA on $1,500 spend"
        ],
        "rows": [
          [
            "10,000",
            "250",
            "2.5%",
            "$6.00"
          ],
          [
            "10,000",
            "500",
            "5.0%",
            "$3.00"
          ],
          [
            "20,000",
            "250",
            "1.25%",
            "$6.00"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "A store sells an $80 product with $48 of direct costs, leaving $32 gross profit per order. Ads bring 10,000 visitors and 250 sales for $1,500. Revenue is $20,000, gross profit is $8,000, and after ad spend contribution is $6,500. Now improve the product page so conversion rises from 2.5% to 3.5% on the same traffic: sales become 350, CPA falls to about $4.29, and contribution rises to $9,700. No extra ad spend was needed; the same visitors simply bought more often. That is why conversion work often beats buying more traffic."
    },
    {
      "heading": "Improving the numbers",
      "content": "Match the ad promise to the landing page, show price and delivery clearly, remove checkout friction, and test one change at a time so you know what worked. Measure over enough visitors that a handful of sales cannot swing the rate wildly.",
      "bulletPoints": [
        "Compare CPA with gross profit per order.",
        "Conversion gains multiply existing traffic.",
        "Avoid judging on tiny visitor counts."
      ]
    }
  ]
},
{
  "id": "article-30",
  "slug": "customer-ltv-example",
  "title": "Customer Lifetime Value Example: What One Customer Is Worth",
  "category": "MARKETING",
  "readTime": "",
  "snippet": "A customer spending $60 four times a year for three years at 40% margin is worth $288 of gross profit — that caps what you can pay to acquire them.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.MARKETING,
  "relatedToolIds": [
    "calc-ltv",
    "calc-cr-cpa"
  ],
  "relatedArticleSlugs": [
    "customer-ltv-guide",
    "conversion-rate-cpa-example"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Worked examples in USD.",
  "faqs": [
    {
      "q": "How is LTV calculated here?",
      "a": "Average order $60 x 4 orders a year x 3 years x 40% margin = $288 gross profit."
    },
    {
      "q": "Why use margin, not revenue?",
      "a": "Revenue overstates value; only gross profit can pay for acquisition and overheads."
    },
    {
      "q": "What acquisition cost is safe?",
      "a": "Well below $288; many businesses target LTV at least three times acquisition cost."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Customer lifetime value should be measured in gross profit, not revenue. Take a customer who spends $60 per order, orders 4 times a year, stays 3 years, and buys at a 40% gross margin. Lifetime revenue is $60 x 4 x 3 = $720, but lifetime gross profit is $720 x 40% = $288. That $288 is the ceiling on what acquiring this customer can cost before you lose money, and a sensible business stays far below the ceiling. Our customer LTV calculator at /tools/customer-ltv/ runs your own inputs."
    },
    {
      "heading": "The formula",
      "content": "Each input is an average, so LTV is a planning number, not a promise about any individual customer.",
      "formula": "LTV (gross profit) = Average Order x Orders per Year x Years x Gross Margin",
      "table": {
        "headers": [
          "Customer type",
          "Lifetime revenue",
          "LTV at 40% margin"
        ],
        "rows": [
          [
            "$60 x 4/year x 3 years",
            "$720",
            "$288"
          ],
          [
            "$60 x 2/year x 2 years",
            "$240",
            "$96"
          ],
          [
            "$90 x 4/year x 3 years",
            "$1,080",
            "$432"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Suppose acquiring a customer costs $50 in ads. Against an LTV of $288, the ratio is 5.76 to 1, leaving room for overheads and profit. If acquisition cost rises to $150, the ratio falls to 1.92 to 1 and the same customer barely covers overheads. Notice the levers: raising average order value, order frequency, retention or margin all lift LTV, and retention is often cheapest because existing customers need no acquisition spend. A small improvement in years retained beats a large discount to win new buyers who leave quickly."
    },
    {
      "heading": "Using LTV well",
      "content": "Segment customers before averaging; a few heavy buyers can hide many one-time purchasers. Revisit LTV as cohorts age, and never spend against revenue-based LTV as if it were profit.",
      "bulletPoints": [
        "Measure LTV in gross profit.",
        "Retention lifts LTV without ad spend.",
        "Watch cohort behaviour, not only averages."
      ]
    }
  ]
},
{
  "id": "article-31",
  "slug": "salary-60000-hourly-rate",
  "title": "What Is $60,000 a Year Per Hour?",
  "category": "PAYROLL",
  "readTime": "",
  "snippet": "$60,000 a year over 2,080 working hours is $28.85 an hour before tax; take-home depends on your effective tax rate.",
  tagColorClass: ARTICLE_CATEGORY_BADGE_CLASSES.PAYROLL,
  "relatedToolIds": [
    "calc-salary",
    "calc-freelance"
  ],
  "relatedArticleSlugs": [
    "salary-to-hourly-and-take-home-pay",
    "freelance-75-hour-salary"
  ],
  "publishedDate": "21 December 2026",
  "lastReviewedDate": "21 December 2026",
  "disclaimer": "Illustrative figures; tax depends on country and circumstances.",
  "faqs": [
    {
      "q": "What is $60,000 a year hourly?",
      "a": "$60,000 / 2,080 = $28.85 per hour before tax."
    },
    {
      "q": "What is take-home at 20% effective tax?",
      "a": "$48,000 a year, about $23.08 per working hour."
    },
    {
      "q": "Why 2,080 hours?",
      "a": "40 hours a week for 52 weeks, the standard full-time year."
    }
  ],
  "sections": [
    {
      "heading": "Direct answer",
      "content": "Divide annual salary by working hours. A full-time year at 40 hours a week for 52 weeks is 2,080 hours, so $60,000 a year is $60,000 / 2,080 = $28.85 an hour before tax. Take-home is lower: at an effective tax and deductions rate of 20%, net pay is $48,000 a year, or about $23.08 per working hour. Our net salary calculator at /tools/salary-tax/ applies your own effective rate."
    },
    {
      "heading": "The conversion",
      "content": "Effective rate means total deductions divided by gross pay; it is usually lower than your top marginal tax band because lower bands are taxed less or not at all.",
      "formula": "Hourly Rate = Annual Salary / 2,080",
      "table": {
        "headers": [
          "Annual salary",
          "Gross per hour",
          "Net at 20% effective rate"
        ],
        "rows": [
          [
            "$40,000",
            "$19.23",
            "$32,000 a year"
          ],
          [
            "$60,000",
            "$28.85",
            "$48,000 a year"
          ],
          [
            "$80,000",
            "$38.46",
            "$64,000 a year"
          ],
          [
            "$100,000",
            "$48.08",
            "$80,000 a year"
          ]
        ]
      }
    },
    {
      "heading": "Worked example",
      "content": "Comparing a job offer with freelance work needs care. The $60,000 employee receives $28.85 an hour for all 2,080 hours including holidays, plus whatever the employer adds in pension, insurance and payroll taxes. A freelancer charging $28.85 an hour but billing only 1,000 hours earns $28,850 of revenue before tax and costs. That gap is why freelance rates look high beside salaries: the rate must cover unpaid time and benefits the employer normally funds. Use the salary figure for job comparisons and the freelance formula for pricing client work; mixing the two understates what self-employment must charge."
    },
    {
      "heading": "Check your own numbers",
      "content": "Use your contracted hours if they differ from 40 a week, and your real effective deduction rate from a payslip rather than a headline tax band. Overtime, bonuses and benefits change the comparison again.",
      "bulletPoints": [
        "2,080 hours is the standard full-time year.",
        "Effective rate beats marginal band for take-home.",
        "Benefits are part of employee pay."
      ]
    }
  ]
},
];

const OFFICIAL_SOURCES: Record<string, { label: string; url: string }[]> = {
  PAYMENTS: [
    { label: 'Stripe official pricing (US)', url: 'https://stripe.com/pricing' },
    { label: 'PayPal merchant fees (US)', url: 'https://www.paypal.com/us/webapps/mpp/merchant-fees' },
  ],
  FINANCE: [
    { label: 'UK late payment legislation (GOV.UK)', url: 'https://www.gov.uk/late-commercial-payments-interest-debt-recovery' },
  ],
};

export const ARTICLES_DATA: ArticleItem[] = RAW_ARTICLES_DATA.map((article) => ({
  ...article,
  readTime: '',
  lastReviewedDate: article.lastReviewedDate || '21 December 2026',
  sources: article.sources || OFFICIAL_SOURCES[article.category.toUpperCase()],
  tagColorClass:
    ARTICLE_CATEGORY_BADGE_CLASSES[article.category.toUpperCase()] || article.tagColorClass,
}));
