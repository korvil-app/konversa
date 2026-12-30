// K-ONECTOR:motor:k-onversa — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-ONVERSA", "key": "k-onversa", "motor": "whisper.cpp + Kokoro-82M", "licenca": "MIT / Apache-2.0", "fonte": "ggml-org/whisper.cpp + hexgrad/Kokoro-82M", "uso": "voz: ouvir e falar", "repo_dona": "konversa", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
