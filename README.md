# Math Challenge

App Expo / React Native con una raccolta di quiz di matematica e informatica.

## Sfide disponibili

- **Aritmetica a tempo** — 60 secondi e 3 vite per risolvere più operazioni possibili.
- **Quiz misti** — domande casuali tra tutte le tipologie qui sotto, senza ripetere due volte di fila la stessa.
- **ASCII** — dal carattere al codice ASCII e viceversa.
- **Base64** — indice dei 64 caratteri dell'alfabeto Base64.
- **ASCII → Base64** — codifica di una stringa di testo in Base64.
- **Binario → decimale** — conversione di numeri binari.
- **Decimale → binario** — conversione di numeri decimali.

Dopo ogni risposta il quiz mostra l'esito e, in caso di errore, la soluzione
corretta prima di passare alla domanda successiva. Le risposte numeriche
accettano zeri iniziali; le risposte Base64 restano invece case-sensitive.

## Requisiti

- Node.js 20 o superiore
- npm
- Expo Go, un emulatore Android/iOS oppure una development build

## Avvio

```bash
npm install
npm start
```

In alternativa:

```bash
npm run android
npm run ios
npm run web
```

## Script

| Comando             | Descrizione                        |
| ------------------- | ---------------------------------- |
| `npm start`         | Avvia Expo in modalità development |
| `npm run android`   | Build/esecuzione su Android        |
| `npm run ios`       | Build/esecuzione su iOS            |
| `npm run web`       | Avvia la versione web              |
| `npm run lint`      | Esegue ESLint                      |
| `npm run typecheck` | Controlla i tipi con TypeScript    |

## Struttura

```
app/                  Route di Expo Router
components/           Componenti condivisi (template quiz, layout schermata)
constants/            Tema dell'app
hooks/                Logica di stato (gioco aritmetico)
services/             Mappe ASCII/Base64, generatori quiz, utility casuali
types/                Tipi condivisi
assets/               Icone e immagini
```

## Note

- Non ci sono chiamate di rete né backend: tutto gira localmente.
- La modalità scura è forzata (`userInterfaceStyle: "dark"` in `app.json`).
- Le route mantengono i nomi storici dei file (`ASCII`, `Base64`, ecc.) per
  non rompere i link esistenti.

## Getting started - testo di default dopo installazione app con expo

Di seguito il contenuto testuale del README
avuto appena dopo l' installazione

````markdown
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

    ```bash
    npm install
    ```

2. Start the app

    ```bash
    npx expo start
    ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
````
