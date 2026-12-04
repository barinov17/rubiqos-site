/* ---------- Data: the generic island resort of the live demo (rubiqos.com · Proforma concepts and services) ---------- */
const P='/demo/guest-img/';
const IMG={
  members:[P+'pool-2.jpg',P+'pool-1.jpg'],
  iconic:[P+'dinner-2.jpg',P+'dinner-1.jpg'],
  hummingbird:[P+'pool-1.jpg',P+'bfast-2.jpg'],
  goodies:[P+'reef-1.jpg',P+'dive-1.jpg'],
  garden:[P+'donut-1.jpg',P+'coralline-1.jpg'],
  arrivals:[P+'marina-2.jpg'],
  marina:[P+'marina-2.jpg',P+'dive-2.jpg'],
  village:[P+'dinner-1.jpg',P+'coralline-2.jpg'],
  beach:[P+'dunes-2.jpg',P+'villa-2.jpg'],
  spa:[P+'spa-1.jpg',P+'spa-2.jpg'],
  hotel:[P+'villa-1.jpg'],
  residence:[P+'villa-2.jpg'],
  yoga:[P+'dunes-1.jpg',P+'villa-2.jpg'],
  bfast:[P+'bfast-2.jpg',P+'pool-1.jpg'],
  dive:[P+'dive-1.jpg',P+'reef-2.jpg'],
  spaE:[P+'spa-2.jpg',P+'spa-1.jpg'],
  sunset:[P+'pool-2.jpg',P+'donut-1.jpg'],
  dinner:[P+'dinner-2.jpg',P+'dinner-1.jpg'],
  music:[P+'donut-1.jpg',P+'pool-2.jpg'],
};
/* Guest-facing products of the resort. `members` = needs member access (hotel guests get day access through the Butler).
   Internal ids are kept from the app prototype; names and content are this resort's. */
