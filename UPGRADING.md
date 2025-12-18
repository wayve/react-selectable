# Upgrading from v3 to v4

This guide covers migrating from react-selectable v3 (class-based, legacy React APIs) to v4 (hooks-based, modern React).

## Breaking Changes

### 1. Minimum React Version

**v3:** React 15+
**v4:** React 16.8+ (hooks required)

### 2. Package Name

```diff
- import { SelectableGroup, createSelectable } from 'react-selectable';
+ import { SelectableGroup, createSelectable } from '@ivo/react-selectable';
```

### 3. HOC Components Must Forward Refs

In v3, `createSelectable` used `findDOMNode` internally, so wrapped components didn't need to handle refs.

In v4, wrapped components **must** use `forwardRef`:

```tsx
// v3 - refs not required
class Album extends React.Component {
  render() {
    return <div>{this.props.title}</div>;
  }
}
const SelectableAlbum = createSelectable(Album);

// v4 - refs required
const Album = forwardRef((props, ref) => (
  <div ref={ref}>{props.title}</div>
));
const SelectableAlbum = createSelectable(Album);
```

### 4. String Refs No Longer Supported

Replace string refs with `useRef` or `createRef`:

```tsx
// v3
<SelectableGroup ref="selectable">

// v4
const selectableRef = useRef(null);
<SelectableGroup ref={selectableRef}>
```

### 5. New Selection Box Props

The selection box is now customizable via props instead of CSS overrides:

```tsx
// v4 - new props
<SelectableGroup
  selectboxRef={myRef}           // Access the selectbox element
  selectboxClassName="my-box"    // Add custom classes
  selectboxStyle={{ ... }}       // Add custom styles
>
```

## New Features in v4

### 1. Hook API

New `useSelectable` hook as an alternative to the HOC:

```tsx
import { useSelectable } from '@ivo/react-selectable';

function MyItem({ id }) {
  const ref = useRef(null);
  useSelectable(ref, id);
  
  return <div ref={ref}>Content</div>;
}
```

### 2. TypeScript Support

Full TypeScript support with exported types:

```tsx
import type {
  SelectableGroupProps,
  SelectableKey,
  UseSelectableOptions,
} from '@ivo/react-selectable';
```

### 3. Disable Individual Items

```tsx
useSelectable(ref, id, { disabled: true });
```

## Migration Steps

### Step 1: Update Package

```bash
# Remove old package
npm uninstall react-selectable

# Install new package
npm install @ivo/react-selectable
```

### Step 2: Update Imports

```diff
- import { SelectableGroup, createSelectable } from 'react-selectable';
+ import { SelectableGroup, createSelectable } from '@ivo/react-selectable';
```

### Step 3: Convert Class Components (if using createSelectable)

Wrap your components with `forwardRef`:

```tsx
// Before
class Item extends Component {
  render() {
    return <div className={this.props.selected ? 'selected' : ''}>
      {this.props.title}
    </div>;
  }
}

// After
const Item = forwardRef(({ title, selected }, ref) => (
  <div ref={ref} className={selected ? 'selected' : ''}>
    {title}
  </div>
));
```

### Step 4: Replace String Refs

```tsx
// Before
componentDidMount() {
  this.refs.selectable.someMethod();
}
<SelectableGroup ref="selectable">

// After
const selectableRef = useRef(null);
useEffect(() => {
  // selectableRef.current is now the DOM element
}, []);
<SelectableGroup ref={selectableRef}>
```

### Step 5: (Optional) Migrate to Hook API

For new code or gradual migration, consider using the hook API:

```tsx
// HOC approach (still works)
const SelectableItem = createSelectable(Item);
<SelectableItem selectableKey={id} {...props} />

// Hook approach (new)
function SelectableItem({ id, ...props }) {
  const ref = useRef(null);
  useSelectable(ref, id);
  return <Item ref={ref} {...props} />;
}
```

## Compatibility

Both `createSelectable` (HOC) and `useSelectable` (hook) APIs are fully supported. You can use them interchangeably or mix them in the same application.
