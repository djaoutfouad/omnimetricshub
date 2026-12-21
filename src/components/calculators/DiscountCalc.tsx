import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CurrencySymbol } from '../../types';
import { copyTextToClipboard } from '../../utils/clipboard';
import {
  validateNumericInput,
  formatLatinCurrency,
  formatLatinPercent,
  roundToDecimals,
} from '../../utils/validation';
import {
  getValidatedNumericParam,
  buildShareableCalculatorUrl,
} from '../../utils/shareableState';
import { CalculationReportPayload } from '../../utils/exportReport';
import { NumericInputField, InvalidInputAlert } from '../common/NumericInputField';
import { CalculatorActionBar } from '../common/CalculatorActionBar';
import { AssumptionsSourcesBox } from '../common/AssumptionsSourcesBox';

interface Props {
  currency: CurrencySymbol;
}

export const DiscountCalc: React.FC<Props> = ({ currency }) => {
  const location = useLocation();
  const [priceStr, setPriceStr] = useState<string>(() =>
    getValidatedNumericParam('price', '120', { min: 0, max: 100000000, allowZero: true })
  );
  const [discountStr, setDiscountStr] = useState<string>(() =>
    getValidatedNumericParam('discount', '25', { min: 0, max: 100, allowZero: true })
  );
  const [taxStr, setTaxStr] = useState<string>(() =>
    getValidatedNumericParam('taxRate', '8', { min: 0, max: 100, allowZero: true })
  );
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!location.search) return;
    setPriceStr(getValidatedNumericParam('price', '120', { min: 0, max: 100000000, allowZero: true }, location.search));
    setDiscountStr(getValidatedNumericParam('discount', '25', { min: 0, max: 100, allowZero: true }, location.search));
    setTaxStr(getValidatedNumericParam('taxRate', '8', { min: 0, max: 100, allowZero: true }, location.search));
  }, [location.search]);

  const priceField = validateNumericInput(priceStr, { min: 0, max: 100000000, allowZero: true, fieldName: 'Original Price' });
  const discountField = validateNumericInput(discountStr, { min: 0, max: 100, allowZero: true, fieldName: 'Discount Percentage' });
  const taxField = validateNumericInput(taxStr, { min: 0, max: 100, allowZero: true, fieldName: 'Sales Tax Rate' });
  const isFormValid = priceField.isValid && discountField.isValid && taxField.isValid;

  const price = priceField.value ?? 0;
  const discountPct = discountField.value ?? 0;
  const taxPct = taxField.value ?? 0;

  const savings = roundToDecimals(price * (discountPct / 100), 2);
  const salePrice = roundToDecimals(price - savings, 2);
  const taxAmount = roundToDecimals(salePrice * (taxPct / 100), 2);
  const totalToPay = roundToDecimals(salePrice + taxAmount, 2);
  const paySharePct = 100 - discountPct;

  const handleCopy = async () => {
    if (!isFormValid) return;
    const text = `Discount Calculation:\n- Original Price: ${formatLatinCurrency(price, currency)}\n- Discount: ${formatLatinPercent(discountPct)} (you save ${formatLatinCurrency(savings, currency)})\n- Sale Price: ${formatLatinCurrency(salePrice, currency)}\n- Sales Tax (${formatLatinPercent(taxPct)} on sale price): ${formatLatinCurrency(taxAmount, currency)}\n- Total to Pay: ${formatLatinCurrency(totalToPay, currency)}`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareLink = async () => {
    if (!isFormValid) return;
    const url = buildShareableCalculatorUrl('discount-calculator', { price, discount: discountPct, taxRate: taxPct }, currency);
    if (await copyTextToClipboard(url)) {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const getReportPayload = (): CalculationReportPayload => ({
    calculatorId: 'discount-calculator',
    calculatorName: 'Discount & Sale Price Calculator',
    slug: 'discount-calculator',
    currency,
    inputs: [
      { label: 'Original Price', value: formatLatinCurrency(price, currency) },
      { label: 'Discount Percentage', value: formatLatinPercent(discountPct) },
      { label: 'Sales Tax Rate (on sale price)', value: formatLatinPercent(taxPct) },
    ],
    results: [
      { label: 'You Save', value: formatLatinCurrency(savings, currency) },
      { label: 'Sale Price (before tax)', value: formatLatinCurrency(salePrice, currency) },
      { label: 'Sales Tax Amount', value: formatLatinCurrency(taxAmount, currency) },
      { label: 'Total to Pay', value: formatLatinCurrency(totalToPay, currency) },
    ],
    assumptions: [
      'Discount is applied to the original price first; sales tax is then calculated on the discounted sale price.',
      'Set the tax rate to 0 if tax is already included in the price or does not apply.',
    ],
  });

  return (
    <div className="space-y-5 text-slate-800">
      <NumericInputField
        id="discount-price-input"
        label={`Original Price (${currency})`}
        value={priceStr}
        onChange={setPriceStr}
        fieldState={priceField}
        prefix={currency}
        placeholder="0.00"
        min={0}
        max={100000000}
        step="any"
        helperText="Price before any discount"
      />
      <div className="grid grid-cols-2 gap-3">
        <NumericInputField
          id="discount-pct-input"
          label="Discount (%)"
          value={discountStr}
          onChange={setDiscountStr}
          fieldState={discountField}
          suffix="%"
          placeholder="0"
          min={0}
          max={100}
          step="any"
          helperText="Percentage taken off"
        />
        <NumericInputField
          id="discount-tax-input"
          label="Sales Tax (%)"
          value={taxStr}
          onChange={setTaxStr}
          fieldState={taxField}
          suffix="%"
          placeholder="0"
          min={0}
          max={100}
          step="any"
          helperText="Applied to sale price; 0 if none"
        />
      </div>

      {!isFormValid ? (
        <InvalidInputAlert message="Please provide a valid price and percentages between 0% and 100%." />
      ) : (
        <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-inner space-y-3">
          <div className="flex justify-between items-baseline text-xs text-slate-400">
            <span>You save ({formatLatinPercent(discountPct)} off):</span>
            <span className="font-bold text-emerald-400">{formatLatinCurrency(savings, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5">
            <div>
              <div className="text-xs font-bold text-slate-300">Sale Price:</div>
              <div className="text-[11px] text-slate-400">You pay {formatLatinPercent(paySharePct)} of the original price, before tax</div>
            </div>
            <span className="font-extrabold text-emerald-400 text-2xl tracking-tight">{formatLatinCurrency(salePrice, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5 text-xs">
            <span className="text-slate-400">Sales tax ({formatLatinPercent(taxPct)}):</span>
            <span className="font-semibold text-slate-200">{formatLatinCurrency(taxAmount, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5">
            <span className="text-xs font-bold text-slate-300">Total to Pay:</span>
            <span className="font-extrabold text-amber-400 text-lg">{formatLatinCurrency(totalToPay, currency)}</span>
          </div>
        </div>
      )}

      <AssumptionsSourcesBox calculatorId="discount-calculator" />
      <CalculatorActionBar
        onResetDefaults={() => { setPriceStr('120'); setDiscountStr('25'); setTaxStr('8'); }}
        onCopySummary={handleCopy}
        onShareLink={handleShareLink}
        copied={copied}
        linkCopied={linkCopied}
        isFormValid={isFormValid}
        getReportPayload={getReportPayload}
      />
    </div>
  );
};
