// Imports
var srtm = ee.Image("CGIAR/SRTM90_V4")
var protected_areas= ee.FeatureCollection("WCMC/WDPA/current/polygons")

// Add Data
Map.addLayer(srtm,{min:0, max:2500, palette:['black', 'blue', 'orange', 'yellow']})
Map.addLayer(protected_areas, {color:'yellow'}, 'Protected Areas')

// Set Centre
Map.setCenter(174.0638, -39.298, 9);

//Set Map Options
Map.setOptions('SATELLITE')

// How many PAs on Earth
var no_pas = protected_areas.size()
print ('Number of PAs:', no_pas);
var first_pa = protected_areas.first()
print ('First PA:', first_pa)

// How many National Parks
var national_parks = protected_areas.filter(ee.Filter.eq('IUCN_CAT','II'));
print ('National parks size:', national_parks);
Map.addLayer(national_parks, {color: 'lime'}, 'national parks');

// Spatial filter
var countries = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017")
print ('countries', countries) // print it
Map.addLayer(countries) // add it

// Filter only New Zealand for our Spatial filter
var nz = countries.filter(ee.Filter.eq('country_co', 'NZ')) // filter to NZ
Map.addLayer(nz, {color:'white'}, 'nz') // add to map

// Filter PAs to NZ boundary
var nz_pas = protected_areas.filter(ee.Filter.bounds(nz));
print ('No. pas in NZ:', nz_pas.size())//
Map.addLayer(nz_pas, {color: '#a12a88'}, 'NZ PAs')

// How many National Parks are in NZ?
var nz_nps = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017") //Import data
  .filter(ee.Filter.eq('country_co', 'NZ')) // text filter all countries to

var nz_nps = ee.FeatureCollection("WCMC/WDPA/current/polygons")  
  .filter(ee.Filter.eq('IUCN_CAT', 'II')) // text filter NZ PAs to IUCN 2
  .filter(ee.Filter.bounds (nz)) // spatial filter all PAs to NZ
  
  
print ('No. NPs in NZ:', nz_nps.size()) // 18
Map.addLayer(nz_nps, {color: '#4a89f2'}, 'NZ National Parks')
