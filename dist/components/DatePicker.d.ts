import React from 'react';
import type { DatePickerTheme } from '../theme/types';
import type { Preset } from '../utils/presets';
import type { CustomHolidayConfig } from '../hooks/useHolidays';
import { type RelativeBound } from '../utils/dateBounds';
export type { CustomHolidayConfig };
export type { RelativeBound };
export interface DatePickerProps {
    numberOfMonths?: 1 | 2;
    selectionMode?: 'single' | 'range';
    value?: Date | [Date, Date] | null;
    onChange?: (value: Date | [Date, Date] | null) => void;
    locale?: 'th' | 'en';
    theme?: DatePickerTheme;
    presets?: Preset[];
    presetDisplay?: 'chips' | 'dropdown';
    presetDropdownPlaceholder?: string;
    presetDropdownAriaLabel?: string;
    customHolidays?: CustomHolidayConfig[];
    holidayTypes?: Array<'public' | 'bank' | 'observance'>;
    showNaturalLanguageInput?: boolean;
    showPresets?: boolean;
    showHolidays?: boolean;
    showWeekNumbers?: boolean;
    minDate?: Date;
    maxDate?: Date;
    /** Earliest day, counted from today. The later day wins when `minDate` is also set. */
    from?: RelativeBound;
    /** Latest day, counted from today. The earlier day wins when `maxDate` is also set. */
    until?: RelativeBound;
    disabledDates?: Date[];
    weekStartsOn?: 0 | 1;
    highlightWeekends?: boolean;
    showTodayButton?: boolean;
    todayButtonLabel?: string;
    mode?: 'inline' | 'popover';
    triggerFormat?: string;
    /** Shown in the popover field before a date is chosen. */
    triggerPlaceholder?: string;
    /** Accessible name for the default popover button. */
    triggerAriaLabel?: string;
    /**
     * Render the form field yourself. Put `ref` and `onClick` on the control
     * that should open the calendar, and show `label` as its value.
     */
    trigger?: (field: DatePickerTriggerField) => React.ReactNode;
    className?: string;
}
export interface DatePickerTriggerField {
    ref: React.RefCallback<HTMLElement>;
    onClick: () => void;
    /** Formatted date, or an empty string when nothing is selected. */
    label: string;
    placeholder: string;
    isOpen: boolean;
}
export declare function DatePicker({ numberOfMonths, selectionMode, value, onChange, locale, theme, presets, presetDisplay, presetDropdownPlaceholder, presetDropdownAriaLabel, customHolidays, holidayTypes, showNaturalLanguageInput, showPresets, showHolidays, showWeekNumbers, minDate: minDateProp, maxDate: maxDateProp, from, until, disabledDates, weekStartsOn, highlightWeekends, showTodayButton, todayButtonLabel, mode, triggerFormat, triggerPlaceholder, triggerAriaLabel, trigger, className, }: DatePickerProps): React.JSX.Element;
