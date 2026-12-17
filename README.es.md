![demo](assets/demo.gif)

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

# ![logo](assets/logo.svg) ARA 1313 · Explorador de Museos

> Un mapa de salas que revela cómo se conectan los museos — temas, ciudades y épocas en común, y las curiosidades escondidas entre ellos.

Interfaz en inglés (predeterminado), portugués y español — usa el selector EN/PT/ES; tu preferencia se guarda en localStorage.

## Qué hace

El Explorador de Museos ('descobre conexões e curiosidades de museus') convierte una lista de museos en un mapa de conexiones: cada par con temas, ciudad o época de fundación en común se vuelve un enlace ponderado; centros, museos aislados, frecuencia de temas y notas de curiosidad se calculan localmente.

- Grafo de conexiones ponderado (temas en común ×2, misma ciudad, misma época)
- Nota de curiosidad por museo según temas, colección y edad
- Centro, aislados, más antiguo, mayor colección y tema más raro
- Interfaz mapa de salas trilingüe (EN predeterminado / PT / ES), oscura premium, lima neón

## Demo determinista (sin conexión, datos ficticios, fecha de referencia 2026-12-17)

```bash
./bin/ara1313 demo
```

```text
ARA 1313 — Museum Explorer (demo, 2026-12-17)
- Casa das Marés       degree 5 curiosity 8.8 Porto Azul 1912 [craft, photography, sea]
- Casa do Farol        degree 4 curiosity 8.1 Porto Azul 1905 [maps, oral-history, sea]
- Museu do Trilho      degree 3 curiosity 7.4 Serra Alta 1935 [industry, photography, rail]
- Oficina da Memória   degree 3 curiosity 7.1 Porto Azul 1928 [craft, industry, oral-history]
- Arquivo do Vento     degree 3 curiosity 6.7 Serra Alta 1951 [aviation, maps, photography]
- Jardim de Pedra      degree 2 curiosity 9.9 Vale Seco 1897 [botany, geology, sea]
  link Casa das Marés <-> Casa do Farol weight 4 shared [sea]
  link Casa das Marés <-> Oficina da Memória weight 4 shared [craft]
  link Museu do Trilho <-> Arquivo do Vento weight 4 shared [photography]
  link Oficina da Memória <-> Casa do Farol weight 4 shared [oral-history]
  link Casa das Marés <-> Jardim de Pedra weight 3 shared [sea]
6 museums · 10 connections · hub Casa das Marés · oldest Jardim de Pedra · largest Jardim de Pedra · rarest theme aviation · isolated none
```

## Interfaz

![print](assets/print.png)

## Gráfico generado por el propio código

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1313 demo
./bin/ara1313 explore exemplo/museus.json
./bin/ara1313 grafico assets/grafico.svg
./bin/ara1313 serve
./bin/ara1313 --version
```

Luego abre http://127.0.0.1:13130 — solo local, sin red externa, sin telemetría, cero dependencias (solo biblioteca estándar).

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1313","porta":13130}`
- `GET /api/demo` → el mapa de la demo determinista en JSON
- `POST /api/explore` → explora tu lista `{'museums':[...]}`

## Pruebas

```bash
node --test tests/*.test.ts
make check
```

Matemática del grafo, validación, API HTTP y los tres diccionarios i18n (mismas claves) y los tres README enlazados.

## Privacidad

Todo se ejecuta en tu máquina. Ningún dato sale de ella; sin cuentas, rastreadores ni llamadas externas. Tus archivos solo se leen cuando los pasas por la línea de comandos o los pegas en la página.

## Límites honestos

Organizador local sobre datos que aportas: temas, fechas y tamaños de colección valen lo que vale tu entrada, y la curiosidad es una heurística lúdica, no un ranking de valor cultural. No busca datos de museos en línea y no sustituye catálogos ni curadores.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