const PLACES={
  arrivals:{name:'Guest dock',kind:'Arrival',zone:'Z04 · Marina',line:'Shuttle boat to the mainland · reception',img:'arrivals',cam:'Guest dock · camera',
    desc:'The first touch of the island: the guest dock in the marina, where the shuttle boats from the mainland come in. Guest pods wait at the marina stop; bags go by a delivery robot. Guest and supply routes never share a path.',
    facts:[['Next shuttle boat','15:00 to the mainland'],['Crossing','30 min'],['Reception','7:00 – 22:00'],['To the hotel','5 min by guest pod']],
    menu:[['Shuttle boat W1','two lines · hourly'],['Luggage','delivery robot'],['Reception','check-in · lost & found']],
    ask:'The next shuttle boat to the mainland leaves the guest dock at 15:00 and takes about 30 minutes. Shall I hold two seats?'},
  members:{name:'Members Club',kind:'Club · beach',zone:'Z01 · Beach front',line:'Arc building, pavilion, members pool, sunset deck',img:'members',cam:'Sunset deck · camera',members:true,
    desc:'The members club on the beach next to the Beach Hotel: the arc building, the pavilion and the members pool. Four hundred members, 160 seats. Hotel guests join with a day access the Butler can arrange.',
    facts:[['Access','Members · day access'],['Sunset today','18:42'],['Seats','160'],['Members','400']],
    menu:[['Pavilion bar','60 seats'],['Arc building lounge','100 seats'],['Members pool','cabanas'],['Sunset deck','event programme']],
    ask:'The Members Club is open to you today with a day access. Shall I arrange it for the afternoon?'},
  iconic:{name:'Restaurant',kind:'Restaurant · Hill Hotel',zone:'Z02 · Hill',line:'The view restaurant · dinner from 19:00',img:'iconic',cam:'Terrace · camera',
    desc:'The signature restaurant on the hill next to the Hill Hotel, with the view over the marina and the sea. 220 seats, a terrace and a private room.',
    facts:[['Open','12:00 – 15:00 · 19:00 – 23:00'],['Seats','220 · terrace 80'],['Tonight','Terrace open'],['Dress','Smart casual']],
    menu:[['Main room','140 seats'],['Terrace','80 seats'],['Private room','12 seats']],
    ask:'Dinner at the Restaurant is open from 19:00 tonight. Shall I keep a terrace table for two?'},
  hummingbird:{name:'Beach Club',kind:'Beach club',zone:'Z11 · Beach Club',line:'Restaurant, bar, pool, 180 sunbeds',img:'hummingbird',cam:'Pool deck · camera',
    desc:'The beach club on the south shore: restaurant, bar, a pool and 180 sunbeds on the sand. Breakfast for Beach Hotel guests is served on its terrace.',
    facts:[['Open','7:00 – 23:00'],['Sunbeds','180'],['Covers a day','450'],['Cabanas','6']],
    menu:[['Restaurant','breakfast · lunch'],['Bar','40 seats'],['Pool & cabanas','6 cabanas'],['Shop','beachwear · essentials']],
    ask:'Your breakfast table at the Beach Club is held for 10:00. Shall I move it, or add a cabana by the pool for the afternoon?'},
  goodies:{name:'Water sports',kind:'Kiosk · Beach Club',zone:'Z11 · Beach Club',line:'Snorkel, paddle boards, kayaks',img:'goodies',cam:'Kiosk · camera',
    desc:'The water sports kiosk at the Beach Club: guided snorkelling on the reef, paddle boards, kayaks and snorkel sets.',
    facts:[['Open','9:00 – sunset'],['Paddle boards','8'],['Kayaks','6'],['Reef','5 min by water']],
    menu:[['Guided snorkel','90 min'],['Paddle board','1 h'],['Kayak','1 h'],['Snorkel set','half day']],
    ask:'The reef is clear today. Shall I reserve two snorkel sets at the kiosk for 11:30?'},
  spa:{name:'Spa & Wellness',kind:'Spa',zone:'Z06 · Wellness',line:'24 treatment rooms, heat and water, movement',img:'spa',cam:'Spa garden · camera',
    desc:'The spa of the island: 24 treatment rooms, a heat and water circuit, a gym and a yoga deck. Open to every guest on the island.',
    facts:[['Open','8:00 – 21:00'],['Treatment rooms','24'],['Treatments a day','260'],['Booking','In the app or the Butler']],
    menu:[['Massage','60 · 90 min'],['Face & body','30 – 60 min'],['Heat & water','circuit · 2 h'],['Movement','yoga · stretch']],
    ask:'Spa & Wellness has the spa afternoon from 16:00, or a massage at 11:00. Which would you like?'},
  garden:{name:'Events Rotunda',kind:'Events',zone:'Z07 · Events',line:'Ring hall and courtyard · 3 events a day',img:'garden',cam:'Courtyard · camera',
    desc:'The round event hall of the island with a courtyard: talks, exhibitions, concerts and private events. Three events a day, up to 300 guests in the hall.',
    facts:[['Hall','300 guests'],['Courtyard','120 guests'],['Today','3 events'],['Tickets','In the app']],
    menu:[['Ring hall','300 seats'],['Courtyard','120 standing'],['Private events','on request']],
    ask:'Tonight at the Events Rotunda there is live music from 21:00. Shall I keep two seats?'},
  marina:{name:'Marina',kind:'Harbour',zone:'Z04 · Marina',line:'90 berths · excursion boats · story yacht',img:'marina',cam:'Pontoons · camera',
    desc:'The marina of the island: 90 berths in three sizes (50 small, 32 medium, 8 large), the guest dock for the shuttle boats and the excursion dock. Pontoons are for berth holders; the promenade is open to all.',
    facts:[['Berths','90 · S 15 m · M 35 m · L 80 m'],['Harbour master','On duty'],['Excursion boats','3'],['Fuel & water','Face dock']],
    menu:[['Excursion boat','by the programme'],['Story yacht','sunset cruise'],['Day charter','from 4 h'],['Dive boat','11:30 daily']],
    ask:'The excursion boat leaves the excursion dock at 14:00, or I can book the story yacht for the sunset cruise. Which would you like?'},
  village:{name:'Marina Village',kind:'Village',zone:'Z03 · Marina Village',line:'17 shops, 4 restaurants, the promenade',img:'village',cam:'Promenade · camera',
    desc:'The village along the marina: 17 shops, four restaurants and cafés, and the promenade where yacht owners, hotel guests, residents and members meet.',
    facts:[['Open','10:00 – 23:00'],['Shops','17'],['Restaurants','4'],['From the hotel','6 min by guest pod']],
    menu:[['Restaurants & cafés','4'],['Boutiques','17'],['Services','barber · tailor']],
    ask:'Marina Village is six minutes from the hotel by guest pod. Shall I book a promenade table for lunch?'},
  beach:{name:'The Beach',kind:'Beach',zone:'Z01 · Beach front',line:'Open to everyone on the island',img:'beach',cam:'Main beach · camera',
    desc:'The main beach in front of the Beach Hotel and the Members Club. Open to all guests; service comes from the Beach Club and the hotel.',
    facts:[['Lifeguard','8:00 – 18:00'],['Water','28°'],['Loungers','On request'],['Sunrise yoga','7:30']],
    menu:[['Loungers & towels','from the Beach Club'],['Sunrise yoga','7:30 daily'],['Snorkelling','from the kiosk']],
    ask:'The beach is calm and the lifeguard is on until 18:00. Shall I set two loungers near the Beach Club?'},
};
/* Accommodation of the resort. Not Places: the guest sees only their own, on Home. */
const STAYS={
  hotel:{name:'Beach Hotel',unit:'Room 212 · Sea view',img:'hotel',access:[{name:'Room 212 · Door',sub:'Beach Hotel · 2nd floor',place:'hotel'},{name:'Hotel pool',sub:'Hotel guests · 7:00 – 21:00',place:'hotel'}]},
  bungalow:{name:'Branded Residences',unit:'BR1 · Apartment 41',img:'residence',access:[{name:'BR1 · Apartment 41',sub:'Residents',place:'residence'},{name:'Members Club',sub:'Full member access',place:'members'}]},
};
/* Second level of the catalogue: every place carries its full menu in groups.
   Item: n name · d duration/hours · note · ev = links to a today's experience · info = not bookable · tags = words the Butler matches. */
