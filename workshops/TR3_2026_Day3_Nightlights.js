// Population
var population = ee.ImageCollection("CIESIN/GPWv411/GPW_Population_Count");
// print (population);

// Import two images for start and end
var population_2000 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec')
var population_2015 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec')
// print (population_2000);

var population_vis = {
  'max': 1000.0,
  'palette': [
     'ffffe7',
    '86a192',
    '509791',
    '307296',
    '2c4484',
    '000066'],
    'min': 0.0
};
// Map.addLayer(population_2000, population_vis, 'population_count_2000');
// Map.addLayer(population_2015, population_vis, 'population_count_2015');


// Nightlights
var nl = ee.ImageCollection("NOAA/DMSP-OLS/NIGHTTIME_LIGHTS")
print (nl)

// get two images for start and end
var nl_2000 = ee.Image ('NOAA/DMSP1-OLS/NIGHTTIME_LIGHTS/F142000')
var nl_2013 = ee.Image ('NOAA/DMSP1-OLS/NIGHTTIME_LIGHTS/F182013')

var nl_2000 = ee.Image
('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'],
['nightlight']) //select and rename
var nl_2013 = ee.Image 
('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'], ['nightlight'])
print ('nightlight 2000 processed', nl_2000)


// Visualisation settings for nighttime lights
var nighttimeLightsVis = {
  min: 0,
  max: 63,
  palette: ['black', 'yellow']
}; // RECHECK!!
// Map.addLayer(nl_2000, nighttimeLightsVis, 'Nighttime Lights 2000');
// Map.addLayer(nl_2013, nighttimeLightsVis, 'Nighttime Lights 2013');

// users/murrnick/mb5370/worldgrid_5deg; // 5 degree grid
// users/murrnick/mb5370/worldgrid_2deg; // 2 degree grid
// users/murrnick/mb5370/worldgrid_1deg; // 1 degree grid

// Load the 5-degree global grid
var grid = ee.FeatureCollection ('users/murrnick/mb5370/worldgrid_5deg');

// Display the grid
// Map.addLayer(grid, {color: 'white'}, '5 Degree Grid');
// print ('Global grid:', grid);

// Import a coastline
var coast = ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1');
// Map.addLayer(coast, {color:'yellow'}, 'coast') // coastline dataset

// Filter the grid to coastline
  var coastGrid = grid.filterBounds (coast.geometry());
  
  Map.addLayer(coastGrid, {color:'green'}, 'Coastal Grid');
  
// Global Change - .subtract()
var pop_change = population_2015
.subtract(population_2000)
.clip(coastGrid) // remember this should be your grid
Map.addLayer(pop_change, {palette: ['red', 'black', 'lime'], min: -500, max: 500}, 'pop_change', true, 0.9)

// Nightlight Change - .subtract()
var nl_change = nl_2013
.subtract(nl_2000)
.clip(coastGrid) // clip it to the coastal grids
Map.addLayer (nl_change, {palette: ['red', 'black', 'lime'], min: -50,
  max: 50
}, 'nl_change', true, 0.9)

// average change in nightlights per grid
var nl_changePerGrid = nl_change.reduceRegions({
  collection: coastGrid, 
  reducer: ee.Reducer.mean(), 
  scale: 1000, // note computing at a larger scale for speed
});
print (nl_changePerGrid.first()) // look at properties of the first one


// Export the result
// Approx 10-20 minute export for scale = 1000.
// Export the result to asset 
Export.table.toAsset({
  collection: coastGrid, 
  description: 'export_pop_toAsset',
  assetId: 'pop_change'
});

Export.table.toAsset({
  collection: nl_changePerGrid,
  description: 'export_nl_toAsset',
  assetId:'nl_changePerGrid'
});


// Visualise your data
var pop_result = ee.FeatureCollection("projects/techniques-earthengine/assets/nl_changePerGrid")
Map.addLayer(pop_result)
print (pop_result)

// print(pop_result.sort())



// Visualise result
var empty = ee.Image().byte() // make an empty image
var palette = ['green', 'yellow', 'orange', 'red'];
var coastGrid = empty.paint({
  featureCollection: pop_result, 
  color: 'mean'
})

Map.addLayer(coastGrid, {max:112, palette: "fcaa67"}, 
'pop_result')
