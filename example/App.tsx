import { useState, useRef, useCallback, type CSSProperties } from "react";
import {
  SelectableGroup,
  createSelectable,
  useSelectable,
  isNodeInRoot,
  type SelectableKey,
} from "../src/index.ts";
import { Album } from "./Album.tsx";
import { Shape, type ShapeType } from "./Shape.tsx";
import { albums, type Album as AlbumType } from "./sample-data.ts";

// HOC-based selectable item
const SelectableAlbum = createSelectable(Album);
const SelectableShape = createSelectable(Shape);

// Hook-based selectable item (alternative approach)
interface HookBasedAlbumProps {
  id: SelectableKey;
  title: string;
  year: number;
  selected: boolean;
}

function HookBasedAlbum({ id, title, year, selected }: HookBasedAlbumProps) {
  const ref = useRef<HTMLDivElement>(null);
  useSelectable(ref, id);

  return <Album ref={ref} title={title} year={year} selected={selected} />;
}

// Hook-based selectable SVG shape
interface HookBasedShapeProps {
  id: SelectableKey;
  type: ShapeType;
  color: string;
  selected: boolean;
}

function HookBasedShape({ id, type, color, selected }: HookBasedShapeProps) {
  const ref = useRef<SVGGElement>(null);
  useSelectable(ref, id);

  return <Shape ref={ref} type={type} color={color} selected={selected} />;
}

// Sample shapes data
const shapes: { type: ShapeType; color: string }[] = [
  { type: "circle", color: "#e91e63" },
  { type: "rect", color: "#9c27b0" },
  { type: "polygon", color: "#673ab7" },
  { type: "circle", color: "#3f51b5" },
  { type: "rect", color: "#2196f3" },
  { type: "polygon", color: "#00bcd4" },
  { type: "circle", color: "#4caf50" },
  { type: "rect", color: "#ff9800" },
];

// Styles
const containerStyle: CSSProperties = {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "system-ui, -apple-system, sans-serif",
};

const sidebarStyle: CSSProperties = {
  width: 280,
  padding: 20,
  backgroundColor: "#fafafa",
  borderRight: "1px solid #eee",
};

const mainStyle: CSSProperties = {
  flex: 1,
  padding: 20,
};

const gridStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
};

const selectboxStyle: CSSProperties = {
  backgroundColor: "rgba(33, 150, 243, 0.1)",
  border: "2px solid #2196f3",
  borderRadius: 4,
};

const headingStyle: CSSProperties = {
  marginTop: 0,
  marginBottom: 20,
  color: "#333",
};

const controlStyle: CSSProperties = {
  marginBottom: 16,
};

const labelStyle: CSSProperties = {
  display: "block",
  marginBottom: 8,
  fontWeight: 500,
  color: "#555",
};

const checkboxLabelStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  cursor: "pointer",
};

const selectedListStyle: CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
};

const selectedItemStyle: CSSProperties = {
  padding: "6px 0",
  borderBottom: "1px solid #eee",
  fontSize: 14,
};