const I=(n,d,note,x={})=>({n,d,note,...x});
const MENUS={
  spa:[
    {name:'Massage',items:[
      I('Deep tissue','60 · 90 min','back, shoulders, tension',{tags:'back neck shoulders tension sport muscles'}),
      I('Island stone massage','75 min','warm stones',{tags:'relax back warm stones calm'}),
      I('Lymphatic','60 min','light, after the flight',{tags:'light flight jetlag legs relax'}),
      I('Four hands','60 min','two therapists',{tags:'relax back luxury couple'})]},
    {name:'Face & body',items:[
      I('Reef-safe facial','60 min','hydration, sun repair',{tags:'face skin sun facial'}),
      I('Sea-clay body wrap','45 min','detox, soft skin',{tags:'body skin detox'}),
      I('After-sun ritual','30 min','aloe, cooling',{tags:'sun burn cooling skin'})]},
    {name:'Heat & water',items:[
      I('Spa afternoon','2 h','hammam · sauna · pools · ice bath',{ev:'spa',tags:'heat circuit relax afternoon'}),
      I('Hammam ritual','60 min','scrub, foam, rest',{tags:'heat hammam steam relax scrub'}),
      I('Sauna session','20 min','every hour from 11:00',{tags:'heat sauna'}),
      I('Ice bath & pools','45 min','contrast circuit',{tags:'cold contrast recovery sport'})]},
    {name:'Movement',items:[
      I('Sunrise yoga','60 min','daily 7:30 on the Beach',{ev:'yoga',tags:'yoga morning stretch'}),
      I('Breathwork','30 min','on the yoga deck',{tags:'breath calm stress sleep'}),
      I('Mobility & stretch','45 min','one to one',{tags:'stretch back stiffness mobility'})]},
  ],
  members:[
    {name:'Pool & cabanas',items:[
      I('Members pool cabana','half day · full day','4 cabanas',{tags:'cabana pool shade'}),
      I('Beach cabana','full day','in front of the club',{tags:'cabana beach shade'})]},
    {name:'Bar & evenings',items:[
      I('Pavilion bar','12:00 – late','60 seats',{info:true}),
      I('Sunset session','18:15','Sunset deck',{ev:'sunset',tags:'sunset evening music'})]},
  ],
  iconic:[
    {name:'Lunch',items:[I('Lunch on the terrace','12:00 – 15:00','catch of the day, light plates',{slots:['13:00','14:00'],tags:'lunch fish'})]},
    {name:'Dinner',items:[
      I('Dinner on the terrace','19:00 – 23:00','the view over the marina',{ev:'dinner',tags:'dinner romantic'}),
      I('Dinner in the main room','19:00 – 23:00','',{slots:['19:30','21:00'],tags:'dinner'})]},
    {name:'Private',items:[
      I("Chef's table",'3 h','up to 8 guests',{slots:['19:30','20:00'],tags:'chef tasting private dinner'}),
      I('Private room','evening','up to 12 guests',{slots:['19:00','20:00'],tags:'group event private dinner'})]},
  ],
  hummingbird:[
    {name:'Breakfast',items:[
      I('Breakfast on the terrace','7:00 – 11:00','table held for 10:00',{ev:'bfast',tags:'breakfast morning'}),
      I('Breakfast by the pool','7:00 – 11:00','cabana service',{slots:['09:30','10:30'],tags:'breakfast pool'})]},
    {name:'Lunch & bar',items:[
      I('Lunch by the pool','12:00 – 16:00','',{slots:['12:30','14:00'],tags:'lunch pool'}),
      I('Bar','12:00 – 23:00','40 seats',{info:true})]},
    {name:'Pool & sunbeds',items:[I('Pool cabana','half day · full day','6 cabanas',{slots:['11:00','14:00'],tags:'cabana pool shade'}),I('Sunbeds','all day','180 on the sand',{info:true})]},
  ],
  goodies:[
    {name:'In the water',items:[
      I('Guided reef snorkel','90 min','11:30 daily',{ev:'dive',tags:'snorkel reef fish turtle'}),
      I('Paddle board','1 h','8 boards',{slots:['11:00','16:00'],tags:'paddle sup water sport'}),
      I('Kayak','1 h','6 kayaks',{slots:['11:00','16:00'],tags:'kayak water sport'}),
      I('Snorkel set','half day','self-guided',{slots:['11:00','14:00'],tags:'snorkel reef'})]},
  ],
  garden:[
    {name:'Today',items:[
      I('Talk: the island and its systems','45 min','11:00 in the ring hall',{slots:['11:00'],tags:'talk island'}),
      I('Exhibition','10:00 – 18:00','courtyard',{info:true}),
      I('Live music','21:00','ring hall',{ev:'music',tags:'music evening band concert'})]},
    {name:'Private',items:[I('Private event','evening','up to 300 guests, on request',{slots:['19:00','20:00'],tags:'event private group'})]},
  ],
  marina:[
    {name:'Boats',items:[
      I('Excursion boat','3 h','from the excursion dock',{slots:['10:00','14:00'],tags:'excursion boat trip'}),
      I('Sunset cruise · story yacht','2 h','departs 17:00',{slots:['17:00'],tags:'sunset cruise boat yacht'}),
      I('Half-day charter','4 h','up to 8 guests',{slots:['10:30','14:00'],tags:'charter boat yacht'})]},
    {name:'Diving',items:[I('Discover scuba','2 h','no certification',{slots:['10:00','14:00'],tags:'dive scuba beginner'}),I('Reef dive','90 min','certified divers',{slots:['11:30','14:30'],tags:'dive scuba reef'})]},
  ],
  village:[
    {name:'Dining',items:[I('Promenade lunch','12:00 – 16:00','4 restaurants',{slots:['13:00','14:00'],tags:'lunch'}),I('Promenade dinner','19:00 – 23:00','',{slots:['19:30','20:30'],tags:'dinner'})]},
    {name:'Shops',items:[I('Boutiques','10:00 – 20:00','17 shops',{info:true})]},
    {name:'Services',items:[I('Barber & grooming','45 min','',{slots:['11:00','16:00'],tags:'barber haircut grooming'}),I('Tailor & pressing','same day','',{slots:['11:00','16:00'],tags:'tailor pressing laundry'})]},
  ],
  arrivals:[
    {name:'Shuttle boat to the mainland',items:[I('Shuttle boat W1','30 min','13:00 · 15:00 · 17:00 · 19:00',{slots:['13:00','15:00'],tags:'shuttle mainland boat'}),I('Private boat transfer','25 min','on request',{slots:['12:00','16:00'],tags:'private boat mainland airport'})]},
    {name:'Services',items:[I('Luggage by robot','on request','to and from your room',{slots:['12:00','16:00'],tags:'luggage bags'}),I('Reception','7:00 – 22:00','lost & found, visitors',{info:true})]},
  ],
  beach:[
    {name:'On the sand',items:[I('Loungers & towels','8:00 – 18:00','set where you like',{slots:['10:30','14:00'],tags:'lounger beach towel shade'}),I('Sunrise yoga','60 min','daily 7:30',{ev:'yoga',tags:'yoga morning'})]},
    {name:'In the water',items:[I('Guided reef snorkel','90 min','from the kiosk',{ev:'dive',tags:'snorkel reef'}),I('Lifeguard','8:00 – 18:00','',{info:true})]},
  ],
};
const ITEMS=Object.entries(MENUS).flatMap(([pid,gs])=>gs.flatMap((g,gi)=>g.items.map((it,ii)=>({pid,gi,ii,it,g,k:`${pid}|${gi}|${ii}`}))));
const itemCount=pid=>(MENUS[pid]||[]).reduce((a,g)=>a+g.items.length,0);

