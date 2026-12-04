# YaOPST
Yet another orbital prediction software tool

## Development

### Install nvm/node
You will node 26 installed on the system to run this software.

I recomend installing node with nvm (https://github.com/nvm-sh/nvm)

```
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
```

You will probably need to open a new terminal/tab to make sure your path enviroment variables are configured. NVM may give you instructions to set this up as well.

```
nvm install 26

nvm use 26
```

### Building

#### Download the source

```
git clone https://github.com/ochroite/YaOPST.git

cd YaOPST
```

#### Install dependancies

This is a standard vite project. To install dependancies inside the directory
```
npm install
```
#### To run
```
npx vite build
```


## Credits

### Assets
Milky way background image (Unsplash Licence):
https://unsplash.com/photos/milky-way-over-mountain-landscape-at-night-L95xDkSSuWw

Openstreetmap map tiles:
https://www.openstreetmap.org/

Sat icon (IBM Carbon, Apache 2.0)
https://www.carbondesignsystem.com/

### Libraries
Vite (Building/Dynamic Reloading)
https://vite.dev/

Satellite js (Orbital Prediction)
https://github.com/shashwatak/satellite-js

Leaflet (Mapping)
https://leafletjs.com/