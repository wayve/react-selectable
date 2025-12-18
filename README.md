# @ivo/react-selectable

A modern React library for enabling mouse-drag selection of components. Supports both hooks and HOC patterns, fully typed with TypeScript, and works with React 16.8+.

## Features

- Modern React hooks API (`useSelectable`)
- Legacy HOC support (`createSelectable`) for gradual migration
- Full TypeScript support with exported types
- No legacy React APIs (no `findDOMNode`, no legacy context)
- Works with React 16.8, 17, and 18+
- Customizable selection box styling
- Zero dependencies except `classnames`

## Installation

```bash
# Using bun
bun add @ivo/react-selectable

# Using npm
npm install @ivo/react-selectable

# Using yarn
yarn add @ivo/react-selectable
```

## Quick Start

### Using the Hook API (Recommended)

```tsx
import { useRef } from 'react';
import { SelectableGroup, useSelectable } from '@ivo/react-selectable';

function SelectableItem({ id, children }) {
  const ref = useRef(null);
  useSelectable(ref, id);
  
  return <div ref={ref}>{children}</div>;
}

function App() {
  const handleSelection = (selectedKeys) => {
    console.log('Selected:', selectedKeys);
  };

  return (
    <SelectableGroup onEndSelection={handleSelection}>
      <SelectableItem id="item-1">Item 1</SelectableItem>
      <SelectableItem id="item-2">Item 2</SelectableItem>
      <SelectableItem id="item-3">Item 3</SelectableItem>
    </SelectableGroup>
  );
}
```

### Using the HOC API

```tsx
import { forwardRef } from 'react';
import { SelectableGroup, createSelectable } from '@ivo/react-selectable';

const Item = forwardRef(({ title, selected }, ref) => (
  <div ref={ref} className={selected ? 'selected' : ''}>
    {title}
  </div>
));

const SelectableItem = createSelectable(Item);

function App() {
  const [selectedItems, setSelectedItems] = useState([]);

  return (
    <SelectableGroup onEndSelection={setSelectedItems}>
      {items.map((item, index) => (
        <SelectableItem
          key={index}
          selectableKey={index}
          title={item.title}
          selected={selectedItems.includes(index)}
        />
      ))}
    </SelectableGroup>
  );
}
```

## API Reference

### `<SelectableGroup>`

The container component that enables selection behavior.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | `ReactNode` | required | Child elements |
| `onSelection` | `(keys, event) => void` | - | Called during selection as items are selected/deselected |
| `onEndSelection` | `(keys, event) => void` | - | Called when selection ends (mouse up) |
| `onBeginSelection` | `(event) => boolean \| void` | - | Called when selection begins. Return `false` to cancel |
| `onBeginDrag` | `(event) => void` | - | Called when the selection box starts being dragged |
| `onNonItemClick` | `(event) => void` | - | Called when clicking on empty space |
| `component` | `keyof JSX.IntrinsicElements` | `"div"` | The HTML element type for the container |
| `tolerance` | `number` | `0` | Pixels of overlap required before item is selected |
| `fixedPosition` | `boolean` | `false` | Use fixed positioning for selection box |
| `preventDefault` | `boolean` | `true` | Call preventDefault on mousedown events |
| `enabled` | `boolean` | `true` | Whether selection is enabled |
| `className` | `string` | - | CSS class for the container |
| `selectingClassName` | `string` | - | CSS class added while selecting |
| `selectboxRef` | `Ref<HTMLDivElement>` | - | Ref to the selection box element |
| `selectboxClassName` | `string` | - | CSS class for the selection box |
| `selectboxStyle` | `CSSProperties` | - | Custom styles for the selection box |

### `useSelectable(ref, key, options?)`

Hook to make an element selectable.

#### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `ref` | `RefObject<HTMLElement>` | Ref to the DOM element |
| `key` | `string \| number` | Unique identifier for this item |
| `options.disabled` | `boolean` | If true, item won't be selectable |

#### Example

```tsx
function MyItem({ id }) {
  const ref = useRef(null);
  useSelectable(ref, id, { disabled: false });
  
  return <div ref={ref}>Content</div>;
}
```

### `createSelectable(Component)`

Higher-Order Component that makes a component selectable.

#### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `Component` | `ComponentType` | Component to wrap (must forward refs) |

#### Returns

A new component with an additional `selectableKey` prop.

#### Example

```tsx
const Item = forwardRef((props, ref) => (
  <div ref={ref}>{props.title}</div>
));

const SelectableItem = createSelectable(Item);

// Usage
<SelectableItem selectableKey="unique-id" title="My Item" />
```

### Utility Functions

These utilities are exported for advanced use cases:

```tsx
import {
  isNodeIn,
  isNodeInRoot,
  doObjectsCollide,
  getBoundsForNode,
  mergeRefs,
} from '@ivo/react-selectable';
```

## Styling the Selection Box

You can customize the selection box appearance:

```tsx
<SelectableGroup
  selectboxClassName="my-selectbox"
  selectboxStyle={{
    backgroundColor: 'rgba(0, 120, 255, 0.1)',
    border: '2px solid #0078ff',
    borderRadius: 4,
  }}
>
  {/* children */}
</SelectableGroup>
```

## TypeScript

All types are exported:

```tsx
import type {
  SelectableGroupProps,
  SelectableKey,
  SelectableContextValue,
  UseSelectableOptions,
  NodeBounds,
  BoundsObject,
} from '@ivo/react-selectable';
```

## Browser Support

Works in all modern browsers. Requires React 16.8+ (hooks support).

## Migration from v3

See [UPGRADING.md](./UPGRADING.md) for migration instructions from the legacy version.

## Development

```bash
# Install dependencies
bun install

# Run tests
bun test

# Type check
bun run typecheck

# Build
bun run build

# Run example
bun run dev
```

## License

MIT
