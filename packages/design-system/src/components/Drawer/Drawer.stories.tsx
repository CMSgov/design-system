import { useState } from 'react';
import { Button } from '../Button';
import { action } from 'storybook/actions';
import Drawer from './Drawer';
import NoStoryDocTemplate from '../../../../../.storybook/docs/NoStoryDocTemplate.mdx';
import type { Meta, StoryObj } from '@storybook/react-webpack5';

const meta: Meta<typeof Drawer> = {
  title: 'Components/Drawer',
  component: Drawer,
  argTypes: {
    ariaLabel: {
      table: {
        defaultValue: {
          summary: 'Close help drawer',
        },
      },
    },
    children: {
      control: 'text',
      type: {
        name: 'ReactNode' as 'string',
        required: true,
      },
    },
    closeButtonText: {
      table: {
        defaultValue: {
          summary: 'Close',
        },
      },
    },
    headingLevel: {
      table: {
        defaultValue: {
          summary: '3',
        },
      },
    },
  },
  args: {
    footerTitle: 'Footer Title',
    footerBody: <p className="ds-text-body--md ds-u-margin--0">Footer content</p>,
    heading: 'Drawer Heading',
  },
  // The Drawer was overlapping the docs page, so customizing the docs page to remove the examples
  parameters: {
    docs: {
      page: NoStoryDocTemplate,
      underlyingHtmlElements: ['dialog'],
    },
  },
};
export default meta;

type Story = StoryObj<typeof Drawer>;

const drawerContent = (
  <>
    <strong>An Explanation</strong>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
      labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
      laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
      voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
      non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor
      sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
      magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
      aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit
      esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
      sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet,
      consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
      aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
      ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
      dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
      qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur
      adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
      minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
      consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
      fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
      officia deserunt mollit anim id est laborum.
    </p>
  </>
);

export const Default: Story = {
  render: function Component(args) {
    const [drawerOpen, updateOpen] = useState(false);

    const showDrawer = () => {
      updateOpen(true);
    };

    const hideDrawer = (...params) => {
      action('onCloseClick')(...params);
      updateOpen(false);
    };

    return (
      <>
        <Drawer
          {...args}
          onCloseClick={hideDrawer}
          footerTitle="Footer Title"
          footerBody={<p className="ds-text-body--md ds-u-margin--0">Footer content</p>}
          heading="Drawer Heading"
          isOpen={drawerOpen}
        >
          {args.children || drawerContent}
        </Drawer>
        <Button
          aria-haspopup="dialog"
          className="ds-c-drawer__toggle"
          variation="ghost"
          onClick={showDrawer}
        >
          Click to toggle drawer
        </Button>
      </>
    );
  },
};

export const BackdropClickExits: Story = {
  render: function Component(args) {
    const [drawerOpen, setDrawerOpen] = useState(false);

    const showDrawer = () => {
      setDrawerOpen(true);
    };

    const hideDrawer = (event) => {
      action('onCloseClick')(event);
      setDrawerOpen(false);
    };

    return (
      <>
        <Drawer
          {...args}
          isOpen={drawerOpen}
          onCloseClick={hideDrawer}
          backdropClickExits={true}
          footerTitle="Footer Title"
          footerBody={<p className="ds-text-body--md ds-u-margin--0">Footer content</p>}
          heading="Drawer with Backdrop Click Exit"
        >
          {args.children || drawerContent}
        </Drawer>
        <Button
          aria-haspopup="dialog"
          className="ds-c-drawer__toggle"
          variation="ghost"
          onClick={showDrawer}
        >
          Click to toggle drawer
        </Button>
      </>
    );
  },
  args: {
    backdropClickExits: true,
    hasFocusTrap: true,
  },
};
