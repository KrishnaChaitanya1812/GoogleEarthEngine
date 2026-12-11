// WORKSHOP 4 - Allen Coral Atlas

// Global Variables
var distance = 800 // metres we are allowed to snorkel from the station
// Satellite basemap
Map.setOptions('SATELLITE');
// // Start at Heron Island
// Map.setCenter(152.391966, -23.906661, 15);

// Combine all 10 imported features
var field_stations = ee.FeatureCollection([
  Heron, 
  Orpheus, 
  Hamilton, 
  Lizard, 
  Daydream, 
  OneTree, 
  Low, 
  Green, 
  LadyMusgrave, 
  Magnetic
  ]);
  
  print('Research stations:', field_stations);
  print('Number of stations:', field_stations.size());
  
// print(station);

// Import Allan Coral Atlas
var aca = ee.Image('ACA/reef_habitat/v2_0');
// Inspect the dataset
print('Allan Coral Atlas:', aca);
print('ACA bands:', aca.bandNames());

// Select the benthic habitat band
var benthic = aca.select('benthic');
// Display benthic habitats
Map.addLayer(benthic, {min:0, max: 15}, 
'ACA Benthic Habitat', false);

// Class 15 = Coral/Algae
var coral = benthic.eq(15)

// Mask all non-coral pixels
var coralMasked = coral.selfMask();

//Display coral/algae habitat
Map.addLayer(coralMasked, {palette:['red']},
'Coral/Algae Habitat');

// Test the buffer on one station
var buffered = ee.Feature(field_stations.first()).buffer(distance);

Map.addLayer(buffered, {color: 'yellow'}, 'Single Station Buffer', false);

// Buffer all 10 stations 
var bufferer = function(feature) {
  return feature.buffer(distance);
};

var bufferedStations = field_stations.map(bufferer);
print ('Buffered stations:', bufferedStations);

Map.addLayer (bufferedStations, {color: 'pink'}, 
'800 m Station Buffers'
);
