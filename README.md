# Kiki Club — imágenes independientes

La portada ahora NO trae stickers recortados automáticamente.

Tú debes poner las imágenes directamente en la carpeta:

img/

con estos nombres:

- logo.png
- img1.png
- img2.png
- img3.png
- img4.png
- img5.png
- img6.png
- img7.png
- img8.png

Cada sticker tiene su propia clase CSS:

.img1
.img2
.img3
...

Por ejemplo:

```css
.img1 {
    width: 145px;
    top: 9%;
    left: 3%;
    transform: rotate(-7deg);
}
```

Así puedes mover, agrandar, achicar o rotar cada imagen por separado.

Si quieres agregar una novena imagen:

HTML:

```html
<img src="img/img9.png" class="sticker img9" alt="">
```

CSS:

```css
.img9 {
    width: 120px;
    top: 30%;
    right: 10%;
    transform: rotate(4deg);
}
```
