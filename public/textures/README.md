# Earth textures

**Required** (globe won’t load without these):

- `earth_day.jpg` – Daytime surface (e.g. [Solar System Scope](https://www.solarsystemscope.com/textures/) – 2k_earth_daymap.jpg)
- `earth_night.jpg` – Night/city lights (e.g. 2k_earth_nightmap.jpg from the same site)

**Optional:**

- `earth_clouds.png` – Cloud layer. If you add this file, uncomment the `<CloudLayer />` line in `app/components/GlobeScene.tsx` (search for “Cloud layer”) so the clouds show.

Place all files in `public/textures/`. The app only loads day and night by default so it works even if the cloud texture is missing.
