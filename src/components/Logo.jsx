function Logo({ className = "w-8 h-8", variant = "color" }) {
  const colors = {
    color: {
      primary: "#0A2540",
      accent: "#D4AF37"
    },
    white: {
      primary: "#FFFFFF",
      accent: "#FFFFFF"
    },
    dark: {
      primary: "#0A2540",
      accent: "#0A2540"
    }
  };

  const { primary, accent } = colors[variant] || colors.color;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Navy blue background */}
      <rect
        x="0"
        y="0"
        width="100"
        height="100"
        fill="#0A2540"
        rx="8"
      />
      
      {/* White Christian cross - traditional proportions */}
      <g>
        {/* Vertical beam - longer, positioned higher */}
        <rect
          x="43"
          y="15"
          width="14"
          height="70"
          fill="#FFFFFF"
          rx="1.5"
        />
        {/* Horizontal beam - shorter, positioned in upper third */}
        <rect
          x="28"
          y="33"
          width="44"
          height="14"
          fill="#FFFFFF"
          rx="1.5"
        />
      </g>
    </svg>
  );
}

export default Logo;
