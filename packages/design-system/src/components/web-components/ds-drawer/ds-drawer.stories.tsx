import type * as React from 'react';
import type { Meta } from '@storybook/react-webpack5';
import { useEffect } from 'react';
import { action } from 'storybook/actions';
import { webComponentDecorator } from '../storybook';
import NoStoryWebComponentDocTemplate from '../../../../../../.storybook/docs/NoStoryWebComponentDocTemplate.mdx';
import './ds-drawer';
import '../ds-button';

const meta: Meta = {
  title: 'Web Components/ds-drawer',
  decorators: [webComponentDecorator],
  parameters: {
    docs: {
      page: NoStoryWebComponentDocTemplate,
      description: {
        component:
          'For information about how and when to use this component, [refer to its full documentation page](https://design.cms.gov/components/drawer/).',
      },
      slots: {
        'footer-body': {
          description:
            'Slot for displaying custom content in the footer area of the Drawer. This can include text, or HTML elements. Use this slot to provide additional contextual information, actions, or links within the Drawer footer.',
        },
      },
      componentEvents: {
        'ds-close-click': {
          description:
            "A callback function triggered when the user clicks the close button or presses the ESC key, provided focus trapping is active. The visibility of the drawer is managed by the parent component, which must utilize this callback to toggle the drawer's display. The drawer itself does not automatically hide.",
        },
      },
    },
  },
  argTypes: {
    'backdrop-click-exits': {
      description:
        'Pass `true` to have the dialog close when its backdrop pseudo-element is clicked. \n\n**Note:** This only works when `hasFocusTrap` is also set to `"true"`, since that causes the dialog to be opened with `showModal()` which enables the backdrop.',
      control: 'boolean',
    },
    'close-button-aria-label': {
      description: 'Gives more context to screen readers on the Drawer close button.',
      control: 'text',
    },
    'close-button-text': {
      description: 'Content for the close button, specified as a string.',
      control: 'text',
    },
    'close-button-variation': {
      description: 'Style variation for the close button ("solid" or "ghost").',
      control: { type: 'radio' },
      options: ['solid', 'ghost'],
    },
    children: {
      description: 'Content to be rendered inside the drawer.',
      control: 'text',
    },
    'class-name': {
      description: 'CSS class to apply custom styles to the Drawer.',
      control: 'text',
    },
    'footer-body': {
      description:
        'Content to be displayed in the footer area of the Drawer. Accepts a string value, typically for simple text content. For more complex content, consider using the `footer-body` slot.',
      control: 'text',
    },
    'footer-title': {
      description: 'Title for the footer section of the Drawer.',
      control: 'text',
    },
    'has-focus-trap': {
      description: 'Enables focus trap functionality within the Drawer.',
      control: 'boolean',
    },
    heading: {
      description:
        'Text for the Drawer heading. Required because the heading gives the drawer its accessible name.',
      control: 'text',
    },
    'heading-id': {
      description:
        'A unique `id` to be used on the heading element to label multiple Drawer instances.',
      control: 'text',
    },
    'heading-level': {
      description: 'Heading level type to override default `<h3>`.',
      control: { type: 'select' },
      options: ['1', '2', '3', '4', '5'],
    },
    'is-header-sticky': {
      description: 'Enables "sticky" position for the Drawer header.',
      control: 'boolean',
    },
    'is-footer-sticky': {
      description: 'Enables "sticky" position for the Drawer footer.',
      control: 'boolean',
    },
    'is-open': {
      description: 'Controls whether the Drawer is in an open state.',
      control: 'boolean',
    },
  },
};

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

const Template = (args: React.JSX.IntrinsicElements['ds-drawer']) => {
  useEffect(() => {
    const drawerElement = document.querySelector('ds-drawer');
    const toggleButton = document.querySelector('ds-button');

    if (!drawerElement || !toggleButton) return;

    const handleDrawerClose = (event: Event) => {
      action('ds-close-click')(event);
      drawerElement.setAttribute('is-open', 'false');
    };

    const handleDrawerOpen = () => {
      drawerElement.setAttribute('is-open', 'true');
    };

    drawerElement.addEventListener('ds-close-click', handleDrawerClose);
    toggleButton.addEventListener('click', handleDrawerOpen);

    return () => {
      drawerElement.removeEventListener('ds-close-click', handleDrawerClose);
      toggleButton.removeEventListener('click', handleDrawerOpen);
    };
  }, []);

  const toggleButtonArgs = {
    'class-name': 'ds-c-drawer__toggle',
    id: 'ds-button',
    variation: 'ghost',
    'aria-haspopup': 'dialog',
  } as const;

  return (
    <div>
      {/* TODO: drop this cast with https://jira.cms.gov/browse/CMSDS-4614. This element's
          props collapse to an index signature of `[x: string]: string`, which rejects both
          the spread of its own props type and the element children nested below. */}
      <ds-drawer {...(args as any)}>
        {args.children || drawerContent}
        <span slot="footer-body">
          <p className="ds-text-body--md ds-u-margin--0">
            {args['footer-body'] ? args['footer-body'] : 'Default slotted footer content'}
          </p>
        </span>
      </ds-drawer>
      <ds-button {...toggleButtonArgs}>Click to toggle drawer</ds-button>
    </div>
  );
};

export const Default = {
  render: Template,

  args: {
    heading: 'Drawer Heading',
    'footer-title': 'Footer Title',
  },
};

export const WithBackdropClickExits = {
  render: Template,

  args: {
    'backdrop-click-exits': 'true',
    'has-focus-trap': 'true',
    ...Default.args,
  },
};

export default meta;
