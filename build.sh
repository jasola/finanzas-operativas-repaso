#!/bin/sh
# Monta index.html y el script de Google Forms a partir de las piezas
cd "$(dirname "$0")"
cat src/00_head.html src/10_inicio_m0.html src/20_m1.html src/30_m2.html src/40_m3_m4.html src/50_m5_tests.html > index.html
cat assets/preguntas.js formularios/generador.gs.part > formularios/crear_formularios.gs
echo "OK: index.html y formularios/crear_formularios.gs"
