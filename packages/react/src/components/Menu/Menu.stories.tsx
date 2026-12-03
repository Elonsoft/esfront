import { ComponentProps, useState } from 'react';

import { Meta, StoryContext, StoryObj } from '@storybook/react-vite';

import { Menu } from './Menu';

import { IconUploadFillW500 } from '../../icons';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { ListItem, ListItemIcon, ListItemText } from '../ListItem';
import { MenuItem } from '../MenuItem';

const getButtonText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Open menu' : 'Открыть меню';
};

const getCutText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Cut' : 'Вырезать';
};

const getCopyText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Copy' : 'Копировать';
};

const getPasteText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Paste' : 'Вставить';
};

const getActionText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Action' : 'Действие';
};

const getErrorActionText = (context: StoryContext<unknown>) => {
  return context.globals.locale === 'en' ? 'Dangerous action' : 'Опасное действие';
};

type Args = ComponentProps<typeof ListItem>;

const meta: Meta<Args> = {
  tags: ['autodocs'],
  title: 'Menu',
  parameters: {
    references: ['Menu', 'MenuList', 'MenuItem', 'ListItem', 'ListItemIcon', 'ListItemText'],
  },
  argTypes: {
    size: {
      control: {
        type: 'select',
      },
      options: ['100', '200', '300', '400'],
    },
  },
  args: {
    size: '200',
  },
};

export default meta;

type Story = StoryObj<Args>;

export const Demo: Story = {
  render: function Render(args, context) {
    const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

    const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      setAnchorEl(event.currentTarget);
    };

    const onClose = () => {
      setAnchorEl(null);
    };

    return (
      <div>
        <Button variant="contained" onClick={onClick}>
          {getButtonText(context)}
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={!!anchorEl}
          slotProps={{
            paper: {
              style: {
                margin: '4px 0',
                minWidth: 192,
              },
            },
          }}
          onClose={onClose}
        >
          <MenuItem selected size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </MenuItem>
          <MenuItem disabled size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </MenuItem>
          <MenuItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </MenuItem>
          <Divider className="my-8" />
          <MenuItem size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem error size={args.size}>
            <ListItemText>{getErrorActionText(context)}</ListItemText>
          </MenuItem>
          <MenuItem error size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getErrorActionText(context)}</ListItemText>
          </MenuItem>
        </Menu>
      </div>
    );
  },
};

export const DemoList: Story = {
  render: (args, context) => {
    return (
      <div
        style={{
          maxWidth: '360px',
          boxShadow: 'var(--es-shadow-down-500)',
          backgroundColor: 'var(--es-shadow-surface-400)',
          borderRadius: '4px',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </ListItem>
          <Divider className="my-8" />
          <ListItem size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </ListItem>
          <ListItem size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </ListItem>
        </ul>
      </div>
    );
  },
};

export const DemoListButton: Story = {
  render: (args, context) => {
    return (
      <div
        style={{
          maxWidth: '360px',
          boxShadow: 'var(--es-shadow-down-500)',
          backgroundColor: 'var(--es-shadow-surface-400)',
          borderRadius: '4px',
        }}
      >
        <ul style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
          <ListItem button selected size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCutText(context)}</ListItemText>
          </ListItem>
          <ListItem button disabled size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getCopyText(context)}</ListItemText>
          </ListItem>
          <ListItem button size={args.size}>
            <ListItemIcon>
              <IconUploadFillW500 />
            </ListItemIcon>
            <ListItemText>{getPasteText(context)}</ListItemText>
          </ListItem>
          <Divider className="my-8" />
          <ListItem button size={args.size}>
            <ListItemText>{getActionText(context)}</ListItemText>
          </ListItem>
          <ListItem button size={args.size}>
            <ListItemText inset>{getActionText(context)}</ListItemText>
          </ListItem>
        </ul>
      </div>
    );
  },
};
