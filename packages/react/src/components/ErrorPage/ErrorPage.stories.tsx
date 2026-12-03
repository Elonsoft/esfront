import { Meta, StoryObj } from '@storybook/react-vite';

import {
  ErrorPage,
  ErrorPageActions,
  ErrorPageDescription,
  ErrorPageFooter,
  ErrorPageHeading,
  ErrorPageLogo,
  ErrorPageStatus,
  ErrorPageStatusIcon403,
} from '.';

import { IconArrowLeftLineW500 } from '../../icons';
import { Button } from '../Button';

const meta: Meta<typeof ErrorPage> = {
  tags: ['autodocs'],
  component: ErrorPage,
  parameters: {
    references: [
      'ErrorPage',
      'ErrorPageActions',
      'ErrorPageDescription',
      'ErrorPageFooter',
      'ErrorPageHeading',
      'ErrorPageLogo',
      'ErrorPageStatus',
    ],
  },
};

export default meta;

type Story = StoryObj<typeof ErrorPage>;

export const Demo: Story = {
  render: (_args, context) => {
    const locale = (context.globals.locale || 'en') as 'en' | 'ru';

    return (
      <div style={{ margin: '-1rem' }}>
        <ErrorPage style={{ backgroundImage: 'url(https://placehold.co/100x100)' }}>
          <ErrorPageLogo>LOGO</ErrorPageLogo>

          <ErrorPageStatus>
            <ErrorPageStatusIcon403 />
          </ErrorPageStatus>

          <ErrorPageHeading>{locale === 'ru' ? 'Доступ запрещён' : 'Forbidden'}</ErrorPageHeading>

          <ErrorPageDescription>
            {locale === 'ru'
              ? 'У вас нет разрешения на просмотр этой страницы или выполнение данной операции.'
              : 'You do not have permission to view this page or to perform this operation.'}
          </ErrorPageDescription>

          <ErrorPageActions>
            <Button color="tertiary" size="600" startIcon={<IconArrowLeftLineW500 />} variant="outlined">
              {locale === 'ru' ? 'Назад' : 'Back'}
            </Button>
            <Button color="primary" size="600" variant="outlined">
              {locale === 'ru' ? 'На главную' : 'Go to home'}
            </Button>
          </ErrorPageActions>

          <ErrorPageFooter>{locale === 'ru' ? 'Код ошибки 403' : 'Error code 403'}</ErrorPageFooter>
        </ErrorPage>
      </div>
    );
  },
};
