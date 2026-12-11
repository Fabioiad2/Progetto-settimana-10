# ⛅ EpiWeather

App meteo moderna e responsive costruita con **React**, **Vite** e **Bootstrap**, alimentata dall'API di **OpenWeatherMap**.

## ✨ Funzionalità

- 🔍 **Ricerca città** — cerca il meteo di qualsiasi città nel mondo (con invio da tastiera o bottone)
- 🌡️ **Condizioni attuali** — temperatura, descrizione del tempo e icona dinamica
- 💨 **Dettagli meteo** — vento, umidità, temperatura minima e massima
- 🌅 **Alba e tramonto** — orari formattati in orario locale
- ❌ **Gestione errori** — messaggio dedicato se la città non viene trovata, più una pagina 404
- 📱 **Design responsive** — glassmorphism, gradienti e animazioni, ottimizzato per mobile e desktop

## 🛠️ Tech Stack

| Tecnologia | Uso |
| --- | --- |
| [React 19](https://react.dev/) | Libreria UI |
| [Vite](https://vite.dev/) | Build tool e dev server |
| [React Router](https://reactrouter.com/) | Routing (home, dettaglio città, 404) |
| [React Bootstrap](https://react-bootstrap.github.io/) | Componenti UI |
| [OpenWeatherMap API](https://openweathermap.org/api) | Dati meteo |

## 📁 Struttura del progetto

```
epiweather/
├── index.html
├── package.json
├── config.js              # API key di OpenWeatherMap
├── vite.config.js
└── src/
    ├── main.jsx           # Entry point (import Bootstrap + CSS custom)
    ├── App.jsx            # Router e logica di ricerca città
    ├── index.css          # Tema glassmorphism (sopra Bootstrap)
    └── components/
        ├── Layout.jsx     # Layout con header e <Outlet/>
        ├── Header.jsx     # Brand + barra di ricerca
        ├── Home.jsx       # Pagina home / preferiti
        ├── DetailMeteo.jsx# Dettaglio meteo della città
        └── NotFound.jsx   # Pagina 404
```

## 🚀 Avvio del progetto

### 1. Configura la API key

Crea (o modifica) il file `config.js` nella root del progetto:

```js
export const API_KEY = "LA_TUA_API_KEY";
```

Ottieni una chiave gratuita su [openweathermap.org](https://openweathermap.org/).

> 💡 Suggerimento: aggiungi `config.js` al `.gitignore` per non esporre la chiave.

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Avvia il dev server

```bash
npm run dev
```

L'app sarà disponibile su `http://localhost:5173`.

### Altri comandi

```bash
npm run build    # Build di produzione in dist/
npm run preview  # Anteprima della build
npm run lint     # Linting con oxlint
```

## 🗺️ Rotte

| Rotta | Pagina |
| --- | --- |
| `/` | Home |
| `/meteo/:city` | Dettaglio meteo della città |
| `*` | 404 — pagina non trovata |

## 📄 Licenza

Progetto didattico — Epicode.