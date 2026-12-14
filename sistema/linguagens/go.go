// K-ONVERSA em Go — chamada = nome falado reconhecido
package main

import "fmt"

func detectarChamada(a, b float64) float64 { return a + b }
func main() { fmt.Println("K-ONVERSA:", detectarChamada(2, 3)) }
