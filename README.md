# CLASSES, SYMBOLS, WEAKMAPS

## TASK: Crea un sistema di gestione accessi per un ufficio.

Classe Dipendente: deve avere un nome (pubblico).

Classe Badge:

Usa un Symbol come "chiave hardware" interna per il badge.

Usa una WeakMap per associare ogni oggetto Dipendente al suo Badge (così se il dipendente viene rimosso dal sistema, la memoria si pulisce da sola!).

## BONUS
Metodo Asincrono:

Crea una funzione timbra(dipendente) che restituisce una Promise.

All'interno, usa un setTimeout per simulare il tempo di lettura del badge (es. 1 secondo).

Se il dipendente ha un badge nella WeakMap, risolvi la Promise con "Accesso Consentito", altrimenti rifiutala.
