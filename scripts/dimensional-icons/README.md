# MoreFusion dimensional icon assets
The icon contours come from the installed Lucide React package (ISC/MIT; see `public/licenses/lucide.txt`). Each contour is sampled into a 3D Blender curve and rendered as beveled physical geometry. The web component uses one transparent WebP sprite and interactive CSS transforms, with reduced-motion support.
Regenerate from the repository root with Node, Blender 4.3+ and Python with svgpathtools and Pillow:
```
mkdir -p /tmp/mf3d
node scripts/dimensional-icons/extract.cjs
python scripts/dimensional-icons/paths.py
blender -b -t 3 --python scripts/dimensional-icons/render.py
python scripts/dimensional-icons/pack.py
```
Keep icon ordering in `DimensionalIcon.tsx` aligned with extract.cjs. No Blender dependency in the web runtime.
