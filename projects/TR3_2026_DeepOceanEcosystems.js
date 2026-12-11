// Import final cleaned green turtle occurrence dataset
// Confirmed animal-release records have been excluded

var turtles = ee.FeatureCollection(
  'projects/techniques-earthengine/assets/green_turtle_occurrences_final'
);

// Verify dataset
print('Final turtle records:', turtles.size());
print('First record:', turtles.first());
  


// Check temporal coverage of green turtle observations

var yearCounts = turtles.aggregate_histogram(
  'observation_year'
);

print('Turtle observations by year:', yearCounts);

// Check earliest and latest observation years
print(
  'Earliest observation year:',
  turtles.aggregate_min('observation_year')
);

print(
  'Latest observation year:',
  turtles.aggregate_max('observation_year')
);

// Check observation year data type
print(
  'First observation year:',
  turtles.first().get('observation_year')
);




// Display turtle locations
Map.addLayer(
  turtles,
  {color: '#255957'},
  'Green Turtle Occurrences'
);

// Centre map on the Great Barrier Reef
Map.setCenter(147.5, -18.5, 6);


// // Define preliminary study area
// var studyArea = ee.Geometry.Rectangle([
//   142, -25,
//   154, -10
// ]);

// // // Display study area boundary
// // Map.addLayer(
// //   ee.FeatureCollection([
// //     ee.Feature(studyArea)
// //   ]).style({
// //     color: 'FF0000',
// //     fillColor: '00000000',
// //     width: 2
// //   }),
// //   {},
// //   'Study Area Boundary'
// // );

// // Count records inside study area
// var turtlesGBR = turtles.filterBounds(studyArea);

// print(
//   'Records within study area:',
//   turtlesGBR.size()
// );



// // NOAA daily sea surface temperature
// var sstCollection = ee.ImageCollection(
//   'NOAA/CDR/OISST/V2_1'
// )
// .filterDate('2004-01-01', '2026-01-01')
// .filterBounds(studyArea)
// .select('sst');



// // Check temporal coverage of SST dataset

// print(
//   'First SST image:',
//   sstCollection.first()
// );

// print(
//   'SST collection size:',
//   sstCollection.size()
// );

// print(
//   'SST dataset first date:',
//   ee.Date(
//     sstCollection.aggregate_min('system:time_start')
//   ).format('YYYY-MM-dd')
// );

// print(
//   'SST dataset last date:',
//   ee.Date(
//     sstCollection.aggregate_max('system:time_start')
//   ).format('YYYY-MM-dd')
// );





// // Calculate mean SST
// var meanSST = sstCollection.mean()
//   .multiply(0.01)
//   .clip(studyArea);

// // Display SST
// Map.addLayer(
//   meanSST,
//   {
//     min: 20,
//     max: 32,
//     palette: [
//       '0000FF',
//       '00FFFF',
//       'FFFF00',
//       'FF0000'
//     ]
//   },
//   'Mean Sea Surface Temperature (2023-2025)',
//   false
// );

// // Inspect dataset
// print('SST image count:', sstCollection.size());
// print('Mean SST image:', meanSST);


// // Extract mean SST at turtle locations
// var turtleSST = meanSST.sampleRegions({
//   collection: turtlesGBR,
//   scale: 25000,
//   geometries: true
// });

// // Check number of sampled records
// print('Turtle records with SST:', turtleSST.size());

// // Inspect sample results
// print('First SST sample:', turtleSST.first());

// // Calculate summary statistics
// var sstStats = turtleSST.aggregate_stats('sst');

// print('SST summary statistics:', sstStats);



// // Histogram of SST at turtle locations
// var sstChart = ui.Chart.feature.histogram({
//   features: turtleSST,
//   property: 'sst',
//   maxBuckets: 20
// })
// .setOptions({
//   title: 'Sea Surface Temperature at Green Turtle Occurrence Locations',
//   hAxis: {
//     title: 'Mean SST (°C), 2023–2025'
//   },
//   vAxis: {
//     title: 'Number of occurrence records'
//   },
//   colors: ['#00897B'],
//   legend: {position: 'none'}
// });

// print(sstChart);





// // Inspect turtle observation date
// print(
//   'First turtle observation date:',
//   turtles.first().get('observation_date')
// );

// // Inspect available properties
// print(
//   'First turtle properties:',
//   turtles.first().propertyNames()
// );

// // Check whether dates are missing
// print(
//   'Records with observation dates:',
//   turtles.filter(
//     ee.Filter.notNull(['observation_date'])
//   ).size()
// );




