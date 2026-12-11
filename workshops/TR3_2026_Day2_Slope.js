// COMPUTATION IN EARTH ENGINE

Map.setOptions('SATELLITE')
var srtm = ee.Image("CGIAR/SRTM90_V4")
Map.addLayer(srtm, {palette: ['black', '#f84001', '#ff9407', 'yellow', 'white', 'black'], min:0, max:3000})

var protected_areas= ee.FeatureCollection("WCMC/WDPA/current/polygons")

//var srtm_fixed = srtm.add(10)
//Map.addLayer(srtm_fixed, {palette: ['black', '#f84001', '#ff972']})

var snow_line = srtm.gt(1800).selfMask()
var tree_line = srtm.gt(1015).selfMask()
Map.addLayer(tree_line, {palette: ['black', 'green']}, 'snow threshold')
Map.addLayer(snow_line, {palette: ['black', 'pink']}, 'tree threshold')

// Calculate Slope
var slope = ee.Terrain.slope(srtm)
Map.addLayer(slope, {palette: ['black', 'teal']}, 'slope')




// Find Taranaki NP
var taranaki = protected_areas.filter(ee.Filter.eq('NAME', 'Egmont National Park'));
Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki')



// Apply a spatial reducer to estimate mean slope
// var slopeOutput = slope.reduceRegion({
//   reducer: ee.Reducer.mean(), // we compute the mean of all slope pixel values in the national park
//   geometry: taranaki,
//   scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
// })
// print ('slopeOutput', slopeOutput)


// // Try clipping to see if it's any different.
// var taranakiSlope = slope.clip(taranaki)
// Map.addLayer (taranakiSlope, {palette: ['white', 'darkred', 'black'], min:0, max:45}, 'taranaki slope')

// var slopeOutput2 = taranakiSlope.reduceRegion({
//   reducer: ee.Reducer.mean(), // we compute the mean of all slope pixel values in the national park
//   geometry: taranaki,
//   scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
// });
// print ('slopeOutput2', slopeOutput2); // same answer


// // Use reduce regions with a different reducer (Max)
// var elevOutput_Max = srtm.reduceRegion({reducer: ee.Reducer.max(), // we compute the max of all pixel values in the national park
//   geometry: taranaki,
//   scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
// });
// print ('elevOutput_Max', elevOutput_Max);



// // Use reduce regions with a different reducer (min)
// var elevOutput_Min = srtm.reduceRegion({
//   reducer: ee.Reducer.min(), // we compute the min of all slope pixel values in the national park
//   geometry: taranaki,
//   scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
// });
// print ('elevOutput_Min', elevOutput_Min);



