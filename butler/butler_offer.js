/* AI Butler tab: the ONE register of what this tab adds to the guest offer of the live demo (resort-glb/guest_app_data.js).
   build_site.py butler_page() loads this file on the page with the operators' cards AND inlines it into the Butler copy of the
   guest app (/butler/guest-app.html), so the cards and the app show the same places, the same items and the same prices.
   The live demo does not read this file.
   ASSUMPTIONS, simulated, not operator data (Claude 2026-12-04, not reviewed by a specialist): the places and items below,
   every price (explicit `p`, or drawn from RANGE by a hash of the item key) and the walk times. */
const BUTLER_OFFER=(()=>{
  const SLOTS=['11:00','15:00'];                                   // the app's default pair of slots (ITEM_SLOTS in the guest app)
  const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
  const X=(n,d,note,p,unit,x={})=>({n,d,note,p,unit,...x});
  const CHECKIN=['15:00','16:00'];
  /* Places the demo app does not have. Same fields as PLACES in guest_app_data.js. */
  const PL={
    beachhotel:{name:'Beach Hotel',kind:'Hotel',zone:'Z01 · Beach front',line:'Rooms · in-room dining · late check-out',img:'hotel',cam:'Hotel pool · camera',
      desc:'The hotel on the beach front, next to the Members Club. The Butler reads room rates and availability from the hotel system and adds a room, in-room dining or a late check-out to the same folio.',
      facts:[['Check-in','from 15:00'],['Check-out','until 12:00'],['In-room dining','24 h'],['From you','Your hotel']],
      menu:[['Rooms','sea view · garden'],['In stay','in-room dining · late check-out']],
      ask:'The Beach Hotel has sea view and garden rooms free tonight. Shall I hold one for your guests?'},
    hillhotel:{name:'Hill Hotel',kind:'Hotel',zone:'Z02 · Hill',line:'Rooms and suites above the marina',img:'hotel',cam:'Terrace · camera',
      desc:'The hotel on the hill above the marina, next to the Restaurant. Marina view rooms and suites.',
      facts:[['Check-in','from 15:00'],['Check-out','until 12:00'],['View','Marina and sea'],['To the hotel','6 min by guest pod']],
      menu:[['Rooms','marina view'],['Suites','up to 4 guests']],
      ask:'The Hill Hotel has marina view rooms free tonight. Shall I hold one?'},
    villas:{name:'Villas',kind:'Private villas',zone:'Villas',line:'Villas with a private pool · butler service',img:'villas',cam:'Villa beach · camera',
      desc:'Private villas with a pool along the shore. The Butler reads the villa calendar and rates from the villa operator and books the stay and the services in the villa.',
      facts:[['Check-in','from 15:00'],['Villas','2 and 4 bedrooms'],['Service','Villa butler'],['To the villas','8 min by guest pod']],
      menu:[['Villas','2 · 4 bedrooms'],['In villa','breakfast']],
      ask:'A two-bedroom villa is free tonight. Shall I hold it?'},
    residences:{name:'Branded Residences',kind:'Residences · rental pool',zone:'Residences',line:'Serviced apartments from the rental pool',img:'residence',cam:'Residences garden · camera',
      desc:'Branded residences with hotel service. Owners place their apartments in the rental pool; the Butler reads the owner calendar and the rates and books the free nights.',
      facts:[['Check-in','from 15:00'],['Apartments','1 and 2 bedrooms'],['Service','Concierge'],['To the residences','5 min by guest pod']],
      menu:[['Rental pool','1 · 2 bedrooms'],['Concierge','grocery pre-stock']],
      ask:'A one-bedroom residence is free tonight. Shall I hold it?'},
    sport:{name:'GYM & Sports',kind:'Sports',zone:'Sports',line:'Tennis and pickleball courts · gym · classes',img:'yoga',cam:'Courts · camera',
      desc:'The sports centre: tennis and pickleball courts, the gym and coached classes. The Butler reads the court calendar and the class places.',
      facts:[['Gym','6:00 – 22:00'],['Courts','Tennis · pickleball'],['Coaches','On request'],['To the courts','3 min by guest pod']],
      menu:[['Courts & gym','tennis · pickleball · gym'],['Classes','clinic · personal training']],
      ask:'A tennis court is free at 16:00. Shall I book it?'},
  };
  const IM={villas:['villa-2.jpg','villa-1.jpg']};                 // extra gallery keys (files of the demo's guest-img)
  /* Menus of the new places, and groups added to places of the demo (`op` = the operator of that group when it is not the place's). */
  const MN={
    beachhotel:[{name:'Rooms',items:[X('Sea view room','2 guests','breakfast at the Beach Club',720,'night',{slots:CHECKIN,tags:'room stay night hotel sea'}),
        X('Garden room','2 guests','',560,'night',{slots:CHECKIN,tags:'room stay night hotel garden'})]},
      {name:'In stay',items:[X('In-room dining','25 min','delivered by robot',0,'menu',{slots:['19:00','20:00'],tags:'room dining food dinner'}),
        X('Late check-out','until 14:00 or 15:00','',90,'stay',{slots:['14:00','15:00'],tags:'late checkout room'})]}],
    hillhotel:[{name:'Rooms',items:[X('Marina view room','2 guests','',610,'night',{slots:CHECKIN,tags:'room stay night hotel marina'}),
        X('Suite','4 guests','',1150,'night',{slots:CHECKIN,tags:'suite room stay night family'})]}],
    villas:[{name:'Villas',items:[X('Villa · 2 bedrooms','4 guests','private pool',2400,'night',{slots:CHECKIN,tags:'villa stay night pool family'}),
        X('Villa · 4 bedrooms','8 guests','private pool, butler',4800,'night',{slots:CHECKIN,tags:'villa stay night pool group'})]},
      {name:'In villa',items:[X('Villa breakfast','in villa','',45,'guest',{slots:['08:00','09:00'],tags:'breakfast villa food'})]}],
    residences:[{name:'Rental pool',items:[X('Residence · 1 bedroom','2 guests','BR1',890,'night',{slots:CHECKIN,tags:'residence apartment stay night'}),
        X('Residence · 2 bedrooms','4 guests','BR2',1380,'night',{slots:CHECKIN,tags:'residence apartment stay night family'})]},
      {name:'Concierge',items:[X('Grocery pre-stock','before arrival','',60,'order',{slots:['10:00','16:00'],tags:'grocery food arrival'})]}],
    sport:[{name:'Courts & gym',items:[X('Tennis court','60 min','3 courts',40,'court',{slots:['16:00','17:00'],tags:'tennis court sport'}),
        X('Pickleball court','60 min','',25,'court',{slots:['17:00','18:00'],tags:'pickleball court sport'}),
        X('Gym','open 6:00 – 22:00','40 places',0,'included',{info:true})]},
      {name:'Classes',items:[X('Tennis clinic','90 min','coach, up to 4',85,'guest',{slots:['09:00','17:00'],tags:'tennis coach class sport'}),
        X('Personal training','60 min','',110,'session',{slots:['18:00','19:00'],tags:'gym training coach fitness sport'})]}],
  };
  const ADD={marina:[{name:'Visitor berths',op:'marina',items:[X('Visitor berth · up to 24 m','per night','shore power, water',310,'night',{slots:['14:00','17:00'],tags:'berth yacht boat mooring'}),
        X('Visitor berth · 24 – 45 m','per night','',780,'night',{slots:['14:00','17:00'],tags:'berth yacht boat mooring'})]}]};
  /* Operator of each place (OPERATORS id of the demo). Every place of the app must be here: the page checks it. */
  const OWNER={arrivals:'marina',members:'beachclub',iconic:'restaurant',hummingbird:'beachclub',goodies:'beachclub',beach:'beachclub',spa:'spa',garden:'events',
    marina:'excursions',village:'village',beachhotel:'hotels',hillhotel:'hotels',villas:'villas',residences:'residences',sport:'sport'};
  /* Simulated price range per operator, USD, and its unit: lo, hi, unit. */
  const RANGE={restaurant:[45,140,'guest'],beachclub:[20,95,'guest'],spa:[90,280,'guest'],events:[0,60,'ticket'],village:[30,110,'guest'],marina:[20,90,'guest'],excursions:[120,420,'guest']};
  const WALK={beachhotel:'Your hotel',hillhotel:'6 min by guest pod',villas:'8 min by guest pod',residences:'5 min by guest pod',sport:'3 min by guest pod'};
  const priceText=it=>it.p?`$${it.p.toLocaleString('en-US')} per ${it.unit}`:(it.unit==='menu'?'menu prices':'included');
  /* Adds the places, menus and prices to the data of the guest app. app = true: also writes the price into the line the app shows. */
  function apply(PLACES,MENUS,IMG,P,app){
    Object.assign(PLACES,PL);
    for(const k in IM)IMG[k]=IM[k].map(f=>P+f);
    for(const k in MN)MENUS[k]=MN[k];
    for(const k in ADD)MENUS[k].push(...ADD[k]);
    for(const pid in MENUS)MENUS[pid].forEach((g,gi)=>g.items.forEach((it,ii)=>{
      if(it.info&&it.p===undefined)return;
      if(it.p===undefined){const [lo,hi,u]=RANGE[g.op||OWNER[pid]]||[20,90,'guest'];it.p=lo+(hash(pid+'|'+gi+'|'+ii)%(Math.floor((hi-lo)/5)+1))*5;it.unit=it.p?u:'included'}
      if(app)it.d=[it.d,priceText(it)].filter(Boolean).join(' · ');
    }));
  }
  return {apply,OWNER,WALK,SLOTS,hash,priceText};
})();
