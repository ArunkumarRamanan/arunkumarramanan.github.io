"""Rasterize the editable SVG masters using librsvg and Pillow."""
from ctypes import CDLL, c_void_p
from pathlib import Path
from PIL import Image

lib = CDLL('librsvg-2.so.2')
load = lib.rsvg_handle_new_from_file
load.restype = c_void_p
pixels = lib.rsvg_handle_get_pixbuf
pixels.restype = c_void_p
sheet = Image.new('RGB', (900, 840), '#ddd')
for i, src in enumerate(sorted(Path('brand').glob('*.svg'))):
    handle = c_void_p(load(bytes(src), None))
    assert handle, src
    buf = c_void_p(pixels(handle))
    dest = src.with_suffix('.png')
    assert lib.gdk_pixbuf_save(buf, bytes(dest), b'png', None, None)
    with Image.open(dest) as im:
        print(src, im.size)
        im.thumbnail((296,206))
        sheet.paste(im, (300*(i%3),210*(i//3)))
    lib.g_object_unref(buf)
    lib.g_object_unref(handle)
sheet.save('docs/visual/proof.png')
