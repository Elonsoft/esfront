'use client';

import React, { memo, RefAttributes, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { PhoneFieldProps } from './PhoneField.types';

import clsx from 'clsx';

import { usePhoneFieldContext } from './PhoneField.context';
import {
  adjustSelection,
  deleteContentBackward,
  deleteSelection,
  getNationalPattern,
  insertFromPaste,
  insertText,
  PhoneFieldPatch,
} from './PhoneField.functions';

import {
  useControlled,
  useElementEventListener,
  useEvent,
  useForkRef,
  useLatest,
  useMenu,
  useMenuVisibility,
  useRefState,
} from '../../hooks';
import { IconGlobalLineW500, IconMenuDownFillW300 } from '../../icons';
import { useDefaultProps } from '../../theming';
import { AutocompleteMenu } from '../AutocompleteMenu';
import { Button } from '../Button';
import { FormFieldAdornment, FormFieldInputElement } from '../FormField';
import { TextField } from '../TextField';
import { Tooltip } from '../Tooltip';

import {
  AsYouType,
  CountryCode,
  getCountryCallingCode,
  getExampleNumber,
  parsePhoneNumber,
} from 'libphonenumber-js/core';
import examples from 'libphonenumber-js/mobile/examples';

const regionNames = new Intl.DisplayNames([], { type: 'region' });

const getDefaultCountryFlag = () => {
  return <IconGlobalLineW500 />;
};

const getDefaultCountryDisplayName = (code: CountryCode) => {
  return regionNames.of(code);
};

const renderCountryOption = (
  option: CountryCode,
  {
    getCountryFlag,
    getCountryDisplayName,
    metadata,
  }: {
    getCountryFlag: (code: CountryCode | null) => React.ReactNode;
    getCountryDisplayName: (code: CountryCode) => string | undefined;
    metadata: ReturnType<typeof usePhoneFieldContext>;
  }
) => {
  return (
    <div className="es-phone-field__item">
      <div className="es-phone-field__item-primary">
        {getCountryFlag(option)}
        <div className="es-phone-field__country-display-name subtitle1">{getCountryDisplayName(option)}</div>
      </div>
      <div className="es-phone-field__country-calling-code caption">+{getCountryCallingCode(option, metadata)}</div>
    </div>
  );
};

/**
 * A text field for entering a phone number, with a country selector and per-country formatting.
 */
export const PhoneField = memo(function PhoneField({
  ref: inRef,
  ...inProps
}: PhoneFieldProps & RefAttributes<HTMLDivElement>) {
  const {
    className,

    countries,
    defaultCountry,
    preferredCountries,
    whitelist: whitelistProp,

    getCountryFlag = getDefaultCountryFlag,
    getCountryDisplayName = getDefaultCountryDisplayName,

    labelMenu,

    iconMenuArrow = <IconMenuDownFillW300 container containerSize="16px" />,

    name,
    value: inValue,

    startAdornment,
    onChange,
    onFocus: onFocusProp,
    onBlur: onBlurProp,
    onBeforeInput: onBeforeInputProp,
    onInput: onInputProp,
    onKeyDown: onKeyDownProp,

    MenuProps,

    ...props
  } = useDefaultProps({
    props: inProps,
    name: 'ESPhoneField',
  });

  const metadata = usePhoneFieldContext();
  const whitelist = whitelistProp ?? countries.length === 1;

  const [country, setCountry] = useState<CountryCode | null>(
    countries.length === 1 ? countries[0] : defaultCountry || null
  );

  const [value, setValue] = useControlled(
    `+${country ? getCountryCallingCode(country, metadata) : ''}`,
    inValue as string
  );

  const [search, setSearch] = useState('');

  const ref = useRef<HTMLDivElement | null>(null);
  const rootRef = useForkRef(ref, inRef);
  const [inputRef, setInputRefState] = useRefState<HTMLInputElement>();
  // The field never renders a textarea, so the control it reports back is always an input.
  const setInputRef = useCallback((node: FormFieldInputElement | null) => {
    setInputRefState(node as HTMLInputElement | null);
  }, []);

  const codes = useMemo(() => {
    return countries.map((country) => getCountryCallingCode(country, metadata));
  }, [countries]);

  const maxCodeLength = useMemo(() => {
    return Math.max(...codes.map((code) => code.length));
  }, [codes]);

  const codesRegExp = useMemo(() => {
    return RegExp(`^\\+(${codes.join('|')})`);
  }, [codes]);

  const codesPartialRegExp = useMemo(() => {
    if (codes.length === 1) {
      return RegExp(`^\\+${codes[0]}`);
    }

    return RegExp(
      `^\\+(${codes
        .map((code) =>
          code
            .split('')
            .map((digit) => `(?:${digit}|$)`)
            .join('')
        )
        .join('|')})`
    );
  }, [codes]);

  const countriesData = useMemo(() => {
    const preferred = preferredCountries ?? [];

    return countries
      .map((country) => ({
        country,
        displayName: getCountryDisplayName(country),
        callingCode: getCountryCallingCode(country, metadata),
      }))
      .sort((a, b) => {
        const aIndex = preferred.indexOf(a.country);
        const bIndex = preferred.indexOf(b.country);
        const aOrder = aIndex === -1 ? Number.POSITIVE_INFINITY : aIndex;
        const bOrder = bIndex === -1 ? Number.POSITIVE_INFINITY : bIndex;

        if (aOrder !== bOrder) {
          return aOrder - bOrder;
        }

        return (a.displayName || '').toLowerCase().localeCompare((b.displayName || '').toLowerCase());
      });
  }, [countries, preferredCountries]);

  const countriesOptions = useMemo(() => {
    const s = search.toLowerCase();

    return countriesData
      .filter((e) => {
        return e.displayName?.toLowerCase().includes(s) || `+${e.callingCode}`.includes(s);
      })
      .map((e) => e.country);
  }, [countriesData, search]);

  const countryCode = useMemo(() => {
    if (country) {
      return country;
    }

    const asYouType = new AsYouType(undefined, metadata);
    asYouType.input(value);

    return asYouType.getCountry() || metadata.country_calling_codes[asYouType.getCallingCode() ?? '']?.[0] || null;
  }, [country, value, metadata]);

  const nationalTemplate = useMemo(() => {
    if (!countryCode) {
      return null;
    }

    const exampleNumber = getExampleNumber(countryCode, examples, metadata);

    if (!exampleNumber) {
      return null;
    }

    const callingCode = getCountryCallingCode(countryCode, metadata);
    const pattern = getNationalPattern(exampleNumber, callingCode);

    return { callingCode, pattern: ` ${pattern.replace(/\d/g, 'x')}` };
  }, [countryCode, metadata]);

  const format = useCallback(
    (value: string) => {
      if (!nationalTemplate) {
        const asYouType = new AsYouType(undefined, metadata);
        return { text: asYouType.input(value), mask: '' };
      }

      if (!value) {
        return { text: '', mask: '' };
      }

      const { callingCode, pattern } = nationalTemplate;
      const digits = value.replace(/\D/g, '');
      const hasCallingCode = value.startsWith('+') && digits.startsWith(callingCode);
      let remaining = hasCallingCode ? digits.slice(callingCode.length) : digits;
      let text = hasCallingCode ? `+${callingCode}` : '';
      let mask = '';

      for (const char of pattern) {
        if (char === 'x') {
          if (remaining) {
            text += remaining[0];
            remaining = remaining.slice(1);
          } else {
            mask += '0';
          }
        } else if (remaining) {
          text += char;
        } else {
          mask += char;
        }
      }

      return { text: text + remaining, mask };
    },
    [metadata, nationalTemplate]
  );

  const onBeforeInput = useEvent((event: InputEvent) => {
    onBeforeInputProp?.(event);

    if (event.defaultPrevented) {
      return;
    }

    event.preventDefault();

    const input = inputRef.current;

    if (!input) {
      return;
    }

    const { selectionStart, selectionEnd, value } = input;

    if (selectionStart === null || selectionEnd === null) {
      return;
    }

    const data = {
      selectionStart,
      selectionEnd,
      countryCode,
      value,
      data: event.data,
      metadata,
    };

    let newData: PhoneFieldPatch | null = null;

    // https://w3c.github.io/input-events/
    switch (event.inputType) {
      case 'deleteContentBackward':
      case 'deleteByCut': {
        const start =
          countryCode && whitelist && countries.length === 1
            ? getCountryCallingCode(countryCode, metadata).length
            : null;

        if (selectionStart === selectionEnd) {
          newData = deleteContentBackward(data, start);
        } else {
          newData = deleteSelection(data, start);
        }

        break;
      }
      case 'insertFromPaste': {
        newData = insertFromPaste(data);

        if (whitelist && !codesPartialRegExp.test(newData.value)) {
          const phone = newData.value.replace(/ /g, '');

          if (!codesPartialRegExp.test(phone)) {
            return;
          }
        }

        break;
      }
      case 'insertText': {
        newData = insertText(data);

        if (whitelist && !codesPartialRegExp.test(newData.value)) {
          return;
        }

        break;
      }
    }

    if (newData) {
      let phone = newData.value.replace(/ /g, '');

      try {
        const phoneNumber = parsePhoneNumber(phone, { extract: false }, metadata);

        if (phoneNumber.isValid()) {
          phone = phoneNumber.number;
        }
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        /* empty */
      }

      if (phone.length < maxCodeLength + 1 && !codesRegExp.test(phone)) {
        setCountry(null);
      }

      if (newData.value !== data.value) {
        const formatted = format(phone).text;
        newData = adjustSelection(newData, formatted);
      }

      const { selectionStart: newSelectionStart, selectionEnd: newSelectionEnd } = newData;

      setValue(phone);
      onChange?.({ target: { name, value: phone } } as React.ChangeEvent<HTMLInputElement>);

      requestAnimationFrame(() => {
        input.setSelectionRange(newSelectionStart, newSelectionEnd);
      });
    }
  });

  // Event handler for the browser autocomplete.
  const onInput = useEvent((event: Event) => {
    onInputProp?.(event);

    if (event.defaultPrevented) {
      return;
    }

    event.preventDefault();

    const target = event.target as HTMLInputElement | null;

    if (target) {
      let value = target.value.replace(/[^0-9]/g, '');

      if (value) {
        if (!value.startsWith('+')) {
          value = `+${value}`;
        }

        try {
          const phoneNumber = parsePhoneNumber(value, { extract: false }, metadata);

          if (phoneNumber.isValid()) {
            value = phoneNumber.number;
          }
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (e) {
          /* empty */
        }

        setValue(value);
        onChange?.({ target: { name, value } } as React.ChangeEvent<HTMLInputElement>);
      }
    }
  });

  useElementEventListener(inputRef, 'beforeinput', onBeforeInput);
  useElementEventListener(inputRef, 'input', onInput);

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDownProp?.(e);

    if (e.defaultPrevented) {
      return;
    }

    if (
      !(
        (e.key >= '0' && e.key <= '9') ||
        e.key === 'Delete' ||
        e.key === 'Backspace' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'Tab' ||
        e.key === 'Enter' ||
        e.key === ' '
      ) &&
      !(e.ctrlKey || e.altKey || e.metaKey)
    ) {
      e.preventDefault();
    }
  };

  const [focused, setFocused] = useState(false);

  const [anchorEl, onMenuClick, onMenuClose] = useMenu();
  const [visible, onEnter, onExited] = useMenuVisibility();
  const latestVisible = useLatest(visible);

  const { text: formatted, mask } = format(
    value || (focused || visible ? `+${country ? getCountryCallingCode(country, metadata) : ''}` : '')
  );

  const onCheckCaretPosition = useEvent((e: React.SyntheticEvent<HTMLElement>) => {
    const input = inputRef.current;

    if (input && input.selectionStart === input.selectionEnd) {
      let min = 1;

      if (countries.length === 1) {
        min = codes[0].length + 1;

        if (formatted[min] === ' ') {
          min += 1;
        }
      }

      if (input.selectionStart !== null && input.selectionStart < min) {
        e.preventDefault();
        input.setSelectionRange(min, min);
      }
    }
  });

  const onFocus = useEvent((event: React.FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    onFocusProp?.(event);
  });

  const onBlur = useEvent((event: React.FocusEvent<HTMLInputElement>) => {
    setFocused(false);

    setTimeout(() => {
      if (!latestVisible.current) {
        onBlurProp?.(event);
      }
    }, 1);
  });

  useEffect(() => {
    // Clear input with only plus sign in it.
    if (!(focused || visible) && value === '+') {
      setValue('');
      onChange?.({ target: { name, value: '' } } as React.ChangeEvent<HTMLInputElement>);
    }
  }, [focused, visible]);

  const onMenuMouseDown = useCallback((event: React.MouseEvent) => {
    event.preventDefault();
  }, []);

  const onMenuChange = (newCountry: CountryCode | null) => {
    if (newCountry) {
      onMenuClose();
      setCountry(newCountry);

      let nationalNumber = '';

      try {
        const phoneNumber = parsePhoneNumber(value || '', { extract: false }, metadata);
        nationalNumber = phoneNumber.nationalNumber;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (e) {
        /* empty */
      }

      const newValue = `+${getCountryCallingCode(newCountry, metadata)}${nationalNumber}`;
      setValue(newValue);
      onChange?.({ target: { name, value: newValue } } as React.ChangeEvent<HTMLInputElement>);

      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  const start = startAdornment ?? (
    <Tooltip enterDelay={200} placement="top-start" title={countries.length > 1 ? labelMenu : ''}>
      <Button
        className={clsx('es-phone-field__menu-button', !!anchorEl && 'es-phone-field__menu-button--open')}
        color="tertiary"
        disabled={countries.length < 2}
        variant="text"
        onClick={onMenuClick}
        onMouseDown={onMenuMouseDown}
      >
        {getCountryFlag(countryCode)}
        {countries.length > 1 && iconMenuArrow}
      </Button>
    </Tooltip>
  );

  return (
    <>
      <TextField
        ref={rootRef}
        className={clsx('es-phone-field', className)}
        inputRef={setInputRef}
        name={name}
        startAdornment={
          !!start && (
            <FormFieldAdornment position="start">
              {start}
              <div aria-hidden="true" className="es-phone-field__mask">
                <span>{formatted}</span>
                <span>{mask}</span>
              </div>
            </FormFieldAdornment>
          )
        }
        type="tel"
        value={formatted}
        {...props}
        onBlur={onBlur}
        onFocus={onFocus}
        onKeyDown={onInputKeyDown}
        onMouseUp={(e) => {
          onCheckCaretPosition(e);
          props.onMouseUp?.(e);
        }}
      />
      <AutocompleteMenu
        {...MenuProps}
        PopperProps={{
          placement: 'bottom',
          ...MenuProps?.PopperProps,
        }}
        SearchProps={{ value: search, onChange: (e) => setSearch(e.target.value) }}
        TransitionProps={{
          onEnter,
          onExited: () => {
            setSearch('');
            onExited();

            setTimeout(() => {
              if (inputRef.current !== document.activeElement) {
                onBlurProp?.({} as never);
              }
            }, 1);
          },
        }}
        anchorEl={ref.current}
        getOptionLabel={(option) => renderCountryOption(option, { getCountryFlag, getCountryDisplayName, metadata })}
        getOptionValue={(option) => option}
        groupBy={(option) => {
          if (preferredCountries?.includes(option)) {
            return '';
          }

          return (getCountryDisplayName(option) || '')[0];
        }}
        open={!!anchorEl}
        options={countriesOptions}
        value={countryCode}
        width={ref.current?.clientWidth}
        onChange={onMenuChange}
        onClose={onMenuClose}
      />
    </>
  );
});
