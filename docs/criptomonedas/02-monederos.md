# 👛 Monederos

El monedero no guarda monedas, guarda **las claves** que permiten moverlas. Quien tiene las claves, tiene el dinero.

## Claves

| Elemento | Para qué sirve | ¿Se comparte? |
|---|---|---|
| **Dirección** | Recibir fondos, como un IBAN | Sí |
| **Clave privada** | Autorizar envíos | Nunca |
| **Frase semilla** | Recuperar todo el monedero (12 o 24 palabras) | Nunca |

!!! danger "La frase semilla, solo en papel"
    Ni fotos, ni nube, ni notas del móvil. Ningún servicio legítimo te la va a pedir. Si la pierdes, nadie puede recuperarla.

## Quién las guarda

![Monedero custodial y no custodial](../assets/img/criptomonedas/custodial_vs_no_custodial.png)

- **Custodial**: las guarda el exchange. Cómodo, pero dependes de que no quiebre, no lo pirateen y pueda seguir operando.
- **No custodial**: las guardas tú. Tienes el control y toda la responsabilidad.

## Caliente o frío

![Monedero caliente y frío](../assets/img/criptomonedas/hot_vs_cold_wallet.png)

| Situación | Opción razonable |
|---|---|
| Empiezo, con poco dinero | Exchange con licencia |
| Uso ocasional | App propia (**caliente**, con internet) |
| Cantidad importante a largo plazo | Dispositivo físico (**frío**, sin internet) |

Un dispositivo físico se compra solo al fabricante o a un distribuidor oficial, y la frase semilla la generas tú: si ya viene escrita, es una estafa.

## Antes de enviar

- [ ] He comprobado el principio y el final de la dirección.
- [ ] La **red** elegida es la correcta.
- [ ] Si la dirección es nueva, mando antes una cantidad pequeña.
- [ ] He copiado la dirección de una fuente fiable.
