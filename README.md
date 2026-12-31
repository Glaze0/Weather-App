# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh


## Run it locally

```
git clone https://github.com/Glaze0/Weather-App.git
cd Weather-App
npm install
```

The app needs a free [OpenWeather API key](https://home.openweathermap.org/api_keys). Copy `.env.example` to `.env` and put your key in it:

```
VITE_APP_ID=your_openweather_api_key
```

Then start the app:

```
npm run dev
```