const EVENTS=[
  {id:'yoga',time:'07:30',dur:'60 min',title:'Sunrise yoga on the Beach',place:'The Beach',pin:'beach',cat:'Wellness',img:'yoga',
   desc:'A slow vinyasa on the main beach as the sun comes up. Mats, water and towels are waiting; come as you are.',facts:[['Level','All levels'],['Group','Up to 8'],['Bring','Nothing'],['Led by','Spa & Wellness']]},
  {id:'bfast',time:'10:00',dur:'open',title:'Breakfast at the Beach Club',place:'Beach Club · terrace',pin:'hummingbird',cat:'Dining',img:'bfast',
   desc:'Breakfast for Beach Hotel guests is served on the Beach Club terrace until 11:00. Your table is held; the Butler can move it.',facts:[['Table','For two · terrace'],['Served','7:00 – 11:00'],['Dress','Relaxed'],['Dietary','On file']]},
  {id:'dive',time:'11:30',dur:'90 min',title:'Reef snorkelling',place:'Water sports · kiosk',pin:'goodies',cat:'Marine',img:'dive',
   desc:'A guided snorkel on the reef, straight from the water sports kiosk at the Beach Club. Visibility over 25 metres today. Sets are fitted at the kiosk.',facts:[['Level','Confident swimmers'],['Depth','2 – 6 m'],['Visibility','Excellent'],['Group','Up to 6']]},
  {id:'spa',time:'16:00',dur:'2 h',title:'Spa afternoon',place:'Spa & Wellness',pin:'spa',cat:'Wellness',img:'spaE',
   desc:'Two hours at Spa & Wellness: hammam, sauna, the pools and an ice bath, then rest in the garden.',facts:[['Includes','Hammam · sauna · pools · ice bath'],['Duration','2 h'],['Guests','1 – 2'],['Transfer','Guest pod on request']]},
  {id:'sunset',time:'18:15',dur:'60 min',title:'Sunset session at the Members Club',place:'Members Club · sunset deck',pin:'members',cat:'Evening',img:'sunset',members:true,
   desc:'An acoustic set on the sunset deck of the Members Club. Sunset at 18:42.',facts:[['Sunset','18:42'],['Programme','Acoustic set'],['Who','Members & guests with access'],['Seats','Limited']]},
  {id:'dinner',time:'19:30',dur:'open',title:'Dinner at the Restaurant',place:'Restaurant · terrace',pin:'iconic',cat:'Dining',img:'dinner',
   desc:'Dinner on the terrace of the hill restaurant, with the view over the marina. Catch of the day and a short wine list.',facts:[['Served','19:00 – 23:00'],['Tables','Terrace · main room'],['Dress','Smart casual'],['Transfer','Guest pod on request']]},
  {id:'music',time:'21:00',dur:'open',title:'Live music at the Events Rotunda',place:'Events Rotunda · ring hall',pin:'garden',cat:'Evening',img:'music',
   desc:'A trio plays in the ring hall of the Events Rotunda from 21:00. A guest pod waits whenever you want to go back.',facts:[['Starts','21:00'],['Who','All guests'],['Seating','Hall · courtyard'],['Return','Guest pod on request']]},
];
const INTENTS=[
  {id:'buggy',name:'Guest pod',sub:'Driverless · on demand',icon:'buggy'},
  {id:'shuttle',name:'Shuttle boat',sub:'To the mainland · next 15:00',icon:'boat'},
  {id:'dining',name:'In-room dining',sub:'Delivered by robot',icon:'dining'},
  {id:'housekeeping',name:'Housekeeping',sub:'Turndown · linens',icon:'house'},
  {id:'spa',name:'Spa & wellness',sub:'Spa & Wellness',icon:'spa'},
  {id:'other',name:'Anything else',sub:'Just ask',icon:'ask'},
];
const WINDOWS=[
  {id:'w-mid',label:'Late morning open',from:'11:00',to:'14:00',at:'11:00'},
  {id:'w-pm',label:'Afternoon open',from:'14:00',to:'18:00',at:'14:00'},
  {id:'w-eve',label:'Evening open',from:'18:00',to:'23:59',at:'18:00'},
];