// // Match daily SST safely to turtle observations
// var turtleDailySST = turtles.map(function(feature) {

//   var date = ee.Date(feature.get('observation_date'));

//   var dailyCollection = sstCollection.filterDate(
//     date,
//     date.advance(1, 'day')
//   );

//   // Use a fully masked fallback if no image exists
//   var fallback = ee.Image.constant(0)
//     .rename('sst')
//     .updateMask(ee.Image.constant(0));

//   var dailyImage = ee.Image(
//     ee.Algorithms.If(
//       dailyCollection.size().gt(0),
//       dailyCollection.first(),
//       fallback
//     )
//   );

//   var sstValue = dailyImage.reduceRegion({
//     reducer: ee.Reducer.first(),
//     geometry: feature.geometry(),
//     scale: 25000,
//     maxPixels: 1e6
//   }).get('sst');

//   return feature.set('daily_sst', sstValue);
// });

// // Keep observations with valid SST
// var validTurtleSST = turtleDailySST.filter(
//   ee.Filter.notNull(['daily_sst'])
// );

// // Check results
// print('Total turtle observations:', turtles.size());

// print(
//   'Observations with valid daily SST:',
//   validTurtleSST.size()
// );

// print(
//   'Observations without valid daily SST:',
//   turtles.size().subtract(validTurtleSST.size())
// );

// print(
//   'First matched observation:',
//   validTurtleSST.first()
// );




// // Investigate observations without SST
// var missingSST = turtleDailySST.filter(
//   ee.Filter.notNull(['daily_sst']).not()
// );

// // Count missing SST observations by year
// var missingByYear = missingSST.aggregate_histogram(
//   'observation_year'
// );

// print(
//   'Missing SST observations by year:',
//   missingByYear
// );

// // Count valid SST observations by year
// var validByYear = validTurtleSST.aggregate_histogram(
//   'observation_year'
// );

// print(
//   'Valid SST observations by year:',
//   validByYear
// );

// // Inspect an observation without SST
// print(
//   'First observation without SST:',
//   missingSST.first()
// );




// // Calculate annual SST matching success
// var annualCoverage = ee.FeatureCollection(
//   ee.List.sequence(2004, 2025).map(function(year) {

//     year = ee.Number(year);

//     var allRecords = turtles.filter(
//       ee.Filter.eq('observation_year', year)
//     ).size();

//     var matchedRecords = validTurtleSST.filter(
//       ee.Filter.eq('observation_year', year)
//     ).size();

//     var missingRecords = allRecords.subtract(matchedRecords);

//     var matchRate = ee.Algorithms.If(
//       allRecords.gt(0),
//       matchedRecords.divide(allRecords).multiply(100),
//       null
//     );

//     return ee.Feature(null, {
//       year: year,
//       total: allRecords,
//       matched: matchedRecords,
//       missing: missingRecords,
//       match_rate: matchRate
//     });
//   })
// );

// print('Annual SST matching coverage:', annualCoverage);

// print(
//   ui.Chart.feature.byFeature(
//     annualCoverage,
//     'year',
//     ['match_rate']
//   ).setChartType('ColumnChart')
//   .setOptions({
//     title: 'Daily SST matching success by observation year',
//     hAxis: {title: 'Observation year'},
//     vAxis: {
//       title: 'Records with valid SST (%)',
//       viewWindow: {min: 0, max: 100}
//     },
//     colors: ['#00897B'],
//     legend: {position: 'none'}
//   })
// );








// // Convert raw NOAA OISST values to degrees Celsius
// var turtlesSSTC = validTurtleSST.map(function(feature) {
//   return feature.set(
//     'sst_celsius',
//     ee.Number(feature.get('daily_sst')).multiply(0.01)
//   );
// });

// // Calculate summary statistics
// var sstStats = turtlesSSTC.aggregate_stats('sst_celsius');

// print('SST summary statistics (°C):', sstStats);

// print(
//   'Minimum SST (°C):',
//   turtlesSSTC.aggregate_min('sst_celsius')
// );

// print(
//   'Maximum SST (°C):',
//   turtlesSSTC.aggregate_max('sst_celsius')
// );

// print(
//   'Mean SST (°C):',
//   turtlesSSTC.aggregate_mean('sst_celsius')
// );

// // Calculate median using reduceColumns
// var medianSST = turtlesSSTC.reduceColumns({
//   reducer: ee.Reducer.median(),
//   selectors: ['sst_celsius']
// });

// print('Median SST (°C):', medianSST.get('median'));










