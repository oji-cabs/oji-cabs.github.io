/* All prices in INR; route distance in metres. Null means awaiting approval. */
window.NAV_CONFIG = {
 assetBase:"/images/booking/",
 cities: {
  blr: {name:"Bengaluru", airport:"Kempegowda International Airport (BLR)", center:[77.5946,12.9716], terminals:[{id:"t1",name:"Terminal 1",lat:13.200663,lng:77.709701},{id:"t2",name:"Terminal 2",lat:13.19882,lng:77.717143}], sample:"Indiranagar, Bengaluru, Karnataka",sampleKm:38.4},
  del: {name:"Delhi NCR", airport:"Indira Gandhi International Airport (DEL)",center:[77.209,28.6139],terminals:[{id:"t1",name:"Terminal 1",lat:28.562642,lng:77.119772},{id:"t2",name:"Terminal 2",lat:28.558265,lng:77.086917},{id:"t3",name:"Terminal 3",lat:28.555393,lng:77.085083}],sample:"Sector 56, Gurugram, Haryana",sampleKm:24},
  hyd: {name:"Hyderabad", airport:"Rajiv Gandhi International Airport (HYD)",center:[78.4867,17.385],terminals:[{id:"dom",name:"Main terminal · Domestic",lat:17.2367,lng:78.4291},{id:"intl",name:"Main terminal · International",lat:17.2367,lng:78.4291}],sample:"Gachibowli, Hyderabad, Telangana",sampleKm:33}
 },
 cars: {
  byd:{name:"BYD eMAX 7",kind:"Premium electric MPV",image:"byd-emax7-supplied.png",seats:6},
  carens:{name:"Kia Carens / Clavis",kind:"Premium MPV",seats:6,image:"kia-carens-clavis-supplied.png"},
  xuv:{name:"Mahindra XUV400",kind:"Electric SUV",image:"xuv400-supplied.png",seats:4},
  citroen:{name:"Citroën ë-C3",kind:"Electric hatchback",seats:4},
  zs:{name:"MG ZS EV",kind:"Electric SUV",image:"mg-zs-supplied.png",seats:4},
  windsor:{name:"MG Windsor EV",kind:"Electric crossover",image:"mg-windsor-supplied.png",seats:4},
  hycross:{name:"Toyota Innova Hycross",kind:"Premium hybrid MPV",image:"innova-hycross-supplied.png",seats:6},
  crysta:{name:"Toyota Innova Crysta",kind:"Premium MPV",image:"innova-crysta-supplied.png",seats:6},
  tigor:{name:"Tata Tigor EV",kind:"Electric sedan",seats:4,image:"tata-tigor-ev-supplied.png"}
 },
 airportRates:{
  blr:{xuv:[1150,30,30],citroen:[800,30,23],zs:[1350,30,28],byd:[1570,27,28],carens:[1570,27,28],hycross:[2300,30,27],crysta:[2000,30,28]},
  del:{byd:[900,10,32],carens:[750,10,32],windsor:[750,15,30],tigor:[500,10,26]},
  hyd:{byd:[1300,20,28],zs:[1100,20,20]}
 },
 airportFees:{del:{pickup:275,drop:0,mcd:100},hyd:{pickup:350,arrivals:420,drop:0}},
 rentalRates:{
  del:{byd:{hour:550,km:35,includedPerHour:10},crysta:{hour:550,km:35,includedPerHour:10},hycross:{hour:550,regular:600,km:35,includedPerHour:10},windsor:{hour:450,km:32,includedPerHour:10},zs:{hour:450,km:32,includedPerHour:10},tigor:{hour:400,km:28,includedPerHour:10}},
  blr:{byd:{hour:550,km:35,includedPerHour:10},crysta:{hour:550,km:35,includedPerHour:10},hycross:{hour:550,regular:600,km:35,includedPerHour:10},windsor:{hour:450,km:32,includedPerHour:10},zs:{hour:450,km:32,includedPerHour:10},tigor:{hour:400,km:28,includedPerHour:10}},
  hyd:{byd:{hour:550,km:35,includedPerHour:10},crysta:{hour:550,km:35,includedPerHour:10},hycross:{hour:600,km:35,includedPerHour:10},windsor:{hour:450,km:32,includedPerHour:10},zs:{hour:450,km:32,includedPerHour:10},tigor:{hour:400,km:28,includedPerHour:10}}
 },
 addOns:{placard:400,flowers:500}
};
