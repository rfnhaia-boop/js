import {readFileSync,writeFileSync} from 'node:fs';
import {feature} from 'topojson-client';
import {geoNaturalEarth1,geoPath} from 'd3-geo';

const world=JSON.parse(readFileSync('node_modules/world-atlas/countries-110m.json','utf8'));
const catalog=JSON.parse(readFileSync('src/lib/eucharistic-catalog.json','utf8'));
const projection=geoNaturalEarth1().scale(172).translate([480,280]);
const path=geoPath(projection);
const land=feature(world,world.objects.countries);
const countries=land.features.filter(feature=>feature.id!=='010').map(feature=>({id:feature.id,d:path(feature)}));
const cities=catalog.map(({id,lon,lat})=>({id,point:projection([lon,lat])}));

writeFileSync('src/lib/world.json',JSON.stringify({countries,cities}));
