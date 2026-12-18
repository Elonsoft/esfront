import { useState } from 'react';

import { Markdown } from '@storybook/addon-docs/blocks';
import { Meta, StoryContext, StoryObj } from '@storybook/react-vite';

import requirements from './PhoneField.stories.requirements.md?raw';
import { PhoneField } from '.';

import { DocsPage } from '../../../.storybook/components/DocsPage';
import { IconGlobalLineW500 } from '../../icons';
import { capitalize } from '../../utils';
import { Button } from '../Button';
import * as Flags from '../Flags/icons';

import { CountryCode, getCountries } from 'libphonenumber-js';

const COUNTRIES = getCountries();

const meta: Meta<typeof PhoneField> = {
  tags: ['autodocs'],
  component: PhoneField,
  parameters: {
    references: ['PhoneField'],
    docs: {
      page: () => (
        <DocsPage>
          <Markdown>{requirements}</Markdown>
        </DocsPage>
      ),
    },
  },
  argTypes: {
    countries: {
      control: false,
    },
    defaultCountry: {
      control: false,
    },
    preferredCountries: {
      control: false,
    },
    getCountryFlag: {
      control: false,
    },
    getCountryDisplayName: {
      control: false,
    },
    MenuProps: {
      table: {
        disable: true,
      },
    },
  },
  args: {
    countries: ['RU', 'KZ', 'US', 'GB', 'AT', 'GE', 'VU'],
  },
};

export default meta;

type Story = StoryObj<typeof PhoneField>;

const getLabel = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'ru' ? 'Телефон' : 'Phone';
};

const getDemoCountryFlag = (country: CountryCode | null) => {
  switch (country) {
    case 'RU':
    case 'KZ':
    case 'US':
    case 'GB':
    case 'AT':
    case 'GE':
    case 'VU': {
      const FlagComponent = country ? Flags[`Flag${capitalize(country.toLowerCase())}` as keyof typeof Flags] : null;
      return FlagComponent ? <FlagComponent /> : <IconGlobalLineW500 />;
    }
    default:
      return <IconGlobalLineW500 />;
  }
};

const getCountryFlag = (country: CountryCode | null) => {
  const FlagComponent = country ? Flags[`Flag${capitalize(country.toLowerCase())}` as keyof typeof Flags] : null;
  return FlagComponent ? <FlagComponent /> : <IconGlobalLineW500 />;
};

export const Demo: Story = {
  render: (args, context) => {
    return (
      <PhoneField
        {...args}
        getCountryFlag={getDemoCountryFlag}
        label={getLabel(context)}
        style={{ width: '250px', marginTop: '30px' }}
      />
    );
  },
};

export const Controlled: Story = {
  render: function Render(args, context) {
    const [value, setValue] = useState('+7950');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px' }}>
        <div>
          <PhoneField
            {...args}
            getCountryFlag={getDemoCountryFlag}
            label={getLabel(context)}
            style={{ width: '250px', marginTop: '30px' }}
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>
        <div>{value}</div>
        <Button size="200" variant="outlined" onClick={() => setValue('+79509999999')}>
          +79509999999
        </Button>
        <Button size="200" variant="outlined" onClick={() => setValue('+44 21 2312 3123')}>
          +442123123123
        </Button>
      </div>
    );
  },
};

export const DefaultCountry: Story = {
  render: (args, context) => {
    return (
      <PhoneField
        {...args}
        defaultCountry="RU"
        getCountryFlag={getDemoCountryFlag}
        label={getLabel(context)}
        style={{ width: '250px', marginTop: '30px' }}
      />
    );
  },
};

export const AllCountries: Story = {
  render: (args, context) => {
    return (
      <PhoneField
        {...args}
        countries={COUNTRIES}
        getCountryFlag={getCountryFlag}
        label={getLabel(context)}
        style={{ width: '250px', marginTop: '30px' }}
      />
    );
  },
};

export const PreferredCountries: Story = {
  render: (args, context) => {
    return (
      <PhoneField
        {...args}
        getCountryFlag={getDemoCountryFlag}
        label={getLabel(context)}
        preferredCountries={['RU', 'US']}
        style={{ width: '250px', marginTop: '30px' }}
      />
    );
  },
};

export const SingleCountry: Story = {
  render: (args, context) => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px' }}>
        <PhoneField {...args} countries={['RU']} getCountryFlag={getCountryFlag} label={getLabel(context)} />
        <PhoneField {...args} countries={['GB']} getCountryFlag={getCountryFlag} label={getLabel(context)} />
      </div>
    );
  },
};

export const WithoutButton: Story = {
  render: (args, context) => {
    return <PhoneField {...args} countries={['RU']} label={getLabel(context)} startAdornment={null} />;
  },
};
