# Web de Clínica Inarejos

Web informativa de la consulta de fisioterapia Clínica Inarejos (Valencia). Es HTML y CSS, sin nada que instalar ni compilar.

- `index.html`: página principal
- `aviso-legal.html`: aviso legal y privacidad
- `css/estilos.css`: colores, letra y diseño
- `compartir.png`: imagen que aparece al compartir el enlace
- `img/`: logotipo en vectorial
- `fonts/`: tipografías, con licencia SIL Open Font License
- `version-2/`: redirige a la página principal los enlaces de la fase de propuestas

El teléfono, la dirección y el horario aparecen varias veces. Al cambiarlos, busca y reemplaza todas las apariciones, incluido el bloque `application/ld+json` de `index.html`, que es el que leen los buscadores. Si cambia el dominio, hay que actualizar la dirección en la cabecera de `index.html`.
