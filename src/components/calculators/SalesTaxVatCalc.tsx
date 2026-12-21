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
  getValidatedEnumParam,
  buildShareableCalculatorUrl,
} from '../../utils/shareableState';
import { CalculationReportPayload } from '../../utils/exportReport';
import { NumericInputField, InvalidInputAlert } from '../common/NumericInputField';
import { CalculatorActionBar } from '../common/CalculatorActionBar';
import { AssumptionsSourcesBox } from '../common/AssumptionsSourcesBox';

interface Props {
  currency: CurrencySymbol;
}

type TaxMode = 'add' | 'remove';

export const SalesTaxVatCalc: React.FC<Props> = ({ currency }) => {
  const location = useLocation();
  const [amountStr, setAmountStr] = useState<string>(() =>
    getValidatedNumericParam('amount', '200', { min: 0, max: 1000000000, allowZero: true })
  );
  const [rateStr, setRateStr] = useState<string>(() =>
    getValidatedNumericParam('rate', '20', { min: 0, max: 100, allowZero: true })
  );
  const [mode, setMode] = useState<TaxMode>(() =>
    getValidatedEnumParam<TaxMode>('mode', ['add', 'remove'], 'add')
  );
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!location.search) return;
    setAmountStr(getValidatedNumericParam('amount', '200', { min: 0, max: 1000000000, allowZero: true }, location.search));
    setRateStr(getValidatedNumericParam('rate', '20', { min: 0, max: 100, allowZero: true }, location.search));
    setMode(getValidatedEnumParam<TaxMode>('mode', ['add', 'remove'], 'add', location.search));
  }, [location.search]);

  const amountField = validateNumericInput(amountStr, { min: 0, max: 1000000000, allowZero: true, fieldName: 'Amount' });
  const rateField = validateNumericInput(rateStr, { min: 0, max: 100, allowZero: true, fieldName: 'Tax Rate' });
  const isFormValid = amountField.isValid && rateField.isValid;

  const amount = amountField.value ?? 0;
  const ratePct = rateField.value ?? 0;
  const rate = ratePct / 100;

  // add: amount is net (before tax). remove: amount is gross (tax included).
  const netAmount = mode === 'add' ? roundToDecimals(amount, 2) : roundToDecimals(amount / (1 + rate), 2);
  const grossAmount = mode === 'add' ? roundToDecimals(amount * (1 + rate), 2) : roundToDecimals(amount, 2);
  const taxAmount = roundToDecimals(grossAmount - netAmount, 2);

  const handleCopy = async () => {
    if (!isFormValid) return;
    const text = `Sales Tax / VAT Calculation (${mode === 'add' ? 'tax added' : 'tax removed'}):\n- Net Amount (before tax): ${formatLatinCurrency(netAmount, currency)}\n- Tax (${formatLatinPercent(ratePct)}): ${formatLatinCurrency(taxAmount, currency)}\n- Gross Amount (tax included): ${formatLatinCurrency(grossAmount, currency)}`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareLink = async () => {
    if (!isFormValid) return;
    const url = buildShareableCalculatorUrl('sales-tax-vat-calculator', { amount, rate: ratePct, mode }, currency);
    if (await copyTextToClipboard(url)) {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const getReportPayload = (): CalculationReportPayload => ({
    calculatorId: 'sales-tax-vat-calculator',
    calculatorName: 'Sales Tax & VAT Calculator (Add or Remove Tax)',
    slug: 'sales-tax-vat-calculator',
    currency,
    inputs: [
      { label: mode === 'add' ? 'Net Amount (before tax)' : 'Gross Amount (tax included)', value: formatLatinCurrency(amount, currency) },
      { label: 'Tax Rate', value: formatLatinPercent(ratePct) },
      { label: 'Mode', value: mode === 'add' ? 'Add tax' : 'Remove tax' },
    ],
    results: [
      { label: 'Net Amount (before tax)', value: formatLatinCurrency(netAmount, currency) },
      { label: 'Tax Amount', value: formatLatinCurrency(taxAmount, currency) },
      { label: 'Gross Amount (tax included)', value: formatLatinCurrency(grossAmount, currency) },
    ],
    assumptions: [
      'Adding tax: Gross = Net × (1 + Rate). Removing tax: Net = Gross / (1 + Rate) — never subtract the rate percentage from the gross amount.',
      'Enter your own local rate; this tool does not look up jurisdiction rates.',
    ],
  });

  return (
    <div className="space-y-5 text-slate-800">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Tax mode">
        <button
          type="button"
          onClick={() => setMode('add')}
          aria-pressed={mode === 'add'}
          className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer border ${mode === 'add' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
        >
          Add tax to net price
        </button>
        <button
          type="button"
          onClick={() => setMode('remove')}
          aria-pressed={mode === 'remove'}
          className={`py-2.5 rounded-xl text-xs font-bold transition cursor-pointer border ${mode === 'remove' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}`}
        >
          Remove tax from gross price
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <NumericInputField
          id="vat-amount-input"
          label={mode === 'add' ? `Net Amount (${currency})` : `Gross Amount (${currency})`}
          value={amountStr}
          onChange={setAmountStr}
          fieldState={amountField}
          prefix={currency}
          placeholder="0.00"
          min={0}
          max={1000000000}
          step="any"
          helperText={mode === 'add' ? 'Price before tax' : 'Price with tax included'}
        />
        <NumericInputField
          id="vat-rate-input"
          label="Tax Rate (%)"
          value={rateStr}
          onChange={setRateStr}
          fieldState={rateField}
          suffix="%"
          placeholder="0"
          min={0}
          max={100}
          step="any"
          helperText="Your local sales tax / VAT rate"
        />
      </div>

      {!isFormValid ? (
        <InvalidInputAlert message="Please provide a valid amount and a tax rate between 0% and 100%." />
      ) : (
        <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-inner space-y-3">
          <div className="flex justify-between items-baseline text-xs text-slate-400">
            <span>Net amount (before tax):</span>
            <span className="font-semibold text-slate-200">{formatLatinCurrency(netAmount, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5 text-xs">
            <span className="text-slate-400">Tax amount ({formatLatinPercent(ratePct)}):</span>
            <span className="font-bold text-amber-400">{formatLatinCurrency(taxAmount, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5">
            <div>
              <div className="text-xs font-bold text-slate-300">Gross Amount:</div>
              <div className="text-[11px] text-slate-400">Total with tax included</div>
            </div>
            <span className="font-extrabold text-emerald-400 text-2xl tracking-tight">{formatLatinCurrency(grossAmount, currency)}</span>
          </div>
        </div>
      )}

      <AssumptionsSourcesBox calculatorId="sales-tax-vat-calculator" />
      <CalculatorActionBar
        onResetDefaults={() => { setAmountStr('200'); setRateStr('20'); setMode('add'); }}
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
