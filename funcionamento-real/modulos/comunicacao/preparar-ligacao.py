#!/usr/bin/env python3
"""K-ONVERSA comunicacao preparar-ligacao: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"K-ONVERSA","categoria":"comunicacao","funcao":"preparar-ligacao","resultado":"preparar-ligacao: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
