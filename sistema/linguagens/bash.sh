#!/usr/bin/env bash
# K-ONVERSA em Bash — chamada = nome falado reconhecido
detectarchamada() { echo $(( $1 + $2 )); }
echo "K-ONVERSA: $(detectarchamada 2 3)"
