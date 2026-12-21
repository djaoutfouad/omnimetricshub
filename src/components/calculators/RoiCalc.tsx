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

export const RoiCalc: React.FC<Props> = ({ currency }) => {
  const location = useLocation();
  const [initialStr, setInitialStr] = useState<string>(() =>
    getValidatedNumericParam('initial', '10000', { min: 0.01, max: 1000000000, allowZero: false })
  );
  const [finalStr, setFinalStr] = useState<string>(() =>
    getValidatedNumericParam('final', '13500', { min: 0, max: 1000000000, allowZero: true })
  );
  const [yearsStr, setYearsStr] = useState<string>(() =>
    getValidatedNumericParam('years', '3', { min: 0.01, max: 100, allowZero: false })
  );
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (!location.search) return;
    setInitialStr(getValidatedNumericParam('initial', '10000', { min: 0.01, max: 1000000000, allowZero: false }, location.search));
    setFinalStr(getValidatedNumericParam('final', '13500', { min: 0, max: 1000000000, allowZero: true }, location.search));
    setYearsStr(getValidatedNumericParam('years', '3', { min: 0.01, max: 100, allowZero: false }, location.search));
  }, [location.search]);

  const initialField = validateNumericInput(initialStr, { min: 0.01, max: 1000000000, allowZero: false, fieldName: 'Initial Investment' });
  const finalField = validateNumericInput(finalStr, { min: 0, max: 1000000000, allowZero: true, fieldName: 'Final Value' });
  const yearsField = validateNumericInput(yearsStr, { min: 0.01, max: 100, allowZero: false, fieldName: 'Holding Period (Years)' });
  const isFormValid = initialField.isValid && finalField.isValid && yearsField.isValid;

  const initial = initialField.value ?? 0;
  const finalValue = finalField.value ?? 0;
  const years = yearsField.value ?? 0;

  const profit = roundToDecimals(finalValue - initial, 2);
  const totalRoiPct = initial > 0 ? ((finalValue - initial) / initial) * 100 : 0;
  const annualizedRoiPct =
    initial > 0 && years > 0 && finalValue >= 0
      ? (Math.pow(finalValue / initial, 1 / years) - 1) * 100
      : 0;
  const multiple = initial > 0 ? finalValue / initial : 0;

  const handleCopy = async () => {
    if (!isFormValid) return;
    const text = `ROI Calculation:\n- Initial Investment: ${formatLatinCurrency(initial, currency)}\n- Final Value: ${formatLatinCurrency(finalValue, currency)}\n- Holding Period: ${years} years\n- Profit / Loss: ${formatLatinCurrency(profit, currency)}\n- Total ROI: ${formatLatinPercent(totalRoiPct, 2)}\n- Annualized ROI: ${formatLatinPercent(annualizedRoiPct, 2)} per year`;
    if (await copyTextToClipboard(text)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShareLink = async () => {
    if (!isFormValid) return;
    const url = buildShareableCalculatorUrl('roi-calculator', { initial, final: finalValue, years }, currency);
    if (await copyTextToClipboard(url)) {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const getReportPayload = (): CalculationReportPayload => ({
    calculatorId: 'roi-calculator',
    calculatorName: 'ROI & Annualized Return Calculator',
    slug: 'roi-calculator',
    currency,
    inputs: [
      { label: 'Initial Investment', value: formatLatinCurrency(initial, currency) },
      { label: 'Final Value', value: formatLatinCurrency(finalValue, currency) },
      { label: 'Holding Period', value: `${years} years` },
    ],
    results: [
      { label: 'Profit / Loss', value: formatLatinCurrency(profit, currency) },
      { label: 'Total ROI', value: formatLatinPercent(totalRoiPct, 2) },
      { label: 'Annualized ROI (per year)', value: formatLatinPercent(annualizedRoiPct, 2) },
      { label: 'Money Multiple', value: `${multiple.toFixed(2)}x` },
    ],
    assumptions: [
      'Total ROI = (Final Value − Initial Investment) / Initial Investment × 100.',
      'Annualized ROI spreads the total return evenly by compounding: (Final / Initial)^(1 / Years) − 1.',
      'Excludes taxes, fees, dividends and any cash added or withdrawn during the period.',
    ],
  });

  return (
    <div className="space-y-5 text-slate-800">
      <div className="grid grid-cols-2 gap-3">
        <NumericInputField
          id="roi-initial-input"
          label={`Initial Investment (${currency})`}
          value={initialStr}
          onChange={setInitialStr}
          fieldState={initialField}
          prefix={currency}
          placeholder="0.00"
          min={0.01}
          max={1000000000}
          step="any"
          helperText="Amount put in at the start"
        />
        <NumericInputField
          id="roi-final-input"
          label={`Final Value (${currency})`}
          value={finalStr}
          onChange={setFinalStr}
          fieldState={finalField}
          prefix={currency}
          placeholder="0.00"
          min={0}
          max={1000000000}
          step="any"
          helperText="Amount received or worth now"
        />
      </div>
      <NumericInputField
        id="roi-years-input"
        label="Holding Period (years)"
        value={yearsStr}
        onChange={setYearsStr}
        fieldState={yearsField}
        suffix="yrs"
        placeholder="0"
        min={0.01}
        max={100}
        step="any"
        helperText="Decimals allowed, e.g. 0.5 for six months"
      />

      {!isFormValid ? (
        <InvalidInputAlert message="Please provide a positive initial investment, a final value, and a holding period above zero." />
      ) : (
        <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-inner space-y-3">
          <div className="flex justify-between items-baseline text-xs text-slate-400">
            <span>Profit / loss:</span>
            <span className={`font-bold ${profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{formatLatinCurrency(profit, currency)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5">
            <div>
              <div className="text-xs font-bold text-slate-300">Total ROI:</div>
              <div className="text-[11px] text-slate-400">Return over the whole {years}-year period ({multiple.toFixed(2)}x your money)</div>
            </div>
            <span className={`font-extrabold text-2xl tracking-tight ${totalRoiPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{formatLatinPercent(totalRoiPct, 2)}</span>
          </div>
          <div className="flex justify-between items-baseline border-t border-slate-800 pt-2.5">
            <span className="text-xs font-bold text-slate-300">Annualized ROI:</span>
            <span className={`font-extrabold text-lg ${annualizedRoiPct >= 0 ? 'text-amber-400' : 'text-rose-400'}`}>{formatLatinPercent(annualizedRoiPct, 2)} / year</span>
          </div>
        </div>
      )}

      <AssumptionsSourcesBox calculatorId="roi-calculator" />
      <CalculatorActionBar
        onResetDefaults={() => { setInitialStr('10000'); setFinalStr('13500'); setYearsStr('3'); }}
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