// // Histogram of SST at green turtle occurrence locations

// var sstHistogram = ui.Chart.feature.histogram({
//   features: turtlesSSTC,
//   property: 'sst_celsius',
//   maxBuckets: 25
// })
// .setOptions({
//   title: 'Sea Surface Temperature at Green Turtle Occurrence Locations',
//   hAxis: {
//     title: 'Sea Surface Temperature (°C)'
//   },
//   vAxis: {
//     title: 'Number of occurrence records'
//   },
//   colors: ['#00897B'],
//   legend: {position: 'none'}
// });

// print(sstHistogram);
 
 
 
 
 
 
// // Annual mean SST at green turtle occurrence locations

// var annualSST = ee.FeatureCollection(
//   ee.List.sequence(2004, 2025).map(function(year) {
//     year = ee.Number(year);

//     var yearlyRecords = turtlesSSTC.filter(
//       ee.Filter.eq('observation_year', year)
//     );

//     return ee.Feature(null, {
//       year: year,
//       mean_sst: yearlyRecords.aggregate_mean('sst_celsius'),
//       observations: yearlyRecords.size()
//     });
//   })
// );

// print('Annual SST summary:', annualSST);

// var annualSSTChart = ui.Chart.feature.byFeature({
//   features: annualSST,
//   xProperty: 'year',
//   yProperties: ['mean_sst']
// })
// .setChartType('LineChart')
// .setOptions({
//   title: 'Annual Mean SST at Green Turtle Occurrence Locations (2004–2025)',
//   hAxis: {
//     title: 'Observation year',
//     format: '####'
//   },
//   vAxis: {
//     title: 'Mean SST (°C)'
//   },
//   colors: ['#00897B'],
//   lineWidth: 3,
//   pointSize: 5,
//   legend: {position: 'none'}
// });

// print(annualSSTChart);









// // Extract observation month from the date
// var turtlesMonthly = turtlesSSTC.map(function(feature) {
//   var date = ee.Date(feature.get('observation_date'));

//   return feature.set('month', date.get('month'));
// });

// // Calculate monthly mean SST
// var monthlySST = ee.FeatureCollection(
//   ee.List.sequence(1, 12).map(function(month) {
//     month = ee.Number(month);

//     var records = turtlesMonthly.filter(
//       ee.Filter.eq('month', month)
//     );

//     return ee.Feature(null, {
//       month: month,
//       mean_sst: records.aggregate_mean('sst_celsius'),
//       observations: records.size()
//     });
//   })
// );

// print('Monthly SST summary:', monthlySST);

// // Create monthly SST chart
// var monthlySSTChart = ui.Chart.feature.byFeature({
//   features: monthlySST,
//   xProperty: 'month',
//   yProperties: ['mean_sst']
// })
// .setChartType('LineChart')
// .setOptions({
//   title: 'Monthly Mean SST at Green Turtle Occurrence Locations',
//   hAxis: {
//     title: 'Month',
//     ticks: [
//       {v: 1, f: 'Jan'}, {v: 2, f: 'Feb'},
//       {v: 3, f: 'Mar'}, {v: 4, f: 'Apr'},
//       {v: 5, f: 'May'}, {v: 6, f: 'Jun'},
//       {v: 7, f: 'Jul'}, {v: 8, f: 'Aug'},
//       {v: 9, f: 'Sep'}, {v: 10, f: 'Oct'},
//       {v: 11, f: 'Nov'}, {v: 12, f: 'Dec'}
//     ]
//   },
//   vAxis: {
//     title: 'Mean SST (°C)'
//   },
//   colors: ['#00897B'],
//   lineWidth: 3,
//   pointSize: 6,
//   legend: {position: 'none'}
// });

// print(monthlySSTChart);






// // Monthly sample sizes
// var monthlyCountsChart = ui.Chart.feature.byFeature({
//   features: monthlySST,
//   xProperty: 'month',
//   yProperties: ['observations']
// })
// .setChartType('ColumnChart')
// .setOptions({
//   title: 'Green Turtle SST-Matched Records by Month',
//   hAxis: {title: 'Month (1–12)'},
//   vAxis: {title: 'Number of records'},
//   colors: ['#00897B'],
//   legend: {position: 'none'}
// });

// print(monthlyCountsChart);





// // Export.table.toDrive({
// //   collection: monthlySST,
// //   description: 'GBR_Green_Turtle_Monthly_SST',
// //   fileFormat: 'CSV',
// //   selectors: ['month', 'mean_sst', 'observations']
// // });