export default function App() {
  const [selectedItems, setSelectedItems] = useState<SelectableKey[]>([]);
  const [tolerance, setTolerance] = useState(0);
  const [useHookApi, setUseHookApi] = useState(false);
  const [enabled, setEnabled] = useState(true);

  const selectableRef = useRef<HTMLDivElement>(null);

  const handleSelection = useCallback((keys: SelectableKey[]) => {
    setSelectedItems(keys);
  }, []);

  const handleEndSelection = useCallback(
    (keys: SelectableKey[], _event: MouseEvent) => {
      console.log("Selection ended with keys:", keys);
    },
    []
  );

  const handleBeginSelection = useCallback((event: MouseEvent) => {
    console.log("Selection started at:", event.clientX, event.clientY);
    return true; // Return false to cancel selection
  }, []);

  const handleBeginDrag = useCallback((event: MouseEvent) => {
    console.log("Drag started at:", event.clientX, event.clientY);
  }, []);

  const handleNonItemClick = useCallback((_event: MouseEvent) => {
    console.log("Clicked on empty space");
    // Could clear selection here if desired
  }, []);

  // Clear selection when clicking outside the selectable area
  const handleDocumentClick = useCallback((e: React.MouseEvent) => {
    if (
      selectableRef.current &&
      !isNodeInRoot(e.target as Node, selectableRef.current)
    ) {
      setSelectedItems([]);
    }
  }, []);

  return (
    <div style={containerStyle} onClick={handleDocumentClick}>
      <div style={sidebarStyle}>
        <h1 style={headingStyle}>React Selectable</h1>

        <div style={controlStyle}>
          <label style={labelStyle}>
            Tolerance: <strong>{tolerance}px</strong>
          </label>
          <input
            type="range"
            min="0"
            max="50"
            step="1"
            value={tolerance}
            onChange={(e) => setTolerance(Number(e.target.value))}
            style={{ width: "100%" }}
          />
          <small style={{ color: "#888" }}>
            Pixels required inside selection box to register
          </small>
        </div>

        <div style={controlStyle}>
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              checked={useHookApi}
              onChange={(e) => setUseHookApi(e.target.checked)}
            />
            Use Hook API (useSelectable)
          </label>
        </div>

        <div style={controlStyle}>
          <label style={checkboxLabelStyle}>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
            />
            Selection enabled
          </label>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid #ddd", margin: "20px 0" }} />

        {selectedItems.length > 0 ? (
          <>
            <h3 style={{ marginTop: 0 }}>
              Selected ({selectedItems.length}):
            </h3>
            <ul style={selectedListStyle}>
              {selectedItems.map((key) => {
                const keyStr = String(key);
                if (keyStr.startsWith("shape-")) {
                  const shapeIndex = parseInt(keyStr.replace("shape-", ""));
                  const shape = shapes[shapeIndex];
                  return (
                    <li key={key} style={selectedItemStyle}>
                      {shape?.type} ({shape?.color})
                    </li>
                  );
                }
                const album = albums[key as number];
                return (
                  <li key={key} style={selectedItemStyle}>
                    {album?.title}
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <p style={{ color: "#888" }}>
            Click and drag to select items. Mix of HTML albums and SVG shapes!
          </p>
        )}
      </div>

      <div style={mainStyle} ref={selectableRef}>
        <SelectableGroup
          className="album-grid"
          selectingClassName="is-selecting"
          onSelection={handleSelection}
          onEndSelection={handleEndSelection}
          onBeginSelection={handleBeginSelection}
          onBeginDrag={handleBeginDrag}
          onNonItemClick={handleNonItemClick}
          tolerance={tolerance}
          enabled={enabled}
          selectboxStyle={selectboxStyle}
        >
          <h2 style={{ marginTop: 0, marginBottom: 16, color: "#666" }}>HTML Elements (Albums)</h2>
          <div style={gridStyle}>
            {albums.map((album: AlbumType, index: number) => {
              const isSelected = selectedItems.includes(index);

              if (useHookApi) {
                return (
                  <HookBasedAlbum
                    key={index}
                    id={index}
                    title={album.title}
                    year={album.year}
                    selected={isSelected}
                  />
                );
              }

              return (
                <SelectableAlbum
                  key={index}
                  selectableKey={index}
                  title={album.title}
                  year={album.year}
                  selected={isSelected}
                />
              );
            })}
          </div>

          <h2 style={{ marginTop: 32, marginBottom: 16, color: "#666" }}>SVG Elements (Shapes)</h2>
          <svg width="500" height="140" style={{ backgroundColor: "#fafafa", borderRadius: 8, border: "1px solid #eee" }}>
            {shapes.map((shape, index) => {
              const shapeKey = `shape-${index}`;
              const isSelected = selectedItems.includes(shapeKey);
              const x = (index % 4) * 70 + 10;
              const y = Math.floor(index / 4) * 70 + 10;

              if (useHookApi) {
                return (
                  <g key={shapeKey} transform={`translate(${x}, ${y})`}>
                    <HookBasedShape
                      id={shapeKey}
                      type={shape.type}
                      color={shape.color}
                      selected={isSelected}
                    />
                  </g>
                );
              }

              return (
                <g key={shapeKey} transform={`translate(${x}, ${y})`}>
                  <SelectableShape
                    selectableKey={shapeKey}
                    type={shape.type}
                    color={shape.color}
                    selected={isSelected}
                  />
                </g>
              );
            })}
          </svg>
        </SelectableGroup>
      </div>
    </div>
  );
}
