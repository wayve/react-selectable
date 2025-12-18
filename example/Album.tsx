import { forwardRef, type CSSProperties } from "react";

interface AlbumProps {
  title: string;
  year: number;
  selected?: boolean;
}

const albumStyle: CSSProperties = {
  width: 150,
  height: 100,
  margin: 8,
  padding: 12,
  backgroundColor: "#f5f5f5",
  border: "2px solid #ddd",
  borderRadius: 8,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer",
  transition: "all 0.2s ease",
  userSelect: "none",
};

const selectedStyle: CSSProperties = {
  ...albumStyle,
  backgroundColor: "#e3f2fd",
  borderColor: "#2196f3",
  boxShadow: "0 2px 8px rgba(33, 150, 243, 0.3)",
};

const titleStyle: CSSProperties = {
  fontSize: 14,
  fontWeight: 600,
  textAlign: "center",
  marginBottom: 4,
  color: "#333",
};

const yearStyle: CSSProperties = {
  fontSize: 12,
  color: "#666",
};

export const Album = forwardRef<HTMLDivElement, AlbumProps>(
  ({ title, year, selected = false }, ref) => {
    return (
      <div ref={ref} style={selected ? selectedStyle : albumStyle}>
        <div style={titleStyle}>{title}</div>
        <div style={yearStyle}>{year}</div>
      </div>
    );
  }
);

Album.displayName = "Album";

export default Album;
