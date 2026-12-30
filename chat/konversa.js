// K-ONVERSA — fala/voz: responde falando em pt-BR (parte do Chat Ao Vivo, sem API)
window.KORVIL_CHAT_PARTS=window.KORVIL_CHAT_PARTS||{};
window.KORVIL_CHAT_PARTS['K-ONVERSA']={nome:'K-ONVERSA',funcao:'fala/voz: responde falando em pt-BR',
falar(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';const v=speechSynthesis.getVoices().find(v=>/pt[-_]BR/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}},
parar(){try{speechSynthesis.cancel()}catch(e){}}
};
