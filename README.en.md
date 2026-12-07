# Ocean Christmas

A 3D particle Christmas tree controlled by hand gestures, with a blue ocean, icy light, and aurora palette. Upload your own photos and let them spiral around the tree.

**Open the live site:** <https://ngocchin.github.io/noel-dai-duong/>

## Features

- Make a fist to gather the particles into a tree, open your palm to scatter them, and pinch to bring a photo closer.
- Rotate and zoom with a mouse or touchscreen.
- Upload individual photos or a whole folder. Photos receive an icy blue frame.
- Save the current scene as a PNG.
- Each visit reveals a random seasonal greeting, with glowing ocean rings pulsing beneath the tree.
- Particle counts adapt to the device to keep animation smooth.
- Camera access is optional; mouse and keyboard controls continue to work without it.

## Run locally

Start a static server from the project folder:

```bash
python -m http.server 8000
```

Open <http://localhost:8000>. Use `localhost` or HTTPS for camera access; opening `index.html` directly through `file://` is not supported.

## Controls

| Input | Action |
| --- | --- |
| Closed fist ✊ | Gather particles into the tree |
| Open palm 🖐️ | Scatter particles; move your hand to rotate |
| Pinch 🤏 | Focus on a photo |
| Drag / swipe | Rotate the view |
| Scroll / pinch | Zoom |
| `T` / `S` | Switch between tree and scattered forms |
| `H` | Hide or show the interface |
| `D` | Show gesture diagnostics |
| `Esc` | Close the guide |

Add `?demo=1` to the URL for an automatic presentation. Choose a graphics tier with `?quality=high`, `?quality=medium`, or `?quality=low`.

## Add your photos

Use **Chọn ảnh** or **Chọn thư mục ảnh** in the page. You can also put images in `images/` and list their filenames in `images/manifest.json`. Personal images are ignored by Git.

## Credits

Built with Three.js, MediaPipe Tasks Vision, and plain JavaScript. Adapted from [gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo) under its MIT license; see [LICENSE](LICENSE).
