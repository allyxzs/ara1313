![demo](assets/demo.gif)

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

# ![logo](assets/logo.svg) ARA 1313 · Explorador de Museus

> Um mapa de salas que revela como museus se conectam — temas, cidades e épocas em comum, e as curiosidades escondidas entre eles.

Interface em inglês (padrão), português e espanhol — use o seletor EN/PT/ES; a preferência fica salva no localStorage.

## O que faz

O Explorador de Museus ('descobre conexões e curiosidades de museus') transforma uma lista de museus em mapa de conexões: cada par com temas, cidade ou época de fundação em comum vira um elo ponderado; centros, museus isolados, frequência de temas e notas de curiosidade são calculados localmente.

- Grafo de conexões ponderado (temas em comum ×2, mesma cidade, mesma época)
- Nota de curiosidade por museu a partir de temas, acervo e idade
- Centro, isolados, mais antigo, maior acervo e tema mais raro
- Interface mapa de salas trilíngue (EN padrão / PT / ES), escura premium, lima neon

## Demo determinística (offline, dados fictícios, data de referência 2026-12-17)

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

## Interface

![print](assets/print.png)

## Gráfico gerado pelo próprio código

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1313 demo
./bin/ara1313 explore exemplo/museus.json
./bin/ara1313 grafico assets/grafico.svg
./bin/ara1313 serve
./bin/ara1313 --version
```

Depois abra http://127.0.0.1:13130 — só local, sem rede externa, sem telemetria, zero dependências (só biblioteca padrão).

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1313","porta":13130}`
- `GET /api/demo` → o mapa da demo determinística em JSON
- `POST /api/explore` → explora sua lista `{'museums':[...]}`

## Testes

```bash
node --test tests/*.test.ts
make check
```

Matemática do grafo, validação, API HTTP e os três dicionários i18n (mesmas chaves) e os três READMEs linkados.

## Privacidade

Tudo roda na sua máquina. Nenhum dado sai dela; sem contas, rastreadores ou chamadas externas. Seus arquivos só são lidos quando você os passa na linha de comando ou cola na página.

## Limites honestos

Organizador local sobre dados que você fornece: temas, datas e tamanhos de acervo valem o que vale a sua entrada, e a curiosidade é uma heurística lúdica, não um ranking de valor cultural. Não busca dados de museus online e não substitui catálogos nem curadores.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
