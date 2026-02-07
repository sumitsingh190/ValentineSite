import os

# Cosmic Soulmate Theme Stickers
stickers = [
    ("sticker_1.svg", "🌠", "#ffd700"),  # The Question (Shooting Star)
    ("sticker_2.svg", "💫", "#e0aaff"),  # Connection (Dizzy/Stars)
    ("sticker_3.svg", "🌌", "#9d4edd"),  # Best Memory (Milky Way)
    ("sticker_4.svg", "🌙", "#f0f0f0"),  # Special Place (Crescent Moon)
    ("sticker_5.svg", "🚀", "#ff9e00"),  # Next Destination (Rocket)
    ("sticker_6.svg", "🔮", "#d8b4fe"),  # Our Energy (Crystal Ball)
    ("sticker_7.svg", "✨", "#fffac2"),  # Little Sparks (Sparkles)
    ("sticker_8.svg", "🪐", "#e2afff"),  # Feelings (Ringed Planet)
    ("sticker_9.svg", "🌘", "#a2d2ff"),  # Missing You (Waning Moon)
    ("sticker_10.svg", "🔭", "#cdb4db"), # Future Vision (Telescope)
    ("sticker_11.svg", "🙏", "#ffd700"), # Gratitude (Folded Hands/Prayer - Gold)
    ("sticker_12.svg", "💍", "#bde0fe"), # Promise (Ring)
    ("sticker_13.svg", "💖", "#ff007f"), # Final Dedication (Sparkling Heart)
]

# SVG Template with Glow Filter
svg_template = '''<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <defs>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <circle cx="100" cy="100" r="90" fill="none" stroke="{color}" stroke-width="2" opacity="0.5" />
  <circle cx="100" cy="100" r="80" fill="{color}" opacity="0.1" />
  <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle" font-size="90" filter="url(#glow)">{emoji}</text>
</svg>'''

output_dir = "c:/Projects/LangChain/ValentineSite"

for filename, emoji, color in stickers:
    content = svg_template.format(emoji=emoji, color=color)
    with open(os.path.join(output_dir, filename), "w", encoding="utf-8") as f:
        f.write(content)

print("Cosmic SVGs generated.")
