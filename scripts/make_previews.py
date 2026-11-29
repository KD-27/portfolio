"""Makes the 1200x630 JPG link previews in public/og/ from each page's cover image.

Some sites (LinkedIn among them) don't show WebP link previews, so the build points each page's
og:image at a JPG copy. Run this after adding a post or project (needs Pillow):

    node scripts/prerender.mjs --previews | python scripts/make_previews.py

Existing previews are skipped; pass --force to remake them all.
"""
import json
import os
import sys

from PIL import Image, ImageOps

SIZE = (1200, 630)


def main() -> None:
    force = '--force' in sys.argv
    made = skipped = 0
    for line in sys.stdin:
        line = line.strip()
        if not line.startswith('{'):
            continue
        job = json.loads(line)
        out, src = job['out'], job['src']
        if os.path.exists(out) and not force:
            skipped += 1
            continue
        with Image.open(src) as im:
            # Crop to the preview shape around the centre, then flatten any transparency onto white
            im = ImageOps.fit(ImageOps.exif_transpose(im), SIZE, Image.Resampling.LANCZOS)
            if im.mode in ('RGBA', 'LA', 'P'):
                im = im.convert('RGBA')
                bg = Image.new('RGB', im.size, 'white')
                bg.paste(im, mask=im.getchannel('A'))
                im = bg
            os.makedirs(os.path.dirname(out), exist_ok=True)
            im.convert('RGB').save(out, 'JPEG', quality=85, optimize=True, progressive=True)
        made += 1
        print(f'made {os.path.relpath(out)}')
    print(f'{made} made, {skipped} already there')


if __name__ == '__main__':
    main()
