// Visualising

// 1. Set up map
Map.setOptions('SATELLITE')
Map.setCenter(174.0638,-39.2891, 9)

// Viz an image
var srtm = ee.Image("CGIAR/SRTM90_V4")
print (srtm)
Map.addLayer (srtm, {palette: ["4c061d","d17a22","b4c292","736f4e","3b3923"], min:0, max:3000}, 'srtm')

// Visualise a feature collection
var wdpa = ee.FeatureCollection("WCMC/WDPA/current/polygons")
Map.addLayer(wdpa, {color:'yellow'}, 'wdpa')
