import { ToolItem } from '../types';

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'calc-fees',
    slug: 'payment-gateway-fees',
    name: 'Payment Gateway Fees',
    fullTitle: 'Payment Gateway Fee & Invoice Gross-Up Calculator',
    category: 'E-Commerce',
    guideArticleSlug: 'payment-gateway-fees-breakdown',
    description: 'Compare transaction processing fees for Stripe, PayPal, and custom gateways, or calculate the estimated invoice amount (based on your entered fee structure) needed to receive your target net payout.',
    metaDescription: 'Calculate payment processing fees for Stripe, PayPal, and merchant gateways. Estimate net payouts or solve for the gross invoice amount required to cover transaction costs.',
    keywords: [
      'payment fee calculator',
      'stripe processing fee calculator',
      'paypal merchant fees',
      'invoice gross up calculator',
      'credit card transaction fee estimate',
    ],
    tags: ['Stripe', 'PayPal', 'Net Payout', 'Invoicing', 'Gross-Up'],
    iconName: 'CreditCard',
    iconBgColor: 'bg-emerald-950/80 border border-emerald-800/40',
    iconColor: 'text-emerald-400',
    tagColor: 'text-emerald-800',
    featured: true,
    personaImageUrl: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Card payment checkout terminal illustrating gateway processing fees',
    relatedToolIds: ['calc-margin', 'calc-freelance', 'calc-landed-cost', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'Payment gateways charge a blended transaction fee consisting of a percentage of the total transaction value plus a fixed assessment fee per charge (such as standard US domestic benchmarks of 2.9% + $0.30 USD on Stripe or 3.49% + $0.49 USD on PayPal Checkout). When invoicing clients or setting digital product prices, estimating the processor deduction under your active fee schedule helps prevent unexpected margin erosion.',
      howItWorks: 'The calculator operates in two modes: Forward mode subtracts the entered payment processor fee schedule from a customer invoice to estimate your net settled payout. Reverse mode (gross-up) solves the algebra in reverse to estimate the invoice total to charge so that the remaining amount after modeled processor deductions matches your target take-home figure.',
      formulaExplanation: 'In forward calculations, the processing fee equals the transaction amount multiplied by the percentage rate plus the fixed fee. In reverse gross-up calculations, the fixed fee is added to your net target and divided by (1 minus the decimal percentage rate).',
      formulaMath: `Forward Calculation (Net Payout):
• Processing Fee = (Invoice Amount × Rate%) + Fixed Fee
• Net Settled Payout = Invoice Amount - Processing Fee

Reverse Calculation (Gross-Up Target):
• Required Invoice Amount = (Desired Net Payout + Fixed Fee) / (1 - (Rate% / 100))

Where:
• Invoice Amount: Total charged to the customer card
• Desired Net Payout: Target net cash balance you wish to retain
• Rate%: Gateway percentage fee as a percentage (e.g. 2.9 for 2.9%)
• Fixed Fee: Gateway per-transaction flat fee (e.g. $0.30)`,
      stepByStepExample: `Example: You are billing a client for $1,000.00 of consulting work via Stripe standard processing (2.9% + $0.30) and wish to take home exactly $1,000.00 net.

1. Identify inputs: Desired Net Payout = $1,000.00, Fixed Fee = $0.30, Percentage Rate = 0.029.
2. Sum the numerator: $1,000.00 + $0.30 = $1,000.30.
3. Compute the denominator: 1 - 0.029 = 0.971.
4. Divide: $1,000.30 / 0.971 = $1,030.18.

Verification:
• Customer pays: $1,030.18
• Stripe fee: ($1,030.18 × 0.029) + $0.30 = $29.88 + $0.30 = $30.18
• Net deposited into your account: $1,030.18 - $30.18 = $1,000.00 exactly.`,
      whenToUse: [
        'When writing client service agreements and setting payment terms where the client agrees to cover processing overhead.',
        'When establishing baseline retail prices on e-commerce storefronts like Shopify, WooCommerce, or custom checkouts.',
        'When assessing whether to offer alternative payment rails (such as ACH direct debit or SEPA bank transfers) for high-ticket invoices.',
        'When comparing merchant account quotes from different payment service providers.',
      ],
      commonMistakes: [
        'Adding 2.9% directly to your net target ($1,000 + $29 = $1,029). The processor deducts 2.9% from the new $1,029 total ($29.84 + $0.30 = $30.14), leaving you short with only $998.86.',
        'Overlooking cross-border assessment fees (typically an extra 1.0% to 1.5%) when accepting payments from international cardholders.',
        'Forgetting that currency conversion fees (typically 1.0% to 2.0%) may apply if your payout bank account currency differs from the transaction currency.',
      ],
      practicalTips: [
        'For domestic B2B transactions above $2,000, consider encouraging ACH direct debit or bank wires, whose fees are often capped, depending on the provider.',
        'Check whether your transaction volume qualifies for Level 2 or Level 3 corporate card data processing, which can reduce interchange costs on B2B transactions.',
        'Remember that payment processing fees are standard ordinary business operating expenses and are generally tax deductible.',
      ],
      faqs: [
        {
          q: 'Why does simple addition fail when trying to cover payment fees?',
          a: 'When you increase the invoice price, the payment gateway applies its percentage fee to the entire new transaction total. To offset this compounding effect, you must divide by (1 - Rate%) rather than multiplying.',
        },
        {
          q: 'Are payment processing fees consistent across all credit card brands?',
          a: 'Aggregated gateways like Stripe and PayPal generally charge uniform blended rates for domestic Visa, Mastercard, and Discover. However, American Express, international cards, and commercial corporate purchasing cards may carry higher underlying interchange or cross-border surcharges depending on your processor agreement.',
        },
        {
          q: 'Is it legal to pass payment gateway processing fees onto customers?',
          a: 'Rules regarding credit card surcharges vary by country and state. In many jurisdictions, surcharge transparency rules require clear disclosure before checkout, and some regions cap surcharges to the actual cost of processing or prohibit surcharges on debit card transactions.',
        },
      ],
    },
  },
  {
    id: 'calc-margin',
    slug: 'profit-margin',
    name: 'Profit Margin & Markup',
    fullTitle: 'Profit Margin, Markup & Selling Price Calculator',
    category: 'Finance & Margins',
    guideArticleSlug: 'margin-vs-markup-guide',
    description: 'Calculate gross profit, profit margin percentage, markup percentage, and required selling price for target margin thresholds.',
    metaDescription: 'Free profit margin and markup calculator. Calculate gross profit, cost of goods sold (COGS), margin vs markup percentage, and optimal selling prices.',
    keywords: [
      'profit margin calculator',
      'markup calculator',
      'margin vs markup formula',
      'gross profit percentage',
      'retail pricing calculator',
    ],
    tags: ['Real-Time', 'Retail', 'Gross Profit', 'Pricing', 'Markup'],
    iconName: 'TrendingUp',
    iconBgColor: 'bg-blue-950/80 border border-blue-800/40',
    iconColor: 'text-blue-400',
    tagColor: 'text-blue-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Financial spreadsheet and calculator for gross profit margin and markup math',
    relatedToolIds: ['calc-breakeven', 'calc-landed-cost', 'calc-fees', 'calc-roas'],
    detailedGuide: {
      whatIsIt: 'Profit margin and markup are two foundational financial metrics used to evaluate the profitability of a product or service. Although both metrics use the exact same dollar profit figure, they express that profit relative to different baselines: markup measures profit relative to cost, whereas profit margin measures profit relative to revenue.',
      howItWorks: 'Enter your product cost (Cost of Goods Sold / COGS) and selling price (revenue). The calculator computes gross profit in dollars, gross margin percentage, markup percentage, and the required selling price multiplier for various target margin tiers in real time.',
      formulaExplanation: 'Gross profit is selling price minus product cost. Margin divides gross profit by selling price and multiplies by 100. Markup divides gross profit by product cost and multiplies by 100. To find the required price for a target margin, cost is divided by (1 minus the margin percentage as a decimal).',
      formulaMath: `Gross Profit = Selling Price - Cost Price

Profit Margin (%) = ((Selling Price - Cost Price) / Selling Price) × 100
Markup Percentage (%) = ((Selling Price - Cost Price) / Cost Price) × 100

Target Selling Price = Cost Price / (1 - (Target Margin % / 100))

Where:
• Selling Price: Final price charged to the buyer (revenue)
• Cost Price: Direct cost to produce or acquire the item (COGS)
• Gross Profit: Dollar difference between revenue and product cost`,
      stepByStepExample: `Example: A manufacturer produces a handcrafted item for $40.00 and sells it for $100.00.

1. Gross Profit = $100.00 - $40.00 = $60.00.
2. Profit Margin = ($60.00 / $100.00) × 100 = 60.0%. (This means $0.60 of every dollar taken in remains as gross profit).
3. Markup = ($60.00 / $40.00) × 100 = 150.0%. (The selling price is 150% higher than the baseline cost).

Target Margin Application:
If the manufacturer wants a true 70% profit margin on a $40.00 item:
• Required Price = $40.00 / (1 - 0.70) = $40.00 / 0.30 = $133.33.`,
      whenToUse: [
        'When establishing wholesale catalog pricing and recommended retail prices (MSRP).',
        'When analyzing product lines to identify low-margin SKUs that consume disproportionate working capital.',
        'When planning promotional discounts to ensure price reductions do not cause negative unit economics.',
        'When negotiating volume purchase discounts with suppliers or wholesale distributors.',
      ],
      commonMistakes: [
        'Confusing 50% markup with 50% margin. Multiplying a $50 cost by 1.5 results in a $75 price, which yields a 33.3% margin ($25 / $75), not a 50% margin.',
        'Focusing solely on gross margin while forgetting operating expenses (rent, software, paid ad spend, customer returns).',
        'Assuming a 100% margin is achievable on physical products. Margin cannot reach or exceed 100% unless product cost is zero or negative.',
      ],
      practicalTips: [
        'In traditional retail, "keystone pricing" refers to a 100% markup (Cost × 2), which yields an exact 50% gross margin.',
        'Software and digital goods typically target 75% to 90% gross margins to accommodate customer acquisition and ongoing engineering costs.',
        'Regularly review your landed costs (shipping, materials, duties) as cost fluctuations directly squeeze profit margins if retail prices remain static.',
      ],
      faqs: [
        {
          q: 'What is the main difference between margin and markup?',
          a: 'Markup represents the percentage added to your wholesale cost to arrive at a selling price. Margin represents the percentage of the final selling price that remains as profit after deducting product cost.',
        },
        {
          q: 'What is a typical healthy profit margin for e-commerce?',
          a: 'As an indicative example only, some physical e-commerce stores aim for gross profit margins between 45% and 65% before accounting for marketing ad spend, payment fees, fulfillment, and returns.',
        },
        {
          q: 'Can markup be higher than 100%?',
          a: 'Yes. Markup can be 100%, 300%, 1,000%, or higher. For example, if an item costs $10 and is sold for $50, the markup is 400% (($50 - $10) / $10 × 100), while the margin is 80% (($50 - $10) / $50 × 100).',
        },
      ],
    },
  },
  {
    id: 'calc-breakeven',
    slug: 'break-even',
    name: 'Break-Even Point',
    fullTitle: 'Break-Even Point & Unit Volume Analysis Calculator',
    category: 'Finance & Margins',
    guideArticleSlug: 'how-to-calculate-break-even',
    description: 'Determine the minimum unit sales volume required under your cost assumptions and gross revenue needed to cover fixed operating overheads and per-unit variable costs.',
    metaDescription: 'Calculate your business break-even point in units and revenue. Analyze fixed overhead, variable unit costs, and contribution margin ratios.',
    keywords: [
      'break even calculator',
      'break even point formula',
      'contribution margin calculator',
      'fixed costs vs variable costs',
      'business break even analysis',
    ],
    tags: ['Fixed Costs', 'Units Target', 'Contribution', 'Safety Buffer', 'Overhead'],
    iconName: 'Scale',
    iconBgColor: 'bg-amber-950/80 border border-amber-800/40',
    iconColor: 'text-amber-400',
    tagColor: 'text-amber-800',
    personaImageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Business growth chart and financial table illustrating break-even volume analysis',
    relatedToolIds: ['calc-margin', 'calc-landed-cost', 'calc-roas', 'calc-fees'],
    detailedGuide: {
      whatIsIt: 'Break-even analysis identifies the operating milestone where total business revenues equal total accumulated expenses (both fixed overhead and variable unit costs) under your cost assumptions. At the break-even point, net profit is zero; every additional unit sold beyond this milestone generates direct pre-tax contribution profit.',
      howItWorks: 'Enter your recurring fixed monthly expenses (rent, salaries, software subscriptions), your per-unit selling price, and your variable cost per unit (materials, shipping, per-order fees). The calculator determines your unit contribution margin, contribution margin ratio, break-even unit threshold, and total break-even revenue.',
      formulaExplanation: 'The unit contribution margin is the selling price minus the variable cost per unit. Dividing total fixed costs by this unit contribution margin gives the break-even volume in units. Multiplying the unit volume by the selling price gives the break-even revenue.',
      formulaMath: `Unit Contribution Margin = Selling Price - Variable Cost per Unit
Contribution Margin Ratio (%) = (Unit Contribution Margin / Selling Price) × 100

Break-Even Volume (Units) = Total Fixed Costs / Unit Contribution Margin
Break-Even Revenue ($) = Break-Even Volume (Units) × Selling Price

Where:
• Total Fixed Costs: Expenses that do not change with production volume (rent, insurance, base payroll)
• Variable Cost per Unit: Direct costs incurred with every single unit sold (materials, packaging, per-unit freight)
• Unit Contribution Margin: Dollar amount from each sale that goes toward covering fixed overhead`,
      stepByStepExample: `Example: A specialty coffee roaster has $3,000.00 in monthly fixed overhead (roastery rent, equipment lease, utilities). A bag of roasted coffee sells for $20.00 and has $8.00 in variable costs (green beans, valve bag, packaging, label).

1. Unit Contribution Margin = $20.00 - $8.00 = $12.00 per bag.
2. Contribution Margin Ratio = ($12.00 / $20.00) × 100 = 60.0%.
3. Break-Even Units = $3,000.00 / $12.00 = 250 bags per month.
4. Break-Even Revenue = 250 bags × $20.00 = $5,000.00 per month.

Interpretation:
The roaster must sell at least 250 bags each month to pay all bills. Bag #251 contributes $12.00 directly to pre-tax profit.`,
      whenToUse: [
        'When evaluating a new product launch or commercial venture to determine commercial feasibility.',
        'When assessing the impact of taking on new fixed overhead (e.g. hiring a full-time employee or signing an office lease).',
        'When testing price adjustments to see how price increases or cuts impact required sales volumes.',
        'When creating financial projections for bank loans, investors, or grant applications.',
      ],
      commonMistakes: [
        'Treating semi-variable costs (such as contractor hours or advertising spend) strictly as fixed costs.',
        'Ignoring volume-based tiered shipping discounts or raw material price increases when scaling production.',
        'Failing to plan for a safety buffer above the mathematical break-even point to withstand seasonal lulls or supply delays.',
      ],
      practicalTips: [
        'Maintain a 20% to 30% safety margin above your break-even volume to protect your business against unpredictable market shifts.',
        'Lower your break-even threshold by converting fixed overhead into variable costs (e.g. using third-party logistics fulfillment instead of leasing an entire warehouse).',
        'Analyze your product portfolio with individual contribution margins to prioritize high-margin inventory.',
      ],
      faqs: [
        {
          q: 'What is the difference between fixed costs and variable costs?',
          a: 'Fixed costs remain steady regardless of whether you sell zero units or 10,000 units (e.g. office rent, base salaries, accounting fees). Variable costs increase directly with each unit produced and sold (e.g. raw materials, packaging, transaction fees).',
        },
        {
          q: 'Why is contribution margin so important in break-even analysis?',
          a: 'Contribution margin shows how much cash each sale provides toward covering your ongoing fixed overhead. Once fixed overhead is 100% covered, the contribution margin on subsequent sales becomes pure operating profit.',
        },
        {
          q: 'How does lowering product price affect break-even volume?',
          a: 'Lowering the selling price reduces your unit contribution margin, which means you must sell significantly more units to cover the same fixed overhead.',
        },
      ],
    },
  },
  {
    id: 'calc-roas',
    slug: 'roas-calculator',
    name: 'ROAS & Ad Spend',
    fullTitle: 'Return on Ad Spend (ROAS), CPA & Campaign Profit Calculator',
    category: 'Marketing & Ads',
    guideArticleSlug: 'how-to-calculate-roas',
    description: 'Measure return on ad spend, cost per acquisition (CPA), gross profit, and true net profit after product COGS across digital advertising campaigns.',
    metaDescription: 'Free ROAS and ad spend calculator. Compute return on ad spend multiplier, cost per acquisition (CPA), break-even ROAS, and net campaign profit after product COGS.',
    keywords: [
      'roas calculator',
      'return on ad spend calculator',
      'cpa calculator',
      'break even roas formula',
      'ad spend profit calculator',
    ],
    tags: ['ROI', 'Marketing', 'Ad Spend', 'Campaigns', 'CPA'],
    iconName: 'Megaphone',
    iconBgColor: 'bg-rose-950/80 border border-rose-800/40',
    iconColor: 'text-rose-400',
    tagColor: 'text-rose-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Digital ad campaign analytics dashboard showing ROAS and revenue metrics',
    relatedToolIds: ['calc-cr-cpa', 'calc-ltv', 'calc-margin', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'Return on Ad Spend (ROAS) is a vital digital marketing metric that measures the gross revenue generated for every dollar invested in advertising. While top-line ROAS evaluates channel conversion efficiency, true campaign profitability requires subtracting both advertising spend and product manufacturing costs (COGS).',
      howItWorks: 'Enter your total ad budget, attributed sales revenue, number of conversions, and product unit COGS. The calculator computes your ROAS multiplier (e.g. 3.5x), Cost Per Acquisition (CPA), gross ad profit, True Net Profit after COGS, and your Break-Even ROAS threshold.',
      formulaExplanation: 'ROAS is calculated by dividing attributed revenue by total ad spend. CPA divides ad spend by total conversions. Break-even ROAS is calculated by dividing 1 by your gross profit margin decimal.',
      formulaMath: `ROAS Multiplier = Attributed Revenue / Total Ad Spend
ROAS Percentage (%) = (Attributed Revenue / Total Ad Spend) × 100

Cost Per Acquisition (CPA) = Total Ad Spend / Total Conversions
Break-Even ROAS = 1 / (Gross Profit Margin % / 100)

Revenue Minus Ad Spend (before COGS) = Attributed Revenue - Total Ad Spend
True Net Profit (After Spend & COGS) = Attributed Revenue - Total Ad Spend - COGS
True Campaign ROI (%) = (True Net Profit / (Total Ad Spend + COGS)) × 100`,
      stepByStepExample: `Example: An e-commerce brand spends $2,000.00 on Meta Ads, generating $8,000.00 in attributed revenue across 100 orders, with $3,200.00 in product manufacturing costs (COGS) (40% COGS / 60% gross margin).

1. ROAS Multiplier = $8,000.00 / $2,000.00 = 4.00x (400%).
2. Cost Per Acquisition (CPA) = $2,000.00 / 100 = $20.00 per customer order.
3. Gross Product Margin = ($8,000.00 - $3,200.00) / $8,000.00 = 60.0%.
4. Break-Even ROAS = 1 / 0.60 = 1.67x. (Any campaign ROAS above 1.67x generates positive net contribution).
5. Revenue Minus Ad Spend (before COGS) = $8,000.00 - $2,000.00 = $6,000.00.
6. True Net Profit (After Spend & COGS) = $8,000.00 - $2,000.00 - $3,200.00 = $2,800.00.
7. True Campaign ROI = ($2,800.00 / ($2,000.00 + $3,200.00)) × 100 = 53.8%.`,
      whenToUse: [
        'When evaluating performance across advertising platforms (Google Ads, Meta, TikTok, Amazon PPC, Pinterest).',
        'When deciding whether to scale daily ad budgets or pause underperforming ad sets.',
        'When calculating your break-even ROAS target to establish minimum bidding guardrails.',
        'When reporting marketing return on investment to stakeholders or agency clients.',
      ],
      commonMistakes: [
        'Confusing top-line ROAS with bottom-line profitability. A 2.0x ROAS sounds positive, but if your gross margin is only 40%, a 2.0x ROAS actually loses money on every sale.',
        'Relying solely on platform attribution without verifying total store blended MER (Marketing Efficiency Ratio).',
        'Evaluating high-repeat subscription products solely on first-order ROAS without factoring in customer lifetime value (LTV).',
      ],
      practicalTips: [
        'Always know your Break-Even ROAS before launching a paid campaign: Break-Even ROAS = 1 / Gross Margin (as a decimal, e.g. 1 / 0.40 = 2.50x).',
        'Track blended ROAS (Total Store Revenue / Total Ad Spend Across All Channels) to account for multi-touch customer journeys and organic spillover.',
        'Incorporate payment processing fees and return allowances when calculating net campaign profit.',
      ],
      faqs: [
        {
          q: 'What is considered a good ROAS in e-commerce?',
          a: 'There is no universal good ROAS: compare yours with your break-even ROAS (1 / gross margin as a decimal). As indicative examples, a store with a 50% to 65% gross margin breaks even between 2.00x and 1.54x, while an 80% margin breaks even at 1.25x.',
        },
        {
          q: 'How does ROAS differ from ROI?',
          a: 'ROAS compares gross revenue directly against advertising spend ($4 revenue per $1 ad spend). ROI measures net bottom-line profit against all associated costs including ad spend, product manufacturing, and overhead.',
        },
        {
          q: 'What is Break-Even ROAS and how do I calculate it?',
          a: 'Break-Even ROAS is the minimum ROAS needed so that advertising revenue minus product COGS exactly covers the ad spend. It is calculated by dividing 1 by your gross profit margin (e.g. 1 / 0.50 = 2.0x Break-Even ROAS for a 50% margin).',
        },
      ],
    },
  },
  {
    id: 'calc-cr-cpa',
    slug: 'conversion-rate-cpa',
    name: 'Conversion Rate & CPA',
    fullTitle: 'Website Conversion Rate, CPC & Cost Per Acquisition Calculator',
    category: 'Marketing & Ads',
    guideArticleSlug: 'conversion-rate-and-cpa-guide',
    description: 'Analyze traffic conversion efficiency, cost per click (CPC), cost per acquisition (CPA), and projected visitor traffic required for sales milestones.',
    metaDescription: 'Free conversion rate (CR) and CPA calculator. Compute website conversion efficiency, cost per click (CPC), and projected traffic volume required for sales goals.',
    keywords: [
      'conversion rate calculator',
      'cpa calculator',
      'cpc to cpa formula',
      'website conversion rate benchmark',
      'lead generation cost calculator',
    ],
    tags: ['Conversion %', 'CPA', 'Traffic Growth', 'Lead Gen', 'CPC'],
    iconName: 'Target',
    iconBgColor: 'bg-red-950/80 border border-red-800/40',
    iconColor: 'text-red-400',
    tagColor: 'text-red-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Web analytics charts showing conversion rate and cost per acquisition trends',
    relatedToolIds: ['calc-roas', 'calc-ltv', 'calc-margin', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'Conversion Rate (CR) measures the percentage of website visitors who complete a desired commercial action (such as placing an order, booking a consultation, or submitting a lead form). Pairing Conversion Rate with Cost Per Click (CPC) reveals your estimated Cost Per Acquisition (CPA) and highlights marketing funnel efficiency.',
      howItWorks: 'Enter your total visitor traffic (sessions or clicks), total conversions generated, total ad spend, and optional Average Order Value (AOV). The calculator provides your conversion percentage, Cost Per Acquisition (CPA), Cost Per Click (CPC), total generated revenue, and the required traffic volume needed to generate 100 sales.',
      formulaExplanation: 'Conversion Rate is calculated by dividing total conversions by total visitors and multiplying by 100. CPA is total ad spend divided by conversions (or CPC divided by the conversion rate decimal). CPC is total ad spend divided by total visitors.',
      formulaMath: `Conversion Rate (%) = (Total Conversions / Total Visitors) × 100
Cost Per Acquisition (CPA) = Total Ad Spend / Total Conversions = CPC / (CR% / 100)
Cost Per Click (CPC) = Total Ad Spend / Total Visitors

Estimated Revenue = Total Conversions × Average Order Value (AOV)
Traffic Required for 100 Sales = 100 / (CR% / 100)`,
      stepByStepExample: `Example: An e-commerce landing page receives 10,000 visitors from a $1,200.00 ad campaign, resulting in 250 completed checkout orders with an Average Order Value of $50.00.

1. Conversion Rate = (250 / 10,000) × 100 = 2.50%.
2. Cost Per Acquisition (CPA) = $1,200.00 / 250 = $4.80 per customer.
3. Cost Per Click (CPC) = $1,200.00 / 10,000 = $0.12 per click.
4. Total Gross Revenue = 250 × $50.00 = $12,500.00 (10.4x ROAS).
5. Traffic Required for 100 Sales = 100 / 0.025 = 4,000 visitors.`,
      whenToUse: [
        'When evaluating the business impact of conversion rate optimization (CRO) tests on landing pages.',
        'When forecasting sales volumes and estimating advertising budgets needed to reach revenue targets.',
        'When assessing performance differences between desktop and mobile checkout experiences.',
        'When benchmarking marketing channel efficiency (e.g. paid search vs. organic social).',
      ],
      commonMistakes: [
        'Evaluating traffic solely by volume without measuring conversion intent and quality.',
        'Comparing lead-generation conversion rates directly with e-commerce transaction conversion rates; benchmarks vary widely by industry, offer, and traffic source.',
        'Overlooking mobile friction such as slow page load speeds or multi-step checkout forms that suppress mobile CR.',
      ],
      practicalTips: [
        'Increasing conversion rate from 2.0% to 3.0% reduces your customer acquisition cost (CPA) by 33.3% without spending an extra dollar on advertising.',
        'Optimize page loading speeds and checkout usability, then measure the effect on your own conversion rate.',
        'Simplify checkout: reducing form fields and providing express payment options (Apple Pay, Google Pay, Shop Pay) significantly lifts conversion rates.',
      ],
      faqs: [
        {
          q: 'What is a typical average website conversion rate?',
          a: 'Benchmarks vary widely by industry, price point, traffic source, and device, so treat any published range as indicative only and compare mainly against your own history.',
        },
        {
          q: 'How are CPC and CPA mathematically linked?',
          a: 'CPA is directly proportional to CPC and inversely proportional to Conversion Rate: CPA = CPC / Conversion Rate. If your CPC is $1.00 and your conversion rate is 2.0% (0.02), your CPA is $1.00 / 0.02 = $50.00.',
        },
        {
          q: 'How does Average Order Value (AOV) impact CPA viability?',
          a: 'A higher AOV allows your business to tolerate a higher CPA while remaining profitable. If your AOV is $150 with a 60% gross margin ($90 profit), a $30 CPA is highly sustainable.',
        },
      ],
    },
  },
  {
    id: 'calc-landed-cost',
    slug: 'landed-cost',
    name: 'Landed Cost & Pricing',
    fullTitle: 'Landed Cost, Customs Duty & Retail Price Calculator',
    category: 'E-Commerce',
    guideArticleSlug: 'landed-cost-and-tariffs-guide',
    description: 'Calculate total unit landed cost (manufacturing, international freight, customs duties, packaging) and determine profitable retail selling prices.',
    metaDescription: 'Calculate total landed cost per unit including FOB manufacturing, international shipping, customs duty, tariffs, and packaging. Set profitable MSRP prices.',
    keywords: [
      'landed cost calculator',
      'customs duty calculator',
      'ecommerce landed cost formula',
      'import tariff calculator',
      'total landed cost per unit',
    ],
    tags: ['Landed Cost', 'Tariff', 'MSRP Pricing', 'Importing', 'COGS'],
    iconName: 'Package',
    iconBgColor: 'bg-lime-950/80 border border-lime-800/40',
    iconColor: 'text-lime-400',
    tagColor: 'text-lime-800',
    personaImageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Warehouse logistics shelves and cargo inventory illustrating import landed cost',
    relatedToolIds: ['calc-margin', 'calc-fees', 'calc-breakeven', 'calc-roas'],
    detailedGuide: {
      whatIsIt: 'Landed cost represents the complete, true expense required to manufacture, transport, clear through customs, insure, inspect, and package a physical product until it sits inside your fulfillment warehouse ready for dispatch to customers.',
      howItWorks: 'Enter your supplier unit FOB cost, international freight per unit, import customs tariff percentage, packaging cost, payment gateway fee schedule, and desired profit margin. The calculator computes the total landed cost per unit and solves for the required retail selling price that protects your target margin after payment processing deductions.',
      formulaExplanation: 'Customs duty is calculated on the duty basis you select: the FOB unit cost, or goods plus freight on the CIF basis. Total landed cost combines FOB cost, freight, customs duty, and packaging. The recommended retail price factors in both payment processing fees and your target profit margin.',
      formulaMath: `Customs Duty Cost = FOB Unit Cost × (Tariff % / 100)
Total Landed Cost per Unit = FOB Cost + Freight/Unit + Customs Duty + Packaging

Recommended Retail Price = (Total Landed Cost + Processor Fixed Fee per Txn) / (1 - (Processor Rate% / 100) - (Target Margin% / 100))
Break-Even Retail Price = (Total Landed Cost + Processor Fixed Fee per Txn) / (1 - (Processor Rate% / 100))

Note on Rounding: duty and landed cost are rounded to the nearest cent (half-up) before the recommended price is solved.`,
      stepByStepExample: `Example: You import a product manufactured overseas with a $15.00 FOB price. Ocean freight is $3.00 per unit, customs tariff is 6.0%, and custom packaging is $1.50. You target a 55% gross profit margin and expect standard 2.9% + $0.30 payment processing fees (modeled per single-unit transaction).

1. Customs Duty = $15.00 × 0.06 = $0.90 per unit.
2. Total Landed Cost = $15.00 + $3.00 + $0.90 + $1.50 = $20.40 per unit.
3. Compute pricing denominator: 1 - 0.029 (gateway) - 0.55 (margin) = 0.421.
4. Recommended Retail Price = ($20.40 + $0.30) / 0.421 = $20.70 / 0.421 = $49.17.
5. Break-Even Retail Price (0% margin) = ($20.40 + $0.30) / (1 - 0.029) = $20.70 / 0.971 = $21.32.

Verification Check:
• Selling Price: $49.17
• Landed Cost: $20.40
• Gateway Fee: ($49.17 × 0.029) + $0.30 = $1.73
• Net Gross Profit: $49.17 - $20.40 - $1.73 = $27.04 (exactly 55.0% of $49.17).`,
      whenToUse: [
        'When evaluating quotes from overseas or domestic manufacturing suppliers.',
        'When budgeting container-load sea freight versus air freight shipments.',
        'When setting MSRP catalog prices for wholesale distribution or direct-to-consumer stores.',
        'When auditing landed cost variances between product batches.',
      ],
      commonMistakes: [
        'Pricing retail products based solely on the supplier factory invoice (FOB) while forgetting freight and customs duties.',
        'Omitting payment processing fees when setting retail prices, which quietly erodes 3% of your profit margin on every checkout.',
        'Failing to account for port drayage, customs broker filing fees, or warehouse receiving charges in unit economics.',
      ],
      practicalTips: [
        'Obtain verified Harmonized System (HS / HTS) tariff classification codes from your customs broker before issuing manufacturing purchase orders.',
        'Compare Full Container Load (FCL) versus Less than Container Load (LCL) freight rates to optimize per-unit shipping expenses.',
        'Include a 3% to 5% buffer in your landed cost calculations to account for potential freight surcharges and exchange rate shifts.',
      ],
      faqs: [
        {
          q: 'What is FOB in manufacturing contracts?',
          a: 'FOB stands for Free On Board. It means the seller covers manufacturing and transport to the origin shipping port, but the buyer is responsible for ocean/air freight, marine insurance, import customs duties, and domestic delivery.',
        },
        {
          q: 'Why should payment gateway fees be included in landed cost pricing?',
          a: 'Payment processors charge fees on the full checkout transaction total. Omitting gateway fees from your retail pricing calculation means you absorb those fees directly from your net margin.',
        },
        {
          q: 'How do customs tariffs affect retail pricing?',
          a: 'Customs duties increase your baseline landed cost. If a tariff raises your unit cost by $2.00, keeping the same margin percentage requires raising the retail price by $2.00 / (1 − margin): $4.00 at a 50% margin, less at a lower margin.',
        },
      ],
    },
  },
  {
    id: 'calc-freelance',
    slug: 'freelance-rate',
    name: 'Freelance Rate Formula',
    fullTitle: 'Freelance Hourly, Day & Project Rate Pricing Calculator',
    category: 'Freelance',
    guideArticleSlug: 'freelancer-pricing-formula',
    description: 'Convert your target annual take-home salary into sustainable hourly, day, and weekly billing rates factoring self-employment taxes, healthcare, and non-billable hours.',
    metaDescription: 'Free freelance hourly rate and day rate calculator. Calculate sustainable consulting prices based on target take-home pay, self-employment taxes, and billable capacity.',
    keywords: [
      'freelance hourly rate calculator',
      'consultant day rate formula',
      'freelancer pricing calculator',
      'billable hours formula',
      'contractor rate calculator',
    ],
    tags: ['Hourly', 'Day Rate', 'Billable Hours', 'Solopreneur', 'Consulting'],
    iconName: 'Briefcase',
    iconBgColor: 'bg-indigo-950/80 border border-indigo-800/40',
    iconColor: 'text-indigo-400',
    tagColor: 'text-indigo-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Laptop workspace illustrating freelance hourly and day rate planning',
    relatedToolIds: ['calc-fees', 'calc-late-interest', 'calc-salary', 'calc-margin'],
    detailedGuide: {
      whatIsIt: 'When transitioning from salaried employment to independent freelancing or consulting, dividing annual salary by standard working hours (2,080 hours) leads to severe underpricing. Solopreneurs must self-fund taxes, health insurance, software subscriptions, unpaid sick leave, and non-billable business development hours.',
      howItWorks: 'Enter your desired annual net take-home salary, estimated income and self-employment taxes, annual business overhead, and expected annual billable hours. The calculator determines your total required gross revenue, minimum sustainable hourly rate, standard 8-hour day rate, and weekly pacing targets.',
      formulaExplanation: 'Total required gross revenue is calculated by summing your target take-home pay, estimated tax and insurance liabilities, and business operating overhead. Dividing this gross revenue by realistic annual billable hours gives your hourly billing rate.',
      formulaMath: `Base Required Revenue = Target Net Take-Home + Taxes & Health Insurance + Business Overhead
Profit & Growth Buffer = Base Required Revenue × (Buffer % / 100)
Total Required Gross Revenue = Base Required Revenue + Profit & Growth Buffer

Minimum Hourly Rate = Total Required Gross Revenue / Annual Billable Hours
Standard Day Rate (8 Hours) = Minimum Hourly Rate × 8
Weekly Gross Target = Total Required Gross Revenue / Active Working Weeks (typically 48 weeks)
Monthly Gross Target = Total Required Gross Revenue / 12

Where:
• Target Net Take-Home: Personal net disposable income after all expenses
• Taxes & Insurance: Estimated self-employment tax, income tax, and health/dental coverage
• Business Overhead: Software subscriptions, equipment amortization, legal, and hosting
• Buffer %: Reinvestment, emergency cushion, and business profit margin (e.g. 10%)
• Annual Billable Hours: Realistic client-facing hours (standard baseline: 1,000 hrs/yr)`,
      stepByStepExample: `Example: A consultant wants an annual net take-home income of $75,000.00. They anticipate $22,000.00 in self-employment/income taxes and health coverage, $8,000.00 in business overhead, a 10.0% profit/growth buffer, and 1,000 billable hours per year (approx. 20.8 billable hours/week across 48 active working weeks).

1. Base Required Revenue = $75,000.00 + $22,000.00 + $8,000.00 = $105,000.00 / year.
2. Profit & Growth Buffer (10%) = $105,000.00 × 0.10 = $10,500.00.
3. Total Required Gross Revenue = $105,000.00 + $10,500.00 = $115,500.00 / year.
4. Minimum Hourly Rate = $115,500.00 / 1,000 billable hours = $115.50 / hour.
5. Standard Day Rate (8h) = $115.50 × 8 = $924.00 / day.
6. Weekly Gross Target (48 weeks) = $115,500.00 / 48 = $2,406.25 / week.
7. Monthly Gross Target = $115,500.00 / 12 = $9,625.00 / month.`,
      whenToUse: [
        'When transitioning from full-time corporate employment to independent freelancing or agency consulting.',
        'When quoting fixed-fee client project proposals based on expected milestone duration.',
        'When reviewing and updating annual client retainer pricing.',
        'When evaluating whether an offered contract role meets your baseline earnings requirements.',
      ],
      commonMistakes: [
        'Dividing annual salary by 2,080 hours (40 hrs/week × 52 weeks). This assumes zero non-billable time, zero marketing, zero administrative overhead, and zero vacation time.',
        'Failing to set aside quarterly estimated tax payments, resulting in unexpected tax penalties.',
        'Billing exclusively by the hour rather than shifting to fixed milestone or value-based pricing as efficiency improves.',
      ],
      practicalTips: [
        'The 1,000-Hour Rule: Full-time freelancers typically spend only 50% to 60% of their working week on billable deliverables; the rest is sales, invoicing, and admin.',
        'Require a 30% to 50% upfront retainer deposit before commencing milestone deliverables for new clients.',
        'Review your rates at least annually against inflation, costs, and the value of your expertise.',
      ],
      faqs: [
        {
          q: 'Why is 1,000 billable hours considered standard for full-time freelancing?',
          a: 'A standard working year has 2,080 potential hours. However, taking 4 to 6 weeks for vacation, holidays, and sick days leaves about 1,840 to 1,920 hours. Spending 40% to 50% of that time on non-billable work (proposals, accounting, client acquisition) leaves roughly 920 to 1,150 billable hours, so 1,000 is a round planning baseline.',
        },
        {
          q: 'Should I quote hourly rates or fixed project fees to clients?',
          a: 'Fixed project fees derived from your daily rate baseline are generally preferable because they reward efficiency, provide pricing clarity for clients, and prevent arguments over timesheet hours.',
        },
        {
          q: 'How should I handle self-employment taxes as a freelancer?',
          a: 'In the US, independent contractors pay Self-Employment (SE) tax (15.3% for Social Security and Medicare) in addition to regular income tax. Many freelancers set aside a share of every invoice for taxes; the right share depends on income, deductions, and state, so confirm it with a tax professional.',
        },
      ],
    },
  },
  {
    id: 'calc-late-interest',
    slug: 'late-payment-interest',
    name: 'Invoice Late Interest',
    fullTitle: 'Overdue Invoice Late Payment Interest & Recovery Fee Calculator',
    category: 'Commercial Credit',
    guideArticleSlug: 'late-payment-interest-and-commercial-debt',
    description: 'Calculate statutory and contractual late payment interest, daily accrual amounts, and debt recovery compensation on overdue commercial invoices.',
    metaDescription: 'Calculate late payment interest and recovery fees on overdue commercial invoices, with UK and EU statutory examples and your own contract rate.',
    keywords: [
      'late payment interest calculator',
      'overdue invoice interest calculator',
      'statutory interest commercial debt',
      'late invoice compensation fee',
      'debt recovery interest calculation',
    ],
    tags: ['Overdue', 'Statutory Rate', 'Debt Claim', 'Invoicing', 'Cash Flow'],
    iconName: 'CalendarClock',
    iconBgColor: 'bg-orange-950/80 border border-orange-800/40',
    iconColor: 'text-orange-400',
    tagColor: 'text-orange-800',
    personaImageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Commercial invoice paperwork representing overdue invoice late interest calculations',
    relatedToolIds: ['calc-freelance', 'calc-fees', 'calc-salary', 'calc-margin'],
    detailedGuide: {
      whatIsIt: 'When commercial clients fail to settle invoices by the agreed contract due date, businesses are legally permitted under commercial legislation (such as UK/EU Late Payment of Commercial Debts acts) or contractual terms to charge accrued late payment interest and statutory debt collection compensation fees.',
      howItWorks: 'Enter your invoice principal balance, annual interest rate (statutory benchmark plus reference rate, or contract rate), days overdue past the payment due date, and optional fixed statutory compensation. The calculator determines your daily interest accrual, total accumulated interest, and final updated statement balance.',
      formulaExplanation: 'Daily interest is calculated by multiplying the invoice principal by the annual interest rate divided by 365 days. Total interest equals the daily rate multiplied by days past due. The total outstanding balance adds the principal, accumulated interest, and recovery compensation.',
      formulaMath: `Daily Interest Rate = (Invoice Principal × (Annual Interest Rate % / 100)) / Day-Count Basis (B)
Accrued Late Interest = Daily Interest Rate × Days Overdue
Total Balance Due = Invoice Principal + Accrued Late Interest + Recovery Compensation Fee

Where:
• Invoice Principal: Original unpaid invoice amount
• Annual Interest Rate%: Statutory reference rate (e.g. benchmark + 8.0%) or agreed contractual rate
• Days Overdue: Calendar days elapsed since the contractual payment due date
• Day-Count Basis (B): 365 (standard calendar year), 360 (commercial banking / money market convention), or 366 (leap year)
• Recovery Compensation Fee: Illustrative tiered administrative recovery benchmark (e.g. £40/£70/£100 or contractual recovery fee; subject to applicable local law and jurisdiction)`,
      stepByStepExample: `Example: A B2B client owes an unpaid invoice of $5,000.00 that is 60 days overdue under a contract clause specifying 10.0% annual late payment interest with a $70.00 administrative recovery compensation fee using a standard 365-day calendar year basis.

1. Daily Interest = ($5,000.00 × 0.10) / 365 = $500.00 / 365 = $1.369863 per day.
2. Accrued Interest (60 days) = $1.369863 × 60 = $82.19 (or $83.33 under 360-day commercial basis).
3. Statutory / Contractual Recovery Fee = $70.00.
4. Total Outstanding Balance = $5,000.00 + $82.19 + $70.00 = $5,152.19.`,
      whenToUse: [
        'When issuing formal overdue payment notices and updated statements of account to late-paying corporate clients.',
        'When enforcing contractual payment terms on milestone deliverables.',
        'When submitting commercial debt recovery documentation to collections agencies or small claims courts.',
        'When calculating the carrying cost of extended accounts receivable terms.',
      ],
      commonMistakes: [
        'Attempting to charge late interest to non-commercial retail consumers without clear statutory or consumer credit authorization.',
        'Calculating overdue days from the invoice issuance date rather than the agreed payment due date.',
        'Compounding daily late payment interest unless specifically authorized by contract or local statutory regulations.',
      ],
      practicalTips: [
        'Always include explicit payment terms in your contract: "Invoices payable within 30 days. Overdue balances subject to late interest at [your agreed annual rate]% per annum, calculated as simple interest, plus recovery costs where permitted."',
        'Send courteous automated payment reminders 7 days before due date, on the due date, and at 7, 14, and 30 days past due.',
        'Attaching a recalculation statement showing accrued daily interest often motivates corporate accounts payable departments to expedite release of funds.',
      ],
      faqs: [
        {
          q: 'What is statutory compensation for late commercial debt?',
          a: 'Under UK and EU commercial debt legislation, the UK scheme provides tiered fixed compensation (£40 for debts under £1,000, £70 for £1,000–£9,999.99, £100 for £10,000 or more), while the EU directive provides a minimum fixed sum of €40 per overdue invoice, in each case toward recovery costs.',
        },
        {
          q: 'Can I charge late payment interest if it was not written in my original contract?',
          a: 'In jurisdictions with statutory late payment legislation (such as the UK and EU Member States), statutory interest applies by law to commercial B2B transactions even if not explicitly stated in the contract. In the US, terms generally depend on written contract agreements or state usury limits.',
        },
        {
          q: 'Is late payment interest calculated on simple or compound basis?',
          a: 'Statutory commercial late payment interest is standardly calculated on a simple daily basis (Principal × Rate / 365 × Days) rather than compounded daily.',
        },
      ],
    },
  },
  {
    id: 'calc-compound',
    slug: 'compound-interest',
    name: 'Compound Interest Growth',
    fullTitle: 'Compound Interest & Investment Wealth Growth Calculator',
    category: 'Investing',
    guideArticleSlug: 'compound-interest-explained',
    description: 'Project future investment balance, total principal deposits, and compound interest earnings over time with regular monthly recurring contributions.',
    metaDescription: 'Free compound interest calculator with monthly contributions. Visualize exponential investment growth, annual returns, and total interest earned.',
    keywords: [
      'compound interest calculator',
      'investment growth calculator',
      'future value calculator',
      'monthly contribution compound interest',
      'wealth growth projection formula',
    ],
    tags: ['Wealth', 'Compound', 'Horizon', 'Investing', 'Savings'],
    iconName: 'PiggyBank',
    iconBgColor: 'bg-teal-950/80 border border-teal-800/40',
    iconColor: 'text-teal-400',
    tagColor: 'text-teal-800',
    personaImageUrl: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Upward financial market chart illustrating long-term compound interest growth',
    relatedToolIds: ['calc-loan-emi', 'calc-salary', 'calc-ltv', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'Compound interest represents interest earned on both the initial principal investment and on all previously accumulated interest. Over multi-year and multi-decade time horizons, compounding transforms linear contributions into exponential wealth growth.',
      howItWorks: 'Enter your starting principal, regular monthly contribution, expected annual return rate, deposit timing (beginning or end of month), and investment time horizon; compounding is monthly in years. The calculator computes your future investment value, total principal deposits, and total compound interest earnings.',
      formulaExplanation: 'The future value formula combines the compound growth of the lump-sum starting principal with the future value of a recurring monthly deposit annuity stream.',
      formulaMath: `Future Value (FV) = P × (1 + r/n)^(n×t) + PMT × [((1 + r/n)^(n×t) - 1) / (r/n)]

Where:
• P: Initial starting principal deposit
• PMT: Monthly recurring contribution
• r: Annual interest / return rate (as a decimal, e.g. 7% = 0.07)
• n: Compounding frequency per year (this calculator uses n = 12, monthly, and the monthly contribution is added each month)
• t: Time horizon in years
• Total Principal Deposits = P + (PMT × 12 × t)
• Total Compound Interest Earned = Future Value - Total Principal Deposits`,
      stepByStepExample: `Example: You start with an initial deposit of $10,000.00 and invest $500.00 each month at an estimated 8.0% annual return compounded monthly over a 10-year horizon (120 months).

1. Total Principal Invested = $10,000.00 + ($500.00 × 12 × 10) = $10,000.00 + $60,000.00 = $70,000.00.
2. Monthly Compounding Rate = 0.08 / 12 = 0.0066667.
3. Compounding Factor for 120 months = (1 + 0.08/12)^120 = 2.21964.
4. Principal Growth = $10,000.00 × 2.21964 = $22,196.40.
5. Monthly Annuity Growth = $500.00 × [(2.21964 - 1) / (0.08/12)] = $91,473.02.
6. Total Projected Future Balance = $22,196.40 + $91,473.02 = $113,669.42.
7. Total Compound Interest Earned = $113,669.42 - $70,000.00 = $43,669.42.

Sensitivity Check (Increasing Starting Principal to $20,000.00):
• Doubling initial principal to $20,000.00 lifts Principal Growth to $44,392.80 ($20,000 × 2.21964).
• Adding unchanged monthly contribution growth ($91,473.02) yields a final wealth balance of $135,865.82.
• Total Principal Deposited = $80,000.00; Total Interest Earned = $55,865.82.`,
      whenToUse: [
        'When planning long-term retirement savings, index fund portfolios, or college fund contributions.',
        'When evaluating the long-term wealth impact of increasing monthly savings rates.',
        'When comparing high-yield savings accounts (HYSA) against diversified market investment returns.',
        'When teaching financial literacy and demonstrating the mathematical power of starting early.',
      ],
      commonMistakes: [
        'Underestimating the impact of time: delaying investing by 5 to 10 years can cut final compounding wealth in half.',
        'Ignoring the effect of management expense ratios (MER) or investment fees, which can compound negatively over decades.',
        'Assuming investment returns are strictly linear year-over-year without planning for normal market volatility.',
      ],
      practicalTips: [
        'The Rule of 72: Divide 72 by your annual expected interest rate to estimate how many years it takes for your investment balance to double (e.g. 72 / 8% = 9 years).',
        'Automate monthly investment transfers on paycheck day to maintain consistent dollar-cost averaging.',
        'Reinvest all dividends and capital gain distributions to maximize the compounding acceleration effect.',
      ],
      faqs: [
        {
          q: 'What is the Rule of 72 and how is it used?',
          a: 'The Rule of 72 is a quick mental math shortcut used to estimate how long an investment will take to double at a fixed annual rate of return. For example, at an 8% return, money doubles in approximately 72 / 8 = 9 years.',
        },
        {
          q: 'How does compounding frequency affect total return?',
          a: 'More frequent compounding (such as monthly or daily versus annually) slightly increases effective annual yield because accumulated interest starts generating its own interest sooner.',
        },
        {
          q: 'Does compound interest account for inflation?',
          a: 'Standard compound interest calculations show nominal growth. To estimate real purchasing power growth, subtract an estimated inflation rate (e.g. 2.5% to 3.0%) from your nominal return rate.',
        },
      ],
    },
  },
  {
    id: 'calc-loan-emi',
    slug: 'loan-emi',
    name: 'Loan & Monthly EMI',
    fullTitle: 'Loan Amortization, Monthly EMI & Interest Calculator',
    category: 'Loans & Debt',
    guideArticleSlug: 'understanding-loan-amortization-emi',
    description: 'Calculate monthly loan EMI payments, total interest cost, and principal vs. interest amortization breakdown for commercial, auto, and personal loans.',
    metaDescription: 'Free loan EMI and amortization calculator. Calculate monthly loan payments, total interest payable, and amortization schedule for personal and business loans.',
    keywords: [
      'loan emi calculator',
      'loan amortization calculator',
      'monthly payment calculator',
      'reducing balance loan interest',
      'commercial loan emi formula',
    ],
    tags: ['Loan EMI', 'Amortization', 'Interest Cost', 'Debt', 'Financing'],
    iconName: 'Landmark',
    iconBgColor: 'bg-cyan-950/80 border border-cyan-800/40',
    iconColor: 'text-cyan-400',
    tagColor: 'text-cyan-800',
    personaImageUrl: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Desk calculator and loan amortization documents illustrating monthly EMI math',
    relatedToolIds: ['calc-compound', 'calc-salary', 'calc-breakeven', 'calc-fees'],
    detailedGuide: {
      whatIsIt: 'An Equated Monthly Installment (EMI) is a fixed payment amount made by a borrower to a financial lender on a set monthly schedule over a defined tenure. Each payment is divided between paying down accrued monthly interest and reducing the principal loan balance.',
      howItWorks: 'Enter your loan principal amount, annual interest rate, and loan repayment tenure in years. The calculator uses standard reducing-balance amortization mathematics to compute your fixed monthly EMI, total repayment amount, and total interest cost.',
      formulaExplanation: 'The standard amortization formula calculates the fixed installment using the loan principal, monthly interest rate, and total number of monthly payments across the tenure.',
      formulaMath: `Monthly EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]

Where:
• P: Principal loan amount borrowed
• r: Monthly interest rate = (Annual Interest Rate % / 100) / 12
• n: Total number of monthly installments (Tenure in Years × 12)

Total Repayment Amount = Monthly EMI × n
Total Interest Payable = Total Repayment Amount - Principal Loan Amount`,
      stepByStepExample: `Example: You finance a $250,000.00 property loan at a 6.5% annual interest rate over a 30-year tenure (360 monthly installments).

1. Monthly Interest Rate r = (0.065 / 12) = 0.0054167.
2. Total Months n = 30 × 12 = 360 monthly installments.
3. Compounding Factor (1 + r)^n = (1.0054167)^360 = 6.991798.
4. Monthly EMI = [$250,000.00 × 0.0054167 × 6.991798] / [6.991798 - 1] = $1,580.17 / month (rounded half-up to currency cents).
5. Total Repayment Amount = unrounded EMI × 360 = $568,861.22 (the final payment adjusts for cent rounding).
6. Total Cumulative Interest = $568,861.22 - $250,000.00 = $318,861.22 (Interest represents 56.1% of total cumulative cash payments).`,
      whenToUse: [
        'When evaluating commercial financing for equipment purchases, vehicle fleets, or business expansion.',
        'When comparing lending offers from different financial institutions with varied terms and rates.',
        'When planning monthly operating budgets to ensure cash flow comfortably supports debt obligations.',
        'When calculating interest savings achievable through accelerated loan prepayment.',
      ],
      commonMistakes: [
        'Confusing flat-rate interest with reducing-balance interest. Flat-rate loans charge interest on the original full principal for the entire duration, resulting in much higher actual borrowing costs.',
        'Focusing only on the monthly EMI amount while ignoring the total cumulative interest paid across longer tenures.',
        'Overlooking loan origination fees, processing charges, or early repayment penalty clauses in the loan agreement.',
      ],
      practicalTips: [
        'Early in loan tenure, the majority of your EMI goes toward interest; as the principal balance decreases, a greater portion goes toward principal equity.',
        'Making one extra monthly EMI payment per year or rounding up monthly payments can shorten a 5-year loan by several months and save substantial interest.',
        'Compare the Annual Percentage Rate (APR), which includes lender fees, rather than relying solely on the advertised nominal interest rate.',
      ],
      faqs: [
        {
          q: 'What is the difference between flat interest rate and reducing balance rate?',
          a: 'Flat rates calculate interest on the entire original loan principal throughout the entire term, making them substantially more expensive. Reducing-balance loans recalculate interest each month based only on the remaining unpaid principal balance.',
        },
        {
          q: 'How does loan tenure affect total interest paid?',
          a: 'A longer tenure lowers your monthly payment (EMI) but increases total interest paid over the life of the loan. A shorter tenure increases monthly payments but minimizes total interest expense.',
        },
        {
          q: 'Can prepaying a loan reduce total interest cost?',
          a: 'Yes. On reducing-balance loans, extra principal payments directly lower the outstanding loan balance, reducing future monthly interest calculations and shortening the repayment schedule.',
        },
      ],
    },
  },
  {
    id: 'calc-ltv',
    slug: 'customer-ltv',
    name: 'Customer LTV',
    fullTitle: 'Customer LTV & Maximum CAC Calculator',
    category: 'Marketing & Ads',
    guideArticleSlug: 'customer-ltv-guide',
    description: 'Forecast aggregate LTV per customer based on average order value, purchase frequency, customer lifespan, and target 3:1 LTV:CAC ratios.',
    metaDescription: 'Free customer LTV calculator. Forecast customer retention value, profit LTV, and recommended maximum customer acquisition cost (CAC).',
    keywords: [
      'customer ltv calculator',
      'ltv calculator',
      'ltv to cac ratio calculator',
      'customer retention value formula',
      'maximum allowable cac',
    ],
    tags: ['SaaS', 'Retention', 'LTV/CAC', 'E-Commerce', 'Unit Economics'],
    iconName: 'Users',
    iconBgColor: 'bg-purple-950/80 border border-purple-800/40',
    iconColor: 'text-purple-400',
    tagColor: 'text-purple-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Business planning session representing customer LTV and acquisition cost modeling',
    relatedToolIds: ['calc-roas', 'calc-cr-cpa', 'calc-margin', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'LTV = Lifetime Value. Customer LTV represents the total gross revenue and net profit an individual customer account generates for your business throughout the duration of their relationship. Benchmarking LTV against Customer Acquisition Cost (CAC) ensures sustainable marketing unit economics.',
      howItWorks: 'Enter your Average Order Value (AOV), monthly purchase frequency, monthly customer churn rate, gross profit margin percentage, and Customer Acquisition Cost (CAC). The calculator computes implied customer lifespan, gross revenue LTV, gross profit LTV, the LTV:CAC ratio, CAC payback horizon, and the recommended maximum CAC under the standard 3:1 benchmark.',
      formulaExplanation: 'Monthly customer revenue equals AOV multiplied by monthly purchase frequency. Customer lifespan in months equals 1 divided by monthly churn rate decimal. Gross LTV multiplies monthly customer revenue by customer lifespan. Gross Profit LTV multiplies Gross LTV by gross profit margin percentage. Recommended Maximum CAC equals Gross Profit LTV divided by 3.',
      formulaMath: `Monthly Revenue per Customer = Average Order Value (AOV) × Monthly Purchase Frequency
Customer Lifespan (Months) = 1 / (Monthly Churn Rate % / 100)
Gross Revenue LTV = Monthly Revenue × Customer Lifespan

Gross Profit LTV = Gross Revenue LTV × (Gross Profit Margin % / 100)
LTV:CAC Ratio = Gross Profit LTV / Customer Acquisition Cost (CAC)
Recommended Maximum CAC (at 3:1 LTV:CAC) = Gross Profit LTV / 3
CAC Payback Horizon (Months) = CAC / (Monthly Revenue × Gross Margin as a decimal)

Where:
• AOV: Average revenue generated per checkout or monthly subscription invoice
• Monthly Purchase Frequency: Number of orders an active customer places per month
• Monthly Churn Rate: Percentage of customer base that cancels or stops purchasing monthly
• Gross Profit Margin%: Percentage of revenue retained after product COGS
• CAC: Fully loaded acquisition spend per newly acquired customer`,
      stepByStepExample: `Example: A subscription e-commerce brand operates with an Average Order Value (AOV) of $65.00, monthly purchase frequency of 1.5 orders/month, a 5.0% monthly churn rate, 60.0% gross margin, and a $120.00 CAC.

1. Monthly Revenue per Customer = $65.00 × 1.5 = $97.50 / month.
2. Implied Customer Lifespan = 1 / 0.05 = 20.0 months (approx. 1.7 years).
3. Gross Revenue LTV = $97.50 × 20.0 months = $1,950.00.
4. Gross Profit LTV = $1,950.00 × 0.60 = $1,170.00 cumulative gross profit.
5. LTV:CAC Efficiency Ratio = $1,170.00 / $120.00 = 9.75x (indicates high profitability).
6. Recommended Maximum CAC (3:1 LTV:CAC benchmark) = $1,170.00 / 3 = $390.00.
7. CAC Payback Horizon = $120.00 / ($97.50 × 0.60) = $120.00 / $58.50 = 2.1 months.`,
      whenToUse: [
        'When establishing marketing acquisition budgets and determining maximum allowable bids on paid advertising channels.',
        'When evaluating the ROI of customer retention, loyalty programs, and post-purchase email onboarding flows.',
        'When pitching subscription SaaS or e-commerce unit economics to investors.',
        'When segmenting customer cohorts to identify high-value customer personas.',
      ],
      commonMistakes: [
        'Measuring CAC against Gross LTV instead of Profit LTV. Gross revenue includes product COGS that cannot be spent on advertising.',
        'Assuming customer lifespan remains constant without accounting for cohort churn rates.',
        'Allowing the LTV:CAC ratio to fall below 2:1, which creates serious operational cash flow strain.',
      ],
      practicalTips: [
        'Target an LTV:CAC ratio between 3:1 and 4:1. A ratio under 2:1 indicates unprofitable acquisition, while a ratio above 5:1 may indicate you are under-investing in marketing growth.',
        'Older Bain & Company research (Reichheld and co-authors) associated a 5% increase in customer retention with 25% to 95% higher profits in the businesses studied; treat it as an illustration, not a promise.',
        'Deploy cross-sells, annual billing discounts, and loyalty reward tiers to systematically lift both AOV and purchase frequency.',
      ],
      faqs: [
        {
          q: 'Why should CAC be evaluated against Profit LTV rather than Gross Revenue LTV?',
          a: 'Gross revenue must cover cost of goods sold, fulfillment, and customer support. Measuring CAC against Profit LTV ensures that your marketing spend remains genuinely profitable after all unit delivery costs are settled.',
        },
        {
          q: 'How do you calculate customer lifespan for a subscription SaaS business?',
          a: 'For SaaS businesses with recurring billing, Average Lifespan (in months) = 1 / Monthly Churn Rate. For example, a 4% monthly churn rate yields an average customer lifespan of 1 / 0.04 = 25 months.',
        },
        {
          q: 'What does a 3:1 LTV:CAC ratio mean in practice?',
          a: 'A 3:1 ratio means that for every $1.00 invested in acquiring a customer, that customer generates $3.00 in gross profit over their lifetime with your company. This provides ample margin to cover general overhead, R&D, and net business profit.',
        },
      ],
    },
  },
  {
    id: 'calc-salary',
    slug: 'salary-tax',
    name: 'Net Salary & Tax Payout',
    fullTitle: 'Net Take-Home Salary & Paycheck Tax Estimator',
    category: 'Payroll',
    guideArticleSlug: 'salary-to-hourly-and-take-home-pay',
    description: 'Calculate net annual, monthly, bi-weekly, and weekly take-home salary after estimated income tax withholdings and pre-tax deductions.',
    metaDescription: 'Free take-home salary and paycheck tax calculator. Calculate net monthly take-home pay, annual taxes withheld, and bi-weekly paycheck deposits.',
    keywords: [
      'salary calculator',
      'take home pay calculator',
      'net salary calculator',
      'paycheck tax withholding calculator',
      'effective tax rate salary estimator',
    ],
    tags: ['Payroll', 'Tax Estimator', 'Take-Home', 'Paycheck', 'Salary'],
    iconName: 'Receipt',
    iconBgColor: 'bg-pink-950/80 border border-pink-800/40',
    iconColor: 'text-pink-400',
    tagColor: 'text-pink-700',
    personaImageUrl: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80&fm=webp',
    personaImageAlt: 'Personal finance budget visual representing net salary and paycheck tax withholding',
    relatedToolIds: ['calc-freelance', 'calc-compound', 'calc-loan-emi', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'Gross salary represents total contracted compensation before deductions, whereas net take-home salary is the actual disposable cash deposited into your bank account after income taxes, social security/Medicare contributions, and optional pre-tax benefit deductions.',
      howItWorks: 'Enter your gross annual salary, estimated effective tax withholding rate, and optional monthly pre-tax deductions (such as health insurance, dental, or retirement contributions). The calculator estimates total annual taxes withheld, annual net take-home pay, and pay period deposits across monthly, bi-weekly, and weekly schedules.',
      formulaExplanation: 'Pre-tax benefit deductions (such as retirement and healthcare) reduce taxable income before income tax withholding is calculated. Annual tax is computed on taxable income, and remaining net compensation is distributed across standard payroll frequencies.',
      formulaMath: `Annual Pre-Tax Deductions = Monthly Deductions × 12
Taxable Income Base = Gross Annual Salary - Annual Pre-Tax Deductions
Annual Taxes Withheld = Taxable Income Base × (Effective Tax Rate % / 100)
Annual Net Take-Home = Gross Annual Salary - Annual Taxes Withheld - Annual Pre-Tax Deductions

Monthly Paycheck (12 pay periods) = Annual Net Take-Home / 12
Bi-Weekly Paycheck (26 pay periods) = Annual Net Take-Home / 26
Weekly Paycheck (52 pay periods) = Annual Net Take-Home / 52
Annual Tax Savings from Pre-Tax Deductions = Annual Pre-Tax Deductions × (Effective Tax Rate % / 100)

Where:
• Gross Annual Salary: Total contracted pre-tax earnings
• Effective Tax Rate: Overall blended percentage of income paid across all tax brackets
• Pre-Tax Deductions: Voluntary retirement, health insurance, or flexible spending deductions`,
      stepByStepExample: `Example: An employee receives a job offer with an $85,000.00 gross annual salary, an estimated 22.0% effective tax rate, and $200.00/month in pre-tax health insurance and 401(k) retirement contributions.

1. Annual Pre-Tax Deductions = $200.00 × 12 = $2,400.00 / year.
2. Taxable Income Base = $85,000.00 - $2,400.00 = $82,600.00.
3. Annual Taxes Withheld = $82,600.00 × 0.22 = $18,172.00.
4. Annual Net Take-Home = $85,000.00 - $18,172.00 - $2,400.00 = $64,428.00.
5. Monthly Paycheck Deposit = $64,428.00 / 12 = $5,369.00 / month.
6. Bi-Weekly Paycheck (26 pay periods) = $64,428.00 / 26 = $2,478.00 per paycheck.
7. Annual Tax Savings Achieved = $2,400.00 × 0.22 = $528.00 saved via pre-tax shielding.`,
      whenToUse: [
        'When evaluating new job offers or negotiating compensation packages.',
        'When budgeting personal monthly living expenses against actual expected net bank deposits.',
        'When assessing the take-home cash flow impact of increasing pre-tax retirement contributions.',
        'When comparing salaried employment compensation with freelance contractor day rates.',
      ],
      commonMistakes: [
        'Confusing marginal top tax rate with effective tax rate. In progressive tax systems, only income earned within higher brackets is taxed at higher rates.',
        'Confusing bi-weekly pay schedules (26 paychecks per year) with semi-monthly schedules (exactly 24 paychecks per year).',
        'Overlooking state/provincial taxes or local municipal wage withholdings when estimating effective tax rates.',
      ],
      practicalTips: [
        'Pre-tax payroll retirement contributions (such as a traditional 401(k)) generally reduce income-tax wages, though some deductions do not reduce Social Security and Medicare wages, lowering your overall tax liability.',
        'Review your payroll withholding allowances (Form W-4 in the US) when major life events occur (marriage, birth of a child, purchasing a home).',
        'Remember that bi-weekly payroll usually results in two months each year having three paychecks, which can provide an extra savings boost.',
      ],
      faqs: [
        {
          q: 'What is the difference between marginal tax rate and effective tax rate?',
          a: 'Your marginal tax rate is the rate applied to your highest single dollar of earnings in a progressive tax bracket. Your effective tax rate is the actual overall blended percentage of your total income paid in taxes across all brackets.',
        },
        {
          q: 'Why does bi-weekly pay differ from semi-monthly pay?',
          a: 'Bi-weekly pay occurs every two weeks on a set weekday, resulting in 26 paychecks per year. Semi-monthly pay occurs twice per month (e.g. on the 15th and last day of the month), resulting in exactly 24 paychecks per year.',
        },
        {
          q: 'Is this calculator an official statutory tax filing tool?',
          a: 'No. This calculator is a planning and estimation utility. Actual payroll tax withholdings depend on local jurisdictional tax codes, filing status, exemptions, standard deductions, and specific employer benefits structures.',
        },
      ],
    },
  },
  {
    id: 'calc-discount',
    slug: 'discount-calculator',
    name: 'Discount & Sale Price',
    fullTitle: 'Discount & Sale Price Calculator (With Sales Tax)',
    category: 'E-Commerce',
    guideArticleSlug: 'discount-25-percent-off-120',
    description: 'Work out the sale price after a percentage discount, how much you save, and the total to pay once sales tax is added to the discounted price.',
    metaDescription: 'Free discount calculator: enter the original price and discount percentage to see the sale price, your savings, sales tax and total to pay.',
    keywords: ['discount calculator', 'sale price calculator', 'percent off calculator', 'how much is 25 percent off', 'discount with tax calculator'],
    tags: ['Percent Off', 'Sale Price', 'Savings', 'Sales Tax'],
    iconName: 'Tag',
    iconBgColor: 'bg-rose-950/80 border border-rose-800/40',
    iconColor: 'text-rose-400',
    tagColor: 'text-rose-700',
    relatedToolIds: ['calc-margin', 'calc-vat', 'calc-fees', 'calc-breakeven'],
    detailedGuide: {
      whatIsIt: 'A percentage discount removes a share of the original price. A 25% discount means you pay 75% of the original price and save 25% of it. Sales tax, where it applies, is normally calculated on the discounted sale price, not the original price.',
      howItWorks: 'Enter the original price, the discount percentage, and your sales tax rate (or 0 if tax is included or does not apply). The calculator shows how much you save, the sale price before tax, the tax amount, and the total to pay.',
      formulaExplanation: 'Savings are the original price multiplied by the discount rate. The sale price is the original price minus the savings, which is the same as multiplying by (1 minus the discount rate). Tax is the sale price multiplied by the tax rate.',
      formulaMath: `Savings = Original Price × (Discount % / 100)
Sale Price = Original Price − Savings = Original Price × (1 − Discount % / 100)
Sales Tax = Sale Price × (Tax % / 100)
Total to Pay = Sale Price + Sales Tax`,
      stepByStepExample: `Example: An item costs $120.00 with 25% off and 8% sales tax.

1. Savings = $120.00 × 0.25 = $30.00.
2. Sale Price = $120.00 − $30.00 = $90.00.
3. Sales Tax = $90.00 × 0.08 = $7.20.
4. Total to Pay = $90.00 + $7.20 = $97.20.`,
      whenToUse: [
        'Checking a sale price before you buy, including the tax you will actually pay.',
        'Planning a promotion and seeing the customer-facing price at each discount level.',
        'Comparing two offers, such as 25% off versus a fixed amount off.',
      ],
      commonMistakes: [
        'Adding two discounts together: 20% off followed by an extra 10% off is a 28% total discount, not 30%, because the second discount applies to the already reduced price.',
        'Calculating sales tax on the original price instead of the discounted sale price.',
        'Confusing "25% off" (pay 75%) with "pay 25%" — they are opposites.',
      ],
      practicalTips: [
        'To undo a discount and find the original price, divide the sale price by (1 − discount rate as a decimal).',
        'Sellers: check the margin left after the discount with the profit margin calculator before advertising the offer.',
      ],
      faqs: [
        { q: 'How much is 25% off $120?', a: 'You save $30.00 and pay $90.00 before tax. With 8% sales tax on the sale price, the total is $97.20.' },
        { q: 'Is sales tax charged on the discounted price?', a: 'In most US states, sales tax is calculated on the discounted selling price. Rules vary by jurisdiction and by whether a coupon is a store or manufacturer coupon, so check your local rules.' },
        { q: 'How do I find the original price from a sale price?', a: 'Divide the sale price by (1 minus the discount rate). A $90 sale price after 25% off means the original was $90 / 0.75 = $120.' },
      ],
    },
  },
  {
    id: 'calc-roi',
    slug: 'roi-calculator',
    name: 'ROI & Annualized Return',
    fullTitle: 'Return on Investment (ROI) & Annualized ROI Calculator',
    category: 'Investing',
    guideArticleSlug: 'roi-10000-to-13500',
    description: 'Calculate total return on investment and the annualized return per year from an initial amount, a final value, and the holding period.',
    metaDescription: 'Free ROI calculator: enter initial investment, final value and years to see profit, total ROI percentage and annualized return per year.',
    keywords: ['roi calculator', 'return on investment calculator', 'annualized roi calculator', 'investment return percentage', 'roi formula'],
    tags: ['ROI', 'Annualized', 'Profit', 'Investing'],
    iconName: 'Percent',
    iconBgColor: 'bg-teal-950/80 border border-teal-800/40',
    iconColor: 'text-teal-400',
    tagColor: 'text-teal-700',
    relatedToolIds: ['calc-compound', 'calc-breakeven', 'calc-roas', 'calc-ltv'],
    detailedGuide: {
      whatIsIt: 'Return on investment (ROI) measures profit relative to the amount invested. Total ROI covers the whole holding period; annualized ROI converts it into an equivalent per-year rate so investments held for different lengths of time can be compared fairly.',
      howItWorks: 'Enter the initial investment, the final value (what you received or what it is worth now), and the holding period in years. The calculator shows profit or loss, total ROI, the money multiple, and the annualized ROI.',
      formulaExplanation: 'Total ROI is profit divided by the initial investment. Annualized ROI is the compound yearly rate that turns the initial amount into the final value over the holding period.',
      formulaMath: `Profit = Final Value − Initial Investment
Total ROI (%) = (Profit / Initial Investment) × 100
Annualized ROI (%) = ((Final Value / Initial Investment) ^ (1 / Years) − 1) × 100
Money Multiple = Final Value / Initial Investment`,
      stepByStepExample: `Example: You invest $10,000.00 and it grows to $13,500.00 over 3 years.

1. Profit = $13,500.00 − $10,000.00 = $3,500.00.
2. Total ROI = $3,500.00 / $10,000.00 × 100 = 35.00%.
3. Annualized ROI = (1.35 ^ (1/3) − 1) × 100 = 10.52% per year.
4. Money Multiple = $13,500.00 / $10,000.00 = 1.35x.`,
      whenToUse: [
        'Comparing two investments held for different lengths of time.',
        'Judging whether a business project, equipment purchase, or marketing spend paid back.',
        'Checking a quoted return: a 50% total ROI means very different yearly rates over 2 years versus 5 years.',
      ],
      commonMistakes: [
        'Comparing total ROI figures without adjusting for time — always annualize when periods differ.',
        'Forgetting fees, taxes, and inflation, which reduce the real return below the headline ROI.',
        'Counting money you added during the period as profit.',
      ],
      practicalTips: [
        'Use annualized ROI to compare against annual rates such as savings interest or loan APR.',
        'For regular monthly investing, the compound interest calculator models contributions over time.',
      ],
      faqs: [
        { q: 'What is the ROI formula?', a: 'ROI = (Final Value − Initial Investment) / Initial Investment × 100. Growing $10,000 to $13,500 is a 35% ROI.' },
        { q: 'What is annualized ROI?', a: 'The equivalent compound return per year. A 35% total ROI over 3 years equals 10.52% per year, because 1.1052 cubed is about 1.35.' },
        { q: 'Can ROI be negative?', a: 'Yes. If the final value is below the initial investment, profit and ROI are negative — for example $10,000 falling to $9,000 is a −10% ROI.' },
      ],
    },
  },
  {
    id: 'calc-vat',
    slug: 'sales-tax-vat-calculator',
    name: 'Sales Tax & VAT',
    fullTitle: 'Sales Tax & VAT Calculator (Add or Remove Tax)',
    category: 'Finance & Margins',
    guideArticleSlug: 'vat-20-percent-add-remove',
    description: 'Add sales tax or VAT to a net price, or remove the tax hidden inside a gross price, using your own local tax rate.',
    metaDescription: 'Free sales tax and VAT calculator: add tax to a net amount or extract the tax from a tax-inclusive price at any rate.',
    keywords: ['sales tax calculator', 'vat calculator', 'add vat calculator', 'remove vat calculator', 'tax inclusive price calculator'],
    tags: ['VAT', 'Sales Tax', 'Net', 'Gross'],
    iconName: 'ReceiptText',
    iconBgColor: 'bg-cyan-950/80 border border-cyan-800/40',
    iconColor: 'text-cyan-400',
    tagColor: 'text-cyan-700',
    relatedToolIds: ['calc-discount', 'calc-margin', 'calc-salary', 'calc-fees'],
    detailedGuide: {
      whatIsIt: 'Sales tax and VAT are charged as a percentage of the net (before-tax) price. Adding tax multiplies the net amount by (1 + rate). Removing tax from a tax-inclusive gross price divides by (1 + rate) — it never means subtracting that percentage from the gross amount.',
      howItWorks: 'Choose "Add tax" if your amount is before tax, or "Remove tax" if tax is already included. Enter the amount and your local rate. The calculator shows the net amount, the tax amount, and the gross total.',
      formulaExplanation: 'Gross equals net multiplied by one plus the rate. Net equals gross divided by one plus the rate. The tax amount is the difference between gross and net.',
      formulaMath: `Add Tax:    Gross = Net × (1 + Rate % / 100)
Remove Tax: Net = Gross / (1 + Rate % / 100)
Tax Amount = Gross − Net`,
      stepByStepExample: `Example at a 20% VAT rate:

Adding tax: Net $200.00 × 1.20 = $240.00 gross. Tax = $40.00.
Removing tax: Gross $240.00 / 1.20 = $200.00 net. Tax = $40.00.

Note the trap: 20% of $240.00 is $48.00, but the tax inside $240.00 is $40.00, because the 20% was charged on the $200.00 net amount.`,
      whenToUse: [
        'Pricing products where the shelf price must include VAT.',
        'Extracting the tax from receipts and invoices for bookkeeping.',
        'Quoting a client a tax-inclusive total from a net fee.',
      ],
      commonMistakes: [
        'Subtracting the rate percentage from the gross price to "remove" tax — divide by (1 + rate) instead.',
        'Using another country or state rate: rates and rules are local, so enter your own.',
        'Applying tax before a discount when your local rules tax the discounted price.',
      ],
      practicalTips: [
        'Keep net, tax, and gross as three separate lines on invoices so customers and accountants can verify each figure.',
        'Check your official local rate before quoting; this tool calculates with the rate you enter and does not look rates up.',
      ],
      faqs: [
        { q: 'How do I add 20% VAT to $200?', a: 'Multiply by 1.20: $200 × 1.20 = $240 gross, of which $40 is VAT.' },
        { q: 'How much VAT is inside a $240 price at 20%?', a: 'Divide by 1.20 to get the $200 net amount; the VAT inside is $240 − $200 = $40, not $48.' },
        { q: 'Does this calculator know my local tax rate?', a: 'No. Enter your own local sales tax or VAT rate; the calculator does the arithmetic for any rate you give it.' },
      ],
    },
  },
];
