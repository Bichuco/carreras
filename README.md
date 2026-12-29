# Carreras O-Pie 2027

Mapa interactivo de las carreras de orientación de 2027 en España: O-Pie, Sprint, MTBO y Trail-O, por liga nacional, comunidades y provincias andaluzas, con comparador de fechas.

Web: https://bichuco.github.io/carreras/

- `index.html`: la web.
- `carreras.json`: los datos, una carrera por línea. Para actualizar el mapa basta con cambiar este archivo.
- `Code.gs`: registro de actividad (Apps Script). Va dentro de una hoja de Google.

Los datos salen de los calendarios publicados por las federaciones y clubes. Confirma siempre la fecha y la sede con el organizador.

## Conectar el registro de actividad

1. En la hoja de Google: **Extensiones > Apps Script**. Borra lo que haya, pega `Code.gs` y guarda.
2. **Implementar > Nueva implementación > Aplicación web**. Ejecutar como: **Yo**. Quién tiene acceso: **Cualquier usuario**.
3. Copia la dirección que acaba en `/exec` y ponla en `const SERVIDOR=''`, en `index.html`.
