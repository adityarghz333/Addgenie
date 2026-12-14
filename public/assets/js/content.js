/* ============================================================
   ADDGENIE: EDIT YOUR CONTENT AND CONTACT DETAILS IN THIS FILE.
   1) CONFIG  - phone, email, address, WhatsApp number, social links
   2) CONTENT - every headline and paragraph on the site
   3) SERVICES / FIN_SPEC / WISHES - services and the wish chips
   Change text between the quotes only, then save, commit and push.
   ============================================================ */
/* CONFIG: fill in before launch */
/* whatsapp: digits only with country code, e.g. '91XXXXXXXXXX'. Social links must start with https:// */
var CONFIG={whatsapp:'',email:'',phone:'',address:'',social:{Instagram:'',LinkedIn:'',YouTube:''}};
/* =====================================================================
   EDIT YOUR CONTENT HERE. Change the text between the quotes only.
   ===================================================================== */
var CONTENT={
 brand:{tagline:'Your wish for growth. Our command.'},
 hero:{kicker:'Digital Growth & Performance Marketing Agency',line1:'We don\'t follow the feed.',line2a:'We make the feed',line2b:'follow us.',sub:'A new-age growth agency combining culture, creativity and performance to build brands that stand out.',cta1:'Discover our world.',cta2:'Let\'s talk business.'},
 intro:{kicker:'The genie',title:'Meet the genie behind your growth.',quote:'Not your ordinary genie. Your creative and performance partner. We turn ambitious ideas into meaningful business outcomes.',hint:'Tap the gold dots to inspect the look',cta:'See what he does.'},
 services:{kicker:'Services',title:'Five ways to grow.'},
 approach:{kicker:'Our approach',title:'How a wish becomes growth.',steps:[
  {n:'01',title:'Discover',line:'Know the brand before touching the budget.',text:'We study your brand, your audience and your market.'},
  {n:'02',title:'Strategise',line:'Pick the right moves.',text:'We set the plan: channels, creative direction and the numbers that matter.'},
  {n:'03',title:'Execute',line:'Go live with intent.',text:'Campaigns, content and creator partnerships launch.'},
  {n:'04',title:'Optimise',line:'Keep what works.',text:'We read the results, back what performs and improve what does not.'}]},
 work:{kicker:'Case studies',title:'Our work.',intro:'Placeholders for now. Each case will list its challenge, strategy and execution, and results only once they are verified and approved.',
  cases:[ /* add one {client, challenge, strategy, results} per case study */
   {client:'[Client name]',challenge:'[Add]',strategy:'[Add]',results:'[Add verified results]'},
   {client:'[Client name]',challenge:'[Add]',strategy:'[Add]',results:'[Add verified results]'},
   {client:'[Client name]',challenge:'[Add]',strategy:'[Add]',results:'[Add verified results]'},
   {client:'[Client name]',challenge:'[Add]',strategy:'[Add]',results:'[Add verified results]'}]},
 wish:{kicker:'Make a wish',title:'What do you want to grow?',intro:'Choose one or more. Your choices fill in the enquiry below.'},
 final:{kicker:'Final call',title:'Got a brand worth talking about?',sub:'Let\'s build something people remember.',cta1:'Let\'s talk business.',cta2:'Chat on WhatsApp'},
 ticker:['Meta Ads','Google Ads','Blinkit Ads','Zepto Ads','Swiggy Instamart Ads','Reels','Video production'],
 /* the genie spin: turn on/off, how often, how long, and the circular smoke */
 spin:{enabled:false,everyMs:3000,firstDelayMs:2400,durationMs:1100,smoke:true},
 fin:{lead:'We help financial platforms acquire customers and scale internationally.',
  p1:'The financial technology landscape is evolving rapidly. From global trading platforms to next-generation fintech applications, businesses need smarter acquisition strategies, performance-driven marketing and scalable affiliate partnerships.',
  p2:'At AddGenie, we combine performance marketing, affiliate acquisition, creative strategy and conversion optimisation to help financial technology businesses expand into eligible international markets.',
  specTitle:'Our specialities',approachTitle:'Our approach',
  a1:'We believe sustainable customer acquisition starts with the right audience, the right market and the right strategy.',
  a2:'We work with financial businesses that are appropriately authorised in their target markets and build campaigns around responsible, transparent marketing practices.',
  close:'Let\'s build your next growth channel.'}
};
/* Services, the six fintech specialities and the growth wishes: */
var SERVICES=[
 {id:'perf',name:'Performance Marketing',lead:'Paid growth that is built, measured and tuned.',tags:['Meta Ads','Google Ads','Blinkit Ads','Zepto Ads','Swiggy Instamart Ads','ROAS optimisation','Customer acquisition']},
 {id:'fin',name:'Fintech & Trading Affiliate Growth',fin:true},
 {id:'cre',name:'Creative Studio',lead:'Content people stop for.',tags:['Social media management','Graphic design','Content creation','Reels','Video production','Campaigns']},
 {id:'inf',name:'Influencer Marketing',lead:'The right voices, carrying your brand.',tags:['Influencer partnerships','Creator campaigns','Collaborations']},
 {id:'grow',name:'Digital Growth',lead:'The plan behind the growth.',tags:['Growth strategy','E-commerce growth','Brand acquisition']}
];
var FIN_SPEC=[
 ['Affiliate Partnership Management','Build and manage performance-based affiliate acquisition programmes through CPA, CPL and revenue-sharing models.'],
 ['Performance Marketing','Plan and execute paid acquisition campaigns across approved digital advertising channels and eligible markets.'],
 ['Influencer & Creator Marketing','Connect fintech brands with relevant creators and publishers in markets where financial promotions are permitted.'],
 ['Conversion Funnel Optimisation','Develop landing pages, campaign funnels and conversion strategies to improve qualified customer acquisition.'],
 ['International Market Expansion','Support financial brands in identifying and entering new markets, subject to local licensing, advertising and regulatory requirements.'],
 ['Campaign Analytics & Reporting','Track acquisition costs, qualified registrations, conversion rates and campaign performance.']
];
var WISHES=[
 {k:'sales',label:'More sales',svc:['Performance Marketing','Digital Growth'],q:'Sales it is. I would start with paid acquisition and the growth plan behind it.'},
 {k:'leads',label:'More leads',svc:['Performance Marketing'],q:'Leads. We would build campaigns and funnels aimed at the people most likely to enquire.'},
 {k:'vis',label:'Better visibility',svc:['Influencer Marketing','Creative Studio'],q:'Visibility. Creators and strong content, working together.'},
 {k:'crea',label:'Better creatives',svc:['Creative Studio'],q:'Creatives. Social, design, reels and video, with a clear idea behind them.'},
 {k:'qc',label:'Quick-commerce growth',svc:['Performance Marketing','Digital Growth'],q:'Quick-commerce. Blinkit, Zepto and Swiggy Instamart ads, plus e-commerce growth.'}
];
