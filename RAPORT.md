## Eroarea 1

- Deschide aplicația pe `/` și apasă pe `Ghid` din meniu.
- Navighează la `/ajutor` și afișează pagina inexistentă.
- Navighează la `/ghid` și afișează ghidul de utilizare.
- `src/App.jsx` (`App`) — `NavLink` indica spre `/ajutor`, iar `<Routes>` nu avea definită ruta `/ghid`.
- Schimbat `to="/ajutor"` în `to="/ghid"` și adăugat `<Route path="/ghid" element={<Guide />} />`.
- Click pe `Ghid` -> URL-ul este `/ghid`, se afișează `Ghid de utilizare`.

## Eroarea 2

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Eroarea 3

- Pași de reproducere și date folosite
- Rezultat observat
- Rezultat așteptat
- Fișier, componentă și cauză
- Modificare efectuată
- Retestare și rezultat

## Servicii favorite
- Componente create sau modificate
- Unde se păstrează starea și cum se actualizează
- Teste efectuate și rezultate
