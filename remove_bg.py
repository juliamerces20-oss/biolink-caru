"""
Remove black background from logo_cgm_transparent.png.
Any pixel where R < 40 AND G < 40 AND B < 40 is set to fully transparent.
"""
from PIL import Image

path = "logo_cgm_transparent.png"
img = Image.open(path).convert("RGBA")
pixels = img.load()

width, height = img.size
for y in range(height):
    for x in range(width):
        r, g, b, a = pixels[x, y]
        if r < 40 and g < 40 and b < 40:
            pixels[x, y] = (r, g, b, 0)

img.save(path)
print(f"Done. Saved {path} ({width}x{height}px)")
