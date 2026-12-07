import { HexGrid, Layout, Hexagon, Pattern } from "react-hexgrid";

import tory from "../img/tory.jpg";
import classes from "../styles/BodyHexGrid.module.scss";
import { Link } from "react-router-dom";

// Romb: Planiteus u góry, Portfolio i Trovebites po bokach, Intracore na dole.
// About me i Interests są na razie ukryte (podstrony /aboutme i /interests zostają).
const HEXES = [
  {
    id: "planiteus",
    q: 0,
    r: -1,
    s: 1,
    label: "Planiteus",
    url: "https://www.planiteus.pl",
    featured: true,
  },
  {
    id: "portfolio",
    q: -2,
    r: 1,
    s: 1,
    label: "Portfolio",
    path: "/portfolio",
  },
  {
    id: "trovebites",
    q: 2,
    r: -1,
    s: -1,
    label: "Trovebites",
    url: "https://trovebites.com/",
  },
  {
    id: "intracore",
    q: 0,
    r: 1,
    s: -1,
    label: "Intracore",
    note: "w budowie",
    disabled: true,
  },
];

function hexagonClassName(hex) {
  return [
    classes.hexagon,
    hex.featured && classes.hexagonFeatured,
    hex.disabled && classes.hexagonDisabled,
  ]
    .filter(Boolean)
    .join(" ");
}

function HexLabel({ hex }) {
  const labelClassName =
    hex.label.length > 10 ? classes.labelLong : classes.label;

  if (!hex.note) {
    return (
      <text x="0" y="0" className={labelClassName}>
        {hex.label}
      </text>
    );
  }

  return (
    <>
      <text x="0" y="-0.6" className={labelClassName}>
        {hex.label}
      </text>
      <text x="0" y="1.2" className={classes.noteLabel}>
        {hex.note}
      </text>
    </>
  );
}

function HexTarget({ hex, children }) {
  if (hex.disabled) {
    return children;
  }
  if (hex.url) {
    return (
      <a
        href={hex.url}
        target="_blank"
        rel="noopener noreferrer"
        className={classes.hexLink}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={hex.path} className={classes.hexLink}>
      {children}
    </Link>
  );
}

function BodyHexGrid() {
  return (
    <div className={classes.hexGridContainer}>
      <HexGrid width={724} height={488} viewBox="-18.1 -12.2 36.2 24.4">
        <Pattern id="hex-image" link={tory} />

        <Layout
          size={{ x: 4.3, y: 4.3 }}
          flat={true}
          spacing={1.03}
          origin={{ x: 0, y: 0 }}
        >
          {HEXES.map((hex, index) => (
            <g
              key={hex.id}
              className={
                hex.disabled
                  ? `${classes.hexGroup} ${classes.hexGroupDisabled}`
                  : classes.hexGroup
              }
              style={{ animationDelay: `${index * 0.2}s` }}
              aria-disabled={hex.disabled || undefined}
            >
              {hex.disabled && <title>{`${hex.label} – ${hex.note}`}</title>}
              <HexTarget hex={hex}>
                <Hexagon
                  q={hex.q}
                  r={hex.r}
                  s={hex.s}
                  className={hexagonClassName(hex)}
                >
                  <HexLabel hex={hex} />
                </Hexagon>
              </HexTarget>
            </g>
          ))}
        </Layout>
      </HexGrid>
    </div>
  );
}

export default BodyHexGrid;
