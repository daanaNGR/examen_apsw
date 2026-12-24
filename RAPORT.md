## Eroarea 1

- Deschide aplicația pe `/` și apasă pe `Ghid` din meniu.
- Navighează la `/ajutor` și afișează pagina inexistentă.
- Navighează la `/ghid` și afișează ghidul de utilizare.
- `src/App.jsx` (`App`) — `NavLink` indica spre `/ajutor`, iar `<Routes>` nu avea definită ruta `/ghid`.
- Schimbat `to="/ajutor"` în `to="/ghid"` și adăugat `<Route path="/ghid" element={<Guide />} />`.
- Click pe `Ghid` -> URL-ul este `/ghid`, se afișează `Ghid de utilizare`.

## Eroarea 2

- Selectează o categorie din dropdown (ex. `Transport`), introdu un text în căutare, apoi apasă `Resetează`.
- Se golește doar câmpul de căutare, iar categoria selectată rămâne activă.
- Se golesc atât căutarea, cât și categoria, iar catalogul revine la starea inițială (`Rezultate (6)`).
- `src/Catalog.jsx` (`Catalog`) — funcția `reset()` apela doar `setQuery('')`.
- Adăugat `setCategory('')` în `reset()`.
- După filtrare și click pe `Resetează`, apar din nou toate serviciile.

## Eroarea 3

- Deschide fișa unui serviciu cu taxa `0` (ex. `Confirmarea domiciliului` la `/servicii/domiciliu`).
- Taxa apare ca `Nespecificată`.
- Taxa `0` se afișează `Gratuit`.
- `src/Details.jsx` (`Details`) — expresia ternară afișa `'Nespecificată'` când `service.fee` era `0`.
- Schimbat afișarea în `service.fee === 0 ? 'Gratuit' : service.fee + ' lei'`.
- Pe `/servicii/domiciliu` apare `Gratuit`, iar pe `/servicii/permis` apare `180 lei`.

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate
