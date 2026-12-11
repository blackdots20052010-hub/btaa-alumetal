try{var _bd=document.createElement('style');_bd.id='kdBdFix';_bd.textContent='@media (min-width:720px){#bd{background:#0000004d!important}}';document.head.appendChild(_bd)}catch(e){}

import * as THREE from './three.module.js';
import {CATL,FR,CT,FIN,FL,MKP,MKD,MKT,MATS} from './kd-data.js';
const {BackSide, BoxGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, PointLight, Scene,} = THREE;


class RoomEnvironment extends Scene {

	constructor( renderer = null ) {

		super();

		const geometry = new BoxGeometry();
		geometry.deleteAttribute( 'uv' );

		const roomMaterial = new MeshStandardMaterial( { side: BackSide } );
		const boxMaterial = new MeshStandardMaterial();

		let intensity = 5;

		if ( renderer !== null && renderer._useLegacyLights === false ) intensity = 900;

		const mainLight = new PointLight( 0xffffff, intensity, 28, 2 );
		mainLight.position.set( 0.418, 16.199, 0.300 );
		this.add( mainLight );

		const room = new Mesh( geometry, roomMaterial );
		room.position.set( - 0.757, 13.219, 0.717 );
		room.scale.set( 31.713, 28.305, 28.591 );
		this.add( room );

		const box1 = new Mesh( geometry, boxMaterial );
		box1.position.set( - 10.906, 2.009, 1.846 );
		box1.rotation.set( 0, - 0.195, 0 );
		box1.scale.set( 2.328, 7.905, 4.651 );
		this.add( box1 );

		const box2 = new Mesh( geometry, boxMaterial );
		box2.position.set( - 5.607, - 0.754, - 0.758 );
		box2.rotation.set( 0, 0.994, 0 );
		box2.scale.set( 1.970, 1.534, 3.955 );
		this.add( box2 );

		const box3 = new Mesh( geometry, boxMaterial );
		box3.position.set( 6.167, 0.857, 7.803 );
		box3.rotation.set( 0, 0.561, 0 );
		box3.scale.set( 3.927, 6.285, 3.687 );
		this.add( box3 );

		const box4 = new Mesh( geometry, boxMaterial );
		box4.position.set( - 2.017, 0.018, 6.124 );
		box4.rotation.set( 0, 0.333, 0 );
		box4.scale.set( 2.002, 4.566, 2.064 );
		this.add( box4 );

		const box5 = new Mesh( geometry, boxMaterial );
		box5.position.set( 2.291, - 0.756, - 2.621 );
		box5.rotation.set( 0, - 0.286, 0 );
		box5.scale.set( 1.546, 1.552, 1.496 );
		this.add( box5 );

		const box6 = new Mesh( geometry, boxMaterial );
		box6.position.set( - 2.193, - 0.369, - 5.547 );
		box6.rotation.set( 0, 0.516, 0 );
		box6.scale.set( 3.875, 3.487, 2.986 );
		this.add( box6 );


		// -x right
		const light1 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light1.position.set( - 16.116, 14.37, 8.208 );
		light1.scale.set( 0.1, 2.428, 2.739 );
		this.add( light1 );

		// -x left
		const light2 = new Mesh( geometry, createAreaLightMaterial( 50 ) );
		light2.position.set( - 16.109, 18.021, - 8.207 );
		light2.scale.set( 0.1, 2.425, 2.751 );
		this.add( light2 );

		// +x
		const light3 = new Mesh( geometry, createAreaLightMaterial( 17 ) );
		light3.position.set( 14.904, 12.198, - 1.832 );
		light3.scale.set( 0.15, 4.265, 6.331 );
		this.add( light3 );

		// +z
		const light4 = new Mesh( geometry, createAreaLightMaterial( 43 ) );
		light4.position.set( - 0.462, 8.89, 14.520 );
		light4.scale.set( 4.38, 5.441, 0.088 );
		this.add( light4 );

		// -z
		const light5 = new Mesh( geometry, createAreaLightMaterial( 20 ) );
		light5.position.set( 3.235, 11.486, - 12.541 );
		light5.scale.set( 2.5, 2.0, 0.1 );
		this.add( light5 );

		// +y
		const light6 = new Mesh( geometry, createAreaLightMaterial( 100 ) );
		light6.position.set( 0.0, 20.0, 0.0 );
		light6.scale.set( 1.0, 0.1, 1.0 );
		this.add( light6 );

	}

	dispose() {

		const resources = new Set();

		this.traverse( ( object ) => {

			if ( object.isMesh ) {

				resources.add( object.geometry );
				resources.add( object.material );

			}

		} );

		for ( const resource of resources ) {

			resource.dispose();

		}

	}

}

function createAreaLightMaterial( intensity ) {

	const material = new MeshBasicMaterial();
	material.color.setScalar( intensity );
	return material;

}

export { RoomEnvironment };
const $=i=>document.getElementById(i);
const WA='201204433469',TEL='01155475556';
/* ---------- i18n ---------- */
const TX={
ar:{title:'مصمم المطابخ',sub:'ألوميتال · مجاني بدون تسجيل',s1:'الغرفة',s2:'الوحدات',s3:'الألوان',s4:'الملخص',
 w:'العرض (سم)',d:'الطول (سم)',h:'السقف (سم)',next:'التالي',back:'رجوع',tpl:'تصميمات جاهزة',tEmpty:'غرفة فاضية',tStraight:'حيطة واحدة',tL:'حيطتين L',tU:'٣ حيطان U',tIsl:'جزيرة',
 roomTip:'اكتب مقاس المطبخ بالسنتي، أو ابدأ بتصميم جاهز وعدّل عليه.',
 cAll:'الكل',cBase:'أرضية',cWall:'علوية',cTall:'طويلة وأجهزة',cAcc:'إكسسوار',cAl:'شبابيك وأبواب ألوميتال',cApp:'أجهزة',
 addTip:'اضغط على وحدة لإضافتها. اسحبها في الـ3D أو المسقط وهتلزق في الحيطة.',
 sel:'وحدة مختارة',rot:'تدوير',dup:'نسخ',del:'حذف',color:'لون الضلف',
 fcol:'لون الضلف',ccol:'لون السطح',hnd:'المقبض',hBar:'بار',hKnob:'زرار',hNone:'بدون',floor:'الأرضية',light:'الإضاءة',lDay:'نهار',lEve:'مساء',led:'LED',
 colTip:'اضغط على وحدة في الـ3D عشان تغيّر لونها هي بس. من غير اختيار اللون بيتغير للكل.',applyAll:'طبّق على الكل',applyShape:'نسخ الشكل لكل الوحدات',shapeDone:'اتنسخ الشكل',
 units:'وحدة',pieces:'قطعة',sheets:'ألواح تقريبًا',
 sendWa:'ابعت على واتساب',save3d:'حفظ صورة 3D',savePlan:'حفظ المسقط',cut:'جدول القطع والتقطيع',quote:'ورقة عرض للعميل',link:'نسخ رابط التصميم',shop:'رسومات التنفيذ',nums:'ترقيم الوحدات',
 hint2:'اسحب الوحدة لتحريكها. اضغط عليها لتعديل مقاساتها أو لونها.',walkHint:'اسحب للنظر. الأسهم للمشي.',
 empty:'ضيف وحدات الأول',copied:'اتنسخ الرابط',saved:'اتحفظ',close:'إغلاق',print:'طباعة / PDF',
 qTitle:'عرض مطبخ ألوميتال',qNote:'السعر النهائي بتحدده الورشة بعد مراجعة التصميم والمعاينة. المقاسات تقريبية لحين القياس في المكان.',
 cTitle:'جدول القطع (سم)',part:'القطعة',len:'الطول',wid:'العرض',qty:'العدد',unit:'الوحدة',shape:'الشكل',size:'المقاس',clr:'اللون',
 cutNote:'تقديري: ألواح 2440×1220 مللي مع هالك 15% وقص 3 مللي. راجع الورشة قبل التنفيذ.',
 pSide:'جنب',pBot:'قاعدة',pTop:'سقف',pCtop:'سقف',pSideE:'جنب قطاع ١٨',pSideF:'جنب فيبر',pDoorB:'حشو باب خلفي',pBox:'صندوق',pProf:'حلق ضلفة',pShf:'حلق رف',pRail:'عارضة',pBack:'ضهر',pShelf:'رف',pDoor:'ضلفة',pDrw:'وش درج',pDiv:'فاصل',pGlass:'زجاج',
 sTitle:'رسومات التنفيذ',wallN:'حيطة',plan:'المسقط',list:'قايمة الوحدات',
 reqHead:'طلب تصميم مطبخ',room:'الغرفة',ceil:'سقف',from:'من موقع الورشة',date:'تاريخ',
 n_b:'وحدة أرضية',n_dr:'وحدة أدراج',n_sk:'وحدة حوض',n_hb:'وحدة بوتاجاز',n_w:'علوية',n_wg:'علوية زجاج',n_hd:'شفاط',n_t:'دولاب طويل',n_ov:'دولاب فرن',n_fr:'تلاجة',n_fr2:'تلاجة جانبين',n_is:'جزيرة',n_sh:'رف مفتوح',n_win:'شباك جرار',n_win1:'شباك مفصلي',n_dor:'باب',n_bal:'باب شرفة جرار',n_mix:'وحدة ضلفة وأدراج',n_cnr:'وحدة ركنية',n_wop:'علوية مفتوحة',n_mw:'علوية ميكروويف',n_w9:'علوية 90',n_w9g:'علوية 90 زجاج',n_tld:'دولاب مقسم',n_tmw:'دولاب بأدراج',n_fix:'شباك ثابت',n_tt:'شباك قلاب',n_shg:'رف زجاج',n_wr:'رف زجاجات',n_sr:'رف توابل',n_tr:'حامل مناشف',n_pr:'رف أطباق',n_led:'رف LED',n_csh:'رف ركنة',n_br:'رف زجاجات كبير',n_box:'صندوق مفتوح',n_isl:'جزيرة',n_hood:'شفاط',n_fix:'شباك ثابت',n_tt:'شباك قلاب',n_th:'شباك علوي',n_shw:'كابينة دش',n_shg:'رف زجاج',n_wr:'رف زجاجات',n_sr:'رف توابل',n_tr:'حامل مناشف',n_pr:'رف أطباق',n_led:'رف LED',n_csh:'رف ركنة',n_br:'رف زجاجات كبير',n_box:'صندوق مفتوح',n_spn:'رف صغير',n_knf:'حامل سكاكين',divs:'تقسيم',div:'التقسيمات',chart:'كارت الألوان',barsT:'بارات ٦٠٠ سم',barsTot:'إجمالي الطول',bars6:'عدد البارات',waste:'هالك',barsNote:'حساب تقريبي على بارات ٦٠٠ سم لكل لون. راجع الورشة قبل القص.',csearch:'دور على RAL أو اسم اللون',sys:'نظام القطاع',sysT:'أنظمة الألوميتال',ded:'حاسبة التخصيم',dedNote:'اكتب مقاس الحلق بالسنتي، والحاسبة تطلع مقاسات الضلفة والزجاج والسلك على تخصيمات القطاع. راجع النتيجة مع الورشة قبل القص.',width:'العرض',height:'الارتفاع',res:'النتيجة',formula:'المعادلة',copy:'نسخ',piece:'البيان',notab:'أنظمة منشورة بدون جدول تخصيم كامل في المصدر',search:'دور على وحدة أو كود',none:'مفيش نتائج',catNote:'كل شكل هنا مختلف في التقسيمة، والمقاس انت بتظبطه. دور بالكود أو بالمقاس.',shapesN:'شكل مختلف. دور بالكود أو بالمقاس.',
 f_cream:'أبيض كريمي',f_white:'أبيض',f_beige:'بيج',f_grey:'رمادي',f_char:'فحمي',f_black:'أسود',f_walnut:'جوز',f_oak:'خشب فاتح',f_olive:'زيتي',f_blue:'أزرق',f_red:'بوردو',f_sand:'رملي',walk:'جولة',signClient:'توقيع العميل',signShop:'توقيع الورشة',finish:'التشطيب',f_lgrey:'رمادي فاتح',c_stone:'حجر أبيض',real:'واقعي',render:'حفظ ريندر عالي الجودة',
 c_gran:'جرانيت أسود',c_marble:'رخام أبيض',c_grey:'رمادي',c_wood:'خشب',c_beige:'بيج',fl_oak:'بلوط',fl_dark:'داكن',fl_grey:'رمادي'},
en:{title:'Kitchen Designer',sub:'Aluminium · free, no sign-up',s1:'Room',s2:'Units',s3:'Colours',s4:'Summary',
 w:'Width (cm)',d:'Length (cm)',h:'Ceiling (cm)',next:'Next',back:'Back',tpl:'Ready layouts',tEmpty:'Empty',tStraight:'Straight',tL:'L-shape',tU:'U-shape',tIsl:'With island',
 roomTip:'Enter the room size in cm, or start from a ready layout and edit it.',
 cAll:'All',cBase:'Base',cWall:'Wall',cTall:'Tall & appliances',cAcc:'Accessories',cAl:'Aluminium windows & doors',cApp:'Appliances',
 addTip:'Tap a unit to add it. Drag it in 3D or on the plan, it snaps to the wall.',
 sel:'Selected unit',rot:'Rotate',dup:'Copy',del:'Delete',color:'Front colour',
 fcol:'Front colour',ccol:'Worktop',hnd:'Handle',hBar:'Bar',hKnob:'Knob',hNone:'None',floor:'Floor',light:'Lighting',lDay:'Day',lEve:'Evening',led:'LED',
 colTip:'Tap a unit in 3D to colour that unit only. With nothing selected the colour applies to all.',applyAll:'Apply to all',applyShape:'Copy shape to all units',shapeDone:'Shape copied',
 units:'units',pieces:'pieces',sheets:'sheets approx.',
 sendWa:'Send on WhatsApp',save3d:'Save 3D image',savePlan:'Save plan',cut:'Cut list & nesting',quote:'Client quote sheet',link:'Copy design link',shop:'Shop drawings',nums:'Unit numbering',
 hint2:'Drag a unit to move it. Tap it to edit its sizes or colour.',walkHint:'Drag to look. Arrows to walk.',
 empty:'Add units first',copied:'Link copied',saved:'Saved',close:'Close',print:'Print / PDF',
 qTitle:'Aluminium kitchen offer',qNote:'Final price is set by the workshop after reviewing the design and a site visit. Sizes are approximate until measured on site.',
 cTitle:'Cut list (cm)',part:'Part',len:'Length',wid:'Width',qty:'Qty',unit:'Unit',shape:'Shape',size:'Size',clr:'Colour',
 cutNote:'Estimate: 2440x1220 mm boards, 15% waste, 3 mm kerf. Confirm with the workshop before cutting.',
 pSide:'Side',pBot:'Bottom',pTop:'Top',pRail:'Rail',pBack:'Back',pShelf:'Shelf',pDoor:'Door',pDrw:'Drawer front',pDiv:'Partition',pGlass:'Glass',
 sTitle:'Shop drawings',wallN:'Wall',plan:'Plan',list:'Unit list',
 reqHead:'Kitchen design request',room:'Room',ceil:'ceiling',from:'From the workshop site',date:'Date',
 n_b:'Base unit',n_dr:'Drawer unit',n_sk:'Sink unit',n_hb:'Hob unit',n_w:'Wall unit',n_wg:'Glass wall unit',n_hd:'Hood',n_t:'Tall unit',n_ov:'Oven tower',n_fr:'Fridge',n_fr2:'Side-by-side fridge',n_is:'Island',n_sh:'Open shelf',n_win:'Sliding window',n_win1:'Casement window',n_dor:'Door',n_bal:'Balcony sliding door',n_mix:'Door & drawer unit',n_cnr:'Corner unit',n_wop:'Open wall unit',n_mw:'Microwave wall unit',n_w9:'Wall 90',n_w9g:'Wall 90 glass',n_tld:'Larder with divisions',n_tmw:'Tall with drawers',n_fix:'Fixed window',n_tt:'Tilt & turn window',n_shg:'Glass shelf',n_wr:'Wine rack',n_sr:'Spice rack',n_tr:'Towel rail',n_pr:'Plate rack',n_led:'LED shelf',n_csh:'Corner shelf',n_br:'Bottle rack',n_box:'Open box',n_isl:'Island',n_hood:'Hood',n_fix:'Fixed window',n_tt:'Tilt & turn',n_th:'Top hung',n_shw:'Shower cabin',n_shg:'Glass shelf',n_wr:'Wine rack',n_sr:'Spice rack',n_tr:'Towel rail',n_pr:'Plate rack',n_led:'LED shelf',n_csh:'Corner shelf',n_br:'Bottle rack',n_box:'Open box',n_spn:'Small shelf',n_knf:'Knife rack',divs:'division',div:'Divisions',chart:'Colour chart',barsT:'6 m bars',barsTot:'Total length',bars6:'Bars',waste:'Waste',barsNote:'Estimate on 6 m bars per colour. Confirm with the workshop before cutting.',csearch:'Search RAL or colour name',sys:'Profile system',sysT:'Aluminium systems',ded:'Deduction calculator',dedNote:'Enter the frame size in cm. The calculator gives sash, glass and wire sizes for the selected profile. Check with the workshop before cutting.',width:'Width',height:'Height',res:'Result',formula:'Formula',copy:'Copy',piece:'Item',notab:'Systems listed without a full published deduction table',search:'Search a unit or code',none:'No matches',catNote:'Each shape here is a different layout; you set the size. Search by code.',shapesN:'different shapes. Search by code or size.',
 f_cream:'Cream',f_white:'White',f_beige:'Beige',f_grey:'Grey',f_char:'Charcoal',f_black:'Black',f_walnut:'Walnut',f_oak:'Light oak',f_olive:'Olive',f_blue:'Blue',f_red:'Burgundy',f_sand:'Sand',walk:'Walk',signClient:'Client signature',signShop:'Workshop signature',finish:'Finish',f_lgrey:'Light grey',c_stone:'White stone',real:'Realistic',render:'Save high-res render',
 c_gran:'Black granite',c_marble:'White marble',c_grey:'Grey',c_wood:'Wood',c_beige:'Beige',fl_oak:'Oak',fl_dark:'Dark',fl_grey:'Grey'}};
let LANG=localStorage.getItem('kd_lang')||'ar';
const t=k=>(TX[LANG][k]!=null?TX[LANG][k]:k);
/* ---------- catalog (real cm) ---------- */
const CAT=[];
CATL.forEach(o=>{o.hid=1;CAT.push(o)});
/* ---------- library: distinct front layouts (size is set by the user) ---------- */
function layName(lay,en){
 const cols=lay.split('|');let d=0,g=0,dr=0,op=0,sk=0,hb=0,mw=0,ov=0,fr=0,bin=0,dw=0,tb=0,opn=0,car=0,flap=0,led=0;
 cols.forEach(c=>{let i=0;while(i<c.length){const ch=c[i];
  if(ch==='d'){dr++;i++}
  else if(ch==='D'){d++;i++}else if(ch==='G'){g++;i++}else if(ch==='O'){op++;i++}
  else if(ch==='S'){sk++;i++}else if(ch==='H'){hb++;i++}else if(ch==='M'){mw++;i++}
  else if(ch==='V'){ov++;i++}else if(ch==='F'){fr++;i++}
  else if(ch==='U'){flap++;i++}else if(ch==='L'){led++;i++}
  else if(ch==='B'){bin++;i++}else if(ch==='W'){dw++;i++}else if(ch==='T'){tb++;i++}else if(ch==='R'){opn++;i++}else if(ch==='K'){car++;i++}else i++}});
 const parts=[];
 if(d)parts.push(en?d+(d>1?' doors':' door'):d+(d>1?' ضلفة':' ضلفة'));
 if(g)parts.push(en?g+' glass':g+' زجاج');
 if(dr)parts.push(en?dr+(dr>1?' drawers':' drawer'):dr+' درج');
 if(op)parts.push(en?op+' open':op+' مفتوح');
 if(sk)parts.push(en?'sink':'حوض');
 if(hb)parts.push(en?'hob':'بوتاجاز');
 if(mw)parts.push(en?'microwave':'ميكروويف');
 if(ov)parts.push(en?'oven':'فرن');
 if(fr)parts.push(en?'fridge':'تلاجة');
 if(bin)parts.push(en?'bin pull-out':'سحب زبالة');
 if(dw)parts.push(en?'dishwasher':'غسالة أطباق');
 if(tb)parts.push(en?'tambour':'باب قلاب');
 if(opn)parts.push(en?'open niche':'رف مفتوح');
 if(car)parts.push(en?'carousel corner':'ركنة كاروسيل');
 if(flap)parts.push(en?'lift-up flap':'باب قلاب لفوق');
 if(led)parts.push(en?'LED niche':'فتحة LED');
 return parts.join(en?' + ':' + ')||(en?'unit':'وحدة')}
/* accessory shapes: [code, ar, en, style, counts[], gridCols, w, d, h(each or total), elevation] */
const ACC=[
 ['SR','رف توابل سحب','Spice pull-out','sh',[3,4,5,6],0,30,45,55,90],
 ['PR','حامل أطباق','Plate rack','dv',[4,5,6,8],0,80,30,40,140],
 ['CT','درج ملاعق','Cutlery tray','bx',[2,3,4,6],0,60,45,10,72],
 ['BN','سلة زبالة سحب','Bin pull-out','bn',[1,2,3],0,45,50,60,0],
 ['CR','كاروسيل ركنة','Corner carousel','rd',[1,2,3,4],0,80,80,60,0],
 ['BP','رف زجاجات سحب','Bottle pull-out','wb',[2,3,4,5],0,30,45,60,90],
 ['KN','حامل سكاكين','Knife block','sl',[4,6,8],0,40,25,15,75],
 ['TR','حامل مناشف','Towel rail','br',[1,2,3],0,50,8,12,120],
 ['LED','رف LED','LED shelf','lt',[1,2,3,4],0,80,25,40,150],
 ['BX','صندوق مفتوح','Open box','bx',[1,2,3,4],0,60,35,40,140],
 ['GS','رف زجاج','Glass shelf','gl',[1,2,3,4],0,80,25,40,150],
 ['WR','رف زجاجات','Wine rack','wr',[3,4,5,6],4,60,30,40,0],
 ['MC','ركنة سحرية','Magic corner','sw',[2,3],0,90,50,60,0],
 ['PL','رفوف سحب','Pull-out larder','wb',[2,3,4],0,30,45,120,0],
 ['ST','سلم صغير','Step stool','st',[1],0,40,45,20,0],
 ['DR','رف تصفية أطباق','Dish drainer','wb',[2,3],0,60,35,25,72],
 ['UT','علاقة أدوات','Utensil rail','hk',[4,6,8],0,60,6,8,130],
 ['BG','حامل أكياس','Bag holder','sl',[2,3],0,40,30,20,72],
 ['CU','علاقة كبايات','Cup hooks','hk',[4,6],0,60,6,10,130],
 ['BT','رف زجاجات أفقي','Bottle rack','br',[3,5],0,60,30,30,0],
 ['DIV','مقسم أدراج','Drawer divider','dv',[2,3,4,5],0,50,45,8,72],
 ['SB','سلكة أدراج','Cutlery insert','bx',[3,4,5],0,50,40,8,72],
 ['PLV','حامل أطباق عمودي','Vertical plate holder','dv',[2,3,4],0,40,30,35,140],
 ['SPN','رف ركنة صغير','Small corner shelf','sh',[1,2,3],0,40,25,30,150],
 ['PAN','علاقة حلال','Pan rail','hk',[3,5,7],0,70,6,10,130],
 ['TIS','حامل مناديل','Tissue holder','sl',[1,2],0,30,20,10,72],
 ['EGG','رف بيض','Egg tray','wr',[2,3],3,40,30,12,72],
 ['TBL','رف تقديم سحب','Pull-out board','st',[1],0,50,45,10,72],
 ['MAG','رف مغناطيسي','Magnetic strip','br',[1,2],0,50,5,8,130],
 ['DRY','سلكة أطباق','Dish rack','wb',[1,2],0,50,40,20,72],
 ['SPC','رف توابل علوي','Spice shelf','sh',[2,3,4],0,50,25,30,150],
 ['GS2','رف زجاج مزدوج','Double glass shelf','gl',[2,3],0,60,25,25,150],
 ['BTL','رف زجاجات مائل','Angled bottle rack','wr',[3,4],5,50,30,35,0],
 ['IRN','رف مكواة سحب','Ironing board pull-out','st',[1],0,90,45,12,0],
 ['STL','سلم درجين','Two-step ladder','st',[2],0,40,45,30,0],
 ['BAG2','حامل ورق ألوميتال','Foil holder','sl',[1],0,45,30,12,72],
 ['HNG','علاقة أكواب مزدوجة','Double cup rail','hk',[8,10],0,70,6,12,130],
 ['BOX2','صندوق بغطاء','Lidded box','bx',[1,2],0,50,35,30,140],
 ['WRS','رف زجاجات صغير','Small wine rack','wr',[2,3],3,40,25,25,140]];
(function(){
 const seen={};
 const put=o=>{o.k=o.k||('L'+CAT.length);
  const gk=[o.kind||'',o.lay||o.code||o.nm||'',o.w||0,o.d||0,o.h||0,o.panes||'',o.transom||'',o.acc||'',o.st||''].join('|');
  if(seen['G:'+gk])return;seen['G:'+gk]=1;CAT.push(o)};
 const addLay=(cat,lay)=>{
  const key=cat+':'+lay;if(seen[key])return;seen[key]=1;
  const n=lay.split('|').length;
  const base=cat==='base',wall=cat==='wall';
  put({c:cat,kind:base?'base':wall?'wall':'tall',lay:lay,
   w:base?n*50:wall?n*40:n*60, d:wall?32:56, h:base?72:wall?70:210, e:wall?140:0,
   nm:'',nmAr:layName(lay,0),nmEn:layName(lay,1),code:lay.replace(/\|/g,'+')});
 };
 /* base units */
 ['D','G','O','dd','ddd','dddd','Dd','S','H','B','W','T','R','K'].forEach(p=>addLay('base',p));
 ['D|G','G|D','dd|D','D|dd','ddd|D','D|ddd','S|D','D|S','H|dd','dd|H','B|D','D|B','W|D','T|D','R|D','K|D','O|dd','dd|O','S|dd','H|D','D|K','G|dd','dd|G','B|dd','W|dd','S|G','G|S','H|G','G|H','R|dd','K|dd','O|D','D|O'].forEach(l=>addLay('base',l));
 ['D|dd|D','dd|D|dd','G|D|G','S|D|dd','H|dd|D','B|D|dd','W|dd|D','T|D|D','R|D|dd','K|D|D','O|dd|D','D|O|D','ddd|D|D','D|ddd|D','S|dd|D','H|D|D','G|dd|D','D|G|dd','B|D|D','W|D|dd','T|dd|D','R|dd|D','S|D|D','H|D|dd','B|dd|D','W|D|D','T|D|dd','K|dd|D'].forEach(l=>addLay('base',l));
 ['D|dd|dd|D','dd|D|D|dd','G|D|D|G','S|D|dd|D','H|dd|D|D','B|D|D|dd','W|D|D|dd','T|D|D|D','R|D|dd|D','K|D|D|D','D|O|O|D','ddd|D|D|D','G|dd|D|D','S|dd|D|D','D|D|dd|dd','S|D|D|dd','B|dd|D|D','W|dd|D|D'].forEach(l=>addLay('base',l));
 ['D|dd|D|dd|D','G|D|D|D|G','S|D|dd|D|D','H|dd|D|D|dd','B|D|D|dd|D','W|D|D|dd|D','T|D|D|D|D','R|D|dd|D|D','K|D|D|D|D','D|O|D|O|D'].forEach(l=>addLay('base',l));
 /* wall units */
 ['D','G','O','M','Dd','T','R','U','L'].forEach(p=>addLay('wall',p));
 ['D|G','G|D','O|D','D|O','M|D','D|M','T|D','D|T','R|D','D|R','U|D','D|U','L|D','D|L','D|D','G|G','Dd|D','D|Dd','G|M','M|G','R|G','G|R','T|G','G|T','U|G','G|U','G|O','O|G','G|L','L|G','O|M','M|O','Dd|G','G|Dd','D|L'].forEach(l=>addLay('wall',l));
 ['D|G|D','G|D|G','D|D|D','M|D|D','D|M|D','T|D|D','D|T|D','R|D|D','D|R|D','U|D|D','L|D|D','O|D|O','D|O|D','Dd|D|D','D|Dd|D','G|G|D','D|G|G','R|G|D','T|G|D','U|G|D','L|G|D','M|G|D','O|D|D','D|D|O','G|O|D','D|O|G','O|M|D','M|O|D','Dd|G|D','D|G|Dd','R|O|D','O|R|D'].forEach(l=>addLay('wall',l));
 ['D|G|G|D','G|D|D|G','D|D|D|D','M|D|D|D','T|D|D|D','R|D|D|D','U|D|D|D','L|D|D|D','Dd|D|D|D','G|G|G|D','D|G|G|G','R|G|G|D','T|G|D|D','M|D|G|D','O|D|D|O','G|O|O|G','D|O|O|D','T|D|G|D','U|D|G|D','L|D|G|D','R|D|G|D','Dd|D|G|D'].forEach(l=>addLay('wall',l));
 ['D|G|D|G|D','G|D|G|D|G','D|D|D|D|D','M|D|D|D|D','T|D|D|D|D','R|D|D|D|D','U|D|D|D|D','L|D|D|D|D'].forEach(l=>addLay('wall',l));
 /* aluminium openings */
 const AT=[['SL','n_win','window',1],['SL2','n_win','window',2],['SL3','n_win','window',3],['SL4','n_win','window',4],['CS','n_win1','window',1],['CS2','n_win1','window',2],
  ['FX','n_fix','window',1],['TT','n_tt','window',1],['TH','n_th','window',1],['DR','n_dor','door',1],['DR2','n_dor','door',2],
  ['BAL','n_bal','door',2],['BAL3','n_bal','door',3],['SHW','n_shw','window',2],['SHW3','n_shw','window',3]];
 AT.forEach(t=>{const panes=t[3]||1;[0,1].forEach(tr=>{
  const w=Math.min(240,Math.max(60,panes*60)),tr2=tr?'T':'';
  const kk='al|'+t[0]+'|'+w+'|'+tr2;if(seen[kk])return;seen[kk]=1;
  put({c:'al',kind:t[2],nm:t[1],w:w,d:10,h:t[2]==='door'?210:120,e:t[2]==='door'?0:90,panes:panes,transom:tr?1:0,code:t[0]+panes+tr2,hid:0,al:1});
 });});
 /* accessories */
 /* وحدة صفاية الأطباق فوق الحوض (ELSALLAB، أيمن ٩ ديسمبر) — تتضاف من المكتبة كمان */
 [[46.5,'صفاية فوق حوض ٥٠'],[56.4,'صفاية فوق حوض ٦٠'],[66.5,'صفاية فوق حوض ٧٠'],[76.5,'صفاية فوق حوض ٨٠'],[86.5,'صفاية فوق حوض ٩٠'],[96.5,'صفاية فوق حوض ١٠٠']].forEach(function(dr){
  put({c:'acc',kind:'shelf',st:'dr',n:1,g2:1,nmAr:dr[1],nmEn:'Dish drainer',w:dr[0],d:28,h:6.5,e:85,code:'DRN'+Math.round(dr[0]*10),drn:1,hid:0});
 });
 ACC.forEach(a=>{const st=a[3],ns=a[4];
  ns.forEach(n=>{put({c:'acc',kind:'shelf',st:st,n:n,g2:a[5]||4,nmAr:a[1]+' '+n,nmEn:a[2]+' '+n,
   w:a[6],d:a[7],h:a[8]||0,e:a[9]||0,code:a[0]+n,acc:a[0],hid:0})})});
 /* tall units */
 ['D','G','O','V','F','M','dd','T','R','U','L'].forEach(p=>addLay('tall',p));
 ['D|G','G|D','O|D','D|O','V|D','D|V','F|D','D|F','M|D','D|M','T|D','D|T','R|D','D|R','U|D','D|U','L|D','D|L','dd|D','D|dd','G|G','V|F','F|V','M|V','V|M','G|O','O|G','V|G','G|V','F|G','G|F','M|G','G|M'].forEach(l=>addLay('tall',l));
 ['D|dd|D','dd|D|dd','V|D|D','D|V|D','F|D|D','D|F|D','M|D|D','D|M|D','T|D|D','R|D|D','U|D|D','L|D|D','O|D|O','D|O|D','G|D|G','V|dd|D','F|dd|D','M|dd|D','R|dd|D','T|dd|D','L|dd|D','D|dd|V','G|V|D','V|G|D','O|V|D','G|O|D','D|O|G','M|G|D','V|O|D','F|O|D','T|O|D','R|O|D','U|O|D','L|O|D','D|V|dd'].forEach(l=>addLay('tall',l));
 ['D|dd|dd|D','V|D|D|D','F|D|D|D','M|D|D|D','T|D|D|D','R|D|D|D','U|D|D|D','L|D|D|D','G|V|D|D','V|G|D|D','F|dd|D|D','M|dd|D|D','O|D|D|O','D|G|G|D','V|F|D|D','F|V|D|D','G|O|D|D','V|O|D|D','F|O|D|D','T|G|D|D','M|G|D|D'].forEach(l=>addLay('tall',l));
 ['D|dd|D|dd|D','V|D|D|D|D','F|D|D|D|D','M|D|D|D|D','T|D|D|D|D','R|D|D|D|D','U|D|D|D|D','L|D|D|D|D','G|V|D|D|D','V|G|D|D|D'].forEach(l=>addLay('tall',l));
})();
function clabel(c){return (c.lay||c.nmAr)?(LANG==='ar'?c.nmAr:c.nmEn):t(c.nm)+' '+c.w}
function layCols(u){return String(u.lay||'D').split('|').map(c=>c.split(''))}
/* ===== مكتبة أشكال المستخدم — KV (btaa-users) عبر /api/lib ===== */
let MYSHP=[];
function myShpCache(){try{localStorage.setItem('kdMyShp',JSON.stringify(MYSHP))}catch(e){}}
function myShpCat(kind){try{const g=sizeGroup(kind);const M={base:'base',drawer:'base',sink:'base',hob:'base',corner:'base',island:'base',wall:'wall',tall:'tall',fridge:'tall'};return M[g]||'base'}catch(e){return 'base'}}
function myShpApply(){
 try{
  for(let i=CAT.length-1;i>=0;i--)if(CAT[i]&&CAT[i].mysh)CAT.splice(i,1);
  const add=[];
  MYSHP.forEach(function(s){
   add.push({k:'my:'+encodeURIComponent(s.name),c:myShpCat(s.kind),kind:s.kind,w:+s.w,h:+s.h,d:+s.d,lay:s.lay||'',gc:s.gc||null,layH:s.layH||null,col:s.col||'',mat:s.mat||'',nmAr:s.name,nmEn:s.name,nm:'myshp',mysh:1,hid:0});
  });
  if(add.length)CAT.unshift.apply(CAT,add);
  try{if(typeof step!=='undefined'&&step===2&&document.getElementById('cards')){document.getElementById('cards').innerHTML=cardsHTML();lazyThumbs()}}catch(e){}
 }catch(e){}
}
function myShpLoad(){
 try{const raw=localStorage.getItem('kdMyShp');if(raw){const a=JSON.parse(raw);if(a&&a.length)MYSHP=a}}catch(e){}
 myShpApply();
 try{fetch('/api/lib',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){
  if(!j||!j.items)return;
  const byName={};j.items.forEach(function(s){byName[s.name]=s});
  /* السيرفر هو الأصل: بنشيل أي حاجة قديمة كانت محفوظة محلياً وجت من السيرفر قبل كده (اتمسحت هناك) */
  const loc=MYSHP.filter(function(s){return s.off&&!byName[s.name]});
  MYSHP=j.items.concat(loc);myShpCache();myShpApply();
 }).catch(function(){})}catch(e){}
}
function myShpPayload(u,name){
 return {name:name,kind:u.kind,w:Math.round(u.w),h:Math.round(u.h),d:Math.round(u.d),lay:u.lay||'',
  gc:(u.gc&&u.gc.length?u.gc.map(function(x){return Math.round(x)}):null),
  layH:(u.layH&&u.layH.length?u.layH.map(function(c){return c?c.map(function(x){return Math.round(x)}):null}):null),
  col:u.col||'',mat:u.mat||''}
}
function myShpAdd(u,name){
 const rec=myShpPayload(u,name);
 const put=function(item){MYSHP=MYSHP.filter(function(s){return s.name!==name});MYSHP.push(item);myShpCache();myShpApply()};
 put({id:'loc-'+Date.now().toString(36),name:rec.name,kind:rec.kind,w:rec.w,h:rec.h,d:rec.d,lay:rec.lay,gc:rec.gc,layH:rec.layH,col:rec.col,mat:rec.mat,ts:Date.now(),off:1});
 try{
  fetch('/api/lib',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rec)})
   .then(function(r){return r.ok?r.json():null}).then(function(j){
    if(j&&j.ok&&j.item){put(j.item);toast('اتحفظت في المجموعات: '+name,2600)}
    else{toast('اتحفظت على الجهاز — السيرفر مش راد',3000)}})
   .catch(function(){toast('اتحفظت على الجهاز — مفيش نت',3000)});
 }catch(e){}
 return rec
}
function myShpDel(name,cb){
 MYSHP=MYSHP.filter(function(s){return s.name!==name});myShpCache();myShpApply();
 try{fetch('/api/lib?name='+encodeURIComponent(name),{method:'DELETE'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(cb)cb(j)}).catch(function(){if(cb)cb(null)})}catch(e){if(cb)cb(null)}
}
window.__myshp=function(){try{return {n:MYSHP.length,items:MYSHP.map(function(s){return {name:s.name,w:s.w,h:s.h,d:s.d,lay:s.lay,off:s.off||0,id:s.id}})}}catch(e){return {err:String(e)}}};
window.__shpPop=function(){try{utbPop('shp');return 'ok'}catch(e){return 'ERR '+e.message}};
window.__mvbar=function(){try{mvBar();const e=document.getElementById('mvbar');return e?e.innerText.replace(/\s+/g,' '):'NOBAR'}catch(e){return 'ERR '+e.message}};window.__merge2=function(a,b){return mergeTwo(a,b)};window.__mvstate=function(){try{return {mf:mergeFrom,bar:!!document.getElementById('mvbar'),txt:(document.getElementById('mvbar')||{}).innerText||''}}catch(e){return {err:String(e)}}};window.__parts=function(id){try{const u=find(id||sel);return u?parts(u):'nouser'}catch(e){return 'ERR '+e.message}};
window.__faceSet=function(ci,i,v){try{const u=find(sel);faceSet(u,ci,i,v);save();refresh();return {ci:ci,i:i,v:faceOf(u,ci,i)}}catch(e){return 'ERR '+e.message}};
window.__gf=function(v){try{if(v!==undefined){S.gf=v;save();refresh()}return (+S.gf||4)}catch(e){return 'ERR'}};
window.__myAdd=function(k){try{const d=CAT.find(function(c){return c.k===k});if(!d)return 'nocat';const nu=neutralApply(addUnit(d));save();refresh();return {id:nu.id,kind:nu.kind,w:nu.w,h:nu.h,d:nu.d,lay:nu.lay,gc:nu.gc,layH:nu.layH,mysh:nu.mysh?1:0}}catch(e){return 'ERR '+e.message}};
window.__myDel=function(n){try{myShpDel(n);return 'ok'}catch(e){return 'ERR '+e.message}};
window.__mycat=function(){try{return CAT.filter(function(c){return c.mysh}).map(function(c){return {k:c.k,c:c.c,nm:c.nmAr,w:c.w,h:c.h,d:c.d,lay:c.lay}})}catch(e){return {err:String(e)}}};
window.__shpAdd=function(name){try{const u=find(sel);if(!u)return 'nouser';return myShpAdd(u,name||('شكل '+u.w))}catch(e){return 'ERR '+e.message}};
function faceOf(u,ci,i){try{const m=u&&u.fm&&u.fm[ci];return (m&&m[i])||'f'}catch(e){return 'f'}}
function faceSet(u,ci,i,v){try{u.fm=u.fm||[];u.fm[ci]=u.fm[ci]||[];u.fm[ci][i]=v}catch(e){}}
function glassFrameMM(){return Math.round((+((S&&S.gf)||4))*10)}
/* أرقام الضلفة (سم): dfr = القطاع الظاهر من بره لكل جنب، din = الظاهر من جوه لكل جنب، dbl = خصم الدبل */
function dfrMM(){return Math.round((+((S&&S.dfr)||0.5))*10)}
function dinMM(){return Math.round((+((S&&S.din)||3))*10)}
function dblMM(){return Math.round((+((S&&S.dbl)||3))*10)}
function layWidths(u){
 const cols=layCols(u),n=cols.length;
 let g=(u&&u.gc&&u.gc.length===n)?u.gc.map(function(x){return +x||0}):null;
 const t=g?g.reduce(function(a,b){return a+b},0):0;
 if(!g||t<=0)return cols.map(function(){return 1/n});
 return g.map(function(x){return x/t});
}
function cuHarvest(){
 const u=find(sel);if(!u)return null;
 const cols=layCols(u);
 const gc=[],lh=[];
 document.querySelectorAll('#utbPop [data-cw]').forEach(function(el){gc[+el.dataset.cw]=+el.value||0});
 document.querySelectorAll('#utbPop [data-rh]').forEach(function(el){const a=el.dataset.rh.split(',');const ci=+a[0],i=+a[1];(lh[ci]=lh[ci]||[])[i]=+el.value||0});
 if(gc.length===cols.length&&gc.reduce(function(a,b){return a+b},0)>0)u.gc=gc;
 u.layH=lh.length?lh:null;
 u.lay=cols.map(function(c){return c.join('')}).join('|');
 return u
}
function layRows(toks,bh,u,ci){
 /* ارتفاعات يدوية بالسم في الوحدة المخصصة (u.layH[ci]) بتغلب التوزيع التلقائي */
 try{
  const ov=u&&u.layH&&u.layH[ci];
  if(ov&&ov.length===toks.length){
   const tot=ov.reduce(function(a,b){return a+(+b||0)},0);
   if(tot>0)return ov.map(function(v){return (+v||0)/tot*bh});
  }
 }catch(e){}
 const Wt=t=>t==='d'?1:(t==='O'||t==='R'||t==='L')?1.35:2.4;
 const sum=toks.reduce((a,t)=>a+Wt(t),0)||1;
 const rhs=toks.map(t=>bh*Wt(t)/sum);
 const cap=0.34;let ex=0;
 toks.forEach((t,i)=>{if(t==='d'&&rhs[i]>cap){ex+=rhs[i]-cap;rhs[i]=cap}});
 if(ex>0.0001){const oi=toks.map((t,i)=>i).filter(i=>toks[i]!=='d');
  if(oi.length){const a=ex/oi.length;oi.forEach(i=>rhs[i]+=a)}else{rhs[toks.length-1]+=ex}}
 return rhs;
}
const CATS=['all','base','wall','tall','app','acc','al'],CATN={all:'cAll',base:'cBase',wall:'cWall',tall:'cTall',app:'cApp',acc:'cAcc',al:'cAl'};
const LAYER=k=>(['wall','hood','shelf','micro'].includes(k)?'w':(['window','door'].includes(k)?'o':'b'));
const BASEISH=k=>['base','drawer','sink','hob','island','mix','corner'].includes(k);
const UNDERC=k=>['ap_washer'].includes(k); /* أجهزة بتدخل تحت الرخام المستمر */




/* ---------- state ---------- */
function winOn(wall){return S.win&&S.win.wall===wall&&(+S.win.w>0)}
function placeAtPos(u,wall,want,extra){
 const L=wallLen(wall);
 let occ=others(u,wall).map(o=>[along(o),along(o)+o.w]);
 if(extra)occ=occ.concat(extra);
 occ.sort((a,b)=>a[0]-b[0]);
 let a=Math.max(0,Math.min(L-u.w,want));
 const clash=x=>occ.some(([s2,e])=>x<e-0.5&&x+u.w>s2+0.5);
 if(clash(a)){let best=null;for(let c2=0;c2<=L-u.w+0.5;c2+=5){if(!clash(c2)){const d=Math.abs(c2-want);if(best===null||d<best.d)best={c2,d}}}if(!best)return false;a=best.c2}
 setAlong(u,wall,a);return true;
}
const DEF={win:{wall:'A',pos:60,w:120},room:{w:380,d:320,h:265},units:[],mag:1,front:'#F2EDE2',cCol:'#C9CDD2',nCol:'#8C6B4F',fCol:'#D8CDB6',pCol:'#A6ACB2',sCol:'#6E7378',counter:'#2E2E2E',floor:'#B98B58',handle:'bar',light:'day',led:false,real:false,nid:1};
/* ---------- kitchen profile + door + material data ---------- */




function mkPrice(id){const s=(S&&S.mkp)||{};const r=MKT.find(x=>x.id===id);return s[id]!==undefined?s[id]:(r?r.p:0)}

function quote(){
 const r=mktRow(),rate=r?r.p:0;
 let area=0,n=0;S.units.forEach(u=>{if(u.hid)return;area+=(u.w/100)*(u.h/100);n++});
 const total=area*rate;
 const note=r?('السعر على '+r.ar+'. الحساب تقديري: مجموع (عرض × ارتفاع) لكل وحدة × سعر المتر، قبل الرخام والإكسسوارت.'):'اختار نوع المطبخ من شاشة المعطيات عشان يظهر السعر.';
 return {rate,area,total,note,n};
}function mktRow(){const m=S.mk||{};const r=MKT.find(x=>x.id===m.row)||null;return r?{id:r.id,ar:r.ar,p:mkPrice(r.id)}:null}

function mkCfg(){
 const m=(S&&S.mk)||{};
 const p=MKP.find(x=>x.id===m.p)||MKP[0];
 const dd=MKD.find(x=>x.id===m.d)||MKD[0];
 const mA=MATS.find(x=>x.id===m.mA)||MATS[0];
 const mB=MATS.find(x=>x.id===(m.mB||m.mA))||mA;
 const mat=m.m||'alu';
 const CHS=[1.8,2.5,3,4];
 const ch=1.8; /* عود علب ١٨×١٨ ثابت لكل الوحدات */
 const panel=18;
 const fibT=(+m.fib===4?4:2), GROOVE=7, GASKET=1;
 let door;
 if(mat==='mdf')door=18;
 else if(dd.id==='double')door=30; /* دبل: نفس التركيبة، إطار من الوش والضهر */
 else door=30; /* الضلفة: سفة إطار ٥ مم + حشو فيبر ٢٥ مم = ٣٠ مم */
 const maxw=mat==='mdf'?60:(dd.id==='double'?50:(dd.id==='face'?70:60));
 return {p,dd,mA,mB,mat,panel,door,maxw,ch,fibT,GROOVE};
}
const MMF={};let _fibTex=null;
function fibTex(){
 if(_fibTex)return _fibTex;
 const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');
 const d=x.createImageData(96,96);
 for(let i=0;i<96*96;i++){const v=120+Math.floor(Math.random()*40);d.data[i*4]=v;d.data[i*4+1]=v;d.data[i*4+2]=v;d.data[i*4+3]=255}
 x.putImageData(d,0,0);
 _fibTex=new THREE.CanvasTexture(c);_fibTex.wrapS=_fibTex.wrapT=THREE.RepeatWrapping;_fibTex.repeat.set(7,7);
 return _fibTex;
}
const TEXM={};
function grayTex(kind){
 if(TEXM[kind])return TEXM[kind];
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 x.fillStyle='#ffffff';x.fillRect(0,0,128,128);
 if(kind==='grain'){
  for(let i=0;i<80;i++){const px=Math.random()*128;const w=0.7+Math.random()*2.4;const a=0.06+Math.random()*0.16;
   x.strokeStyle='rgba(0,0,0,'+a.toFixed(3)+')';x.lineWidth=w;x.beginPath();
   for(let y=0;y<=128;y+=6){const dx=Math.sin(y*0.05+i)*1.8+(Math.random()-0.5)*0.8;if(y===0)x.moveTo(px+dx,y);else x.lineTo(px+dx,y)}x.stroke()}
 }else if(kind==='brush'){
  for(let i=0;i<200;i++){const py=Math.random()*128;x.strokeStyle='rgba(0,0,0,'+(0.03+Math.random()*0.09).toFixed(3)+')';x.lineWidth=0.5+Math.random();x.beginPath();x.moveTo(0,py);x.lineTo(128,py+(Math.random()-0.5)*1.5);x.stroke()}
 }else if(kind==='fib'){
  for(let i=0;i<3200;i++){x.fillStyle='rgba(0,0,0,'+(Math.random()*0.06).toFixed(3)+')';x.fillRect(Math.random()*128,Math.random()*128,1,1)}
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;
 t.repeat.set(kind==='grain'?2.2:6,kind==='grain'?1.1:6);
 t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO||4;
 return TEXM[kind]=t;
}
const WDT={};
function woodTex(col){
 const k='wd|'+col;if(WDT[k])return WDT[k];
 const S2=512;
 const c=document.createElement('canvas');c.width=S2;c.height=S2;const x=c.getContext('2d');
 x.fillStyle=col;x.fillRect(0,0,S2,S2);
 const base=x.getImageData(0,0,S2,S2);
 // شرايط لون خفيفة في اتجاه العرق
 for(let i=0;i<26;i++){
  const px=Math.random()*S2,wd=6+Math.random()*26;
  const g=x.createLinearGradient(px,0,px+wd,0);
  const dk=Math.random()<0.5;
  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(0.5,(dk?'rgba(58,36,18,':'rgba(255,240,214,')+(0.03+Math.random()*0.07).toFixed(3)+')');
  g.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=g;x.fillRect(px,0,wd,S2);
 }
 // عروق طويلة متعرجة
 for(let i=0;i<170;i++){
  const px=Math.random()*S2;
  x.strokeStyle='rgba(52,32,14,'+(0.05+Math.random()*0.22).toFixed(3)+')';
  x.lineWidth=0.5+Math.random()*2.4;
  x.beginPath();
  let yy=-10,xx=px;x.moveTo(xx,yy);
  while(yy<S2+10){
   yy+=12+Math.random()*10;
   xx=px+Math.sin(yy/46+i*0.7)*(3+Math.random()*2)+(Math.random()-0.5)*1.2;
   x.lineTo(xx,yy);
  }
  x.stroke();
 }
 // عقد خشب
 for(let i=0;i<4;i++){
  const cx=40+Math.random()*(S2-80),cy=40+Math.random()*(S2-80),r=5+Math.random()*9;
  for(let j=0;j<7;j++){
   x.strokeStyle='rgba(46,28,12,'+(0.10+Math.random()*0.14).toFixed(3)+')';
   x.lineWidth=1+Math.random()*1.6;
   x.beginPath();x.ellipse(cx,cy,r+j*3.2,(r+j*3.2)*2.1,0,0,Math.PI*2);x.stroke();
  }
 }
 // لمعة خفيفة
 for(let i=0;i<12;i++){
  const px=Math.random()*S2;
  x.strokeStyle='rgba(255,244,226,'+(0.04+Math.random()*0.09).toFixed(3)+')';
  x.lineWidth=1+Math.random()*2.6;
  x.beginPath();x.moveTo(px,0);x.bezierCurveTo(px+5,140,px-5,330,px+3,S2);x.stroke();
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1,1);
 try{t.anisotropy=ANISO||4}catch(e){}
 WDT[k]=t;return t;
}
function matF(col,mm){
 const id=(mm&&mm.id)||'fiber';
 const k=col+'|'+id;if(MMF[k])return MMF[k];
 const b=mat(col,{r:mm&&mm.r,m:mm&&mm.m}).clone();
 if(id==='fiber'){b.map=grayTex('fib');b.bumpMap=grayTex('fib');b.bumpScale=0.004;b.roughness=0.58;b.metalness=0.03}
 else if(id==='khash2'||id==='khash4'){b.map=woodTex(col);b.bumpMap=woodTex(col);b.bumpScale=0.006;b.roughness=id==='khash4'?0.36:0.44;b.metalness=0.12;b.color.setHex(0xffffff)}
 else if(id==='alsheet'){b.map=grayTex('brush');b.bumpMap=grayTex('brush');b.bumpScale=0.0025;b.roughness=0.2;b.metalness=0.3}
 else if(id==='uv'){b.roughness=0.5;b.metalness=0.0}
 else{b.roughness=0.4;b.metalness=0.22}
 b.envMapIntensity=0.95;b.needsUpdate=true;
 try{b.emissive=new THREE.Color(col);b.emissiveIntensity=0.2}catch(e){}
 return MMF[k]=b;
}
function unitMat(u){const c=mkCfg();const mA=MATS.find(x=>x.id===u.mat)||c.mA;const mB=MATS.find(x=>x.id===u.matB)||(u.mat?mA:c.mB);return {mA,mB}}
/* ---------- wizard screen 1 ---------- */
function renderWiz(){
 const m=S.mk||(S.mk={p:'k25e',d:'single',m:'alu',mA:'fiber',mB:'fiber',row:'r1'});
 const c=mkCfg();
 const el=id=>document.getElementById(id);
 const pw=el('wprof');
 if(pw)pw.innerHTML=MKP.map(p=>'<button class="wc'+(p.id===m.p?' on':'')+'" data-p="'+p.id+'"><b>'+p.ar+'</b><span>جسم '+cmOf(p.cw)+'×'+cmOf(p.cd)+' سم · سُمك الحديد '+cmOf(p.wall)+' سم</span><i>'+p.src+'</i></button>').join('')+
  '<div class="lb" style="margin-top:8px">مقاس الشاسيه</div><div class="chips" id="mkch" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" class="on" disabled>عود علب ١.٨ × ١.٨ سم (ثابت)</button></div>'+
  '<div class="lb">سُمك الفيبر (سم)</div><div class="chips" id="mkfib" style="display:flex;flex-wrap:wrap;gap:6px"><button type="button" data-fib="2" class="'+((+m.fib!==4)?'on':'')+'">٠٫٢ سم</button><button type="button" data-fib="4" class="'+((+m.fib===4)?'on':'')+'">٠٫٤ سم</button></div>'+
  '<div class="tip">المجرى ٧ مم والفيبر بيتزنق بكاوتش أسود، فسُمك الضلفة = ٢٠ + سُمك الفيبر + الكاوتش.</div>';
 const dw=el('wdoor');
 if(dw)dw.innerHTML=MKD.map(d=>'<button class="wc'+(d.id===m.d?' on':'')+'" data-d="'+d.id+'"><b>'+d.ar+'</b><span>'+(d.id==='double'?'وش + ضهر بخامتين مختلفتين':'سُمك الضلفة '+(d.id==='double'?'40':(m.m==='mdf'?18:20))+' مم + الخامة')+'</span><i>'+d.note+'</i></button>').join('');
 const fwEl=el('wfr');if(fwEl)[...fwEl.children].forEach(b=>b.classList.toggle('on',String(b.dataset.fr)===(m.fr||'10')));
 const mw=el('wmat');
 if(mw)[...mw.children].forEach(b=>b.classList.toggle('on',b.dataset.m===m.m));
 const fw=el('wface');
 if(fw)fw.innerHTML=MATS.map(x=>'<button class="wc'+(x.id===m.mA?' on':'')+'" data-f="'+x.id+'"><b>'+x.ar+'</b><span>سُمك '+x.t+' مم</span><i>'+x.note+'</i></button>').join('');
 const bw=el('wback');
 if(bw){bw.innerHTML=MATS.map(x=>'<button class="wc'+(x.id===(m.mB||m.mA)?' on':'')+'" data-b="'+x.id+'"><b>'+x.ar+'</b><span>سُمك '+x.t+' مم</span><i>'+x.note+'</i></button>').join('');document.getElementById('wbackwrap').style.display=(m.d==='double')?'':'none'}
 const pr=el('wprice');
 if(pr){
  const ed=!!(S&&S.mkEdit);
  pr.innerHTML=MKT.map(x=>{const pv=mkPrice(x.id);
   return '<button data-r="'+x.id+'" class="'+(m.row===x.id?'on':'')+'"><span>'+x.ar+'</span>'+(ed?'<input data-pv="'+x.id+'" type="number" inputmode="numeric" value="'+pv+'">':'<b>'+pv+' ج/م²</b>')+'<i class="badge">'+(ed?'':(x.ok===0?'⏳ غير مؤكد':'✓'))+'</i></button>'}).join('')+
   '<button class="wpadd" id="wpedit">'+(ed?'✓ تم':'✎ تعديل الأسعار')+'</button>';
 }
 const rw=el('wrw'),rd=el('wrd'),rh=el('wrh');
 if(rw)rw.value=S.room.w;if(rd)rd.value=S.room.d;if(rh)rh.value=S.room.h;
 const tb=el('wtab');
 if(tb)tb.innerHTML='<div class="hd">المقاسات المستخدمة في التصميم</div>'+
  '<div class="tr"><span>القطاع</span><b>'+c.p.ar+'</b></div>'+
  '<div class="tr"><span>سُمك حديد القطاع</span><b>'+cmOf(c.p.wall)+' سم</b></div>'+
  '<div class="tr"><span>مقاس الشاسيه</span><b>'+c.ch+' سم</b></div>'+
  '<div class="tr"><span>سُمك جسم الوحدة (القطاع)</span><b>'+cmOf(c.panel)+' سم</b></div>'+
  '<div class="tr"><span>سُمك الفيبر</span><b>'+cmOf(c.fibT)+' سم</b></div>'+
  '<div class="tr"><span>عرض مجرى الفيبر</span><b>'+cmOf(c.GROOVE)+' سم (كاوتش أسود)</b></div>'+
  '<div class="tr"><span>نوع الضلفة</span><b>'+c.dd.ar+'</b></div>'+
  '<div class="tr"><span>سُمك الضلفة النهائي</span><b>'+cmOf(c.door)+' سم</b></div>'+
  '<div class="tr"><span>خامة الوش'+(m.d==='double'?' والضهر':'')+'</span><b>'+c.mA.ar+(m.d==='double'?' + '+c.mB.ar:'')+'</b></div>'+
  
  '<div class="tr"><span>أقصى عرض للضلفة الواحدة</span><b>'+c.maxw+' سم</b></div>'+
  '<div class="tr"><span>العمق الصافي جوه الوحدة (عمق 60)</span><b>'+(60-c.door)+' سم</b></div>'+
  '<div class="tr"><span>الغرفة</span><b>'+S.room.w+'×'+S.room.d+'×'+S.room.h+' سم</b></div>'+
  '<div class="tr"><span>سعر المتر المربع</span><b>'+(mktRow()?(mktRow().p+' ج/م² ('+mktRow().ar+')'):'اختار نوع المطبخ تحت')+'</b></div>';

}
function wizShow(){const w=document.getElementById('wiz');if(!w)return;renderWiz();w.classList.add('on')}
window.__wiz=function(){try{wizShow()}catch(e){}};
function wizHide(){const w=document.getElementById('wiz');if(w)w.classList.remove('on');updBadge()}
window.__wizoff=function(){try{wizHide()}catch(e){}};
function updBadge(){const b=document.getElementById('mkbadge');if(!b)return;if(!S.mk){b.classList.remove('on');return}const c=mkCfg();b.innerHTML='<b>'+c.p.ar.replace('قطاع مطبخ ','')+'</b> · '+c.dd.ar+' · '+c.mA.ar;b.classList.add('on');try{b.style.transition='opacity .5s';b.style.opacity='1';clearTimeout(window._mbT);window._mbT=setTimeout(function(){try{b.style.opacity='0'}catch(e){}},2200)}catch(e){}}
function wizWire(){
 const w=document.getElementById('wiz');if(!w||w.dataset.w)return;w.dataset.w='1';
 w.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.p){S.mk.p=b.dataset.p;save();renderWiz();try{refresh()}catch(_){}return}
  if(b.dataset.ch){S.mk.ch=+b.dataset.ch;save();renderWiz();try{refresh()}catch(_){}return}
  if(b.dataset.fib){S.mk.fib=+b.dataset.fib;save();renderWiz();try{refresh()}catch(_){}return}
  if(b.dataset.d){S.mk.d=b.dataset.d;save();renderWiz();return}
  if(b.dataset.fr){S.mk.fr=b.dataset.fr;save();renderWiz();return}
  if(b.dataset.m){S.mk.m=b.dataset.m;save();renderWiz();return}
  if(b.dataset.f){S.mk.mA=b.dataset.f;const map={fiber:'r1',clad2:'r2',clad4:'r3',khash2:'r4',khash4:'r5'};if(map[b.dataset.f]&&/^r[1-5]$/.test(S.mk.row||'r1'))S.mk.row=map[b.dataset.f];save();renderWiz();return}
  if(b.dataset.b){S.mk.mB=b.dataset.b;save();renderWiz();return}
  if(b.dataset.r){S.mk.row=b.dataset.r;save();renderWiz();return}
  if(b.id==='wpedit'){S.mkEdit=!S.mkEdit;save();renderWiz();return}
  const pi=e.target.closest('input[data-pv]');
  if(pi){const id=pi.dataset.pv;const v=+pi.value;if(v>0){S.mkp=S.mkp||{};S.mkp[id]=v;save()}return}
  if(b.id==='wgo'){
   const g=i=>{const e2=document.getElementById(i);return e2?+e2.value:0};
   S.room.w=Math.max(150,Math.min(900,g('wrw')||S.room.w));S.room.d=Math.max(150,Math.min(900,g('wrd')||S.room.d));S.room.h=Math.max(200,Math.min(400,g('wrh')||S.room.h));
   if(!S.units.length)build('luxe');
   save();wizHide();setView('3d');try{build3();frame3();render3()}catch(err){}render2&&0;return}
 });
 const bd=document.getElementById('mkbadge');if(bd)bd.onclick=()=>wizShow();
}
let S=JSON.parse(JSON.stringify(DEF));
/* default window on wall A */
if(!S.win)S.win={wall:'A',pos:60,w:120};
let step=1,view='3d',sel=0,cat='all',undoStack=[];let camMode=0,MOREM=false;
function load(){
 try{const _cm=/#c=(.+)$/.exec(location.hash);const _dm=/#d=(.+)$/.exec(location.hash);const m=_cm||_dm;
  if(m){
   /* اللينك لازم يغلب المشروع المحفوظ في المتصفح (أيمن ١٠ ديسمبر) */
   window.__clientMode=!!_cm;
   let raw=String(m[1]||'');
   try{raw=decodeURIComponent(raw)}catch(e){}
   raw=raw.replace(/[\r\n\t]+/g,'');
   const cands=[raw,raw.replace(/ /g,'+'),raw.replace(/ /g,'')];
   let okS=null;
   for(let ci=0;ci<cands.length&&!okS;ci++){
    try{
     let t=String(cands[ci]).replace(/-/g,'+').replace(/_/g,'/').replace(/[^A-Za-z0-9+/=]/g,'');
     while(t.length%4)t+='=';
     const o=JSON.parse(decodeURIComponent(escape(atob(t))));
     if(o&&typeof o==='object'&&o.room)okS=o;
    }catch(e){}
   }
   if(okS){S=Object.assign(JSON.parse(JSON.stringify(DEF)),okS);return}
   window.__linkBad=true;
   if(_cm){window.__cBad=true}
   return;
  }}
 catch(e){}
 try{const j=localStorage.getItem('kd1');if(j)S=Object.assign(JSON.parse(JSON.stringify(DEF)),JSON.parse(j))}catch(e){}
 try{if(!localStorage.getItem('kdVisFix1')){(S.units||[]).forEach(function(u){if(u&&u.ueh)delete u.ueh});localStorage.setItem('kdVisFix1','1')}}catch(e){}
 if(S){S.iso=0;if(Array.isArray(S.units))S.units.forEach(function(u){if(u)u.hid=0})}
}
let _svT=0;
function saveNote(){
 const now=Date.now();if(now-_svT<15000)return;_svT=now;
 let e=document.getElementById('kdSaveNote');
 if(!e){
  e=document.createElement('div');e.id='kdSaveNote';
  e.style.cssText='position:fixed;bottom:calc(80px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);z-index:80;background:#15130f;color:#f5c21b;font:800 11px Tahoma,Arial;padding:6px 10px;border-radius:9px;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap';
  document.body.appendChild(e);
 }
 e.textContent='اتحفظ تلقائي ✓';
 e.style.opacity='1';
 clearTimeout(e._t);e._t=setTimeout(function(){e.style.opacity='0'},1400);
}
function save(){try{localStorage.setItem('kd1',JSON.stringify(S))}catch(e){}try{saveNote()}catch(e){}}
let redoStack=[];
function snap(){undoStack.push(JSON.stringify(S));if(undoStack.length>40)undoStack.shift();redoStack=[]}

/* ---------- AI realistic image (Pollinations) ---------- */
const AIT={ar:{b:'صورة واقعية (AI)',again:'صورة تانية',wait:'استنى ',note:'تصور تقريبي بالذكاء الاصطناعي، مش مطابق للتصميم.',loading:'جاري توليد الصورة…',fail:'الخدمة مش متاحة دلوقتي، دي صورة التصميم نفسه.'},
 en:{b:'Realistic image (AI)',again:'Another image',wait:'wait ',note:'AI approximation, not an exact match to the design.',loading:'Generating the image…',fail:'Service unavailable, here is the design itself.'}};
const ta=k=>AIT[LANG==='ar'?'ar':'en'][k];
const AIKIND={base:'base cabinet',drawer:'drawer unit',sink:'sink base',hob:'hob base',tall:'tall unit',wall:'wall cabinet',fridge:'fridge',corner:'corner unit',mix:'mixed unit',island:'island',open:'open shelf',micro:'microwave housing'};
function aiShape(){const ws={};S.units.filter(u=>!u.hid).forEach(u=>{if(BASEISH(u.kind)&&u.kind!=='island'){const w=wallOf(u);ws[w]=(ws[w]||0)+u.w}});const n=Object.keys(ws).length;
 if(S.units.some(u=>u.kind==='island'))return 'island';if(n>=3)return 'U-shaped';if(n===2)return 'L-shaped';return 'straight'}
function aiPrompt(){
 const R=S.room,us=S.units.filter(u=>!u.hid);
 const walls={A:[],B:[],C:[],D:[]};
 us.forEach(u=>{const f=foot(u);walls[wallOf(u)].push({u:u,x:(f.x0+f.x1)/2})});
 const nm={A:'Back wall left to right',B:'Front wall left to right',C:'Left wall back to front',D:'Right wall back to front'};
 let out='Photorealistic interior photograph of a small '+aiShape()+' aluminium kitchen, room '+R.w+' cm wide by '+R.d+' cm deep, straight-on eye-level view at 150 cm height, 35 mm lens, one-point perspective, vertical lines vertical. ';
 ['A','C','D','B'].forEach(function(w){
  const arr=walls[w];if(!arr.length)return;
  arr.sort(function(a,b){return a.x-b.x});
  out+=nm[w]+': '+arr.map(function(o){return (AIKIND[o.u.kind]||'cabinet')+' '+o.u.w+' cm'}).join(', ')+'. ';
 });
 const ww=S.win&&S.win.wall;
 if(ww){const wn={A:'back wall',B:'front wall',C:'left wall',D:'right wall'}[ww];
  out+='A '+((S.win&&S.win.w)||120)+' cm wide window on the '+wn+', '+((S.win&&S.win.pos)||60)+' cm from the corner. '}
 out+='Wall cabinets above the worktops with 60 cm clearance, '+(ww?'no cabinet in front of the window. ':'')+
 'Materials: matte brushed aluminium cabinet fronts, anodized aluminium frames, slim stainless handles, light quartz worktop, plain light grey walls, wood-look floor. Soft daylight from the window. '+
 (S.units.some(u=>u.kind==='island')?'':'No island. ')+'No people, no text, no logo, no watermark.';
 return out;
}
function aiURL(seed){return 'https://image.pollinations.ai/prompt/'+encodeURIComponent(aiPrompt())+'?width=768&height=576&seed='+seed+'&nologo=true'}
let AISEED=Math.floor(Math.random()*1e6), AIT0=0, AITIM=null, AIOBJ=null, AIAB=null;
function aiClose(){try{if(AIAB){AIAB.abort();AIAB=null}}catch(e){}const m=document.getElementById('aimod');if(m)m.remove();clearInterval(AITIM);AITIM=null;try{if(AIOBJ){URL.revokeObjectURL(AIOBJ);AIOBJ=null}}catch(e){}}
function aiNote(t){const n=document.getElementById('ainote');if(n)n.textContent=t}
function aiFallback(msg){try{const cv=document.getElementById('c3');const im=document.getElementById('aiimg');if(cv&&im)im.src=cv.toDataURL('image/jpeg',0.8)}catch(e){}aiNote(msg||ta('fail'))}
function aiSleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
function aiDims(blob){
 return new Promise(function(res){
  let done=false;
  const fin=r=>{if(!done){done=true;res(r)}};
  const byImg=()=>{
   let u=null,im=null;
   try{u=URL.createObjectURL(blob);im=new Image()}catch(e){return fin(null)}
   const to=setTimeout(function(){try{URL.revokeObjectURL(u)}catch(e){}fin(null)},2500);
   im.onload=function(){clearTimeout(to);const r={w:im.naturalWidth,h:im.naturalHeight};try{URL.revokeObjectURL(u)}catch(e){}fin(r)};
   im.onerror=function(){clearTimeout(to);try{URL.revokeObjectURL(u)}catch(e){}fin(null)};
   im.src=u;
  };
  if(typeof createImageBitmap==='function'){
   const to=setTimeout(byImg,1400);
   createImageBitmap(blob).then(function(bm){clearTimeout(to);const r={w:bm.width,h:bm.height};if(bm.close)bm.close();fin(r)}).catch(function(){clearTimeout(to);byImg()});
  }else byImg();
 });
}
async function aiGrab(seed){
 let tries=0;
 for(;;){
  let res;
  try{res=await fetch(aiURL(seed),{cache:'no-store',mode:'cors',signal:(AIAB?AIAB.signal:undefined)})}
  catch(e){const er=new Error('NET');er.wait=45;throw er}
  if(res.status===503&&tries<2){
   const w=+(res.headers.get('Retry-After')||10);tries++;
   aiNote((LANG==='ar'?'الخدمة مشغولة، بحاول تاني':'Service busy, retrying')+' ('+tries+')');
   await aiSleep(Math.min(20,Math.max(3,w))*1000);continue}
  if(!res.ok){const er=new Error('BUSY');er.wait=+(res.headers.get('Retry-After')||45);er.status=res.status;throw er}
  const blob=await res.blob();
  if(!blob||!blob.type||blob.type.indexOf('image/')!==0){const er=new Error('BUSY');er.wait=45;throw er}
  const dm=await aiDims(blob);
  if(dm&&dm.w&&dm.h){const want=768/576;if(Math.abs((dm.w/dm.h)-want)>0.03){const er=new Error('BUSY');er.wait=45;throw er}}
  return blob;
 }
}
async function aiLoad(){
 const im=document.getElementById('aiimg');if(!im)return;
 try{AIAB=new AbortController()}catch(e){AIAB=null}
 aiNote(ta('loading'));
 AIT0=Date.now()+45000;
 clearInterval(AITIM);
 AITIM=setInterval(function(){
  const b2=document.getElementById('aiagain');if(!b2)return;
  const left=Math.ceil((AIT0-Date.now())/1000);
  if(left>0){b2.disabled=true;b2.style.opacity=.55;b2.textContent=ta('again')+' · '+ta('wait')+left+'s'}
  else{b2.disabled=false;b2.style.opacity=1;b2.textContent=ta('again')}
 },500);
 try{
  const blob=await aiGrab(AISEED);
  try{if(AIOBJ)URL.revokeObjectURL(AIOBJ)}catch(e){}
  AIOBJ=URL.createObjectURL(blob);
  im.src=AIOBJ;
  aiNote(ta('note'));
 }catch(e){
  if(e&&e.name==='AbortError')return;
  const wait=(e&&e.wait)||45;
  AIT0=Date.now()+wait*1000;
  aiFallback((LANG==='ar'?'الخدمة مشغولة دلوقتي، جرّب تاني بعد ~':'Service busy right now, try again in ~')+Math.round(wait)+(LANG==='ar'?' ثانية':'s'));
 }
}
function openAI(){
 aiClose();
 let seen=false;try{seen=!!localStorage.getItem('kdAiNotice')}catch(e){seen=false}
 if(!seen){
  const d0=document.createElement('div');d0.id='aimod';
  d0.innerHTML='<div class="aic"><div class="aih"><b>'+ta('b')+'</b><div class="aihb"><button id="aix" aria-label="close">×</button></div></div>'+
   '<div class="ain" id="ainote">قبل ما نعمل الصورة</div>'+
   '<div class="ainotice">الصورة بتتولد من خدمة خارجية (Pollinations)، وبيتبعتلها مقاسات الأوضة وترتيب الوحدات — من غير اسمك ولا صورك.</div>'+
   '<div class="aif"><button class="btn y" id="aiok" style="width:100%">موافق، اعمل الصورة</button></div></div>';
  document.body.appendChild(d0);
  document.getElementById('aix').onclick=aiClose;
  d0.onclick=function(e){if(e.target===d0)aiClose()};
  document.getElementById('aiok').onclick=function(){try{localStorage.setItem('kdAiNotice','1')}catch(e){}openAI()};
  return;
 }
 const d=document.createElement('div');d.id='aimod';
 d.innerHTML='<div class="aic"><div class="aih"><b>'+ta('b')+'</b><div class="aihb"><button id="aicancel">إلغاء</button><button id="aix" aria-label="close">×</button></div></div>'+
  '<div class="aib"><img id="aiimg" alt=""><div class="ais"></div></div>'+
  '<div class="ain" id="ainote">'+ta('loading')+'</div>'+'<div class="ait">التوليد بياخد حوالي ٤٠ ثانية، وتقدر تلغي في أي وقت.</div>'+
  '<div class="aif"><button class="btn y" id="aiagain">'+ta('again')+'</button></div></div>';
 document.body.appendChild(d);
 document.getElementById('aix').onclick=aiClose;
 if(document.getElementById('aicancel'))document.getElementById('aicancel').onclick=aiClose;
 d.onclick=function(e){if(e.target===d)aiClose()};
 document.getElementById('aiagain').onclick=function(){AISEED=Math.floor(Math.random()*1e6);aiLoad()};
 aiLoad();
}

function toast(m,ms){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),ms||2200)}
const uname=u=>{if(u.nmAr||u.nmEn)return LANG==='ar'?(u.nmAr||u.nmEn):(u.nmEn||u.nmAr);if(u.lay)return layName(u.lay,LANG==='ar'?0:1);if(u.nm)return t(u.nm);return LANG==='ar'?'وحدة':'unit'};
const find=id=>S.units.find(u=>u.id===id);
const num=u=>S.units.indexOf(u)+1;
/* ---------- geometry / snapping ---------- */
const rotOf={A:0,B:180,C:90,D:270};
function wallOf(u){const r=((u.rot%360)+360)%360;return r===0?'A':r===180?'B':r===90?'C':'D'}
function along(u){const w=wallOf(u);return (w==='A'||w==='B')?u.x-u.w/2:u.y-u.w/2}
function setAlong(u,wall,a){const R=S.room;u.rot=rotOf[wall];
 if(wall==='A'){u.x=a+u.w/2;u.y=u.d/2}else if(wall==='B'){u.x=a+u.w/2;u.y=R.d-u.d/2}
 else if(wall==='C'){u.y=a+u.w/2;u.x=u.d/2}else{u.y=a+u.w/2;u.x=R.w-u.d/2}}
function wallLen(w){return (w==='A'||w==='B')?S.room.w:S.room.d}
function foot(u){const r=((u.rot%360)+360)%360,sw=(r===90||r===270);const hw=(sw?u.d:u.w)/2,hd=(sw?u.w:u.d)/2;return{x0:u.x-hw,x1:u.x+hw,y0:u.y-hd,y1:u.y+hd}}
function others(u,wall){return S.units.filter(o=>o!==u&&o.kind!=='island'&&LAYER(o.kind)===LAYER(u.kind)&&wallOf(o)===wall)}
function fitUnit(u,cx,cy,free){
 const R=S.room;
 if(u.kind==='island'){const f=((u.rot||0)%180)===0;const hw=(f?u.w:u.d)/2,hd=(f?u.d:u.w)/2;u.x=Math.max(hw,Math.min(R.w-hw,cx));u.y=Math.max(hd,Math.min(R.d-hd,cy));
  if(!free&&S.mag!==0){const TH=10;[[u.x-hw,0],[u.x+hw,R.w],[u.y-hd,0],[u.y+hd,R.d]].forEach(function(p){if(Math.abs(p[0]-p[1])<TH){const dd=p[0]-p[1];if(p[0]===u.x-hw||p[0]===u.x+hw)u.x-=dd;else u.y-=dd}})}
  return}
 const dd={A:cy,B:R.d-cy,C:cx,D:R.w-cx};let w='A';for(const k in dd)if(dd[k]<dd[w])w=k;
 let a=((w==='A'||w==='B')?cx:cy)-u.w/2;
 const L=wallLen(w);a=Math.max(0,Math.min(L-u.w,a));
 if(!free&&S.mag!==0){const edges=[0,L-u.w];others(u,w).forEach(o=>{const oa=along(o);edges.push(oa+o.w,oa-u.w)});
  let best=null;edges.forEach(e=>{const dist=Math.abs(e-a);if(dist<9&&(best===null||dist<Math.abs(best-a)))best=e});if(best!==null)a=Math.max(0,Math.min(L-u.w,best))}
 setAlong(u,w,a);
}
function mergeNeighbour(u){
 if(!u)return 'اختار وحدة الأول';
 if(u.kind==='island'||u.kind==='appliance')return 'الدمج بيشتغل على وحدات المطبخ بس';
 if(u.mrg)return 'الوحدة دي مدموجة بالفعل، افكها الأول';
 const w=wallOf(u),a=along(u),end=a+u.w;
 const cands=S.units.filter(function(o){if(o===u||o.hid)return false;if(o.mrg)return false;if(wallOf(o)!==w)return false;
  if(Math.abs((o.d||0)-(u.d||0))>1)return false;if(Math.abs((o.h||0)-(u.h||0))>1)return false;if(Math.abs((o.e||0)-(u.e||0))>1)return false;
  const oa=along(o);return Math.abs(oa-end)<=2||Math.abs(oa+o.w-a)<=2});
 if(!cands.length)return 'مفيش وحدة ملزوقة فيها بنفس المقاس';
 const o=cands[0],oa=along(o),na=Math.min(a,oa);
 const rec={a:JSON.parse(JSON.stringify(u)),b:JSON.parse(JSON.stringify(o))};
 u.w=u.w+o.w;setAlong(u,w,na);u.mrg=rec;u.div=0;
 S.units=S.units.filter(function(x){return x!==o});
 sel=u.id;snap();save();refresh();render2();
 return 'تم الدمج · بقيت وحدة واحدة بعرض '+Math.round(u.w)+' سم';
}
function unmergeUnit(u){
 if(!u)return 'اختار وحدة الأول';
 if(!u.mrg)return 'الوحدة دي مش مدموجة';
 const a=u.mrg.a,b=u.mrg.b;
 S.units=S.units.filter(function(x){return x!==u});
 S.units.push(a);S.units.push(b);
 sel=a.id;snap();save();refresh();render2();
 return 'تم فك الدمج · رجعت وحدتين';
}
function addUnit(def,wallPref){
 snap();
 const u=Object.assign({},def,{id:S.nid++,e:def.e||0,rot:0,x:0,y:0,hid:0});
 u.cat=def.c;delete u.c;u.col=null;
 try{if(!def.w||!def.d||!def.h){const _sd=sizeDef(def.kind);if(!def.w)u.w=_sd.w;if(!def.d)u.d=_sd.d;if(!def.h)u.h=_sd.h}}catch(e){}
 try{if(u.mysh)throw 0;const _L=LAYER(u.kind);
  if(_L==='b'&&u.kind!=='appliance'){u.h=Math.min(Math.max(u.h||85,STD.baseH[0]),STD.baseH[1]);u.d=Math.min(Math.max(u.d||60,STD.baseD[0]),STD.baseD[1])}
  else if(_L==='w'){u.d=Math.min(Math.max(u.d||STD.wallDdef,STD.wallD[0]),STD.wallD[1]);
   if(STD.wallH.indexOf(Math.round(u.h))<0)u.h=stdNearest(u.h||60,STD.wallH)}
  if(u.w&&STD.widths.indexOf(Math.round(u.w))<0)u.w=stdNearest(u.w,STD.widths);
 }catch(e){}
 if(u.kind==='island'){u.x=S.room.w/2;u.y=S.room.d/2;S.units.push(u);sel=u.id;return u}
 const order=wallPref?[wallPref]:['A','C','D','B'];
 let placed=false;
 for(const w of order){
  const L=wallLen(w);const occ=others(u,w).map(o=>[along(o),along(o)+o.w]).sort((p,q)=>p[0]-q[0]);
  let start=0;
  if((w==='C'||w==='D')&&LAYER(u.kind)==='b'){const wa=S.units.some(o=>wallOf(o)==='A'&&LAYER(o.kind)==='b'&&o.kind!=='island');if(wa)start=60}
  let s=start;
  for(const [a0,a1] of occ){if(a0>=s+u.w-0.5)break;if(a1>s)s=a1}
  if(s+u.w<=L+0.5){setAlong(u,w,s);placed=true;break}
 }
 if(!placed){u.x=S.room.w/2;u.y=S.room.d/2}
 S.units.push(u);sel=u.id;return u}

/* ---------- استبدال وحدة مختارة بشكل من المكتبة: نفس المكان ونفس المقاس ---------- */
function unitLabel(u){
 try{if(typeof uname==='function'){const s1=uname(u);if(s1)return s1}}catch(e){}
 try{return t(u.nm)||t('n_'+u.kind)}catch(e){return u.kind||''}
}
function replaceUnit(def){
 const old=find(sel);
 if(!old||!def)return null;
 const i=S.units.indexOf(old);
 const sameLayer=(function(){try{return LAYER(def.kind)===LAYER(old.kind)}catch(e){return false}})();
 snap();
 const n=Object.assign({},def,{id:old.id,e:def.e||0,rot:old.rot||0,x:old.x,y:old.y,hid:old.hid||0,lock:old.lock||0,nc:old.nc,col:old.col});
 n.cat=def.c;delete n.c;
 if(sameLayer){n.w=old.w;n.h=old.h;n.d=old.d}
 else{try{const L=LAYER(n.kind);
  if(L==='b'&&n.kind!=='appliance'){n.h=Math.min(Math.max(n.h||85,STD.baseH[0]),STD.baseH[1]);n.d=Math.min(Math.max(n.d||60,STD.baseD[0]),STD.baseD[1])}
  else if(L==='w'){n.d=Math.min(Math.max(n.d||STD.wallDdef,STD.wallD[0]),STD.wallD[1]);if(STD.wallH.indexOf(Math.round(n.h))<0)n.h=stdNearest(n.h||60,STD.wallH)}
  if(n.w&&STD.widths.indexOf(Math.round(n.w))<0)n.w=stdNearest(n.w,STD.widths)}catch(e){}}
 S.units[i]=n;
 const wasIsl=old.kind==='island',isIsl=n.kind==='island';
 if(isIsl&&!wasIsl){n.rot=0;n.x=S.room.w/2;n.y=S.room.d/2}
 else if(!isIsl&&wasIsl){
  n.rot=0;let placed=false;
  ['A','C','D','B'].forEach(function(w){
   if(placed)return;
   const L=wallLen(w);const occ=others(n,w).map(function(o){return [along(o),along(o)+o.w]}).sort(function(p1,q1){return p1[0]-q1[0]});
   let st=0;
   for(let j=0;j<occ.length;j++){const a0=occ[j][0],a1=occ[j][1];if(a0>=st+n.w-0.5)break;if(a1>st)st=a1}
   if(st+n.w<=L+0.5){setAlong(n,w,st);placed=true}
  });
  if(!placed){n.x=S.room.w/2;n.y=S.room.d/2}
 }
 try{if(n.kind!=='island'){const w=wallOf(n),L=wallLen(w),a=along(n);if(a+n.w>L)setAlong(n,w,Math.max(0,L-n.w))}}catch(e){}
 sel=n.id;save();refresh();
 return n;
}
function shapeTitle(c){try{return c.lay?('شكل '+(c.code||'')+' — '+clabel(c)):clabel(c)}catch(e){return ''}}
function repAsk(k){
 const d=CAT.find(function(c){return c.k===k});
 if(!d)return;
 const u=find(sel);
 if(!u){toast('اختار الوحدة اللي عايز تستبدلها من الـ3D الأول');return}
 if(!kdLibOn('units')){showLibs('units');return}
 const same=(function(){try{return LAYER(d.kind)===LAYER(u.kind)}catch(e){return false}})();
 modal(head('استبدال وحدة')+
  '<p style="font-size:13.5px;line-height:1.8;margin:0 0 8px">هتستبدل <b>وحدة #'+num(u)+' · '+unitLabel(u)+' · '+u.w+'×'+u.d+'×'+u.h+' سم</b><br>بـ <b>'+shapeTitle(d)+'</b>.</p>'+
  '<p style="font-size:12.5px;color:#4a453a;line-height:1.8;margin:0 0 8px">'+(same
    ? 'هتفضل في نفس المكان بالظبط، ونفس المقاس '+u.w+'×'+u.h+' سم، ونفس اللون اللي انت مختاره.'
    : 'هتفضل في نفس المكان بالظبط، لكن المقاس هيبقى مقاس الشكل الجديد '+d.w+'×'+d.h+' سم لأن النوع مختلف. اللون بيفضل زي ما هو.')+'</p>'+
  '<p style="font-size:12px;color:#6b6455;margin:0">مش عاجبك؟ زرار «تراجع» بيرجّعها زي ما كانت.</p>',
  [{t:'استبدل',c:'y',f:function(){const nm=unitLabel(u);const n=replaceUnit(d);try{closeM()}catch(e){}
    if(n)toast('اتستبدلت وحدة #'+num(n)+' بـ «'+shapeTitle(d)+'» · نفس المكان · «تراجع» لو مش عايزها',3200);
    try{focusUnit(n)}catch(err){}}},
   {t:'إلغاء',f:function(){try{closeM()}catch(e){}}}]);
 noChart();
}
window.__rep=function(k){try{repAsk(k);return 'ok'}catch(e){return 'ERR '+e.message}};
window.__repNow=function(k){try{const d=CAT.find(function(c){return c.k===k});const n=replaceUnit(d);return n?JSON.stringify({id:n.id,kind:n.kind,w:n.w,h:n.h,d:n.d,x:n.x,y:n.y,col:n.col}):'null'}catch(e){return 'ERR '+e.message}};
/* ---------- تنضيف الرصّة الافتراضية: زوايا وممرات ومسافات ---------- */
function tidyDefault(){
 const R=S.room;
 for(let pass=0;pass<4;pass++){
  let moved=false;
  for(let i=0;i<S.units.length;i++)for(let j=i+1;j<S.units.length;j++){
   const a=S.units[i],b=S.units[j];
   if(!a||!b||a.hid||b.hid)continue;
   const A=uBox(a),B=uBox(b);
   const ox=Math.min(A.x1,B.x1)-Math.max(A.x0,B.x0),oy=Math.min(A.y1,B.y1)-Math.max(A.y0,B.y0);
   if(ox<=2||oy<=2)continue;
   const wa=wallOf(a),wb=wallOf(b);
   let mv=b,ot=a;
   if(a.kind==='island'&&b.kind!=='island'){mv=b;ot=a}
   else if(b.kind==='island'&&a.kind!=='island'){mv=a;ot=b}
   else if((wa==='A'||wa==='B')&&(wb==='C'||wb==='D')){mv=b;ot=a}
   else if((wb==='A'||wb==='B')&&(wa==='C'||wa==='D')){mv=a;ot=b}
   if(mv.kind==='island')continue;
   const w=wallOf(mv),L=wallLen(w),O=uBox(ot);
   const need=Math.ceil((w==='A'||w==='B')?ox:oy)+2;
   const na=along(mv);
   let done=false;
   const cands=[na+need,na-need];
   for(let k=0;k<cands.length;k++){
    const c=cands[k];
    if(c<0||c+mv.w>L)continue;
    setAlong(mv,w,c);
    const M=uBox(mv);
    const ox2=Math.min(M.x1,O.x1)-Math.max(M.x0,O.x0),oy2=Math.min(M.y1,O.y1)-Math.max(M.y0,O.y0);
    if(ox2<=2||oy2<=2){done=true;break}
   }
   if(!done)setAlong(mv,w,na);
   if(done)moved=true;
  }
  if(!moved)break;
 }
 S.units.forEach(function(u){
  if(u.hid||u.kind!=='hob')return;
  const w=wallOf(u),L=wallLen(w),a0=along(u),a1=a0+u.w;
  let left=a0,right=L-a1;
  S.units.forEach(function(o){
   if(o===u||o.hid||wallOf(o)!==w)return;
   const b0=along(o),b1=b0+o.w;
   if(b1<=a0+1)left=Math.min(left,a0-b1);
   if(b0>=a1-1)right=Math.min(right,b0-a1);
  });
  if(left<15||right<15){
   let na;
   if(right>=left)na=Math.max(0,Math.min(L-u.w,a0+(15-left)));
   else na=Math.max(0,Math.min(L-u.w,a0-(15-right)));
   setAlong(u,w,Math.round(na));
  }
 });
 S.units.forEach(function(u){
  if(u.hid||u.kind!=='island')return;
  const U0=uBox(u);let top=0,bot=R.d;
  S.units.forEach(function(o){
   if(o===u||o.hid||o.kind==='island')return;
   const b=uBox(o);
   const xo=Math.min(b.x1,U0.x1)-Math.max(b.x0,U0.x0);
   if(xo<=2)return;
   if(b.y1<=U0.y0+1)top=Math.max(top,b.y1);
   if(b.y0>=U0.y1-1)bot=Math.min(bot,b.y0);
  });
  const free=bot-top;
  if(free>u.d){u.y=Math.round(top+(free-u.d)/2+u.d/2)}
  const U1=uBox(u);let lf=0,rt=R.w;
  S.units.forEach(function(o){
   if(o===u||o.hid||o.kind==='island')return;
   const b=uBox(o);
   const yo=Math.min(b.y1,U1.y1)-Math.max(b.y0,U1.y0);
   if(yo<=2)return;
   if(b.x1<=U1.x0+1)lf=Math.max(lf,b.x1);
   if(b.x0>=U1.x1-1)rt=Math.min(rt,b.x0);
  });
  const fx=rt-lf;
  if(fx>u.w){u.x=Math.round(lf+(fx-u.w)/2+u.w/2)}
 });
}
window.__tidy=function(){try{tidyDefault();return JSON.stringify(warnList().map(function(x){return x.t}))}catch(e){return 'ERR '+e.message}};

function build(tplName){
 snap();S.units=[];sel=0;const g=k=>CAT.find(c=>c.k===k);
 const add=(k,w)=>addUnit(g(k),w);
 if(tplName==='straight'){['fr70','dr60','sk120','b60','hb60','b80'].forEach(k=>add(k,'A'));['w60','w80','hd60','w60'].forEach(k=>add(k,'A'));add('wn120','A')}
 if(tplName==='L'){['t60','dr60','sk120','hb60','b60'].forEach(k=>add(k,'A'));['w60','wg60','hd60','w60'].forEach(k=>add(k,'A'));['b60','dr60','b80','fr70'].forEach(k=>add(k,'C'));['w60','w60'].forEach(k=>add(k,'C'))}
 if(tplName==='U'){['b60','dr60','sk120','hb60','b60'].forEach(k=>add(k,'A'));['w60','w80','hd60','w80'].forEach(k=>add(k,'A'));['fr70','b60','dr60','b60'].forEach(k=>add(k,'C'));['b60','dr60','b80'].forEach(k=>add(k,'D'));['w60','w60'].forEach(k=>add(k,'C'))}
 if(tplName==='luxe'){S.front='#A29684';S.counter='#EFEDE6';S.handle='bar';S.floor='#A9A59B';S.real=false;['fr90','dr60','sk120','hb60'].forEach(k=>add(k,'A'));['w60','w60','hd60','w60'].forEach(k=>add(k,'A'));['ov60','b60','dr60','b80'].forEach(k=>add(k,'C'));['w60','w60'].forEach(k=>add(k,'C'));add('is180');S.units.forEach(u=>{if(LAYER(u.kind)!=='o')u.col='#8C8172'})}
 if(tplName==='island'){['ov60','dr60','sk120','hb60','b60'].forEach(k=>add(k,'A'));['w60','w80','hd60','w60'].forEach(k=>add(k,'A'));add('fr70','C');add('is120')}
 /* ارتفاعات الأجهزة في التمبليت من قايمة الأجهزة نفسها، مش قيم قديمة (أيمن ٩ ديسمبر) */
 S.units.forEach(function(u){
  if(u.kind==='fridge'){const a=(typeof APPL!=='undefined'?APPL:[]).filter(function(x){return x.k==='ap_fridge'})[0];if(a){u.h=a.h;u.d=a.d}}
  if(u.kind==='hood'){const a=(typeof APPL!=='undefined'?APPL:[]).filter(function(x){return x.k==='ap_hood60'})[0];if(a){u.h=a.h;u.d=a.d;if(!u.e)u.e=150}}
 });
 sel=0;
}

function placeAt(u,wall,extra){
 const L=wallLen(wall);
 let occ=others(u,wall).map(o=>[along(o),along(o)+o.w]);
 if(extra)occ=occ.concat(extra);
 occ.sort((a,b)=>a[0]-b[0]);
 let s=0;
 for(const seg of occ){if(seg[0]>=s+u.w-0.5)break;if(seg[1]>s)s=seg[1]}
 if(s+u.w<=L+0.5){setAlong(u,wall,s);return true}
 return false
}
function relayout(tplName){
 snap();S.dims=1;
 const keep=S.units.filter(u=>u.kind==='appliance'||u.usr);
 let cabs=S.units.filter(u=>u.kind!=='appliance'&&u.kind!=='window'&&!u.usr);
 S.units=keep.slice();sel=0;
 const wallsFor=u=>{
  if(tplName==='straight')return ['A'];
  if(tplName==='L')return ['A','C'];
  if(tplName==='U')return ['A','D','C'];
  return ['A','C','D']};
 if(tplName!==''){
  if(!cabs.length){
   const g=k=>CAT.find(c=>c.k===k);
   const list=tplName==='straight'?['fr70','dr60','sk120','b60','hb60','b80','w60','w80','hd60','w60']:
    tplName==='L'?['t60','dr60','sk120','hb60','b60','w60','wg60','hd60','w60','b60','dr60','b80','fr70','w60']:
    tplName==='U'?['b60','dr60','sk120','hb60','b60','w60','w80','hd60','w80','fr70','b60','dr60','b60','b60','dr60','b80','w60','w60']:
    ['ov60','dr60','sk120','hb60','b60','w60','w80','hd60','w60','fr70'];
   list.forEach(k=>{const d=g(k);if(!d)return;const u=Object.assign({},d,{id:S.nid++,e:d.e||0,rot:0,x:0,y:0,hid:0,col:null});u.cat=d.c;delete u.c;cabs.push(u)});
  }
  /* ---- deterministic workshop order ---- */
  const walls=wallsFor({});
  const winWall=(S.win&&S.win.wall)||'',winA0=Math.max(0,+(S.win&&S.win.pos)||0),winA1=winA0+(+(S.win&&S.win.w)||0);
  const exFor=(u,w)=>(winWall&&w===winWall&&LAYER(u.kind)!=='b'&&u.kind!=='sink')?[[winA0,winA1]]:null;
  const put=(u,wall,want)=>{ if(want!=null&&placeAtPos(u,wall,want,exFor(u,wall)))return true; for(const w of walls){if(placeAt(u,w,exFor(u,w)))return true} return false };
  const talls=cabs.filter(u=>u.kind==='tall');
  const sinks=cabs.filter(u=>u.kind==='sink');
  const hobs=cabs.filter(u=>u.kind==='hob');
  const hoods=cabs.filter(u=>u.kind==='hood');
  const rest=cabs.filter(u=>!['tall','sink','hob','hood','island'].includes(u.kind)).sort((a,b)=>b.w-a.w);
  const isl=cabs.filter(u=>u.kind==='island');
  let dropped=0;
  talls.forEach(u=>{if(!put(u))dropped++;else S.units.push(u)});
  let hobWall=null,hobAt=null;
  sinks.forEach(u=>{
   const ww=(S.win&&S.win.wall)||'';
   const canW=ww&&walls.indexOf(ww)>=0;
   const wall=canW?ww:walls[0];
   const want=canW?Math.max(0,(+S.win.pos||0)+(+S.win.w||0)/2-u.w/2):Math.max(0,(wallLen(wall)-u.w)/2);
   if(put(u,wall,want))S.units.push(u);else dropped++;
  });
  hobs.forEach(u=>{
   const wall=(S.win&&S.win.wall&&walls.indexOf(S.win.wall)>=0)?S.win.wall:walls[0];
   const sink=S.units.find(x=>x.kind==='sink'&&wallOf(x)===wall);
   let want=Math.max(0,wallLen(wall)-u.w);           // far end of the wall
   if(sink){const sa=along(sink);want=Math.min(wallLen(wall)-u.w,sa+sink.w+60)}
   if(put(u,wall,want)){S.units.push(u);hobWall=wallOf(u);hobAt=along(u)}else dropped++;
  });
  hoods.forEach(u=>{
   const wall=hobWall||walls[0];
   const want=hobAt!=null?hobAt:Math.max(0,(wallLen(wall)-u.w)/2);
   if(put(u,wall,want))S.units.push(u);else dropped++;
  });
  rest.forEach(u=>{ if(put(u))S.units.push(u); else dropped++ });
  isl.forEach(u=>{u.x=S.room.w/2;u.y=S.room.d/2;S.units.push(u)});
  if(dropped>0)setTimeout(()=>{try{toast('الغرفة مش كفاية، '+dropped+' وحدة مش دخلت. قلل عدد الوحدات أو كبّر مقاس الأوضة',5200)}catch(e){}},300);
  if(tplName==='island'&&!S.units.some(u=>u.kind==='island')){
   const d=CAT.find(c=>c.k==='is120');
   if(d){const u=Object.assign({},d,{id:S.nid++,e:0,rot:0,x:S.room.w/2,y:S.room.d/2,hid:0,col:null});u.cat=d.c;delete u.c;S.units.push(u)}}
 }
 save();
 if(view==='2d')render2();else{build3();frame3();render3()}
 renderDock(true);
}

/* ---------- 2D ---------- */
/* ===== إحساس التحريك واللف والتكبير: كل الأرقام في مكان واحد ===== */
const FEEL={drag2:1,drag3:1,orbitX:0.0055,orbitY:0.0048,pinch:1,th2:3,th3:1.5,near:14,wheel:0.92,smooth:0.6};
try{const _f=JSON.parse(localStorage.getItem('kdFeel')||'{}');Object.keys(_f).forEach(function(k){if(k in FEEL&&isFinite(_f[k]))FEEL[k]=+_f[k]})}catch(e){}
window.__feel=function(k,v){if(v==null)return JSON.parse(JSON.stringify(FEEL));if(!(k in FEEL))return null;FEEL[k]=+v;try{localStorage.setItem('kdFeel',JSON.stringify(FEEL))}catch(e){}return FEEL[k]};
const c2=$('c2'),g2=c2.getContext('2d');let V={s:1,ox:0,oy:0},drag=null,VS0=1,panD=null,_lastTap=0,pinch=null;
try{window.__v2=function(){return {s:V.s,ox:V.ox,oy:V.oy}}}catch(e){}
function size(cv){const r=cv.parentNode.getBoundingClientRect();const dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);return{w:r.width,h:r.height,dpr}}
function vband(){try{if(window.innerWidth>=720)return null;var dk=document.getElementById('dock');var hd=document.querySelector('header');var top=hd?Math.round(hd.getBoundingClientRect().bottom):0;var st=document.getElementById('steps');if(st&&getComputedStyle(st).position==='fixed'){var sr=st.getBoundingClientRect();if(sr.top>60&&sr.top<400)top=Math.round(sr.bottom)+6;}var dr=dk?dk.getBoundingClientRect():null;var dkTop=(dr&&dr.top>60&&dr.top<window.innerHeight-60)?Math.round(dr.top):window.innerHeight;var vs=document.getElementById('vsw');var vr=(vs&&getComputedStyle(vs).display!=='none')?vs.getBoundingClientRect():null;var bot=(vr&&vr.top>140&&vr.top<dkTop)?Math.round(vr.top)-34:dkTop;if(bot-top<160)return null;return {top:top,h:bot-top}}catch(e){return null}}
function fit2(w,h){const R=S.room,m=14,rp=62;const vb=vband();const H=vb?vb.h-46:h;const TOP=vb?vb.top:0;VS0=Math.min((w-m*2-rp)/R.w,(H-m*2-16)/R.d);if(!V.user){V.s=VS0;V.ox=(w-rp-R.w*VS0)/2;V.oy=TOP+(H-R.d*VS0)/2-4}}
function vLim(){const z=size(c2);return{min:VS0*0.9,max:VS0*4,w:z.w,h:z.h}}
function clampV(){const L=vLim(),R=S.room;const rw=R.w*V.s,rh=R.d*V.s;if(rw<=L.w)V.ox=(L.w-rw)/2;else V.ox=Math.min(20,Math.max(L.w-rw-20,V.ox));const vb=vband();const TOP=vb?vb.top+16:20;const BOT=vb?(vb.top+vb.h-46-8):L.h;if(rh<=(BOT-TOP))V.oy=Math.round(TOP+((BOT-TOP)-rh)/2);else V.oy=Math.min(TOP,Math.max(BOT-rh,V.oy));}
function zoomAt(f,px,py){const L=vLim();let ns=Math.max(L.min,Math.min(L.max,V.s*f));if(Math.abs(ns-V.s)<0.0005)return;const k=ns/V.s;V.ox=px-(px-V.ox)*k;V.oy=py-(py-V.oy)*k;V.s=ns;V.user=true;clampV();render2()}
function vFit(){V.user=false;render2()}
window.__vfit=vFit;window.__band=function(){var b=vband();var pb=document.getElementById('pbar');var r=pb?pb.getBoundingClientRect():null;return JSON.stringify({band:b,VS0:+VS0.toFixed(3),V:{s:+V.s.toFixed(3),oy:Math.round(V.oy),ox:Math.round(V.ox)},pbar:r?[Math.round(r.top),Math.round(r.bottom)]:null})};window.__panProbe=function(){return JSON.stringify({panD:panD?{m:panD.moved}:null,V:{s:+V.s.toFixed(3),ox:Math.round(V.ox),oy:Math.round(V.oy)}})};window.__selProbe=function(){return String(sel)};window.__vzoom=function(f){const z=size(c2);zoomAt(f,z.w/2,z.h/2);return {s:+V.s.toFixed(3),base:+VS0.toFixed(3),ox:Math.round(V.ox),oy:Math.round(V.oy)}};
window.__vpan=function(dx,dy){V.ox+=dx;V.oy+=dy;clampV();render2();return {ox:Math.round(V.ox),oy:Math.round(V.oy)}};
function lum(hex){const n=parseInt(hex.replace('#',''),16);return (0.299*((n>>16)&255)+0.587*((n>>8)&255)+0.114*(n&255))/255}
function shade(hex,f){const n=parseInt(hex.slice(1),16);const r=Math.min(255,Math.round(((n>>16)&255)*f)),g=Math.min(255,Math.round(((n>>8)&255)*f)),b=Math.min(255,Math.round((n&255)*f));return 'rgb('+r+','+g+','+b+')'}
const LORD={b:0,w:1,o:2};
function draw2D(ctx,w,h,opt){
 opt=opt||{};const R=S.room;
 ctx.clearRect(0,0,w,h);ctx.fillStyle=opt.bg||'#f1eee5';ctx.fillRect(0,0,w,h);
 ctx.save();ctx.translate(V.ox,V.oy);ctx.scale(V.s,V.s);
 ctx.fillStyle=opt.bg?'#fff':'#ffffff';ctx.fillRect(0,0,R.w,R.d);
 ctx.strokeStyle=opt.bg?'#eee8d8':'#e6e0ce';ctx.lineWidth=1/V.s;for(let x=50;x<R.w;x+=50){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,R.d);ctx.stroke()}for(let y=50;y<R.d;y+=50){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(R.w,y);ctx.stroke()}
 const _tags=[],_pend=[];
 const order=S.units.slice().sort((a,b)=>LORD[LAYER(a.kind)]-LORD[LAYER(b.kind)]);
 order.forEach(u=>{const f=foot(u),col=u.col||S.front,C3=col3(u);
  const isW=LAYER(u.kind)==='w',isO=LAYER(u.kind)==='o';
  ctx.save();
  if(u.hid)ctx.globalAlpha=0.3;
  if(isO){ctx.fillStyle='#cfe6f2';ctx.strokeStyle='#8a9096'}
  else if(u.kind==='fridge'){ctx.fillStyle='#c9ccd0';ctx.strokeStyle='#777'}
  else{ctx.fillStyle=isW?'#fff':C3.d;ctx.strokeStyle=isW?shade(C3.c,0.7):shade(C3.c,0.55)}
  ctx.globalAlpha=isW?0.75:1;ctx.lineWidth=(u.id===sel?3:1.4)/V.s;
  ctx.beginPath();ctx.rect(f.x0,f.y0,f.x1-f.x0,f.y1-f.y0);ctx.fill();
  if(isW){ctx.setLineDash([5/V.s,3/V.s])}
  ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1;
  if(!isO&&u.kind!=='fridge'){const _r=((u.rot%360)+360)%360;const t2=Math.min(Math.max(34,(f.y1-f.y0)*0.34),(f.y1-f.y0)*0.46),t3=Math.min(Math.max(34,(f.x1-f.x0)*0.34),(f.x1-f.x0)*0.46);ctx.fillStyle=shade(C3.c,0.9);ctx.globalAlpha=isW?0.85:1;
   if(_r===0)ctx.fillRect(f.x0,f.y1-t2,f.x1-f.x0,t2);else if(_r===180)ctx.fillRect(f.x0,f.y0,f.x1-f.x0,t2);
   else if(_r===90)ctx.fillRect(f.x1-t3,f.y0,t3,f.y1-f.y0);else ctx.fillRect(f.x0,f.y0,t3,f.y1-f.y0);ctx.globalAlpha=1}
  const r=((u.rot%360)+360)%360;ctx.strokeStyle='#555';ctx.lineWidth=2/V.s;ctx.beginPath();
  if(!isO){if(r===0){ctx.moveTo(f.x0+3,f.y1-3);ctx.lineTo(f.x1-3,f.y1-3)}else if(r===180){ctx.moveTo(f.x0+3,f.y0+3);ctx.lineTo(f.x1-3,f.y0+3)}else if(r===90){ctx.moveTo(f.x1-3,f.y0+3);ctx.lineTo(f.x1-3,f.y1-3)}else{ctx.moveTo(f.x0+3,f.y0+3);ctx.lineTo(f.x0+3,f.y1-3)}}
  ctx.stroke();
  if(u.id===sel){ctx.strokeStyle='#f5c21b';ctx.lineWidth=4/V.s;ctx.strokeRect(f.x0,f.y0,f.x1-f.x0,f.y1-f.y0)}
  ctx.restore();
  _pend.push({u:u,f:f,isW:isW,isO:isO,C3:C3});
 });
 const sc=V.s;
 /* كل الأرقام بتترسم بعد كل الوحدات، عشان مفيش وحدة تغطي رقم وحدة تانية */
 const _placed=[];
 /* الوحدات العلوية بتاخد مكانها الأول، والسفلية بتتحرك لو الرقم ركب على رقم فوقها */
 _pend.sort(function(a,b){return (LORD[LAYER(b.u.kind)]||0)-(LORD[LAYER(a.u.kind)]||0)});
 _pend.forEach(function(P){
  const u=P.u,f=P.f,isW=P.isW,isO=P.isO,C3=P.C3;
  try{
   const _r0=((u.rot%360)+360)%360;
   let _ax0=f.x0,_ax1=f.x1,_ay0=f.y0,_ay1=f.y1;
   if(!isO&&u.kind!=='fridge'&&!isW){
    /* الوحدات السفلية: الرقم في شريط السطح الأمامي لأنه الجزء الظاهر منها تحت الوحدات العلوية */
    const _t2=Math.min(Math.max(34,(f.y1-f.y0)*0.34),(f.y1-f.y0)*0.46),_t3=Math.min(Math.max(34,(f.x1-f.x0)*0.34),(f.x1-f.x0)*0.46);
    if(_r0===0)_ay0=f.y1-_t2;else if(_r0===180)_ay1=f.y0+_t2;else if(_r0===90)_ax0=f.x1-_t3;else _ax1=f.x0+_t3;
   }
   /* لو الشريط الظاهر ضيق أوي للكتابة، نستخدم مساحة الوحدة كلها بدل ما الرقم يطلع برّه */
   if((_ax1-_ax0)*sc<26||(_ay1-_ay0)*sc<20){_ax0=f.x0;_ax1=f.x1;_ay0=f.y0;_ay1=f.y1}
   const _bw=(_ax1-_ax0)*sc,_bh=(_ay1-_ay0)*sc,_cx=(_ax0+_ax1)/2,_cy=(_ay0+_ay1)/2;
   const _inStrip=(!isO&&u.kind!=='fridge'&&!isW);
   const _fill=_inStrip?'#eceae2':(isO?'#cfe6f2':(u.kind==='fridge'?'#c9ccd0':(isW?'#ffffff':C3.d)));
   const _cc=lum(_fill)>0.55?'#15130f':'#ffffff';
   const _halo=lum(_fill)>0.55?'rgba(255,255,255,0.92)':'rgba(21,19,15,0.62)';
   const _lab=function(txt,x2,y2){ctx.lineWidth=2.6/sc;ctx.strokeStyle=_halo;ctx.lineJoin='round';ctx.strokeText(txt,x2,y2);ctx.fillText(txt,x2,y2)};
   const _t1='#'+num(u),_t2=String(u.w),_one=_t1+' · '+u.w;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=_cc;
   const _fs=11*ZF;ctx.font='800 '+(_fs/sc)+'px Tahoma,Arial';
   const _w1=ctx.measureText(_t1).width*sc;
   ctx.font='600 '+(9.5*ZF/sc)+'px Tahoma,Arial';
   const _w2=ctx.measureText(_t2).width*sc;
   ctx.font='800 '+(9.5*ZF/sc)+'px Tahoma,Arial';
   const _w3=ctx.measureText(_one).width*sc;
   const _vert=(_r0===90||_r0===270);
   const _rx0=_ax0*sc+V.ox,_rx1=_ax1*sc+V.ox,_ry0=_ay0*sc+V.oy,_ry1=_ay1*sc+V.oy;
   const _free=function(r){for(let i=0;i<_placed.length;i++){const p=_placed[i];if(r.x0<p.x1+2&&r.x1>p.x0-2&&r.y0<p.y1+2&&r.y1>p.y0-2)return false}return true};
   const _place=function(wd,ht){
    if(wd>_rx1-_rx0+2||ht>_ry1-_ry0+2)return null;
    const baseX=Math.min(_rx1-wd/2,Math.max(_rx0+wd/2,_cx*sc+V.ox));
    const baseY=Math.min(_ry1-ht/2,Math.max(_ry0+ht/2,_cy*sc+V.oy));
    const cands=[[0,0],[0,-ht*0.8],[0,ht*0.8],[0,-ht*1.5],[0,ht*1.5],[-wd*0.22,0],[wd*0.22,0],[0,-ht*2.2],[0,ht*2.2]];
    for(let i=0;i<cands.length;i++){
     let px=baseX+cands[i][0],py=baseY+cands[i][1];
     px=Math.min(_rx1-wd/2,Math.max(_rx0+wd/2,px));
     py=Math.min(_ry1-ht/2,Math.max(_ry0+ht/2,py));
     const r={x0:px-wd/2,x1:px+wd/2,y0:py-ht/2,y1:py+ht/2};
     if(_free(r))return {x:(px-V.ox)/sc,y:(py-V.oy)/sc,r:r};
    }
    return null;
   };
   /* الترتيب: سطرين، سطرين أصغر، سطر واحد، سطر واحد أصغر، ولو رأسية نجرب النص المتدور، وأخيرًا رقم بره الوحدة */
   const _st=[{k:'two',s:1},{k:'two',s:0.78},{k:'one',s:1},{k:'one',s:0.78},{k:'num',s:1},{k:'num',s:0.82},{k:'num',s:0.66}];
   let _done=false;
   for(let i=0;i<_st.length&&!_done;i++){
    const st=_st[i],fs2=_fs*st.s,fs3=9.5*ZF*st.s;
    const wd=(st.k==='two'?Math.max(_w1,_w2)*st.s:(st.k==='num'?_w1*st.s:_w3*st.s))+(st.k==='num'?3:8), ht=(st.k==='two'?2.05*fs2:(st.k==='num'?1.3*fs2:1.5*fs3));
    const p=_place(wd,ht);
    if(!p)continue;
    _placed.push(p.r);
    if(st.k==='two'){
     ctx.font='800 '+(fs2/sc)+'px Tahoma,Arial';_lab(_t1,p.x,p.y-0.55*fs2/sc);
     ctx.font='600 '+(fs3/sc)+'px Tahoma,Arial';_lab(_t2,p.x,p.y+0.55*fs2/sc);
     if(ZF<1.5&&_bw>112&&_bh>44){const nm=uname(u);ctx.font='600 '+(7.5*ZF/sc)+'px Tahoma,Arial';if(ctx.measureText(nm).width*sc<_bw*0.92)_lab(nm,p.x,p.y+1.55*fs2/sc)}
    }else if(st.k==='num'){
     /* زوم صغير: الرقم بس، من غير العرض، عشان يبان جوه الوحدة */
     ctx.font='800 '+(fs2/sc)+'px Tahoma,Arial';_lab(_t1,p.x,p.y);
    }else{
     ctx.font='800 '+(fs3/sc)+'px Tahoma,Arial';_lab(_one,p.x,p.y);
    }
    _done=true;
   }
   if(!_done&&_vert){
    for(let i=0;i<2&&!_done;i++){
     const s2=i?0.78:1,fs3=9.5*ZF*s2,wd=1.5*fs3,ht=_w3*s2+8;
     const p=_place(wd,ht);
     if(!p)continue;
     _placed.push(p.r);
     ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-Math.PI/2);ctx.font='800 '+(fs3/sc)+'px Tahoma,Arial';_lab(_one,0,0);ctx.restore();
     _done=true;
    }
   }
   if(!_done)_tags.push(u);
  }catch(e){}
 });
 if(_tags.length){
  try{
   const _cm=1/sc;
   const grp={};
   _tags.forEach(function(u){const wl=(u.kind==='island')?'I':wallOf(u);(grp[wl]=grp[wl]||[]).push(u)});
   Object.keys(grp).forEach(function(wl){
    const arr=grp[wl].slice().sort(function(a,b){const fa=foot(a),fb=foot(b);
     const aa=(wl==='A'||wl==='C')?fa.x0:fa.y0, bb=(wl==='A'||wl==='C')?fb.x0:fb.y0;return aa-bb});
    let prev=null;
    arr.forEach(function(u){
     const f2=foot(u);
     const t1='#'+num(u);
     ctx.font='800 '+(9*ZF/sc)+'px Tahoma,Arial';
     const tw=ctx.measureText(t1).width*sc, th=11*ZF;
     let cx=(f2.x0+f2.x1)/2, cy=(f2.y0+f2.y1)/2, placed=false;
     for(let k=0;k<7&&!placed;k++){
      const o=(12+k*11)*_cm;
      cx=(f2.x0+f2.x1)/2;cy=(f2.y0+f2.y1)/2;
      /* الرقم بره الوحدة لكن جوه الأوضة، مش على الحيطة ولا على مقاس الأوضة */
      if(wl==='A')cy=f2.y1+o;else if(wl==='C')cy=f2.y0-o;else if(wl==='D')cx=f2.x1+o;else if(wl==='B')cx=f2.x0-o;else cy=f2.y1+o;
      const bx0=cx*sc+V.ox-tw/2-5,bx1=cx*sc+V.ox+tw/2+5,by0=cy*sc+V.oy-th/2-3,by1=cy*sc+V.oy+th/2+3;
      if(!prev||!(bx0<prev.x1&&bx1>prev.x0&&by0<prev.y1&&by1>prev.y0)){prev={x0:bx0,x1:bx1,y0:by0,y1:by1};placed=true}
     }
     const hw=(tw/2+5)*_cm,hh=(th/2+3)*_cm;
     const minX=(4-V.ox)*_cm,maxX=(w-4-V.ox)*_cm,minY=(4-V.oy)*_cm,maxY=(h-4-V.oy)*_cm;
     cx=Math.max(minX+hw,Math.min(maxX-hw,cx));cy=Math.max(minY+hh,Math.min(maxY-hh,cy));
     const ex=Math.max(f2.x0,Math.min(f2.x1,cx)),ey=Math.max(f2.y0,Math.min(f2.y1,cy));
     ctx.strokeStyle='#8a8577';ctx.lineWidth=1/sc;ctx.beginPath();ctx.moveTo(ex,ey);ctx.lineTo(cx,cy);ctx.stroke();
     const pw=tw/sc+10*_cm,ph=th/sc+6*_cm;
     ctx.fillStyle='#15130f';
     ctx.beginPath();
     if(ctx.roundRect)ctx.roundRect(cx-pw/2,cy-ph/2,pw,ph,3*_cm);else ctx.rect(cx-pw/2,cy-ph/2,pw,ph);
     ctx.fill();
     ctx.fillStyle='#f5c21b';ctx.font='800 '+(9*ZF/sc)+'px Tahoma,Arial';ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.fillText(t1,cx,cy);
    });
   });
  }catch(e){}
 }
 if(S.lights&&S.lights.length){
  S.lights.forEach(function(L,i){
   const cx=L.x,cy=L.y,rr=Math.max(9/V.s,7);
   ctx.save();
   const g=ctx.createRadialGradient(cx,cy,0,cx,cy,rr*2.6);
   g.addColorStop(0,'rgba(255,214,150,0.55)');g.addColorStop(1,'rgba(255,214,150,0)');
   ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,rr*2.6,0,6.3);ctx.fill();
   const on=(L.id===Lsel);
   ctx.fillStyle='#f5c21b';ctx.strokeStyle=on?'#ffffff':'#15130f';ctx.lineWidth=(on?3:1.6)/V.s;
   ctx.beginPath();ctx.arc(cx,cy,rr,0,6.3);ctx.fill();ctx.stroke();
   ctx.strokeStyle='#15130f';ctx.lineWidth=1.5/V.s;
   for(let k=0;k<8;k++){const a=k*Math.PI/4;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*rr*0.6,cy+Math.sin(a)*rr*0.6);ctx.lineTo(cx+Math.cos(a)*rr*1.15,cy+Math.sin(a)*rr*1.15);ctx.stroke()}
   ctx.fillStyle='#15130f';ctx.font='800 '+(8*ZF/V.s)+'px Tahoma,Arial';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText('L'+(i+1),cx,cy);
   ctx.restore();
  });
 }
 ctx.strokeStyle='#15130f';ctx.lineWidth=7/V.s;ctx.strokeRect(0,0,R.w,R.d);
 if(opt.bg){ctx.fillStyle='#15130f';ctx.font='800 '+(11*ZF/V.s)+'px Tahoma,Arial';ctx.textAlign='center';ctx.textBaseline='bottom';
  ctx.fillText(R.w+' سم',R.w/2,-12/V.s);ctx.save();ctx.translate(-14/V.s,R.d/2);ctx.rotate(-Math.PI/2);ctx.fillText(R.d+' سم',0,0);ctx.restore()}
 ctx.restore();
 if(!opt.bg){try{dimSides(ctx,w,h,R,V)}catch(e){}}
}
/* أبعاد الحيوط الأربعة على حواف الشاشة: بتفضل ظاهرة مهما عملت زوم أو سحب */
function dimSides(ctx,w,h,R,V){
 const x0=V.ox,x1=V.ox+R.w*V.s,y0=V.oy,y1=V.oy+R.d*V.s;
 const vx0=Math.max(8,x0),vx1=Math.min(w-8,x1),vy0=Math.max(8,y0),vy1=Math.min(h-8,y1);
 ctx.save();ctx.direction='ltr';ctx.font='800 11px Tahoma,Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=1;ctx.strokeStyle='#b6af9d';
 const lab=function(txt,x,y,rot){
  ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);
  const tw=ctx.measureText(txt).width;
  ctx.fillStyle='rgba(241,238,229,0.94)';ctx.fillRect(-tw/2-4,-8,tw+8,16);
  ctx.fillStyle='#4a453a';ctx.fillText(txt,0,0);ctx.restore();
 };
 const line=function(ax,ay,bx,by){ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.beginPath();ctx.moveTo(ax-3,ay-3);ctx.lineTo(ax+3,ay+3);ctx.moveTo(bx-3,by-3);ctx.lineTo(bx+3,by+3);ctx.stroke()};
 const ty=Math.max(16,Math.min(y0-16,h-40)),by=Math.min(h-16,Math.max(y1+16,40));
 if(Math.abs(ty-by)>18){
  line(vx0,ty,vx1,ty);lab(R.w+' سم',(vx0+vx1)/2,ty,0);
  line(vx0,by,vx1,by);lab(R.w+' سم',(vx0+vx1)/2,by,0);
 }
 const lx=Math.max(16,Math.min(x0-16,w-40)),rx=Math.min(w-16,Math.max(x1+16,40));
 if(Math.abs(lx-rx)>18){
  line(lx,vy0,lx,vy1);lab(R.d+' سم',lx,(vy0+vy1)/2,-Math.PI/2);
  line(rx,vy0,rx,vy1);lab(R.d+' سم',rx,(vy0+vy1)/2,-Math.PI/2);
 }
 ctx.restore();
}
function render2(){try{window.__f2=(window.__f2||0)+1}catch(e){}
if(view!=='2d'&&view!=='elev')return;const s=size(c2);const ctx=g2;ctx.setTransform(s.dpr,0,0,s.dpr,0,0);
if(view==='elev'){drawElev(ctx,s.w,s.h);try{gripUp()}catch(e){}return}
fit2(s.w,s.h);draw2D(ctx,s.w,s.h);try{drawPts(ctx)}catch(e){};try{gripUp()}catch(e){}}
/* ---------- elevation view (واجهة الحيطة) ---------- */
let ELG=null;
function elWall(){return S.elWall||'A'}
function commitDragMove(ids,starts){
 const _bl=strictViolation(ids);
 if(_bl){
  (ids||[]).forEach(function(id,i){const o=find(id);if(o&&starts&&starts[i]){o.x=starts[i].x;o.y=starts[i].y}});
  try{toast(_bl,3400)}catch(e){}
  try{render2()}catch(e){}
  try{mvBar()}catch(e){}
  return false;
 }
 (ids||[]).forEach(function(id){const o=find(id);if(o)snapPos(o)});
 save();refresh();mvBar();
 return true;
}
try{window.__commitDrag=function(ids,starts){try{return commitDragMove(ids,starts)}catch(e){return 'ERR '+e.message}}}catch(e){}
function strictViolation(ids){
 if(!S.strict)return null;
 const PT=S.pts||{};
 const ptXY=function(p){const R2=S.room,pos=Math.max(0,Math.min((p.wall==='A'||p.wall==='B')?R2.w:R2.d,+p.pos||0));
  if(p.wall==='A')return {x:pos,y:0};if(p.wall==='B')return {x:pos,y:R2.d};if(p.wall==='C')return {x:0,y:pos};return {x:R2.w,y:pos}};
 const rules=[['water',['sink'],'الحوض','مدخل المياه'],['drain',['sink'],'الحوض','مدخل الصرف'],['elec',['hob','oven'],'البوتاجاز','مدخل الكهرباء']];
 let msg=null;
 (ids||[]).forEach(function(id){
  const u=find(id);if(!u||msg)return;
  const k=String(u.kind||'').toLowerCase();
  rules.forEach(function(r){
   if(msg)return;
   if(!r[1].some(function(a2){return k.indexOf(a2)>=0}))return;
   const p=PT[r[0]];if(!p||!p.wall)return;
   const P2=ptXY(p),b=uBox(u);
   const d2=Math.hypot((b.x0+b.x1)/2-P2.x,(b.y0+b.y1)/2-P2.y);
   if(d2>60)msg='ممنوع: '+r[2]+' لازم يبقى جنب '+r[3]+' (بعيد دلوقتي '+Math.round(d2)+' سم)';
  });
 });
 return msg;
}
window.__strictCheck=function(ids){try{return strictViolation(ids)}catch(e){return 'ERR '+e.message}};
try{window.__pts=function(){return JSON.parse(JSON.stringify(S.pts||{}))};window.__ubox=function(id){try{const u=find(id);return u?uBox(u):null}catch(e){return String(e)}};window.__st=function(){return !!S.strict}}catch(e){}
function drawPts(ctx){
 const P=S.pts;if(!P)return;
 const COL={water:'#1565c0',elec:'#e65100',drain:'#2e7d32'},LAB={water:'م',elec:'ك',drain:'ص'};
 ['water','elec','drain'].forEach(function(k){
  const p=P[k];if(!p||!p.wall)return;
  const R=S.room,pos=Math.max(0,Math.min((p.wall==='A'||p.wall==='B')?R.w:R.d,+p.pos||0));
  let cx,cy;
  if(p.wall==='A'){cx=pos;cy=0}
  else if(p.wall==='B'){cx=pos;cy=R.d}
  else if(p.wall==='C'){cx=0;cy=pos}
  else{cx=R.w;cy=pos}
  const x=V.ox+cx*V.s,y=V.oy+cy*V.s;
  ctx.save();
  ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.fillStyle=COL[k];ctx.fill();
  ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
  ctx.fillStyle='#fff';ctx.font='900 11px "Noto Sans Arabic",Tahoma,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(LAB[k],x,y+0.5);
  ctx.restore();
 });
}
function drawElev(ctx,w,h){
 const wall=elWall(),L=Math.max(60,wallLen(wall)||S.room.w),H=Math.max(120,S.room.h);
 const _fs=Math.max(1,w/690);
 const pad=24,bottom=48;
 const sc=Math.min((w-2*pad)/L,(h-pad-bottom)/H);
 const ox=(w-L*sc)/2, oy=Math.max(74,(h-H*sc)/2-20);
 ELG={ox:ox,oy:oy,sc:sc,L:L,H:H,wall:wall};
 ctx.fillStyle='#f1eee5';ctx.fillRect(0,0,w,h);
 ctx.fillStyle='#fbf9f3';ctx.fillRect(ox,oy,L*sc,H*sc);
 ctx.strokeStyle='#8a8474';ctx.lineWidth=1;ctx.strokeRect(ox,oy,L*sc,H*sc);
 ctx.strokeStyle='#f5c21b';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(ox,oy+H*sc);ctx.lineTo(ox+L*sc,oy+H*sc);ctx.stroke();
 S.units.forEach(function(u){
  if(u.hid||u.kind==='island')return;
  if(wallOf(u)!==wall)return;
  const a=along(u),uw=u.w,uh=u.h,ue=u.e||0;
  const x=ox+a*sc,y=oy+(H-ue-uh)*sc,ww=Math.max(2,uw*sc),hh=Math.max(2,uh*sc);
  const _E3=col3(u);
  /* الشاسيه: جسم الوحدة كامل */
  ctx.fillStyle=_E3.n;ctx.fillRect(x,y,ww,hh);
  const _nk=Math.max(1,Math.round(1.8*sc));ctx.fillStyle=_E3.c;ctx.fillRect(x+_nk,y+_nk,Math.max(1,ww-2*_nk),Math.max(1,hh-2*_nk));
  /* الضلفة: إطار الضلفة بلونها، جوّه حدود الشاسيه */
  const _rv=Math.max(2,Math.min(6,2.2*sc));
  const _dx=x+_rv,_dy=y+_rv,_dw=Math.max(1,ww-2*_rv),_dh=Math.max(1,hh-2*_rv);
  ctx.fillStyle=_E3.d;ctx.fillRect(_dx,_dy,_dw,_dh);
  /* الحشو: الوش اللي جوه إطار الضلفة */
  const _fb=Math.max(2,Math.min(_dw,_dh)*0.17);
  ctx.fillStyle=_E3.f;ctx.fillRect(_dx+_fb,_dy+_fb,Math.max(1,_dw-2*_fb),Math.max(1,_dh-2*_fb));
  ctx.strokeStyle=shade(_E3.d,0.55);ctx.lineWidth=1;ctx.strokeRect(_dx+_fb,_dy+_fb,Math.max(1,_dw-2*_fb),Math.max(1,_dh-2*_fb));
  if(u.sh>0){ctx.strokeStyle=_E3.s;ctx.lineWidth=Math.max(1.5,Math.min(3,1.2*sc));for(let _i=1;_i<=u.sh;_i++){const _yy=y+hh*_i/(u.sh+1);ctx.beginPath();ctx.moveTo(x+1,_yy);ctx.lineTo(x+Math.min(ww*0.4,22),_yy);ctx.moveTo(x+ww-1,_yy);ctx.lineTo(x+ww-Math.min(ww*0.4,22),_yy);ctx.stroke()}}
  ctx.fillStyle='rgba(21,19,15,0.10)';ctx.fillRect(x+ww-_rv,y,_rv,hh);
  ctx.strokeStyle=(u.id===sel)?'#f5c21b':'#15130f';ctx.lineWidth=(u.id===sel)?2.5:1;ctx.strokeRect(x,y,ww,hh);
  if(ww>26*_fs){
   ctx.fillStyle='#15130f';ctx.textAlign='center';
   ctx.font='bold '+(10*_fs)+'px system-ui';ctx.fillText('#'+num(u),x+ww/2,y+hh/2-2*_fs);
   ctx.font=''+(9*_fs)+'px system-ui';ctx.fillText(Math.round(uw)+'×'+Math.round(uh),x+ww/2,y+hh/2+10*_fs);
  }
 });
 const bx=ox,by=oy+H*sc+24,bl=100*sc;
 ctx.strokeStyle='#f5c21b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx+bl,by);
 ctx.moveTo(bx,by-5);ctx.lineTo(bx,by+5);ctx.moveTo(bx+bl,by-5);ctx.lineTo(bx+bl,by+5);ctx.stroke();
 ctx.fillStyle='#15130f';ctx.font=''+(10*_fs)+'px system-ui';ctx.textAlign='center';ctx.fillText('١٠٠ سم',bx+bl/2,by-9*_fs);
 ctx.textAlign='right';ctx.font='bold '+(12*_fs)+'px system-ui';ctx.fillStyle='#15130f';
 ctx.fillText('واجهة الحيطة '+(WALN[wall]||wall)+' · '+Math.round(L)+' × '+H+' سم',w-10,Math.max(80,oy-12));
 ctx.textAlign='left';ctx.font=''+(10*_fs)+'px system-ui';ctx.fillStyle='#6b6455';
 ctx.fillText('مقاسات حقيقية',10,Math.max(80,oy-12));
}
function hitElev(px,py){
 if(!ELG)return null;let best=null;
 S.units.forEach(function(u){if(u.hid||u.kind==='island')return;if(wallOf(u)!==ELG.wall)return;
  const a=along(u),x=ELG.ox+a*ELG.sc,y=ELG.oy+(ELG.H-(u.e||0)-u.h)*ELG.sc;
  const ww=u.w*ELG.sc,hh=u.h*ELG.sc;
  if(px>=x&&px<=x+ww&&py>=y&&py<=y+hh)best=u});
 return best;
}
function elBar(){
 let b=document.getElementById('elbar');
 if(!b){b=document.createElement('div');b.id='elbar';document.body.appendChild(b);
  b.style.cssText='position:fixed;top:150px;left:50%;transform:translateX(-50%);display:none;gap:6px;z-index:60;background:#ffffffe6;border:1px solid #2e2e22;border-radius:999px;padding:5px 7px';
  b.innerHTML=['A','B','C','D'].map(function(k){return '<button type="button" data-w="'+k+'" style="min-width:36px;height:30px;border-radius:999px;border:1px solid #dcd5c2;background:transparent;color:#4a453a;font-weight:800;font-size:12px">'+(WALN[k]||k)+'</button>'}).join('');
  b.addEventListener('click',function(e){const t=e.target.closest('button[data-w]');if(!t)return;
   S.elWall=t.dataset.w;try{save()}catch(_){}elBarUp();render2()});
 }
 return b;
}
function elBarUp(){const b=elBar();if(!b)return;b.style.display=(view==='elev')?'flex':'none';
 b.querySelectorAll('button[data-w]').forEach(function(x){const on=(x.dataset.w===elWall());
  x.style.background=on?'#f5c21b':'transparent';x.style.color=on?'#15130f':'#4a453a'})}
function gripEl(){
 let el=document.getElementById('grip');
 if(!el){el=document.createElement('div');el.id='grip';document.body.appendChild(el);
  el.style.cssText='position:fixed;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:14px;background:#f5c21b;border:2px solid #15130f;box-shadow:0 6px 16px #0005;z-index:300;display:none;align-items:center;justify-content:center;touch-action:none;cursor:grab;color:#15130f;font-size:22px;font-weight:900;line-height:1';
  el.textContent='\u283F';
  el.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();
   const u=find(sel);if(!u)return;el._st={x:e.clientX,y:e.clientY,ux:u.x,uy:u.y};try{el.setPointerCapture(e.pointerId)}catch(_){}
   el.style.background='#ffe27a'});
  el.addEventListener('pointermove',function(e){const st=el._st;if(!st)return;const u=find(sel);if(!u)return;
   fitUnit(u,st.ux+(e.clientX-st.x)/V.s,st.uy+(e.clientY-st.y)/V.s,false);render2();gripUp()});
  const end=function(){if(!el._st)return;el._st=null;el.style.background='#f5c21b';snap();save();refresh();gripUp();};
  el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
 }
 return el;
}
function gripUp(){
 const el=gripEl();const u=find(sel);
 if(!el)return;
 if(!u||view!=='2d'){el.style.display='none';return}
 const f=foot(u),r=c2.getBoundingClientRect();
 if(!r.width){el.style.display='none';return}
 el.style.display='flex';
 el.style.left=(r.left+V.ox+(f.x0+f.x1)/2*V.s)+'px';
 el.style.top=(r.top+V.oy+(f.y0+f.y1)/2*V.s)+'px';
}
function hit(px,py){const x=(px-V.ox)/V.s,y=(py-V.oy)/V.s;
 const arr=S.units.slice().sort((a,b)=>LORD[LAYER(b.kind)]-LORD[LAYER(a.kind)]);
 for(const u of arr){const f=foot(u);if(x>=f.x0&&x<=f.x1&&y>=f.y0&&y<=f.y1)return u}return null}
let Lsel=null,Ldrag=null;
function hitLight(px,py){
 if(!S.lights||!S.lights.length)return null;
 let best=null,bd=1e9;
 S.lights.forEach(function(L){const sx=V.ox+L.x*V.s,sy=V.oy+L.y*V.s;const d=Math.hypot(px-sx,py-sy);if(d<bd){bd=d;best=L}});
 return (best&&bd<=20)?best:null;
}
function lightEditor(){
 const L=(S.lights||[]).filter(function(x){return x.id===Lsel})[0];
 let el=document.getElementById('lted');
 if(!L){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='lted';document.body.appendChild(el)}
 el.style.cssText='position:fixed;left:8px;right:8px;bottom:96px;z-index:97;background:#fffffff2;border:1px solid #e0b100;border-radius:14px;padding:10px;color:#15130f;font-size:12px;box-shadow:0 10px 30px #0002';
 const ip='style="width:64px;background:#f7f5ee;color:#8a6a00;border:1px solid #dcd5c2;border-radius:8px;padding:7px;text-align:center;font-weight:800"';
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;margin-bottom:7px"><b style="color:#8a6a00;font-size:13px">'+lightName(L.t)+'</b>'+
  '<span style="flex:1"></span><button data-lt-close="1" style="background:#f4f1e8;color:#15130f;border:none;border-radius:9px;padding:7px 11px;font-size:12px">قفل</button></div>'+
  '<div style="display:flex;gap:6px;align-items:center;margin-bottom:7px"><span>س</span><input data-lt="x" type="number" '+ip+' value="'+L.x+'"><span>ص</span><input data-lt="y" type="number" '+ip+' value="'+L.y+'"><span>ارتفاع</span><input data-lt="h" type="number" '+ip+' value="'+L.h+'"></div>'+
  '<div style="display:flex;gap:8px;align-items:center;margin-bottom:7px"><span>الشدة</span><input data-lt="i" type="range" min="0.2" max="3" step="0.1" value="'+L.i+'" style="flex:1"><b style="color:#8a6a00;min-width:24px">'+L.i+'</b></div>'+
  '<div style="display:flex;gap:6px;flex-wrap:wrap"><button data-lt-k="2700" style="padding:7px 10px;border-radius:9px;border:1px solid '+(L.k<=3000?'#f5c21b':'#dcd5c2')+';background:'+(L.k<=3000?'#f5c21b':'#f4f1e8')+';color:'+(L.k<=3000?'#15130f':'#15130f')+'">دافي</button>'+
  '<button data-lt-k="4000" style="padding:7px 10px;border-radius:9px;border:1px solid '+((L.k>3000&&L.k<=4600)?'#f5c21b':'#dcd5c2')+';background:'+((L.k>3000&&L.k<=4600)?'#f5c21b':'#f4f1e8')+';color:'+((L.k>3000&&L.k<=4600)?'#15130f':'#15130f')+'">طبيعي</button>'+
  '<button data-lt-k="6000" style="padding:7px 10px;border-radius:9px;border:1px solid '+(L.k>4600?'#f5c21b':'#dcd5c2')+';background:'+(L.k>4600?'#f5c21b':'#f4f1e8')+';color:'+(L.k>4600?'#15130f':'#15130f')+'">بارد</button>'+
  '<span style="flex:1"></span><button data-lt-bind="1" style="padding:7px 10px;border-radius:9px;border:1px solid #dcd5c2;background:#f4f1e8;color:#15130f">اربط بالوحدة المحددة</button>'+
  '<button data-lt-del="1" style="padding:7px 10px;border-radius:9px;border:1px solid #e0b8b8;background:#fdeaea;color:#a33333">مسح</button></div>';
 const q2=function(k){return el.querySelector('[data-lt="'+k+'"]')};
 ['x','y','h'].forEach(function(k){const inp=q2(k);if(inp)inp.onchange=function(){const L2=(S.lights||[]).filter(function(z){return z.id===Lsel})[0];if(!L2)return;L2[k]=+this.value||0;save();refresh();render2();lightEditor()}});
 const ri=q2('i');if(ri){ri.oninput=function(){const L2=(S.lights||[]).filter(function(z){return z.id===Lsel})[0];if(!L2)return;L2.i=+this.value;const b=el.querySelector('b[style*="f5c21b;min-width"]');if(b)b.textContent=L2.i;save();refresh();lightEditor()}}
 el.querySelectorAll('[data-lt-k]').forEach(function(b){b.onclick=function(){const L2=(S.lights||[]).filter(function(z){return z.id===Lsel})[0];if(!L2)return;L2.k=+b.dataset.ltK;save();refresh();render2();lightEditor()}});
 const cl=el.querySelector('[data-lt-close]');if(cl)cl.onclick=function(){Lsel=null;el.remove();render2()};
 const dl=el.querySelector('[data-lt-del]');if(dl)dl.onclick=function(){snap();S.lights=S.lights.filter(function(z){return z.id!==Lsel});Lsel=null;save();refresh();render2();lightEditor();toast('اتمسحت الإضاءة')};
 const bd2=el.querySelector('[data-lt-bind]');if(bd2)bd2.onclick=function(){
  const u=find(sel);if(!u){toast('اختار وحدة الأول');return}
  const L2=(S.lights||[]).filter(function(z){return z.id===Lsel})[0];if(!L2)return;
  const f=foot(u);L2.x=Math.round((f.x0+f.x1)/2);L2.y=Math.round((f.y0+f.y1)/2);
  L2.h=Math.round((u.e||0)+u.h-4);L2.unit=u.id;save();refresh();render2();lightEditor();toast('اتربطت بالوحدة');
 };
}
window.__pick2=function(cx,cy){try{const r=c2.getBoundingClientRect();const u=hit(cx-r.left,cy-r.top);return u?u.id:null}catch(e){return null}};
c2.addEventListener('pointerdown',e=>{
  const r=c2.getBoundingClientRect();const px=e.clientX-r.left,py=e.clientY-r.top;
  if(view==='2d'&&!hit(px,py)&&!hitLight(px,py)){sel=0;panD={x0:px,y0:py,ox0:V.ox,oy0:V.oy,moved:false};try{c2.setPointerCapture(e.pointerId)}catch(_){};return}
  if(view==='elev'){const u=hitElev(px,py);if(u){sel=u.id;render2();try{mvBar()}catch(_){}try{renderDock(true)}catch(_){}}return}
  const lh=hitLight(px,py);
  if(lh){Lsel=lh.id;Ldrag={id:lh.id,moved:false};try{c2.setPointerCapture(e.pointerId)}catch(_){};render2();lightEditor();return}
  if(Lsel){Lsel=null;const el=document.getElementById('lted');if(el)el.remove()}
  const u=hit(px,py);
  if(u){
  if(mergeFrom&&String(u.id)!==String(mergeFrom)){mergeTwo(mergeFrom,u.id);return}
  sel=u.id;drag=null;
  const L=moveSet(u);
  drag2={ids:L.map(function(o){return o.id}),p0:{x:(px-V.ox)/V.s,y:(py-V.oy)/V.s},starts:L.map(function(o){return{x:o.x,y:o.y}}),moved:false};
  try{c2.setPointerCapture(e.pointerId)}catch(_){}
  renderDock(true);render2();mvBar();
 } else {
  sel=0;
  panD={x0:px,y0:py,ox0:V.ox,oy0:V.oy,moved:false};try{window.__pdc=(window.__pdc||0)+1}catch(e){}
  try{c2.setPointerCapture(e.pointerId)}catch(_){}
  renderDock(true);render2()
 }
});
c2.addEventListener('pointermove',e=>{
  if(panD){const r0=c2.getBoundingClientRect();const dx=e.clientX-r0.left-panD.x0,dy=e.clientY-r0.top-panD.y0;
   if(!panD.moved&&Math.hypot(dx,dy)>4)panD.moved=true;
   if(panD.moved){V.ox=panD.ox0+dx;V.oy=panD.oy0+dy;V.user=true;clampV();render2()}
   return}
  if(drag2){
   const r=c2.getBoundingClientRect();
   const mx=(e.clientX-r.left-V.ox)/V.s,my=(e.clientY-r.top-V.oy)/V.s;
   const dx=(mx-drag2.p0.x)*FEEL.drag2,dy=(my-drag2.p0.y)*FEEL.drag2;
   if(!drag2.moved&&Math.hypot(dx,dy)*V.s>FEEL.th2){snap();drag2.moved=true}
   if(drag2.moved){
    const L2=drag2.ids.map(function(id){return find(id)}).filter(Boolean);
    const cd=clampDelta(L2,drag2.starts,dx,dy);
    L2.forEach(function(o,i){o.x=Math.round(drag2.starts[i].x+cd.dx);o.y=Math.round(drag2.starts[i].y+cd.dy)});
    render2();
   }
   return;
  }
  if(!Ldrag)return;
  const r=c2.getBoundingClientRect();
  const x=(e.clientX-r.left-V.ox)/V.s,y=(e.clientY-r.top-V.oy)/V.s;
  const L=(S.lights||[]).filter(function(z){return z.id===Ldrag.id})[0];if(!L)return;
  L.x=Math.max(0,Math.min(S.room.w,Math.round(x)));L.y=Math.max(0,Math.min(S.room.d,Math.round(y)));
  Ldrag.moved=true;render2();
});
c2.addEventListener('pointerup',function(e){
 if(panD){const m=panD.moved;panD=null;
  if(!m&&e){const r0=c2.getBoundingClientRect();const px=e.clientX-r0.left,py=e.clientY-r0.top;const now=Date.now();
   if(now-_lastTap<340){if(V.s>VS0*1.35){vFit()}else{zoomAt(2,px,py)}_lastTap=0}else{_lastTap=now}}
  return}
 if(drag2){const m=drag2.moved,ids=drag2.ids,_st=drag2.starts;drag2=null;
  if(m){commitDragMove(ids,_st);}
  else{const _u=find(sel);if(_u&&step!==3){try{unitProps(_u)}catch(_){}}else if(_u&&step===3){try{renderDock(true)}catch(_){}}}
 }
 if(Ldrag){const m=Ldrag.moved;Ldrag=null;if(m){save();refresh();render2();lightEditor()}}});
const endDrag=()=>{if(drag){const m=drag.moved;drag=null;if(m){save();renderDock(true)}}};
c2.addEventListener('pointerup',endDrag);c2.addEventListener('pointercancel',endDrag);
c2.addEventListener('wheel',function(e){if(view!=='2d')return;e.preventDefault();const r0=c2.getBoundingClientRect();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX-r0.left,e.clientY-r0.top)},{passive:false});
c2.addEventListener('touchstart',function(e){if(view!=='2d'||e.touches.length!==2)return;const r0=c2.getBoundingClientRect();const a=e.touches[0],b=e.touches[1];
 pinch={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),cx:(a.clientX+b.clientX)/2-r0.left,cy:(a.clientY+b.clientY)/2-r0.top};panD=null;drag2=null},{passive:true});
c2.addEventListener('touchmove',function(e){if(!pinch||e.touches.length<2)return;e.preventDefault();const a=e.touches[0],b=e.touches[1];
 const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(d>10&&pinch.d>10)zoomAt(Math.pow(d/pinch.d,FEEL.pinch),pinch.cx,pinch.cy);pinch.d=d},{passive:false});
c2.addEventListener('touchend',function(){pinch=null},{passive:true});
/* ---------- 3D ---------- */
let PT_=0.018,DT_=0.018;
let ENV=null,R3=null,scene,cam,ren,unitsG,roomG,sun,hemi,fill,selBox,orb={th:0.62,ph:1.42,r:6,tx:0,ty:0.9,tz:0};
let ANISO=4;
let walk={on:false,x:0,z:0,yaw:0,pitch:0};
const MM={};
let _CT=null;
function contactTex(){
 if(_CT!==null)return _CT;
 try{
  const c=document.createElement('canvas');c.width=128;c.height=128;const x=c.getContext('2d');
  const gr=x.createRadialGradient(64,64,6,64,64,62);
  gr.addColorStop(0,'rgba(0,0,0,0.42)');gr.addColorStop(0.55,'rgba(0,0,0,0.20)');gr.addColorStop(1,'rgba(0,0,0,0)');
  x.fillStyle=gr;x.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;_CT=t;return t;
 }catch(e){_CT=false;return false}
}
function contactShadow(wcm,dcm){
 const t=contactTex();if(!t)return null;
 const p=new THREE.Mesh(new THREE.PlaneGeometry((wcm+16)/100,(dcm+16)/100),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:0.5,depthWrite:false}));
 p.rotation.x=-Math.PI/2;p.position.set(0,0.0018,0);p.renderOrder=2;p.userData.cs=1;return p;
}
function mat(hex,o){o=o||{};const k=hex+'|'+(o.r==null?0.6:o.r)+'|'+(o.m||0)+'|'+(o.e||'')+'|'+(o.a||'');if(MM[k])return MM[k];return MM[k]=new THREE.MeshStandardMaterial({color:hex,roughness:o.r==null?0.6:o.r,metalness:o.m||0,emissive:o.e||0x000000,transparent:!!o.a,opacity:o.a||1,envMapIntensity:o.i==null?1.0:o.i})}
const MBT={};
function marbleTex(hex){
 const k='mb|'+hex;if(MBT[k])return MBT[k];
 const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');
 x.fillStyle=hex;x.fillRect(0,0,512,512);
 for(let i=0;i<34;i++){
  const y0=Math.random()*512;x.beginPath();x.moveTo(-30,y0);let px=-30,py=y0;
  while(px<545){px+=30+Math.random()*70;py+=(Math.random()-0.5)*80;x.quadraticCurveTo(px-25,py+(Math.random()-0.5)*34,px,py)}
  x.strokeStyle='rgba(96,90,82,'+(0.10+Math.random()*0.26).toFixed(3)+')';
  x.lineWidth=0.7+Math.random()*4.2;x.stroke();
 }
 for(let i=0;i<14;i++){
  const y0=Math.random()*512;x.beginPath();x.moveTo(-30,y0);let px=-30,py=y0;
  while(px<545){px+=50+Math.random()*90;py+=(Math.random()-0.5)*60;x.quadraticCurveTo(px-20,py,px,py)}
  x.strokeStyle='rgba(255,255,255,'+(0.16+Math.random()*0.30).toFixed(3)+')';
  x.lineWidth=0.4+Math.random()*1.4;x.stroke();
 }
 for(let i=0;i<2600;i++){
  const a=Math.random()*0.05;x.fillStyle='rgba(90,86,80,'+a.toFixed(3)+')';
  x.fillRect(Math.random()*512,Math.random()*512,1.4,1.4);
 }
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.6,2.6);
 try{t.anisotropy=ANISO||4}catch(e){}
 MBT[k]=t;return t;
}
/* ===== وضع «الشاسيه فقط» (أيمن ١٠:٣٧): يخفي الأبواب والأوجه والرخام ويوري الهيكل بالأرقام ===== */
let FRAME_ONLY=false;
const CH_UP=18,CH_GRV=7;
function seatMM(){try{return Math.max(0,+((S&&S.cseat)||0))}catch(e){return 0}}
function chassisNums(w,h,d,seat){
 const U=CH_UP,S2=(seat==null?seatMM():seat),K=2*S2;
 return [
  {g:'قوائم',n:'قائمة قدام ١٨×١٨',l:Math.round(h-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'قوائم',n:'قائمة ورا ١٨×١٨',l:Math.round(h-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'سقفية',n:'سقفية ١٨×١٨ (بالعرض)',l:Math.round(w-2*U-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'سقفية',n:'سقفية ١٨×١٨ (بالعمق)',l:Math.round(d-2*U-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'أرضية',n:'أرضية ١٨×١٨ (بالعرض)',l:Math.round(w-2*U-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'أرضية',n:'أرضية ١٨×١٨ (بالعمق)',l:Math.round(d-2*U-K),q:2,mat:'قطاع ١٨×١٨ بفرعة ٧×٧'},
  {g:'فيبر',n:'جنب فيبر ٢ مم',l:Math.round(h-2*U),w2:Math.round(d-2*U),q:2,mat:'فيبر ٢ مم'},
  {g:'فيبر',n:'ضهر فيبر ٢ مم',l:Math.round(h-2*U),w2:Math.round(w-2*U),q:1,mat:'فيبر ٢ مم'},
  {g:'فيبر',n:'قاع فيبر ٢ مم',l:Math.round(w-2*U),w2:Math.round(d-2*U),q:1,mat:'فيبر ٢ مم'},
  {g:'فيبر',n:'سقف فيبر ٢ مم',l:Math.round(w-2*U),w2:Math.round(d-2*U),q:1,mat:'فيبر ٢ مم'}
 ];
}
function frameOnlyCard(){
 let el=document.getElementById('fcard');
 if(!FRAME_ONLY){if(el)el.remove();return}
 const _base=function(x){try{return !x.hid&&LAYER(x.kind)==='b'}catch(e){return false}};
 const u=(S.units.filter(function(x){return _base(x)&&String(x.id)===String(sel)})[0])||S.units.filter(_base)[0]||S.units.filter(function(x){return !x.hid&&BASEISH(x.kind)})[0];
 if(!u){if(el)el.remove();return}
 const _isB=(function(){try{return LAYER(u.kind)==='b'}catch(e){return false}})();
 const hh=Math.round((_isB?u.h-13:u.h)*10),rows=chassisNums(u.w*10,hh,u.d*10);
 if(!el){el=document.createElement('div');el.id='fcard';document.body.appendChild(el)}
 el.style.cssText='position:fixed;left:8px;right:8px;bottom:96px;max-height:30vh;overflow:auto;background:#fff;border:1px solid #e2dccb;border-radius:12px;padding:8px;z-index:70;font-size:10.5px;box-shadow:0 8px 24px rgba(0,0,0,.14);direction:rtl';
 let h='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><b style="font-size:12.5px">الشاسيه فقط — وحدة '+num(u)+' · '+Math.round(u.w)+'×'+Math.round(hh/10)+'×'+Math.round(u.d)+' سم</b><button id="fxcard" style="border:none;background:#f5c21b;color:#15130f;font-weight:800;border-radius:8px;padding:5px 9px;font-size:11px">إظهار الأبواب</button></div>';
 h+='<table class="wide" style="width:100%;border-collapse:collapse"><tr><th style="text-align:right;padding:3px">القطعة</th><th style="padding:3px">الطول × العدد</th><th style="padding:3px">المادة</th></tr>';
 rows.forEach(function(r){
  h+='<tr><td style="padding:3px;border-top:1px solid #eee">'+r.n+'</td><td style="padding:3px;border-top:1px solid #eee;text-align:center">'+cmOf(r.l)+' سم'+(r.w2?(' × '+cmOf(r.w2)+' سم'):'')+' × '+r.q+'</td><td style="padding:3px;border-top:1px solid #eee;color:#6b6455">'+r.mat+'</td></tr>';
 });
 h+='</table>';
 h+='<div style="margin-top:6px;color:#8a6a00">١٢ قطعة + ٨ كونكتور ثلاثي (٤ تحت + ٤ فوق، كل واحد ٣ قطع) · فيبر = المقاس − ٣٦ مم · فرعة ٧×٧</div>';
 el.innerHTML=h;
 const b=document.getElementById('fxcard');if(b)b.onclick=function(){FRAME_ONLY=false;frameOnlyCard();build3();render3()};
}
function counterMat(){const k='ct|'+S.counter+'|'+S.real;if(MM[k])return MM[k];const mp=marbleTex(S.counter);
 return MM[k]=S.real?new THREE.MeshPhysicalMaterial({map:mp,bumpMap:mp,bumpScale:0.004,color:0xffffff,roughness:0.16,metalness:0,clearcoat:0.7,clearcoatRoughness:0.12,envMapIntensity:1.0}):new THREE.MeshStandardMaterial({map:mp,bumpMap:mp,bumpScale:0.003,color:0xffffff,roughness:0.28,metalness:0.05,envMapIntensity:0.55})}
function init3(){
 if(R3!==null)return R3;
 try{
  ren=new THREE.WebGLRenderer({canvas:$('c3'),antialias:true,preserveDrawingBuffer:true});ren.toneMapping=THREE.ACESFilmicToneMapping;ren.toneMappingExposure=1.05;
  ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFSoftShadowMap;ren.setPixelRatio(Math.min(2,devicePixelRatio||1));
try{ANISO=Math.min(8,ren.capabilities.getMaxAnisotropy()||4)}catch(e){ANISO=4}
  scene=new THREE.Scene();scene.background=new THREE.Color(0xffffff);
  cam=new THREE.PerspectiveCamera(42,1,0.05,60);cam.rotation.order='YXZ';
  hemi=new THREE.HemisphereLight(0xf6f9ff,0xd9d3c4,0.82);scene.add(hemi);
  sun=new THREE.DirectionalLight(0xfff2e0,1.45);fill=new THREE.DirectionalLight(0xdfe9ff,0.55);fill.position.set(-4,3.2,6);scene.add(fill);scene.add(fill.target);sun.castShadow=true;sun.shadow.mapSize.set((innerWidth<620?1024:2048),(innerWidth<620?1024:2048));sun.shadow.radius=7;sun.shadow.bias=-0.0005;sun.shadow.normalBias=0.02;sun.shadow.camera.left=-6;sun.shadow.camera.right=6;sun.shadow.camera.top=6;sun.shadow.camera.bottom=-6;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.02;try{sun.shadow.camera.updateProjectionMatrix()}catch(e){}scene.add(sun);scene.add(sun.target);
  roomG=new THREE.Group();unitsG=new THREE.Group();scene.add(roomG,unitsG);
  try{const pm=new THREE.PMREMGenerator(ren);ENV=pm.fromScene(new RoomEnvironment(),0.04).texture}catch(e){ENV=null}
  R3=true;
 }catch(e){R3=false}
 return R3}
let CURPART=null;
const B=(w,h,d,m,x,y,z,g)=>{const me=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;try{if(CURPART)me.userData.pk=CURPART;
  var _face=!!(g&&g.userData&&g.userData.bz!==undefined);
  var _carc={pUprF:1,pUprB:1,pTopR:1,pBotR:1,pSideF:1,pBot:1,pBack:1,pDiv:1,pConn:1,pCtop:1};
  if(_face)me.userData.uek=(CURPART==='pDrw')?'drawers':'doors';
  else me.userData.uek=_carc[CURPART]?('part:'+CURPART):'carcass'}catch(e){}g.add(me);return me};
function handle(g,x,y,z,vert,len){if(FRAME_ONLY)return;if(CURPV&&g!==CURPV){x-=CURPV.position.x;y-=CURPV.position.y;z-=CURPV.position.z;g=CURPV}const hm=mat('#9a9da3',{m:0.8,r:0.3});
 if(S.handle==='none')return;
 if(S.handle==='knob'){const m=new THREE.Mesh(new THREE.SphereGeometry(0.012,10,8),hm);m.position.set(x,y,z+0.01);g.add(m);return}
 if(vert)B(0.012,len,0.014,hm,x,y,z+0.01,g);else B(len,0.012,0.014,hm,x,y,z+0.01,g)}
const ACW=mat('#a97c50',{r:0.7}),ACM=mat('#9aa0a6',{m:0.8,r:0.35}),ACG=mat('#cfe3ee',{a:0.45,r:0.1}),ACD=mat('#2b2a27',{r:0.6});
function mkAcc(g,u,o){
 const w=o.w,d=o.d,h=Math.max(o.h,0.06),e=o.e,n=Math.max(1,u.n||1),st=u.st||'sh',y0=e,cy=y0+h/2;
 const wd=ACW,mt=ACM,gl=ACG,dk=ACD;
 if(st==='sh'||st==='lt'){
  const gap=h/n;
  B(0.018,h,d,wd,-w/2+0.009,cy,0,g);B(0.018,h,d,wd,w/2-0.009,cy,0,g);
  for(let i=0;i<n;i++){const y=y0+gap*i+gap*0.5;B(w,0.018,d,wd,0,y,0,g);
   if(st==='lt')B(w-0.05,0.008,0.03,mat('#fff3c4',{e:'#ffd75a',r:0.4}),0,y-0.016,d/2-0.05,g)}
 }else if(st==='gl'){
  [1,-1].forEach(sx=>[1,-1].forEach(sz=>B(0.014,h,0.014,mt,sx*(w/2-0.02),cy,sz*(d/2-0.02),g)));
  const gap=h/n;for(let i=0;i<n;i++)B(w,0.009,d,gl,0,y0+gap*i+gap*0.5,0,g);
 }else if(st==='dv'){
  B(w,0.016,d,wd,0,y0+0.008,0,g);B(w,h,0.012,wd,0,cy,-d/2+0.006,g);
  [1,-1].forEach(sx=>B(0.012,h,d,wd,sx*(w/2-0.006),cy,0,g));
  for(let i=1;i<n;i++)B(0.012,h,d-0.02,wd,-w/2+w*i/n,cy,0,g);
 }else if(st==='wr'){
  const rows=Math.max(2,n),cols=Math.max(2,u.g2||4),rw=w/cols,rh=h/rows;
  for(let r=0;r<=rows;r++)B(w,0.012,d*0.9,wd,0,y0+r*rh,0,g);
  for(let c=0;c<=cols;c++)B(0.012,h,d*0.9,wd,-w/2+c*rw,cy,0,g);
 }else if(st==='bn'){
  const bw=w/n;
  for(let i=0;i<n;i++){const cx=-w/2+bw*i+bw/2;
   B(bw-0.02,h*0.82,d-0.02,dk,cx,y0+h*0.41,0,g);
   B(bw-0.035,0.02,d-0.03,mt,cx,y0+h*0.83,0,g)}
 }else if(st==='rd'){
  const gap=h/n,r=Math.min(w,d)/2;
  B(0.03,h,0.03,mt,0,cy,0,g);
  for(let i=0;i<n;i++){const y=y0+gap*i+gap*0.55;
   const c=new THREE.Mesh(new THREE.CylinderGeometry(r*0.98,r*0.98,0.018,30),wd);c.position.set(0,y,0);c.castShadow=true;c.receiveShadow=true;g.add(c);
   B(r*0.72,0.016,0.016,mt,0,y+0.014,0,g)}
 }else if(st==='wb'){
  const gap=h/n,bw=w-0.03;
  for(let i=0;i<n;i++){const y=y0+gap*i+gap*0.12,bh2=gap*0.72;
   [1,-1].forEach(sz=>B(bw,0.008,d-0.03,mt,0,y+0.004,sz*(d/2-0.015),g));
   [1,-1].forEach(sx=>B(0.008,bh2,d-0.03,mt,sx*(bw/2-0.004),y+bh2/2,0,g));
   for(let k2=1;k2<4;k2++)B(bw,0.006,d-0.03,mt,0,y+bh2*k2/4,0,g)}
 }else if(st==='br'){
  [1,-1].forEach(sx=>B(0.02,h,0.06,mt,sx*(w/2-0.01),cy,0,g));
  const gap=h/n;
  for(let i=0;i<n;i++){const y=y0+gap*i+gap*0.5;
   const b=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,w-0.04,12),mt);b.rotation.z=Math.PI/2;b.position.set(0,y,0);g.add(b)}
 }else if(st==='hk'){
  B(w,0.012,0.012,mt,0,cy,0,g);
  for(let i=0;i<n;i++){const x=-w/2+0.03+i*(w-0.06)/(n-1||1);
   B(0.008,0.05,0.008,mt,x,cy-0.03,0,g);B(0.008,0.012,0.03,mt,x,cy-0.055,0.012,g)}
 }else if(st==='sl'){
  B(w,h,d,wd,0,cy,0,g);
  for(let i=0;i<n;i++){const x=-w/2+0.02+i*(w-0.04)/n;
   B(0.006,h*0.8,d*0.6,mat('#1a1a1a',{r:0.5}),x,cy+h*0.06,-d*0.12,g)}
 }else if(st==='sw'){
  B(0.035,h,0.035,mt,0,cy,0,g);
  const gap=h/n;
  for(let i=0;i<n;i++){const y=y0+gap*i+gap*0.5,ang=i%2?0.5:-0.35;
   const tray=new THREE.Group();
   B(w*0.62,0.016,d*0.62,wd,0,0,0,tray);
   B(0.008,0.06,d*0.62,mt,w*0.31,0.03,0,tray);
   tray.position.set(0,y,0);tray.rotation.y=ang;tray.children.forEach(c=>{c.castShadow=true});g.add(tray)}
 }else if(st==='st'){
  B(w,0.03,d,wd,0,y0+0.015,0,g);
  B(w,0.03,d*0.55,wd,0,y0+h*0.55,-d*0.2,g);
  [1,-1].forEach(sx=>{B(0.02,h,0.02,mt,sx*(w/2-0.02),cy,-d/2+0.02,g);B(0.02,h,0.02,mt,sx*(w/2-0.02),cy,d/2-0.02,g)});
 }else{
  const bw=w/n;
  for(let i=0;i<n;i++){const cx=-w/2+bw*i+bw/2;
   B(0.012,h,d,wd,cx-bw/2+0.006,cy,0,g);
   B(bw-0.02,0.014,d,wd,cx,y0+0.007,0,g);
   B(bw-0.02,h,0.012,wd,cx,cy,-d/2+0.006,g)}
  B(0.012,h,d,wd,w/2-0.006,cy,0,g);
 }
}
function thumbAcc(it){
 const st=it.st||'sh',n=Math.max(1,it.n||1);let s='';const x0=8,w0=44;
 const wd='#a97c50',mt='#9aa0a6',gl='#cfe3ee',dk='#2b2a27';
 const L=(y,c,hh)=>'<rect x="'+x0+'" y="'+y+'" width="'+w0+'" height="'+(hh||2)+'" fill="'+c+'"/>';
 if(st==='sh'||st==='lt'){const gap=44/n;for(let i=0;i<n;i++){const y=10+i*gap;s+=L(y,wd,2);if(st==='lt')s+='<rect x="'+(x0+4)+'" y="'+(y+2)+'" width="'+(w0-8)+'" height="1.6" fill="#ffd75a"/>'}s+='<rect x="'+x0+'" y="10" width="2" height="44" fill="'+wd+'"/><rect x="'+(x0+w0-2)+'" y="10" width="2" height="44" fill="'+wd+'"/>'}
 else if(st==='gl'){const gap=44/n;for(let i=0;i<n;i++)s+=L(10+i*gap,gl,2.4);s+='<rect x="'+x0+'" y="10" width="1.6" height="44" fill="'+mt+'"/><rect x="'+(x0+w0-2)+'" y="10" width="1.6" height="44" fill="'+mt+'"/>'}
 else if(st==='dv'){s+='<rect x="'+x0+'" y="48" width="'+w0+'" height="3" fill="'+wd+'"/>';for(let i=0;i<=n;i++){const x=x0+w0*i/n;s+='<rect x="'+x+'" y="14" width="1.6" height="34" fill="'+wd+'"/>'}}
 else if(st==='wr'){const rows=Math.max(2,n),cols=4,rw=w0/cols,rh=40/rows;for(let r=0;r<=rows;r++)s+='<rect x="'+x0+'" y="'+(8+r*rh)+'" width="'+w0+'" height="1.4" fill="'+wd+'"/>';for(let c=0;c<=cols;c++)s+='<rect x="'+(x0+c*rw)+'" y="8" width="1.4" height="40" fill="'+wd+'"/>'}
 else if(st==='bn'){const bw=w0/n;for(let i=0;i<n;i++)s+='<rect x="'+(x0+i*bw+1)+'" y="14" width="'+(bw-2)+'" height="34" rx="1.5" fill="'+dk+'"/><rect x="'+(x0+i*bw+1)+'" y="14" width="'+(bw-2)+'" height="3" fill="'+mt+'"/>'}
 else if(st==='rd'){const gap=44/n;for(let i=0;i<n;i++)s+='<ellipse cx="30" cy="'+(10+gap*i+gap/2)+'" rx="20" ry="5" fill="'+wd+'"/>';s+='<rect x="29" y="8" width="2" height="44" fill="'+mt+'"/>'}
 else if(st==='wb'){const gap=44/n;for(let i=0;i<n;i++){const y=10+i*gap;s+='<rect x="'+(x0+2)+'" y="'+y+'" width="'+(w0-4)+'" height="'+(gap*0.7)+'" fill="none" stroke="'+mt+'" stroke-width="1.4"/><rect x="'+(x0+2)+'" y="'+(y+gap*0.35)+'" width="'+(w0-4)+'" height="1" fill="'+mt+'"/>'}}
 else if(st==='br'){const gap=40/n;for(let i=0;i<n;i++)s+='<rect x="'+(x0+2)+'" y="'+(12+i*gap)+'" width="'+(w0-4)+'" height="2.6" rx="1.3" fill="'+mt+'"/>';s+='<rect x="'+x0+'" y="10" width="2" height="44" fill="'+mt+'"/><rect x="'+(x0+w0-2)+'" y="10" width="2" height="44" fill="'+mt+'"/>'}
 else if(st==='hk'){s+='<rect x="'+x0+'" y="16" width="'+w0+'" height="2.4" rx="1.2" fill="'+mt+'"/>';for(let i=0;i<n;i++){const x=x0+4+i*(w0-8)/(n-1||1);s+='<path d="M'+x+' 18 v7 q0 3 3 3" stroke="'+mt+'" stroke-width="1.8" fill="none"/>'}}
 else if(st==='sl'){s+='<rect x="'+x0+'" y="22" width="'+w0+'" height="24" rx="2" fill="'+wd+'"/>';for(let i=0;i<n;i++){const x=x0+4+i*(w0-8)/n;s+='<rect x="'+x+'" y="26" width="1.6" height="14" fill="#1a1a1a"/>'}}
 else if(st==='sw'){for(let i=0;i<n;i++)s+='<rect x="'+(x0+2+i*3)+'" y="'+(16+i*14)+'" width="'+(w0-6)+'" height="11" rx="2" fill="'+wd+'" opacity="'+(1-i*0.25)+'"/>';s+='<rect x="29" y="12" width="2" height="40" fill="'+mt+'"/>'}
 else if(st==='st'){s+='<rect x="'+x0+'" y="36" width="'+w0+'" height="3" fill="'+wd+'"/><rect x="'+(x0+6)+'" y="22" width="'+(w0-12)+'" height="3" fill="'+wd+'"/><rect x="'+x0+'" y="22" width="2" height="20" fill="'+mt+'"/><rect x="'+(x0+w0-2)+'" y="22" width="2" height="20" fill="'+mt+'"/>'}
 else{const bw=w0/n;for(let i=0;i<n;i++)s+='<rect x="'+(x0+i*bw)+'" y="14" width="'+(bw-1)+'" height="34" fill="#26261c" stroke="'+wd+'"/>'}
 return '<svg viewBox="0 0 60 60" aria-hidden="true">'+s+'</svg>';
}
function accParts(u,P,W,D,H){
 const st=u.st||'sh',n=Math.max(1,u.n||1);
 if(st==='sh'||st==='lt'){P('pShelf',W-20,D-10,n+1);P('pSide',H,D-10,2)}
 else if(st==='gl'){P('pGlass',W,D,n);P('pSide',H,20,4)}
 else if(st==='dv'){P('pShelf',W,D,1);P('pDiv',H,D-20,n+1)}
 else if(st==='wr'){P('pDiv',W,D-30,Math.max(2,n)+1);P('pDiv',H,D-30,5)}
 else if(st==='bn'){P('pBox',H-40,W/n-20,n)}
 else if(st==='rd'){P('pShelf',W,D,n);P('pDiv',H,40,1)}
 else if(st==='wb'){P('pRail',W-30,D-30,n*4);P('pSide',H,20,4)}
 else if(st==='br'){P('pRail',W,30,n)}
 else if(st==='hk'){P('pRail',W,20,1)}
 else if(st==='sl'){P('pShelf',W,D,1);P('pDiv',H*0.8,D*0.6,n)}
 else if(st==='sw'){P('pShelf',Math.round(W*0.6),Math.round(D*0.6),n);P('pDiv',H,40,1)}
 else if(st==='st'){P('pShelf',W,D,1);P('pShelf',W,Math.round(D*0.55),1);P('pSide',H,20,4)}
 else{P('pShelf',W/n-20,D,n);P('pDiv',H,D, n+1)}
}
function shadeHex(hex,f){try{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()}catch(e){return hex}}
function frMat(col){
 const k='fr|'+col;if(MM[k])return MM[k];
 const b=new THREE.MeshStandardMaterial({color:col,roughness:0.42,metalness:0.08,envMapIntensity:0.7});
 const t=grayTex('brush');b.map=t;b.bumpMap=t;b.bumpScale=0.0012;b.needsUpdate=true;
 return MM[k]=b;
}
let _GUM=null;
function glassU(){if(_GUM)return _GUM;try{_GUM=new THREE.MeshPhysicalMaterial({color:0xdff0f8,transparent:true,opacity:0.5,roughness:0.06,metalness:0,emissive:0xcfe8f5,emissiveIntensity:0.4,side:THREE.DoubleSide,envMapIntensity:1.35})}catch(e){_GUM=mat('#e8f4fa',{a:0.35,r:0.05})}return _GUM}
let CURPV=null;
let CURHG='L';let CURDBL=0;
const UOPEN={};
/* لوح بحرف مشطوف حقيقي (bevel) — بيستخدم في وش الضلفة */
function bevelPanel(w,h,dep,mtl,bev){
 const r=Math.max(0.0008,Math.min(bev||0.002,Math.min(w,h)*0.18));
 const s2=new THREE.Shape();const hw=w/2-r,hh=h/2-r;
 s2.moveTo(-hw,-hh+r);s2.lineTo(-hw,hh-r);s2.quadraticCurveTo(-hw,hh,-hw+r,hh);
 s2.lineTo(hw-r,hh);s2.quadraticCurveTo(hw,hh,hw,hh-r);
 s2.lineTo(hw,-hh+r);s2.quadraticCurveTo(hw,-hh,hw-r,-hh);
 s2.lineTo(-hw+r,-hh);s2.quadraticCurveTo(-hw,-hh,-hw,-hh+r);
 const geo=new THREE.ExtrudeGeometry(s2,{depth:Math.max(0.001,dep-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:5,steps:1});
 geo.center();
 const m=new THREE.Mesh(geo,mtl);m.castShadow=true;m.receiveShadow=true;return m
}
function doorFace(g,w,h,th,cx,cy,fz,fm,frM,glassM,fwmm){
 if(FRAME_ONLY)return;
 const HG=CURHG||'L';
 let px=cx-w/2,py=cy,ax='y',dir=-1;
 if(HG==='R'){px=cx+w/2;dir=1}
 else if(HG==='U'){px=cx;py=cy+h/2;ax='x';dir=-1}
 else if(HG==='D'){px=cx;py=cy-h/2;ax='x';dir=1}
 const pv=new THREE.Group();pv.position.set(px,py,fz);g.add(pv);
 pv.userData.bz=pv.position.z;
 const _uid=g.userData.uid,_ix=(g.userData.faces||[]).length;
 const _op=!!(UOPEN[_uid]&&UOPEN[_uid][_ix]);
 const _fc={pv:pv,drawer:(h<w*0.42),w:w,h:h,open:_op,ax:ax,dir:dir};
 (g.userData.faces=g.userData.faces||[]).push(_fc);
 pv.userData.uek=(_fc.drawer?'drawers':'doors');try{CURPART=(_fc.drawer?'pDrw':'pDoor')}catch(e){}
 if(_op){if(_fc.drawer)pv.position.z=pv.userData.bz+0.34;else{if(ax==='y')pv.rotation.y=dir*1.25;else pv.rotation.x=dir*1.25}}
 CURPV=pv;cx=(HG==='R'?-w/2:(HG==='L'?w/2:0));cy=(HG==='U'?-h/2:(HG==='D'?h/2:0));fz=0;g=pv;
 const mm=(S&&S.mk&&S.mk.fr)?+S.mk.fr:5;
 const fw=Math.min(Math.max(0.004,(fwmm||(typeof dfrMM==='function'?dfrMM():mm))/1000),Math.max(0.006,Math.min(w,h)*0.24)),fh=fw;
 const ow=Math.max(0.01,w-2*fw),oh=Math.max(0.01,h-2*fh);
 B(w,fh,th,frM,cx,cy+h/2-fh/2,fz,g);B(w,fh,th,frM,cx,cy-h/2+fh/2,fz,g);
 B(fw,Math.max(0.01,h-2*fh),th,frM,cx-w/2+fw/2,cy,fz,g);B(fw,Math.max(0.01,h-2*fh),th,frM,cx+w/2-fw/2,cy,fz,g);
 /* دبل: إطار ظهر الضلفة ٢٥ مم ظاهرة حوالين الفيبر. سنجل: الوش بس */
 const DBL=!!(CURDBL||(S&&S.mk&&S.mk.d==='double'));
 if(DBL){
  const bw2=Math.min(0.025,Math.max(0.012,Math.min(w,h)*0.12)), bd2=Math.min(0.025,th*0.5), zb=fz-th/2+bd2/2;
  B(w,bw2,bd2,frM,cx,cy+h/2-bw2/2,zb,g);B(w,bw2,bd2,frM,cx,cy-h/2+bw2/2,zb,g);
  B(bw2,Math.max(0.01,h-2*bw2),bd2,frM,cx-w/2+bw2/2,cy,zb,g);B(bw2,Math.max(0.01,h-2*bw2),bd2,frM,cx+w/2-bw2/2,cy,zb,g);
 }
 const pf=fz+th/2-0.0025;
 const pw=Math.max(0.008,ow-0.0075),ph=Math.max(0.008,oh-0.0075);
 const GRV=((S&&S.mk&&+S.mk.gr)||7)/1000;
 try{const _bp=bevelPanel(pw,ph,Math.min(0.025,th*0.8),glassM||fm,Math.min(0.0025,Math.min(pw,ph)*0.10));_bp.position.set(cx,cy,pf-th*0.20-GRV*0.5);g.add(_bp)}
 catch(e){B(pw,ph,Math.min(0.025,th*0.8),glassM||fm,cx,cy,pf-th*0.20-GRV*0.5,g)}
 B(ow,oh,0.002,mat('#080808',{r:0.85}),cx,cy,pf-th*0.43,g);
 /* شطف وهمي: خط ظل رفيع حوالين الوجه بيدي عمق للحافة */
 const eg=mat('#141414',{r:0.9}), ez=pf-th*0.12, et=0.0045;
 B(pw+2*et,et,et,eg,cx,cy+ph/2+et/2,ez,g);B(pw+2*et,et,et,eg,cx,cy-ph/2-et/2,ez,g);
 B(et,ph+2*et,et,eg,cx-pw/2-et/2,cy,ez,g);B(et,ph+2*et,et,eg,cx+pw/2+et/2,cy,ez,g);
}
function seamL(g,cx,cy,wd,fz){B(wd,0.0035,0.0016,mat('#17170f',{r:0.45}),cx,cy,fz+DT_/2+0.0004,g)}

function drawSt(g,w,d,h,pl){
 const sm=mat('#c9ced4',{m:0.25,r:0.32,i:0.9}),rim=mat('#9aa1a8',{m:0.45,r:0.3,i:0.9});
 const bh=h-pl-0.03,sn=2,bw=w-0.05,bd=d-0.06;
 for(let i=1;i<=sn;i++){
  const yy=pl+0.06+(bh-0.12)*i/(sn+1);
  B(bw,0.010,bd,sm,0,yy,-0.005,g);
  B(0.012,0.05,bd,sm,bw/2-0.006,yy+0.028,-0.005,g);
  B(0.012,0.05,bd,sm,-bw/2+0.006,yy+0.028,-0.005,g);
  B(bw,0.05,0.012,sm,0,yy+0.028,-bd/2+0.006,g);
  B(bw,0.05,0.016,rim,0,yy+0.03,bd/2+0.002,g);
  B(bw*0.8,0.014,0.022,sm,0,yy+0.058,bd/2+0.014,g)
 }
}

function drawShelves(g,u,w,d,y0,hh,bm,sm,smf){
 const BS=function(){const m=B.apply(null,arguments);try{if(m){m.userData.uek='shelves';m.userData.pk='pShelf'}}catch(e){}return m};
 const G=(u.gc&&u.gc.length)?u.gc:null;
 if(G){
  const inner=Math.max(0.02,w-2*PT_),tot=G.reduce(function(a,b){return a+b},0)||1;
  const ws=G.map(function(x){return x/tot*inner}),bd=Math.max(0.02,d-0.06);
  let x0=-w/2+PT_;
  ws.forEach(function(cw,i){
   const q=(u.gs&&u.gs[i]!=null)?+u.gs[i]:1,cxs=x0+cw/2,sw=Math.max(0.02,cw-0.012);
   for(let j=1;j<=q;j++){const y=y0+hh*j/(q+1);BS(sw,0.018,bd-0.03,smf||bm,cxs,y,-0.02,g);BS(sw,0.022,0.02,sm||bm,cxs,y,d/2-0.055,g);BS(sw,0.014,0.012,sm||bm,cxs,y-0.011,d/2-0.045,g)}
   x0+=cw;
  });
  let xx=-w/2+PT_;
  for(let i=0;i<ws.length-1;i++){xx+=ws[i];BS(PT_,Math.max(0.02,hh-0.02),Math.max(0.02,d-0.03),bm,xx,y0+hh/2,0,g)}
  return;
 }
 const n=u.sh||0;if(n<=0)return;
 const bd=Math.max(0.02,d-0.06),bw=Math.max(0.02,w-2*PT_-0.012);
 for(let i=1;i<=n;i++){const y=y0+hh*i/(n+1);BS(bw,0.018,bd-0.03,smf||bm,0,y,-0.02,g);BS(bw,0.022,0.02,sm||bm,0,y,d/2-0.055,g);BS(bw,0.014,0.012,sm||bm,0,y-0.011,d/2-0.045,g)}
}
function backPanel(g,w,d,y0,hh,bm,NS){
 if(S.mk&&S.mk.back===0)return;
 const tk=NS||0.018;
 const _bpm=B(Math.max(0.02,w-2*tk),Math.max(0.02,hh),tk,bm,0,y0+hh/2,-d/2+tk/2,g);try{if(_bpm){_bpm.userData.uek='back';_bpm.userData.pk='pBack'}}catch(e){}
}
function mkUnit(u){
 CURHG=(u&&u.hg)||'L';CURDBL=isDbl(u)?1:0;
 const M=0.01,g=new THREE.Group(),w=u.w*M,d=u.d*M,h=u.h*M,e=(u.e||0)*M;
 const _C3=col3(u),col=_C3.d,UM=unitMat(u),fm=matF(_C3.f,UM.mA),fmB=matF(_C3.f,UM.mB),frM=frMat(_C3.p),sm=mat(_C3.s,{m:0.35,r:0.42}),smf=matF(_C3.sf,UM.mA),nm=mat(_C3.n,{r:0.72}),NS=0.018,bm=mat(shade(_C3.c,0.96).replace(/rgb\((\d+),(\d+),(\d+)\)/,(m,a,b,c)=>'#'+[a,b,c].map(v=>(+v).toString(16).padStart(2,'0')).join('')),{r:0.7}),k=u.kind;
 g.userData.uid=u.id;
 if(u.kind==='appliance'){
  try{mkAppl(g,u,w,h,d)}catch(err){const ph=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat('#7d8085',{r:0.65}));ph.position.set(0,h/2,0);g.add(ph)}
  g.position.set(u.x*M,(u.e||0)*M,u.y*M);g.rotation.y=(u.rot||0)*Math.PI/180;return g
 }
 try{const _ly=LAYER(u.kind);if(_ly==='b'||_ly==='t'||u.kind==='fridge'||u.kind==='island'){const cs=contactShadow(u.w,u.d);if(cs)g.add(cs)}}catch(e){}
 if(u.lay){mkLay(g,u,{w:w,d:d,h:h,e:e,col:col,fm:fm,bm:bm,UM:UM,frM:frM,sm:sm,smf:smf,nm:nm,NS:NS});if(u.st&&LAYER(k)!=='w')drawSt(g,w,d,h,0.1)}
 else if(BASEISH(k)){
  const pl=0.1,ct=0.04,bh=h-pl-ct;
  B(w-0.02,pl,d-0.06,mat('#2b2a27'),0,pl/2,-0.02,g);
  const PT2=PT_;const UP3=0.018,FIB3=0.002,GRV3=0.007;
  /* الشاسيه: ٤ قوائم ١٨×١٨ في الأركان + ٨ عوارض (فوق وتحت في الأربع جهات)، والفيبر ٢ مم داخل مجرى ٧ مم */
  const carc2=(y0c,hhc)=>{
   const xU=w/2-UP3/2,zU=d/2-UP3/2;
   [-1,1].forEach(function(sx){[-1,1].forEach(function(sz){CURPART=(sz>0?'pUprF':'pUprB');B(UP3,hhc,UP3,bm,sx*xU,y0c+hhc/2,sz*zU,g)})});
   [-1,1].forEach(function(sy){CURPART=(sy>0?'pTopR':'pBotR');const yy=y0c+(sy>0?hhc-UP3/2:UP3/2);
    [-1,1].forEach(function(sz){B(Math.max(0.01,w-2*UP3),UP3,UP3,bm,0,yy,sz*zU,g)});
    [-1,1].forEach(function(sx){B(UP3,UP3,Math.max(0.01,d-2*UP3),bm,sx*xU,yy,0,g)})});
   const fw2=Math.max(0.02,w-2*UP3),fd2=Math.max(0.02,d-2*UP3),fh2=Math.max(0.02,hhc-2*UP3); /* فيبر = الخارجي − ٣٦ (أيمن ١٠:٣٥) */
   CURPART='pSideF';[-1,1].forEach(function(sx){B(FIB3,fh2,fd2,nm,sx*xU,y0c+hhc/2,0,g)});
   CURPART='pBot';B(fw2,FIB3,fd2,nm,0,y0c+UP3/2,0,g); /* السفلية: أرضية بس، مفيش سقف (أيمن ٨ ديسمبر) */
   if(!u.nb){CURPART='pBack';B(fw2,fh2,FIB3,nm,0,y0c+hhc/2,-zU,g)}
   /* كونكتور ثلاثي في كل ركن من أركان الصندوق */
   const cm=mat('#2a2a2a',{r:0.5,m:0.3}),cs2=0.0176; /* الكونكتور ممسوح مع وش القطاع ١٨ (أيمن ١٠:٥٥) */
   const _cn=connCount(u).cn3;CURPART='pConn';
   [-1,1].forEach(function(sx){[-1,1].forEach(function(sz){
    B(cs2,cs2,cs2,cm,sx*xU,y0c+UP3/2,sz*zU,g);                                  /* الركن السفلي */
    if(_cn>4)B(cs2,cs2,cs2,cm,sx*xU,y0c+hhc-UP3/2,sz*zU,g);                      /* الأركان العلوية (٤) — أيمن ١٠:٤٦ */
   })});
  };
  carc2(pl,bh);if(k!=='drawer'&&k!=='mix')drawShelves(g,u,w,d,pl,bh,bm,sm,smf);
  const fz=d/2+DT_/2+0.001;
  if(k==='drawer'){const n=u.drawers||3,dh=bh/n;for(let i=0;i<n;i++){if(dh>0.1)doorFace(g,w,dh,DT_,0,pl+dh*i+dh/2,fz,fm,frM);else B(w,dh,DT_,fm,0,pl+dh*i+dh/2,fz,g);handle(g,0,pl+dh*i+dh*0.78,fz,false,Math.min(0.3,w*0.5))}}
  else if(k==='mix'){const nd=u.drawers||3,dd=bh*0.58,ndh=dd/nd;
   for(let i=0;i<nd;i++){if(ndh>0.1)doorFace(g,w,ndh,DT_,0,pl+ndh*i+ndh/2,fz,fm,frM);else B(w,ndh,DT_,fm,0,pl+ndh*i+ndh/2,fz,g);handle(g,0,pl+ndh*i+ndh*0.8,fz,false,Math.min(0.3,w*0.5))}
   const n=u.doors||1,dw=w/n,dh2=bh-dd;
   for(let i=0;i<n;i++){doorFace(g,dw,dh2,DT_,-w/2+dw*i+dw/2,pl+dd+dh2/2,fz,fm,frM);handle(g,-w/2+dw*i+dw-0.035,pl+dd+dh2*0.22,fz,true,0.12)}}
  else if(u.gc&&u.gc.length&&secTypes(u).indexOf('d')>=0){
   const TYs=secTypes(u);const tot=u.gc.reduce(function(a1,b1){return a1+b1},0)||1;
   const innerF=Math.max(0.02,w-2*PT_);let x0f=-w/2+PT_;
   u.gc.forEach(function(cw0,i){
    const cw=innerF*cw0/tot,ty=TYs[i]||'s';
    if(ty==='d'){const n2=Math.max(1,(u.gd&&u.gd[i])||3),dh=bh/n2;
     for(let j=0;j<n2;j++){if(dh>0.1)doorFace(g,cw,dh,DT_,x0f+cw/2,pl+dh*j+dh/2,fz,fm,frM);else B(cw,dh,DT_,fm,x0f+cw/2,pl+dh*j+dh/2,fz,g);
      handle(g,x0f+cw/2,pl+dh*j+dh*0.8,fz,false,Math.min(0.3,cw*0.5))}}
    else{doorFace(g,cw,bh,DT_,x0f+cw/2,pl+bh/2,fz,fm,frM);if(UM.mA.seam)seamL(g,x0f+cw/2,pl+bh*0.5,cw*0.96,fz);
     handle(g,x0f+cw-(cw>0.5?0.035:cw*0.5),pl+bh*0.8,fz,true,0.14);
     if(ty==='h'){try{const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,Math.max(0.05,cw-0.02),10),mat('#aeb2b8',{m:0.9,r:0.25}));rod.rotation.z=Math.PI/2;rod.position.set(x0f+cw/2,pl+bh*0.86,-0.01);g.add(rod)}catch(e){}}}
    x0f+=cw;
   });
  }
  else if(!u.openUp){const n=u.doors||1,dw=w/n;for(let i=0;i<n;i++){doorFace(g,dw,bh,DT_,-w/2+dw*i+dw/2,pl+bh/2,fz,fm,frM);if(UM.mA.seam)seamL(g,-w/2+dw*i+dw/2,pl+bh*0.5,dw*0.96,fz);
    handle(g,-w/2+dw*i+(n>1?(i%2?0.035:dw-0.035):dw-0.035),pl+bh*0.8,fz,true,0.14)}}if(u.openUp){
   try{
    const matD=u.glass?glassU():fm;
    const piv=new THREE.Group();piv.position.set(0,pl+bh,fz);
    const flap=new THREE.Mesh(new THREE.BoxGeometry(w*0.99,bh*0.99,0.02),matD);
    flap.position.set(0,-bh/2,0.012);flap.castShadow=true;flap.receiveShadow=true;
    piv.rotation.x=-1.35;piv.add(flap);g.add(piv);
    const armM=mat('#b9bcc0',{m:0.7,r:0.3});
    const a1=new THREE.Mesh(new THREE.CylinderGeometry(0.007,0.007,0.17,8),armM);a1.position.set(w*0.3,pl+bh*0.86,fz+0.09);a1.rotation.x=0.85;g.add(a1);
    const a2=new THREE.Mesh(new THREE.CylinderGeometry(0.007,0.007,0.17,8),armM);a2.position.set(-w*0.3,pl+bh*0.86,fz+0.09);a2.rotation.x=0.85;g.add(a2);
    if(u.racks){
     const rodM=mat('#c9ced4',{m:0.85,r:0.25});
     for(let r2=0;r2<2;r2++){const yy=pl+bh*(0.32+0.34*r2);
      const rl=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,Math.max(0.05,w-0.04),8),rodM);rl.rotation.z=Math.PI/2;rl.position.set(0,yy,fz-0.12);g.add(rl);
      const rl2=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,Math.max(0.05,w-0.04),8),rodM);rl2.rotation.z=Math.PI/2;rl2.position.set(0,yy,fz-0.05);g.add(rl2)}
     for(let q=0;q<5;q++){const xx=-w/2+0.05+q*(w-0.1)/4;const dv=new THREE.Mesh(new THREE.BoxGeometry(0.006,bh*0.55,0.16),rodM);dv.position.set(xx,pl+bh*0.45,fz-0.09);g.add(dv)}
    }
   }catch(e){}
  }
  if(k==='corner'){const sd=d-0.02;for(let i=0;i<2;i++){B(0.018,bh-0.006,sd/2-0.006,fm,w/2+0.009,pl+bh/2,-sd/4+sd*i/2,g);
    handle(g,w/2+0.024,pl+bh*0.8,-sd/4+sd*i/2+(i?0.03:-0.03),true,0.12)}}
  const cw=k==='island'?d+0.1:Math.max(d+0.02,0.60);
  if(!FRAME_ONLY&&!u.nc&&!(S.cont&&k!=='island'))B(w+0.002,ct,cw,counterMat(),0,h-ct/2,k==='island'?0.0:0.01,g);
  if(u.st)drawSt(g,w,d,h,0.1);

  if(k==='sink'){B(w*0.55,0.004,d*0.6,mat('#8c99a3',{m:0.7,r:0.3}),-w*0.08,h+0.001,0,g);const tp=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.013,0.2,8),mat('#aeb2b8',{m:0.9,r:0.2}));tp.position.set(w*0.32,h+0.1,-d*0.28);g.add(tp);B(0.015,0.015,0.1,mat('#aeb2b8',{m:0.9}),w*0.32,h+0.2,-d*0.23,g)}
  if(k==='hob'){const hb=mat('#111');[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.006,16),hb);c.position.set(p[0]*Math.min(0.15,w*0.22),h+0.004,p[1]*0.12);g.add(c)})}
 }else if(k==='wall'||k==='micro'){
  {const PT3=PT_;const c3=(y0c,hhc)=>{B(PT3,hhc,d,bm,-w/2+PT3/2,y0c+hhc/2,0,g);B(PT3,hhc,d,bm,w/2-PT3/2,y0c+hhc/2,0,g);B(Math.max(0.01,w-2*PT3),PT3,d,bm,0,y0c+PT3/2,0,g)} /* أيمن ٨ ديسمبر: مفيش سقف للعلوية، شاسيه فقط */;c3(e,h);backPanel(g,w,d,e,h,bm);drawShelves(g,u,w,d,e,h,bm)}const fz=d/2+DT_/2+0.001,n=u.doors||1,dw=w/n;
  /* نيش ميكروويف بضلفة (أيمن ١١ ديسمبر): فتحة تحت للميكروويف + باب فوقها */
  const mO=k==='micro'?Math.max(0.30,Math.min(0.42,h-0.24)):0;
  const hh=k==='micro'?(h-mO):h;
  const dy0=k==='micro'?(e+mO):e;
  if(k==='micro'){B(w-0.02,0.02,d-0.02,bm,0,e+mO,0,g);B(w-0.03,h-mO-0.02,d-0.03,mat('#23262a',{r:0.6}),0,e+mO/2,-d/2+0.035,g)}
  for(let i=0;i<n;i++){doorFace(g,dw,hh,DT_,-w/2+dw*i+dw/2,dy0+hh/2,fz,fm,frM,u.glass?glassU():null);if(UM.mA.seam&&!u.glass)seamL(g,-w/2+dw*i+dw/2,dy0+hh*0.5,dw*0.96,fz);
   handle(g,-w/2+dw*i+(n>1?(i%2?0.035:dw-0.035):dw-0.035),dy0+0.07,fz,true,0.12)}
  if(u.div&&!(u.gc&&u.gc.length)){for(let i=1;i<=u.div;i++)B(0.016,hh-0.02,d-0.03,bm,-w/2+w*i/(u.div+1),e+hh/2,0,g)}
  if(u.k==='ap_heater'||u.vent){/* فتحات تهوية في الضلفة نفسها: صف تحت وصف فوق */
   const vM=mat('#454b52',{r:0.55,m:0.2});
   for(let vi=-2;vi<=2;vi++){
    B(0.06,0.018,0.006,vM,vi*w*0.165,e+0.06,fz+0.022,g);
    B(0.06,0.018,0.006,vM,vi*w*0.165,e+hh-0.06,fz+0.022,g);
   }
  }
  if(S.led){B(w-0.04,0.012,0.04,mat('#fff3c4',{e:'#ffd75a',r:0.4}),0,e-0.008,d/2-0.06,g)}
 }else if(k==='tall'){
  {const PT4=PT_;const c4=(y0c,hhc)=>{B(PT4,hhc,d,bm,-w/2+PT4/2,y0c+hhc/2,0,g);B(PT4,hhc,d,bm,w/2-PT4/2,y0c+hhc/2,0,g);B(Math.max(0.01,w-2*PT4),PT4,d,bm,0,y0c+PT4/2,0,g)};c4(0,h)}const fz=d/2+DT_/2+0.001,n=u.doors||1,dw=w/n;
  for(let r=0;r<2;r++){const y0=r?h*0.45:0.02,hh=r?h*0.55:h*0.45-0.02;for(let i=0;i<n;i++){doorFace(g,dw,hh,DT_,-w/2+dw*i+dw/2,y0+hh/2,fz,fm,frM);if(UM.mA.seam)seamL(g,-w/2+dw*i+dw/2,y0+hh*0.5,dw*0.96,fz);handle(g,-w/2+dw*i+dw-0.035,r?y0+0.1:y0+hh-0.08,fz,true,0.14)}}
 }else if(k==='oven'){
  B(w,h,d,bm,0,h/2,0,g);const fz=d/2+DT_/2+0.001;
  B(w,h*0.32,DT_,fm,0,h*0.16,fz,g);B(w,h*0.30,DT_,fm,0,h*0.85,fz,g);
  B(w-0.03,0.45,0.02,mat('#1a1a1a',{r:0.3}),0,h*0.55,fz,g);B(w-0.12,0.28,0.024,mat('#3a4048',{r:0.15,m:0.4}),0,h*0.54,fz+0.005,g);B(w-0.08,0.05,0.022,mat('#2a2a2a'),0,h*0.7,fz+0.002,g);
 }else if(k==='fridge'){
  const sm=mat(u.col||S.front||'#FAF8F3',{m:0.06,r:0.45});B(w,h,d,sm,0,h/2,0,g);B(w,0.008,0.01,mat('#7a7e84'),0,h*0.65,d/2+0.006,g);
  if(u.two){B(0.008,h*0.99,0.01,mat('#7a7e84'),0,h/2,d/2+0.006,g);B(0.015,h*0.4,0.03,mat('#555'),-0.04,h*0.45,d/2+0.02,g);B(0.015,h*0.4,0.03,mat('#555'),0.04,h*0.45,d/2+0.02,g)}
  else{B(0.015,h*0.25,0.03,mat('#555'),w/2-0.06,h*0.8,d/2+0.02,g);B(0.015,h*0.25,0.03,mat('#555'),w/2-0.06,h*0.4,d/2+0.02,g)}
 }else if(k==='hood'){
  B(w,h,d,mat('#b9bcc0',{m:0.7,r:0.35}),0,e+h/2,0,g);const ch=S.room.h*M-e-h;B(0.3,Math.max(0.1,ch),0.26,mat('#b9bcc0',{m:0.7,r:0.35}),0,e+h+ch/2,-d/2+0.15,g);
 }else if(k==='shelf'){
  if(u.dr){
   const stl=mat('#c9ccd1',{m:0.85,r:0.22}),dark=mat('#9aa0a6',{m:0.8,r:0.3});
   B(0.022,h,d,stl,-w/2+0.011,e+h/2,0,g);B(0.022,h,d,stl,w/2-0.011,e+h/2,0,g);
   B(w-0.044,0.02,0.02,stl,0,e+h-0.01,d/2-0.01,g);B(w-0.044,0.02,0.02,stl,0,e+h-0.01,-d/2+0.01,g);
   B(w-0.044,0.02,0.02,dark,0,e+0.012,d/2-0.01,g);
   const nb=Math.max(6,Math.min(20,Math.round(w/0.075)));
   for(let i=0;i<nb;i++){const bx=-w/2+0.03+(w-0.06)*(i/(nb-1));B(0.012,0.014,d-0.03,stl,bx,e+h-0.03,0,g)}
   for(let i=1;i<4;i++){B(w-0.06,0.012,0.012,stl,0,e+h*i/4,0,g)}
  }else mkAcc(g,u,{w:w,d:d,h:h,e:e,fm:fm,bm:bm});
 }else if(k==='window'||k==='door'){
  const fr=mat('#b9bdc3',{m:0.85,r:0.28}),gl=mat('#bfe0f0',{a:0.38,r:0.05}),t2=0.045;
  B(w,t2,d,fr,0,e+t2/2,0,g);B(w,t2,d,fr,0,e+h-t2/2,0,g);B(t2,h,d,fr,-w/2+t2/2,e+h/2,0,g);B(t2,h,d,fr,w/2-t2/2,e+h/2,0,g);
  const n=u.panes||1;B(w-2*t2,h-2*t2,0.01,gl,0,e+h/2,0,g);
  for(let i=1;i<n;i++)B(0.035,h-t2,d*0.8,fr,-w/2+w*i/n,e+h/2,0,g);
  if(u.transom)B(w-2*t2,0.04,d*0.9,fr,0,e+h*0.72,0,g);
  if(k==='door')B(0.02,0.14,0.04,mat('#555'),w/2-0.12,e+1.0,0.03,g);
 }
 if(String(u.id)===String(sel)&&g.userData.faces){
  const cm=new THREE.MeshBasicMaterial({color:0xffd21e});
  const hm=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
  g.userData.faces.forEach((f,i)=>{const c=new THREE.Mesh(new THREE.SphereGeometry(0.05,16,12),cm);
   c.position.set(f.pv.position.x+f.w/2,f.pv.position.y,f.pv.position.z+0.10);
   c.userData.circ={uid:u.id,idx:i};g.add(c);
   const hp=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),hm);
   hp.position.copy(c.position);hp.userData.circ={uid:u.id,idx:i};g.add(hp)});
 }
 g.position.set(u.x*M,BASEISH(k)?e:0,u.y*M);g.rotation.y=(u.rot||0)*Math.PI/180;
 try{if(e>0.001){g.updateMatrixWorld(true);const _bb=new THREE.Box3().setFromObject(g);if(_bb.min.y<0.01)g.position.y+=e}}catch(_){}
 return g}
const GAP=0.006;

let OPENTK=0;
function animOpen(){
 if(OPENTK)return;OPENTK=1;
 const step=()=>{
  let busy=false;
  unitsG.children.forEach(gu=>{(gu.userData.faces||[]).forEach(f=>{
   if(f.drawer){const tz=f.pv.userData.bz+(f.open?0.34:0);const dz=tz-f.pv.position.z;if(Math.abs(dz)>0.001){f.pv.position.z+=dz*0.22;busy=true}}
   else{const A=f.ax||'y',D=f.dir||-1;const tr=f.open?D*1.25:0;const dr=tr-(A==='x'?f.pv.rotation.x:f.pv.rotation.y);if(Math.abs(dr)>0.004){if(A==='x')f.pv.rotation.x+=dr*0.22;else f.pv.rotation.y+=dr*0.22;busy=true}}
  })});
  if(busy){render3();requestAnimationFrame(step)}else{OPENTK=0;render3()}
 };
 requestAnimationFrame(step)
}
function closeFaces(uid){
 if(uid){delete UOPEN[uid]}else{for(const k in UOPEN)delete UOPEN[k]}
 unitsG.children.forEach(gu=>{if(!uid||(gu.userData.uid===uid))(gu.userData.faces||[]).forEach(f=>f.open=false)});
 animOpen()
}
function facesState(uid){
 try{const gu=unitsG&&unitsG.children.find(g=>g.userData.uid===uid);const fs=(gu&&gu.userData.faces)||[];
  if(fs.length)return fs.some(f=>f.open)?1:0}catch(e){}
 const u=find(uid);return (u&&u.fopen)?1:0
}
function toggleFaces(uid){
 const open=!facesState(uid);
 try{const gu=unitsG.children.find(g=>g.userData.uid===uid);const fs=(gu&&gu.userData.faces)||[];
  if(fs.length){UOPEN[uid]=[];fs.forEach((f,i)=>{f.open=open;UOPEN[uid][i]=open});animOpen()}}catch(e){}
 const u=find(uid);if(u)u.fopen=open?1:0;
 return open
}
function mkLay(g,u,o){
 const w=o.w,d=o.d,h=o.h,e=o.e,fm=o.fm,bm=o.bm,sm=o.sm||o.bm,smf=o.smf||o.fm,nm=o.nm||o.bm,NS=o.NS||0.018,frM=o.frM||fm,base=LAYER(u.kind)==='b',SEAM=!!(o.UM&&o.UM.mA&&o.UM.mA.seam);
 const pl=0.1,ct=0.04,bh=base?h-pl-ct:h,hh=base?bh:h,y0=base?pl:e;
 const PT=PT_;
 const carc=(y0c,hhc)=>{(function(){[-1,1].forEach(function(sx){const xx=sx*(w/2-NS/2);B(NS,hhc,0.018,bm,xx,y0c+hhc/2,d/2-0.009,g);B(NS,hhc,0.018,bm,xx,y0c+hhc/2,-d/2+0.009,g);B(NS,hhc,Math.max(0.02,d-0.036),nm,xx,y0c+hhc/2,0,g)})})();
  B(Math.max(0.01,w-2*NS),PT,d,bm,0,y0c+PT/2,0,g);B(Math.max(0.01,w-2*NS),PT,d,bm,0,y0c+hhc-PT/2,0,g)};
 if(base){B(w-0.02,pl,d-0.06,mat('#2b2a27'),0,pl/2,-0.02,g);carc(pl,bh)}
 else{carc(e,h)}
 if(!u.nb)backPanel(g,w,d,base?pl:e,base?bh:h,nm,NS);drawShelves(g,u,w,d,base?pl:e,base?bh:h,bm,sm,smf);
 const cols=layCols(u),n=cols.length,_ws=layWidths(u),fz=d/2+DT_/2+0.001;
 const seamM=new THREE.MeshStandardMaterial({color:fm.color.clone().multiplyScalar(0.42),roughness:0.85}),seam=(x,y,sw,sh)=>B(sw,sh,0.0016,seamM,x,y,fz+0.0096,g);
 let _xc=-w/2;
 cols.forEach((toks,ci)=>{
  const cw=_ws[ci]*w,x0=_xc;_xc+=cw;
  const rhs=layRows(toks,hh,u,ci);let y=y0;
  if(!toks.some(t=>t==='O'||t==='L'))B(cw-0.004,hh-0.004,0.002,seamM,x0+cw/2,y0+hh/2,fz-0.004,g);
  toks.forEach((tk,i)=>{const rh=rhs[i];if(!rh||rh<=0.005)return;
   const cx=x0+cw/2,cy=y+rh/2;
   if(tk==='d'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,fm,frM);if(SEAM)seamL(g,cx,cy,cw*0.94,fz);handle(g,cx,y+rh*0.72,fz,false,Math.min(0.3,cw*0.5))}
   else if(tk==='D'){const fc=faceOf(u,ci,i);
    const gM=(fc==='g')?mat('#cfe3ee',{a:0.5,r:0.1}):null, aM=(fc==='a')?mat('#c9ccd1',{m:0.6,r:0.35}):null;
    doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,aM||fm,frM,gM,(fc==='g'?glassFrameMM():null));
    if(SEAM&&fc!=='g')seamL(g,cx,cy,cw*0.94,fz);handle(g,x0+cw-0.045,y+rh*0.78,fz,true,0.14)}
   else if(tk==='G'){B(cw,rh,0.018,mat('#cfe3ee',{a:0.5,r:0.1}),cx,cy,fz,g);B(cw-0.03,0.02,0.02,mat('#8a8f96',{m:0.6}),cx,y+0.02,fz+0.012,g)}
   else if(tk==='O'){B(cw-0.012,0.014,d-0.05,mat('#d9d4c6',{r:0.6}),cx,y+0.007,0,g)}
   else if(tk==='U'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,y+rh/2,fz,fm,frM);B(cw-0.06,0.01,0.014,mat('#9a9da3',{m:0.8,r:0.3}),cx,y+0.03,fz+0.014,g)}
   else if(tk==='L'){B(cw-0.012,0.014,d-0.05,mat('#d9d4c6',{r:0.6}),cx,y+0.007,0,g);B(cw-0.03,0.008,0.03,mat('#fff3c4',{e:'#ffd75a',r:0.4}),cx,y+rh-0.014,d/2-0.05,g);B(cw-0.012,0.014,d-0.05,mat('#d9d4c6',{r:0.6}),cx,y+rh*0.5,0,g)}
   else if(tk==='B'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,fm,frM);B(cw-0.05,0.012,0.01,mat('#8a8f96',{m:0.6}),cx,y+rh*0.86,fz+0.012,g);handle(g,cx,y+rh*0.72,fz,false,Math.min(0.3,cw*0.5))}
   else if(tk==='W'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,fm,frM);B(cw-0.04,0.05,0.012,mat('#1e1e1e',{r:0.3}),cx,y+rh*0.92,fz+0.011,g);handle(g,cx,y+rh*0.55,fz,false,Math.min(0.34,cw*0.6))}
   else if(tk==='T'){B(cw-GAP,rh-GAP,DT_,fm,cx,cy,fz,g);for(let q=1;q<6;q++)seam(cx,y+rh*q/6,cw,0.004)}
   else if(tk==='R'){B(cw-0.012,0.014,d-0.05,mat('#d9d4c6',{r:0.6}),cx,y+0.007,0,g);B(cw-0.012,0.014,d-0.05,mat('#d9d4c6',{r:0.6}),cx,y+rh*0.55,0,g)}
   else if(tk==='K'){B(cw-GAP,rh-GAP,DT_,fm,cx,cy,fz,g);const kn=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.02,16),mat('#9a9da3',{m:0.8,r:0.3}));kn.rotation.x=Math.PI/2;kn.position.set(cx,y+rh*0.5,fz+0.014);g.add(kn)}
   else if(tk==='M'){B(cw-0.02,rh*0.62,0.02,mat('#1a1a1a',{r:0.35}),cx,y+rh*0.55,fz,g);B(cw-0.03,0.012,d-0.05,mat('#2b2b2b'),cx,y+rh*0.24,0,g)}
   else if(tk==='V'){B(cw-0.006,rh*0.5,DT_,fm,cx,y+rh*0.25,fz,g);B(cw-0.03,0.4,0.02,mat('#1a1a1a',{r:0.3}),cx,y+rh*0.72,fz,g);B(cw-0.12,0.24,0.024,mat('#3a4048',{r:0.15,m:0.4}),cx,y+rh*0.72,fz+0.006,g)}
   else if(tk==='F'){const sm=mat('#dfe3e8',{m:0.6,r:0.3});B(cw-0.006,rh-0.006,0.02,sm,cx,cy,fz,g);B(cw-0.05,0.008,0.012,mat('#7a7e84'),cx,y+rh*0.62,fz+0.008,g);B(0.014,0.22,0.03,mat('#555'),x0+cw-0.05,y+rh*0.8,fz+0.02,g)}
   else if(tk==='S'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,fm,frM);if(SEAM)seamL(g,cx,cy,cw*0.94,fz);handle(g,x0+cw-0.045,y+rh*0.78,fz,true,0.14)}
   else if(tk==='H'){doorFace(g,cw-GAP,rh-GAP,DT_,cx,cy,fz,fm,frM);if(SEAM)seamL(g,cx,cy,cw*0.94,fz);handle(g,x0+cw-0.045,y+rh*0.78,fz,true,0.14)}
   if(i>0&&'dDGUBWKSHFTMV'.includes(tk))seam(cx,y,cw,0.0045);
   y+=rh});
  if(ci>0)seam(x0,y0+hh/2,0.0045,hh)});
 if(base){const cw2=u.kind==='island'?d+0.1:d+0.02;if(!FRAME_ONLY){try{const _cs=contactShadow(w*100,cw2*100);if(_cs){_cs.position.set(0,0.0018,0.01);g.add(_cs)}}catch(e){}}if(!FRAME_ONLY&&!u.nc&&!(S.cont&&u.kind!=='island')){
  const cmat=counterMat();
  B(w+0.002,ct,cw2,cmat,0,h-ct/2,0.01,g);
  /* حرف السطح مدور من قدام */
  try{const lip=new THREE.Mesh(new THREE.CylinderGeometry(ct/2,ct/2,w+0.002,14),cmat);lip.rotation.z=Math.PI/2;lip.position.set(0,h-ct/2,0.01+cw2/2);lip.castShadow=true;lip.receiveShadow=true;g.add(lip)}catch(e){}
  /* وزرة 10 سم على الحيطة */
  if(u.kind!=='island'&&!(S.cont))B(w+0.002,0.10,0.02,cmat,0,h+0.05,0.01-cw2/2,g);
 }
  if(u.kind==='sink'){
   const steel=mat('#e6ebef',{m:0.45,r:0.35}),dark=mat('#9aa2a9',{m:0.5,r:0.35});
   const sw=Math.min(w*0.6,0.52), sd=Math.min(d*0.6,0.4), rim=0.015;
   B(sw+2*rim,0.008,sd+2*rim,steel,0,h+0.004,0.01,g);            /* إطار ستانلس */
   B(sw,0.16,sd,dark,0,h-0.078,0.01,g);                          /* الحوض غويط */
   B(sw-0.02,0.006,sd-0.02,mat('#8f979f',{m:0.8,r:0.3}),0,h-0.155,0.01,g);
   try{const dr=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.008,18),mat('#3a4048',{m:0.7,r:0.35}));dr.position.set(0,h-0.152,0.01);g.add(dr)}catch(e){}
   /* حنفية قوس */
   const fz2=0.01-sd/2-0.05;
   try{
    const base=new THREE.Mesh(new THREE.CylinderGeometry(0.026,0.03,0.03,18),steel);base.position.set(0,h+0.012,fz2);g.add(base);
    const col=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.013,0.26,18),steel);col.position.set(0,h+0.15,fz2);col.castShadow=true;g.add(col);
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.17,18),steel);arm.rotation.x=Math.PI/2;arm.position.set(0,h+0.27,fz2+0.085);g.add(arm);
    const tip=new THREE.Mesh(new THREE.CylinderGeometry(0.010,0.008,0.05,14),steel);tip.position.set(0,h+0.25,fz2+0.17);g.add(tip);
    const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.09,12),steel);hd.rotation.z=Math.PI/2;hd.position.set(0.045,h+0.10,fz2);g.add(hd);
   }catch(e){}
  }
  if(u.kind==='hob'){
   const hb=mat('#111'),gl=mat('#0b0b0c',{r:0.12,m:0.35});
   B(Math.min(w*0.92,0.72),0.008,Math.min(d*0.86,0.5),gl,0,h+0.004,0.01,g);   /* زجاج البوتاجاز */
   [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){
    const cx2=q[0]*Math.min(0.16,w*0.24), cz2=0.01+q[1]*0.12;
    try{const ring=new THREE.Mesh(new THREE.TorusGeometry(0.055,0.006,8,20),mat('#2a2a2a',{m:0.6,r:0.4}));ring.rotation.x=Math.PI/2;ring.position.set(cx2,h+0.012,cz2);g.add(ring)}catch(e){}
    const c2=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.008,18),hb);c2.position.set(cx2,h+0.012,cz2);g.add(c2);
   });
  }}
}
const imgCache={};
function mkTex(img){const t=new THREE.Texture(img);t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANISO||4;return t}
function texFrom(dataUrl,rx,ry,ox,oy){
 if(!dataUrl)return null;
 let t=imgCache[dataUrl];
 if(!t){const im=new Image();im.onload=()=>{imgCache[dataUrl]=mkTex(im);try{build3();render3()}catch(e){}};im.src=dataUrl;return null}
 t=t.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.offset.set(ox||0,oy||0);return t
}
function floorTex(hex){const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');x.fillStyle=hex;x.fillRect(0,0,256,256);
 for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,'+(0.03+((i*37)%5)*0.012)+')';x.fillRect(0,i*32,256,32)}x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;for(let i=0;i<8;i++){x.beginPath();x.moveTo(0,i*32);x.lineTo(256,i*32);x.stroke();x.beginPath();x.moveTo(((i*83)%256),i*32);x.lineTo(((i*83)%256),i*32+32);x.stroke()}
 const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.colorSpace=THREE.SRGBColorSpace;return tx}
let _fst=null;function floorShadowTex(){if(_fst)return _fst;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.shadowColor='rgba(0,0,0,0.55)';x.shadowBlur=18;x.fillStyle='#000';x.fillRect(34,34,60,60);x.globalCompositeOperation='destination-in';x.fillStyle='#000';x.fillRect(0,0,128,128);_fst=new THREE.CanvasTexture(c);return _fst}
function ctRuns(){
 const out=[];
 ['A','B','C','D'].forEach(wl=>{
  const us=S.units.filter(u=>wallOf(u)===wl&&(BASEISH(u.kind)||UNDERC(u.kind))&&u.kind!=='island'&&u.kind!=='hob'&&!u.nc&&!u.hid&&!(S.iso&&u.id!==S.iso));
  if(!us.length)return;
  const arr=us.map(u=>({a0:along(u),a1:along(u)+u.w,d:u.d,h:u.h})).sort((p,q)=>p.a0-q.a0);
  let cur=null;
  arr.forEach(x=>{
   if(cur&&x.a0<=cur.a1+2){cur.a1=Math.max(cur.a1,x.a1);cur.d=Math.max(cur.d,x.d);cur.h=Math.max(cur.h,x.h)}
   else{if(cur&&cur.a1-cur.a0>1)out.push(cur);cur={w:wl,a0:x.a0,a1:x.a1,d:x.d,h:x.h}}
  });
  if(cur&&cur.a1-cur.a0>1)out.push(cur);
 });
 return out;
}
function ctArmMode(arr){const m={};arr.forEach(u=>{const d=Math.round(u.d);m[d]=(m[d]||0)+1});let best=null,bn=-1;for(const k in m){if(m[k]>bn){bn=m[k];best=+k}}return best||55}
function buildLTop(){
 try{
  const R=S.room,wall=u=>wallOf(u);
  const CTK=['base','drawer','sink','corner','mix','hob','cooker'];
  const base=S.units.filter(u=>!u.hid&&CTK.indexOf(u.kind)>=0&&!u.nc&&!(S.iso&&u.id!==S.iso));
  const B=base.filter(u=>wall(u)==='B'),C=base.filter(u=>wall(u)==='C');
  if(!B.length||!C.length)return null;
  const dB=ctArmMode(B),dC=ctArmMode(C);
  const xb1=Math.max.apply(null,B.map(u=>foot(u).x1));
  let zc0=Math.min.apply(null,C.map(u=>foot(u).y0));
  const _hob=S.units.filter(u=>!u.hid&&(u.kind==='hob'||String(u.k||'')==='ap_cooker'||u.kind==='cooker'))[0];
  if(_hob){const _hf=foot(_hob);if(_hf.y0>0&&_hf.y0<zc0)zc0=_hf.y1}
  const hmax=ctArmMode(base.map(u=>({d:u.h})));
  const _MB=(S.marble&&typeof S.marble==='object')?S.marble:{};
  const MBH=(+_MB.h>0?+_MB.h:100), MBT=(+_MB.t>0?+_MB.t:5), MBSH=(_MB.shape==='I'?'I':'L'), MBSEG=(+_MB.segs>0?Math.round(+_MB.segs):1);
  const m=0.01;
  const sh=new THREE.Shape();
  const P=(MBSH==='I')?[[0,R.d-dB],[xb1,R.d-dB],[xb1,R.d],[0,R.d]]
    :[[0,zc0],[dC,zc0],[dC,R.d-dB],[xb1,R.d-dB],[xb1,R.d],[0,R.d]];
  P.forEach((q,i)=>{const X=q[0]*m,Z=q[1]*m;if(i)sh.lineTo(X,Z);else sh.moveTo(X,Z)});sh.closePath();
  const holes=[];
  S.units.forEach(u=>{if(u.hid)return;const k=u.kind,kk=String(u.k||'');
   const isSink=(k==='sink'),isHob=(k==='hob'||kk==='ap_cooker'||k==='cooker');
   if(!isSink&&!isHob)return;
   const f=foot(u),cx=(f.x0+f.x1)/2*m,cz=(f.y0+f.y1)/2*m;
   const ww=(f.x1-f.x0)*m,dd=(f.y1-f.y0)*m;
   const fw=ww*(isSink?0.66:1.0),fd=dd*(isSink?0.52:1.0);
   const x0h=Math.max(1.5,cx-fw/2),x1h=Math.min(dC-1.5,cx+fw/2);
   const y0h=Math.max(zc0+1.5,cz-fd/2),y1h=Math.min(R.d-1.5,cz+fd/2);
   if(x1h-x0h<8||y1h-y0h<8)return;
   const cxh=(x0h+x1h)/2*m,czh=(y0h+y1h)/2*m,fwh=(x1h-x0h)*m,fdh=(y1h-y0h)*m;
   const hp=new THREE.Path();
   hp.moveTo(cxh-fwh/2,czh-fdh/2);hp.lineTo(cxh+fwh/2,czh-fdh/2);hp.lineTo(cxh+fwh/2,czh+fdh/2);hp.lineTo(cxh-fwh/2,czh+fdh/2);hp.closePath();
   holes.push(hp)});
  try{(Array.isArray(_MB.holes)?_MB.holes:[]).forEach(function(hh){
   var w0=+hh.w||0,d0=+hh.d||0;if(w0<4||d0<4)return;
   var cx0=(+hh.x||0)*m,cz0=(+hh.z||0)*m,hw=w0*m/2,hd=d0*m/2;
   if(cx0-hw<0.005||cz0-hd<0.005)return;
   var hp2=new THREE.Path();
   hp2.moveTo(cx0-hw,cz0-hd);hp2.lineTo(cx0+hw,cz0-hd);hp2.lineTo(cx0+hw,cz0+hd);hp2.lineTo(cx0-hw,cz0+hd);hp2.closePath();
   holes.push(hp2);
  })}catch(e){}
  holes.forEach(h=>sh.holes.push(h));
  const geo=new THREE.ExtrudeGeometry(sh,{depth:MBT*m,bevelEnabled:false,curveSegments:1});
  const mesh=new THREE.Mesh(geo,counterMat());
  mesh.rotation.x=Math.PI/2;
  mesh.position.y=MBH*m;
  mesh.castShadow=true;mesh.receiveShadow=true;
  const grp=new THREE.Group();grp.add(mesh);
  if(MBSEG>1){
   try{const jm=new THREE.MeshStandardMaterial({color:0x9a978d,roughness:0.85,metalness:0.05});
    for(let i=1;i<MBSEG;i++){const xx=(dC+(xb1-dC)*i/MBSEG)*m;
     const jl=new THREE.Mesh(new THREE.BoxGeometry(0.006,MBT*m*0.9,Math.max(0.02,(R.d-dB))*m*0.96),jm);
     jl.position.set(xx,(MBH-MBT*0.5)*m,(R.d-dB/2)*m);grp.add(jl)}}catch(e){}
  }
  return grp;
 }catch(e){return null}
}
function build3(){try{kdProvChip()}catch(_){}
 const CFG0=mkCfg();PT_=CFG0.panel/1000;DT_=CFG0.door/1000;
 if(!init3())return;
 try{if(!scene.environment){var _ec=document.createElement('canvas');_ec.width=64;_ec.height=32;var _ex=_ec.getContext('2d');var _g=_ex.createLinearGradient(0,0,0,32);_g.addColorStop(0,'#ffffff');_g.addColorStop(0.45,'#d9dde1');_g.addColorStop(0.56,'#9aa0a6');_g.addColorStop(1,'#43484e');_ex.fillStyle=_g;_ex.fillRect(0,0,64,32);var _et=new THREE.CanvasTexture(_ec);_et.mapping=THREE.EquirectangularReflectionMapping;try{if(THREE.SRGBColorSpace)_et.colorSpace=THREE.SRGBColorSpace}catch(e2){}scene.environment=_et;try{scene.environmentIntensity=1.1}catch(e3){}}}catch(e){}
 const M=0.01,R=S.room;
 [roomG,unitsG].forEach(gr=>{while(gr.children.length){const c=gr.children.pop();c.traverse&&c.traverse(o=>{if(o.geometry)o.geometry.dispose()})}});
 let ft=S.floorImg?texFrom(S.floorImg,R.w/((S.floorTile&&S.floorTile.w)||60),R.d/((S.floorTile&&S.floorTile.h)||60),(S.floorTile&&S.floorTile.ox)||0,(S.floorTile&&S.floorTile.oy)||0):null;
 if(!ft){ft=floorTex(S.floor);ft.repeat.set(R.w/100,R.d/100)}
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(R.w*M,R.d*M),new THREE.MeshStandardMaterial({map:ft,roughness:0.42,metalness:0.04,envMapIntensity:0.75}));fl.rotation.x=-Math.PI/2;fl.position.set(R.w*M/2,0,R.d*M/2);fl.receiveShadow=true;roomG.add(fl);
 const wm=new THREE.MeshStandardMaterial({color:0xefe9dc,roughness:0.78,envMapIntensity:0.7}),H=R.h*M;
 const wmc={};['A','B','C','D'].forEach(function(k){const cc=(S.wallCol||{})[k];if(cc&&cc.toLowerCase()!=='#f0ebdd')wmc[k]=new THREE.MeshStandardMaterial({color:new THREE.Color(cc),roughness:0.92,envMapIntensity:0.6})});
 const pw=(w,h,x,y,z,ry)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),wm);p.position.set(x,y,z);p.rotation.y=ry;p.receiveShadow=true;roomG.add(p)};
 const addWall=(wl,L,ry)=>{
  const wtw=(S.wallTile&&S.wallTile.w)||60,wth=(S.wallTile&&S.wallTile.h)||60;
 const wmat=(a0,e0,wid,hei)=>{if(!S.wallImg)return wmc[wl]||wm;const t=texFrom(S.wallImg,wid/wtw,hei/wth,a0/wtw,e0/wth);if(!t)return wm;return new THREE.MeshStandardMaterial({map:t,roughness:0.9})};
 const put=(a0,a1,e0,e1)=>{if(a1-a0<=0.5||e1-e0<=0.5)return;const c=(a0+a1)/2;let x,z;
   if(wl==='A'){x=c;z=0}else if(wl==='B'){x=R.w-c;z=R.d}else if(wl==='C'){x=0;z=c}else{x=R.w;z=R.d-c}
   const q=new THREE.Mesh(new THREE.PlaneGeometry((a1-a0)*M,(e1-e0)*M),wm);
   q.material=wmat(a0,e0,a1-a0,e1-e0);q.position.set(x*M,(e0+e1)/2*M,z*M);q.rotation.y=ry;q.receiveShadow=true;roomG.add(q)};
  const ops=S.units.filter(u=>wallOf(u)===wl&&LAYER(u.kind)==='o').map(u=>{const a=along(u);return{a0:Math.max(0,a),a1:Math.min(L,a+u.w),e0:u.e||0,e1:(u.e||0)+u.h}}).filter(o=>o.a1>o.a0).sort((p,q)=>p.a0-q.a0);
  let cur=0;
  ops.forEach(o=>{if(o.a0>cur)put(cur,o.a0,0,R.h);put(o.a0,o.a1,0,o.e0);put(o.a0,o.a1,o.e1,R.h);cur=Math.max(cur,o.a1)});
  if(cur<L)put(cur,L,0,R.h)};
 addWall('A',R.w,0);addWall('B',R.w,Math.PI);addWall('C',R.d,Math.PI/2);addWall('D',R.d,-Math.PI/2);
 {const cm=new THREE.Mesh(new THREE.PlaneGeometry(R.w*M,R.d*M),new THREE.MeshStandardMaterial({color:new THREE.Color(S.ceil||'#F2EDE1'),roughness:0.95,side:THREE.FrontSide}));
  cm.rotation.x=Math.PI/2;cm.position.set(R.w*M/2,R.h*M,R.d*M/2);cm.receiveShadow=true;cm.name='ceil';roomG.add(cm)}
 if(S.win&&S.win.wall&&+S.win.w>0){
  const wl=S.win.wall,WL=(wl==='A'||wl==='B')?R.w:R.d;
  const a0=Math.max(0,Math.min(+S.win.pos||0,WL-20)),ww=Math.min(+S.win.w,WL-a0),c=a0+ww/2,e0=100,e1=Math.min(210,R.h-10);
  if(ww>10&&e1>e0){
   const wg=new THREE.Group();let px,pz,ry;
   if(wl==='A'){px=c*M;pz=0.008;ry=0}else if(wl==='B'){px=R.w*M-c*M;pz=R.d*M-0.008;ry=Math.PI}else if(wl==='C'){px=0.008;pz=c*M;ry=Math.PI/2}else{px=R.w*M-0.008;pz=R.d*M-c*M;ry=-Math.PI/2}
   wg.position.set(px,0,pz);wg.rotation.y=ry;
   const fw=ww*M,fh=(e1-e0)*M,cy=(e0+e1)/2*M;
   const fr=new THREE.Mesh(new THREE.PlaneGeometry(fw+0.09,fh+0.09),mat('#3a3730',{r:0.6,m:0.2}));fr.position.set(0,cy,0.002);wg.add(fr);
   const gl=new THREE.Mesh(new THREE.PlaneGeometry(fw,fh),new THREE.MeshStandardMaterial({color:0xe6f4fb,roughness:0.1,metalness:0.05,transparent:true,opacity:0.55,emissive:0xbfe0ef,emissiveIntensity:0.45}));gl.position.set(0,cy,0.006);wg.add(gl);
   const mu=new THREE.Mesh(new THREE.PlaneGeometry(0.028,fh),mat('#3a3730'));mu.position.set(0,cy,0.009);wg.add(mu);
   const mh=new THREE.Mesh(new THREE.PlaneGeometry(fw,0.028),mat('#3a3730'));mh.position.set(0,cy,0.009);wg.add(mh);
   roomG.add(wg);
  }
 }
 const bs=new THREE.MeshStandardMaterial({color:0xfaf7ef,roughness:0.4});
 S.units.forEach(u=>{if(u.hid||u.kind==='window')return;if(S.iso&&u.id!==S.iso)return;const _gu=mkUnit(u);unitsG.add(_gu);try{tagParts(_gu,u)}catch(e){}});
 try{addLights()}catch(e){}
 let _ltop=null;if(S.cont){try{_ltop=buildLTop()}catch(e){_ltop=null}}
 if(_ltop)unitsG.add(_ltop);
 else if(S.cont)ctRuns().forEach(r=>{
  const L=(r.a1-r.a0)*M,dp=r.d*M,ct=0.05,c=(r.a0+r.a1)/2;
  const bx=new THREE.Mesh(new THREE.BoxGeometry(L,ct,dp),counterMat());bx.castShadow=true;bx.receiveShadow=true;
  if(r.w==='A')bx.position.set(c*M,(r.h+2.5)*M,r.d/2*M);
  else if(r.w==='B')bx.position.set((R.w-c)*M,(r.h+2.5)*M,(R.d-r.d/2)*M);
  else if(r.w==='C'){bx.rotation.y=Math.PI/2;bx.position.set(r.d/2*M,(r.h+2.5)*M,c*M)}
  else{bx.rotation.y=Math.PI/2;bx.position.set((R.w-r.d/2)*M,(r.h+2.5)*M,(R.d-c)*M)}
  unitsG.add(bx)});
 if(S.cont&&!_ltop){try{const _rs=ctRuns();const _hb=_rs.some(r=>r.w==='B'),_hc=_rs.some(r=>r.w==='C');
  if(_hb&&_hc){const _dd=Math.max.apply(null,_rs.map(r=>r.d))*M,_hh=Math.max.apply(null,_rs.map(r=>r.h));
   const _cb=new THREE.Mesh(new THREE.BoxGeometry(_dd,0.05,_dd),counterMat());_cb.castShadow=true;_cb.receiveShadow=true;
   _cb.position.set(_dd/2,(_hh+2.5)*M,R.d*M-_dd/2);unitsG.add(_cb)}}catch(e){}}
 const slatM=mat('#a9764c',{r:0.65,i:0.4}),shM=floorShadowTex();
 S.units.filter(u=>BASEISH(u.kind)&&u.kind!=='island').forEach(u=>{const g2=new THREE.Group();g2.position.set(u.x*M,0,u.y*M);g2.rotation.y=(u.rot||0)*Math.PI/180;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(u.w*M,S.real?0.62:0.55),S.real?mat('#f4f2ec',{r:0.3,i:0.7}):bs);pl.position.set(0,S.real?1.2:1.175,-u.d*M/2+0.002);g2.add(pl);
  roomG.add(g2)});
 if(S.real){S.units.filter(u=>LAYER(u.kind)==='b').forEach(u=>{const f=foot(u);const sp=new THREE.Mesh(new THREE.PlaneGeometry((f.x1-f.x0)*M+0.5,(f.y1-f.y0)*M+0.5),new THREE.MeshBasicMaterial({map:shM,transparent:true,depthWrite:false}));sp.rotation.x=-Math.PI/2;sp.position.set((f.x0+f.x1)/2*M,0.003,(f.y0+f.y1)/2*M);roomG.add(sp)});
  S.units.filter(u=>u.kind==='island').forEach(u=>{const f=foot(u);const lg=new THREE.Group();lg.position.set((f.x0+f.x1)/2*M,0,(f.y0+f.y1)/2*M);const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,0.2,20),mat('#15130f',{r:0.4,m:0.5,i:0.8}));sh.position.y=1.85;lg.add(sh);const bu=new THREE.Mesh(new THREE.SphereGeometry(0.06,12,8),new THREE.MeshBasicMaterial({color:0xfff1c8}));bu.position.y=1.76;lg.add(bu);const rod=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,Math.max(0.1,R.h*M-1.95),6),mat('#222'));rod.position.y=1.95+Math.max(0.1,R.h*M-1.95)/2;lg.add(rod);roomG.add(lg)})}
 if(!S.real){S.units.filter(u=>LAYER(u.kind)==='b'||u.kind==='island').forEach(u=>{const f=foot(u);const sp=new THREE.Mesh(new THREE.PlaneGeometry((f.x1-f.x0)*M+0.5,(f.y1-f.y0)*M+0.5),new THREE.MeshBasicMaterial({map:shM,transparent:true,depthWrite:false,opacity:0.75}));sp.rotation.x=-Math.PI/2;sp.position.set((f.x0+f.x1)/2*M,0.004,(f.y0+f.y1)/2*M);roomG.add(sp)})}
 if(selBox){scene.remove(selBox);selBox=null}
 const su=find(sel);if(su){const f=foot(su),e=(su.e||0),hh=su.h;const bx=new THREE.Box3(new THREE.Vector3(f.x0*M,e*M,f.y0*M),new THREE.Vector3(f.x1*M,(e+hh)*M,f.y1*M));selBox=new THREE.Box3Helper(bx,0xf5c21b);scene.add(selBox)}
 ren.toneMapping=S.real?THREE.ACESFilmicToneMapping:THREE.LinearToneMapping;ren.toneMappingExposure=S.light==='eve'?1.02:1.0;scene.environment=ENV||null;if(S.real)unitsG.traverse(o=>{if(o.material&&'envMapIntensity' in o.material)o.material.envMapIntensity=0.9});
 if(S.light==='eve'){hemi.intensity=0.52;hemi.color.set(0xfff3e0);sun.intensity=1.95;sun.color.set(0xffe0b8);scene.background.set(0xfaf7f0);if(fill){fill.intensity=0.56}}
 else{hemi.intensity=S.real?0.6:1.4;hemi.color.set(0xffffff);sun.intensity=S.real?3.3:1.9;sun.color.set(0xffeed2);scene.background.set(S.real?0xfbfaf6:0xf4f0e6);if(fill){fill.intensity=S.real?0.5:0.9}}
 sun.position.set(R.w*M*0.8,Math.max(4,H*1.8),R.d*M*1.1);sun.target.position.set(R.w*M/2,0,R.d*M/2);
}
function focusUnit(u){
 if(!u||view==='2d')return;
 try{
  const f=foot(u),M=0.01,wall=wallOf(u);
  orb.tx=((f.x0+f.x1)/2)*M;orb.tz=((f.y0+f.y1)/2)*M;orb.ty=1.05;
  const r=Math.max(2.4,Math.min(6.5,(u.w*M)*2.2+1.6));
  orb.r=r;
  if(wall==='A')orb.th=0;else if(wall==='B')orb.th=Math.PI;else if(wall==='C')orb.th=Math.PI/2;else orb.th=-Math.PI/2;
  orb.ph=1.16;
  try{if(document.body.classList.contains('panel-open')){panelRoomFit();render3()}}catch(e){}
  render3();
 }catch(e){}
}
function sceneBox(){
 const M=0.01,us=S.units.filter(function(u){return !u.hid});
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y1=0;
 us.forEach(function(u){const f=foot(u);x0=Math.min(x0,f.x0);x1=Math.max(x1,f.x1);z0=Math.min(z0,f.y0);z1=Math.max(z1,f.y1);y1=Math.max(y1,(u.e||0)+u.h)});
 if(!us.length){x0=0;x1=S.room.w;z0=0;z1=S.room.d;y1=S.room.h}
 x0=Math.min(x0,0);x1=Math.max(x1,S.room.w);z0=Math.min(z0,0);z1=Math.max(z1,S.room.d);
 return {x0:x0*M,x1:x1*M,z0:z0*M,z1:z1*M,y0:0,y1:Math.max(1,y1*M)};
}
function fitScene(margin){
 margin=margin||1.10;
 const b=sceneBox();
 const cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,cz=(b.z0+b.z1)/2;
 const hx=(b.x1-b.x0)/2,hy=(b.y1-b.y0)/2,hz=(b.z1-b.z0)/2;
 const rad=Math.sqrt(hx*hx+hy*hy+hz*hz)||3;
 const fov=((cam&&cam.fov)||48)*Math.PI/180;
 const asp=Math.max(0.2,(cam&&cam.aspect)||1);
 const dv=rad/Math.sin(fov/2);
 const fovH=2*Math.atan(Math.tan(fov/2)*asp);
 const dh=rad/Math.sin(Math.max(0.08,fovH/2));
 let r=Math.max(dv,dh)*margin;
 try{const pf=panelFrame();if(pf&&pf.k)r*=Math.min(1.55,pf.k)}catch(e){}
 r=Math.max(2.2,Math.min(58,r))*0.9;
 orb.tx=cx;orb.ty=cy;orb.tz=cz;orb.r=r;
 return r;
}
function frame3(){
 const R=S.room,M=0.01,us=S.units.filter(u=>!u.hid);
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 us.forEach(u=>{const f=foot(u);x0=Math.min(x0,f.x0);x1=Math.max(x1,f.x1);z0=Math.min(z0,f.y0);z1=Math.max(z1,f.y1)});
 if(!us.length){x0=0;x1=R.w;z0=0;z1=R.d}
 const _b0=sceneBox();orb.tx=(_b0.x0+_b0.x1)/2;orb.tz=(_b0.z0+_b0.z1)/2;orb.ty=(_b0.y0+_b0.y1)/2;
 const wl={};us.forEach(u=>{if(BASEISH(u.kind)&&u.kind!=='island'){wl[wallOf(u)]=(wl[wallOf(u)]||0)+u.w}});
 let mw='A',mx=-1;for(const k in wl)if(wl[k]>mx){mx=wl[k];mw=k}
 const cx=(x0+x1)/2,cz=(z0+z1)/2,Wm=R.w*M,Dm=R.d*M;
 let px=Wm*0.5,pz=-0.9;
 if(mw==='A'){pz=Dm+0.9}else if(mw==='B'){pz=-0.9}else if(mw==='C'){px=Wm+0.9;pz=Dm*0.5}else{px=-0.9;pz=Dm*0.5}
 const dx=px-orb.tx,dz=pz-orb.tz;
 const diag=Math.sqrt(Wm*Wm+Dm*Dm);
 orb.th=Math.atan2(dx,dz);orb.ph=1.28;
 try{fitScene(1.12)}catch(e){orb.r=Math.max(4.0,diag*1.10)}
}
function panelFrame(){
 try{
  if(window.__noPF)return null;
  if(window.innerWidth>900)return null;
  if(view!=='3d')return null;
  if(!document.body.classList.contains('panel-open'))return null;
  const dk=document.getElementById('dock');if(!dk)return null;
  const cv=document.getElementById('c3');if(!cv)return null;
  const h=cv.clientHeight||window.innerHeight||0;
  const dh=dk.offsetHeight||0;
  if(!h||!dh||dh>=h)return null;
  const Hs=Math.max(h*0.34,Math.min(h*0.86,h-dh));
  return {k:1.12*(h/Hs),s:(h-Hs)/h,Hs:Hs};
 }catch(e){return null}
}
function cam3(){
 if(!R3)return;
 if(walk.on){cam.position.set(walk.x,1.6,walk.z);cam.rotation.set(walk.pitch,walk.yaw,0);return}
 const cv=$('c3'),w=cv.clientWidth||300,h=cv.clientHeight||300;
 const a=w/Math.max(1,h),fv=a<0.8?64:48;
 if(cam.fov!==fv)cam.fov=fv;
 cam.aspect=a;cam.updateProjectionMatrix();
 const pf=panelFrame();
 const rr=orb.r*(pf?pf.k:1),sp=Math.sin(orb.ph);
 cam.position.set(orb.tx+rr*sp*Math.sin(orb.th),orb.ty+rr*Math.cos(orb.ph),orb.tz+rr*sp*Math.cos(orb.th));
 cam.lookAt(orb.tx,orb.ty,orb.tz);
 if(pf&&pf.s>0.001){const e=cam.projectionMatrix.elements;e[9]=-pf.s;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
}
function dimClose(){try{const b=document.getElementById('dimed');if(b){b.classList.remove('on');b.innerHTML=''}}catch(e){}}
function dimPos(el){
 const box=document.getElementById('dimed');if(!box||!el)return;
 const r=el.getBoundingClientRect();
 const bw=box.offsetWidth||240,bh=box.offsetHeight||58;
 const VW=Math.min(innerWidth,document.documentElement.clientWidth||innerWidth);
 const VH=innerHeight;
 let lx=Math.round(r.left+r.width/2-bw/2);lx=Math.max(8,Math.min(lx,Math.max(8,VW-bw-8)));
 let ly=Math.round(r.top-bh-10);if(ly<8)ly=Math.round(r.bottom+10);
 if(ly+bh>VH-8)ly=Math.max(8,VH-bh-8);
 box.style.left=lx+'px';box.style.top=ly+'px';
}
function dimEdit(k,el){
 const u=find(sel);if(!u||!el)return;
 let box=document.getElementById('dimed');
 if(!box){box=document.createElement('div');box.id='dimed';document.body.appendChild(box)}
 const nm={w:'العرض',h:'الارتفاع',d:'العمق',e:'عن الأرض'}[k]||'المقاس';
 box.dataset.k=k;
 box.innerHTML='<span class="lbl">'+nm+' (سم)</span><input id="dimin" type="number" inputmode="numeric" step="1" min="0"><button id="dimok" class="y" type="button">تطبيق</button><button id="dimcx" type="button">إلغاء</button>';
 const inp=box.querySelector('#dimin');
 inp.value=String(Math.round(k==='e'?(u.e||0):u[k]));
 box.classList.add('on');
 window.__dimT=el;dimPos(el);
 box.querySelector('#dimok').onclick=function(ev){try{ev.preventDefault();ev.stopPropagation()}catch(_){}dimApply(k,inp.value)};
 box.querySelector('#dimcx').onclick=function(ev){try{ev.preventDefault();ev.stopPropagation()}catch(_){}dimClose()};
 inp.onkeydown=function(ev){if(ev.key==='Enter'){try{ev.preventDefault()}catch(_){}dimApply(k,inp.value)}else if(ev.key==='Escape'){dimClose()}};
 try{inp.focus();inp.select()}catch(e){}
}
function dimApply(k,raw){
 const v=parseFloat(raw);
 const u=find(sel);
 if(!u||!isFinite(v)){dimClose();return}
 snap();
 if(k==='w')u.w=Math.max(20,Math.min(300,v));
 else if(k==='d')u.d=Math.max(20,Math.min(90,v));
 else if(k==='h')u.h=Math.max(20,Math.min(300,v));
 else if(k==='e')u.e=Math.max(0,Math.min(250,v));
 if(u.kind!=='island'){try{const wl=wallOf(u);setAlong(u,wl,Math.max(0,Math.min(wallLen(wl)-u.w,along(u))))}catch(e){}}
 save();refresh();
 try{if(UT.pop==='sz'){const g=function(i){return document.getElementById(i)};if(g('usw'))g('usw').value=Math.round(u.w);if(g('usd'))g('usd').value=Math.round(u.d);if(g('ush'))g('ush').value=Math.round(u.h);if(g('use'))g('use').value=Math.round(u.e||0)}}catch(e){}
 dimClose();
 try{utbUp()}catch(e){}try{dimsUpdate()}catch(e){}
 try{toast(LANG==='ar'?'اتعدل المقاس':'Size updated')}catch(e){}
}
if(!window.__dimOut){window.__dimOut=1;document.addEventListener('pointerdown',function(ev){const b=document.getElementById('dimed');if(!b||!b.classList.contains('on'))return;if(!b.contains(ev.target))dimClose()},true);window.addEventListener('resize',function(){try{dimPos(window.__dimT)}catch(e){}try{utbUp()}catch(e){}});window.addEventListener('orientationchange',function(){try{setTimeout(function(){dimPos(window.__dimT)},250)}catch(e){}})}
function dimsUpdate(){
 try{const b0=document.getElementById('dims');if(b0)b0.style.display='none';const s0=document.getElementById('dimsvg');if(s0)s0.style.display='none'}catch(e){}
 try{
  const box=document.getElementById('dims'),svg=document.getElementById('dimsvg');
  if(!box||!svg)return;
  const u=(sel&&view==='3d'&&!walk.on)?find(sel):null;
  if(!u||u.hid){box.style.display='none';try{dimClose()}catch(e){}return}
  const cv=$('c3'),W=cv.clientWidth||1,H=cv.clientHeight||1,M=0.01;
  const f=foot(u),e=(u.e||0),hh=u.h;
  const x0=f.x0*M,x1=f.x1*M,z0=f.y0*M,z1=f.y1*M,y0=e*M,y1=(e+hh)*M;
  const P=[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]];
  const S=P.map(function(p){const v=new THREE.Vector3(p[0],p[1],p[2]).project(cam);
   return {x:(v.x*0.5+0.5)*W,y:(-v.y*0.5+0.5)*H,z:v.z}});
  let ok=true;S.forEach(function(q){if(!isFinite(q.x)||!isFinite(q.y)||q.z>1)ok=false});
  if(!ok){box.style.display='none';return}
  const dk=document.getElementById('dock');
  const open=document.body.classList.contains('panel-open');
  const sheetTop=open&&dk?dk.getBoundingClientRect().top:H;
  const FACES=[[0,1,5,4],[3,2,6,7],[0,3,7,4],[1,2,6,5]];
  let best=null,bd=1e9;
  FACES.forEach(function(fi){
   const cx=(P[fi[0]][0]+P[fi[1]][0]+P[fi[2]][0]+P[fi[3]][0])/4;
   const cy=(P[fi[0]][1]+P[fi[1]][1]+P[fi[2]][1]+P[fi[3]][1])/4;
   const cz=(P[fi[0]][2]+P[fi[1]][2]+P[fi[2]][2]+P[fi[3]][2])/4;
   const d=Math.hypot(cx-cam.position.x,cy-cam.position.y,cz-cam.position.z);
   if(d<bd){bd=d;best=fi}});
  if(!best){box.style.display='none';return}
  const b0=best[0],b1=best[1],t1=best[2];
  const A=S[b0],B=S[b1],C=S[t1];
  const p0=P[b0];
  const dx=Math.abs(P[b1][0]-P[b0][0]),dz=Math.abs(P[b1][2]-P[b0][2]);
  const flip=function(p){const q=p.slice();if(dx>=dz){q[2]=(Math.abs(p[2]-z0)<Math.abs(p[2]-z1))?z1:z0}else{q[0]=(Math.abs(p[0]-x0)<Math.abs(p[0]-x1))?x1:x0}return q};
  const D3=flip(p0);
  const D=new THREE.Vector3(D3[0],D3[1],D3[2]).project(cam);
  const Dp={x:(D.x*0.5+0.5)*W,y:(-D.y*0.5+0.5)*H};
  const lines=[],labs=[];
  const seg=function(a,b,cls){lines.push('<line x1="'+a.x.toFixed(1)+'" y1="'+a.y.toFixed(1)+'" x2="'+b.x.toFixed(1)+'" y2="'+b.y.toFixed(1)+'"'+(cls?' class="'+cls+'"':'')+'/>')};
  seg(A,B);seg(B,C);seg(A,Dp);
  const mid=function(a,b){return {x:(a.x+b.x)/2,y:(a.y+b.y)/2}};
  const cS={x:(S[best[0]].x+S[best[1]].x+S[best[2]].x+S[best[3]].x)/4,y:(S[best[0]].y+S[best[1]].y+S[best[2]].y+S[best[3]].y)/4};
  const out=function(p,d){const dx=p.x-cS.x,dy=p.y-cS.y,L=Math.hypot(dx,dy)||1;return {x:p.x+dx/L*d,y:p.y+dy/L*d}};
  const put=function(p,txt,ox,oy,k){labs.push({x:p.x+(ox||0),y:p.y+(oy||0),t:txt,k:k||''})};
  put(out(mid(A,B),34),'<b>'+Math.round(u.w)+'</b> سم',0,0,'w');
  put(out(mid(B,C),34),'<b>'+Math.round(u.h)+'</b> سم',0,0,'h');
  put(out(mid(A,Dp),30),'<b>'+Math.round(u.d)+'</b> سم',0,0,'d');
  for(var _pass=0;_pass<4;_pass++){for(var _i=0;_i<labs.length;_i++)for(var _j=_i+1;_j<labs.length;_j++){var _a=labs[_i],_b=labs[_j];var _dx=_b.x-_a.x,_dy=_b.y-_a.y;if(Math.abs(_dx)<64&&Math.abs(_dy)<52){if(Math.abs(_dy)<52&&Math.abs(_dx)<64){_b.x=_a.x+(_dx>=0?66:-66);_b.y=_a.y+(_dy>=0?54:-54)}}}}
  labs.forEach(function(l){l.x=Math.min(Math.max(l.x,64),W-108)});
  if(e>0){
   const fv=new THREE.Vector3(p0[0],0,p0[2]).project(cam);
   const F={x:(fv.x*0.5+0.5)*W,y:(-fv.y*0.5+0.5)*H};
   seg(F,A,'tick');
   put(out(mid(F,A),22),'عن الأرض <b>'+Math.round(e)+'</b>',0,0,'e');
  }
  svg.innerHTML=lines.join('');
  const all=box.querySelectorAll('.dimlb');
  labs.forEach(function(lb,i){
   let el=all[i];
   if(!el){el=document.createElement('div');el.className='dimlb';box.appendChild(el)}
   el.innerHTML=lb.t;
   if(lb.k){el.dataset.k=lb.k;el.style.pointerEvents='auto';
    const openIt=function(ev){try{ev.preventDefault();ev.stopPropagation()}catch(_){}if(el.__t&&Date.now()-el.__t<700)return;el.__t=Date.now();dimEdit(lb.k,el)};
    el.ontouchend=openIt;el.onclick=openIt;try{el.addEventListener('touchend',openIt,{passive:false})}catch(_){}try{el.addEventListener('click',openIt)}catch(_){}
    el.ontouchstart=function(ev){try{ev.stopPropagation()}catch(_){}};
    el.onpointerdown=function(ev){try{ev.stopPropagation()}catch(_){}};
   }else{el.dataset.k='';el.style.pointerEvents='none';el.onclick=null;el.ontouchend=null;el.ontouchstart=null;el.onpointerdown=null}
   const hide=(lb.y<-20||lb.y>sheetTop-8||lb.x<-20||lb.x>W+20);
   el.style.display=hide?'none':'flex';
   const lx=Math.min(Math.max(lb.x,46),W-46);
   const ly=Math.min(Math.max(lb.y,16),Math.max(16,sheetTop-16));
   el.style.left=lx.toFixed(1)+'px';el.style.top=ly.toFixed(1)+'px';
  });
  for(let i=labs.length;i<all.length;i++)all[i].style.display='none';
  box.style.display='block';
 }catch(err){try{const b=document.getElementById('dims');if(b)b.style.display='none'}catch(_){}}
}
function render3(){try{window.__frames=(window.__frames||0)+1}catch(e){}
 try{if(fill&&cam){fill.position.set(cam.position.x,cam.position.y+0.5,cam.position.z);fill.target.position.set(orb.tx,orb.ty,orb.tz);fill.target.updateMatrixWorld();}}catch(e){}

 if(!R3||view==='2d')return;const cv=$('c3'),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 if(cv.width!==Math.round(w*ren.getPixelRatio())||cv.height!==Math.round(h*ren.getPixelRatio())){ren.setSize(w,h,false)}
 cam.aspect=w/h;cam.fov=walk.on?70:((w/Math.max(1,h))<0.8?64:48);cam.updateProjectionMatrix();cam3();try{ueApply()}catch(e){}ren.render(scene,cam);try{utbUp()}catch(e){}try{dimsUpdate()}catch(e){}}
try{window.__perf=function(n){n=n||6;const a=[];for(let i2=0;i2<n;i2++){const t=performance.now();build3();render3();a.push(Math.round(performance.now()-t))}return a}}catch(e){}

/* 3D pointer: drag units / orbit / pinch / tap-select */
(function(){const cv=$('c3');const pts=new Map();let tap=null,pd=0,ud=null,_r3p=0;const _sm=new Set();
 const r3q=function(){if(_r3p)return;_r3p=1;requestAnimationFrame(function(){_r3p=0;
  if(_sm.size){const f=Math.max(0.05,Math.min(1,FEEL.smooth));
   _sm.forEach(function(g){const t=g.userData.sm;if(!t){_sm.delete(g);return}
    g.position.x+=(t.x-g.position.x)*f;g.position.z+=(t.z-g.position.z)*f;
    if(Math.abs(t.x-g.position.x)<0.0012&&Math.abs(t.z-g.position.z)<0.0012){g.position.x=t.x;g.position.z=t.z;g.userData.sm=null;_sm.delete(g)}});
   if(_sm.size)_r3p=0,r3q()}
  try{render3()}catch(e){}})};
 const rc=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
 function ray(e){const r=cv.getBoundingClientRect();rc.setFromCamera(new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1),cam)}
 function hitUnit(e){ray(e);const hs=rc.intersectObjects(unitsG.children,true);if(!hs.length)return null;let o=hs[0].object;while(o&&!(o.userData&&o.userData.uid))o=o.parent;return o?find(o.userData.uid):null}
 function hitUnit2(e){
  const u=hitUnit(e);if(u)return u;
  const p=floorPt(e);if(!p)return null;
  const X=p.x*100,Z=p.z*100;let best=null,bd=1e9;
  S.units.forEach(o=>{if(o.hid)return;const f=foot(o);
   const dx=Math.max(f.x0-X,0,X-f.x1),dz=Math.max(f.y0-Z,0,Z-f.y1);
   const d=Math.hypot(dx,dz);if(d<bd){bd=d;best=o}});
  return (best&&bd<=FEEL.near)?best:null
 }
 window.__scr=function(id){try{const u=find(id);if(!u)return null;const v=new THREE.Vector3(u.x/100,((u.e||0)+u.h*0.5)/100,u.y/100);v.project(cam);const b=cv.getBoundingClientRect();const dist=cam.position.distanceTo(new THREE.Vector3(u.x/100,0.5,u.y/100));return {x:b.left+(v.x+1)/2*b.width,y:b.top+(1-v.y)/2*b.height,w:b.width,h:b.height,wppcm:2*dist*Math.tan((cam.fov*Math.PI/180)/2)/b.height*100}}catch(e){return null}};
 window.__uinfo=function(id){try{const u=find(id);if(!u)return null;const g=unitsG.children.filter(function(x){return x.userData&&x.userData.uid===u.id})[0];return {x:u.x,y:u.y,gx:g?g.position.x:null,gz:g?g.position.z:null}}catch(e){return null}};
 window.__orb=function(){return {th:orb.th,ph:orb.ph,r:orb.r}};
 window.__cols=function(id){try{const g=unitsG.children.filter(function(x){return x.userData&&x.userData.uid===id})[0];if(!g)return null;const m={};g.traverse(function(o){if(o.material&&o.material.color){const h=o.material.color.getHexString();m[h]=(m[h]||0)+1}});return m}catch(e){return null}};
 window.__dg=function(){return {size:pts.size,drag:drag3?{ids:drag3.ids,moved:drag3.moved,k:drag3.k,rx:drag3.rx,rz:drag3.rz,fx:drag3.fx,fz:drag3.fz,e0:drag3.e0}:null}};
 window.__floor=function(cx,cy){try{const p=floorPt({clientX:cx,clientY:cy});return p?1:0}catch(e){return 0}};
 window.__pick=function(cx,cy){try{const u=hitUnit2({clientX:cx,clientY:cy});return u?u.id:null}catch(e){return null}};
 function floorPt(e){ray(e);const p=new THREE.Vector3();return rc.ray.intersectPlane(plane,p)?p:null}
 cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});tap={x:e.clientX,y:e.clientY,t:Date.now(),m:false,u:null};
  if(pts.size===1&&!walk.on&&R3){ray(e);const cs=rc.intersectObjects(unitsG.children,true);let circ=null;for(const h of cs){let o=h.object;if(o.userData&&o.userData.circ){circ=o;break}}
   if(circ){const g=unitsG.children.find(x=>x.userData.uid===circ.userData.circ.uid);const f=g&&g.userData.faces&&g.userData.faces[circ.userData.circ.idx];if(f){f.open=!f.open;(UOPEN[circ.userData.circ.uid]=UOPEN[circ.userData.circ.uid]||[])[circ.userData.circ.idx]=f.open;animOpen()}tap=null;return}}
  if(pts.size===1&&!walk.on&&R3){const u=hitUnit2(e);if(u)tap.u=u;
   try{window.__dbg={hit:u?u.id:0,merge:mergeFrom||0,walk:walk.on,r3:!!R3,floor:!!floorPt(e)}}catch(_){}
   if(mergeFrom&&u&&String(u.id)!==String(mergeFrom)){mergeTwo(mergeFrom,u.id);tap=null;return}
   if(u){ray(e);const hs=rc.intersectObjects(unitsG.children,true);const hp=hs.length?hs[0].point:null;
    const dist=hp?cam.position.distanceTo(hp):cam.position.length();
    const hpx=Math.max(200,cv.clientHeight||600);
    const wpp=2*dist*Math.tan((cam.fov*Math.PI/180)/2)/hpx;
    const rv=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0);rv.y=0;
    if(rv.lengthSq()<1e-6)rv.set(1,0,0);rv.normalize();
    const fv=new THREE.Vector3();cam.getWorldDirection(fv);fv.y=0;
    if(fv.lengthSq()<1e-6)fv.set(0,0,-1);fv.normalize();
    const L=moveSet(u);
    drag3={e0:{x:e.clientX,y:e.clientY},k:wpp*100,rx:rv.x,rz:rv.z,fx:fv.x,fz:fv.z,ids:L.map(function(o){return o.id}),starts:L.map(function(o){return{x:o.x,y:o.y}}),moved:false}}}
  if(pts.size===2){ud=null;const p=[...pts.values()];pd=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)}});
 cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;
  if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>6)tap.m=true;
  if(drag3&&pts.size===1&&!walk.on){
   {const tx=(e.clientX-drag3.e0.x)*FEEL.drag3,ty=(e.clientY-drag3.e0.y)*FEEL.drag3;
    const ddx=(tx*drag3.rx-ty*drag3.fx)*drag3.k,ddz=(tx*drag3.rz-ty*drag3.fz)*drag3.k;
    if(!drag3.moved&&Math.hypot(ddx,ddz)>FEEL.th3){snap();drag3.moved=true;try{if(sun)sun.shadow.autoUpdate=false}catch(_){}}
    if(drag3.moved){
     const L3=drag3.ids.map(function(id){return find(id)}).filter(Boolean);
     const cd3=clampDelta(L3,drag3.starts,ddx,ddz);
     L3.forEach(function(o,i){
      const nx=Math.round(drag3.starts[i].x+cd3.dx),ny=Math.round(drag3.starts[i].y+cd3.dy);
      const ox=o.x,oy=o.y;o.x=nx;o.y=ny;
      const gu=unitsG.children.filter(function(g){return g.userData&&g.userData.uid===o.id})[0];
      if(gu){if(FEEL.smooth>=1){gu.position.x=nx*0.01;gu.position.z=ny*0.01}else{gu.userData.sm={x:nx*0.01,z:ny*0.01};_sm.add(gu)}}
     });
     r3q();
    }
   }
   return;
  }
  if(pts.size===1){if(walk.on){walk.yaw-=dx*0.006;walk.pitch=Math.max(-0.9,Math.min(0.9,walk.pitch-dy*0.004))}else{orb.th-=dx*FEEL.orbitX;orb.ph=Math.max(0.12,Math.min(1.5,orb.ph-dy*FEEL.orbitY))}r3q()}
  else if(pts.size===2&&!walk.on){const q=[...pts.values()];const d=Math.hypot(q[0].x-q[1].x,q[0].y-q[1].y);if(pd>4){orb.r=Math.max(1.2,Math.min(30,orb.r*Math.pow(pd/d,FEEL.pinch)))}pd=d;r3q()}});
 const up=e=>{pts.delete(e.pointerId);
  if(drag3){const m=drag3.moved,ids=drag3.ids;drag3=null;
   _sm.forEach(function(g){const t=g.userData.sm;if(t){g.position.x=t.x;g.position.z=t.z;g.userData.sm=null}});_sm.clear();
   try{if(sun){sun.shadow.autoUpdate=true;sun.shadow.needsUpdate=true}}catch(_){}
   if(m){ids.forEach(function(id){const o=find(id);if(o)snapPos(o)});save();build3();render3();renderDock(true);mvBar()}}
  if(tap&&!tap.m&&!walk.on&&pts.size===0&&EXP.uid&&EXP.on){
   const _pt=pickPart(e);if(_pt){const _u=find(EXP.uid);if(_u){tap=null;partCard(_u,_pt.role);return}}
  }
  if(tap&&!tap.m&&!walk.on&&pts.size===0){if(sel!==(tap.u?tap.u.id:0)){try{utbReset()}catch(_){}}sel=tap.u?tap.u.id:0;build3();render3();renderDock(true);try{mvBar()}catch(_){}try{utbUp()}catch(_){}try{dimsUpdate()}catch(_){}tap=null;return}
  tap=null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);tap=null;ud=null});
 cv.addEventListener('pointerdown',e=>{if(!CP.eye)return;const h=pickPix(e.clientX,e.clientY);CP.eye=false;if(h)cpApply(h);setPanel(true)},{capture:true});
 cv.addEventListener('wheel',e=>{e.preventDefault();orb.r=Math.max(1.2,Math.min(30,orb.r*(e.deltaY<0?FEEL.wheel:1/FEEL.wheel)));render3()},{passive:false});
 try{
  if(window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
   let hovT=null;
   cv.addEventListener('pointermove',function(e){
    if(pts.size||walk.on||!R3||view==='2d')return;
    if(hovT)clearTimeout(hovT);
    hovT=setTimeout(function(){
     if(pts.size||walk.on||!R3||view==='2d')return;
     let u=null;try{u=hitUnit2(e)}catch(err){}
     if(!u||u.id===sel)return;
     sel=u.id;try{utbReset();build3();render3();renderDock(true);mvBar();utbUp()}catch(err){}
    },260);
   },{passive:true});
  }
 }catch(e){}
})();
/* ---------- view switching ---------- */
function setView(v){
 view=v;const st=$('stage');
 const _wb=$('walkb');if(_wb)_wb.textContent=t('walk');
document.querySelectorAll('#vsw button[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
try{if(typeof gripUp==='function')setTimeout(gripUp,60)}catch(_){}
 st.classList.toggle('v3',v!=='2d');
 if(v==='elev'){try{setPanel(false)}catch(e){}$('c2').hidden=false;$('c3').hidden=true;walk.on=false;render2();try{utbUp()}catch(e){}try{elBarUp()}catch(e){}return}
 if(v==='2d'){$('c2').hidden=false;$('c3').hidden=true;walk.on=false;render2();try{utbUp()}catch(e){}try{dimClose()}catch(e){}try{dimsUpdate()}catch(e){}try{elBarUp()}catch(e){}}
 else{
  if(!init3()){toast(LANG==='ar'?'الجهاز مش قادر يعرض 3D':'3D not supported');view='2d';setView('2d');return}
  $('c2').hidden=true;$('c3').hidden=false;
  walk.on=(v==='walk');
  if(walk.on){
   const wm=S.room.w*0.01,dm=S.room.d*0.01;
   const freeAt=function(x,z){for(const u of S.units){if(u.hid)continue;let f;try{f=foot(u)}catch(e){continue}if(!f)continue;
    if(x>=f.x0/100-0.4&&x<=f.x1/100+0.4&&z>=f.y0/100-0.4&&z<=f.y1/100+0.4)return false}return true};
   const cand=[[wm/2,dm/2],[wm/2,dm*0.6],[wm/2,dm*0.4],[wm*0.3,dm*0.5],[wm*0.7,dm*0.5],[wm*0.3,dm*0.25],[wm*0.7,dm*0.25],[wm/2,dm*0.85]];
   let sp=null;for(const c of cand){if(freeAt(c[0],c[1])){sp=c;break}}
   if(!sp)sp=[wm/2,dm/2];
   walk.x=sp[0];walk.z=sp[1];walk.pitch=-0.05;walk.yaw=0;
   try{let sx=0,sz=0,n=0;S.units.forEach(function(u){if(u.hid)return;const f=foot(u);sx+=(f.x0+f.x1)/2;sz+=(f.y0+f.y1)/2;n++});
    if(n){walk.yaw=Math.atan2(-((sx/n)/100-walk.x),-((sz/n)/100-walk.z))}}catch(e){}
  }
  build3();if(!walk.on)frame3();setTimeout(()=>{build3();if(!walk.on)frame3();render3()},60);render3();
  buildPad();
 }
 try{camShow()}catch(e){}
 $('hint').textContent=v==='2d'?t('hint2'):'';
 if(v==='walk')toast(t('walkHint'));
}
function camLim(){const R=S.room,M=0.01,dg=Math.hypot(R.w*M,R.d*M);return {min:Math.max(1.1,Math.min(R.w,R.d)*M*0.45),max:Math.max(9,dg*2.4),diag:dg}}
function camZoom(f){const L=camLim();orb.r=Math.max(L.min,Math.min(L.max,orb.r*f));render3()}
function camMark(k){try{document.querySelectorAll('#camb [data-cp]').forEach(function(b){b.classList.toggle('on',b.dataset.cp===k)})}catch(e){}}
function camPreset(k){
 const R=S.room,M=0.01,L=camLim(),us=S.units.filter(u=>!u.hid);
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
 us.forEach(u=>{const f=foot(u);x0=Math.min(x0,f.x0);x1=Math.max(x1,f.x1);z0=Math.min(z0,f.y0);z1=Math.max(z1,f.y1)});
 if(!us.length){x0=0;x1=R.w;z0=0;z1=R.d}
 orb.tx=(x0+x1)/2*M;orb.tz=(z0+z1)/2*M;
 if(k==='stand'){orb.ty=1.5;orb.ph=1.5;orb.r=Math.max(L.min,L.diag*0.62)}
 else if(k==='top45'){orb.ty=0.9;orb.ph=0.78;orb.r=Math.max(L.min,L.diag*0.85)}
 else{orb.ty=0.4;orb.ph=0.07;orb.r=Math.max(L.min,L.diag*1.0)}
 if(!isFinite(orb.th))orb.th=0.55;
 render3();camMark(k);
}
function camBar(){
 const b=document.getElementById('camb');if(!b||b.dataset.b)return;b.dataset.b='1';
 b.addEventListener('click',function(e){const t=e.target.closest('button');if(!t)return;
  if(t.dataset.z==='in')camZoom(0.85);
  else if(t.dataset.z==='out')camZoom(1.18);
  else if(t.dataset.cp)camPreset(t.dataset.cp);
 });
}
function camShow(){try{const b=document.getElementById('camb');if(!b)return;const on=(view==='3d'&&!walk.on&&!document.body.classList.contains('panel-open'));b.classList.toggle('on',on)}catch(e){}}
function mkStick(parent){
 const wrap=document.createElement('div');wrap.id='stick';
 const kn=document.createElement('div');kn.id='stickk';wrap.appendChild(kn);parent.appendChild(wrap);
 let dragging=false,vx=0,vy=0,raf=0;const R=40;
 function loop(){if(!dragging)return;
  if(vx||vy){orb.th-=vx*0.030;orb.ph=Math.max(0.12,Math.min(1.5,orb.ph+vy*0.018));render3()}
  raf=requestAnimationFrame(loop)}
 function setKnob(x,y){kn.style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)'}
 function move(e){const r=wrap.getBoundingClientRect();
  const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
  const d=Math.sqrt(dx*dx+dy*dy)||1,cl=Math.min(d,R),ux=dx/d,uy=dy/d;
  vx=ux*(cl/R);vy=uy*(cl/R);
  if(d<R*0.12){vx=0;vy=0}
  setKnob(ux*cl,uy*cl)}
 function end(){if(!dragging)return;dragging=false;vx=0;vy=0;cancelAnimationFrame(raf);
  kn.style.transition='transform .18s ease-out';setKnob(0,0);setTimeout(function(){kn.style.transition=''},220)}
 wrap.addEventListener('pointerdown',function(e){e.preventDefault();try{wrap.setPointerCapture(e.pointerId)}catch(_){};dragging=true;move(e);raf=requestAnimationFrame(loop)});
 wrap.addEventListener('pointermove',function(e){if(dragging){e.preventDefault();move(e)}});
 wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',end);wrap.addEventListener('pointerleave',function(){if(dragging)end()});
 try{var _ss=document.createElement('style');_ss.id='kdstick';
  _ss.textContent='#stick{position:relative;width:104px;height:104px;border-radius:50%;background:radial-gradient(circle at 50% 45%,#ffffff22,#15150fcc 70%);border:1px solid #ffffff33;box-shadow:0 8px 22px #0007;touch-action:none;display:flex;align-items:center;justify-content:center;pointer-events:auto}'
  +'#stick:after{content:"";position:absolute;inset:26px;border-radius:50%;border:1px dashed #ffffff2e}'
  +'#stickk{width:46px;height:46px;border-radius:50%;background:#f5c21b;border:2px solid #15130f66;box-shadow:0 3px 10px #0007;will-change:transform}'
  +'#padrow{display:flex;flex-direction:row;gap:6px}'
  +'@media (max-width:899px){#stick{width:96px;height:96px}}';
  document.head.appendChild(_ss)}catch(e){}
}
function buildPad(){
 const p=$('pad3');p.innerHTML='';
 const mk=(l,fn,hold,aria)=>{const b=document.createElement('button');b.textContent=l;b.setAttribute('aria-label',aria||l);let iv=null;
  const go=()=>{fn();render3()};
  b.addEventListener('pointerdown',e=>{e.preventDefault();go();if(hold)iv=setInterval(go,70)});
  const stop=()=>{clearInterval(iv)};b.addEventListener('pointerup',stop);b.addEventListener('pointerleave',stop);b.addEventListener('pointercancel',stop);p.appendChild(b)};
 if(walk.on){
  const mv=s=>()=>{const nx=walk.x-Math.sin(walk.yaw)*0.06*s,nz=walk.z-Math.cos(walk.yaw)*0.06*s;const M=0.01;if(nx>0.2&&nx<S.room.w*M-0.2)walk.x=nx;if(nz>0.2&&nz<S.room.d*M-0.2)walk.z=nz};
  mk('◀',()=>{walk.yaw+=0.08},true);mk('▲',mv(1),true);mk('▼',mv(-1),true);mk('▶',()=>{walk.yaw-=0.08},true);
  try{p.style.display='flex'}catch(e){}
 }else{
  try{p.style.display=(window.innerWidth<900)?'flex':''}catch(e){}
  mkStick(p);
  const row=document.createElement('div');row.id='padrow';p.appendChild(row);
  const mk2=(l,fn,hold,aria)=>{const b=document.createElement('button');b.textContent=l;b.setAttribute('aria-label',aria||l);let iv=null;
   const go=()=>{fn();render3()};
   b.addEventListener('pointerdown',e=>{e.preventDefault();go();if(hold)iv=setInterval(go,70)});
   const stop=()=>{clearInterval(iv)};b.addEventListener('pointerup',stop);b.addEventListener('pointerleave',stop);b.addEventListener('pointercancel',stop);row.appendChild(b)};
  mk2('－',()=>{orb.r=Math.min(30,orb.r*1.12)},true);mk2('＋',()=>{orb.r=Math.max(1.2,orb.r*0.89)},true);mk2('⟲',()=>{frame3()},false)}
}
if($('vsw'))$('vsw').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setView(b.dataset.v)});
/* ---------- thumbnails ---------- */
function DF(x,y,w,h){const i=Math.max(1.5,Math.min(w,h)*0.16);return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+shade(S.front,0.7)+'"/>'+'<rect x="'+(x+i)+'" y="'+(y+i)+'" width="'+Math.max(0.6,w-2*i)+'" height="'+Math.max(0.6,h-2*i)+'" fill="'+S.front+'" stroke="'+shade(S.front,0.42)+'" stroke-width="0.8"/>'}
function thumbLay(c){
 const lay=c.lay||'D',cols=lay.split('|'),n=cols.length;const base=c.c==='base';
 const x0=8,w0=44,cw=w0/n;let s='';
 const top=base?20:10,bh=base?30:34;
 if(base)s+='<rect x="'+(x0-2)+'" y="'+(top-6)+'" width="'+(w0+4)+'" height="5" rx="1" fill="'+S.counter+'"/>';
 s+='<rect x="'+x0+'" y="'+top+'" width="'+w0+'" height="'+bh+'" fill="#efece2" stroke="'+shade(S.front,0.6)+'" stroke-width="1"/>';
 cols.forEach((cs,ci)=>{const toks=cs.split('');const rhs=layRows(toks,bh/100,u,ci).map(v=>v*100);
  let y=top;const cx=x0+cw*ci;
  toks.forEach((t,ti)=>{const hh=rhs[ti];
   if(t==='d')s+=DF(cx,y,cw,hh)+'<rect x="'+(cx+cw/2-4)+'" y="'+(y+hh/2-1)+'" width="8" height="1.6" fill="#666"/>';
   else if(t==='D')s+=DF(cx,y,cw,hh)+'<circle cx="'+(cx+cw-3)+'" cy="'+(y+hh/2)+'" r="1.4" fill="#666"/>';
   else if(t==='G')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#cfe6f2" stroke="#8aa0ac"/>';
   else if(t==='O')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#26261c" stroke="#555"/>';
   else if(t==='U')s+=DF(cx,y,cw,hh)+'<rect x="'+(cx+3)+'" y="'+(y+hh-3)+'" width="'+(cw-6)+'" height="1.6" fill="#666"/>';
   else if(t==='L')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#26261c" stroke="#555"/><rect x="'+(cx+2)+'" y="'+(y+2)+'" width="'+(cw-4)+'" height="1.6" fill="#ffd75a"/><rect x="'+(cx+1)+'" y="'+(y+hh*0.5)+'" width="'+(cw-2)+'" height="1.8" fill="#b9b1a0"/>';
   else if(t==='B')s+=DF(cx,y,cw,hh)+'<rect x="'+(cx+2)+'" y="'+(y+hh*0.08)+'" width="'+(cw-4)+'" height="2.4" fill="#6a6a6a"/><rect x="'+(cx+cw/2-4)+'" y="'+(y+hh*0.6)+'" width="8" height="1.6" fill="#666"/>';
   else if(t==='W')s+=DF(cx,y,cw,hh)+'<rect x="'+(cx+2)+'" y="'+(y+2)+'" width="'+(cw-4)+'" height="3.5" fill="#1e1e1e"/>';
   else if(t==='T')s+=DF(cx,y,cw,hh)+Array.from({length:5},(_,q)=>'<line x1="'+cx+'" y1="'+(y+hh*(q+1)/6)+'" x2="'+(cx+cw)+'" y2="'+(y+hh*(q+1)/6)+'" stroke="'+shade(S.front,0.55)+'"/>').join('');
   else if(t==='R')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#26261c" stroke="#555"/><rect x="'+(cx+1)+'" y="'+(y+hh*0.5)+'" width="'+(cw-2)+'" height="1.8" fill="#b9b1a0"/>';
   else if(t==='K')s+=DF(cx,y,cw,hh)+'<circle cx="'+(cx+cw/2)+'" cy="'+(y+hh/2)+'" r="2.6" fill="#666"/>';
   else if(t==='M')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#1a1a1a"/>';
   else if(t==='V')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#2a2a2a"/><rect x="'+(cx+2)+'" y="'+(y+hh*0.55)+'" width="'+(cw-4)+'" height="'+(hh*0.3)+'" fill="#3a4048"/>';
   else if(t==='F')s+='<rect x="'+cx+'" y="'+y+'" width="'+cw+'" height="'+hh+'" fill="#c9ccd0" stroke="#8a8f96"/>';
   else if(t==='S')s+=DF(cx,y,cw,hh)+'<rect x="'+(cx+2)+'" y="'+(top-4)+'" width="'+(cw-4)+'" height="3" fill="#8fa0ac"/>';
   else if(t==='H')s+=DF(cx,y,cw,hh)+'<circle cx="'+(cx+cw/2)+'" cy="'+(top-2)+'" r="2.4" fill="none" stroke="#999"/>';
   y+=hh})});
 return '<svg viewBox="0 0 60 60" aria-hidden="true">'+s+'</svg>'}
function layOfUnit(it){
 if(it.lay)return it.lay;
 const k=it.kind,d=Math.max(1,Math.min(4,it.doors||1)),n=Math.max(1,Math.min(4,it.drawers||3));
 if(k==='drawer')return 'd'.repeat(n);
 if(k==='mix')return 'd'.repeat(Math.min(3,n))+'|'+'D'.repeat(Math.min(2,d));
 if(k==='sink')return 'S';
 if(k==='hob')return 'H';
 if(k==='corner')return 'K';
 if(k==='fridge')return 'F';
 if(k==='island')return 'D'.repeat(Math.min(3,d));
 if(k==='wall')return it.glass?'G':'D';
 return 'D'.repeat(Math.min(4,d));
}
function unitThumb(it){
 let svg='';
 try{
  const L=LAYER(it.kind),cat=(L==='w'?'wall':(L==='b'?(BASEISH(it.kind)?'base':'tall'):'base'));
  svg=thumbLay({lay:layOfUnit(it),c:cat,w:it.w,d:it.d,h:it.h});
 }catch(e){svg=''}
 if(!svg)return '';
 return svg.replace('<svg ','<svg width="58" height="58" style="display:block;margin:0 auto" ');
}
function thumb(it){
 const F=S.front,C=S.counter,ln=shade(F,0.6),dk=shade(F,0.82),k=it.kind,d=it.doors||1;let s='';
 const rect=(x,y,w,h,f,st)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="1.5" fill="'+f+'" stroke="'+(st||ln)+'" stroke-width="1.2"/>';
 const fd=(x,y,w,h)=>{const i=Math.max(2,Math.min(w,h)*0.18);return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+shade(F,0.7)+'" stroke="'+shade(F,0.5)+'" stroke-width="0.8"/>'+'<rect x="'+(x+i)+'" y="'+(y+i)+'" width="'+Math.max(1,w-2*i)+'" height="'+Math.max(1,h-2*i)+'" fill="'+F+'" stroke="'+shade(F,0.4)+'" stroke-width="0.8"/>'};
 const doors=(x,y,w,h,n)=>{let o='';const dw=w/n;for(let i=0;i<n;i++)o+=fd(x+i*dw,y,dw,h)+'<rect x="'+(x+i*dw+(i%2?3:dw-5))+'" y="'+(y+h/2-4)+'" width="2" height="8" rx="1" fill="#555"/>';return o};
 const drawers=(x,y,w,h,n)=>{let o='';const dh=h/n;for(let i=0;i<n;i++)o+=(dh>6?fd(x,y+i*dh,w,dh):rect(x,y+i*dh,w,dh,F))+'<rect x="'+(x+w/2-6)+'" y="'+(y+i*dh+dh/2-1)+'" width="12" height="2" rx="1" fill="#555"/>';return o};
 if(k==='wall'){s=rect(8,10,44,30,'#fff','#bbb')+doors(9,11,42,28,d);if(it.glass)s+='<rect x="12" y="14" width="36" height="22" fill="#cfe6f2" opacity=".8"/>';if(k==='micro')s+='<rect x="16" y="13" width="28" height="11" fill="#1a1a1a"/>'}
 else if(k==='tall'||k==='oven'){s=rect(16,4,28,52,F)+(k==='oven'?'<rect x="19" y="18" width="22" height="18" rx="2" fill="#222"/><rect x="22" y="22" width="16" height="10" fill="#555"/><rect x="19" y="8" width="22" height="7" fill="#333"/>':doors(16,4,28,26,d)+doors(16,30,28,26,d))}
 else if(k==='fridge'){s=rect(12,3,36,54,'#c9ccd0','#8a8f96')+'<line x1="12" y1="22" x2="48" y2="22" stroke="#8a8f96" stroke-width="1.5"/>'+(it.two?'<line x1="30" y1="3" x2="30" y2="57" stroke="#8a8f96"/>':'<rect x="40" y="9" width="2" height="9" fill="#555"/>')}
 else if(k==='hood'){s='<path d="M12 40 L48 40 L40 26 L20 26 Z" fill="#b9bcc0" stroke="#888" stroke-width="1.2"/><rect x="26" y="8" width="8" height="18" fill="#b9bcc0" stroke="#888"/>'}
 else if(k==='shelf'){s=thumbAcc(it)}
 else if(k==='window'||k==='door'){const dr=k==='door',y0=dr?6:12,hh=dr?50:34,n=it.panes||1;s=rect(10,y0,40,hh,'#cfe6f2','#9aa0a6');for(let i=1;i<n;i++){const x=10+40*i/n;s+='<line x1="'+x+'" y1="'+y0+'" x2="'+x+'" y2="'+(y0+hh)+'" stroke="#9aa0a6" stroke-width="2"/>'}if(it.transom)s+='<line x1="10" y1="'+(y0+hh*0.28)+'" x2="50" y2="'+(y0+hh*0.28)+'" stroke="#9aa0a6" stroke-width="2"/>'}
 else{const w0=k==='island'?50:46,x0=(60-w0)/2,by=20,bh=30;
  s='<rect x="'+(x0-2)+'" y="14" width="'+(w0+4)+'" height="6" rx="1" fill="'+C+'"/>';
  if(k==='drawer')s+=drawers(x0,by,w0,bh,3);
  else if(k==='sink')s+=doors(x0,by,w0,bh,2)+'<rect x="'+(x0+6)+'" y="14" width="'+(w0-12)+'" height="5" fill="#8fa0ac"/><path d="M'+(x0+w0/2)+' 14 v-6 h5" stroke="#777" stroke-width="1.6" fill="none"/>';
  else if(k==='mix')s+=drawers(x0,by,w0,bh*0.42,Math.min(3,it.drawers||3))+doors(x0,by+bh*0.42,w0,bh*0.58,Math.min(2,d))
  else if(k==='corner')s+=doors(x0,by,w0*0.5,bh,1)+doors(x0+w0*0.5,by,w0*0.5,bh,1)
  else if(k==='hob')s+=doors(x0,by,w0,bh,Math.min(2,d))+'<circle cx="'+(x0+12)+'" cy="12" r="3" fill="none" stroke="#999" stroke-width="1.2"/><circle cx="'+(x0+w0-12)+'" cy="12" r="3" fill="none" stroke="#999" stroke-width="1.2"/>';
  else s+=doors(x0,by,w0,bh,Math.min(d,2));
  s+='<rect x="'+x0+'" y="'+(by+bh)+'" width="'+w0+'" height="4" fill="'+dk+'"/>'}
 return '<svg viewBox="0 0 60 60" aria-hidden="true">'+s+'</svg>'}
/* ---------- cut list ---------- */
const UPR=18; /* القايمة ١٨×١٨: الجناب والظهر والسقف والقاع فيبر بين قائمتين ١٨، والمقاس النهائي هو اللي المستخدم كتبه */
function parts(u){
 const _c=(function(){try{return mkCfg()}catch(e){return{panel:25,door:23}}})();
 const PAN=Math.round(_c.panel||25),DOOR=Math.round(_c.door||23);
 const W=Math.round(u.w*10),H=Math.round(u.h*10),D=Math.round(u.d*10),k=u.kind,out=[];const P=(n,l,w,q)=>out.push([n,Math.round(l),Math.round(w),q]);
 const dv=Math.max(0,Math.min(4,u.div||0));
 if(u.lay){const cols=layCols(u),n=cols.length,_ws=layWidths(u),base=LAYER(k)==='b',hh=base?H-130:H;
  P('pSide',hh,D-DOOR,2);P('pBot',W-2*UPR,D,1);P('pRail',W-2*UPR,80,2);P('pBack',hh-2*UPR,W-2*UPR,1);
  if(n>1)P('pDiv',hh-4,D-DOOR,n-1);
  cols.forEach(function(cs,ci){const cw=Math.round(W*_ws[ci]);const rh=layRows(cs,hh/100,u,ci);let i=0;
   cs.forEach(t=>{const hmm=Math.round(rh[i]*100);
    if(t==='d')P('pDrw',hmm-4,cw-6,1);
    else if(t==='D'||t==='S'||t==='H'||t==='W'||t==='T'||t==='K'){const _fc=(t==='D')?faceOf(u,ci,i):'f';
     P(_fc==='g'?'pGlz':(_fc==='a'?'pDoorA':'pDoor'),Math.max(20,hmm-4-2*dfrMM()),Math.max(20,cw-3-2*dfrMM()),1)}
    else if(t==='U')P('pDoor',hmm-4,cw-3,1);
    else if(t==='L')P('pShelf',cw-40,D-40,2);
    else if(t==='B')P('pDrw',hmm-4,cw-6,1);
    else if(t==='R')P('pShelf',cw-40,D-40,2);
    else if(t==='G')P('pGlass',hmm-4,cw-3,1);
    else if(t==='O')P('pShelf',cw-40,D-40,1);
    else if(t==='M'||t==='V'||t==='F')P('pDoor',hmm-4,cw-3,1);
    i++})});
 }
 else if(BASEISH(k)){const Hb=H-130;const Dc=D,GRV2=0,SEAT=seatMM(),K2=2*SEAT; /* فيبر = المقاس الخارجي − ٣٦، مفيش إضافة ٧ للمجرى (أيمن ١٠:٣٥) */
  P('pSide',Hb,Dc,2);
  P('pBot',W-2*UPR,Dc-2*UPR,1);
  P('pTopR',W-2*UPR-K2,18,2);P('pTopR',Dc-2*UPR-K2,18,2);
  P('pBotR',W-2*UPR-K2,18,2);P('pBotR',Dc-2*UPR-K2,18,2);
  P('pBack',Hb-2*UPR,W-2*UPR,1);
  if(u.gc&&u.gc.length){
   const _in=Math.max(20,W-2*PAN),_t=u.gc.reduce(function(a,b){return a+b},0)||1;
   const ws=u.gc.map(function(x){return Math.round(x/_t*_in)});
   if(ws.length>1)P('pDiv',Hb-4,D-DOOR,ws.length-1);
   const TYs=secTypes(u);
   ws.forEach(function(cw,i){const ty=TYs[i]||'s';
    if(ty==='d'){const n2=Math.max(1,(u.gd&&u.gd[i])||3);P('pDrw',Math.max(20,Math.round(Hb/n2)-4),Math.max(20,cw-6),n2)}
    else if(ty==='h'){P('pShelf',Math.max(20,cw-4),D-40,1);P('pRod',Math.max(20,cw-6),25,1)}
    else{const q=(u.gs&&u.gs[i]!=null)?+u.gs[i]:1;if(q>0)P('pShelf',Math.max(20,cw-4),D-40,q)}
   });
  }
  else if(dv){P('pDiv',Hb-4,D-DOOR,dv);P('pShelf',Math.round((W-2*PAN)/(dv+1))-4,D-40,dv+1)}
  if(k==='drawer'){const n=u.drawers||3;P('pDrw',Math.round(Hb/n)-4,W-4,n)}
  else if(k==='mix'){const n=u.drawers||3,dd=Math.round(Hb*0.58),nd=u.doors||1;
   P('pDrw',Math.round(dd/n)-4,W-4,n);P('pDoor',Hb-dd-4,Math.round(W/nd)-3,nd);if(!dv)P('pShelf',W-40,D-40,1)}
  else if(k==='corner'){P('pDoor',Hb-4,Math.round(W/2)-3,2);P('pDoor',Hb-4,Math.round((D-20)/2)-3,2);if(!dv)P('pShelf',W-40,D-40,1)}
  else if(u.gc&&u.gc.length&&secTypes(u).indexOf('d')>=0){
   const TYs2=secTypes(u);const _t2=u.gc.reduce(function(a,b){return a+b},0)||1;
   const ws2=u.gc.map(function(x){return Math.round(x/_t2*Math.max(20,W-2*PAN))});
   ws2.forEach(function(cw,i){if(TYs2[i]!=='d')P('pDoor',Hb-4,Math.max(20,cw-3),1)});
   if(!dv)P('pShelf',W-40,D-40,1)}
  else{const n=u.doors||1;if(!dv)P('pShelf',W-40,D-40,1);P('pDoor',Hb-4,Math.round(W/n)-3,n)}}
 else if(k==='wall'){P('pSide',H,D,2);P('pBot',W-2*UPR,D,1);P('pBack',H-2*UPR,W-2*UPR,1);
  if(dv)P('pDiv',H-4,D,dv);P('pShelf',W-40,D-30,dv?dv+1:1);
  if(k!=='micro'&&u.doors!==0)P('pDoor',H-4,Math.round(W/(u.doors||1))-3,u.doors||1);
  if(k==='micro')P('pShelf',W-40,D-30,1)}
 else if(k==='tall'){const n=u.doors||1;P('pSide',H,D,2);P('pBot',W-2*UPR,D,1);P('pBack',H-2*UPR,W-2*UPR,1);
  if(dv)P('pDiv',H-4,D,dv);P('pShelf',W-40,D-40,dv?4+2*dv:4);P('pDoor',Math.round(H*0.45)-4,Math.round(W/n)-3,n);P('pDoor',Math.round(H*0.55)-4,Math.round(W/n)-3,n)}
 else if(k==='oven'){P('pSide',H,D,2);P('pBot',W-2*UPR,D,1);P('pBack',H-2*UPR,W-2*UPR,1);P('pDoor',Math.round(H*0.32),W-3,1);P('pDoor',Math.round(H*0.3),W-3,1)}
 else if(k==='shelf'){accParts(u,P,W,D,H)}
 /* حلق الضلفة: 4 قطع لكل ضلفة/وجه درج، مقاساتها من الضلفة نفسها (زاوية 45°) */
 out.filter(function(p){return p[0]==='pDoor'||p[0]==='pDrw'||p[0]==='pGlass'||p[0]==='pDoorA'||p[0]==='pGlz'}).forEach(function(p){
  const isG=p[0]==='pGlz', F=dfrMM(), DI=dinMM(), DB=dblMM();
  const W2=Math.round(p[2]), H2=Math.round(p[1]), q=p[3]||1;
  /* القطاع 4 قطع بزاوية: الطول = وجه الضلفة − 2×الظاهر من بره */
  const Lv=H2-2*F, Lh=W2-2*F;
  if(Lv>0)P('pProf',Lv,F,q*2);
  if(Lh>0)P('pProf',Lh,F,q*2);
  if(isG){const iw=W2-2*F, ih=H2-2*F; if(iw>0&&ih>0)P('pGlass',ih,iw,q)}
  else if(p[0]!=='pGlass'){
   /* الدبل فيبر: الداخل − 3 سم، السنجل: الفتحة = المقاس − 6 سم (3 سم لكل جنب) */
   const dd=(S&&S.mk&&S.mk.d==='double')?DB:2*DI;
   const iw=W2-dd, ih=H2-dd;
   if(iw>0&&ih>0)P('pInf',ih,iw,q)
  }
 });
 /* حلق الرف: 4 قطع لكل رف */
 out.filter(function(p){return p[0]==='pShelf'}).forEach(function(p){
  const Lv=Math.round(p[1])-36, Lh=Math.round(p[2])-36, q=p[3]||1;
  if(Lv>0)P('pShf',Lv,18,q*2);
  if(Lh>0)P('pShf',Lh,18,q*2);
  const iw=Lh-18,ih=Lv-18;if(iw>0&&ih>0)P('pShfI',ih,iw,q);
 });
 /* الضلفة الدبل: القطاع فيه مجريين، فيبر امامي وفيبر خلفي. الحلق 4 قطع زي السنجل */
 if(isDbl(u)){
  const addB=[];
  out.forEach(function(p){ if(p[0]==='pDoor')addB.push(['pDoorB',p[1],p[2],p[3]]); });
  addB.forEach(function(p){out.push(p)});
 }
 /* أيمن ٨ ديسمبر: الوحدات السفلية ملهاش سقف خالص — إطار الشاسيه بس، فمفيش قطعة سقف ولا فيبر سقف في القايمة */
 /* الجناب: قطاع 18 مم يمين + 18 مم شمال (لون الشاسيه) وبينهم لوح فيبر بالعرض الباقي */
 const out2=[];
 out.forEach(function(p){
  if(p[0]==='pBack'&&u.nb)return;
  if(p[0]!=='pSide'){out2.push(p);return}
  const L=p[1],W=p[2],q=p[3]||1;
  out2.push(['pUprF',L-2*seatMM(),18,q]);out2.push(['pUprB',L-2*seatMM(),18,q]); /* قائمة قدام وقائمة ورا في كل جنب (أيمن ١٠:٣٠) */
  /* مقاس الفيبر = المقاس الخارجي في اتجاهه − ٣٦ (٢ × ١٨)، بدون إضافة المجرى (أيمن ١٠:٣٥) */
  const fw=W-2*UPR,fl=L-2*UPR;
  if(fw>0&&fl>0)out2.push(['pSideF',fl,fw,q]);
 });
 return out2}
function cutRows(){const m={};S.units.forEach(u=>parts(u).forEach(p=>{if(p[0]==='pDoor'||p[0]==='pDrw'||p[0]==='pShelf')return;if(u.delP&&u.delP.indexOf(p[0])>=0)return;const key=p[0]+'|'+p[1]+'|'+p[2];const r=(m[key]=m[key]||{n:p[0],l:p[1],w:p[2],q:0,us:[],fs:[]});r.q+=p[3];if(!r.us.includes(num(u)))r.us.push(num(u));const cn=colName(u.col||S.front);if(!r.fs.includes(cn))r.fs.push(cn);r.cs=r.cs||[];const pc2=partCode(u,p[0]);if(!r.cs.includes(pc2))r.cs.push(pc2);if(!r.cg)r.cg=partGrpName(p[0])}));return Object.values(m).sort((a,b)=>a.n.localeCompare(b.n)||b.l-a.l)}
function sheets(rows){let a=0,n=0;rows.forEach(r=>{a+=r.l*r.w*r.q;n+=r.q});return{n,sh:Math.max(0,Math.ceil(a*1.15/(2440*1220)))}}
function colName(col){const f=FR.find(x=>x[0].toLowerCase()===col.toLowerCase());return f?t(f[1]):col}
/* لون محايد للوحدة الجديدة: رمادي فاتح من نفس قايمة الألوان، ولو الوش نفسه رمادي فاتح بياخد الرمادي الغامق */
/* اسم لون مفهوم للعميل: لو اللون مش من القايمة، بياخد اسم أقرب لون منها بدل كود الهيكس */
function colNameSoft(col){
 const nm=colName(col);
 if(String(nm||'').charAt(0)!=='#')return nm;
 try{
  const h=String(col).replace('#','');const r=parseInt(h.substr(0,2),16),gg=parseInt(h.substr(2,2),16),b=parseInt(h.substr(4,2),16);
  let best=null,bd=1e9;
  FR.forEach(function(c){const hh=c[0].replace('#','');const R=parseInt(hh.substr(0,2),16),G=parseInt(hh.substr(2,2),16),B=parseInt(hh.substr(4,2),16);
   const d=(R-r)*(R-r)+(G-gg)*(G-gg)+(B-b)*(B-b);if(d<bd){bd=d;best=c}});
  if(best)return t(best[1]);
 }catch(e){}
 return 'حسب اختيار الورشة';
}
function neutralCol(){const A='#CFCBC4',B='#9C9A94';const cur=String(S.front||'').toUpperCase();return cur===A?B:A}
function neutralApply(u){try{const L2=LAYER(u.kind);if(!u)return u;if(L2==='o'||u.kind==='fridge'||u.kind==='appliance')return u;if(!u.col)u.col=neutralCol()}catch(e){}return u}
function col3(u){const d=(u&&u.col)||S.front||'#F2EDE2';const c=(u&&u.cCol)||S.cCol||'#C9CDD2';const f=(u&&u.fCol)||d;const p=(u&&u.pCol)||S.pCol||'#A6ACB2';const s2=(u&&u.sCol)||S.sCol||'#6E7378';const sf=(u&&u.sfCol)||S.sfCol||f;const nn=(u&&u.nCol)||S.nCol||'#8C6B4F';return {d:String(d).toUpperCase(),c:String(c).toUpperCase(),f:String(f).toUpperCase(),p:String(p).toUpperCase(),s:String(s2).toUpperCase(),sf:String(sf).toUpperCase(),n:String(nn).toUpperCase()}}
function partGrp(n){
 if(n==='pDoor'||n==='pDrw'||n==='pGlass'||n==='pDoorB'||n==='pDoorA'||n==='pGlz')return 'd';
 if(n==='pProf')return 'p';
 if(n==='pShf')return 's';
 if(n==='pShelf')return 'sf';
 if(n==='pBack')return 'n';
 return 'c';
}
function isDbl(u){if(u&&typeof u.dd==='number')return !!u.dd;return !!(S&&S.mk&&S.mk.d==='double')}
function ddRow(u){
 const cur=isDbl(u)?1:0;
 return '<div style="display:flex;gap:5px;align-items:center;margin-top:6px;flex-wrap:wrap"><span style="min-width:76px;font-size:11.5px;font-weight:800">الضلفة</span>'+
  [['0','سنجل'],['1','دبل']].map(function(x){const on=(cur===+x[0]);return '<button data-dd="'+x[0]+'" style="padding:7px 11px;border-radius:9px;border:1px solid '+(on?'#e0b100':'#dcd5c2')+';background:'+(on?'#f5c21b':'#fff')+';font-size:11.5px;font-weight:800">'+x[1]+'</button>'}).join('')+
  '<span style="font-size:10px;color:#6b6455">حلق ٤ قطع في الحالتين</span></div>';
}
function secTypes(u){
 const G=gridOf(u),n=G.cols.length;
 const t0=(u.gt&&u.gt.length)?u.gt.slice():[];
 while(t0.length<n)t0.push('s');
 return t0.slice(0,n);
}
function secDrawers(u){const a=(u.gd&&u.gd.length)?u.gd.slice():[];return a}
function gridOf(u){
 const inner=Math.max(20,u.w-36);
 let cols=(u.gc&&u.gc.length)?u.gc.slice():null;
 if(!cols){const n=(u.div||0)+1;cols=[];for(let i=0;i<n;i++)cols.push(Math.round(inner/n))}
 let gs=(u.gs&&u.gs.length)?u.gs.slice():cols.map(function(){return 1});
 while(gs.length<cols.length)gs.push(1);
 return {cols:cols.slice(0,cols.length),gs:gs.slice(0,cols.length)};
}
function gridRow(u){
 const G=gridOf(u),n=G.cols.length;
 let o='<div style="margin-top:7px;border-top:1px dashed #e6e0ce;padding-top:7px">'+
  '<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap"><span style="min-width:76px;font-size:11.5px;font-weight:800">التقسيم</span>'+
  '<button data-gn="-1" style="width:30px;height:30px;border-radius:8px;border:1px solid #dcd5c2;background:#fff;font-weight:800;font-size:15px">−</button>'+
  '<b style="font-size:11.5px;min-width:44px;text-align:center">'+n+' قسم</b>'+
  '<button data-gn="1" style="width:30px;height:30px;border-radius:8px;border:1px solid #dcd5c2;background:#fff;font-weight:800;font-size:15px">+</button>'+
  '<button data-ge="1" style="padding:6px 9px;border-radius:8px;border:1px solid #dcd5c2;background:#fff;font-size:11px;font-weight:800;color:#8a6a00">توزيع متساوي</button>'+
  '<button data-ga="auto" style="padding:6px 9px;border-radius:8px;border:1px solid #e0b100;background:#f5c21b;font-size:11px;font-weight:800;color:#15130f">تقسيم تلقائي بالعرض</button>'+
  '<button data-ga="mir" style="padding:6px 9px;border-radius:8px;border:1px solid #dcd5c2;background:#fff;font-size:11px;font-weight:800;color:#8a6a00">⇋ عكس التقسيم</button></div>';
 const TY=secTypes(u);
 const TYPES=[['h','معلق'],['s','أرفف'],['d','أدراج']];
 G.cols.forEach(function(cw,i){
  const tp=TY[i]||'s';
  o+='<div style="margin-top:7px;border-top:1px dashed #eee8d6;padding-top:6px">'+
   '<div style="display:flex;gap:4px;align-items:center;font-size:11px">'+
    '<span style="min-width:38px;font-weight:800">قسم '+(i+1)+'</span>'+
    '<input data-gsl="'+i+'" type="range" min="15" max="'+(Math.max(20,u.w-36))+'" step="1" value="'+cw+'" style="flex:1;accent-color:#e0b100">'+
    '<input data-gw="'+i+'" type="number" value="'+cw+'" style="width:50px;padding:4px;border:1px solid #dcd5c2;border-radius:7px;text-align:center;font-weight:800;color:#8a6a00">'+
    '<span style="color:#6b6455">سم</span></div>'+
   '<div style="display:flex;gap:4px;align-items:center;margin-top:5px;font-size:11px">'+
    '<span style="min-width:38px;color:#6b6455">النوع</span>'+
    TYPES.map(function(tt){const on=(tp===tt[0]);return '<button data-gt="'+i+'" data-tv="'+tt[0]+'" style="padding:6px 10px;border-radius:8px;border:1px solid '+(on?'#e0b100':'#dcd5c2')+';background:'+(on?'#f5c21b':'#fff')+';font-size:11px;font-weight:800">'+tt[1]+'</button>'}).join('')+
    (tp==='s'?'<span style="flex:1"></span><span style="color:#6b6455">أرفف</span><button data-gs="'+i+'" data-gv="-1" style="width:26px;height:26px;border-radius:7px;border:1px solid #dcd5c2;background:#fff;font-weight:800">−</button><b style="min-width:16px;text-align:center">'+(G.gs[i]||0)+'</b><button data-gs="'+i+'" data-gv="1" style="width:26px;height:26px;border-radius:7px;border:1px solid #dcd5c2;background:#fff;font-weight:800">+</button>':'')+
   '</div></div>';
 });
 return o+'</div>';
}
function gridSet(u,act,a,b){
 const inner=Math.max(20,u.w-36);
 const G=gridOf(u);
 if(act==='n'){
  const n2=Math.max(1,Math.min(4,G.cols.length+a));
  u.gc=[];for(let i=0;i<n2;i++)u.gc.push(Math.round(inner/n2));
  u.gs=[];for(let i=0;i<n2;i++)u.gs.push(G.gs[i]==null?1:G.gs[i]);
 } else if(act==='eq'){
  const n2=G.cols.length;u.gc=[];for(let i=0;i<n2;i++)u.gc.push(Math.round(inner/n2));u.gs=G.gs.slice();
 } else if(act==='w'){
  u.gc=G.cols.slice();u.gs=G.gs.slice();
  const v=Math.max(15,Math.min(inner-15,Math.round(+b||0)));
  u.gc[a]=v;
 } else if(act==='s'){
  u.gc=G.cols.slice();u.gs=G.gs.slice();
  u.gs[a]=Math.max(0,Math.min(5,(+G.gs[a]||0)+b));
 } else if(act==='t'){
  u.gc=G.cols.slice();u.gs=G.gs.slice();u.gt=secTypes(u);
  u.gt[a]=b;
 } else if(act==='auto'){
  const inner2=Math.max(20,u.w-36);
  const n2=Math.max(1,Math.min(4,Math.ceil(inner2/60)||1));
  const old=secTypes(u);u.gt=[];
  u.gc=[];for(let i=0;i<n2;i++)u.gc.push(Math.round(inner2/n2));
  u.gs=[];for(let i=0;i<n2;i++)u.gs.push(G.gs[i]==null?1:G.gs[i]);
  for(let i=0;i<n2;i++)u.gt.push(old[i]||'s');
 } else if(act==='mir'){
  const inner3=Math.max(20,u.w-36);
  const ws=G.cols.slice().reverse(),sh=G.gs.slice().reverse(),ty=secTypes(u).slice().reverse();
  const tot=ws.reduce(function(a1,b1){return a1+b1},0)||1;
  u.gc=ws.map(function(x){return Math.round(x/tot*inner3)});
  u.gs=sh;u.gt=ty;
 }
 u.div=Math.max(0,u.gc.length-1);
}
function partCode(u,n){const q=col3(u);const g=partGrp(n);return q[g]||q.c}
function ctrOf(code){
 const c=String(code||'').toUpperCase();
 try{const r=RALC.find(function(x){return String(x[2]).toUpperCase()===c});
  if(r)return 'RAL تقريبي'}catch(e){}
 const t=(S.ctr&&S.ctr[c])||'';
 return t||'لون مخصص';
}
function partGrpName(n){
 const g=partGrp(n);
 const M={d:'الضلف',p:'قطاع الضلفة',f:'حشو الضلفة',c:'الشاسيه',s:'قطاع الرف',sf:'حشو الرف',n:'الجناب والظهر'};
 return M[g]||'الشاسيه';
}
function groups(){const m={};S.units.forEach(u=>{const col=u.col||S.front;const _g3=col3(u);const k=[u.k,u.w,u.h,col,_g3.c,_g3.f,_g3.p,_g3.s,_g3.sf,_g3.n,u.div||0,u.code||''].join('|');(m[k]=m[k]||{n:uname(u),w:u.w,d:u.d,h:u.h,c:colName(col),cd:_g3.d,cc:_g3.c,cf:_g3.f,cp:_g3.p,cs:_g3.s,csf:_g3.sf,cn:_g3.n,dv:u.div||0,cd2:u.code||'',q:0,ids:[],kind:u.kind,lay:u.lay,doors:u.doors,drawers:u.drawers,glass:u.glass}).q++;m[k].ids.push(num(u))});return Object.values(m)}
function listText(){const g=groups();let s=t('reqHead')+'\n'+t('room')+': '+S.room.w+'×'+S.room.d+' cm, '+t('ceil')+' '+S.room.h+' cm\n'+S.units.length+' '+t('units')+':\n';g.forEach(x=>{s+='#'+x.ids.join(',#')+' '+x.n+' ('+x.w+'×'+x.d+'×'+x.h+' cm) - '+x.c+' ×'+x.q+'\n'});return s+'\n'+t('from')+': '+location.origin+location.pathname+'#d='+enc()}
function enc(){return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
/* تنضيف الكود قبل فكه: بيتحمل اللينكات اللي اتغيّر فيها + أو / في الطريق (واتساب وغيره) */
function fixCode(v){
 let x=String(v||'').trim();
 try{x=decodeURIComponent(x)}catch(e){}
 x=x.replace(/\s+/g,'+').replace(/-/g,'+').replace(/_/g,'/');
 x=x.replace(/[^A-Za-z0-9+/=]/g,'');
 return x;
}
function codeSave(){try{copyTxt(enc(),'اتنسخ كود التصميم')}catch(e){toast('مش قادر أنسخ')}}
/* رسالة داخل الصفحة بدل alert بتاع المتصفح */
function noteModal(title,msg,okTxt){
 modal('<div style="border-top:6px solid #f5c21b;padding-top:8px"><b style="font-size:17px">'+hsc(title)+'</b>'+
  '<div style="color:#3a362e;font-size:13px;line-height:1.85;margin-top:8px">'+hsc(msg)+'</div></div>',
  [{t:okTxt||'تمام',c:'y',f:closeM}]);
 try{const ch=document.querySelector('#mdoc .chart');if(ch)ch.remove()}catch(e){}
}
function applyCode(v){
 try{
  const o=JSON.parse(decodeURIComponent(escape(atob(fixCode(v)))));
  if(!o||!o.room||!o.units||!o.units.length)throw new Error('bad');
  snap();
  S=Object.assign(JSON.parse(JSON.stringify(DEF)),o);
  S.nid=(S.units||[]).reduce(function(m,u){return Math.max(m,u.id||0)},0)+1;
  save();sel=0;
  try{refresh()}catch(e){}
  try{build3();render3()}catch(e){}
  try{renderDock(true)}catch(e){}
  toast('اتحمّل التصميم · '+S.units.length+' وحدة');
  return null;
 }catch(e){return 'الكود مش مظبوط. اتأكد إنك لصقت الكود كله من أوله لآخره.'}
}
function codeLoad(){
 const uid='kdin'+Math.random().toString(36).slice(2,7);
 const body='<div style="border-top:6px solid #f5c21b;padding-top:8px"><b style="font-size:17px">استرجاع تصميم بكود</b>'+
  '<div style="color:#6b675c;font-size:12px;line-height:1.75;margin-top:6px">الصق الكود اللي طلع من «حفظ بكود» في الخانة اللي تحت. الكود طويل (ممكن يكون آلاف الحروف) وبيبدأ بحروف وأرقام إنجليزي، الصقه زي ما هو من غير ما تغيّر فيه حاجة.</div></div>'+
  '<textarea id="'+uid+'" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="الصق الكود هنا" style="width:100%;min-height:130px;margin-top:10px;padding:10px;border:1px solid #dcd5c2;border-radius:10px;background:#fff;color:#15130f;font:12.5px Tahoma,Arial;text-align:left;line-height:1.6"></textarea>'+
  '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="'+uid+'p" style="flex:1">الصق من الحافظة</button><button class="btn" id="'+uid+'x" style="flex:1">امسح الخانة</button></div>'+
  '<div id="'+uid+'e" style="display:none;color:#9C2F2F;font-weight:800;font-size:12px;margin-top:8px;line-height:1.6"></div>'+
  '<div style="display:flex;gap:8px;margin-top:12px"><button class="btn y" id="'+uid+'ok" style="flex:1.4">حمّل التصميم</button><button class="btn" id="'+uid+'c" style="flex:1">إلغاء</button></div>';
 modal(body,[{t:t('close'),f:closeM}]);
 try{const ch=document.querySelector('#mdoc .chart');if(ch)ch.remove()}catch(e){}
 const ta=document.getElementById(uid),er=document.getElementById(uid+'e');
 const okb=document.getElementById(uid+'ok'),cb=document.getElementById(uid+'c'),pb=document.getElementById(uid+'p'),xb=document.getElementById(uid+'x');
 const go2=function(){
  const v=String(ta&&ta.value||'').trim();
  if(!v){er.style.display='block';er.textContent='لسه مفيش كود في الخانة. الصق الكود الأول.';return}
  const r=applyCode(v);
  if(r){er.style.display='block';er.textContent=r;return}
  closeM();
 };
 if(okb)okb.onclick=go2;
 if(cb)cb.onclick=closeM;
 if(xb)xb.onclick=function(){if(ta){ta.value='';ta.focus()}er.style.display='none'};
 if(pb)pb.onclick=async function(){
  try{
   if(navigator.clipboard&&navigator.clipboard.readText){const txt=await navigator.clipboard.readText();if(txt&&ta){ta.value=String(txt).trim();er.style.display='none';return}}
   throw new Error('no');
  }catch(e){er.style.display='block';er.textContent='المتصفح مش سامح باللصق التلقائي. اضغط مطوّل على الخانة واختار «لصق» من القائمة.'}
 };
 setTimeout(function(){try{ta&&ta.focus()}catch(e){}},250);
}
window.__codeSave=function(){return enc()};
window.__codeLoad=function(c){try{const o=JSON.parse(decodeURIComponent(escape(atob(String(c).trim()))));S=Object.assign(JSON.parse(JSON.stringify(DEF)),o);save();refresh();return 'ok '+S.units.length}catch(e){return 'ERR '+e.message}};

function cutText(){
 const rows=cutRows(),sh=sheets(rows);
 let out='جدول القطع — '+S.room.w+' × '+S.room.d+' سم\n';
 out+='الطول والعرض بالسنتيمتر · اللوح 244×122 سم\n';
 rows.forEach(function(r,i){
  const nm=(PART_AR[r.n]||t(r.n)||r.n);
  const us=(r.us&&r.us.length)?(' · #'+r.us.slice(0,6).join(', #')+(r.us.length>6?'…':'')):'';
  out+=(i+1)+') '+nm+'  '+cmOf(r.l)+'×'+cmOf(r.w)+'  ×'+r.q+us+'\n';
 });
 out+='\n'+sh.n+' قطعة · '+sh.sh+' لوح 244×122 سم';
 const bd=brand()||{};
 if(bd.name)out+='\n'+bd.name+(bd.wa?' · واتساب '+bd.wa:'')+(bd.tel?' · ت '+bd.tel:'');
 return out;
}
function copyTxt(txt,okMsg){
 try{
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast(okMsg)},function(){fallback()});return}
 }catch(e){}
 fallback();
 function fallback(){
  try{
   const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.top='-1000px';
   document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);toast(okMsg);
  }catch(e){toast('مش عارف أنسخ، خد النص من هنا')}
 }
}
window.__cutText=function(){try{return cutText()}catch(e){return 'ERR '+e.message}};
/* ---------- dock UI ---------- */
const dock=$('dock');
let CP={h:0.11,s:0.15,v:0.95,t:'front',eye:false};
function cpHex(){const c=new THREE.Color();c.setHSL(CP.h,CP.s,CP.v);return '#'+c.getHexString()}
function cpRec(){try{return JSON.parse(localStorage.getItem('kd_rec')||'[]')}catch(e){return[]}}
function cpAdd(hex){const a=cpRec().filter(x=>x.toLowerCase()!==hex.toLowerCase());a.unshift(hex);localStorage.setItem('kd_rec',JSON.stringify(a.slice(0,14)))}
function cpDraw(){
 const sv=document.getElementById('cpSV'),hd=document.getElementById('cpH');if(!sv||!hd)return;
 const w=sv.width,h=sv.height,g=sv.getContext('2d');
 g.fillStyle='#'+new THREE.Color().setHSL(CP.h,1,0.5).getHexString();g.fillRect(0,0,w,h);
 let gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'#fff');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
 gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');g.fillStyle=gr;g.fillRect(0,0,w,h);
 const px=CP.s*w,py=(1-CP.v)*h;
 g.lineWidth=2;g.strokeStyle='#000';g.beginPath();g.arc(px,py,7,0,7);g.stroke();g.strokeStyle='#fff';g.beginPath();g.arc(px,py,6,0,7);g.stroke();
 const hg=hd.getContext('2d');const gr2=hg.createLinearGradient(0,0,hd.width,0);
 for(let i=0;i<=6;i++)gr2.addColorStop(i/6,'#'+new THREE.Color().setHSL(i/6,1,0.5).getHexString());
 hg.fillStyle=gr2;hg.fillRect(0,0,hd.width,hd.height);
 hg.lineWidth=2;hg.strokeStyle='#fff';hg.beginPath();hg.arc(CP.h*hd.width,hd.height/2,5,0,7);hg.stroke();
 const hex=cpHex(),ci=document.getElementById('cpHex');
 if(ci&&document.activeElement!==ci)ci.value=hex.toUpperCase();
 const c=new THREE.Color(hex),R=document.getElementById('cpR'),G=document.getElementById('cpG'),B=document.getElementById('cpB');
 if(R&&document.activeElement!==R){R.value=Math.round(c.r*255);G.value=Math.round(c.g*255);B.value=Math.round(c.b*255)}
}
function cpApply(hex){
 if(!/^#[0-9a-f]{6}$/i.test(hex))return toast(LANG==='ar'?'كود اللون غلط':'Bad colour');
 snap();
 if(CP.t==='counter')S.counter=hex;else if(CP.t==='floor')S.floor=hex;
 else{const u=find(sel);if(u)u.col=hex;else{S.front=hex;S.units.forEach(x=>{x.col=null})}}
 cpAdd(hex);save();refresh();toast(LANG==='ar'?'اتطبق اللون':'Colour applied');
}
function pickPix(cx,cy){try{render3();const gl=ren.getContext(),r=ren.domElement.getBoundingClientRect();
 const x=Math.round((cx-r.left)/r.width*ren.domElement.width),y=Math.round((r.height-(cy-r.top))/r.height*ren.domElement.height);
 const px=new Uint8Array(4);gl.readPixels(x,y,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
 return '#'+[px[0],px[1],px[2]].map(v=>v.toString(16).padStart(2,'0')).join('')}catch(e){return null}}
function buildCP(){
 const wrap=document.getElementById('cpWrap');if(!wrap)return;const ar=LANG==='ar';
 wrap.innerHTML='<div class="cp"><canvas id="cpSV" width="200" height="130"></canvas><canvas id="cpH" width="200" height="16"></canvas>'+
 '<div class="cpr"><input id="cpHex" class="cpin" placeholder="#RRGGBB"><input id="cpR" class="cpin n" type="number" min="0" max="255"><input id="cpG" class="cpin n" type="number" min="0" max="255"><input id="cpB" class="cpin n" type="number" min="0" max="255"></div>'+
 '<div class="cpr"><button class="btn y sm" id="cpOk">'+(ar?'موافق':'OK')+'</button><button class="btn sm" id="cpEye">'+(ar?'قطرة من المشهد':'Eyedropper')+'</button></div>'+
 '<div class="cpr" style="flex-wrap:wrap"><span style="font-size:12px;opacity:.75">'+(ar?'على':'Apply to')+'</span><button class="btn sm" id="cpTf" style="'+(CP.t==='front'?'background:#f5c21b;color:#15130f':'')+'">'+(ar?'الضلفة':'Front')+'</button><button class="btn sm" id="cpTc" style="'+(CP.t==='counter'?'background:#f5c21b;color:#15130f':'')+'">'+(ar?'الرخام':'Counter')+'</button><button class="btn sm" id="cpTl" style="'+(CP.t==='floor'?'background:#f5c21b;color:#15130f':'')+'">'+(ar?'الأرضية':'Floor')+'</button></div>'+
 '<div class="cprec" id="cpRec"></div></div>';
 const rec=document.getElementById('cpRec');
 rec.innerHTML=cpRec().map(c=>'<button data-c="'+c+'" style="background:'+c+'"></button>').join('')||'<span style="font-size:12px;opacity:.6">'+(ar?'لسه مفيش ألوان':'no recent colours')+'</span>';
 const sv=document.getElementById('cpSV'),hd=document.getElementById('cpH');
 const svMove=e=>{const r=sv.getBoundingClientRect();const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));CP.s=x;CP.v=1-y;cpDraw()};
 let drag=false;
 sv.addEventListener('pointerdown',e=>{drag=true;sv.setPointerCapture(e.pointerId);svMove(e)});
 sv.addEventListener('pointermove',e=>{if(drag)svMove(e)});
 sv.addEventListener('pointerup',()=>{drag=false});
 hd.addEventListener('pointerdown',e=>{const r=hd.getBoundingClientRect();CP.h=Math.max(0,Math.min(0.999,(e.clientX-r.left)/r.width));cpDraw()});
 const hexIn=document.getElementById('cpHex');
 hexIn.onchange=()=>{let v=hexIn.value.trim();if(v[0]!=='#')v='#'+v;if(!/^#[0-9a-f]{6}$/i.test(v))return;const c=new THREE.Color(v);const hsl={};c.getHSL(hsl);CP.h=hsl.h;CP.s=hsl.s;CP.v=Math.max(0.02,hsl.l);cpDraw()};
 ['cpR','cpG','cpB'].forEach(id=>{document.getElementById(id).onchange=()=>{const r=+document.getElementById('cpR').value||0,g=+document.getElementById('cpG').value||0,b=+document.getElementById('cpB').value||0;const c=new THREE.Color('rgb('+r+','+g+','+b+')');const hsl={};c.getHSL(hsl);CP.h=hsl.h;CP.s=hsl.s;CP.v=Math.max(0.02,hsl.l);cpDraw()}});
 document.getElementById('cpOk').onclick=()=>cpApply(cpHex());
 document.getElementById('cpTf').onclick=()=>{CP.t='front';buildCP()};
 document.getElementById('cpTc').onclick=()=>{CP.t='counter';buildCP()};
 document.getElementById('cpTl').onclick=()=>{CP.t='floor';buildCP()};
 document.getElementById('cpEye').onclick=()=>{CP.eye=true;setPanel(false);toast(ar?'دوس على أي حاجة في المشهد تاخد لونها':'Tap anything in the scene');};
 rec.onclick=e=>{const b=e.target.closest('button');if(b)cpApply(b.dataset.c)};
 cpDraw();
}
function sw(arr,cur,id){const has=(cur&&arr.some(function(c){return String(c[0]).toLowerCase()===String(cur).toLowerCase()}));return '<div class="sw" id="'+id+'">'+(has?'':'<button class="on" disabled title="الحالي" style="background:'+cur+';"></button>')+arr.map((c,i)=>'<button data-i="'+i+'" title="'+t(c[1])+'" aria-label="'+t(c[1])+'" style="background:'+c[0]+'" class="'+(cur&&cur.toLowerCase()===c[0].toLowerCase()?'on':'')+'"></button>').join('')+'</div>'}
function apInfo(u){const d=APPL.find(a=>a.k===u.k);if(!d)return '';const _pv=(u.k==='ap_heater'||u.vent)?'<div style="margin-top:6px;background:#fff4d6;border:1px solid #e0b32a;border-radius:8px;padding:6px 8px;font-weight:800;color:#7a5b00;line-height:1.7">مبدئي — مش للتصنيع. محتاج معاينة فني غاز مؤهل.</div>':'';return '<div class="tip" style="line-height:1.7">'+d.model+'<br>'+d.spec+' · '+d.src+'</div>'+_pv}
function selBar(){
 const u=find(sel);if(!u)return '';
 return '<div id="selbar"><div class="t"><span>#'+num(u)+' '+uname(u)+' '+u.w+'×'+u.d+'</span><button class="btn sm" id="selx">✕</button></div>'+
  (u.kind==='appliance'?apInfo(u):'')+'<div class="lb">العرض جاهز</div><div class="chips" id="wpz">'+[80,100,120,140,160].map(w=>'<button data-w="'+w+'" class="'+(u.w===w?'on':'')+'">'+w+'</button>').join('')+'</div>'+
  '<div class="row" style="align-items:flex-end"><label class="f">الارتفاع (سم)<input id="hv" type="number" inputmode="numeric" value="'+u.h+'"></label><button class="btn sm" id="bdel2">🗑 حذف الوحدة</button></div>'+'<div class="row" style="align-items:center"><div class="stp"><button id="wm">−</button><input id="wv" type="number" value="'+u.w+'" inputmode="numeric"><button id="wp">+</button></div>'+
  
  '<button class="btn sm" id="bcls">'+(facesState(u.id)?'اقفل الضلف':'افتح الضلف')+'</button>'+'<button class="btn sm" id="bvent">'+((u.vent)?'شقوق: ظاهرة (مبدئي)':'شقوق: مخفية')+'</button><button class="btn sm" id="bst">سحّاب ستانلس</button><button class="btn sm" id="shm">− أرفف</button><button class="btn sm" id="shv" style="pointer-events:none">'+((u.sh)||0)+'</button><button class="btn sm" id="shp">+ أرفف</button><button class="btn sm" id="bdiv">▥ '+t('div')+' '+((u.div||0))+'</button><button class="btn sm" id="bshp">⧉ '+t('applyShape')+'</button><button class="btn sm" id="brot">↻ '+t('rot')+'</button><button class="btn sm" id="bdup">⧉ '+t('dup')+'</button><button class="btn sm" id="biso">'+(S.iso===u.id?'◉ عزل':'◎ عزل')+'</button><button class="btn sm" id="bhide">'+(u.hid?'👁 إظهار':'🚫 إخفاء')+'</button><button class="btn sm" id="block">'+(u.lock?'🔒 مقفول':'🔓 قفل')+'</button><button class="btn sm" id="bnc">'+(u.nc?'▭ بدون رخام':'▬ رخام')+'</button><button class="btn sm" id="bdel">🗑 '+t('del')+'</button></div>'+
  ''+'</div>'}
function panelRoomFit(){
 try{
  if(window.innerWidth>900)return;
  const R=S.room,M=0.01,diag=Math.hypot(R.w*M,R.d*M);
  orb.tx=R.w*M/2;orb.tz=R.d*M/2;orb.ty=1.0;
  orb.r=Math.max(orb.r,diag*1.28);
 }catch(e){}
}
function panelZoom(o){try{if(window.innerWidth>900)return;
 if(o){
  if(!window.__orb0)window.__orb0={tx:orb.tx,ty:orb.ty,tz:orb.tz,r:orb.r,th:orb.th,ph:orb.ph};
  try{panelRoomFit()}catch(e){}
 }else if(window.__orb0){const s0=window.__orb0;orb.tx=s0.tx;orb.ty=s0.ty;orb.tz=s0.tz;orb.r=s0.r;orb.th=s0.th;orb.ph=s0.ph;window.__orb0=null}
 render3();
}catch(e){}}
function setPanel(o){try{if(o&&window.kdSplashOff)kdSplashOff()}catch(e){}try{var _sp=document.getElementById('splash');if(_sp&&o)_sp.style.pointerEvents='none'}catch(e){}$('dock').classList.toggle('on',o);try{const dk=$('dock');if(dk)dk.style.transform=o?'none':(window.innerWidth<900?'translateY(103%)':'translateX(103%)')}catch(e){}$('bd').classList.toggle('on',o);try{document.body.classList.toggle('panel-open',!!o)}catch(e){}try{const ut=document.getElementById('utb');if(ut){ut.style.display=o?'none':'';if(o)ut.classList.remove('on')}try{utbApply()}catch(e){}const tb=document.getElementById('tbar');if(tb)tb.style.display=o?'none':''}catch(e){}try{panelZoom(o)}catch(e){}try{camShow()}catch(e){}}
(function(){const d=document.getElementById('dock');if(!d||d.dataset.sw)return;d.dataset.sw='1';
 let sy=0,dy=0,act=false;
 const open=()=>document.body.classList.contains('panel-open');
 const start=function(y){act=true;sy=y;dy=0;d.style.transition='none'};
 const move=function(y){if(!act)return;dy=Math.max(0,y-sy);if(dy>0)d.style.transform='translateY('+dy+'px)'};
 const end=function(){if(!act)return;act=false;d.style.transition='';d.style.transform='';const g=dy>70;const tapClose=(dy<10&&(sy-d.getBoundingClientRect().top)<36);dy=0;if(g||tapClose)setPanel(false)};
 d.addEventListener('pointerdown',function(e){if(!open())return;if(e.pointerType==='mouse'&&e.button!==0)return;
  if(e.target&&e.target.closest&&e.target.closest('button,a,input,select,textarea,label'))return;
  const r=d.getBoundingClientRect();if(e.clientY-r.top>150)return;
  try{d.setPointerCapture(e.pointerId)}catch(_){}
  start(e.clientY)});
 d.addEventListener('pointermove',function(e){move(e.clientY)});
 d.addEventListener('pointerup',end);d.addEventListener('pointercancel',end);
 d.addEventListener('touchstart',function(e){if(!open()||!e.touches[0])return;const r=d.getBoundingClientRect();if(e.touches[0].clientY-r.top>150)return;start(e.touches[0].clientY)},{passive:true});
 d.addEventListener('touchmove',function(e){if(!act||!e.touches[0])return;move(e.touches[0].clientY)},{passive:true});
 d.addEventListener('touchend',end);d.addEventListener('touchcancel',end);
})();
function renderDock(keepScroll){
 const ob=document.getElementById('dbody');const sc=ob?ob.scrollTop:0;let h='';
 const PH='<div class="phead"><div class="t">'+t('s'+step)+'<small dir="ltr" style="unicode-bidi:isolate">'+step+' / 4</small></div><button id="dxc" aria-label="close">×</button></div>';
 if(step===1){
  h='<button class="btn y" id="laybtn" style="width:100%;margin-bottom:8px;padding:10px;font-size:13px">تغيير رصة المطبخ · '+(({straight:'خط واحد',L:'زاوية L',U:'حرف U'})[S.lay]||'خط واحد')+'</button>'+
   '<button class="btn" id="wdopen" style="width:100%;margin-bottom:8px;padding:10px;font-size:13px">مشغّل الشبابيك والبيبان · رسم وتخصيم</button>'+
   '<button class="btn" id="drbtn" style="width:100%;margin-bottom:8px;padding:10px;font-size:13px">صفاية فوق الحوض: '+((S.drOn===0)?'مقفولة':(((S.units||[]).filter(function(u){return isSinkUnit(u)&&!u.hid}).length)?'شغالة':'مفيش حوض — ضيف حوض من المكتبة'))+'</button>'+
   '<div class="row"><label class="f">'+t('w')+'<input id="rw" type="number" inputmode="numeric" placeholder="سم" value="'+(S.room.w||'')+'"></label><label class="f">'+t('d')+'<input id="rd" type="number" inputmode="numeric" placeholder="سم" value="'+(S.room.d||'')+'"></label><label class="f">'+t('h')+'<input id="rh" type="number" inputmode="numeric" placeholder="سم" value="'+(S.room.h||'')+'"></label></div>'+
  ((function(){try{return localStorage.getItem('kdHint3d')?'':'<div class="tip" id="hint3d" style="display:flex;gap:8px;align-items:center"><span style="flex:1">عايز تفتح الضلف؟ فيه زرار «افتح الضلف» في تاب الألوان.</span><button class="btn sm" id="hintx" style="padding:3px 10px">تمام</button></div>'}catch(e){return ''}})())+'<div class="lb">الشباك</div><div class="row" style="gap:6px;align-items:flex-end"><label class="f">الحيطة<select id="wwall"><option value="">مفيش</option><option value="A">أمامي</option><option value="B">خلفي</option><option value="C">شمال</option><option value="D">يمين</option></select></label><label class="f">من الطرف (سم)<input id="wpos" type="number" inputmode="numeric" value="'+((S.win&&S.win.pos)||60)+'"></label><label class="f">العرض (سم)<input id="wwid" type="number" inputmode="numeric" value="'+((S.win&&S.win.w)||120)+'"></label></div>'+
  '<div class="lb">'+t('tpl')+'</div><div class="chips" id="tpls"><button data-t="">'+(LANG==='ar'?'فاضي':t('tEmpty'))+'</button><button data-t="straight">'+(LANG==='ar'?'حيطة':t('tStraight'))+'</button><button data-t="L">'+(LANG==='ar'?'L':t('tL'))+'</button><button data-t="U">'+(LANG==='ar'?'U':t('tU'))+'</button><button data-t="island">'+(LANG==='ar'?'جزيرة':t('tIsl'))+'</button></div>'+
  '<div class="lb">خامة المطبخ</div><div class="chips" id="mkmat"><button data-m="alu" class="'+(((S.mk&&S.mk.m)||'alu')==='alu'?'on':'')+'">ألوميتال</button><button data-m="mdf" class="'+((S.mk&&S.mk.m)==='mdf'?'on':'')+'">MDF</button><button data-m="fib" class="'+((S.mk&&S.mk.m)==='fib'?'on':'')+'">فيبر</button></div>'+
  '<div class="lb">نوع المطبخ</div><div class="chips" id="mktype"><button data-y="mod" class="'+(((S.mk&&S.mk.type)||'mod')==='mod'?'on':'')+'">مودرن</button><button data-y="classic" class="'+((S.mk&&S.mk.type)==='classic'?'on':'')+'">كلاسيك</button><button data-y="minimal" class="'+((S.mk&&S.mk.type)==='minimal'?'on':'')+'">مينيمال</button></div>'+
  '<div class="lb">ظهر الوحدات</div><div class="chips" id="mkback"><button data-b="1" class="'+((!S.mk||S.mk.back!==0)?'on':'')+'">بظهر</button><button data-b="0" class="'+((S.mk&&S.mk.back===0)?'on':'')+'">من غير ظهر</button></div>'+
  '<div class="row nav"><button class="btn y" id="n1">'+t('next')+' ←</button></div>'}
 if(step===2){
  var _nOn=LIBS.filter(function(L){return kdLibOn(L.id)}).length;
  h='<div class="chips" id="cats">'+CATS.map(c=>'<button data-c="'+c+'" class="'+(cat===c?'on':'')+'">'+t(CATN[c])+' <b>'+(c==='all'?CAT.filter(x=>!x.hid).length:CAT.filter(x=>!x.hid&&x.c===c).length)+'</b></button>').join('')+'</div>'+
  '<input class="srch" id="cq" type="search" placeholder="'+t('search')+'">'+repBarHTML()+'<div class="cards" id="cards">'+cardsHTML()+'</div>'+
  '<button class="btn" id="veropen" style="width:100%;margin:10px 0 6px;padding:9px;font-size:13px">نسخ العملاء · '+kdVers().length+' محفوظة · احفظ وقارن</button>'+
  '<button class="btn" id="libopen" style="width:100%;margin-bottom:8px;padding:9px;font-size:13px">المكتبات · '+_nOn+' من '+LIBS.length+' متحمّلة · اضغط للتحميل</button>'+
  '<button class="btn" id="acclib" style="width:100%;margin-bottom:8px;padding:9px;font-size:13px">مكتبة الاكسسوارات · أكواد وأوزان وصور</button>'+
  '<div class="tip">'+t('catNote')+'</div>'+
  '<div class="row nav"><button class="btn" id="b1">→ '+t('back')+'</button><button class="btn y" id="n2">'+t('next')+' ←</button></div>'}
 if(step===3){
  h='<div class="lb">'+t('fcol')+'</div>'+sw(FR,S.front,'swf')+'<div class="lb">'+t('light')+'</div><div class="chips" id="lts"><button data-l="day" class="'+(S.light==='day'?'on':'')+'">'+t('lDay')+'</button><button data-l="eve" class="'+(S.light==='eve'?'on':'')+'">'+t('lEve')+'</button><button data-l="led" class="'+(S.led?'on':'')+'">'+t('led')+'</button><button data-l="real" class="'+(S.real?'on':'')+'">'+t('real')+'</button></div>'+
  uCard(find(sel))+selBar()+'<div class="lb">'+t('ccol')+'</div>'+sw(CT,S.counter,'swc')+'<div class="lb">'+t('floor')+'</div>'+sw(FL,S.floor,'swl')+'<div class="lb">ألوان جاهزة للمطبخ كله</div>'+'<div class="chips" id="rpz">'+ROOMPRESETS.map(function(p,i){return '<button data-rp="'+i+'">'+p.n+'</button>'}).join('')+'</div>'+'<div class="lb">لون الحيطة (يتحط على الحيطة الأربعة)</div>'+swr(PAL,((S.wallCol&&S.wallCol.A)||'#F0EBDD'),'swwall')+'<div class="lb">أو غيّر حيطة لوحدها</div>'+['A','B','C','D'].map(function(k){return '<div class="cpr" style="align-items:center;gap:8px"><span style="font-size:12.5px;min-width:56px">حيطة '+WALN[k]+'</span><input class="cpin" id="wc'+k+'" type="color" value="'+(((S.wallCol&&S.wallCol[k])||'#F0EBDD'))+'" style="width:46px;height:34px;padding:2px"><input class="cpin" id="wh'+k+'" type="text" maxlength="7" value="'+(((S.wallCol&&S.wallCol[k])||'#F0EBDD'))+'" style="width:94px"></div>'}).join('')+'<div class="lb">إضاءة</div>'+'<div class="chips" id="lty">'+LITY.map(function(x){return '<button data-lt="'+x[0]+'" class="'+(LT===x[0]?'on':'')+'">'+x[1]+'</button>'}).join('')+'</div>'+'<div class="cpr" style="align-items:center;gap:8px"><span style="font-size:12px">الشدة</span><input id="lvi" type="range" min="0.2" max="3" step="0.1" value="'+LV+'" style="flex:1"><b id="lvv" style="font-size:12px;min-width:26px">'+LV+'</b></div>'+'<div class="chips" id="ltk"><button data-lk="2700" class="'+(LTK<=3000?'on':'')+'">دافي</button><button data-lk="4000" class="'+(LTK>3000&&LTK<=4600?'on':'')+'">طبيعي</button><button data-lk="6000" class="'+(LTK>4600?'on':'')+'">بارد</button></div>'+'<button class="btn y" id="liadd" style="width:100%;padding:10px;margin-top:6px">أضف إضاءة</button>'+((S.lights&&S.lights.length)?'<div style="margin-top:8px">'+S.lights.map(function(L,i){return '<div class="cpr" style="align-items:center;gap:6px;border:1px solid #e2dccb;border-radius:10px;padding:6px 8px;margin:5px 0"><span style="flex:1;font-size:12px;min-width:0">'+lightName(L.t)+' · '+kTname(L.k)+' · '+L.i+'</span><input class="cpin n" type="number" data-lx="'+i+'" value="'+L.x+'" style="width:62px" title="س"><input class="cpin n" type="number" data-ly="'+i+'" value="'+L.y+'" style="width:62px" title="ص"><button class="btn sm" data-ldel="'+i+'" style="padding:5px 9px">مسح</button></div>'}).join('')+'</div>':'<div class="tip">مفيش إضاءة مضافة. اختار النوع والشدة وأضف.</div>')+
  '<div class="lb">'+(LANG==='ar'?'صورة الأرضية':'Floor tile image')+'</div>'+
  '<div class="cpr"><label class="btn sm" style="position:relative;overflow:hidden">'+(LANG==='ar'?'ارفع صورة':'Upload')+'<input id="fimg" type="file" accept="image/*" style="position:absolute;inset:0;opacity:0"></label>'+
  '<input id="ftw" class="cpin n" type="number" value="'+((S.floorTile&&S.floorTile.w)||60)+'" title="'+(LANG==='ar'?'عرض البلاطة سم':'tile width cm')+'">'+
  '<input id="fth" class="cpin n" type="number" value="'+((S.floorTile&&S.floorTile.h)||60)+'" title="'+(LANG==='ar'?'ارتفاع البلاطة سم':'tile height cm')+'">'+
  (S.floorImg?'<button class="btn sm" id="fclr">'+(LANG==='ar'?'افتراضي':'Reset')+'</button>':'')+'</div>'+
  '<div class="lb">'+(LANG==='ar'?'صورة الحيطان':'Wall tile image')+'</div>'+
  '<div class="cpr"><label class="btn sm" style="position:relative;overflow:hidden">'+(LANG==='ar'?'ارفع صورة':'Upload')+'<input id="wimg" type="file" accept="image/*" style="position:absolute;inset:0;opacity:0"></label>'+
  '<input id="wtw" class="cpin n" type="number" value="'+((S.wallTile&&S.wallTile.w)||60)+'" title="'+(LANG==='ar'?'عرض البلاطة سم':'tile width cm')+'">'+
  '<input id="wth" class="cpin n" type="number" value="'+((S.wallTile&&S.wallTile.h)||60)+'" title="'+(LANG==='ar'?'ارتفاع البلاطة سم':'tile height cm')+'">'+
  (S.wallImg?'<button class="btn sm" id="wclr">'+(LANG==='ar'?'افتراضي':'Reset')+'</button>':'')+'</div>'+
  '<div class="lb">'+t('hnd')+'</div><div class="chips" id="hnds"><button data-h="bar" class="'+(S.handle==='bar'?'on':'')+'">'+t('hBar')+'</button><button data-h="knob" class="'+(S.handle==='knob'?'on':'')+'">'+t('hKnob')+'</button><button data-h="none" class="'+(S.handle==='none'?'on':'')+'">'+t('hNone')+'</button></div>'+
  '<div class="lb">'+(LANG==='ar'?'كارتلة ألوان':'Colour picker')+'</div><div id="cpWrap"></div>'+'<div class="tip">'+t('colTip')+'</div><div class="row nav"><button class="btn" id="b2">→ '+t('back')+'</button><button class="btn sm" id="bAll">'+t('applyAll')+'</button><button class="btn y" id="n3">'+t('next')+' ←</button></div>'}
 if(step===4){
  const rows=cutRows(),sh=sheets(rows);
  const qq=quoteLines();
  const sd=SHOPD;
  const _WL=warnList();
  const _werr=_WL.filter(function(x){return x.lvl==='err'}).length;
  h='<button class="btn" id="warnbtn" style="width:100%;margin-bottom:10px;padding:11px;font-size:13.5px;font-weight:800;background:'+(_WL.length?(_werr?'#fdecec':'#fff7e0'):'#eafaf0')+';color:'+(_WL.length?(_werr?'#a01b1b':'#8a6a00'):'#0a7a3f')+';border:1px solid '+(_WL.length?(_werr?'#f0b4b4':'#e8d69a'):'#b9e4c9')+'">'+(_WL.length?('ملاحظات التصميم ('+_WL.length+') · اضغط تشوفها'):'مفيش تحذيرات في التصميم')+'</button>'+
   '<button class="btn" id="pkbtn" style="width:100%;margin-bottom:10px;padding:11px;font-size:13.5px;background:#f5c21b;color:#15130f;font-weight:800">ملف العميل (PDF)</button>'+
   '<div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn" id="codeS" style="flex:1;padding:10px;font-size:12.5px">حفظ بكود</button><button class="btn" id="codeL" style="flex:1;padding:10px;font-size:12.5px">استرجاع بكود</button></div>'+
   '<div style="font-size:10.5px;color:#6b6455;line-height:1.6;margin:-4px 2px 10px">«حفظ بكود» بينسخ التصميم كله كنص واحد. خُد النص كله والزقّه زي ما هو في «استرجاع بكود» عشان التصميم يرجع.</div>'+'<button class="btn y" id="bombtn" style="width:100%;margin-bottom:10px;padding:11px;font-size:13.5px">قايمة القطع (BOM) · '+rows.length+' قطعة · '+S.units.filter(function(u){return !u.hid}).length+' وحدة</button>'+
   '<div class="lb" style="margin-top:18px">اسم الورشة <small style="color:var(--dim);font-weight:600">(بيظهر في عرض السعر)</small></div>'+'<div class="row"><label class="f"><input id="shopn" value="'+hsc(S.shop||sd.name)+'" placeholder="'+sd.name+'"></label></div>'+
  '<div class="lb">إيميل الورشة <small style="color:var(--dim);font-weight:600">(اختياري)</small></div>'+'<div class="row"><label class="f"><input id="shopem" type="email" dir="ltr" inputmode="email" autocomplete="off" style="text-align:left" value="'+hsc(S.shopEm===undefined?sd.em:S.shopEm)+'" placeholder="'+sd.em+'"></label></div>'+
  '<div class="lb">تليفون <small style="color:var(--dim);font-weight:600">(اختياري)</small></div>'+'<div class="row"><label class="f"><input id="shoptel" type="tel" dir="ltr" inputmode="tel" autocomplete="off" style="text-align:left" value="'+hsc(S.shopTel===undefined?sd.tel:S.shopTel)+'" placeholder="'+sd.tel+'"></label></div>'+
  '<div class="lb">واتساب <small style="color:var(--dim);font-weight:600">(اختياري)</small></div>'+'<div class="row"><label class="f"><input id="shopwa" type="tel" dir="ltr" inputmode="tel" autocomplete="off" style="text-align:left" value="'+hsc(S.shopWa===undefined?sd.wa:S.shopWa)+'" placeholder="'+sd.wa+'"></label></div>'+
  '<div class="prc"><div class="prr"><span>سعر المتر المربع</span><b>'+(qq.base?qq.base+' ج':'—')+'</b></div>'+'<div class="prr"><span>مساحة الوحدات (عرض × ارتفاع)</span><b>'+qq.area.toFixed(2)+' م²</b></div>'+'<div class="prr tot"><span>الإجمالي التقديري</span><b>'+(qq.base?money(qq.total)+' ج':'—')+'</b></div>'+'<div class="prn">'+(qq.base?'مجموع كل وحدة (مساحتها × سعر متر نوعها)، قبل الرخام والإكسسوارت والأجهزة. تقديري وبيتأكد بعد المعاينة.':'اختار الخامة من شاشة المعطيات عشان يظهر السعر.')+'</div></div>'+
  (function(){const ln=linTotals();const inp='style="width:84px;text-align:center;background:#ffffff;color:#15130f;border:1px solid #dcd5c2;border-radius:8px;padding:7px;font-weight:800"';
   return '<div class="prc"><div class="prr"><span>سعر المتر الطولي — قواعد (ج/م.ط)</span><b><input id="pL" type="number" inputmode="numeric" min="0" '+inp+' value="'+(S.pL||'')+'" placeholder="0"></b></div>'+
   '<div class="prr"><span>سعر المتر الطولي — علويات (ج/م.ط)</span><b><input id="pU" type="number" inputmode="numeric" min="0" '+inp+' value="'+(S.pU||'')+'" placeholder="0"></b></div>'+
   '<div class="prr"><span>أطوال القواعد</span><b>'+Math.round(ln.bm*100)+' سم</b></div>'+
   '<div class="prr"><span>أطوال العلويات</span><b>'+Math.round(ln.tm*100)+' سم</b></div>'+
   '<div class="prr tot"><span>الإجمالي الطولي</span><b>'+(ln.has?money(ln.total)+' ج':'—')+'</b></div>'+
   '<div class="prr"><span>طريقة التسعير الافتراضية</span><b><button type="button" id="pmSq" style="padding:6px 12px;border-radius:9px;border:1px solid #dcd5c2;margin:0 4px;font-weight:800;'+(pmode()==='sq'?'background:#f5c21b;color:#15130f':'background:#f4f1e8;color:#4a453a')+'">مربع</button><button type="button" id="pmLin" style="padding:6px 12px;border-radius:9px;border:1px solid #3a3a2c;font-weight:800;'+(pmode()==='lin'?'background:#f5c21b;color:#15130f':'background:#f4f1e8;color:#4a453a')+'">طولي</button></b></div>'+
   '<div class="prn">الطول بيتحسب من عرض الوحدة في المسقط (مش العمق). الاتنين بيتحسبوا وبيظهروا، والطريقة المختارة هي اللي بتتطبع في عرض السعر.</div></div>'})()+
  (function(){const _ts=topSheetCount(topRows());const inp2='style="width:96px;text-align:center;background:#ffffff;color:#15130f;border:1px solid #dcd5c2;border-radius:8px;padding:7px;font-weight:800"';
   return '<div class="prc"><div class="prr"><span>سعر لوح السطح (٣.٠٠×١.٢٠ م) ج</span><b><input id="tsp" type="number" inputmode="numeric" min="0" '+inp2+' value="'+(S.topSheetPrice||'')+'" placeholder="0"></b></div>'+
   '<div class="prr"><span>ألواح السطح المطلوبة</span><b>'+_ts.need+' لوح</b></div>'+
   '<div class="prr"><span>مساحة السطح (صافي)</span><b>'+cm2Of(_ts.area)+'</b></div>'+
   '<div class="prr tot"><span>تكلفة الأسطح</span><b>'+(topPrice()?money(topPrice()*_ts.need)+' ج':'—')+'</b></div>'+
   '<div class="lb" style="margin-top:16px">أسعار خامات الورشة</div>'+
   '<div class="prr"><span>سعر لوح الفيبر / MDF (٢.٤٤×١.٢٢ م) ج</span><b><input id="psheet" type="number" inputmode="numeric" min="0" '+inp2+' value="'+(S.pSheet||'')+'" placeholder="0"></b></div>'+
   '<div class="prr"><span>سعر متر القطاع (ج/م)</span><b><input id="pprof" type="number" inputmode="decimal" min="0" '+inp2+' value="'+(S.pProf||'')+'" placeholder="0"></b></div>'+
   '<div class="prr"><span>الاكسسوار للتصميم كله (ج)</span><b><input id="pacc" type="number" inputmode="numeric" min="0" '+inp2+' value="'+(S.pAcc||'')+'" placeholder="0"></b></div>'+
   '<div class="prn">السطح بيتحسب باللوح: عدد ألواح ٣٠٠×١٢٠ سم × سعر اللوح. سيب السعر فاضي لو مش عايزه يظهر في العرض.</div></div>'})()+
  '<div class="kv"><span>'+S.units.length+' '+t('units')+'</span><span>'+sh.n+' '+t('pieces')+'</span><span>'+t('sheets')+': '+sh.sh+'</span></div>'+
  '<div class="row"><button class="btn y" id="sExp" style="width:100%">📤 التصدير — كل الملفات في مكان واحد</button></div>'+
  '<div class="lb">تصدير</div>'+
  '<div class="row"><button class="btn y" id="sPdf">عرض سعر PDF</button><button class="btn" id="sPlan">'+t('savePlan')+'</button></div>'+
  '<div class="row"><button class="btn" id="sCut2">قائمة القص والتقطيع</button><button class="btn" id="sRen">'+t('render')+'</button></div>'+
  '<div class="lb">مشاركة</div>'+
  '<div class="row"><button class="btn y" id="sWa">'+t('sendWa')+'</button><button class="btn" id="sLink">'+t('link')+'</button></div>'+
  '<div class="row"><button class="btn" id="sQuote" style="width:100%">'+t('quote')+'</button></div>'+
  '<div class="lb">أدوات</div>'+
  '<div class="row"><button class="btn" id="sAI">'+ta('b')+'</button><button class="btn" id="sShop">'+t('shop')+'</button></div>'+
  '<div class="row"><button class="btn" id="sCut">'+t('cut')+'</button><button class="btn" id="sDed">'+t('ded')+'</button></div>'+
  '<div class="row"><button class="btn" id="sStd" style="width:100%">المقاسات القياسية</button></div>'+
  '<div class="row"><button class="btn k" id="sMore" style="width:100%">'+(MOREM?'المزيد ▴':'المزيد ▾')+'</button></div>'+
  '<div id="moreBox" style="'+(MOREM?'':'display:none')+'"><div class="row"><button class="btn" id="sImg" style="width:100%">'+t('save3d')+'</button></div></div>'+
  '<div class="tip" id="shoptip" style="display:none"></div>'+'<div class="row nav"><button class="btn" id="b3">→ '+t('back')+'</button></div>'}
 dock.innerHTML='';
 const bd=document.createElement('div');bd.id='dbody';bd.innerHTML=PH+h;
 const ph=bd.querySelector('.phead');dock.appendChild(bd);if(ph)dock.insertBefore(ph,bd);
 const nv=bd.querySelector('.row.nav');if(nv)dock.appendChild(nv);
 try{document.body.classList.toggle('c-tab',step===3)}catch(e){}try{document.body.classList.toggle('kd-u2',step===2)}catch(e){}try{document.body.classList.toggle('kd-u4',step===4)}catch(e){}
 bindDock();if(step===3)buildCP();
 const xc=$('dxc');if(xc){let _cl=0;const closeX=function(ev){if(ev){try{ev.preventDefault();ev.stopPropagation()}catch(_){}}const t=Date.now();if(t-_cl<350)return;_cl=t;setPanel(false)};xc.onclick=closeX;xc.addEventListener('pointerup',function(ev){ev.stopPropagation()});xc.addEventListener('pointerdown',function(ev){ev.stopPropagation()});xc.addEventListener('touchend',function(ev){ev.stopPropagation()})}if(keepScroll)bd.scrollTop=sc;if(step===2)lazyThumbs();
try{applyBrandUI()}catch(e){}
try{kdBarMount()}catch(e){}
try{render3()}catch(e){}
}
function kdBarUp(){
 const d=document.getElementById('dbody'),tr=document.getElementById('kdbar'),th=document.getElementById('kdthumb');
 if(!d||!tr||!th)return;
 const sh=d.scrollHeight,ch=d.clientHeight;
 if(sh<=ch+6){tr.style.display='none';return}
 tr.style.display='block';
 const dh=Math.max(40,ch-12);
 tr.style.top=(d.offsetTop+6)+'px';tr.style.height=dh+'px';
 const hh=Math.max(34,Math.round(dh*ch/sh));
 th.style.height=hh+'px';
 const max=sh-ch,span=Math.max(1,dh-hh);
 const y=max>0?Math.min(span,Math.round(d.scrollTop/max*span)):0;
 th.style.transform='translateY('+y+'px)';
}
function kdBarMount(){
 const dk=document.getElementById('dock'),d=document.getElementById('dbody');
 if(!dk||!d)return;
 let tr=document.getElementById('kdbar');
 if(!tr){
  tr=document.createElement('div');tr.id='kdbar';tr.innerHTML='<div id="kdthumb"></div>';
  dk.appendChild(tr);
  const th=tr.firstChild;
  let drag=false,sy=0,st=0,ratio=1;
  const geo=function(){const sh=d.scrollHeight,ch=d.clientHeight,dh=tr.offsetHeight||1,hh=th.offsetHeight||1;
   ratio=(sh-ch)/Math.max(1,dh-hh);return ratio};
  const down=function(e){drag=true;sy=e.clientY;st=d.scrollTop;geo();try{th.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault();e.stopPropagation()};
  const move=function(e){if(!drag)return;d.scrollTop=st+(e.clientY-sy)*ratio;e.preventDefault();e.stopPropagation()};
  const up=function(e){drag=false;try{th.releasePointerCapture(e.pointerId)}catch(_){}};
  th.addEventListener('pointerdown',down);
  th.addEventListener('pointermove',move);
  th.addEventListener('pointerup',up);
  th.addEventListener('pointercancel',up);
  tr.addEventListener('pointerdown',function(e){if(e.target===th)return;
   const r=tr.getBoundingClientRect();const p=(e.clientY-r.top)/Math.max(1,r.height);
   d.scrollTop=p*(d.scrollHeight-d.clientHeight);e.preventDefault()});
  d.addEventListener('scroll',function(){try{kdBarUp()}catch(_){}},{passive:true});
  window.addEventListener('resize',function(){setTimeout(function(){try{kdBarUp()}catch(_){}},90)});
 }
 var _t=function(){try{kdBarUp()}catch(_){}};
 setTimeout(_t,0);setTimeout(_t,120);setTimeout(_t,420);setTimeout(_t,900);setTimeout(_t,1600);
 var _n=0;var _tick=function(){_t();if(++_n<50)requestAnimationFrame(_tick)};requestAnimationFrame(_tick);
 try{if(window.ResizeObserver){var _ro=new ResizeObserver(function(){_t()});_ro.observe(d);
  var _mo=new MutationObserver(function(){_t()});_mo.observe(d,{childList:true,subtree:true})}}catch(_){}
}
let QF='';
function repBarHTML(){
 let u=null;try{u=find(sel)}catch(e){}
 if(!u)return '<div class="tip" id="repbar">عايز تستبدل وحدة؟ اختارها من الـ3D الأول، وبعدين دوس «⟳ استبدال» تحت الشكل اللي عايزه.</div>';
 return '<div class="tip" id="repbar" style="background:#fff7e0;border-color:#e8d69a">الاستبدال هيتم على <b>وحدة #'+num(u)+' · '+unitLabel(u)+'</b> · '+u.w+'×'+u.d+'×'+u.h+' سم · في نفس المكان ونفس المقاس.</div>';
}
function gemPrompt(){
 var us=(S.units||[]).slice();
 var top=us.filter(function(u){return (u.e||0)>=160}).sort(function(a,b){return b.x-a.x});
 var bot=us.filter(function(u){return (u.e||0)<160}).sort(function(a,b){return b.x-a.x});
 var L=[];
 L.push('صمّم صورة واقعية فوتوغرافية لمطبخ ألوميتال من التصميم ده بالظبط، بنفس المقاسات والألوان.');
 L.push('');
 L.push('الغرفة: عرض '+S.room.w+' سم × عمق '+S.room.d+' سم × ارتفاع '+S.room.h+' سم.'+(S.win?(' الشباك على الحيطة '+S.win.wall+' عند '+S.win.pos+' سم من الركن، عرضه '+S.win.w+' سم.'):''));
 L.push('');
 L.push('الوحدات العلوية (من اليمين للشمال):');
 top.forEach(function(u){L.push('- '+unitLabel(u)+': عرض '+u.w+' × عمق '+u.d+' × ارتفاع '+u.h+' سم، قاعدة على ارتفاع '+(u.e||0)+' سم من الأرض.')});
 L.push('');
 L.push('الوحدات السفلية (من اليمين للشمال):');
 bot.forEach(function(u){L.push('- '+unitLabel(u)+': عرض '+u.w+' × عمق '+u.d+' × ارتفاع '+u.h+' سم، واقفة على الأرض.')});
 L.push('');
 L.push('الألوان:');
 L.push('- واجهات الضلف والأبواب: '+S.front+' — ألومنيوم بلمعة خفيفة (شبه مطفي).');
 L.push('- جسم الوحدات من جوه: '+(S.cCol||'')+'.');
 L.push('- الحواف والقطاعات: '+(S.pCol||'')+'.');
 L.push('- الأرفف: '+(S.sCol||'')+'. ضهر الوحدات: '+(S.nCol||'')+'.');
 L.push('- سطح العمل: '+(S.counter||'')+' رخام فاتح.');
 L.push('- الأرضية: '+(S.floor||'')+'.');
 L.push('');
 L.push('الوصف الخارجي: زاوية كاميرا ثلاث أرباع من ارتفاع نظر واقف، عدسة ٣٥ مم، إضاءة نهار طبيعية دافية من الشباك، ظلال ناعمة، خامات واقعية (ألومنيوم ورخام وخشب)، صورة فوتوغرافية واقعية عالية الجودة، من غير أي نصوص أو لوجو أو علامات مائية في الصورة.');
 return L.join('\n')
}
function cardsHTML(){const q=QF.trim().toLowerCase();
 const list=CAT.filter(c=>!c.hid&&(cat==='all'||c.c===cat)&&(!q||((clabel(c)+' '+(c.code||'')+' '+c.kind).toLowerCase().indexOf(q)>=0)));
 if(cat==='all'&&!q){list.sort(function(a,b){var A=(a.c==='app')?0:1,B=(b.c==='app')?0:1;return A-B})}
 if(!list.length)return '<div class="tip">'+t('none')+'</div>';
 const shown=(window.__allCat?list:list.slice(0,12));return shown.map(function(c){var n=0;try{n=(S.units||[]).filter(function(u){return u.kind===(c.kind||c.k)}).length}catch(e){}var im='';try{im=unitThumb(c)}catch(e){}var bd=n?'<span style="position:absolute;top:4px;inset-inline-end:6px;background:#f5c21b;color:#15130f;font-weight:900;font-size:11px;border-radius:999px;min-width:20px;height:20px;display:flex;align-items:center;justify-content:center;padding:0 5px">×'+n+'</span>':'';return '<div class="cw"><button class="card" data-k="'+c.k+'" style="position:relative">'+(im||thumb(c)||'<span class="th" data-k="'+c.k+'"></span>')+bd+(c.mysh?'<span data-mshdel="'+c.k+'" title="مسح الشكل من المكتبة" style="position:absolute;top:4px;inset-inline-start:6px;background:#fff;border:1px solid #f0c9c9;color:#b00020;font-weight:900;font-size:13px;line-height:20px;width:22px;height:22px;border-radius:999px;display:flex;align-items:center;justify-content:center">×</span>':'')+'<b>'+clabel(c)+'</b><small>'+(c.lay?((LANG==='ar'?'':'')+c.w+'×'+c.d+'×'+c.h):(c.kind==='appliance'?(c.w+'×'+c.d+'×'+c.h):(c.w+'×'+c.d)))+'</small></button><div class="acts"><button class="repb addb" data-add="'+c.k+'">+ إضافة</button><button class="repb" data-rep="'+c.k+'" title="استبدال الوحدة المختارة بالشكل ده">⟳ استبدال</button></div></div>'}).join('')+((!window.__allCat&&list.length>12)?'<div class="row" style="margin-top:8px"><button class="btn" id="moreC" style="width:100%">كل الأشكال ('+list.length+')</button></div>':'')}
let _io=null;
function fillTh(el){if(el.dataset.done)return;const c=CAT.find(x=>x.k===el.dataset.k);if(!c)return;el.innerHTML=c.lay?thumbLay(c):thumb(c);el.dataset.done='1'}
function lazyThumbs(){const th=[].slice.call(dock.querySelectorAll('.th'));
 if(!('IntersectionObserver' in window)){th.forEach(fillTh);return}
 if(_io)_io.disconnect();
 _io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){fillTh(en.target);_io.unobserve(en.target)}})},{root:(document.getElementById('dbody')||dock),rootMargin:'300px'});
 th.forEach(function(e){_io.observe(e)})}
function refresh(){try{drainerSync()}catch(e){}save();if(view==='2d')render2();else{build3();render3()}renderDock(true);applyBrandUI()}
function bindDock(){
try{
 const q=i=>$(i);
 if(step===1){
  const apply=()=>{const w=+q('rw').value,d=+q('rd').value,h=+q('rh').value;snap();S.dims=1;if(w>=100&&w<=2000)S.room.w=w;if(d>=100&&d<=2000)S.room.d=d;if(h>=200&&h<=450)S.room.h=h;S.units.forEach(u=>fitUnit(u,u.x,u.y,true));save();if(view==='2d')render2();else{build3();frame3();render3()}};
  ['rw','rd','rh'].forEach(i=>q(i).addEventListener('change',apply));
  const wapply=()=>{snap();S.win={wall:(q('wwall')||{}).value||'',pos:Math.max(0,+((q('wpos')||{}).value||0)),w:Math.max(0,+((q('wwid')||{}).value||0))};save();if(view==='2d')render2();else{build3();render3()}};
  ['wwall','wpos','wwid'].forEach(i=>{const e=q(i);if(e){e.addEventListener('change',wapply);if(i==='wwall')e.value=(S.win&&S.win.wall)||''}});
  if(q('hintx'))q('hintx').onclick=()=>{try{localStorage.setItem('kdHint3d','1')}catch(e){}const h=document.getElementById('hint3d');if(h)h.remove()};
  if(q('tpls'))q('tpls').onclick=e=>{const b=e.target.closest('button');if(!b)return;
   const _t=b.dataset.t||'',_n=(S.units||[]).length,_nm=b.textContent||'';
   if(_n>0){
    modal(head('تغيير الرصّة')+'<p style="font-size:13px;line-height:1.75;margin:0 0 6px">عندك <b>'+_n+' وحدة</b> في التصميم دلوقتي. لو كملت مع «'+_nm+'»، الوحدات الحالية هتتستبدل بالرصّة الجديدة.</p><p style="font-size:12px;color:#6b6455;margin:0">تقدر ترجع بزرار «تراجع» بعدها.</p>',[
     {t:'كمّل واستبدل',f:function(){try{closeM()}catch(e){};relayout(_t)}},
     {t:'إلغاء',f:function(){try{closeM()}catch(e){}}}]);
    return}
   relayout(_t)};
  const mkSet=()=>{save();if(view==='2d')render2();else{build3();render3()}renderDock(true)};
  if(q('mkmat'))q('mkmat').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();S.mk=S.mk||{};S.mk.m=b.dataset.m;mkSet()};
  if(q('mktype'))q('mktype').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();S.mk=S.mk||{};S.mk.type=b.dataset.y;mkSet()};
  if(q('mkback'))q('mkback').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();S.mk=S.mk||{};S.mk.back=+b.dataset.b;mkSet()};
  if(q('n1'))q('n1').onclick=()=>go(2)}
 if(step===2||step===3){
  const u=find(sel);if(u){
   const rs=n=>{snap();const a=along(u);u.w=Math.max(20,Math.min(300,n));if(u.kind!=='island'){const w=wallOf(u);const L=wallLen(w);setAlong(u,w,Math.max(0,Math.min(L-u.w,a)))}save();refresh()};
   if(q('wm'))q('wm').onclick=()=>rs(u.w-5);if(q('wp'))q('wp').onclick=()=>rs(u.w+5);if(q('wv'))q('wv').onchange=e=>rs(+e.target.value||u.w);
   if(q('brot'))q('brot').onclick=uRot;
   if(q('biso'))q('biso').onclick=()=>{S.iso=(S.iso===u.id?0:u.id);save();build3();render3();renderDock(true)};
   if(q('bhide'))q('bhide').onclick=()=>{snap();u.hid=u.hid?0:1;save();build3();render3();renderDock(true)};
   if(q('block'))q('block').onclick=()=>{snap();u.lock=u.lock?0:1;save();renderDock(true)};
   if(q('bdup'))q('bdup').onclick=uDup;
   if(q('bdel'))q('bdel').onclick=uDel;
   if(q('bcls'))q('bcls').onclick=()=>{const op=toggleFaces(sel);toast(op?'اتفتحت الضلف':'اتقفلت الضلف',1600);renderDock(true)};
   if(q('bvent'))q('bvent').onclick=()=>{snap();u.vent=u.vent?0:1;save();build3();render3();renderDock(true);toast(u.vent?'الشقوق ظهرت — رسم مبدئي مش مواصفة':'الشقوق اتشالت',1600)};
   if(q('bst'))q('bst').onclick=()=>{if(!BASEISH(u.kind)){noteModal('رفوف ستانلس','الرفوف الستانلس بتتركب في الوحدات السفلية بس: قاعدة، حوض، أو بوتاجاز. الوحدة #'+num(u)+' مش من النوع ده.');return}snap();u.st=!u.st;save();refresh()};
   if(q('bdiv'))q('bdiv').onclick=()=>{snap();u.gc=null;u.gs=null;u.div=((u.div||0)+1)%5;save();refresh()};
   if(q('shm'))q('shm').onclick=()=>{snap();u.sh=Math.max(0,(u.sh||0)-1);save();refresh()};
   if(q('shp'))q('shp').onclick=()=>{snap();u.sh=Math.min(6,(u.sh||0)+1);save();refresh()};
   if(q('bnc'))q('bnc').onclick=()=>{snap();u.nc=!u.nc;save();refresh()};
   if(q('bshp'))q('bshp').onclick=()=>{snap();S.units.forEach(x=>{if(x.kind===u.kind&&x!==u){x.doors=u.doors;x.drawers=u.drawers;x.div=u.div;x.glass=u.glass}});save();refresh();toast(t('shapeDone'))};
   if(q('selx'))q('selx').onclick=()=>{sel=0;refresh()};
   if(q('wpz'))q('wpz').onclick=e=>{const b=e.target.closest('button');if(!b)return;rs(+b.dataset.w)};
   if(q('hv'))q('hv').onchange=e=>{const v=+e.target.value;if(v>=30&&v<=300){snap();u.h=v;save();refresh()}};
   if(q('bdel2'))q('bdel2').onclick=uDel;
   const sc=q('swu');if(sc)sc.onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();u.col=FR[+b.dataset.i][0];save();refresh()}}}
 if(step===2){
  if(q('cats'))q('cats').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;renderDock()};
  if(q('veropen'))q('veropen').onclick=()=>showVers();
  if(q('libopen'))q('libopen').onclick=()=>showLibs();
 if(q('warnbtn'))q('warnbtn').onclick=()=>showWarn();
 if(q('pkbtn'))q('pkbtn').onclick=()=>printPack();
 if(q('bombtn'))q('bombtn').onclick=()=>{
  const rr=cutRows();
  let t2='<div style="font-size:16px;font-weight:800;margin-bottom:8px">قايمة القطع · '+rr.length+' قطعة</div>'+
   '<div style="max-height:64vh;overflow:auto;-webkit-overflow-scrolling:touch"><table style="width:100%;font-size:12px;border-collapse:collapse;text-align:center">'+
   '<tr style="background:#f5c21b;color:#15130f"><th>#</th><th>القطعة</th><th>طول</th><th>عرض</th><th>كمية</th></tr>';
  rr.forEach(function(x,i){t2+='<tr style="border-bottom:1px solid #e2dccb"><td>'+(i+1)+'</td><td>'+t(x.n)+'</td><td>'+x.l+'</td><td>'+x.w+'</td><td>'+x.q+'</td></tr>'});
  t2+='</table></div>';
  modal(t2,[{t:'إغلاق',f:closeM}]);
 };
 if(q('cards'))q('cards').onclick=e=>{const mb=e.target.closest('[data-mshdel]');if(mb){e.preventDefault();e.stopPropagation();const c0=CAT.find(function(c){return c.k===mb.getAttribute('data-mshdel')});if(c0&&c0.nmAr)myShpDel(c0.nmAr);return}const rb=e.target.closest('[data-rep]');if(rb){e.preventDefault();e.stopPropagation();repAsk(rb.getAttribute('data-rep'));return}const ab=e.target.closest('[data-add]');if(ab){e.preventDefault();e.stopPropagation();const d0=CAT.find(function(c){return c.k===ab.getAttribute('data-add')});if(!d0)return;if(!kdLibOn('units')){showLibs('units');return}const nu0=neutralApply(addUnit(d0));save();refresh();toast((LANG==='ar'?'اتضافت وحدة: ':'Added: ')+clabel(d0)+(nu0&&nu0.col?(LANG==='ar'?' · لون محايد: '+colName(nu0.col):' · neutral: '+colName(nu0.col)):''),2400);try{focusUnit(nu0)}catch(err){}return}const b=e.target.closest('.card');if(!b)return;const kk=b.dataset.k;const nw=Date.now();if(window.__lc&&window.__lc.k===kk&&nw-window.__lc.t<400)return;window.__lc={k:kk,t:nw};const d=CAT.find(c=>c.k===kk);if(!d)return;if(!kdLibOn('units')){showLibs('units');return;}const nu=neutralApply(addUnit(d));save();refresh();toast((LANG==='ar'?'اتضافت وحدة: ':'Added: ')+clabel(d)+(nu&&nu.col?(LANG==='ar'?' · لون محايد: '+colName(nu.col):' · neutral: '+colName(nu.col)):''),2400);try{focusUnit(nu);unitProps(nu)}catch(err){}};
  if(q('moreC'))q('moreC').onclick=()=>{window.__allCat=1;q('cards').innerHTML=cardsHTML();lazyThumbs()};
  if(q('cq'))q('cq').oninput=e=>{QF=e.target.value;q('cards').innerHTML=cardsHTML();lazyThumbs()};
  if(q('b1'))q('b1').onclick=()=>go(1);if(q('n2'))q('n2').onclick=()=>go(3)}
 if(step===3){
  if(q('ucard')){
   q('ucard').onclick=e=>{const b=e.target.closest('button');if(!b)return;const u=find(sel);if(!u)return;
    if(b.dataset.dc&&b.dataset.dv!=null){snap();u[b.dataset.dc]=b.dataset.dv;save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.dral){const m={c:'c',p:'p',f:'f',s:'s',sf:'sf',n:'n'};try{ralSheet(m[b.dataset.dral])}catch(_){}}
    else if(b.dataset.nb){snap();u.nb=u.nb?0:1;save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.hg){snap();u.hg=b.dataset.hg;save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.dd!=null){snap();u.dd=+b.dataset.dd;save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.gn){snap();gridSet(u,'n',+b.dataset.gn,0);save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.ge){snap();gridSet(u,'eq',0,0);save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.gs!=null){snap();gridSet(u,'s',+b.dataset.gs,+b.dataset.gv);save();refresh();try{renderDock(true)}catch(_){}}
    else if(b.dataset.ga){snap();gridSet(u,b.dataset.ga,0,0);save();refresh();try{renderDock(true)}catch(_){}toast(b.dataset.ga==='auto'?'اتقسمت تلقائي على العرض':'اتعكس التقسيم')}
    else if(b.dataset.gt!=null){snap();gridSet(u,'t',+b.dataset.gt,b.dataset.tv);save();refresh();try{renderDock(true)}catch(_){}}};
   q('ucard').querySelectorAll('input[data-gw]').forEach(function(inp){inp.onchange=function(){const u=find(sel);if(!u)return;snap();gridSet(u,'w',+this.dataset.gw,+this.value);save();refresh();try{renderDock(true)}catch(_){}}});
   q('ucard').querySelectorAll('input[data-gsl]').forEach(function(inp){inp.oninput=function(){const u=find(sel);if(!u)return;gridSet(u,'w',+this.dataset.gsl,+this.value);save();if(view==='2d')render2();else{build3();render3()}const nb=document.querySelector('#ucard input[data-gw="'+this.dataset.gsl+'"]');if(nb)nb.value=this.value};inp.onchange=function(){snap();try{renderDock(true)}catch(_){}}});
   q('ucard').querySelectorAll('input[data-udim]').forEach(function(inp){inp.onchange=function(){const u=find(sel);if(!u)return;const k=this.dataset.udim;const v=Math.max(20,Math.min(300,Math.round(+this.value||0)));snap();u[k]=v;save();refresh();try{renderDock(true)}catch(_){}}});
  }
  if(q('swf'))q('swf').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();const c=FR[+b.dataset.i][0];S.front=c;S.units.forEach(x=>{x.col=null});save();refresh();try{renderDock(true)}catch(_){} };
  if(q('swc'))q('swc').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();S.counter=CT[+b.dataset.i][0];save();refresh()};
  if(q('swl'))q('swl').onclick=e=>{const b=e.target.closest('button');if(!b)return;snap();S.floor=FL[+b.dataset.i][0];save();refresh()};
 if(q('swwall'))q('swwall').onclick=function(e){const bt=e.target.closest('button');if(!bt)return;snap();const c=PAL[+bt.dataset.i][0].toUpperCase();S.wallCol=S.wallCol||{};['A','B','C','D'].forEach(function(k){S.wallCol[k]=c});save();refresh();try{renderDock(true)}catch(_){}};
 if(q('rpz'))q('rpz').onclick=function(e){const bt=e.target.closest('button');if(!bt)return;snap();const pp=ROOMPRESETS[+bt.dataset.rp];if(!pp)return;S.wallCol=S.wallCol||{};['A','B','C','D'].forEach(function(k){S.wallCol[k]=pp.w});S.floor=pp.f;S.ceil=pp.c;save();refresh();try{renderDock(true)}catch(_){}toast('اتغيّرت ألوان المطبخ: '+pp.n)};
 ['A','B','C','D'].forEach(function(k){
  const cc=q('wc'+k),hh=q('wh'+k);
  if(cc)cc.oninput=function(){snap();S.wallCol=S.wallCol||{};S.wallCol[k]=this.value.toUpperCase();save();refresh()};
  if(hh)hh.onchange=function(){const v=this.value.trim();if(!/^#?[0-9a-fA-F]{6}$/.test(v))return toast('كود اللون لازم ٦ أرقام');snap();S.wallCol=S.wallCol||{};S.wallCol[k]=(v.charAt(0)==='#'?v:'#'+v).toUpperCase();save();refresh();renderDock(true)};
 });
 if(q('lty'))q('lty').onclick=e=>{const b=e.target.closest('button');if(!b)return;LT=b.dataset.lt;renderDock(true)};
 if(q('ltk'))q('ltk').onclick=e=>{const b=e.target.closest('button');if(!b)return;LTK=+b.dataset.lk;renderDock(true)};
 if(q('lvi'))q('lvi').oninput=function(){LV=+this.value;const vv=q('lvv');if(vv)vv.textContent=LV};
 if(q('liadd'))q('liadd').onclick=()=>addLight(LT);
 document.querySelectorAll('[data-ldel]').forEach(function(b){b.onclick=function(){snap();S.lights.splice(+b.dataset.ldel,1);save();refresh();renderDock(true)}});
 document.querySelectorAll('[data-lx]').forEach(function(inp){inp.onchange=function(){snap();S.lights[+inp.dataset.lx].x=+inp.value||0;save();refresh()}});
 document.querySelectorAll('[data-ly]').forEach(function(inp){inp.onchange=function(){snap();S.lights[+inp.dataset.ly].y=+inp.value||0;save();refresh()}});

 const upImg=(inp,key,tileKey)=>new Promise(res=>{
  inp.onchange=()=>{const f=inp.files&&inp.files[0];if(!f)return res();
   const rd=new FileReader();rd.onload=()=>{const im=new Image();im.onload=()=>{
    const max=640,k=Math.min(1,max/Math.max(im.width,im.height));
    const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(im.width*k));cv.height=Math.max(1,Math.round(im.height*k));
    cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    snap();S[key]=cv.toDataURL('image/jpeg',0.72);
    const t=S[tileKey]||(S[tileKey]={w:60,h:60,ox:0,oy:0});
    const ia=im.width/im.height,ta=(t.w||60)/(t.h||60);
    if(Math.abs(ia-ta)/ta>0.08)toast(LANG==='ar'?'مقاس البلاطة مش مطابق لشكل الصورة، فهيبان فيها شد بسيط. ظبط المقاس أو اقص الصورة.':'Tile size does not match the image shape, so it will stretch a little.');
    save();refresh();toast(LANG==='ar'?'اترفعت الصورة':'Image added');res()};
    im.src=rd.result};rd.readAsDataURL(f)}});
 if(q('fimg'))upImg(q('fimg'),'floorImg','floorTile');
 if(q('wimg'))upImg(q('wimg'),'wallImg','wallTile');
 if(q('ftw'))q('ftw').onchange=()=>{snap();S.floorTile=Object.assign({w:60,h:60,ox:0,oy:0},S.floorTile,{w:+q('ftw').value||60});save();refresh()};
 if(q('fth'))q('fth').onchange=()=>{snap();S.floorTile=Object.assign({w:60,h:60,ox:0,oy:0},S.floorTile,{h:+q('fth').value||60});save();refresh()};
 if(q('wtw'))q('wtw').onchange=()=>{snap();S.wallTile=Object.assign({w:60,h:60,ox:0,oy:0},S.wallTile,{w:+q('wtw').value||60});save();refresh()};
 if(q('wth'))q('wth').onchange=()=>{snap();S.wallTile=Object.assign({w:60,h:60,ox:0,oy:0},S.wallTile,{h:+q('wth').value||60});save();refresh()};
 if(q('fclr'))q('fclr').onclick=()=>{snap();S.floorImg=null;save();refresh()};
 if(q('wclr'))q('wclr').onclick=()=>{snap();S.wallImg=null;save();refresh()};
  if(q('hnds'))q('hnds').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.handle=b.dataset.h;save();refresh()};
  if(q('lts'))q('lts').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l==='led')S.led=!S.led;else if(b.dataset.l==='real')S.real=!S.real;else S.light=b.dataset.l;save();refresh()};
  if(q('bAll'))q('bAll').onclick=()=>{snap();const u=find(sel);if(u){S.front=u.col||S.front}S.units.forEach(x=>{x.col=null});save();refresh()};
  if(q('b2'))q('b2').onclick=()=>go(2);if(q('n3'))q('n3').onclick=()=>go(4)}
 if(step===4){
  if(q('b3'))q('b3').onclick=()=>go(3);
  if(q('sLink'))q('sLink').onclick=async()=>{const l=location.href.split('#')[0]+'#d='+enc();try{await navigator.clipboard.writeText(l);toast(t('copied'))}catch(e){location.hash='d='+enc();toast(t('copied'))}};
  if(q('sWa'))q('sWa').onclick=()=>shareWa();if(q('sImg'))q('sImg').onclick=()=>saveImg('3d');if(q('sRen'))q('sRen').onclick=()=>saveRender();if(q('sAI'))q('sAI').onclick=()=>openAI();
 if(q('sPdf'))q('sPdf').onclick=()=>quotePDF();
 if(q('sExp'))q('sExp').onclick=()=>showExport();
 if(q('shopn'))q('shopn').oninput=e=>{S.shop=e.target.value;save()};
 if(q('shopem'))q('shopem').oninput=e=>{S.shopEm=e.target.value;save()};
 if(q('shoptel'))q('shoptel').oninput=e=>{S.shopTel=e.target.value;save();applyBrandUI()};
 if(q('shopwa'))q('shopwa').oninput=e=>{S.shopWa=e.target.value;save();applyBrandUI()};
 if(q('pL'))q('pL').onchange=e=>{S.pL=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('tsp'))q('tsp').onchange=e=>{S.topSheetPrice=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('psheet'))q('psheet').onchange=e=>{S.pSheet=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('pprof'))q('pprof').onchange=e=>{S.pProf=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('pacc'))q('pacc').onchange=e=>{S.pAcc=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('pU'))q('pU').onchange=e=>{S.pU=Math.max(0,+e.target.value||0);save();renderDock(true)};
 if(q('pmSq'))q('pmSq').onclick=()=>{S.pm='sq';save();renderDock(true)};
 if(q('pmLin'))q('pmLin').onclick=()=>{S.pm='lin';save();renderDock(true)};
 if(q('sCut2'))q('sCut2').onclick=()=>{const bx=document.getElementById('sCut');if(bx)bx.click();else showCut()};if(q('sPlan'))q('sPlan').onclick=()=>saveImg('plan');
  if(q('sMore'))q('sMore').onclick=()=>{MOREM=!MOREM;renderDock(true)};
  if(q('sCut'))q('sCut').onclick=()=>showCut();
  if(q('sStd'))q('sStd').onclick=()=>showStandards();
 try{const _sc=document.getElementById('sCut');if(_sc&&_sc.parentNode&&!document.getElementById('sPack')){const _b=document.createElement('button');_b.id='sPack';_b.className=_sc.className;_b.textContent='📄 ملف العميل (PDF)';_b.onclick=printPack;_sc.parentNode.insertBefore(_b,_sc.nextSibling)}}catch(e){}if(q('sDed'))q('sDed').onclick=()=>showDed();if(q('sQuote'))q('sQuote').onclick=()=>showQuote();if(q('sShop'))q('sShop').onclick=()=>showShop()}
}catch(e){try{console.warn("bindDock",e&&e.message)}catch(_){}}}
window.__go=function(n){try{go(n)}catch(e){}};
window.__applyFirst=function(){try{if(!window.__plans)return 'noplans';aApply(window.__plans[0],window.__ctx);return JSON.stringify({wall:S.wallCol||null,floor:S.floor,ceil:S.ceil||null,units:(S.units||[]).length})}catch(e){return 'ERR '+e.message}};
window.__agen=function(){try{aRender();return 'plans='+((window.__plans||[]).length)}catch(e){return 'ERR '+e.message}};
function go(n){
 step=n;
 $('steps').innerHTML=[1,2,3,4].map(i=>'<button data-s="'+i+'" class="'+(i===n?'on':'')+'"><b>'+i+'</b>'+t('s'+i)+'</button>').join('');
 renderDock();
}
if($('steps'))$('steps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.s;
 if(n===step&&document.body.classList.contains('panel-open')){setPanel(false);return}
 go(n);setPanel(true)};
if($('bd'))$('bd').onclick=()=>setPanel(false);
/* ---------- export / share ---------- */
function dlBlob(b,name){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function shotBox(){const M=0.01,R=S.room||{};return {x0:0,x1:Math.max(0.4,(R.w||300)*M),y0:0,y1:Math.max(0.4,(R.h||250)*M),z0:0,z1:Math.max(0.4,(R.d||240)*M)}}
function fitShot(asp,fovDeg,margin){
 const b=shotBox(),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,cz=(b.z0+b.z1)/2;
 const th=(orb&&isFinite(orb.th))?orb.th:0,ph=(orb&&isFinite(orb.ph))?orb.ph:1.15;
 const sp=Math.sin(ph),cp=Math.cos(ph);
 const f=new THREE.Vector3(-sp*Math.sin(th),-cp,-sp*Math.cos(th)).normalize();
 const right=new THREE.Vector3().crossVectors(f,new THREE.Vector3(0,1,0)).normalize();
 const up=new THREE.Vector3().crossVectors(right,f).normalize();
 const tv=Math.tan(fovDeg*Math.PI/360)*(1-margin),th2=tv*asp;
 const ctr=new THREE.Vector3(cx,cy,cz);let d=0.6;
 for(let i=0;i<8;i++){const v=new THREE.Vector3(i&1?b.x1:b.x0,i&2?b.y1:b.y0,i&4?b.z1:b.z0).sub(ctr);
  const dz=v.dot(f),dx=Math.abs(v.dot(right)),dy=Math.abs(v.dot(up));
  d=Math.max(d,dx/th2-dz,dy/tv-dz)}
 orb.tx=cx;orb.ty=cy;orb.tz=cz;orb.r=d;orb.th=th;orb.ph=ph;return d}
function placeShotCam(fov,asp,margin){
 try{frame3()}catch(e){}
 try{fitShot(asp,fov,margin===undefined?0.08:margin)}catch(e){}
 cam.fov=fov;cam.aspect=asp;cam.updateProjectionMatrix();
 const sp=Math.sin(orb.ph);
 cam.position.set(orb.tx+orb.r*sp*Math.sin(orb.th),orb.ty+orb.r*Math.cos(orb.ph),orb.tz+orb.r*sp*Math.cos(orb.th));
 cam.lookAt(orb.tx,orb.ty,orb.tz);cam.updateMatrixWorld(true)}
function img3d(hi,cw){return new Promise(res=>{if(!init3())return res(null);const prev=view,wasWalk=walk.on;
 if(prev==='2d'){$('c3').hidden=false;build3();frame3()}
 const sv=sel;sel=0;build3();ren.setPixelRatio(1);const _w=Math.round(Math.max(640,Math.min(1200,hi?(cw||1200):1280)),1),_h=Math.round(_w/1.6);ren.setSize(_w,_h,false);
 placeShotCam(wasWalk?70:45,_w/_h,0.08);ren.render(scene,cam);
 $('c3').toBlob(b=>{sel=sv;build3();if(prev==='2d')$('c3').hidden=true;else render3();res(b)},'image/png')})}
async function saveRender(){if(!S.units.length){toast(t('empty'));return}if(!init3())return;const was=S.real;S.real=true;const prev=view;$('c3').hidden=false;build3();if(prev==='2d')frame3();const sv=sel;sel=0;build3();ren.setPixelRatio(1);ren.setSize(2400,1500,false);placeShotCam(45,2400/1500,0.08);ren.render(scene,cam);
 $('c3').toBlob(b=>{ren.setPixelRatio(Math.min(2,devicePixelRatio||1));S.real=was;sel=sv;build3();if(prev==='2d')$('c3').hidden=true;else render3();dlBlob(b,'kitchen-render.jpg');toast(t('saved'))},'image/jpeg',0.92)}
var ZF=1;
function drawPlanCanvas(W,H,title){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const sv=Object.assign({},V);V.s=Math.min((W-120)/S.room.w,(H-170)/S.room.d);V.ox=(W-S.room.w*V.s)/2;V.oy=(H-S.room.d*V.s)/2+30;const ss=sel;sel=0;const _z=ZF;ZF=Math.max(1,W/360);draw2D(x,W,H,{bg:'#fff'});ZF=_z;sel=ss;Object.assign(V,sv);return c}
function imgPlan(){return new Promise(res=>{const c=drawPlanCanvas(1400,1000);const x=c.getContext('2d');x.fillStyle='#15130f';x.fillRect(0,0,1400,60);x.fillStyle='#f5c21b';x.font='800 28px Tahoma,Arial';x.textAlign='left';x.fillText('Aluminium kitchen plan  '+S.room.w+'x'+S.room.d+' cm  |  '+(brand().wa||''),20,40);c.toBlob(res,'image/png')})}
async function saveImg(k){if(!S.units.length){toast(t('empty'));return}const b=k==='3d'?await img3d():await imgPlan();if(!b)return;dlBlob(b,k==='3d'?'kitchen-3d.png':'kitchen-plan.png');toast(t('saved'))}
async function shareWa(){
 if(!S.units.length){toast(t('empty'));return}
 const txt=listText();
 try{const b3=await img3d(),bp=await imgPlan();const files=[new File([b3],'kitchen-3d.png',{type:'image/png'}),new File([bp],'kitchen-plan.png',{type:'image/png'})];
  if(navigator.canShare&&navigator.canShare({files})){await navigator.share({files,text:txt,title:t('title')});return}
  dlBlob(b3,'kitchen-3d.png');}catch(e){if(e&&e.name==='AbortError')return}
 location.href='https://wa.me/'+(waDigits(brand().wa)||WA)+'?text='+encodeURIComponent(txt)}
function finName(h){const f=FIN.find(x=>x[0].toLowerCase()===String(h||'').toLowerCase());return f?(LANG==='ar'?f[1]:f[2]):(h||'')}
function addChart(hex){const d=document.createElement('div');d.className='chart';
 d.innerHTML='<b style="font-size:13px">'+t('chart')+'</b><input id="cSearch" class="csearch" placeholder="'+t('csearch')+'"><div class="swrow">'+FIN.map(f=>'<span class="swi'+(String(f[0]).toLowerCase()===String(hex||'').toLowerCase()?' on':'')+'"><i style="background:'+f[0]+'"></i>'+(LANG==='ar'?f[1]:f[2])+'</span>').join('')+'</div>';
 $('mdoc').appendChild(d);
 const q=d.querySelector('#cSearch');
 if(q)q.oninput=function(){const v=this.value.trim().toLowerCase();
  [].forEach.call(d.querySelectorAll('.swi'),e=>{e.style.display=(!v||e.textContent.toLowerCase().indexOf(v)>=0)?'':'none'})}}
function modal(html,btns){try{document.body.classList.add('mod-open');[].forEach.call(document.querySelectorAll('#utb,#utbx,#mvbar'),function(e){e.style.display='none'})}catch(e){}$('mdoc').innerHTML=html;const b=$('mbar');b.innerHTML='';btns.forEach(x=>{const e=document.createElement('button');e.className='btn '+(x.c||'');e.textContent=x.t;e.onclick=x.f;b.appendChild(e)});try{$('mdoc').scrollTop=0;$('mdoc').scrollLeft=0}catch(e){}$('modal').classList.add('on');if(!$('dOut'))addChart(S.front)}
const closeM=()=>{try{document.body.classList.remove('mod-open')}catch(e){};$('modal').classList.remove('on');try{[].forEach.call(document.querySelectorAll('#utb,#utbx,#mvbar'),function(e){e.style.display=''});try{utbUp()}catch(e2){}try{mvBar()}catch(e3){}}catch(e){}};
function head(title){const bd=brand();return '<div style="border-top:6px solid #f5c21b;padding-top:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px"><div><b style="font-size:18px">'+title+'</b><div style="color:#6b675c;margin-top:4px">'+t('date')+': '+new Date().toLocaleDateString(LANG==='ar'?'ar-EG':'en-GB')+'</div></div><div style="font-size:12px;direction:ltr;text-align:left"><b>'+hsc(bd.name)+'</b>'+(bd.wa?'<br>'+hsc(bd.wa):'')+(bd.tel?'<br>'+hsc(bd.tel):'')+'</div></div><p>'+t('room')+': <b>'+S.room.w+' × '+S.room.d+' سم</b> · '+t('ceil')+' <b>'+S.room.h+' سم</b></p>'}
function printM(){if(!window.__housrOK){try{window.__housrOK=1;housrGate(function(){window.__housrOK=0;printM()});window.__housrOK=0;return}catch(e){}}const w=window.open('','_blank');if(!w){toast('popup blocked');return}
 const css='body{font-family:Tahoma,Arial;margin:12px;color:#15130f}table{width:100%;border-collapse:collapse;font-size:12px}th{background:#f5c21b;padding:6px;border:1px solid #ded6bd;color:#15130f}td{padding:4px;border:1px solid #ded6bd;text-align:center;vertical-align:middle}svg{width:56px;height:56px}img{max-width:100%}h1,h2,h3{font-size:15px}@page{size:A4;margin:10mm}';
 w.document.write('<html dir="'+(LANG==='ar'?'rtl':'ltr')+'"><meta charset="utf-8"><head><style>'+css+'</style></head><body>'+$('mdoc').innerHTML+'</body></html>');w.document.close();w.print()}
/* ---------- aluminium systems + deduction tables (Egyptian profiles) ---------- */
const SYS=[
 {id:'jambo2',ar:'الجامبو جرار 2 ضلفة',en:'Jumbo sliding 2',fam:'الجامبو / ثيرمال بريك',n:2,sashW:'(W-0.7)/2',sashH:'H-8.4',wireW:'(W-4.4)/2',wireH:'H-0.9',glassW:'(W-29.5)/2',glassH:'H-22.8'},
 {id:'jambo4',ar:'الجامبو جرار 4 ضلفة',en:'Jumbo sliding 4',fam:'الجامبو / ثيرمال بريك',n:4,sashW:'(W+6)/4',sashH:'H-8.4',wireW:'(W-1.8)/4',wireH:'H-0.9',glassW:'(W-51.6)/4',glassH:'H-22.8'},
 {id:'tango2',ar:'تانجو جرار 2 ضلفة',en:'Tango sliding 2',fam:'تانجو',n:2,sashW:'(W-1)/2',sashH:'H-7.4',glassW:'(W-22)/2',glassH:'H-17.9'},
 {id:'tango4',ar:'تانجو جرار 4 ضلفة',en:'Tango sliding 4',fam:'تانجو',n:4,sashW:'(W+5)/4',sashH:'H-7.4',wireW:'(W+10)/4',wireH:'H-6.7',glassW:'(W-37.1)/4',glassH:'H-17.9'},
 {id:'psS2',ar:'PS صغير جرار 2 ضلفة',en:'PS small sliding 2',fam:'PS صغير',n:2,sashW:'W/2',sashH:'H-6.6',wireW:'W/2',wireH:'H-6.3',glassW:'W/2-11',glassH:'H-17.6'},
 {id:'psS4',ar:'PS صغير جرار 4 ضلفة',en:'PS small sliding 4',fam:'PS صغير',n:4,sashW:'(W+5.8)/4',sashH:'H-6.5',wireW:'(W+5.8)/4',wireH:'H-6.2',glassW:'(W+5.8)/4-11',glassH:'H-17.5'},
 {id:'psB2',ar:'PS كبير جرار 2 ضلفة',en:'PS large sliding 2',fam:'PS كبير',n:2,sashW:'(W-2)/2',sashH:'H-9.5',wireW:'(W-2)/2',wireH:'H-9.2'},
 {id:'psB4',ar:'PS كبير جرار 4 ضلفة',en:'PS large sliding 4',fam:'PS كبير',n:4,sashW:'(W+2.5)/4',sashH:'H-9.5',wireW:'(W+2.5)/4',wireH:'H-9.2'},
 {id:'psH1',ar:'PS مفصلي 1 ضلفة',en:'PS hinged 1',fam:'PS مفصلي',n:1,sashW:'W+1.2',sashH:'H-4.3'},
 {id:'psH2',ar:'PS مفصلي 2 ضلفة',en:'PS hinged 2',fam:'PS مفصلي',n:2,sashW:'(W+0.5)/2',sashH:'H-4.3'},
 {id:'saad2',ar:'السعد منزلق 2 ضلفة',en:'El Saad sliding 2',fam:'السعد',n:2,sashW:'(W-19.5)/2',sashH:'H-5.5',wireW:'(W-19.5)/2+10',wireH:'H-5',glassW:'(W-19.5)/2+2.5',glassH:'H-16'},
 {id:'saad4',ar:'السعد منزلق 4 ضلفة',en:'El Saad sliding 4',fam:'السعد',n:4,sashW:'(W-34)/4',sashH:'H-5.5',glassW:'(W-34)/4+2.5',glassH:'H-16'},
 {id:'saadH1',ar:'السعد مفصلي 1 ضلفة',en:'El Saad hinged 1',fam:'السعد',n:1,sashW:'W+1.2',sashH:'H+1.2'},
 {id:'saadH2',ar:'السعد مفصلي 2 ضلفة',en:'El Saad hinged 2',fam:'السعد',n:2,sashW:'(W+3)/2',sashH:'H+1.2'},
 {id:'saadD1',ar:'باب السعد مفصلي 1 ضلفة',en:'El Saad hinged door',fam:'السعد',n:1,sashW:'W+1.2',sashH:'H-0.5'},
 {id:'valf2',ar:'فالف كبير 2 ضلفة',en:'Valf large 2',fam:'فالف',n:2,sashW:'(W+2.2)/2',sashH:'H-6',wireW:'(W+2.2)/2',wireH:'H-6',glassW:'(W+2.2)/2-9.8',glassH:'H-15.8'},
 {id:'valf4',ar:'فالف كبير 4 ضلفة',en:'Valf large 4',fam:'فالف',n:4,sashW:'(W+9)/4',sashH:'H-6',glassW:'(W+9)/4-9.8',glassH:'H-15.8'},
 {id:'mvalf2',ar:'ميني فالف 2 ضلفة',en:'Mini Valf 2',fam:'فالف',n:2,sashW:'W/2',sashH:'H-5.4'},
 {id:'mvalf4',ar:'ميني فالف 4 ضلفة',en:'Mini Valf 4',fam:'فالف',n:4,sashW:'(W+4.5)/4',sashH:'H-5.4'},
 {id:'jambo3',ar:'الجامبو جرار 3 ضلفة',en:'Jumbo sliding 3',fam:'الجامبو / ثيرمال بريك',n:3,sashW:'(W+7)/3',sashH:'H-8.4',glassW:'(W-36.2)/3',glassH:'H-22.8'},
 {id:'tango3',ar:'تانجو جرار 3 ضلفة',en:'Tango sliding 3',fam:'تانجو',n:3,sashW:'(W+5.4)/3',sashH:'H-7.4',glassW:'(W-26.1)/3',glassH:'H-17.9'},
 {id:'sonata2',ar:'سوناتا مفصلي 2 ضلفة',en:'Sonata hinged 2',fam:'سوناتا',n:2,sashW:'(W-4.6)/2',sashH:'H-4.2',glassW:'(W-24.4)/2',glassH:'H-14.1'},
 {id:'sonata1',ar:'سوناتا مفصلي 1 ضلفة',en:'Sonata hinged 1',fam:'سوناتا',n:1,sashW:'W-4.2',sashH:'H-4.2',glassW:'W-14.1',glassH:'H-14.1'},
 {id:'sonataPA',ar:'سوناتا محوري أفقي 1 ضلفة',en:'Sonata horizontal pivot',fam:'سوناتا',n:1,sashW:'W-10.2',sashH:'H-10.2',glassW:'W-25.8',glassH:'H-25.8'},
 {id:'sonataPV',ar:'سوناتا محوري رأسي 1 ضلفة',en:'Sonata vertical pivot',fam:'سوناتا',n:1,sashW:'W-10.2',sashH:'H-10.2',glassW:'W-20.5',glassH:'H-20.5'},
 {id:'samba1',ar:'سامبا مفصلي 1 ضلفة',en:'Samba hinged 1',fam:'سامبا',n:1,sashW:'W-3.7',sashH:'H-3.7',glassW:'W-14',glassH:'H-14'},
 {id:'samba2',ar:'سامبا مفصلي 2 ضلفة',en:'Samba hinged 2',fam:'سامبا',n:2,sashW:'(W-4.1)/2',sashH:'H-3.7',glassW:'(W-24.8)/2',glassH:'H-14'},
 {id:'jambo3b',ar:'الجامبو جرار 3 ضلفة (نسخة ص١٢)',en:'Jumbo sliding 3 (p12)',fam:'الجامبو / ثيرمال بريك',n:3,sashW:'(W-1.7)/3',sashH:'H-8.4',glassW:'(W-44.9)/3',glassH:'H-22.8'},
 {id:'jambo6',ar:'الجامبو جرار 6 ضلفة',en:'Jumbo sliding 6',fam:'الجامبو / ثيرمال بريك',n:6,sashW:'(W+21.4)/6',sashH:'H-8.4',glassW:'(W-65)/6',glassH:'H-22.8'}];
const SYSN=[['السعد','El Saad'],['PS','PS (صغير / كبير)'],['الجامبو / ثيرمال بريك','Jumbo / thermal break'],['تانجو','Tango'],['فالف','Valf'],['uPVC','uPVC'],['خشمنيوم','Wood-aluminium'],['Alumil SUPREME / SMARTIA / COMFORT','Alumil lines']];
function evalF(e,W,H){try{return Function('W','H','return '+e)(W,H)}catch(x){return NaN}}
function showDed(){
 const cur=S.sys||'jambo2';
 const opts=SYS.map(x=>'<option value="'+x.id+'"'+(x.id===cur?' selected':'')+'>'+(LANG==='ar'?x.ar:x.en)+'</option>').join('');
 modal('<b style="font-size:16px">'+t('ded')+'</b><p style="color:#6b675c;font-size:13px">'+t('dedNote')+'</p>'+
  '<div class="row" style="gap:8px"><label class="f" style="flex:1">'+t('sys')+'<select id="dSys" style="width:100%">'+opts+'</select></label></div>'+
  '<div class="row" style="gap:8px"><label class="f">'+t('width')+'<input id="dW" type="number" inputmode="numeric" value="120"></label><label class="f">'+t('height')+'<input id="dH" type="number" inputmode="numeric" value="120"></label></div>'+
  '<div id="dOut"></div>'+
  '<div class="tip">'+t('sysT')+': '+SYSN.slice(0,5).map(x=>LANG==='ar'?x[0]:x[1]).join(' · ')+'<br>'+t('notab')+': uPVC · خشمنيوم · Alumil SUPREME / SMARTIA / COMFORT</div>',
  [{t:t('print'),f:printM},{t:t('copy'),f:()=>{try{navigator.clipboard.writeText($('dOut').innerText);toast(t('copied'))}catch(e){}}},{t:t('close'),f:closeM}]);
 const up=()=>{const sy=SYS.find(x=>x.id===$('dSys').value)||SYS[0];S.sys=sy.id;
  const W=+$('dW').value||0,H=+$('dH').value||0;const rows=[];
  const add=(k,e,unit)=>{const v=evalF(e,W,H);if(isFinite(v))rows.push([k,Math.round(v*10)/10+' '+(unit||'سم'),e.replace(/W/g,W).replace(/H/g,H)])};
  const A=LANG==='ar';
  add(A?'عرض الضلفة':'Sash width',sy.sashW);
  add(A?'ارتفاع الضلفة':'Sash height',sy.sashH);
  if(sy.wireW)add(A?'عرض ضلفة السلك':'Wire sash width',sy.wireW);if(sy.wireH)add(A?'ارتفاع ضلفة السلك':'Wire sash height',sy.wireH);
  if(sy.glassW)add(A?'عرض الزجاج':'Glass width',sy.glassW);if(sy.glassH)add(A?'ارتفاع الزجاج':'Glass height',sy.glassH);
  rows.push([LANG==='ar'?'عدد الضلف':'Leaves',sy.n,'']);
  $('dOut').innerHTML='<table class="tbl"><thead><tr><th>'+t('piece')+'</th><th>'+t('res')+'</th><th>'+t('formula')+'</th></tr></thead><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td><b>'+r[1]+'</b></td><td style="direction:ltr;font-size:12px;color:#6b675c">'+r[2]+'</td></tr>').join('')+'</tbody></table>';
  save()};
 if($('dSys'))$('dSys').onchange=up;if($('dW'))$('dW').oninput=up;if($('dH'))$('dH').oninput=up;up();
}
function showQuote(){if(!S.units.length){toast(t('empty'));return}
 const g=groups();const pcv=drawPlanCanvas(560,380);const pimg=pcv.toDataURL('image/png');let r='';g.forEach(x=>{r+='<tr><td>#'+x.ids.join(', #')+'</td><td style="width:64px">'+unitThumb(x)+'</td><td>'+x.n+'</td><td>'+x.w+'×'+x.d+'×'+x.h+'</td><td style="font-size:11px;line-height:1.45;white-space:nowrap">'+x.c+'<div style="font-size:10px;color:#6b6455;margin-top:3px">ضلف <span dir="ltr" style="display:inline-block;font-weight:700">'+x.cd+'</span></div><div style="font-size:10px;color:#6b6455">شاسيه <span dir="ltr" style="display:inline-block;font-weight:700">'+x.cc+'</span></div><div style="font-size:10px;color:#6b6455">حشو <span dir="ltr" style="display:inline-block;font-weight:700">'+x.cf+'</span></div></td><td>'+x.q+'</td></tr>'});
 modal(head(t('qTitle'))+'<table><tr><th>#</th><th>'+t('shape')+'</th><th>'+t('unit')+'</th><th>'+t('size')+' (cm)</th><th>'+t('clr')+'</th><th>'+t('qty')+'</th></tr>'+r+'</table><p style="color:#444;line-height:1.7;margin-top:12px">'+t('qNote')+'</p><div style="margin-top:14px"><b>'+t('plan')+'</b><img src="'+pimg+'" style="width:100%;border:1px solid #e0d9c4;margin-top:6px"></div><div style="display:flex;justify-content:space-between;margin-top:26px;gap:12px;font-weight:700"><div>'+t('signClient')+': ____________</div><div>'+t('signShop')+': ____________</div></div>',[{t:t('sendWa'),c:'y',f:shareWa},{t:t('print'),f:printM},{t:t('close'),f:closeM}])}

/* ---------- build 57: PDF quotation sheet ---------- */
const QTYPE={base:{ar:"وحدة أرضية",m:1},drawer:{ar:"وحدة درج",m:1.12},sink:{ar:"وحدة حوض",m:1.06},
 hob:{ar:"وحدة بوتاجاز",m:1},wall:{ar:"وحدة علوية",m:.86},tall:{ar:"وحدة طويلة",m:.96},
 corner:{ar:"وحدة ركنة",m:1.16},open:{ar:"رف مفتوح",m:.7},fridge:{ar:"وحدة تلاجة",m:.82},
 mix:{ar:"وحدة مشتركة",m:1.05},island:{ar:"جزيرة",m:1.1},micro:{ar:"وحدة ميكروويف",m:.95}};
function isAppKind(k){return k==='appliance'||k==='fridge'||k==='hood'||k==='oven'||k==='hob'||k==='sink'}
function appList(){const out=[];S.units.forEach(function(u){if(u.hid)return;if(!isAppKind(u.kind)&&u.kind!=='appliance')return;const d=(typeof APPL!=='undefined'?APPL:[]).filter(function(a){return a.k===u.k})[0];out.push({ar:(d&&d.ar)||uname(u),model:(d&&d.model)||'',q:1})});return out}
function qBaseRate(){const r=mktRow();return r?r.p:0}
function quoteLines(){
 const base=qBaseRate();const g=groups().filter(function(x){return !isAppKind(x.kind)});
 const rows=g.map(function(x){
  const q=QTYPE[x.kind]||QTYPE.base;
  const area=(x.w*x.h)/10000*x.q;
  const rate=Math.round(base*q.m);
  return {ids:x.ids,n:x.n,type:q.ar,w:x.w,h:x.h,q:x.q,area:area,rate:rate,line:area*rate};
 });
 const area=rows.reduce(function(a,r){return a+r.area},0);
 const total=rows.reduce(function(a,r){return a+r.line},0);
 return {rows:rows,area:area,total:total,base:base};
}
function linTotals(){
 let bm=0,tm=0;
 S.units.forEach(function(u){if(u.hid)return;const L=(u.w||0)/100;const lay=LAYER(u.kind);
  if(lay==='w')tm+=L;else if(lay==='b')bm+=L});
 const pb=+(S.pL||0),pu=+(S.pU||0);
 return {bm:bm,tm:tm,total:bm*pb+tm*pu,has:!!(pb||pu),pb:pb,pu:pu};
}
function pmode(){return S.pm==='lin'?'lin':'sq'}
function money(n){return Math.round(n).toLocaleString("en-US")}
function fitSheet(){
 const wrap=document.getElementById('qpwrap'),b=document.getElementById('qpdf');
 if(!wrap||!b)return 1;
 const pageH=240*(96/25.4);
 b.style.zoom='1';
 wrap.classList.add('meas');
 void b.offsetHeight;
 const h=b.getBoundingClientRect().height||0;
 let s=1;
 if(h>0&&h>(pageH-4))s=Math.max(0.4,(pageH-4)/h);
 b.style.zoom=String(s);
 wrap.classList.remove('meas');
 try{wrap.setAttribute('data-scale',s.toFixed(3));wrap.setAttribute('data-h',String(Math.round(h)))}catch(e){}
 return s;
}
function applyBrandUI(){try{
 const bd=brand();
 const cb=document.getElementById('callb');
 if(cb){const t=String(bd.tel||'').replace(/[^0-9+]/g,'');
  if(t){cb.setAttribute('href','tel:'+t);cb.style.display=''}else{cb.removeAttribute('href');cb.style.display='none'}}
 const st=document.getElementById('shoptip');
 if(st){const tp=[];if(bd.tel)tp.push(bd.tel);if(bd.wa)tp.push('WhatsApp '+bd.wa);
  if(tp.length){st.textContent=tp.join(' · ');st.style.display=''}else{st.textContent='';st.style.display='none'}}
}catch(e){}}
const SHOPD={name:'ورشة بتاع الوميتال',em:'btaa.alumetal@gmail.com',tel:'01155475556',wa:'01204433469'};
function hsc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function brand(){const g=(k,v)=>S[k]===undefined?v:S[k];
 return {name:(S.shop||SHOPD.name),em:g('shopEm',SHOPD.em),tel:g('shopTel',SHOPD.tel),wa:g('shopWa',SHOPD.wa)}}
function waDigits(v){let d=String(v||'').replace(/\D/g,'');if(!d)return '';if(d.indexOf('00')===0)d=d.slice(2);if(d.charAt(0)==='0')d='20'+d.slice(1);return d}
function quotePDF(){
 if(!S.units.length){toast(t("empty"));return}
 const ql=quoteLines();
 const plan=drawPlanCanvas(900,430).toDataURL("image/png");
 const mat=(mktRow()||{}).ar||"غير محددة";
 const front=colName(S.front);
 const cshow=(front.charAt(0)==="#"?"":front+" ")+"<span class=\"qhex\" dir=\"ltr\">"+String(S.front||"").toUpperCase()+"</span>";
 const br=brand();
 const d=new Date();
 const dt=d.getDate()+"/"+(d.getMonth()+1)+"/"+d.getFullYear();
 if(!S.qno){S.qno="BT-"+(S.nid||1)+"-"+String(Math.floor(Math.random()*9000)+1000);try{save()}catch(e){}}
 const no=S.qno;
 let tr="";
 ql.rows.forEach(function(r,i){
  tr+="<tr><td>"+(i+1)+"</td><td>"+r.type+"</td><td>"+r.n+"</td><td>"+r.w+" × "+r.h+"</td><td>"+r.q+"</td><td>"+r.area.toFixed(2)+"</td><td>"+(r.rate?money(r.rate):"—")+"</td><td>"+(r.rate?money(r.line):"—")+"</td></tr>";
 });
 let wrap=document.getElementById("qpwrap");
 if(!wrap){wrap=document.createElement("div");wrap.id="qpwrap";document.body.appendChild(wrap)}
 let box=document.getElementById("qpdf");
 if(!box){box=document.createElement("div");box.id="qpdf";wrap.appendChild(box)}
 box.innerHTML=
  '<div class="qp-h">'+
   '<div class="qp-logo'+(String(br.name).length>16?' lg':'')+'">'+hsc(br.name)+'</div>'+
   '<div class="qp-t"><b>عرض سعر مبدئي</b><span>مصمم مطابخ ألوميتال</span></div>'+
   '<div class="qp-c">'+[br.em?'<span dir="ltr">'+hsc(br.em)+'</span>':'',br.tel?'ت: '+hsc(br.tel):'',br.wa?'واتساب: '+hsc(br.wa):''].filter(Boolean).join('<br>')+'</div>'+
  '</div>'+
  '<div class="qp-meta">'+
   '<div><span>الورشة</span><b>'+hsc(br.name)+'</b></div>'+
   '<div><span>التاريخ</span><b>'+dt+'</b></div>'+
   '<div><span>رقم العرض</span><b>'+no+'</b></div>'+
   '<div><span>مقاس الأوضة</span><b>'+S.room.w+' × '+S.room.d+' × '+S.room.h+' سم</b></div>'+
  '</div>'+
  '<div class="qp-plan"><img src="'+plan+'" alt=""><span>رسم الرصّة من أعلى</span></div>'+
  '<table class="qp-tb"><thead><tr><th>#</th><th>النوع</th><th>الوحدة</th><th>العرض × الارتفاع (سم)</th><th>العدد</th><th>المساحة (سم²)</th><th>سعر المتر</th><th>الإجمالي</th></tr></thead><tbody>'+tr+'</tbody></table>'+
  '<div class="qp-sum">'+
   '<div><span>الخامة</span><b>'+mat+'</b></div>'+
   '<div><span>لون الوحدات</span><b><i class="qpsw" style="background:'+S.front+'"></i>'+cshow+'</b></div>'+
   '<div><span>إجمالي المساحة</span><b>'+cm2Of(ql.area)+'</b></div>'+
   (function(){const ln=linTotals();if(!ln.has)return '';
    return '<div><span>إجمالي الأطوال الطولية</span><b>'+Math.round(ln.bm*100)+' سم قواعد + '+Math.round(ln.tm*100)+' سم علويات</b></div>'+
     '<div><span>الإجمالي الطولي</span><b>'+money(ln.total)+' ج</b></div>'})()+
   '<div class="tot"><span>الإجمالي التقديري'+(pmode()==='lin'?' (طولي)':' (مربع)')+'</span><b>'+(function(){const ln=linTotals();if(pmode()==='lin'&&ln.has)return money(ln.total)+' ج';return ql.base?money(ql.total)+" ج":"يحدد بعد اختيار الخامة"})()+'</b></div>'+
  '</div>'+
  '<div class="qp-note"><b>ملاحظة مهمة:</b> الأسعار تقديرية ومحسوبة من مقاسات الوحدات وسعر المتر للخامة المختارة، ومش نهائية. السعر النهائي بيتأكد بعد المعاينة على الطبيعة، وبيشمل الوحدات بس من غير الرخام والإكسسوارت والأجهزة وتركيب السباكة والكهرباء. العرض صالح ١٥ يوم من التاريخ أعلاه.</div>'+
  '<div class="qp-sign"><div>توقيع العميل: ________________</div><div>توقيع الورشة: ________________</div></div>';
 try{const nr=ql.rows.length;wrap.classList.remove('q-many','q-vmany','q-xtra');
  if(nr>=23)wrap.classList.add('q-xtra');else if(nr>=19)wrap.classList.add('q-vmany');else if(nr>=13)wrap.classList.add('q-many')}catch(e){}
 fitSheet();
 try{document.body.classList.add("printing")}catch(e){}
 setTimeout(function(){try{window.print()}catch(e){toast("الطباعة مش متاحة على المتصفح ده")}},60);
}
try{window.addEventListener("afterprint",function(){document.body.classList.remove("printing")})}catch(e){}

function barsHTML(all){
 const rows=cutSplit(all).profs; /* بارات القطاع بس: الألواح ليها تقسيمة اللوح مش بار ٦ متر */
 const bp=barsPerFinish(rows);const ks=Object.keys(bp.len);if(!ks.length)return '';
 let h='<h3 style="margin:14px 0 6px;font-size:14px">'+t('barsT')+'</h3><table class="wide"><tr><th>'+t('finish')+'</th><th>'+t('barsTot')+'</th><th>'+t('bars6')+'</th><th>'+t('waste')+'</th></tr>';
 ks.forEach(k=>{const v=bp.len[k];const bars=bp.count[k]||1;const w=Math.round((bars*600-v)/(v||1)*100);
  h+='<tr><td>'+k+'</td><td>'+Math.round(v)+' سم</td><td><b>'+bars+'</b></td><td>'+w+'%</td></tr>'});
 h+='<tr style="background:#fbf7e8"><td><b>الإجمالي</b></td><td><b>'+Math.round(Object.keys(bp.len).reduce(function(a,k){return a+bp.len[k]},0))+' سم</b></td><td><b>'+bp.total+'</b></td><td></td></tr>';
 return h+'</table><p style="color:#6b675c;font-size:12px">'+t('barsNote')+'</p>'}

function cutSumm(){
 const rows=cutRows();const cs=cutSheetCount(rows);
 const realWaste=cs.pack?Math.max(0,1-(cs.area/(cs.pack*cs.sw))):0;
 const wp=Math.round(cs.w*100);
 return '<div class="summ">'+
  '<div class="sr"><span>إجمالي أطوال القطع</span><b>'+Math.round(rows.reduce(function(a,r){return a+r.l*r.q},0)/10)+' سم</b></div>'+
  '<div class="sr"><span>عدد القطع</span><b>'+rows.reduce(function(a,r){return a+r.q},0)+'</b></div>'+
  '<div class="sr"><span>مساحة القطع (صافي)</span><b>'+cm2Of(cs.area)+'</b></div>'+
  '<div class="sr"><span>مقاس اللوح</span><b>٢٤٤ × ١٢٢ سم = ٢٩٬٧٦٨ سم²</b></div>'+
  '<div class="sr tot"><span>ألواح الرص الفعلي (المرسومة)</span><b style="font-size:20px">'+cs.pack+' لوح</b></div>'+
  '<div class="sr"><span>ألواح للشراء بهامش الهالك</span><b>'+cs.need+' لوح</b></div>'+
  '<div class="sr"><span>الهالك الفعلي من خطة التقطيع</span><b>'+(realWaste*100).toFixed(1)+'٪</b></div>'+
  '<div class="sr"><span>بارات ٦٠٠ سم للقطاع</span><b>'+cs.bars+' بار = '+(cs.bars*600)+' سم مشتراة · '+Math.round(cs.barsLen/10)+' سم مقصوصة</b></div>'+
  (function(){const gs=grooveSplit(rows);return '<div class="sr"><span>قطاع ١٨×١٨ بفرعة ٧×٧ / بدون فرعة</span><b>'+gs.g+' / '+gs.n+' قطعة</b></div>'})()+
  (function(){let a2=0,b2=0;try{S.units.forEach(function(u){const k=connCount(u);a2+=k.cn2;b2+=k.cn3})}catch(e){}
   return a2||b2?'<div class="sr"><span>كونكتورات التجميع (ثنائي / ثلاثي)</span><b>'+a2+' / '+b2+'</b></div>':''})()+
  (function(){
   const sp=+(S.pSheet||0),pp=+(S.pProf||0),pa=+(S.pAcc||0);
   if(!sp&&!pp&&!pa)return '<div class="sr" style="grid-column:1/-1"><span>تكلفة الخامات</span><b>اكتب أسعار اللوح والقطاع والاكسسوار في شيت الملخص</b></div>';
   const cSheet=sp*cs.pack,cProf=pp*(cs.bars*6),cAll=cSheet+cProf+pa;
   return '<div class="sr"><span>ألواح × سعر اللوح ('+cs.pack+' × '+money(sp)+')</span><b>'+(sp?money(cSheet)+' ج':'—')+'</b></div>'+
    '<div class="sr"><span>قطاع × سعر المتر ('+(cs.bars*600)+' سم مشتراة × '+money(pp)+')</span><b>'+(pp?money(cProf)+' ج':'—')+'</b></div>'+
    '<div class="sr"><span>اكسسوار</span><b>'+(pa?money(pa)+' ج':'—')+'</b></div>'+
    '<div class="sr tot"><span>إجمالي الخامات قبل التركيب</span><b>'+(cAll?money(cAll)+' ج':'—')+'</b></div>';
  })()+
  '<div class="sr"><span>مساحة السطح (الرخام)</span><b>'+cm2Of(S.units.filter(function(u){return BASEISH(u.kind)}).reduce(function(a,u){return a+(u.w*u.d)/10000},0))+'</b></div>'+
  (function(){const _tr=topRows(),_ts=topSheetCount(_tr);return '<div class="sr"><span>ألواح السطح (٣٠٠ × ١٢٠ سم)</span><b>'+_ts.need+' لوح</b></div>'+
   '<div class="sr"><span>سعر لوح السطح</span><b>'+(topPrice()?money(topPrice())+' ج':'—')+'</b></div>'+
   '<div class="sr"><span>تكلفة الأسطح (لوح × سعر)</span><b>'+(topPrice()?money(topPrice()*_ts.need)+' ج':'—')+'</b></div>'})()+
  '<div class="sr" style="grid-column:1/-1"><span>هامش الهالك المستخدم في حساب الألواح</span><b><span class="wch"><button data-w="0.06" class="'+(wp===6?'on':'')+'">٦٪</button><button data-w="0.10" class="'+(wp===10?'on':'')+'">١٠٪</button><button data-w="0.15" class="'+(wp===15?'on':'')+'">١٥٪</button></span></b></div>'+
 '</div>';
}

function packSheets(rows){
 const SW=2440,SH=1220,pieces=[];
 rows.forEach(function(r){for(var i=0;i<r.q;i++)pieces.push({n:r.n,l:r.l,w:r.w})});
 pieces.sort(function(a,b){return (b.l*b.w)-(a.l*a.w)});
 function mk(){return {rows:[],usedH:0,items:[]}}
 function fit(sh,p,rot){
  var l=rot?p.w:p.l,w=rot?p.l:p.w;
  if(w>SH||l>SW)return false;
  for(var i=0;i<sh.rows.length;i++){var row=sh.rows[i];if(row.h>=w&&row.x+l<=SW){row.items.push({n:p.n,l:l,w:w,x:row.x,y:row.y,rot:rot});row.x+=l;return true}}
  if(sh.usedH+w<=SH){sh.rows.push({y:sh.usedH,h:w,x:l,items:[{n:p.n,l:l,w:w,x:0,y:sh.usedH,rot:rot}]});sh.usedH+=w;return true}
  return false;
 }
 var out=[];
 pieces.forEach(function(p){var ok=false;
  for(var i=0;i<out.length;i++){var sh=out[i];if(fit(sh,p,false)){ok=true;break}if(fit(sh,p,true)){ok=true;break}}
  if(!ok){var s2=mk();if(fit(s2,p,false)||fit(s2,p,true))out.push(s2)}});
 out.forEach(function(sh){sh.items=[];sh.rows.forEach(function(r){r.items.forEach(function(it){sh.items.push(it)})})});
 return out;
}
function sheetWaste(sh){var A=2440*1220,a=0;sh.items.forEach(function(it){a+=it.l*it.w});return Math.max(0,1-a/A)}
/* ---------- countertops: ألواح السطح ٣.٠٠ × ١.٢٠ م ---------- */
const TOPSW=3000,TOPSH=1200;
function topRows(){
 const byW={};
 S.units.forEach(function(u){if(u.hid)return;if(!BASEISH(u.kind))return;
  const w=wallOf(u);(byW[w]=byW[w]||[]).push(u)});
 const out=[];
 Object.keys(byW).forEach(function(wk){
  const arr=byW[wk].slice().sort(function(a,b){return along(a)-along(b)});
  let cur=null;
  arr.forEach(function(u){
   const L=Math.round(u.w*10),D=Math.round(u.d*10)+20,a0=Math.round(along(u)),a1=a0+L;
   if(cur&&a0-cur.a1<=10){cur.l+=L;cur.a1=a1;cur.ids.push(num(u))}
   else{cur={l:L,w:D,a1:a1,ids:[num(u)]};out.push(cur)}
  });
 });
 return out.map(function(r){return {n:'pTop',l:r.l,w:r.w,q:1,ids:r.ids}});
}
function packOn(rows,SW,SH){
 const pieces=[];
 rows.forEach(function(r){for(var i=0;i<r.q;i++)pieces.push({n:r.n,l:r.l,w:r.w})});
 pieces.sort(function(a,b){return (b.l*b.w)-(a.l*a.w)});
 function mk(){return {rows:[],usedH:0,items:[]}}
 function fit(sh,p,rot){
  var l=rot?p.w:p.l,w=rot?p.l:p.w;
  if(w>SH||l>SW)return false;
  for(var i=0;i<sh.rows.length;i++){var row=sh.rows[i];if(row.h>=w&&row.x+l<=SW){row.items.push({n:p.n,l:l,w:w,x:row.x,y:row.y,rot:rot});row.x+=l;return true}}
  if(sh.usedH+w<=SH){sh.rows.push({y:sh.usedH,h:w,x:l,items:[{n:p.n,l:l,w:w,x:0,y:sh.usedH,rot:rot}]});sh.usedH+=w;return true}
  return false;
 }
 var out=[];
 pieces.forEach(function(p){var ok=false;
  for(var i=0;i<out.length;i++){var sh=out[i];if(fit(sh,p,false)){ok=true;break}if(fit(sh,p,true)){ok=true;break}}
  if(!ok){var s2=mk();if(fit(s2,p,false)||fit(s2,p,true))out.push(s2)}});
 out.forEach(function(sh){sh.items=[];sh.rows.forEach(function(r){r.items.forEach(function(it){sh.items.push(it)})})});
 return out;
}
function packTopSheets(rows){return packOn(rows,TOPSW,TOPSH)}
function topSheetCount(rows){
 var SWm=(TOPSW/1000)*(TOPSH/1000),a=0;
 rows.forEach(function(r){a+=r.l*r.w*r.q/1e6});
 var pack=packTopSheets(rows).length;
 return {need:Math.max(pack,Math.ceil(a/SWm)),pack:pack,area:a,sw:SWm,w:0};
}
function topPrice(){return +(S.topSheetPrice||0)}
function showTopSheets(){
 const rows=topRows();
 if(!rows.length){toast('مفيش وحدات أرضية');return}
 const shs=packTopSheets(rows),cs=topSheetCount(rows);
 let h='<p style="font-size:12px;color:#555;margin:0 0 8px">الأسطح بتتقطّع من ألواح ٣٠٠ × ١٢٠ سم، والوحدات اللي جنب بعض على نفس الحيطة بتتحسب سطح واحد متصل. عمق السطح = عمق الوحدة + ٢ سم بروز من قدام.</p>';
 h+='<div class="shwrap">';
 shs.forEach(function(sh,i){
  let a=0;sh.items.forEach(function(it){a+=it.l*it.w});
  const wst=Math.max(0,1-a/(TOPSW*TOPSH));
  h+='<div class="shc"><div class="sht">لوح سطح '+(i+1)+' · هالك '+(wst*100).toFixed(1)+'٪</div>'+svgSheet(sh,TOPSW,TOPSH)+'</div>'});
 for(var k=shs.length;k<cs.need;k++){h+='<div class="shc"><div class="sht">لوح سطح '+(k+1)+' · احتياطي</div><div style="width:320px;height:128px;background:#f7f4ea;border:1px dashed #c9c2ab;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#8a7f5e;font-size:12px">فاضي (هامش هالك)</div></div>'}
 h+='</div>';
 h+='<div class="summ" style="margin-top:8px">'
  +'<div class="sr"><span>قطع السطح</span><b>'+rows.reduce(function(a,r){return a+r.q},0)+'</b></div>'
  +'<div class="sr"><span>مساحة السطح (صافي)</span><b>'+cm2Of(cs.area)+'</b></div>'
  +'<div class="sr"><span>مقاس لوح السطح</span><b>٣٠٠ × ١٢٠ سم = ٣٦٬٠٠٠ سم²</b></div>'
  +'<div class="sr tot"><span>ألواح السطح المطلوبة</span><b style="font-size:20px">'+cs.need+' لوح</b></div>'
  +'<div class="sr"><span>سعر اللوح</span><b>'+(topPrice()?money(topPrice())+' ج':'— (حدده من شاشة المعطيات)')+'</b></div>'
  +'<div class="sr tot"><span>تكلفة الأسطح</span><b>'+(topPrice()?money(topPrice()*cs.need)+' ج':'—')+'</b></div>'
  +'</div>';
 h+='<p style="font-size:11.5px;color:#6b6455;margin-top:6px">لوح السطح ٣٠٠ × ١٢٠ سم. القطع مرتبة من الكبير للصغير، والتدوير مسموح لما مفيش اتجاه عرق.</p>';
 modal(head('ألواح السطح · '+cs.need+' لوح')+h,[
  {t:t('print'),f:printM},
  {t:'CSV',f:function(){let c='part,length (cm),width (cm),count,units\r\n';rows.forEach(function(r){c+='"سطح",'+cmOf(r.l)+','+cmOf(r.w)+','+r.q+',"#'+r.ids.join(', #')+'"\r\n'});c+='\r\nألواح السطح,'+cs.need+'\r\nمقاس اللوح,3000x1200\r\nم² صافي,'+cs.area.toFixed(2)+'\r\nسعر اللوح,'+(topPrice()||'')+'\r\nتكلفة الأسطح,'+(topPrice()?Math.round(topPrice()*cs.need):'')+'\r\n';dlBlob(new Blob(['\ufeff'+c],{type:'text/csv;charset=utf-8'}),'tops.csv')}},
  {t:'رجوع',f:function(){showCut()}},
  {t:t('close'),f:closeM}]);
}
window.__tops=function(){try{return JSON.stringify({rows:topRows(),need:topSheetCount(topRows()).need})}catch(e){return 'ERR '+e.message}};
window.__showTops=function(){try{showTopSheets();return 'ok'}catch(e){return 'ERR '+e.message}};

function grainPart(n){var k=String(n||'').toLowerCase();return k.indexOf('door')>=0||k.indexOf('front')>=0||k.indexOf('filler')>=0||k.indexOf('ضلف')>=0}
function svgSheet(sh,SWp,SHp){
 var SW=SWp||2440,SH=SHp||1220,W=320,H=Math.round(320*SH/SW);
 var o='<svg viewBox="0 0 '+SW+' '+SH+'" width="'+W+'" height="'+H+'" style="background:#f7f4ea;border:1px solid #c9c2ab;border-radius:4px">';
 sh.items.forEach(function(it){
  o+='<rect x="'+it.x+'" y="'+it.y+'" width="'+it.l+'" height="'+it.w+'" fill="#e6dcc0" stroke="#8a7f5e" stroke-width="6"/>';
  o+='<text x="'+(it.x+it.l/2)+'" y="'+(it.y+it.w/2+14)+'" font-size="50" text-anchor="middle" fill="#3a3527" font-family="Tahoma,Arial">'+t(it.n)+'</text>';
  o+='<text x="'+(it.x+it.l/2)+'" y="'+(it.y+it.w/2+76)+'" font-size="38" text-anchor="middle" fill="#6b6455" font-family="Tahoma,Arial">'+it.l+'x'+it.w+'</text>';
  if(grainPart(it.n)){o+='<line x1="'+(it.x+20)+'" y1="'+(it.y+it.w/2)+'" x2="'+(it.x+it.l-20)+'" y2="'+(it.y+it.w/2)+'" stroke="#b06a00" stroke-width="8" stroke-dasharray="24 16"/>';o+='<text x="'+(it.x+it.l-24)+'" y="'+(it.y+it.w/2-14)+'" font-size="34" text-anchor="end" fill="#b06a00" font-family="Tahoma,Arial">عرق</text>'}
 });
 return o+'</svg>';
}
const PART_AR={pDoorA:'ضلفة ألوميتال',pGlz:'ضلفة زجاج بقطاع',pUprF:'قائمة قدام ١٨×١٨',pUprB:'قائمة ورا ١٨×١٨',pTopR:'سقفية ١٨×١٨',pBotR:'أرضية ١٨×١٨',pSide:'جنب',pSideE:'قائمة ١٨×١٨',pSideF:'جنب فيبر',pCtop:'سقف الشاسيه',pDoorB:'حشو باب خلفي',pRail:'قايمة أفقية',pDiv:'قايمة رأسية',pBot:'قاع الشاسيه',pBack:'ضهر',pShelf:'رف',pDoor:'حشو باب',pDrw:'وجه درج',pGlass:'زجاج',pTop:'سطح رخام',pBox:'صندوق',pProf:'حلق ضلفة',pInf:'حشو ضلفة',pShfI:'حشو رف',pShf:'حلق رف',pRod:'ماسورة تعليق'};
/* بندين للقطاع ١٨×١٨ (أيمن ١٠:٣٢): بفرعة ٧×٧ للقطع اللي بيدخل فيها فيبر، وبدون فرعة للباقي.
   القاعدة: القطعة تاخد «بفرعة» لو حرف لوح فيبر بيدخل جوّاها في الموديل. */
const GROOVE_PARTS={pUprF:1,pUprB:1,pTopR:1,pBotR:1};
function grooveSplit(rows){
 let g=0,n=0;
 (rows||cutRows()).forEach(function(r){
  const m=cutMeta(r.n);
  if(m.mat==='قطاع ألوميتال ١٨×١٨ بفرعة ٧×٧')g+=r.q;
  else if(m.mat==='قطاع ألوميتال ١٨×١٨ بدون فرعة')n+=r.q;
 });
 return {g:g,n:n};
}
const PROF_KEYS=['pRail','pTopR','pBotR','pUprF','pUprB','pDiv','pBox','pProf','pShf','pSideE','pRod'];
/* كل المقاسات المعروضة بالسنتيمتر (أيمن ١١:٢٥). الحساب الداخلي لسه بالمللي. */
function cmOf(mm){const v=(+mm||0)/10;return (Math.abs(v-Math.round(v))<0.05)?String(Math.round(v)):v.toFixed(1)}
function cmU(mm){return cmOf(mm)+' سم'}
function cm2Of(m2){const v=Math.round((+m2||0)*10000);return String(v).replace(/\B(?=(\d{3})+(?!\d))/g,'٬')+' سم²'}
function cutMeta(n){
 let c={};try{c=mkCfg()}catch(e){}
 if(n==='pGlass')return{cat:'زجاج',mat:'زجاج ٤ مم'};
 if(n==='pDoorA')return{cat:'ضلفة',mat:'ضلفة ألوميتال'};
 if(n==='pGlz')return{cat:'ضلفة',mat:'ضلفة زجاج بقطاع'};
 if(n==='pTop')return{cat:'لوح',mat:'فيبر ٢ مم'}; /* أيمن ٨ ديسمبر: سقف العلوية حشو فيبر زي الجناب، مش رخام */
 if(n==='pCtop'||n==='pBot'||n==='pBack')return{cat:'لوح',mat:'فيبر ٢ مم'};
 if(n==='pSideF')return{cat:'لوح',mat:'فيبر ٢ مم (داخل مجرى ٧ مم)'};
 if(n==='pDoor'||n==='pDrw'||n==='pDoorB')return{cat:'لوح',mat:'فيبر ٢٥ مم (سفة إطار ٥ مم)'};
 if(n==='pSideE')return{cat:'قطاع',mat:'قطاع ألوميتال ١٨ مم'};
 if(n==='pSide')return{cat:'لوح',mat:'فيبر ٢ مم'};
 if(n==='pProf')return{cat:'قطاع',mat:'حلق ضلفة'};
 if(n==='pInf')return{cat:'لوح',mat:'فيبر ٢٥ مم (حشو ضلفة)'};
 if(n==='pShfI')return{cat:'لوح',mat:'فيبر (حشو رف)'};
 if(n==='pShf')return{cat:'قطاع',mat:'حلق رف'};
 if(n==='pRail'||n==='pTopR'||n==='pBotR'||n==='pUprF'||n==='pUprB')return{cat:'قطاع',mat:(GROOVE_PARTS[n]?'قطاع ألوميتال ١٨×١٨ بفرعة ٧×٧':'قطاع ألوميتال ١٨×١٨ بدون فرعة')};
 if(n==='pRod')return{cat:'قطاع',mat:'ماسورة تعليق ٢٥ مم'};
 if(PROF_KEYS.indexOf(n)>=0)return{cat:'قطاع',mat:(c.p&&c.p.ar)||'قطاع ألوميتال'};
 return{cat:'لوح',mat:(c.mA&&c.mA.ar)||'فيبر'};
}
window.__csv=function(){try{return cutCSV(cutRows())}catch(e){return 'ERR '+e.message}};
window.__hinge=function(){try{return hingeRows()}catch(e){return 'ERR '+e.message}};
window.__camInfo=function(){try{return {p:[+cam.position.x.toFixed(2),+cam.position.y.toFixed(2),+cam.position.z.toFixed(2)],t:[+orb.tx.toFixed(2),+orb.ty.toFixed(2),+orb.tz.toFixed(2)],r:+orb.r.toFixed(2),fov:cam.fov,near:cam.near,far:cam.far}}catch(e){return 'ERR '+e.message}};
window.__shotScene=function(){try{return shotScene()}catch(e){return ''}};
window.__shotOne=function(u,open){try{return shotUnit(u,!!open)}catch(e){return ''}};
window.__elevPNG=function(w,h){try{var c=document.createElement('canvas');c.width=w||900;c.height=h||520;drawElev(c.getContext('2d'),c.width,c.height);return c.toDataURL('image/png')}catch(e){return ''}};
window.__setGrid=function(id,cols,sh){var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return 'no';u.gc=cols;u.gs=sh;u.div=Math.max(0,(cols||[]).length-1);save();refresh();return 'ok'};
window.__unitInfo=function(){return S.units.map(function(u){return {id:u.id,kind:u.kind,sh:u.sh||0,lay:u.lay||'',w:u.w,h:u.h}})};
window.__shotAt=function(id,r,th,ph){try{var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return 'ERR';orb.tx=u.x*0.01;orb.ty=((u.e||0)+u.h/2)*0.01;orb.tz=u.y*0.01;orb.r=r||1.3;orb.th=th||0;orb.ph=ph==null?1.25:ph;sel=0;cam3();render3();return $('c3').toDataURL('image/jpeg',0.9)}catch(e){return 'ERR:'+e.message}};
window.__magDemo=function(gap){try{
 var us=S.units.filter(function(x){return LAYER(x.kind)==='b'&&x.kind!=='island'});
 if(us.length<2)return {err:'need2'};
 var a=us[0],b=us[1],w=wallOf(a);
 setAlong(b,w,along(a)+a.w+(gap||8));
 var g1=Math.round(along(b)-(along(a)+a.w));
 var shot=function(gapCm,label){
  var c=document.createElement('canvas');c.width=560;c.height=200;var x=c.getContext('2d');
  x.fillStyle='#f7f5ee';x.fillRect(0,0,560,200);
  var sc=Math.min(500/(a.w+b.w+40),3.2),x0=30,y=70,hgt=80;
  x.fillStyle='#C9CDD2';x.fillRect(x0,y,a.w*sc,hgt);x.strokeStyle='#15130f';x.lineWidth=2;x.strokeRect(x0,y,a.w*sc,hgt);
  x.fillStyle='#15130f';x.font='bold 15px Tahoma';x.textAlign='center';x.fillText('وحدة ١',x0+a.w*sc/2,y+hgt/2);
  var bx=x0+(a.w+gapCm)*sc;
  x.fillStyle='#D8CDB6';x.fillRect(bx,y,b.w*sc,hgt);x.strokeStyle='#15130f';x.strokeRect(bx,y,b.w*sc,hgt);
  x.fillStyle='#15130f';x.fillText('وحدة ٢',bx+b.w*sc/2,y+hgt/2);
  if(gapCm>0){x.strokeStyle='#b00020';x.lineWidth=2;x.beginPath();x.moveTo(x0+a.w*sc,y-16);x.lineTo(bx,y-16);x.stroke();
   x.fillStyle='#b00020';x.font='bold 14px Tahoma';x.fillText(gapCm+' سم',(x0+a.w*sc+bx)/2,y-24)}
  else{x.strokeStyle='#0a7a3f';x.lineWidth=3;x.beginPath();x.moveTo(x0+a.w*sc,y+6);x.lineTo(x0+a.w*sc,y+hgt-6);x.stroke();
   x.fillStyle='#0a7a3f';x.font='bold 14px Tahoma';x.fillText('ملزوقة',x0+a.w*sc,y+hgt+26)}
  x.fillStyle='#4a453a';x.font='12px Tahoma';x.textAlign='right';x.fillText(label,540,26);
  return c.toDataURL('image/png');
 };
 var before=shot(g1,'قبل');
 S.mag=1;fitUnit(b,b.x,b.y,false);
 var g2=Math.round(along(b)-(along(a)+a.w));
 var after=shot(g2,'بعد');
 return {before:before,after:after,g1:g1,g2:g2};
}catch(e){return {err:String(e.message)}}};
window.__mergeDemo=function(){try{
 var us=S.units.filter(function(x){return LAYER(x.kind)==='b'&&x.kind!=='island'});
 if(!us.length)return {err:'need1'};
 var a=us[0],w=wallOf(a);
 var b=JSON.parse(JSON.stringify(a));b.id=S.nid++;setAlong(b,w,along(a)+a.w);S.units.push(b);
 var n0=S.units.length,before=drawPlanCanvas(560,380).toDataURL('image/png');
 sel=a.id;var msg=mergeNeighbour(find(a.id));
 var n1=S.units.length,after=drawPlanCanvas(560,380).toDataURL('image/png');
 return {before:before,after:after,n0:n0,n1:n1,msg:msg};
}catch(e){return {err:String(e.message)}}};
window.__openProps=function(id){try{var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return 'no';sel=u.id;try{setPanel(false)}catch(_){};unitProps(u);return u.id}catch(e){return 'ERR:'+e.message}};
window.__gripDbg=function(){try{var el=document.getElementById('grip');return {ex:!!el,disp:el?el.style.display:'',l:el?el.style.left:'',t:el?el.style.top:'',vw:view,sel:sel,rw:c2.getBoundingClientRect().width,ok:!!find(sel)}}catch(e){return {err:e.message}}};
window.__gripShot=function(){try{var u=S.units[2]||S.units[0];sel=u.id;try{document.getElementById('modal').classList.remove('on')}catch(_){};try{step=4;renderDock(true)}catch(_){};try{setPanel(false)}catch(_){};try{document.querySelectorAll('.sheet,#modal').forEach(function(z){z.classList.remove('on')})}catch(_){};setView('2d');render2();setTimeout(gripUp,120);return u.id}catch(e){return 'ERR:'+e.message}};
window.__allCols=function(o){S.units.forEach(function(u){for(var k in o){u[k]=o[k]}});try{save()}catch(e){}build3();render3();return S.units.length};
window.__unitCols=function(id){var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];return u?{c:u.cCol,f:u.fCol,p:u.pCol,s:u.sCol,sf:u.sfCol,sh:u.sh,kind:u.kind,k:u.k}:null};
window.__setCols=function(id,o){var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return null;for(var k in o){u[k]=o[k]}try{save()}catch(e){}build3();render3();return 1};
window.__shots=function(n){try{var u=S.units[n||0];if(!u)return 'no';return {c:shotUnit(u,false).length,o:shotUnit(u,true).length}}catch(e){return 'ERR '+e.message}};
window.__pk=function(n,p){try{return pkBuild(n||'',p||'')}catch(e){return 'ERR '+e.message}};
window.__pkcnt=function(){try{return pkPageCount()}catch(e){return -1}};
window.__pkheads=function(){try{window.__pkDry=1;const h=pkBuild('','');window.__pkDry=0;const r=[];h.replace(/<span>([^<]*)<\/span>/g,function(m,g){const x=String(g).split('·')[0].trim();if(x)r.push(x);return m});return r.join(' | ')}catch(e){return 'ERR '+e.message}};
window.__pkout=function(t){try{return pkOutline(t)}catch(e){return 'ERR '+e.message}};
window.__shadow=function(on){try{ren.shadowMap.enabled=!!on;try{sun.castShadow=!!on}catch(e){};try{ren.shadowMap.needsUpdate=true}catch(e){};try{render3()}catch(e){};return 'ok:'+ren.shadowMap.enabled}catch(e){return 'ERR '+e.message}};

window.__clean=function(){try{go(4)}catch(e){}try{setPanel(false)}catch(e){}try{var s=document.getElementById('splash');if(s)s.style.display='none'}catch(e){}try{if(window.kdSplashOff)kdSplashOff()}catch(e){}try{document.body.classList.add('shclean')}catch(e){}try{setView('3d');render3()}catch(e){}try{frame3()}catch(e){}setTimeout(function(){try{frame3();render3()}catch(e){}},700);return 1};window.__setMat=function(id){try{S.mk.mA=id;S.mk.mB=id;save();refresh();return 'ok'}catch(e){return 'ERR '+e.message}};

window.__chassisParts=function(w,h,d){try{return chassisNums(w||1000,h||1000,d||500)}catch(e){return {err:String(e)}}};
window.__chassisShot=function(w,h,d,th,ph,corner){
 try{
  const W=(w||1000)/1000,Hh=(h||1000)/1000,Dd=(d||500)/1000,UP=0.018,F=0.002,G=0.007;
  const g=new THREE.Group();
  const bm=mat('#C9CDD2',{m:0.55,r:0.35}),nm=mat('#efeade',{r:0.65}),cm=mat('#2a2a2a',{r:0.5,m:0.3});
  const B2=(bw,bh,bd,m,x,y,z)=>{const me=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),m);me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;g.add(me);return me};
  const xU=W/2-UP/2,zU=Dd/2-UP/2,y0=0,hh=Hh;
  [-1,1].forEach(function(sx){[-1,1].forEach(function(sz){B2(UP,hh,UP,bm,sx*xU,y0+hh/2,sz*zU)})});
  [-1,1].forEach(function(sy){const yy=y0+(sy>0?hh-UP/2:UP/2);
   [-1,1].forEach(function(sz){B2(Math.max(0.01,W-2*UP),UP,UP,bm,0,yy,sz*zU)});
   [-1,1].forEach(function(sx){B2(UP,UP,Math.max(0.01,Dd-2*UP),bm,sx*xU,yy,0)})});
  const fw=Math.max(0.02,W-2*UP),fd=Math.max(0.02,Dd-2*UP),fh=Math.max(0.02,hh-2*UP);
  [-1,1].forEach(function(sx){B2(F,fh,fd,nm,sx*xU,y0+hh/2,0)});
  [-1,1].forEach(function(sy){B2(fw,F,fd,nm,0,y0+(sy>0?hh-UP/2:UP/2),0)});
  B2(fw,fh,F,nm,0,y0+hh/2,-zU);
  const cs2=0.0176;
  [-1,1].forEach(function(sx){[-1,1].forEach(function(sz){
   B2(cs2,cs2,cs2,cm,sx*xU,y0+UP/2,sz*zU);
   B2(cs2,cs2,cs2,cm,sx*xU,y0+hh-UP/2,sz*zU);
  })});
  const sv={tx:orb.tx,ty:orb.ty,tz:orb.tz,r:orb.r,th:orb.th,ph:orb.ph};
  const svRoom=roomG.visible,svUnits=unitsG.visible,pr=ren.getPixelRatio();
  scene.add(g);roomG.visible=false;unitsG.visible=false;
  ren.setPixelRatio(1);ren.setSize(900,900,false);
  cam.aspect=1;cam.fov=46;cam.updateProjectionMatrix();
  if(corner){orb.tx=W/2-0.03;orb.ty=0.045;orb.tz=Dd/2-0.03;orb.r=(th||0.34);orb.th=(ph==null?0.62:ph);orb.ph=1.30;}
  else{orb.tx=0;orb.ty=hh*0.5;orb.tz=0;orb.r=Math.max(1.5,hh*1.85);orb.th=(th==null?0.62:th);orb.ph=(ph==null?1.10:ph);}
  cam3();ren.render(scene,cam);
  const url=$('c3').toDataURL('image/png');
  scene.remove(g);roomG.visible=svRoom;unitsG.visible=svUnits;ren.setPixelRatio(pr);
  const cw=$('c3').clientWidth||390,chh=$('c3').clientHeight||400;ren.setSize(cw,chh,false);
  cam.aspect=cw/chh;cam.updateProjectionMatrix();Object.assign(orb,sv);cam3();ren.render(scene,cam);
  return url;
 }catch(e){return 'ERR:'+e.message}
};
window.__camAt=function(tx,ty,tz,r,th,ph){try{orb.tx=tx;orb.ty=ty;orb.tz=tz;orb.r=r||0.6;orb.th=(th==null?0:th);orb.ph=(ph==null?1.3:ph);cam3();render3();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__seat=function(mm){try{S.cseat=Math.max(0,+mm||0);save();build3();render3();return S.cseat}catch(e){return 'ERR '+e.message}};
window.__cuPop=function(){try{utbPop('cu');return 'ok'}catch(e){return 'ERR '+e.message}};window.__cu=function(){try{const u=find(sel);return u?{lay:u.lay,gc:u.gc,layH:u.layH,w:u.w,h:u.h}:null}catch(e){return {err:String(e)}}};window.__cuSet=function(lay,gc,layH){try{const u=find(sel);if(!u)return 'nouser';u.lay=lay||u.lay;if(gc)u.gc=gc;u.layH=layH||null;save();refresh();return {lay:u.lay,gc:u.gc,layH:u.layH}}catch(e){return 'ERR '+e.message}};window.__sz=function(id){try{if(id)sel=id;utbPop('sz');return 'ok'}catch(e){return 'ERR '+e.message}};window.__sizes=function(k){try{var g=SIZES[sizeGroup(k)];return {g:sizeGroup(k),n:g.n,w:g.w,d:g.d,h:g.h,def:sizeDef(k)}}catch(e){return {err:String(e)}}};
window.__groove=function(){try{return grooveSplit(cutRows())}catch(e){return {err:String(e)}}};window.__conns=function(){try{var t=0,a=[];S.units.forEach(function(u){var k=connCount(u);t+=k.cn3;a.push(k.cn3)});return {total:t,per:a}}catch(e){return {err:String(e)}}};
window.__cam=function(r,th,ph,ty){try{if(r)orb.r=r;if(th!=null)orb.th=th;if(ph!=null)orb.ph=ph;if(ty!=null)orb.ty=ty;render3();return 'r='+orb.r.toFixed(2)+' th='+orb.th.toFixed(2)+' ph='+orb.ph.toFixed(2)}catch(e){return 'ERR '+e.message}};window.__tex=function(){try{const t=woodTex('#B98A5A');return t.image.toDataURL('image/png')}catch(e){return 'ERR '+e.message}};
window.__go=function(n){try{go(n)}catch(e){return 'ERR '+e.message}try{setPanel(true)}catch(e){}return 'step='+step};
window.__setW=function(id,w){try{var u=S.units.filter(function(z){return String(z.id)===String(id)})[0];if(!u)return 'no';u.w=w;save();refresh();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__cs=function(){var n=0;try{unitsG.traverse(function(o){if(o.userData&&o.userData.cs)n++})}catch(e){return 'ERR '+e.message}return n};
window.__move=function(id,x,y){try{var u=S.units.filter(function(z){return String(z.id)===String(id)})[0];if(!u)return 'no';u.x=x;u.y=y;save();refresh();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__dump=function(){try{return JSON.stringify({room:S.room,units:S.units.map(function(u){return {id:u.id,kind:u.kind,w:u.w,d:u.d,h:u.h,x:u.x,y:u.y,rot:u.rot||0,wall:u.wall,mrg:u.mrg?1:0,hid:u.hid||0}})})}catch(e){return 'ERR '+e.message}};
window.__warn=function(){try{return warnList()}catch(e){return 'ERR '+e.message}};
window.__warnM=function(){try{return JSON.stringify(mergeWarn(warnList()))}catch(e){return 'ERR '+e.message}};
window.__showWarn=function(){try{showWarn();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__showDrill=function(){try{showDrill();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__showCut=function(){try{showCut();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__drillDXF=function(){try{return drillDXF()}catch(e){return 'ERR '+e.message}};
window.__drillCSV=function(){try{return drillCSV()}catch(e){return 'ERR '+e.message}};
window.__drill=function(){try{return drillPanels()}catch(e){return 'ERR '+e.message}};
window.__dxf=function(){try{return cutDXF(cutRows())}catch(e){return 'ERR '+e.message}};
function cutCSV(rows){
 const NL='\r\n';let out='part,category,length (cm),width (cm),count,material,color code,colour group,colour status'+NL;
 let mProf=0,nProf=0,mPanel=0,mMetal=0,mTop=0;
 rows.forEach(function(r){
  const meta=cutMeta(r.n);const prof=(meta.cat==='قطاع');
  const L=Math.round(r.l),W=prof?0:Math.round(r.w),Q=r.q;
  const Lcm=cmOf(r.l),Wcm=cmOf(r.w);
  const col=(r.cs&&r.cs.join(' / '))||(r.fs&&r.fs[0])||'';
  const nm=PART_AR[r.n]||t(r.n);
  out+='"'+nm+'","'+meta.cat+'",'+Lcm+','+Wcm+','+Q+',"'+meta.mat+'","'+col+'","'+(r.cg||'')+'","'+ctrOf(col.split(' / ')[0])+'"'+NL;
  const m2=(L/1000)*(W/1000)*Q;
  if(prof){mProf+=(L/1000)*Q;nProf+=Q}
  else if(meta.cat==='رخام')mTop+=m2;
  else if(meta.cat==='صاج')mMetal+=m2;
  else mPanel+=m2;
 });
 let waste=0;try{waste=Math.round(cutSheetCount(rows).w*100)}catch(e){}
 out+=NL;
 out+='طول القطاعات (سم),'+Math.round(mProf*100)+NL;
 out+='عدد قطع القطاعات,'+nProf+NL;
 out+='عدد البارات (٦ م),'+Math.ceil(mProf/6)+NL;
 out+='نسبة الهالك %,'+waste+NL;
 out+='سم² الألواح,'+Math.round(mPanel*10000)+NL;
 out+='سم² الصاج,'+Math.round(mMetal*10000)+NL;
 out+='سم² الأسطح,'+Math.round(mTop*10000)+NL;
 return out;
}
/* دالة واحدة تفصل الألواح عن البارات، وكل الأرقام بتطلع منها */
function cutSplit(rows){
 const P=[],R=[];
 rows.forEach(function(r){const m=cutMeta(r.n);(m.cat==='قطاع'?R:P).push(r)});
 return {panels:P,profs:R};
}
function barsByFinish(rows){
 const g={};const ks=[];
 rows.forEach(function(r){const k=(r.fs&&r.fs[0])||'-';(g[k]=g[k]||[]).push(r);if(ks.indexOf(k)<0)ks.push(k)});
 return {ks:ks,groups:g};
}
function packBars(rows){
 const by=barsByFinish(rows),bars=[];
 by.ks.forEach(function(k){
  const pieces=[];
  by.groups[k].forEach(function(r){for(let i=0;i<Math.max(1,r.q|0);i++)pieces.push({l:r.l,w:r.w,n:r.n,fs:k})});
  pieces.sort(function(a,b){return b.l-a.l});
  let cur=null,used=0;
  pieces.forEach(function(p){
   const L=Math.min(p.l,6000);
   if(!cur||used+L>6000){cur={items:[],used:0,fs:k};bars.push(cur);used=0}
   cur.items.push({l:p.l,w:p.w,n:p.n,x:used});cur.used+=L;used+=L+6;
  });
 });
 return bars.filter(function(b){return b.items.length});
}
function barsPerFinish(rows){
 const pk=packBars(rows),o={},len={};
 pk.forEach(function(b){o[b.fs]=(o[b.fs]||0)+1});
 rows.forEach(function(r){const k=(r.fs&&r.fs[0])||'-';len[k]=(len[k]||0)+(r.l/10)*r.q});
 return {count:o,len:len,total:pk.length};
}
function cutSheetCount(rows){
 var sp=cutSplit(rows);var pr=sp.panels;
 var SWm=2.44*1.22,a=0;pr.forEach(function(r){a+=r.l*r.w*r.q/1e6});
 var w=(S.waste==null?0.15:+S.waste);
 var pack=packSheets(pr).length;
 var bars=packBars(sp.profs);
 return {need:Math.max(pack,Math.ceil(a*(1+w)/SWm)),pack:pack,area:a,sw:SWm,w:w,bars:bars.length,barsLen:sp.profs.reduce(function(t,r){return t+r.l*r.q},0),profs:sp.profs.length,panels:pr.length};
}
function showSheets(){
 var rows=cutRows(),shs=packSheets(rows),cs=cutSheetCount(rows);
 var h='<div class="shwrap">';
 shs.forEach(function(sh,i){h+='<div class="shc"><div class="sht">لوح '+(i+1)+' · هالك '+(sheetWaste(sh)*100).toFixed(1)+'٪</div>'+svgSheet(sh)+'</div>'});
 for(var k=shs.length;k<cs.need;k++){h+='<div class="shc"><div class="sht">لوح '+(k+1)+' · احتياطي</div><div style="width:320px;height:160px;background:#f7f4ea;border:1px dashed #c9c2ab;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#8a7f5e;font-size:12px">فاضي (هامش هالك)</div></div>'}
 h+='</div>';
 var tot=cs.pack?Math.max(0,1-(cs.area/(cs.pack*cs.sw))):0;
 modal(head('التقسيمة · '+cs.need+' لوح · هالك التقطيع '+(tot*100).toFixed(1)+'٪')+'<p style="font-size:12px;color:#555;margin:0 0 8px">الخطوط البرتقالية المتقطعة = اتجاه العرق (مهم للضلف والوشوش). اللوح 2.44 × 1.22 م. القطع مرتبة من الكبير للصغير، والتدوير ٩٠ درجة مسموح لما مفيش اتجاه عرق.</p>'+h,[{t:t('print'),f:printM},{t:'رجوع',f:function(){showCut()}},{t:t('close'),f:closeM}]);
}
/* DXF (R12 ASCII) of the cut list: panels nested on 2440x1220 sheets, profiles on 6000 mm bars */
function cutDXF(rows){
 const SW=2440,SH=1220,M=10,G=6;
 const ents=[];const layers=['SHEET','CUT','PROFILE','LABEL'];
 const line=(l,x1,y1,x2,y2)=>{ents.push('0','LINE','8',l,'10',x1.toFixed(1),'20',y1.toFixed(1),'30','0.0','11',x2.toFixed(1),'21',y2.toFixed(1),'31','0.0')};
 const rect=(l,x,y,w,h)=>{line(l,x,y,x+w,y);line(l,x+w,y,x+w,y+h);line(l,x+w,y+h,x,y+h);line(l,x,y+h,x,y)};
 const txt=(l,x,y,s,h)=>{ents.push('0','TEXT','8',l,'10',x.toFixed(1),'20',y.toFixed(1),'30','0.0','40',(h||26).toFixed(1),'1',String(s).replace(/[\r\n]+/g,' '))};
 const code=n=>String(n||'').replace(/^p/,'').toUpperCase();
 const panels=[],profs=[];
 rows.forEach(r=>{const meta=cutMeta(r.n);const q=Math.max(1,r.q|0);
  for(let i=0;i<q;i++){if(meta.cat==='قطاع')profs.push({l:r.l,w:r.w,nm:code(r.n)});else panels.push({l:r.l,w:r.w,nm:code(r.n)})}});
 const _sp=cutSplit(rows);
 const _sheets=packSheets(_sp.panels), _bars=packBars(_sp.profs);
 const no=_sheets.length;
 _sheets.forEach((sh,si)=>{const ox=si*(SW+160);rect('SHEET',ox,0,SW,SH);txt('SHEET',ox+24,SH-52,'SHEET '+(si+1)+' of '+no+'  2440 x 1220 mm',44);
  sh.items.forEach(it=>{rect('CUT',ox+it.x,it.y,it.l,it.w);txt('LABEL',ox+it.x+10,it.y+12,code(it.n)+' '+it.l+'x'+it.w,24)})});
 const yb=-260;
 _bars.forEach((ba,bi)=>{const by=yb-bi*140;rect('PROFILE',0,by,6000,80);txt('LABEL',10,by+96,'BAR '+(bi+1)+' of '+_bars.length+'  6000 mm',40);
  ba.items.forEach(it=>{const L=Math.min(it.l,6000);rect('PROFILE',it.x,by,L,80);txt('LABEL',it.x+8,by+30,code(it.n)+' '+it.l,24)})});
 let hdr='0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n9\n$EXTMIN\n10\n0.0\n20\n'+yb+'\n30\n0.0\n9\n$EXTMAX\n10\n'+(no*(SW+160))+'\n20\n'+SH+'\n30\n0.0\n0\nENDSEC\n';
 let tab='0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n'+layers.length+'\n';
 layers.forEach((l,i)=>{tab+='0\nLAYER\n2\n'+l+'\n70\n0\n62\n'+(i===0?8:(i===2?1:7))+'\n6\nCONTINUOUS\n'});
 tab+='0\nENDTAB\n0\nENDSEC\n';
 return hdr+tab+'0\nSECTION\n2\nENTITIES\n'+ents.join('\n')+'\n0\nENDSEC\n0\nEOF\n';
}


/* ---------- خطة القص: كل لوح وكل بار مرسومين بمقياس ---------- */
function nestData(rows){
 const SW=2440,SH=1220;
 const sp=cutSplit(rows);
 const shs=packSheets(sp.panels);
 const sheets=shs.map(function(sh){return {items:sh.items.map(function(it){return {x:it.x,y:it.y,w:it.l,h:it.w,nm:it.n,l:it.l,wd:it.w}}),used:sh.items.reduce(function(a,it){return a+it.l*it.w},0)}});
 const bars=packBars(sp.profs);
 const _csc=cutSheetCount(rows);
 return {sheets:sheets,SW:SW,SH:SH,bars:bars,need:_csc.need,panels:sp.panels.reduce(function(a,r){return a+Math.max(1,r.q|0)},0),profs:sp.profs.reduce(function(a,r){return a+Math.max(1,r.q|0)},0)};
}
function nestPages(){
 const rows=cutRows();const d=nestData(rows);
 const W=1240,PAD=24,sc=1120/d.SW,shH=Math.round(d.SH*sc),barW=1120,barSc=barW/6000,barH=44;
 const totalA=d.sheets.length*d.SW*d.SH,usedA=d.sheets.reduce(function(a,sh){return a+sh.used},0);
 const wst=totalA?Math.max(0,1-usedA/totalA):0;
 const F='Tahoma,Arial';
 const mk=function(H){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);x.direction='rtl';x.textBaseline='middle';return {c:c,x:x}};
 const hd=function(x,title,sub,pg,tot){
  x.fillStyle='#f5c21b';x.fillRect(0,0,W,64);
  x.textAlign='right';x.fillStyle='#15130f';x.font='800 22px '+F;x.fillText(title,W-PAD,32);
  x.font='700 12px '+F;x.fillText(sub,W-PAD,52);
  if(tot){x.textAlign='left';x.fillText(pg+' / '+tot,PAD,32)}
 };
 const pages=[];
 const PER=3,BP=10;
 const sheetPages=Math.ceil(d.sheets.length/PER),barPages=Math.ceil(d.bars.length/BP);
 const tot=sheetPages+barPages;
 let pn=0;
 for(let i=0;i<d.sheets.length;i+=PER){
  const grp=d.sheets.slice(i,i+PER);pn++;
  const H=PAD+64+grp.length*(26+shH+16);
  const o=mk(H);
  hd(o.x,'خطة القص — الألواح',d.sheets.length+' لوح رص ٢٤٤×١٢٢ سم · '+d.panels+' قطعة · هالك '+(wst*100).toFixed(1)+'٪ · للشراء '+(d.need||d.sheets.length)+' لوح',pn,tot);
  let y=64+18;
  grp.forEach(function(sh,gi){
   const si=i+gi,sw=1-sh.used/(d.SW*d.SH);
   o.x.textAlign='right';o.x.fillStyle='#15130f';o.x.font='800 14px '+F;
   o.x.fillText('لوح '+(si+1)+' · '+sh.items.length+' قطعة · هالك '+(sw*100).toFixed(0)+'٪',W-PAD,y+9);
   const ox=W-PAD-1120,oy=y+20;
   o.x.fillStyle='#f4f1e8';o.x.fillRect(ox,oy,1120,shH);
   o.x.strokeStyle='#15130f';o.x.lineWidth=2;o.x.strokeRect(ox,oy,1120,shH);
   sh.items.forEach(function(it){
    const px=ox+it.x*sc,py=oy+it.y*sc,pw=it.w*sc,ph=it.h*sc;
    o.x.fillStyle='#fffdf4';o.x.fillRect(px,py,pw,ph);
    o.x.strokeStyle='#8a8577';o.x.lineWidth=1;o.x.strokeRect(px,py,pw,ph);
    if(pw>40&&ph>18){
     const fs=Math.max(11,Math.min(30,Math.round(pw/6.2),Math.round(ph/2.6)));
     o.x.fillStyle='#15130f';o.x.font='800 '+fs+'px '+F;o.x.textAlign='center';o.x.direction='rtl';
     o.x.fillText(String(t(it.nm)||it.nm).slice(0,18),px+pw/2,py+ph/2-fs*0.55);
     o.x.fillStyle='#5a5449';o.x.font='700 '+Math.round(fs*0.88)+'px '+F;o.x.direction='ltr';
     o.x.fillText(cmOf(it.l)+'×'+cmOf(it.wd),px+pw/2,py+ph/2+fs*0.55);
     o.x.direction='rtl';
    }
   });
   y=oy+shH+16;
  });
  pages.push(o.c.toDataURL('image/png'));
 }
 for(let i=0;i<d.bars.length;i+=BP){
  const grp=d.bars.slice(i,i+BP);pn++;
  const H=PAD+70+grp.length*(barH+26);
  const o=mk(H);
  hd(o.x,'خطة القص — بارات القطاع','بار ٦٠٠ سم · '+d.profs+' قطعة قطاع',pn,tot);
  let y=64+18;
  grp.forEach(function(ba,gi){
   const ox=W-PAD-barW,bw=1-ba.used/6000;
   o.x.fillStyle='#f4f1e8';o.x.fillRect(ox,y,barW,barH);
   o.x.strokeStyle='#15130f';o.x.lineWidth=1.5;o.x.strokeRect(ox,y,barW,barH);
   ba.items.forEach(function(it){
    const px=ox+it.x*barSc,pw=it.l*barSc;
    o.x.fillStyle='#fffdf4';o.x.fillRect(px,y,pw,barH);
    o.x.strokeStyle='#8a8577';o.x.lineWidth=1;o.x.strokeRect(px,y,pw,barH);
    if(pw>26){const f2=Math.max(10,Math.min(20,Math.round(pw/4)));o.x.fillStyle='#15130f';o.x.font='800 '+f2+'px '+F;o.x.textAlign='center';o.x.direction='ltr';o.x.fillText(cmOf(it.l),px+pw/2,y+barH/2);o.x.direction='rtl'}
   });
   o.x.textAlign='right';o.x.fillStyle='#6b6455';o.x.font='800 11px '+F;
   o.x.fillText('بار '+(i+gi+1)+' · '+ba.items.length+' قطعة · هالك '+(bw*100).toFixed(0)+'٪',ox+barW,y-9);
   y+=barH+26;
  });
  pages.push(o.c.toDataURL('image/png'));
 }
 return pages;
}
function nestCanvas(){try{const p=nestPages();return p.length?p[0]:''}catch(e){return ''}}
window.__nestData=function(){try{const d=nestData(cutRows());return JSON.stringify({sheets:d.sheets.length,bars:d.bars.length,panels:d.panels,profs:d.profs,sheetPieces:d.sheets.map(function(s){return s.items.length}),waste:d.sheets.map(function(s){return +(1-s.used/(d.SW*d.SH)).toFixed(3)})})}catch(e){return 'ERR '+e.message}};
window.__nestCanvas=function(){try{const p=nestPages();return 'pages '+p.length+' first '+p[0].length}catch(e){return 'ERR '+e.message}};

/* ---------- تصميم: تحذيرات التعارض والممرات ---------- */
function freePlaceBox(x0,y0,w,d){
 const SK={window:1,door:1,hood:1};
 return !(S.units||[]).some(function(u){
  if(!u||SK[u.kind])return false;
  const b=uBox(u);
  const ox=Math.min(b.x1,x0+w)-Math.max(b.x0,x0),oy=Math.min(b.y1,y0+d)-Math.max(b.y0,y0);
  return ox>1&&oy>1;
 });
}
function uBox(u){const f=foot(u);return {x0:f.x0,x1:f.x1,y0:f.y0,y1:f.y1}}
function uNorm(u){const r=((u.rot||0)%360)*Math.PI/180;return {x:Math.sin(r),y:Math.cos(r)}}
function rayHit(px,py,nx,ny,b){
 let t0=-1e9,t1=1e9;
 if(Math.abs(nx)<1e-6){if(px<b.x0||px>b.x1)return null}
 else{let ta=(b.x0-px)/nx,tb=(b.x1-px)/nx;if(ta>tb){const s2=ta;ta=tb;tb=s2}t0=Math.max(t0,ta);t1=Math.min(t1,tb)}
 if(Math.abs(ny)<1e-6){if(py<b.y0||py>b.y1)return null}
 else{let ta=(b.y0-py)/ny,tb=(b.y1-py)/ny;if(ta>tb){const s2=ta;ta=tb;tb=s2}t0=Math.max(t0,ta);t1=Math.min(t1,tb)}
 if(t1<t0||t1<0)return null;
 return t0>0?t0:t1;
}
function warnFixDepth(u,need){
 const MIN=40;
 const dNew=Math.max(MIN,Math.round(u.d-need));
 if(dNew>=u.d-2)return null;
 const gain=u.d-dNew;
 return {l:'قلّل عمق الوحدة #'+num(u)+' من '+u.d+' لـ '+dNew+' سم (يكسب '+gain+' سم)',f:function(){
  snap();const n=uNorm(u),dd=u.d-dNew;u.d=dNew;u.x-=n.x*dd/2;u.y-=n.y*dd/2;save();refresh();
 }};
}
function warnFixShift(u,dx,dy){
 const b=uBox(u);
 if(b.x0+dx<-1||b.y0+dy<-1||b.x1+dx>S.room.w+1||b.y1+dy>S.room.d+1)return null;
 const dir=dx?(dx>0?'يمين':'يسار'):(dy>0?'لقدام':'لورا');
 return {l:'حرّك الوحدة #'+num(u)+' '+Math.abs(dx||dy)+' سم '+dir,f:function(){snap();u.x+=dx;u.y+=dy;save();refresh()}};
}
function warnFixDel(u){
 return {l:'شيل الوحدة #'+num(u),f:function(){snap();S.units=S.units.filter(function(z){return z!==u});if(String(sel)===String(u.id))sel=0;save();refresh()}};
}
function warnList(){
 const out=[];if(!S||!S.units)return out;
 const SKIP={window:1,door:1,hood:1};
 const U=S.units.filter(function(u){return u&&!u.hid&&!SKIP[u.kind]});
 const R={w:S.room.w,d:S.room.d};
 let cfg=null;try{cfg=mkCfg()}catch(e){cfg=null}
 const vy=function(u){const y0=u.e||0;return {y0:y0,y1:y0+u.h}};
 U.forEach(function(u){
  const b=uBox(u);
  if(b.x0<-1||b.y0<-1||b.x1>R.w+1||b.y1>R.d+1){
   const fx=[];
   let dx=0,dy=0;
   if(b.x0<-1)dx=Math.ceil(-b.x0)+2;else if(b.x1>R.w+1)dx=-Math.ceil(b.x1-R.w)-2;
   if(b.y0<-1)dy=Math.ceil(-b.y0)+2;else if(b.y1>R.d+1)dy=-Math.ceil(b.y1-R.d)-2;
   const f1=warnFixShift(u,dx,dy);if(f1)fx.push(f1);
   if(u.w>R.w){const w2=Math.max(30,R.w-4);fx.push({l:'صغّر عرضها لـ '+w2+' سم',f:function(){snap();u.w=w2;save();refresh()}})}
   out.push({lvl:'err',t:'الوحدة #'+num(u)+' خارجة عن حدود الغرفة',fixes:fx});
  }
 });
 for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){
  const a=uBox(U[i]),b=uBox(U[j]);
  const ox=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),oy=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);
  const va=vy(U[i]),vb=vy(U[j]),vov=Math.min(va.y1,vb.y1)-Math.max(va.y0,vb.y0);
  if(ox>2&&oy>2&&vov>2){
   const fx=[];
   const need=Math.round(Math.min(ox,oy))+2;
   const fx1=warnFixShift(U[j],ox<=oy?need:0,ox<=oy?0:need);if(fx1)fx.push(fx1);
   const fx2=warnFixShift(U[j],ox<=oy?-need:0,ox<=oy?0:-need);if(fx2)fx.push(fx2);
   fx.push(warnFixDel(U[j]));
   out.push({lvl:'err',t:'الوحدة #'+num(U[i])+' والوحدة #'+num(U[j])+' فوق بعض ('+Math.round(ox)+'×'+Math.round(oy)+' سم)',fixes:fx});
  }
 }
 U.forEach(function(u){
  if(u.kind==='appliance')return;
  try{if(LAYER(u.kind)==='w')return}catch(e){}
  const n=uNorm(u),b=uBox(u);
  const px=(b.x0+b.x1)/2+n.x*(u.d/2),py=(b.y0+b.y1)/2+n.y*(u.d/2);
  let best=1e9,obs=null;
  const rw=[];
  if(n.x>1e-6)rw.push((R.w-px)/n.x);else if(n.x<-1e-6)rw.push((0-px)/n.x);
  if(n.y>1e-6)rw.push((R.d-py)/n.y);else if(n.y<-1e-6)rw.push((0-py)/n.y);
  rw.forEach(function(t){if(t>0&&t<best)best=t});
  U.forEach(function(o){
   if(o===u)return;
   try{if(LAYER(o.kind)==='w')return}catch(e){}
   const vo=vy(o);
   if(vo.y0>90||vo.y1<10)return;
   const t=rayHit(px,py,n.x,n.y,uBox(o));
   if(t!=null&&t>0&&t<best){best=t;obs=o}
  });
  const dcm=Math.round(best);
  const hasDoors=!(u.kind==='fridge'||u.kind==='micro');
  if(hasDoors&&best<90){
   const need=90-dcm,fx=[];
   const f1=warnFixDepth(u,need);if(f1)fx.push(f1);
   if(obs){const f2=warnFixDepth(obs,need);if(f2)fx.push(f2);fx.push(warnFixDel(obs))}
   const t2=(best<60?'قدام الوحدة #'+num(u)+' مسافة '+dcm+' سم بس، الضلفة مش هتفتح':'الممر قدام الوحدة #'+num(u)+' '+dcm+' سم، أقل من ٩٠ سم');
   out.push({lvl:(best<60?'err':'warn'),t:t2,fixes:fx});
  }
  if(cfg&&hasDoors&&u.doors){
   const dw=Math.round(u.w/(u.doors||1));
   if(dw>cfg.maxw){
    const nd=Math.min(4,Math.max(2,Math.ceil(u.w/cfg.maxw)));
    const fx=[{l:'اقسمها '+nd+' ضلف',f:function(){snap();u.doors=nd;save();refresh()}},
              {l:'قلّل العرض لـ '+(cfg.maxw*(u.doors||1))+' سم',f:function(){snap();u.w=cfg.maxw*(u.doors||1);save();refresh()}}];
    out.push({lvl:'warn',t:'عرض ضلفة الوحدة #'+num(u)+' '+dw+' سم، أكبر من الحد ('+cfg.maxw+' سم)',fixes:fx});
   }
  }
 });
 try{out.push.apply(out,stdWarns())}catch(e){}
 /* --- ضلفتين قدام بعض على حيطتين متقابلتين (معيار مقترح ٩٠ سم) --- */
 try{
  for(let _i=0;_i<U.length;_i++)for(let _j=_i+1;_j<U.length;_j++){
   const _a=U[_i],_b=U[_j];
   if(!_a||!_b)continue;
   let _wa=null,_wb=null;try{_wa=wallOf(_a);_wb=wallOf(_b)}catch(e){continue}
   const _opp=((_wa==='A'&&_wb==='B')||(_wa==='B'&&_wb==='A')||(_wa==='C'&&_wb==='D')||(_wa==='D'&&_wb==='C'));
   if(!_opp)continue;
   const _ba=uBox(_a),_bb=uBox(_b);
   const _horiz=(_wa==='A'||_wa==='B');
   const _ov=_horiz?(Math.min(_ba.x1,_bb.x1)-Math.max(_ba.x0,_bb.x0)):(Math.min(_ba.y1,_bb.y1)-Math.max(_ba.y0,_bb.y0));
   if(_ov<=2)continue;
   const _gap=_horiz?Math.min(Math.abs(_ba.y0-_bb.y1),Math.abs(_bb.y0-_ba.y1)):Math.min(Math.abs(_ba.x0-_bb.x1),Math.abs(_bb.x0-_ba.x1));
   if(_gap>=90)continue;
   const _spanOf=function(u2,wl){return (wl==='A'||wl==='B')?u2.w:u2.d};
   const _ivOf=function(u2,wl){const cc=(wl==='A'||wl==='B')?u2.x:u2.y,ss=_spanOf(u2,wl);return [cc-ss/2,cc+ss/2]};
   const _wallLen=(_wb==='A'||_wb==='B')?S.room.w:S.room.d;
   const _spanB=_spanOf(_b,_wb);
   const _opps=U.filter(function(x){return x!==_b&&wallOf(x)===_wa});
   const _cur=along(_b);
   let _best=null;
   for(let _p=0;_p<=Math.max(0,_wallLen-_spanB);_p+=5){
     const _i0=_p,_i1=_p+_spanB;let _ok=true;
     for(let _k=0;_k<_opps.length;_k++){const _v=_ivOf(_opps[_k],_wa);if(Math.min(_i1,_v[1])-Math.max(_i0,_v[0])>2){_ok=false;break}}
     if(_ok){if(_best===null||Math.abs(_p-_cur)<Math.abs(_best-_cur))_best=_p}
   }
   const fx=[];
   if(_best!==null&&Math.abs(_best-_cur)>=1){
     fx.push({l:'زحزح #'+num(_b)+' '+Math.round(Math.abs(_best-_cur))+' سم على الحيطة (مكان فاضي)',f:function(){snap();try{setAlong(_b,_wb,_best)}catch(e){};try{save()}catch(e){};try{refresh()}catch(e){}}});
   }
   let _needD=null;
   try{const _d0=_b.d;
    for(let _nd=Math.round(_b.d)-1;_nd>=40;_nd--){
      _b.d=_nd;const _bx=uBox(_b);
      const _g2=_horiz?Math.min(Math.abs(_ba.y0-_bx.y1),Math.abs(_bx.y0-_ba.y1)):Math.min(Math.abs(_ba.x0-_bx.x1),Math.abs(_bx.x0-_ba.x1));
      if(_g2>=90){_needD=_nd;break}
    }
    _b.d=_d0;
   }catch(e){_needD=null}
   if(_needD!==null&&_needD<_b.d){
     fx.push({l:'قلّل عمق #'+num(_b)+' من '+Math.round(_b.d)+' لـ '+_needD+' سم (يكسب '+Math.round(_b.d-_needD)+' سم)',f:function(){snap();try{_b.d=_needD}catch(e){};try{save()}catch(e){};try{refresh()}catch(e){}}});
   }
   out.push({lvl:'warn',t:'الوحدة #'+num(_a)+' والوحدة #'+num(_b)+' ضلفهم قدام بعض والمسافة '+Math.round(_gap)+' سم (المطلوب ٩٠ سم على الأقل)',fixes:fx});
  }
 }catch(e){}
 /* --- مداخل المياه والكهرباء والصرف مقابل الوحدات (معيار الورشة المقترح ٦٠ سم) --- */
 try{
  const PT=S.pts||{};
  const ptXY=function(p){const R2=S.room,pos=Math.max(0,Math.min((p.wall==='A'||p.wall==='B')?R2.w:R2.d,+p.pos||0));
   if(p.wall==='A')return {x:pos,y:0};if(p.wall==='B')return {x:pos,y:R2.d};if(p.wall==='C')return {x:0,y:pos};return {x:R2.w,y:pos}};
  const need=[['water',['sink'],'الحوض','مدخل المياه'],['drain',['sink'],'الحوض','مدخل الصرف'],['elec',['hob','oven'],'البوتاجاز','مدخل الكهرباء']];
  need.forEach(function(row){
   const p=PT[row[0]];if(!p||!p.wall)return;
   const cand=U.filter(function(u){const k=String(u.kind||'').toLowerCase();return row[1].some(function(a){return k.indexOf(a)>=0})});
   if(!cand.length)return;
   const P2=ptXY(p);
   let bestU=null,bestD=1e9;
   cand.forEach(function(u){const b=uBox(u);const d2=Math.hypot((b.x0+b.x1)/2-P2.x,(b.y0+b.y1)/2-P2.y);if(d2<bestD){bestD=d2;bestU=u}});
   if(bestU&&bestD>60){
    const fx=[{l:'حرّك '+row[2]+' #'+num(bestU)+' جنب '+row[3],f:function(){snap();try{setAlong(bestU,p.wall,Math.max(0,(+p.pos||0)-bestU.w/2))}catch(e){};try{save()}catch(e){};try{refresh()}catch(e){};}}];
    out.push({lvl:(S.strict?'err':'warn'),t:(S.strict?'ممنوع: ':'')+row[3]+' بعيد عن '+row[2]+' #'+num(bestU)+' بـ '+Math.round(bestD)+' سم (المعيار المقترح ٦٠ سم)',fixes:fx});
   }
  });
 }catch(e){}

 return out;
}
let _WARN=[];
/* ---------- طبقة المقاسات القياسية للمطابخ ---------- */
const STD={
 baseH:[85,90], baseD:[55,65], baseDdef:60,
 wallD:[30,35], wallH:[60,70,90], wallDdef:32,
 widths:[30,40,45,50,60,80,90,120],
 gap:[50,65], gapHob:[65,75],
 aisle:90, aisleGood:120,
 plinth:10, topOver:2, sinkEdge:5, hobWall:15
};
/* ===== مكتبة المقاسات الستاندرد (أيمن ١١:٣١) =====
   جدول واحد سهل الزيادة: كل مجموعة بقايمة العرض/العمق/الارتفاع بالسنتيمتر،
   والترتيب من الأكثر استخدامًا في الورش للأقل، وأول رقم هو الافتراضي. */
const SIZES={
 base:  {n:'قواعد',   w:[60,80,90,50,45,40,120,30], d:[60,55,62],   h:[85,90]},
 drawer:{n:'أدراج',   w:[60,80,45,90,50,40],         d:[60,55],      h:[85,90]},
 sink:  {n:'حوض',     w:[80,90,60,120,50],           d:[60,55],      h:[85,90]},
 hob:   {n:'بوتاجاز', w:[60,90,80,120],              d:[60,55],      h:[85,90]},
 corner:{n:'زاوية',   w:[90,80,60],                  d:[60,55],      h:[85,90]},
 wall:  {n:'معلقة',   w:[60,80,90,50,45,120,40],     d:[32,35,30],   h:[70,90,60]},
 tall:  {n:'أبراج',   w:[60,80,50,90],               d:[60,55],      h:[210,200,220]},
 fridge:{n:'ثلاجة',   w:[70,80,90,60],               d:[65,62,60],   h:[180,185,190]},
 island:{n:'جزيرة',   w:[120,90,150,80],             d:[60,90],      h:[85,90]}
};
function sizeGroup(kind){
 const k=String(kind||'');
 if(k==='drawer')return'drawer';
 if(k==='sink')return'sink';
 if(k==='hob')return'hob';
 if(k==='corner')return'corner';
 if(k==='fridge'||k==='fridge2'||k==='fr')return'fridge';
 if(k==='island')return'island';
 if(k==='tall'||k==='oven')return'tall';
 let L='b';try{L=LAYER(k)}catch(e){}
 if(L==='w')return'wall';
 if(L==='t')return'tall';
 return'base';
}
function sizeDef(kind){const g=SIZES[sizeGroup(kind)]||SIZES.base;return {w:g.w[0],d:g.d[0],h:g.h[0],name:g.n}}
function stdNearest(v,arr){let b=arr[0],d=1e9;arr.forEach(function(x){const dd=Math.abs(x-v);if(dd<d){d=dd;b=x}});return b}
function stdWarns(){
 const out=[];if(!S||!S.units)return out;
 const SKIP={window:1,door:1,hood:1,appliance:1};
 const U=S.units.filter(function(u){return u&&!u.hid&&!u.dr&&!SKIP[u.kind]});
 const lv=function(u){try{return LAYER(u.kind)}catch(e){return 'b'}};
 const isB=function(u){try{return BASEISH(u.kind)&&u.kind!=='island'}catch(e){return false}};
 U.forEach(function(u){
  const L=isB(u)?'b':(lv(u)==='w'?'w':'x');
  if(STD.widths.indexOf(Math.round(u.w))<0){
   const nw=stdNearest(u.w,STD.widths);
   out.push({lvl:'warn',t:'عرض الوحدة #'+num(u)+' '+u.w+' سم مش من المقاسات القياسية (٣٠/٤٠/٤٥/٥٠/٦٠/٨٠/٩٠/١٢٠)',
    fixes:[{l:'اضبطه على '+nw+' سم',f:function(){snap();u.w=nw;save();refresh()}}]});
  }
  if(u.kind==='sink'){
   const minW=50+2*STD.sinkEdge;
   if(u.w<minW){
    out.push({lvl:'warn',t:'وحدة الحوض #'+num(u)+' عرضها '+u.w+' سم. الحوض ٥٠ سم ومحتاج '+minW+' سم عشان يسيب ٥ سم من كل ناحية',
     fixes:[{l:'خليها '+minW+' سم',f:function(){snap();u.w=minW;save();refresh()}}]});
   }
  }
  if(u.kind==='hob'){
   const wl=wallOf(u),a0=along(u),a1=a0+u.w;
   let Lw=0;try{Lw=wallLen(wl)||0}catch(e){}
   if(!Lw)Lw=(wl==='A'||wl==='B')?S.room.w:S.room.d;
   let leftFree=a0,rightFree=Lw-a1;
   S.units.forEach(function(o){
    if(o===u||o.hid)return;if(wallOf(o)!==wl)return;
    const b0=along(o),b1=b0+o.w;
    if(b1<=a0+1)leftFree=Math.min(leftFree,a0-b1);
    if(b0>=a1-1)rightFree=Math.min(rightFree,b0-a1);
   });
   const need=STD.hobWall;
   if(leftFree<need||rightFree<need){
    const dl=need-leftFree,dr=need-rightFree,fx=[];
    const mv=function(d){const na=Math.max(0,Math.min(Lw-u.w,a0+d));if(Math.abs(na-a0)<1)return null;return {l:'حرّكه '+Math.round(Math.abs(na-a0))+' سم بعيد عن الحرف',f:function(){snap();setAlong(u,wl,na);save();refresh()}}};
    if(dl>0&&(dr<=0||dl<=dr)){const f1=mv(dl);if(f1)fx.push(f1)}
    if(dr>0&&(dl<=0||dr<dl)){const f1=mv(-dr);if(f1)fx.push(f1)}
    const _f=Math.round(leftFree<need?leftFree:rightFree);
    const side=(_f<=0)?'ملزوق في حرف الحيطة':'قريب من حيطة أو وحدة ('+_f+' سم بس)';
    out.push({lvl:'warn',t:'البوتاجاز #'+num(u)+' '+side+'، والمطلوب '+need+' سم على الأقل',fixes:fx});
   }
  }
  /* مسافة قدام الفرن — مرجع CenturyKitchens ٦٠–٨٠ سم (أيمن ١٠ ديسمبر) */
  if(u.kind==='oven'){
   try{
    const bx=uBox(u),nx=uNorm(u);
    const cx=(bx.x0+bx.x1)/2,cy=(bx.y0+bx.y1)/2;
    const half=Math.abs(nx.x)*(bx.x1-bx.x0)/2+Math.abs(nx.y)*(bx.y1-bx.y0)/2;
    const px=cx+nx.x*(half+0.5),py=cy+nx.y*(half+0.5);
    let best=1e9;
    if(nx.x>0.5)best=Math.min(best,S.room.w-px);
    else if(nx.x<-0.5)best=Math.min(best,px);
    else if(nx.y>0.5)best=Math.min(best,S.room.d-py);
    else if(nx.y<-0.5)best=Math.min(best,py);
    S.units.forEach(function(o){
     if(o===u||o.hid)return;
     const ob=uBox(o);
     const h=rayHit(px,py,nx.x,nx.y,ob);
     if(h!==null&&h>0)best=Math.min(best,h);
    });
    if(isFinite(best)&&best<60){
     const cl=Math.round(best);
     out.push({lvl:'warn',t:'قدام الفرن #'+num(u)+' مسافة '+cl+' سم بس، والمرجع ٦٠–٨٠ سم (CenturyKitchens)',
      fixes:[{l:'شوف اللي قدام الفرن',f:function(){try{focusUnit(u)}catch(e){}}}]});
    }
   }catch(e){}
  }
  if(L==='b'){
   if(u.h<STD.baseH[0]||u.h>STD.baseH[1]){
    const nh=u.h<STD.baseH[0]?STD.baseH[0]:STD.baseH[1];
    out.push({lvl:'warn',t:'ارتفاع الوحدة الأرضية #'+num(u)+' '+u.h+' سم، والقياسي ٨٥–٩٠ سم شامل السطح',
     fixes:[{l:'اضبطه على '+nh+' سم',f:function(){snap();u.h=nh;save();refresh()}}]});
   }
   if(u.d<STD.baseD[0]||u.d>STD.baseD[1]){
    const nd=stdNearest(u.d,[STD.baseD[0],STD.baseDdef,STD.baseD[1]]);
    out.push({lvl:'warn',t:'عمق الوحدة الأرضية #'+num(u)+' '+u.d+' سم، والقياسي ٦٠ سم (٥٥–٦٥ مقبول)',
     fixes:[{l:'اضبطه على '+nd+' سم',f:function(){snap();u.d=nd;save();refresh()}}]});
   }
  }
  if(L==='w'){
   if(u.d<STD.wallD[0]||u.d>STD.wallD[1]){
    const nd=stdNearest(u.d,[STD.wallD[0],STD.wallDdef,STD.wallD[1]]);
    out.push({lvl:'warn',t:'عمق الوحدة العلوية #'+num(u)+' '+u.d+' سم، والقياسي ٣٠–٣٥ سم',
     fixes:[{l:'اضبطه على '+nd+' سم',f:function(){snap();u.d=nd;save();refresh()}}]});
   }
   if(STD.wallH.indexOf(Math.round(u.h))<0){
    const nh=stdNearest(u.h,STD.wallH);
    out.push({lvl:'warn',t:'ارتفاع الوحدة العلوية #'+num(u)+' '+u.h+' سم، والقياسي ٦٠ أو ٧٠ أو ٩٠ سم',
     fixes:[{l:'اضبطه على '+nh+' سم',f:function(){snap();u.h=nh;save();refresh()}}]});
   }
   try{
    const wb=uBox(u);let top=0,over=false,isHob=false;
    U.forEach(function(b2){
     if(!isB(b2))return;
     const bb=uBox(b2);
     const ox=Math.min(wb.x1,bb.x1)-Math.max(wb.x0,bb.x0),oy=Math.min(wb.y1,bb.y1)-Math.max(wb.y0,bb.y0);
     if(ox>2&&oy>2){over=true;top=Math.max(top,(b2.e||0)+b2.h);if(b2.kind==='hob')isHob=true}
    });
    if(over){
     const gap=Math.round((u.e||0)-top);
     const lo=isHob?STD.gapHob[0]:STD.gap[0], hi=isHob?STD.gapHob[1]:STD.gap[1];
     if(gap<lo||gap>hi){
      const target=isHob?Math.round((STD.gapHob[0]+STD.gapHob[1])/2):Math.round((STD.gap[0]+STD.gap[1])/2);
      out.push({lvl:'warn',t:'المسافة بين السطح والوحدة العلوية #'+num(u)+' '+gap+' سم، والمطلوب '+(isHob?'٦٥–٧٥ فوق البوتاجاز':'٥٠–٦٥ سم'),
       fixes:[{l:'خليها '+target+' سم',f:function(){snap();u.e=top+target;save();refresh()}}]});
     }
    }
   }catch(e){}
  }
 });
 return out;
}
function showStandards(){
 const rows=[
  ['ارتفاع الوحدة الأرضية','٨٥–٩٠ سم من الأرض شامل السطح'],
  ['قاعدة (بليزة)','١٠ سم غاطسة'],
  ['عمق الوحدة الأرضية','٦٠ سم (٥٥–٦٢ مقبول)'],
  ['بروز السطح','٢–٣ سم عن الوحدة'],
  ['عمق الوحدة العلوية','٣٠–٣٥ سم'],
  ['ارتفاع الوحدة العلوية','٦٠ / ٧٠ / ٩٠ سم'],
  ['بين السطح والعلوية','٥٠–٦٥ سم، وفوق البوتاجاز ٦٥–٧٥ سم'],
  ['قدام الفرن','٦٠–٨٠ سم (مرجع CenturyKitchens)'],
  ['عرض الوحدة','٣٠ / ٤٠ / ٤٥ / ٥٠ / ٦٠ / ٨٠ / ٩٠ / ١٢٠ سم'],
  ['الممر بين الوحدات','٩٠ سم على الأقل، والمثالي ١٢٠ سم'],
  ['الحوض عن حرف الوحدة','٥ سم على الأقل'],
  ['البوتاجاز عن أي حائط أو وحدة','١٥ سم على الأقل']
 ];
 let r='';
 rows.forEach(function(x){r+='<tr><td style="text-align:right;font-weight:800">'+x[0]+'</td><td>'+x[1]+'</td></tr>'});
 const wl=stdWarns();
 modal(head('المقاسات القياسية للمطابخ')+'<p style="font-size:12px;color:#555;margin:0 0 8px">الأرقام دي هي اللي المصمم بيلتزم بيها. أي وحدة برّاها بتطلع تحذير في شاشة التحذيرات مع زرار تصحيح بضغطة.</p><table class="wide"><tr><th>البند</th><th>المقاس</th></tr>'+r+'</table>'
  +'<p style="font-size:12px;color:#3a352c;margin-top:8px">حالة التصميم الحالي: <b>'+(wl.length?wl.length+' وحدة برّا المعيار':'كله مطابق للمعيار')+'</b></p>',[
  {t:'شاشة التحذيرات',f:function(){try{showWarn()}catch(e){}}},
  {t:t('print'),f:printM},
  {t:t('close'),f:closeM}]);
}
window.__S=function(){try{return JSON.stringify(S)}catch(e){return 'ERR '+e.message}};
window.__setS=function(t){try{S=JSON.parse(t);save();refresh();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__cutRows=function(){try{return JSON.stringify(cutRows())}catch(e){return 'ERR '+e.message}};
window.__std=function(){try{return JSON.stringify(stdWarns())}catch(e){return 'ERR '+e.message}};
window.__showStd=function(){try{showStandards();return 'ok'}catch(e){return 'ERR '+e.message}};

function jumpToUnit(n){
 const u=S.units[n-1];if(!u)return;
 sel=u.id;
 try{go(1)}catch(e){}
 setTimeout(function(){
  try{
   V.user=true;V.s=Math.max(V.s,VS0*1.8);
   const z=size(c2);const vb=vband();
   V.ox=z.w/2-u.x*V.s;
   V.oy=(vb?vb.top+vb.h/2:z.h/2)-u.y*V.s;
   clampV();render2();
  }catch(e){}
  try{renderDock(true)}catch(e){}
 },60);
}
window.__jump=function(n){jumpToUnit(n);return 'ok'};
function mergeWarn(list){
 const norm=function(t2){return String(t2).replace(/#\d+/g,'#').replace(/\d+/g,'N')};
 const map={},out=[];
 list.forEach(function(x){
  const k=norm(x.t);
  const m=/#(\d+)/.exec(x.t);
  if(map[k]){const g=map[k];if(m&&g.us.indexOf(+m[1])<0)g.us.push(+m[1]);g.n++;g.all.push(x);return}
  const g={w:x,us:(m?[+m[1]]:[]),n:1,all:[x]};map[k]=g;out.push(g);
 });
 return out.map(function(g){
  const x=g.w;
  if(g.n<2)return x;
  const extra=g.us.slice(1).map(function(n2){return '#'+n2}).join(' · ');
  return {lvl:x.lvl,t:x.t+(extra?'  ·  وكمان: '+extra:''),fixes:x.fixes,us:g.us,n:g.n};
 });
}
function showWarn(){
 _WARN=mergeWarn(warnList());
 const IC={err:'⛔',warn:'⚠️'};
 let r='';
 if(!_WARN.length)r='<p style="font-size:13px;color:#0a7a3f;font-weight:800">مفيش تحذيرات. المقاسات والممرات سليمة.</p>';
 else _WARN.forEach(function(x,wi){
  r+='<div style="padding:9px 10px;border-radius:11px;margin-bottom:8px;background:'+(x.lvl==='err'?'#fdecec':'#fff7e0')+';border:1px solid '+(x.lvl==='err'?'#f0b4b4':'#e8d69a')+'">'+
   '<div data-jump="'+(x.us&&x.us.length?x.us[0]:(/#(\d+)/.exec(x.t)||[0,0])[1])+'" style="display:flex;gap:8px;align-items:flex-start;cursor:pointer"><span style="font-size:15px">'+IC[x.lvl]+'</span><span style="font-size:12.5px;line-height:1.7">'+x.t+(x.us&&x.us.length?'<span style="display:block;font-size:10.5px;color:#6b6455;margin-top:3px">اضغط هنا تشوف الوحدة في المسقط</span>':'')+'</span></div>';
  if(x.fixes&&x.fixes.length){
   r+='<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:7px">';
   x.fixes.forEach(function(f,fi){
    r+='<button data-fixw="'+wi+'" data-fixi="'+fi+'" style="padding:7px 10px;border-radius:9px;border:1px solid #15130f;background:#15130f;color:#f5c21b;font-size:11.5px;font-weight:800">'+f.l+'</button>';
   });
   r+='</div>';
  }
  r+='</div>';
 });
 const _stg='<div style="display:flex;align-items:center;gap:8px;margin:0 0 9px"><button id="stgBtn" style="padding:9px 12px;border-radius:10px;border:1.5px solid '+(S.strict?'#b00020':'#dcd5c2')+';background:'+(S.strict?'#fdecec':'#f4f1e8')+';font-weight:900;font-size:12px">'+(S.strict?'امنع الحط الغلط: شغال':'امنع الحط الغلط: مقفول')+'</button><span style="font-size:11px;color:#6b6455">'+(S.strict?'البرنامج بيرجّع الوحدة مكانها لو اتحطت غلط':'بيحذّرك بس وبيسيبك تقرر')+'</span></div>';
 modal(head('تحذيرات التصميم')+_stg+r+
  '<p style="font-size:11px;color:#6b6455;line-height:1.9;margin-top:10px">كل تحذير جنبه حل. دوس على الحل وهو بيتنفذ على التصميم على طول، وتقدر ترجع بـ«تراجع».</p>',
  [{t:t('close'),f:closeM}]);
 try{const sb=document.getElementById('stgBtn');if(sb)sb.onclick=function(){S.strict=!S.strict;try{save()}catch(e){};try{closeM()}catch(e){};setTimeout(function(){showWarn()},60)}}catch(e){}
 try{
  document.querySelectorAll('[data-jump]').forEach(function(b2){
   b2.onclick=function(){const n=+b2.dataset.jump;if(!n)return;try{closeM()}catch(e){};setTimeout(function(){jumpToUnit(n)},40)};
  });
 }catch(e){}
 try{
  document.querySelectorAll('[data-fixw]').forEach(function(b){
   b.onclick=function(){
    const wi=+b.dataset.fixw,fi=+b.dataset.fixi;
    const w=_WARN[wi];if(!w||!w.fixes||!w.fixes[fi])return;
    try{w.fixes[fi].f()}catch(e){toast('مش قادر أطبق الحل ده')}
    try{renderDock(true)}catch(e){}
    closeM();
    setTimeout(function(){showWarn()},60);
   };
  });
 }catch(e){}
}
/* ---------- مشغّل الشبابيك والبيبان: نوع + مقاس + ضلف + زجاج + قضيب، ويطلع الرسم والتخصيم (أيمن ٩ ديسمبر) ---------- */
const WD={sys:'jambo2',w:120,h:120,type:'all',glass:'single',handle:'bar',view:'2d',open:0};
function wdList(type){const A=SYS;if(type==='slide')return A.filter(function(x){return /جرار|منزلق/.test(x.ar)});
 if(type==='hinge')return A.filter(function(x){return /مفصلي/.test(x.ar)});return A.slice()}
function wdGlassDef(){return {single:{n:'سنجل ٦ مم',kg:15},dbl:{n:'دبل ٦+١٢+٦',kg:30},temp:{n:'سيكوريت ٨ مم',kg:20}}}
function wdSvg(sy){
 const W=+WD.w||120,H=+WD.h||120,n=sy?sy.n:2;
 const sc=Math.min(300/W,200/H),w=W*sc,h=H*sc,x0=(340-w)/2,y0=26;
 const sliding=/جرار|منزلق/.test(sy?sy.ar:'');
 let s='<svg viewBox="0 0 340 262" style="width:100%;height:auto;background:#fff;border-radius:12px">';
 s+='<rect x="'+x0+'" y="'+y0+'" width="'+w+'" height="'+h+'" fill="#eef1f3" stroke="#15130f" stroke-width="2"/>';
 for(let i=0;i<n;i++){
  const sw=w/n,sx=x0+i*sw,off=(sliding&&n===4&&(i%2===1))?3:0;
  s+='<rect x="'+(sx+2)+'" y="'+(y0+2+off)+'" width="'+(sw-4)+'" height="'+(h-4-2*off)+'" fill="#dfe6ea" stroke="#15130f" stroke-width="1.2"/>';
  s+='<rect x="'+(sx+8)+'" y="'+(y0+8+off)+'" width="'+(sw-16)+'" height="'+(h-16-2*off)+'" fill="#cfe3ef" stroke="#7a8894" stroke-width="1"/>';
  if(!sliding){s+='<circle cx="'+(sx+5)+'" cy="'+(y0+14)+'" r="2.2" fill="#15130f"/><circle cx="'+(sx+5)+'" cy="'+(y0+h-14)+'" r="2.2" fill="#15130f"/>'}
  if(WD.handle!=='none'){
   const hx=(n===1)?(sx+sw-10):(sx+sw-6);
   s+='<rect x="'+hx+'" y="'+(y0+h/2-9)+'" width="3.4" height="18" rx="1.6" fill="'+(WD.handle==='bar'?'#8b6b3d':'#3b3b3b')+'"/>'}
 }
 s+='<text x="'+(x0+w/2)+'" y="'+(y0+h+18)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#15130f">'+W+' سم</text>';
 s+='<text x="'+(x0-8)+'" y="'+(y0+h/2)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#15130f" transform="rotate(-90 '+(x0-8)+' '+(y0+h/2)+')">'+H+' سم</text>';
 s+='</svg>';
 return s;
}
function wdRows(sy,W,H){
 const rows=[];const add=function(k,e){const v=evalF(e,W,H);if(isFinite(v))rows.push([k,Math.round(v*10)/10+' سم',e.replace(/W/g,W).replace(/H/g,H)])};
 add('عرض الضلفة',sy.sashW);add('ارتفاع الضلفة',sy.sashH);
 if(sy.wireW)add('عرض ضلفة السلك',sy.wireW);if(sy.wireH)add('ارتفاع ضلفة السلك',sy.wireH);
 if(sy.glassW)add('عرض الزجاج',sy.glassW);if(sy.glassH)add('ارتفاع الزجاج',sy.glassH);
 return rows;
}
function wdPaint(){
 const el=document.getElementById('wdp');if(!el)return;
 const list=wdList(WD.type);
 if(!list.filter(function(x){return x.id===WD.sys})[0])WD.sys=(list[0]||SYS[0]).id;
 const sy=list.filter(function(x){return x.id===WD.sys})[0]||SYS[0];
 const W=Math.max(40,Math.min(600,+WD.w||120)),H=Math.max(40,Math.min(400,+WD.h||120));
 const g=wdGlassDef()[WD.glass]||wdGlassDef().single;
 const rows=wdRows(sy,W,H);
 const gPub=!!(sy.glassW&&sy.glassH);
 const gW=gPub?evalF(sy.glassW,W,H):NaN,gH=gPub?evalF(sy.glassH,W,H):NaN;
 const area=(gPub&&isFinite(gW)&&isFinite(gH))?Math.round(gW*gH/10000*100)/100:null;
 const kg=area?Math.round(area*g.kg*10)/10:null;
 const chip=function(k,on,lab){return '<button data-wdt="'+k+'" style="padding:8px 11px;border-radius:10px;flex:none;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#fff6d6':'#fff')+';font-weight:800;font-size:11.5px;color:#15130f">'+lab+'</button>'};
 const opt=function(v,lab,on){return '<option value="'+v+'"'+(on?' selected':'')+'>'+lab+'</option>'};
 const sysOpts=list.map(function(x){return opt(x.id,(LANG==='ar'?x.ar:x.en)+' · '+x.n+' ضلفة',x.id===WD.sys)}).join('');
 const sashChips=[1,2,3,4].map(function(k){const has=list.filter(function(x){return x.n===k}).length;return chip('n'+k,sy.n===k,'ضلفة '+k+(has?'':' ✕'))}).join('');
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:2px solid #f5c21b;background:#fff">'+
  '<b style="flex:1;font-size:13px">مشغّل الشبابيك والبيبان</b>'+
  '<button id="wdx" style="padding:7px 11px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:14px;font-weight:800">×</button></div>'+
  '<div style="flex:1;overflow-y:auto;padding:9px 12px 26px">'+
  '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:7px">'+chip('tslide',WD.type==='slide','جرار')+chip('thinge',WD.type==='hinge','مفصلي')+chip('tall',WD.type==='all','الكل')+chip('v2d',WD.view!=='3d','٢D')+chip('v3d',WD.view==='3d','٣D')+'</div>'+
  '<div style="display:flex;gap:6px;align-items:flex-end;margin-bottom:7px"><label style="flex:1;font-size:11px;color:#6b6455">النظام<select id="wdsys" style="width:100%;padding:8px;border-radius:9px;border:1px solid #dcd5c2;font-weight:700;font-size:12px">'+sysOpts+'</select></label></div>'+
  '<div style="display:flex;gap:6px;align-items:flex-end;margin-bottom:7px">'+
   '<label style="flex:1;font-size:11px;color:#6b6455">العرض (سم)<input id="wdw" type="number" inputmode="numeric" value="'+W+'" style="width:100%;padding:8px;border-radius:9px;border:1px solid #dcd5c2;font-weight:800"></label>'+
   '<label style="flex:1;font-size:11px;color:#6b6455">الارتفاع (سم)<input id="wdh" type="number" inputmode="numeric" value="'+H+'" style="width:100%;padding:8px;border-radius:9px;border:1px solid #dcd5c2;font-weight:800"></label></div>'+
  '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:7px">'+sashChips+'</div>'+
  '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:7px">'+chip('gsingle',WD.glass==='single','زجاج سنجل ٦')+chip('gdbl',WD.glass==='dbl','دبل ٦+١٢+٦')+chip('gtemp',WD.glass==='temp','سيكوريت ٨')+'</div>'+
  '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:9px">'+chip('hbar',WD.handle==='bar','قضيب خشب')+chip('hknob',WD.handle==='knob','مقبض')+chip('hnone',WD.handle==='none','بدون')+'</div>'+
  (WD.view==='3d'
   ?('<div style="background:#fff;border-radius:12px;padding:6px"><canvas id="wdcv" style="width:100%;height:300px;display:block;border-radius:10px;touch-action:none"></canvas>'+
     '<div style="display:flex;gap:6px;align-items:center;margin-top:6px;flex-wrap:wrap">'+
      '<button id="wdzi" style="padding:7px 11px;border-radius:9px;border:1px solid #dcd5c2;background:#f4f1e8;font-weight:900">زوم +</button>'+
      '<button id="wdzo" style="padding:7px 11px;border-radius:9px;border:1px solid #dcd5c2;background:#f4f1e8;font-weight:900">زوم −</button>'+
      '<button id="wdcl" style="padding:7px 11px;border-radius:9px;border:1px solid #15130f;background:#15130f;color:#f5c21b;font-weight:900">مقرّب</button>'+
      '<span style="font-size:10.5px;color:#6b6455">افتح الضلفة</span>'+
      '<input id="wdopen" type="range" min="0" max="90" value="'+(+WD.open||0)+'" style="flex:1;min-width:90px">'+
      '<b id="wdfps" style="font-size:10px;color:#6b6455">—</b></div>'+
     '<div style="font-size:10.5px;color:#6b6455;margin-top:4px">اسحب بإصبعك تلف الشباك · الزرار يزوّم · نفس مقاسات التخصيم بالظبط</div></div>')
   :wdSvg(sy))+
  '<div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 4px">'+
   '<span style="font-size:11px;background:#15130f;color:#f5c21b;padding:5px 9px;border-radius:8px;font-weight:800">'+((LANG==='ar'?sy.ar:sy.en))+'</span>'+
   '<span style="font-size:11px;background:#f4f1e8;border:1px solid #dcd5c2;padding:5px 9px;border-radius:8px;font-weight:800">'+sy.n+' ضلفة</span>'+
   '<span style="font-size:11px;background:#f4f1e8;border:1px solid #dcd5c2;padding:5px 9px;border-radius:8px;font-weight:800">'+g.n+'</span></div>'+
  '<table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;margin-top:4px"><tr><th style="padding:8px 6px;font-size:11px;background:#15130f;color:#f5c21b">البيان</th><th style="padding:8px 6px;font-size:11px;background:#15130f;color:#f5c21b">المقاس</th><th style="padding:8px 6px;font-size:11px;background:#15130f;color:#f5c21b">المعادلة</th></tr>'+
   rows.map(function(r){return '<tr><td style="padding:7px 6px;font-size:12px;border-top:1px solid #efe9d9">'+r[0]+'</td><td style="padding:7px 6px;font-size:12px;font-weight:900;text-align:center;border-top:1px solid #efe9d9">'+r[1]+'</td><td dir="ltr" style="padding:7px 6px;font-size:11px;color:#6b6455;text-align:center;border-top:1px solid #efe9d9">'+r[2]+'</td></tr>'}).join('')+
   (area?'<tr><td style="padding:7px 6px;font-size:12px;border-top:1px solid #efe9d9">مساحة الزجاج</td><td style="padding:7px 6px;font-size:12px;font-weight:900;text-align:center;border-top:1px solid #efe9d9">'+area+' م²</td><td style="padding:7px 6px;font-size:11px;color:#6b6455;text-align:center;border-top:1px solid #efe9d9">عرض × ارتفاع</td></tr>':'')+
   (kg?'<tr><td style="padding:7px 6px;font-size:12px;border-top:1px solid #efe9d9">وزن الزجاج التقديري</td><td style="padding:7px 6px;font-size:12px;font-weight:900;text-align:center;border-top:1px solid #efe9d9">'+kg+' كجم</td><td style="padding:7px 6px;font-size:11px;color:#6b6455;text-align:center;border-top:1px solid #efe9d9">'+area+' × '+g.kg+' كجم/م²</td></tr>':'')+
   (!gPub?'<tr><td colspan="3" style="padding:7px 6px;font-size:11.5px;color:#a06a00;border-top:1px solid #efe9d9">مقاس الزجاج مش منشور للنظام ده في القايمة، فمش بحسبه. اسأل الورشة عن التخصيم.</td></tr>':'')+
  '</table>'+
  '<p style="font-size:11px;color:#6b6455;line-height:1.9;margin-top:9px">المعادلات دي هي المنشورة لكل نظام في القايمة، ومش محسوبة بأرقام تانية. راجع الورشة قبل القص. الأنظمة اللي من غير جدول تخصيم كامل (uPVC · خشمنيوم · Alumil) بتطلع عرض وارتفاع الضلفة بس.</p></div>';
 const q=function(id){return document.getElementById(id)};
 if(q('wdx'))q('wdx').onclick=function(){el.remove()};
 if(q('wdsys'))q('wdsys').onchange=function(){WD.sys=this.value;wdPaint()};
 if(q('wdw'))q('wdw').oninput=function(){WD.w=+this.value||120;wdPaint()};
 if(q('wdh'))q('wdh').oninput=function(){WD.h=+this.value||120;wdPaint()};
 el.querySelectorAll('[data-wdt]').forEach(function(b){b.onclick=function(){
  const k=b.getAttribute('data-wdt');
  if(k==='v2d'){WD.view='2d';wd3dKill();}
  else if(k==='v3d'){WD.view='3d';}
  else if(k==='tslide'||k==='thinge'||k==='tall'){WD.type=k.slice(1);WD.sys='';}
  else if(k==='gsingle')WD.glass='single';else if(k==='gdbl')WD.glass='dbl';else if(k==='gtemp')WD.glass='temp';
  else if(k==='hbar')WD.handle='bar';else if(k==='hknob')WD.handle='knob';else if(k==='hnone')WD.handle='none';
  else if(k.charAt(0)==='n'){const want=+k.slice(1);const cand=wdList(WD.type).filter(function(x){return x.n===want})[0];if(cand)WD.sys=cand.id;else toast('مفيش نظام بعدد الضلف ده في '+(({slide:'الجرار',hinge:'المفصلي',all:'القايمة'})[WD.type]||'القايمة'))}
  wdPaint()}});
 if(WD.view==='3d'){
  const zi=q('wdzi'),zo=q('wdzo'),op=q('wdopen');
  if(zi)zi.onclick=function(){try{window.__wd3zoom(0.85)}catch(e){};wdPaint()};
  if(zo)zo.onclick=function(){try{window.__wd3zoom(1.18)}catch(e){};wdPaint()};
  const cl=q('wdcl');if(cl)cl.onclick=function(){try{window.__wd3close()}catch(e){}};
  if(op)op.oninput=function(){WD.open=+this.value||0;wd3dKill();wd3dBuild(sy,W,H)};
  wd3dBuild(sy,W,H);
 }
}
function wdOpen(){
 let el=document.getElementById('wdp');
 if(!el){el=document.createElement('div');el.id='wdp';
  el.style.cssText='position:fixed;left:0;right:0;top:56px;bottom:0;z-index:119;background:#f7f5ef;display:flex;flex-direction:column;direction:rtl;color:#15130f;border-radius:14px 14px 0 0;box-shadow:0 -8px 24px #0002';
  document.body.appendChild(el)}
 wdPaint();return 'ok';
}
try{window.__wd=wdOpen}catch(e){}
/* ---------- مكتبة الاكسسوارات: كود + وزن + صورة + الأنظمة اللي بتستخدم فيها (أيمن ٩ ديسمبر) ---------- */
const ACCLIBSYS=[['السعد','El Saad'],['PS','PS'],['الجامبو / ثيرمال بريك','Jumbo'],['تانجو','Tango'],['فالف','Valf'],['uPVC','uPVC'],['خشمنيوم','Wood-aluminium'],['Alumil SUPREME / SMARTIA / COMFORT','Alumil']];
let ACCQ='';
const ACCCAT={sh:'أرفف سحب',dv:'فواصل أدراج',bx:'صناديق وأدراج',bn:'سلة زبالة',rd:'أركان دوارة',wb:'أرفف سلك',sl:'حوامل صغيرة',br:'حوامل مناشف',lt:'إضاءة LED',gl:'رفوف زجاج',wr:'رفوف زجاجات',sw:'أركان سحرية',st:'سلالم',hk:'علاقات أدوات',cu:'أكواب',pan:'حوامل حلل',hng:'مفصلات'};
function accLibState(){if(!S.accLib)S.accLib={};return S.accLib}
function accLibEntry(code){const st=accLibState();if(!st[code])st[code]={kg:'',sys:[],img:''};return st[code]}
function accLibPaint(){
 const el=document.getElementById('accl');if(!el)return;
 const st=accLibState();
 const q=ACCQ.trim();
 const rows=ACC.filter(function(a){return !q||(a[0]+' '+a[1]+' '+a[2]).toLowerCase().indexOf(q.toLowerCase())>=0});
 const cats=[];
 rows.forEach(function(a){if(cats.indexOf(a[3])<0)cats.push(a[3])});
 const withW=ACC.filter(function(a){return st[a[0]]&&+st[a[0]].kg>0}).length;
 const withI=ACC.filter(function(a){return st[a[0]]&&st[a[0]].img}).length;
 let body='';
 cats.forEach(function(cat){
  body+='<div style="margin:10px 0 5px;font-size:11.5px;font-weight:900;color:#6b6455">'+(ACCCAT[cat]||cat)+'</div>';
  rows.filter(function(a){return a[3]===cat}).forEach(function(a){
   const e=accLibEntry(a[0]);
   const chips=ACCLIBSYS.map(function(x){const on=(e.sys||[]).indexOf(x[0])>=0;
    return '<button data-accs="'+a[0]+':'+x[0]+'" style="padding:5px 8px;border-radius:8px;flex:none;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#fff6d6':'#fff')+';font-size:10.5px;font-weight:800">'+x[0]+'</button>'}).join('');
   body+='<div style="background:#fff;border:1px solid #e2dccb;border-radius:12px;padding:9px;margin-bottom:7px">'+
    '<div style="display:flex;gap:8px;align-items:center">'+
     '<span style="background:#15130f;color:#f5c21b;font-weight:900;border-radius:7px;padding:3px 7px;font-size:11.5px">'+a[0]+'</span>'+
     '<b style="flex:1;font-size:12.5px">'+a[1]+'</b>'+
     (e.img?'<img src="'+e.img+'" style="width:38px;height:38px;object-fit:cover;border-radius:8px;border:1px solid #dcd5c2">':'')+
     '<label style="padding:6px 9px;border-radius:8px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:10.5px;font-weight:800;position:relative;overflow:hidden">'+(e.img?'غيّر':'صورة')+
      '<input type="file" accept="image/*" data-accimg="'+a[0]+'" style="position:absolute;inset:0;opacity:0"></label>'+
    '</div>'+
    '<div style="font-size:10.5px;color:#6b6455;margin-top:4px">المقاسات: '+a[4].join(' · ')+' سم · '+a[2]+'</div>'+
    '<div style="display:flex;gap:6px;align-items:center;margin-top:7px">'+
     '<span style="font-size:10.5px;color:#6b6455;font-weight:800">الوزن (كجم)</span>'+
     '<input type="number" step="0.01" inputmode="decimal" data-acckg="'+a[0]+'" value="'+(e.kg||'')+'" placeholder="مش متسجل" style="width:96px;padding:7px;border-radius:8px;border:1px solid #dcd5c2;font-weight:800;text-align:center">'+
    '</div>'+
    '<div style="display:flex;gap:5px;overflow-x:auto;margin-top:7px;padding-bottom:2px">'+chips+'</div>'+
   '</div>';
  });
 });
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:2px solid #f5c21b;background:#fff">'+
  '<b style="flex:1;font-size:13px">مكتبة الاكسسوارات</b>'+
  '<button id="accx" style="padding:7px 11px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:14px;font-weight:800">×</button></div>'+
  '<div style="padding:9px 12px 0"><input id="accq" type="search" value="'+ACCQ.replace(/"/g,'&quot;')+'" placeholder="دور بالكود أو الاسم" style="width:100%;padding:9px;border-radius:9px;border:1px solid #dcd5c2;font-weight:700;font-size:12.5px">'+
  '<div style="display:flex;gap:6px;margin-top:7px"><span style="font-size:10.5px;background:#f4f1e8;border:1px solid #dcd5c2;border-radius:8px;padding:5px 8px;font-weight:800">'+ACC.length+' بند</span>'+
  '<span style="font-size:10.5px;background:'+(withW?'#e8f6ec':'#fdecec')+';border:1px solid #dcd5c2;border-radius:8px;padding:5px 8px;font-weight:800">بوزن: '+withW+'</span>'+
  '<span style="font-size:10.5px;background:'+(withI?'#e8f6ec':'#fdecec')+';border:1px solid #dcd5c2;border-radius:8px;padding:5px 8px;font-weight:800">بصورة: '+withI+'</span>'+
  '<button id="acccsv" style="margin-inline-start:auto;padding:5px 9px;border-radius:8px;border:1px solid #15130f;background:#15130f;color:#f5c21b;font-size:10.5px;font-weight:800">نزّل CSV</button></div></div>'+
  '<div style="flex:1;overflow-y:auto;padding:2px 12px 26px">'+body+
  '<p style="font-size:11px;color:#6b6455;line-height:1.9;margin-top:10px">الأكواد والمقاسات جاية من قايمة الاكسسوار اللي في البرنامج. الوزن والصورة والأنظمة بتتكتب هنا وتتحفظ مع التصميم. اللي مش متكتب بيبان «مش متسجل»، ومفيش رقم مخترع.</p></div>';
 const q2=function(id){return document.getElementById(id)};
 if(q2('accx'))q2('accx').onclick=function(){el.remove()};
 if(q2('acccsv'))q2('acccsv').onclick=accLibCSV;
 if(q2('accq'))q2('accq').oninput=function(){ACCQ=this.value;const pos=this.selectionStart;accLibPaint();const n=document.getElementById('accq');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}};
 el.querySelectorAll('[data-acckg]').forEach(function(inp){inp.onchange=function(){
  const code=inp.getAttribute('data-acckg');const e=accLibEntry(code);e.kg=Math.max(0,+inp.value||0);
  try{save()}catch(e2){};accLibPaint()}});
 el.querySelectorAll('[data-accs]').forEach(function(b){b.onclick=function(){
  const p2=b.getAttribute('data-accs').split(':');const e=accLibEntry(p2[0]);e.sys=e.sys||[];
  const i=e.sys.indexOf(p2[1]);if(i<0)e.sys.push(p2[1]);else e.sys.splice(i,1);
  try{save()}catch(e2){};accLibPaint()}});
 el.querySelectorAll('[data-accimg]').forEach(function(inp){inp.onchange=function(){
  const code=inp.getAttribute('data-accimg');const f=inp.files&&inp.files[0];if(!f)return;
  const rd=new FileReader();rd.onload=function(){const e=accLibEntry(code);
   const im=new Image();im.onload=function(){
    const cv=document.createElement('canvas');const sc=Math.min(1,160/Math.max(im.width,im.height));
    cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);
    cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height);
    e.img=cv.toDataURL('image/jpeg',0.8);try{save()}catch(e2){};accLibPaint()};
   im.src=rd.result};
  rd.readAsDataURL(f)}});
}
function accLibCSV(){
 const st=accLibState();
 let c='code,name,category,sizes,weight_kg,systems,has_image\n';
 ACC.forEach(function(a){const e=st[a[0]]||{};
  c+=a[0]+',"'+a[1]+'","'+a[3]+'","'+a[4].join('|')+'",'+(e.kg||'')+',"'+(e.sys||[]).join('|')+'",'+(e.img?'1':'0')+'\n'});
 try{const blob=new Blob(['\ufeff'+c],{type:'text/csv;charset=utf-8'});dlBlob(blob,'accessories.csv');toast('نزل ملف الاكسسوار')}catch(e){toast('مش قادر أنزل الملف')}
}
function accLibOpen(){
 let el=document.getElementById('accl');
 if(!el){el=document.createElement('div');el.id='accl';
  el.style.cssText='position:fixed;left:0;right:0;top:56px;bottom:0;z-index:119;background:#f7f5ef;display:flex;flex-direction:column;direction:rtl;color:#15130f;border-radius:14px 14px 0 0;box-shadow:0 -8px 24px #0002';
  document.body.appendChild(el)}
 accLibPaint();return 'ok';
}
try{window.__acclib=accLibOpen;window.__accState=function(){try{return JSON.stringify(S.accLib||{})}catch(e){return 'ERR'}}}catch(e){}
/* ---------- وحدة صفاية الأطباق فوق الحوض — جدول ELSALLAB (أيمن ٩ ديسمبر) ---------- */
const DRAINER={d:28,h:6.5,min:50,side:[1.6,1.8],a:27.5,b:30,cut:1,
 rows:[[40,36.5],[45,41.5],[50,46.5],[55,51.5],[60,56.4],[65,61.5],[70,66.5],[75,71.5],[80,76.5],[85,81.5],[90,86.5],[95,91.5],[100,96.5]]};
function drainerFor(cabW){
 const w=Math.round((+cabW||0)*10)/10;
 if(!w)return {ok:false,why:'مفيش عرض خزانة'};
 if(w<DRAINER.min)return {ok:false,why:'عرض الخزانة '+w+' سم أقل من الحد الأدنى ٥٠ سم، والصفاية مش بتنفع عليه'};
 const row=DRAINER.rows.filter(function(r){return Math.abs(r[0]-w)<0.05})[0];
 if(row){
  const diff=Math.round((w-row[1])*10)/10;
  return {ok:true,w:row[1],d:DRAINER.d,h:DRAINER.h,cab:w,fromTable:true,
   note:(Math.abs(diff-3.5)>0.05?'الورقة مكتوب فيها '+row[1]+' سم والخزانة '+w+'، والفرق '+diff+' سم بدل ٣٫٥ — محتاج مراجعة':'')};
 }
 const w2=Math.round((w-3.5)*10)/10;
 return {ok:true,w:w2,d:DRAINER.d,h:DRAINER.h,cab:w,fromTable:false,note:'العرض '+w2+' سم محسوب على قاعدة −٣٫٥ سم، مش من جدول الورقة'};
}
try{window.__drainer=function(x){try{return JSON.stringify(drainerFor(x))}catch(e){return 'ERR'}}}catch(e){}
function drainerPlan(cabW){
 const w=Math.round((+cabW||0)*10)/10;
 if(!w)return {ok:false,why:'مفيش عرض خزانة'};
 if(w<DRAINER.min)return {ok:false,why:'عرض الخزانة '+w+' سم أقل من الحد الأدنى ٥٠ سم، والصفاية مش بتنفع عليه'};
 const sizes=DRAINER.rows.map(function(r){return r[1]});
 if(w<=100){
  const one=drainerFor(w);
  return {ok:true,count:1,unitW:one.w,d:DRAINER.d,h:DRAINER.h,cab:w,fromTable:one.fromTable,note:one.note||'',gap:Math.round((w-one.w)/2*10)/10};
 }
 const n=Math.ceil(w/100);
 let t=null;
 for(let i=sizes.length-1;i>=0;i--){if(sizes[i]*n<=w+0.05){t=sizes[i];break}}
 if(t===null)return {ok:false,why:'عرض '+w+' سم مش بيتقسم على مقاسات الورقة من غير ما نعدي عرض الخزانة'};
 let used=Math.round(t*n*10)/10;
 let slack=Math.round((w-used)*10)/10;
 let gap=Math.round(slack/(n+1)*10)/10;
 if(gap<2){
  let t1=null;
  for(let i=sizes.length-1;i>=0;i--){if(sizes[i]<=w-4){t1=sizes[i];break}}
  if(t1!==null){
   const g1=Math.round((w-t1)/2*10)/10;
   return {ok:true,count:1,unitW:t1,d:DRAINER.d,h:DRAINER.h,cab:w,fromTable:true,used:t1,slack:Math.round((w-t1)*10)/10,gap:g1,
    note:'الخزانة '+w+' سم: صفايتين كانوا بيسيبوا '+gap+' سم بس بين الصفايتين والطرف (أقل من ٢ سم)، فنزلنا لصفاية واحدة '+t1+' سم والباقي '+Math.round((w-t1)*10)/10+' سم'};
  }
 }
 return {ok:true,count:n,unitW:t,d:DRAINER.d,h:DRAINER.h,cab:w,fromTable:true,used:used,slack:slack,gap:gap,
  note:'الخزانة '+w+' سم أوسع من ١٠٠، فاتحطت '+n+' صفايات كل واحدة '+t+' سم من جدول الورقة، والباقي '+slack+' سم متوزع '+gap+' سم بينهم ومن الطرفين'};
}
try{window.__drPlan=function(x){try{return JSON.stringify(drainerPlan(x))}catch(e){return 'ERR'}};window.__drMulti=function(){try{return JSON.stringify(S.units.filter(function(u){return u.dr}).map(function(u){return {id:u.id,src:u.src,i:u.drI,w:u.w,x:Math.round(u.x*10)/10}}))}catch(e){return 'ERR'}}}catch(e){}

/* أي وحدة حوض بتتعامل كحوض: وحدة الحوض من المكتبة (kind sink) وأحواض الأجهزة (ap_sink..) — أيمن ٩ ديسمبر */
function isSinkUnit(u){
 if(!u)return false;
 if(u.kind==='sink')return true;
 const k=String(u.k||'');
 if(/^ap_sink/i.test(k))return true;
 try{const d=(typeof APPL!=='undefined'?APPL:[]).filter(function(a){return a.k===k})[0];
  if(d&&/حوض/.test(String(d.ar||'')))return true}catch(e){}
 if(!u.k&&/حوض/.test(String(u.ar||u.nmAr||'')))return true;
 return false}
function drainerSync(){
 if(S.drOn==null)S.drOn=0;
 if(!S||!S.units)return 0;
 if(S.drOn===0){const b0=S.units.length;S.units=S.units.filter(function(u){return !u.dr});return b0-S.units.length}
 const sinks=S.units.filter(function(u){return isSinkUnit(u)&&!u.hid});
 const off=S.drOff||{};
 S.units=S.units.filter(function(u){if(!u.dr)return true;return !!sinks.filter(function(x){return String(x.id)===String(u.src)})[0]});
 let ch=0;
 sinks.forEach(function(sk){
  if(off[sk.id])return;
  const pl=drainerPlan(sk.w);
  const mine=S.units.filter(function(u){return u.dr&&String(u.src)===String(sk.id)});
  if(!pl.ok){if(mine.length){S.units=S.units.filter(function(u){return mine.indexOf(u)<0});ch+=mine.length}return}
  const el2=Math.round(((sk.h||90)+(sk.e||0))*10)/10;
  const step=sk.w/pl.count;
  for(let i=0;i<pl.count;i++){
   const x=Math.round((sk.x-sk.w/2+step*(i+0.5))*10)/10;
   const has=mine.filter(function(u){return u.drI===i})[0];
   if(has){
    if(has.w!==pl.unitW||has.d!==pl.d||has.h!==pl.h||has.x!==x||has.y!==sk.y||has.e!==el2){has.w=pl.unitW;has.d=pl.d;has.h=pl.h;has.x=x;has.y=sk.y;has.e=el2;ch++}
    has.drNote=pl.note||'';continue;
   }
   S.units.push({id:S.nid++,kind:'shelf',dr:1,drI:i,src:sk.id,w:pl.unitW,d:pl.d,h:pl.h,e:el2,rot:0,x:x,y:sk.y,hid:0,drNote:pl.note||''});
   ch++;
  }
  if(mine.length>pl.count){const extra=mine.slice(pl.count);S.units=S.units.filter(function(u){return extra.indexOf(u)<0});ch+=extra.length}
 });
 return ch;
}
try{window.__dr=function(){try{return JSON.stringify(S.units.filter(function(u){return u.dr}).map(function(u){return {id:u.id,src:u.src,w:u.w,d:u.d,h:u.h,e:u.e,x:Math.round(u.x),y:Math.round(u.y),note:u.drNote||''}}))}catch(e){return 'ERR'}}}catch(e){}
try{window.__drSync=function(){return drainerSync()}}catch(e){}

/* ---------- ٣D للشبابيك والبيبان (أيمن ٩ ديسمبر): نفس مقاسات جدول التخصيم ---------- */
let WD3=null;
function wd3dKill(){try{if(WD3){if(WD3.raf)cancelAnimationFrame(WD3.raf);if(WD3.ren)WD3.ren.dispose();if(WD3.ro)WD3.ro.disconnect();WD3=null}}catch(e){WD3=null}}
function wd3dBuild(sy,W,H){
 const cv=document.getElementById('wdcv');if(!cv||!cv.getBoundingClientRect().width)return;
 wd3dKill();
 const ren=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});
 ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 const scn=new THREE.Scene();scn.background=new THREE.Color(0xeef1f3);
 const w=W/100,h=H/100;
 const cam=new THREE.PerspectiveCamera(40,1,0.05,60);
 const tgt=new THREE.Vector3(0,h/2,0);
 let dist=Math.max(w,h)*1.85,yaw=0.35,pit=0.12;
 const place=function(){cam.position.set(tgt.x+Math.sin(yaw)*Math.cos(pit)*dist,tgt.y+Math.sin(pit)*dist,tgt.z+Math.cos(yaw)*Math.cos(pit)*dist);cam.lookAt(tgt)};
 scn.add(new THREE.HemisphereLight(0xffffff,0x9aa3aa,1.0));
 const dl=new THREE.DirectionalLight(0xffffff,0.85);dl.position.set(2.5,4,3.5);scn.add(dl);
 const matF=new THREE.MeshStandardMaterial({color:new THREE.Color((S.cCol||'#C9CDD2')),roughness:.42,metalness:.18});
 const matS=new THREE.MeshStandardMaterial({color:new THREE.Color((S.front||'#F2EDE2')),roughness:.5,metalness:.08});
 const matG=new THREE.MeshPhysicalMaterial({color:0xdff0f8,transparent:true,opacity:.18,roughness:.04,metalness:.05,side:THREE.DoubleSide});
 const g=new THREE.Group();scn.add(g);
 const FW=0.06,FD=0.07,SP=0.045,SD=0.045;
 const box=function(p,wd,ht,dp,x,y,z,mat){const m=new THREE.Mesh(new THREE.BoxGeometry(wd,ht,dp),mat);m.position.set(x,y,z);p.add(m);return m};
 box(g,w,FW,FD,0,FW/2,0,matF);box(g,w,FW,FD,0,h-FW/2,0,matF);
 box(g,FW,h-2*FW,FD,-w/2+FW/2,h/2,0,matF);box(g,FW,h-2*FW,FD,w/2-FW/2,h/2,0,matF);
 const innerW=w-2*FW,innerH=h-2*FW,n=Math.max(1,sy.n||1);
 const swPub=evalF(sy.sashW,W,H)/100,shPub=evalF(sy.sashH,W,H)/100;
 const sw=Math.min(swPub,innerW/Math.max(1,n)+0.03),sh=Math.min(shPub,innerH);
 const gw=sy.glassW?evalF(sy.glassW,W,H)/100:null,gh=sy.glassH?evalF(sy.glassH,W,H)/100:null;
 const hinged=!/جرار|منزلق/.test(sy.ar||'');
 const openDeg=Math.max(0,Math.min(90,+WD.open||0))*Math.PI/180;
 for(let i=0;i<n;i++){
  const cx=-innerW/2+innerW*(i+0.5)/n;
  const pivot=new THREE.Group();g.add(pivot);
  const zoff=(!hinged&&n>1&&(i%2))?0.028:0;
  pivot.position.set(hinged?(cx-sw/2):cx,h/2,zoff);
  const s=new THREE.Group();pivot.add(s);
  if(hinged)s.position.set(sw/2,0,0);
  box(s,sw,SP,SD,0,sh/2-SP/2,0,matS);box(s,sw,SP,SD,0,-sh/2+SP/2,0,matS);
  box(s,SP,sh-2*SP,SD,-sw/2+SP/2,0,0,matS);box(s,SP,sh-2*SP,SD,sw/2-SP/2,0,0,matS);
  if(gw&&gh){const gl=new THREE.Mesh(new THREE.PlaneGeometry(Math.max(.05,Math.min(gw,sw-2*SP)),Math.max(.05,Math.min(gh,sh-2*SP))),matG);gl.position.set(0,0,0.004);s.add(gl)}
  if(WD.handle!=='none')box(s,0.022,0.16,0.03,sw/2-SP-0.03,0,SD/2+0.015,new THREE.MeshStandardMaterial({color:WD.handle==='bar'?0x8b6b3d:0x3b3b3b,roughness:.5}));
  if(hinged)pivot.rotation.y=-openDeg;
  else if(WD.open)pivot.position.x+= (i%2?1:-1)*Math.min(innerW/Math.max(1,n),sw)*(+WD.open/100);
 }
 const resize=function(){const r=cv.getBoundingClientRect();const asp=r.width/Math.max(1,r.height);ren.setSize(Math.round(r.width),Math.round(r.height),false);cam.aspect=asp;cam.updateProjectionMatrix();place()};
 const ro=new ResizeObserver(resize);ro.observe(cv);
 resize();
 let drag=null;
 cv.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',function(e){if(!drag)return;yaw-=(e.clientX-drag.x)*0.01;pit=Math.max(-0.9,Math.min(1.2,pit+(e.clientY-drag.y)*0.008));drag={x:e.clientX,y:e.clientY};place()});
 cv.addEventListener('pointerup',function(){drag=null});
 cv.addEventListener('pointercancel',function(){drag=null});
 cv.addEventListener('wheel',function(e){e.preventDefault();dist=Math.max(.6,Math.min(14,dist*(1+Math.sign(e.deltaY)*0.08)));place()},{passive:false});
 const st={ren:ren,scn:scn,cam:cam,ro:ro,frames:0,t0:0,fps:0};
 WD3=st;
 const loop=function(t){if(!document.body.contains(cv)){wd3dKill();return}
  if(!st.t0)st.t0=t;st.frames++;if(t-st.t0>1000){st.fps=Math.round(st.frames*1000/(t-st.t0));st.frames=0;st.t0=t;try{const el=document.getElementById('wdfps');if(el)el.textContent=st.fps+' إطار/ث'}catch(e){}}
  ren.render(scn,cam);st.raf=requestAnimationFrame(loop)};
 st.raf=requestAnimationFrame(loop);
 try{window.__wd3=function(){return {fps:st.fps||0,calls:ren.info.render.calls,tris:ren.info.render.triangles,meshes:scn.children.length,sash:Math.round(swPub*1000)/10,glass:gw?Math.round(gw*1000)/10:null}}}catch(e){}
 try{window.__wd3zoom=function(k){dist=Math.max(.6,Math.min(14,dist*(k||1)));place();return dist}}catch(e){}
 try{window.__wd3close=function(){tgt.set(w/2-0.05,h/2-0.05,0);dist=Math.max(.5,Math.max(w,h)*0.34);yaw=0.9;pit=0.28;place();return dist}}catch(e){}
}
/* ---------- مقارنة بند جنب بند (أيمن ٨ ديسمبر) ---------- */
const CMP={a:null,b:null};
function cmpName(u){try{const s=unitLabel(u);if(s)return s}catch(e){}return String(u.kind||'—')}
function cmpSysName(u){try{const sid=u.sys||(typeof S!=='undefined'?S.sys:'');const d=SYS.filter(function(x){return x.id===sid})[0];if(d)return ((u.sys?'':'(افتراضي المشروع) ')+(((LANG==='ar'?d.ar:d.en)||d.ar)));return sid?String(sid):'مش متحدد'}catch(e){return 'مش متحدد'}}
function cmpStats(u){
 let ps=[];try{ps=parts(u)}catch(e){ps=[]}
 let pcs=0,mm=0,area=0,doors=0;
 ps.forEach(function(p){const q=p[3]||1;pcs+=q;mm+=(p[1]||0)*q;area+=(p[1]||0)*(p[2]||0)*q;
  if(p[0]==='pDoor'||p[0]==='pDoorA'||p[0]==='pGlz')doors+=q});
 let hg=0;try{unitHinges(u).forEach(function(r){hg+=r.tot||0})}catch(e){}
 return {pcs:pcs,rail:Math.round(mm/10),hinges:hg,doors:doors,area:Math.round(area/1e6*100)/100};
}
function cmpPaint(){
 const el=document.getElementById('cmpp');if(!el)return;
 const A=CMP.a?find(CMP.a):null,B=CMP.b?find(CMP.b):null;
 const swc=function(h){if(!h)return '—';return '<span style="display:inline-block;width:11px;height:11px;border-radius:3px;border:1px solid #0003;background:'+h+';vertical-align:-1px"></span> <span dir="ltr" style="unicode-bidi:isolate;font-size:10.5px">'+String(h).toUpperCase()+'</span>'};
 const chips=S.units.filter(function(u){return !u.hid}).map(function(u){
  const on=(CMP.a===u.id||CMP.b===u.id);
  return '<button data-cmpu="'+u.id+'" style="padding:7px 10px;border-radius:9px;flex:none;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#fff6d6':'#fff')+';font-weight:800;font-size:12px;color:#15130f">#'+num(u)+'</button>'}).join('');
 const hint=(!A?'اختار الوحدة الأولى':(!B?'اختار الوحدة التانية':'اختار وحدة تانية تغيّر التانية'));
 let tbl='';
 if(A&&B){
  const sa=cmpStats(A),sb=cmpStats(B),hA=col3(A),hB=col3(B);
  const rows=[['النوع',cmpName(A),cmpName(B)],
   ['المقاس (عرض×عمق×ارتفاع)',A.w+'×'+A.d+'×'+A.h+' سم',B.w+'×'+B.d+'×'+B.h+' سم'],
   ['المكان','حيطة '+wallOf(A)+' · بعد '+Math.round(along(A))+' سم','حيطة '+wallOf(B)+' · بعد '+Math.round(along(B))+' سم'],
   ['النظام',cmpSysName(A),cmpSysName(B)],
   ['الضلف',sa.doors,sb.doors],
   ['المفصلات',sa.hinges,sb.hinges],
   ['الأرفف',(A.sh||0),(B.sh||0)],
   ['الفواصل',(A.div||0),(B.div||0)],
   ['عدد القطع',sa.pcs,sb.pcs],
   ['إجمالي أطوال القطع',sa.rail+' سم',sb.rail+' سم'],
   ['مساحة القطع',sa.area+' م²',sb.area+' م²'],
   ['لون الشاسيه',swc(hA.c),swc(hB.c)],
   ['لون الضلف',swc(hA.d),swc(hB.d)],
   ['لون الفيبر',swc(hA.n),swc(hB.n)]];
  tbl='<table style="width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden"><tr><th style="padding:8px 6px;font-size:11px;background:#15130f;color:#f5c21b">البند</th><th style="padding:8px 6px;font-size:12px;background:#15130f;color:#f5c21b">#'+num(A)+'</th><th style="padding:8px 6px;font-size:12px;background:#15130f;color:#f5c21b">#'+num(B)+'</th></tr>'+
   rows.map(function(r){const diff=String(r[1])!==String(r[2]);
    const cell=function(v){return '<td style="padding:7px 6px;font-size:12px;text-align:center;border-top:1px solid #efe9d9;'+(diff?'background:#fff6d6;font-weight:900':'')+'">'+v+'</td>'};
    return '<tr><td style="padding:7px 6px;font-size:11.5px;color:#6b6455;border-top:1px solid #efe9d9;white-space:nowrap">'+r[0]+'</td>'+cell(r[1])+cell(r[2])+'</tr>'}).join('')+'</table>';
 }else{
  tbl='<div style="padding:14px;border:1px dashed #d8d2bf;border-radius:12px;font-size:12.5px;color:#6b6455;text-align:center">'+hint+'</div>';
 }
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:2px solid #f5c21b;background:#fff">'+
  '<b style="flex:1;font-size:13px">مقارنة بند جنب بند</b>'+
  '<button id="cmpx" style="padding:7px 11px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:14px;font-weight:800">×</button></div>'+
  '<div style="padding:9px 12px 0"><div style="font-size:11px;color:#6b6455;margin-bottom:6px">'+hint+'</div>'+
  '<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:6px">'+chips+'</div></div>'+
  '<div style="flex:1;overflow-y:auto;padding:6px 12px 26px">'+tbl+
  '<p style="font-size:11px;color:#6b6455;line-height:1.9;margin-top:10px">الخلايا الصفراء هي اللي فيها فرق. الأرقام كلها من نفس حساب ورقة القطع، فلو قصيت على المقارنة هتلاقيها زي الورقة.</p>'+
  '<p style="font-size:11px;color:#a06a00;line-height:1.9;margin-top:4px">السعر لكل بند لسه مش ظاهر، محتاج قايمة أسعار الورشة (سعر المتر لكل نظام وأسعار الاكسسوار).</p></div>';
 el.querySelector('#cmpx').onclick=function(){try{el.remove()}catch(e){}};
 try{const _last=CMP.last||CMP.a;const _c=el.querySelector('[data-cmpu="'+_last+'"]');if(_c)_c.scrollIntoView({inline:'center',block:'nearest'})}catch(e){}
 el.querySelectorAll('[data-cmpu]').forEach(function(b){b.onclick=function(){
  const id=+b.getAttribute('data-cmpu');
  if(CMP.a===id){CMP.a=null;CMP.last=CMP.b}
  else if(CMP.b===id){CMP.b=null;CMP.last=CMP.a}
  else if(!CMP.a){CMP.a=id;CMP.last=id}
  else{CMP.b=id;CMP.last=id}
  cmpPaint()}});
}
function cmpOpen(first){
 if(first){CMP.a=+first;CMP.b=null}
 let el=document.getElementById('cmpp');
 if(!el){el=document.createElement('div');el.id='cmpp';
  el.style.cssText='position:fixed;left:0;right:0;top:56px;bottom:0;z-index:119;background:#f7f5ef;display:flex;flex-direction:column;direction:rtl;color:#15130f;border-radius:14px 14px 0 0;box-shadow:0 -8px 24px #0002';
  document.body.appendChild(el)}
 cmpPaint();return 'ok';
}
try{window.__cmp=cmpOpen}catch(e){}
/* ---------- per-unit cut sheet: ورقة قطع لكل وحدة ---------- */
const HGSIDE={L:'شمال',R:'يمين',U:'فوق',D:'تحت'};
function unitHinges(u){const id=String(num(u));try{return hingeRows().filter(function(r){return String(r.u)===id})}catch(e){return []}}
function unitRows(u){
 const m={};
 parts(u).forEach(function(p){if(p[0]==='pDoor'||p[0]==='pDrw'||p[0]==='pShelf')return;const key=p[0]+'|'+p[1]+'|'+p[2];const r=(m[key]=m[key]||{n:p[0],l:p[1],w:p[2],q:0});r.q+=p[3]});
 return Object.values(m).sort(function(a,b){return a.n.localeCompare(b.n)||b.l-a.l});
}
function unitTotals(rows){
 let pc=0,prof=0,area=0;
 rows.forEach(function(r){const meta=cutMeta(r.n);pc+=r.q;
  if(meta.cat==='قطاع')prof+=r.l*r.q/1000; else area+=r.l*r.w*r.q/1e6});
 return {pc:pc,prof:prof,area:area,sheets:Math.max(1,Math.ceil(area*1.15/2.98))};
}
function unitCSV(u){
 const rows=unitRows(u),NL='\r\n';let out='';
 out+='ورقة قطع,وحدة #'+num(u)+NL+'النوع,'+uname(u)+NL+'المقاس,'+u.w+'x'+u.d+'x'+u.h+' سم'+NL+'اللون,'+colName(u.col||S.front)+NL+NL;
 out+='part,category,length (cm),width (cm),count,material'+NL;
 rows.forEach(function(r){const meta=cutMeta(r.n);const prof=(meta.cat==='قطاع');
  out+='"'+((PART_AR[r.n]||t(r.n)))+'","'+meta.cat+'",'+cmOf(r.l)+','+cmOf(r.w)+','+r.q+',"'+meta.mat+'"'+NL});
 const T=unitTotals(rows);
 const hg=unitHinges(u);
 if(hg.length){out+=NL+'خرم المفصلات'+NL+'door (mm),count,hinge side,hinges,positions (mm)'+NL;
  hg.forEach(function(r){out+='"'+r.h+'x'+r.w+'",'+r.q+',"'+(HGSIDE[r.hg]||r.hg)+'",'+r.n+',"'+r.pos.join(', ')+'"'+NL})}
 out+=NL+'عدد القطع,'+T.pc+NL+'طول القطاعات (سم),'+Math.round(T.prof*100)+NL+'مساحة الألواح (سم²),'+Math.round(T.area*10000)+NL;
 return out;
}
function unitSheetHTML(u){
 const rows=unitRows(u),T=unitTotals(rows);
 let tr='';
 rows.forEach(function(r,j){const meta=cutMeta(r.n);const prof=(meta.cat==='قطاع');
  tr+='<tr><td>'+(j+1)+'</td><td>'+((PART_AR[r.n]||t(r.n)))+'</td><td>'+cmOf(r.l)+'</td><td>'+(prof?'—':cmOf(r.w))+'</td><td>'+r.q+'</td><td>'+meta.cat+'</td><td>'+(grainPart(r.n)?'→':'')+'</td></tr>'});
 const hg=unitHinges(u);let hh='';
 if(hg.length){
  hh='<div style="margin-top:8px"><b style="font-size:12px">خرم المفصلات</b>'
   +'<table class="wide" style="margin-top:4px"><tr><th>الضلفة (سم)</th><th>عدد</th><th>جهة المفصلة</th><th>عدد المفصلات</th><th>مواضع الخرم من الحرف (سم)</th></tr>';
  hg.forEach(function(r){hh+='<tr><td>'+cmOf(r.h)+'×'+cmOf(r.w)+'</td><td>'+r.q+'</td><td>'+(HGSIDE[r.hg]||r.hg)+'</td><td>'+r.n+'</td><td>'+r.pos.map(cmOf).join(' · ')+'</td></tr>'});
  hh+='</table><div style="font-size:10.5px;color:#6b6455;margin-top:3px">كوب ٣٥ مم، مركز ٢٢.٥ مم من حرف المفصلة، أول وآخر مفصلة ١٠ سم من الحرف.</div></div>';
 }
 return '<div class="usheet" style="page-break-after:always;border:1px solid #e2dccb;border-radius:10px;padding:10px;margin:0 0 12px">'
  +'<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;border-bottom:2px solid #f5c21b;padding-bottom:6px;margin-bottom:6px">'
  +'<div><b style="font-size:15px">ورقة قطع · وحدة #'+num(u)+'</b><div style="font-size:11.5px;color:#6b6455;margin-top:3px">'+uname(u)+' · '+u.w+'×'+u.d+'×'+u.h+' سم · '+colName(u.col||S.front)+'</div></div>'
  +'<button class="btn sm" data-ucsv="'+num(u)+'">CSV</button></div>'
  +'<table class="wide"><tr><th>#</th><th>القطعة</th><th>طول</th><th>عرض</th><th>عدد</th><th>نوع</th><th>عرق</th></tr>'+tr+'</table>'
  +hh+'<div style="display:flex;gap:10px;flex-wrap:wrap;font-size:11.5px;color:#3a352c;margin-top:6px">'
  +'<span>قطع: <b>'+T.pc+'</b></span><span>قطاع: <b>'+T.prof.toFixed(2)+' م</b></span><span>ألواح (٢.٤٤×١.٢٢): <b>'+T.sheets+'</b></span></div></div>';
}
function showUnitSheets(){
 if(!S.units.length){toast(t('empty'));return}
 const us=S.units.filter(function(u){return !u.hid});
 let h='<p style="font-size:12px;color:#555;margin:0 0 8px">كل وحدة في صفحة لوحدها، بكل قطعها ومقاساتها وعددها. زرار CSV ينزّل ورقة الوحدة لوحدها، والطباعة بتطلع كل وحدة في صفحة.</p>';
 const skip=[];
 const usS=us.filter(function(u){var T=unitTotals(unitRows(u));if(T.pc>0)return true;skip.push(num(u)+' '+uname(u));return false});
 if(skip.length)h+='<p style="font-size:11.5px;color:#6b6455;margin:0 0 10px">اتخطت وحدات ملهاش قطع (أجهزة): '+skip.join(' · ')+'</p>';
 usS.forEach(function(u){h+=unitSheetHTML(u)});
 modal(head('ورقة قطع لكل وحدة · '+usS.length+' وحدة')+h,[
  {t:t('print'),f:printM},
  {t:'CSV لكل الوحدات',f:function(){dlBlob(new Blob(['\ufeff'+usS.map(unitCSV).join('\r\n\r\n')],{type:'text/csv;charset=utf-8'}),'unit-sheets.csv')}},
  {t:'رجوع',f:function(){showCut()}},
  {t:t('close'),f:closeM}]);
 try{var md=document.getElementById('mdoc');if(md)md.onclick=function(e){var b=e.target.closest?e.target.closest('button[data-ucsv]'):null;if(!b)return;var id=b.getAttribute('data-ucsv');var u=S.units.filter(function(x){return String(num(x))===String(id)})[0];if(u)dlBlob(new Blob(['\ufeff'+unitCSV(u)],{type:'text/csv;charset=utf-8'}),'unit-'+id+'-cut.csv')}}catch(e){}
}
window.__unitSheets=function(){try{showUnitSheets();return 'ok'}catch(e){return 'ERR '+e.message}};
window.__unitCSV=function(id){try{var u=S.units.filter(function(x){return String(num(x))===String(id)})[0];return u?unitCSV(u):'no'}catch(e){return 'ERR '+e.message}};

/* ---------- كارت الأرقام الكبيرة فوق قايمة القطع ---------- */
function cutKPIs(rows){
 const cs=cutSheetCount(rows);
 const realWaste=cs.pack?Math.max(0,1-(cs.area/(cs.pack*cs.sw))):0;
 const prof=cs.bars*6; /* متر البروفيل المشترى = عدد البارات × ٦ متر، نفس مصدر صف البارات */
 let panel=0;
 rows.forEach(function(r){
  const meta=cutMeta(r.n),L=Math.round(r.l),W=Math.round(r.w),Q=r.q;
  if(meta&&meta.cat==='لوح'){panel+=(L/1000)*(W/1000)*Q}
 });
 const topArea=S.units.filter(function(u){return BASEISH(u.kind)}).reduce(function(a,u){return a+(u.w*u.d)/10000},0);
 return {prof:prof,bars:cs.bars,waste:realWaste*100,panel:panel,sheets:cs.need,top:topArea};
}
function kpiHTML(rows){
 const k=cutKPIs(rows);
 const tile=function(v,l,big){
  return '<div style="background:#fff;border:1px solid #e2dccb;border-radius:12px;padding:10px 6px;text-align:center;box-shadow:0 2px 10px #0000000d">'
   +'<div style="font-size:'+(big?'21':'18')+'px;font-weight:900;color:#15130f;line-height:1.1" dir="ltr">'+v+'</div>'
   +'<div style="font-size:10.5px;color:#6b6455;margin-top:3px;line-height:1.3">'+l+'</div></div>'};
 return '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:2px 0 10px">'
  +tile(Math.round(k.prof*100),'سم بروفيل مشترى',1)
  +tile(k.bars,'عمود ٦٠٠ سم',1)
  +tile(k.waste.toFixed(0)+'٪','هالك فعلي',1)
  +tile(Math.round(k.panel*10000),'سم² فيبر/حشو',0)
  +tile(k.sheets,'لوح ٢٤٤×١٢٢ سم',0)
  +tile(Math.round(k.top*10000),'سم² سطح',0)
  +'</div>';
}
/* ---------- الوحدات سطر مقفول جوه لوحة القطع ---------- */
function unitAccHTML(){
 const us=S.units.filter(function(u){return !u.hid});
 let h='<div style="margin:0 0 12px">'
  +'<div style="display:flex;align-items:center;justify-content:space-between;margin:0 2px 6px"><b style="font-size:13px">الوحدات ('+us.length+')</b><span style="font-size:10.5px;color:#6b6455">اضغط أي وحدة تشوف قطعها</span></div>';
 us.forEach(function(u){
  const rows=unitRows(u),T=unitTotals(rows),hg=unitHinges(u);
  let tr='';
  rows.forEach(function(r,j){const meta=cutMeta(r.n),prof=(meta.cat==='قطاع');
   tr+='<tr><td>'+(j+1)+'</td><td>'+((PART_AR[r.n]||t(r.n)))+'</td><td>'+Math.round(r.l)+'</td><td>'+(prof?'—':Math.round(r.w))+'</td><td>'+r.q+'</td><td>'+meta.cat+'</td></tr>'});
  let hh='';
  if(hg.length){
   hh='<div style="margin-top:8px"><b style="font-size:12px">خرم المفصلات</b><table class="wide" style="margin-top:4px"><tr><th>الضلفة (سم)</th><th>عدد</th><th>الجهة</th><th>عدد المفصلات</th><th>مواضع الخرم (سم)</th></tr>';
   hg.forEach(function(r){hh+='<tr><td>'+cmOf(r.h)+'×'+cmOf(r.w)+'</td><td>'+r.q+'</td><td>'+(HGSIDE[r.hg]||r.hg)+'</td><td>'+r.n+'</td><td>'+r.pos.map(cmOf).join(' · ')+'</td></tr>'});
   hh+='</table></div>';
  }
  h+='<details style="background:#fff;border:1px solid #e2dccb;border-radius:10px;margin:0 0 6px;box-shadow:0 2px 10px #0000000d;overflow:hidden">'
   +'<summary style="list-style:none;display:flex;align-items:center;gap:8px;padding:10px 10px;cursor:pointer;font-size:12.5px">'
   +'<span style="background:#f5c21b;color:#15130f;font-weight:900;border-radius:7px;padding:3px 7px;font-size:12px">#'+num(u)+'</span>'
   +'<span style="font-weight:700">'+uname(u)+'</span>'
   +'<span style="margin-inline-start:auto;color:#6b6455;font-size:11px;text-align:left;line-height:1.35"><span dir="ltr" style="display:inline-block">'+u.w+'×'+u.d+'×'+u.h+'</span> سم<br>'+T.pc+' قطعة · '+Math.round(T.prof*100)+' سم</span>'
   +'</summary>'
   +'<div style="border-top:1px solid #eee7d5;padding:8px 10px 10px">'
   +'<table class="wide"><tr><th>#</th><th>القطعة</th><th>طول</th><th>عرض</th><th>عدد</th><th>نوع</th></tr>'+tr+'</table>'
   +hh
   +'<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;font-size:11.5px;color:#3a352c;margin-top:8px">'
   +'<span>قطاع: <b>'+T.prof.toFixed(2)+' م</b></span><span>ألواح: <b>'+T.sheets+'</b></span>'
   +'<button class="btn sm" data-ucsv="'+num(u)+'" style="margin-inline-start:auto">CSV الوحدة</button></div>'
   +'</div></details>';
 });
 h+='</div>';
 return h;
}
let cutQ='';
function showCut(){if(!S.units.length){toast(t('empty'));return}
 const allRows=cutRows(),sh=sheets(allRows);
 const _q=cutQ.trim();
 const rows=_q?allRows.filter(function(x){
  const nm=(PART_AR[x.n]||t(x.n)||'')+' '+x.n+' '+(x.us||[]).map(function(n2){return '#'+n2}).join(' ');
  return nm.toLowerCase().indexOf(_q.toLowerCase())>=0;
 }):allRows;
 let r='';rows.forEach((x,i)=>{r+='<tr><td>'+(i+1)+'</td><td>'+t(x.n)+'</td><td>'+cmOf(x.l)+'</td><td>'+cmOf(x.w)+'</td><td>'+x.q+'</td><td>'+x.fs.join(' / ')+'</td><td>#'+x.us.join(',#')+'</td><td>'+(grainPart(x.n)?'→':'')+'</td></tr>'});
 const _srch='<div style="display:flex;gap:8px;align-items:center;margin:10px 0 6px"><input id="cutq" value="'+String(cutQ).replace(/"/g,'&quot;')+'" placeholder="دوّر بصنف أو رقم وحدة (#3)" style="flex:1;padding:9px 11px;border:1px solid #dcd5c2;border-radius:10px;font-size:12.5px;text-align:right"><button id="cutqx" style="padding:9px 12px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-weight:800;font-size:12px">مسح</button></div>'+
  (_q?'<div style="font-size:11px;color:#6b6455;margin:0 2px 6px">النتيجة: '+rows.length+' من '+allRows.length+' صف</div>':'');
 modal(head(t('cTitle'))+kpiHTML(rows)+unitAccHTML()+cutSumm()+'<div style="display:flex;gap:8px;margin:10px 0 2px"><button class="btn y" id="nestbtn" style="flex:1.3;padding:11px">خطة القص بالرسم</button><button class="btn" id="nestpng" style="flex:1;padding:11px">نزّل الصورة</button></div><div id="nestwrap"></div>'+_srch+'<table class="wide"><tr><th>#</th><th>'+t('part')+'</th><th>'+t('len')+'</th><th>'+t('wid')+'</th><th>'+t('qty')+'</th><th>'+t('finish')+'</th><th>'+t('unit')+'</th><th>عرق</th></tr>'+r+'</table>'+barsHTML(rows)+'<p><b>'+sh.n+' '+t('pieces')+'</b></p><p style="color:#6b6455;font-size:11.5px;line-height:1.6">الجناب والظهر: عود علب ١٫٨×١٫٨ سم، والفرع (مجرى الحشو ٠٫٧ سم) جزء من القطاع ومش بيتحسب قطعة لوحده. الحشو بيدخل في المجرى.</p><p style="color:#444;line-height:1.7">'+t('cutNote')+'</p>',[{t:'التقسيمة',f:function(){showSheets()}},{t:'ورقة كل وحدة',f:showUnitSheets},{t:'ألواح السطح',f:showTopSheets},{t:'CSV',f:function(){const c=cutCSV(rows);dlBlob(new Blob(['\ufeff'+c],{type:'text/csv;charset=utf-8'}),'cut-list.csv')}},{t:'DXF',f:function(){dlBlob(new Blob([cutDXF(rows)],{type:'application/dxf'}),'cut-list.dxf')}},{t:'نسخ القايمة',f:function(){copyTxt(cutText(),'اتنسخت القايمة ('+rows.length+' صف)')}},{t:'فحص الحصر',f:showHousr},{t:'تصدير PDF',c:'y',f:packPDF},{t:'واتساب',f:packWA},{t:'تخريم المفصلات',f:showDrill},{t:t('print'),f:printM},{t:t('close'),f:closeM}]);
 try{var md0=document.getElementById('mdoc');if(md0&&!md0.__ucsv){md0.__ucsv=1;md0.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button[data-ucsv]'):null;if(!b)return;var id=b.getAttribute('data-ucsv');var u=S.units.filter(function(x){return String(num(x))===String(id)})[0];if(u)dlBlob(new Blob(['\ufeff'+unitCSV(u)],{type:'text/csv;charset=utf-8'}),'unit-'+id+'-cut.csv')})}}catch(e){}
 try{var wc=document.querySelector('.wch');if(wc)wc.onclick=function(e){var b=e.target.closest('button');if(!b)return;S.waste=+b.dataset.w;save();showCut()}}catch(e){}
 try{
  var nb=document.getElementById('nestbtn');
  if(nb)nb.onclick=function(){var w=document.getElementById('nestwrap');if(!w)return;if(w.getAttribute('data-on')==='1'){w.innerHTML='';w.setAttribute('data-on','0');return}var us=nestPages();if(!us.length)return;w.setAttribute('data-on','1');w.innerHTML='<div style="font-size:11px;color:#6b6455;margin:6px 2px">كل لوح وكل بار مرسومين بمقياس، والقطعة باسمها ومقاسها بالسنتيمتر · '+us.length+' صفحة</div>'+us.map(function(u){return '<img src="'+u+'" style="width:100%;border:1px solid #e2dccb;border-radius:10px;background:#fff;margin-bottom:8px">'}).join('')};
  var np=document.getElementById('nestpng');
  if(np)np.onclick=function(){var us=nestPages();if(!us.length)return;us.forEach(function(u,i){setTimeout(function(){var a=document.createElement('a');a.href=u;a.download='nesting-'+(i+1)+'.png';document.body.appendChild(a);a.click();a.remove()},i*260)});toast('نزلت خطة القص · '+us.length+' صورة')};
  var qi=document.getElementById('cutq');
  if(qi){let tm=null;qi.oninput=function(){clearTimeout(tm);const v=qi.value;tm=setTimeout(function(){cutQ=v;const sc=(document.querySelector('.mdoc')||document.body);const st=sc.scrollTop;showCut();const sc2=document.querySelector('.mdoc')||document.body;sc2.scrollTop=st;const q2=document.getElementById('cutq');if(q2){q2.focus();try{q2.setSelectionRange(q2.value.length,q2.value.length)}catch(e){}}},320)}}
  var qx=document.getElementById('cutqx');
  if(qx)qx.onclick=function(){cutQ='';showCut()};
 }catch(e){}
}
/* shop drawings: plan + 4 wall elevations + unit list */
function shopCanvas(mode){
 const PR=(mode==='port');const W=PR?1240:1600,H=PR?1700:1260,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const F='Tahoma,Arial';x.fillStyle='#fff';x.fillRect(0,0,W,H);
 x.fillStyle='#15130f';x.fillRect(0,0,W,64);x.fillStyle='#f5c21b';x.font='800 28px '+F;x.textAlign='left';x.textBaseline='middle';
 x.fillText(t('sTitle')+'  |  '+S.room.w+' x '+S.room.d+' x '+S.room.h+' cm  |  '+S.units.length+' '+t('units'),24,32);x.textAlign='right';x.fillText([brand().wa,brand().tel].filter(Boolean).join('  /  '),W-24,32);
 const NC=PR?2:3;const pw=PR?600:520,ph=PR?540:580,ox=0,oy=64;
 const panel=(i)=>{const col=i%NC,row=Math.floor(i/NC);return{x:col*pw+ox+(W-NC*pw)/2,y:oy+row*ph}};
 const frame=(p,title)=>{x.strokeStyle='#d6d0bf';x.lineWidth=2;x.strokeRect(p.x+8,p.y+8,pw-16,ph-16);x.fillStyle='#15130f';x.font='800 20px '+F;x.textAlign='left';x.textBaseline='top';x.fillText(title,p.x+22,p.y+18)};
 let p=panel(0);frame(p,t('plan'));
 const pc=drawPlanCanvas(pw-40,ph-80);x.drawImage(pc,p.x+20,p.y+50);
 ['A','B','C','D'].forEach((wl,i)=>{
  p=panel(i+1);frame(p,t('wallN')+' '+wl);
  const L=wallLen(wl),RH=S.room.h;const s=Math.min((pw-80)/L,(ph-170)/RH);const bx=p.x+(pw-L*s)/2,by=p.y+ph-70;
  x.strokeStyle='#15130f';x.lineWidth=3;x.strokeRect(bx,by-RH*s,L*s,RH*s);
  const dims=[];
  S.units.filter(u=>wallOf(u)===wl&&u.kind!=='island').sort((a,b)=>LORD[LAYER(b.kind)]-LORD[LAYER(a.kind)]).forEach(u=>{
   const a=along(u);const xx=(wl==='B'||wl==='C')?(L-a-u.w):a;const e=u.e||0,hh=u.h;
   const ux=bx+xx*s,uy=by-(e+hh)*s,uw=u.w*s,uh=hh*s;const isO=LAYER(u.kind)==='o',isW=LAYER(u.kind)==='w';
   x.fillStyle=isO?'#d8ecf6':(u.kind==='fridge'?'#c9ccd0':(u.col||S.front));x.globalAlpha=isW?0.85:1;x.fillRect(ux,uy,uw,uh);x.globalAlpha=1;
   x.strokeStyle='#444';x.lineWidth=1.5;x.strokeRect(ux,uy,uw,uh);
   x.fillStyle='#111';x.font='800 15px '+F;x.textAlign='center';x.textBaseline='middle';x.fillText('#'+num(u),ux+uw/2,uy+uh/2-8);x.font='600 13px '+F;x.fillText(String(u.w),ux+uw/2,uy+uh/2+8);
   if(uh>60&&uw>30&&!isO){x.font='600 11px '+F;x.fillText(u.h+'',ux+8,uy+uh/2)}
   dims.push({x:ux,w:uw,t:u.w});
  });
  const dy=by+26;x.strokeStyle='#8a8577';x.lineWidth=1.2;x.beginPath();x.moveTo(bx,dy);x.lineTo(bx+L*s,dy);x.stroke();
  dims.forEach(d=>{x.beginPath();x.moveTo(d.x,dy-5);x.lineTo(d.x,dy+5);x.stroke();if(d.w>26){x.fillStyle='#333';x.font='600 11px '+F;x.textAlign='center';x.textBaseline='bottom';x.fillText(d.t,d.x+d.w/2,dy-4)}});
  x.beginPath();x.moveTo(bx+L*s,dy-5);x.lineTo(bx+L*s,dy+5);x.stroke();
  x.fillStyle='#15130f';x.font='800 15px '+F;x.textAlign='center';x.textBaseline='top';x.fillText(L+' سم',bx+L*s/2,by+52);
  x.save();x.translate(bx-14,by-RH*s/2);x.rotate(-Math.PI/2);x.textBaseline='bottom';x.fillText(RH+' سم',0,0);x.restore();
 });
 p=panel(5);frame(p,t('list'));
 const g=groups();x.font='700 15px '+F;x.textAlign='left';x.textBaseline='top';let yy=p.y+54;
 g.slice(0,22).forEach(it=>{x.fillStyle='#15130f';x.fillText('#'+it.ids.join(',#')+'  '+it.n+'  '+(it.w*10)+'x'+(it.d*10)+'x'+(it.h*10)+' mm  ×'+it.q+(it.dv?'  '+t('div')+' '+it.dv:''),p.x+22,yy);yy+=22});
 x.fillStyle='#6b675c';x.font='600 13px '+F;x.fillText(t('cutNote'),p.x+22,p.y+ph-48);
 x.fillStyle='#15130f';x.fillRect(0,H-46,W,46);x.fillStyle='#f5c21b';x.font='700 16px '+F;x.textAlign='left';x.textBaseline='middle';x.fillText('Btaa Alumetal  |  '+t('sTitle'),24,H-23);x.textAlign='right';x.fillStyle='#e8e4d8';x.fillText(new Date().toLocaleDateString(LANG==='ar'?'ar-EG':'en-GB')+'  ·  '+t('room')+' '+S.room.w+'×'+S.room.d+'  ·  1/1',W-24,H-23);
 return c}
/* ---------- hinge drilling table ---------- */
function hingeN(hmm){return hmm<=900?2:(hmm<=1600?3:(hmm<=2000?4:5))}
function hingeRows(){
 const out=[];
 S.units.forEach(function(u){
  parts(u).forEach(function(p){
   if(p[0]!=='pDoor')return;
   const h=p[1],w=p[2],q=p[3]||1;
   const n=hingeN(h);
   const pos=[];const top=100,bot=h-100;
   if(n===2){pos.push(top,bot)}
   else{pos.push(top);const step=(bot-top)/(n-1);for(let i=1;i<n-1;i++)pos.push(Math.round(top+step*i));pos.push(bot)}
   out.push({u:num(u),h:h,w:w,q:q,n:n,pos:pos,tot:n*q,hg:u.hg||'L'});
  });
 });
 return out;
}

/* ---------- drill sheet: hinge cup positions as DXF + CSV ---------- */
function drillPanels(){
 const rows=hingeRows(),out=[];
 rows.forEach(function(r){
  const hg=r.hg||'L',ud=(hg==='U'||hg==='D');
  const span=ud?r.w:r.h;
  const n=ud?hingeN(r.w):(r.n||hingeN(r.h));
  let pos;
  if(ud){pos=[];const top=100,bot=span-100;
   if(n===2)pos.push(top,bot);
   else{pos.push(top);const st=(bot-top)/(n-1);for(let i=1;i<n-1;i++)pos.push(Math.round(top+st*i));pos.push(bot)}}
  else pos=(r.pos||[]).slice();
  for(let i=0;i<(r.q||1);i++)out.push({u:r.u,w:r.w,h:r.h,n:n,pos:pos,hg:hg});
 });
 return out;
}
function drillDXF(){
 const P=drillPanels(); if(!P.length)return '';
 const M=40,G=26,SW=2440,SH=1220,R=17.5,EDGE=22.5;
 const ents=[];const layers=['SHEET','DOOR','DRILL','TEXT'];
 const line=(l,x1,y1,x2,y2)=>{ents.push('0','LINE','8',l,'10',x1.toFixed(1),'20',y1.toFixed(1),'30','0.0','11',x2.toFixed(1),'21',y2.toFixed(1),'31','0.0')};
 const rect=(l,x,y,w,h)=>{line(l,x,y,x+w,y);line(l,x+w,y,x+w,y+h);line(l,x+w,y+h,x,y+h);line(l,x,y+h,x,y)};
 const txt=(l,x,y,str,h)=>{ents.push('0','TEXT','8',l,'10',x.toFixed(1),'20',y.toFixed(1),'30','0.0','40',(h||22).toFixed(1),'1',String(str).replace(/[\r\n]+/g,' '))};
 const circ=(x,y)=>{ents.push('0','CIRCLE','8','DRILL','10',x.toFixed(1),'20',y.toFixed(1),'30','0.0','40',R.toFixed(1))};
 let no=0,ox=0,rx=M,ry=M,rh=0,cups=0;
 const newSheet=function(){no++;ox=(no-1)*(SW+160);rx=M;ry=M;rh=0;rect('SHEET',ox,0,SW,SH);txt('TEXT',ox+24,SH-46,'DRILL SHEET '+no+'   2440 x 1220 mm    cup D35   centre '+EDGE+' mm from hinge edge',32)};
 newSheet();
 P.sort(function(a,b){return b.h-a.h});
 P.forEach(function(p){
  const X=p.w,Y=p.h;
  if(X>SW-2*M||Y>SH-2*M){txt('TEXT',ox+rx,ry+20,'PANEL TOO BIG '+X+'x'+Y,26);ry+=60;rh=0;return}
  if(rx+X>SW-M){rx=M;ry+=rh+G;rh=0}
  if(ry+Y>SH-M){newSheet()}
  const px=ox+rx,py=ry;
  rect('DOOR',px,py,X,Y);
  const HG={L:'LEFT',R:'RIGHT',U:'TOP',D:'BOTTOM'}[p.hg]||'LEFT';
  txt('TEXT',px+8,py+Y-30,'#'+p.u+'  '+X+'x'+Y+'  hinge '+HG+'  x'+p.n,26);
  p.pos.forEach(function(d){
   let cx,cy;
   if(p.hg==='R'){cx=px+X-EDGE;cy=py+Y-d}
   else if(p.hg==='U'){cx=px+d;cy=py+Y-EDGE}
   else if(p.hg==='D'){cx=px+d;cy=py+EDGE}
   else {cx=px+EDGE;cy=py+Y-d}
   circ(cx,cy);cups++;
   line('DRILL',cx-26,cy,cx+26,cy);line('DRILL',cx,cy-26,cx,cy+26);
  });
  rx+=X+G;rh=Math.max(rh,Y);
 });
 txt('TEXT',0,-60,'TOTAL HINGE CUPS: '+cups+'   doors: '+P.length,40);
 let hdr='0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n9\n$EXTMIN\n10\n0.0\n20\n-120.0\n30\n0.0\n9\n$EXTMAX\n10\n'+(no*(SW+160))+'\n20\n'+SH+'\n30\n0.0\n0\nENDSEC\n';
 let tab='0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLAYER\n70\n'+layers.length+'\n';
 layers.forEach(function(l,i){tab+='0\nLAYER\n2\n'+l+'\n70\n0\n62\n'+(i===0?8:(i===2?1:(i===1?7:3)))+'\n6\nCONTINUOUS\n'});
 tab+='0\nENDTAB\n0\nENDSEC\n';
 return hdr+tab+'0\nSECTION\n2\nENTITIES\n'+ents.join('\n')+'\n0\nENDSEC\n0\nEOF\n';
}
function drillCSV(){
 const P=drillPanels();
 const HGN={L:'شمال',R:'يمين',U:'فوق',D:'تحت'};
 let c='unit,door width (mm),door height (mm),hinge edge,hinges per door,cup dia (mm),cup centre from edge (mm),positions from top (mm),total hinges\n';
 let tot=0;
 P.forEach(function(p){tot+=p.n;
  c+='#'+p.u+','+p.w+','+p.h+','+(HGN[p.hg]||'شمال')+','+p.n+',35,22.5,"'+p.pos.join(' · ')+'",'+p.n+'\n'});
 c+='TOTAL,,,,,,,,'+tot+'\n';
 return c;
}
function showDrill(){
 if(!S.units.length){toast(t('empty'));return}
 const P=drillPanels();
 if(!P.length){modal(head('تخريم المفصلات')+'<p style="color:#666">مفيش ضلف في التصميم.</p>',[{t:t('close'),f:closeM}]);return}
 const HGN={L:'شمال',R:'يمين',U:'فوق',D:'تحت'};
 let r='',tot=0;
 P.forEach(function(p,i){tot+=p.n;
  r+='<tr><td>'+(i+1)+'</td><td>#'+p.u+'</td><td>'+p.w+' × '+p.h+'</td><td>'+(HGN[p.hg]||'شمال')+'</td><td>'+p.n+'</td><td>'+p.pos.join(' · ')+'</td></tr>'});
 modal(head('تخريم المفصلات')+
  '<table class="wide" style="font-size:11px"><tr><th>#</th><th>الوحدة</th><th>الضلفة (عرض × طول)</th><th>جهة المفصلة</th><th>مفصلات</th><th>مسافات من أعلى الضلفة (مللي)</th></tr>'+r+'</table>'+
  '<p style="font-size:13px;margin-top:10px"><b>إجمالي المفصلات: '+tot+'</b> · كوب ٣٥ مللي، مركزه ٢٢.٥ مللي من حرف الضلفة.</p>'+
  '<p style="font-size:11px;color:#6b6455;line-height:1.8">ملف الدريل بيطلع كل ضلفة مستطيل بمقاسها، وعليها دواير الكوب Ø٣٥ في مكانها بالظبط، وعلامة صليب على المركز. الورشة تفتحه على أي برنامج CNC أو CAD.</p>',
  [{t:'دريل DXF',c:'y',f:function(){dlBlob(new Blob([drillDXF()],{type:'application/dxf'}),'drill-sheet.dxf')}},
   {t:'دريل CSV',f:function(){dlBlob(new Blob(['\ufeff'+drillCSV()],{type:'text/csv;charset=utf-8'}),'drill-sheet.csv')}},
   {t:t('close'),f:closeM}]);
}
function hingeTableHTML(){
 const rows=hingeRows();if(!rows.length)return '<p style="color:#666">مفيش ضلف في التصميم.</p>';
 let r='';let tot=0;
 rows.forEach(function(x,i){
  tot+=x.tot;
  const HGN={L:'شمال',R:'يمين',U:'فوق',D:'تحت'}[x.hg||'L']||'شمال';
  r+='<tr><td>'+(i+1)+'</td><td>#'+x.u+'</td><td>'+x.w+' × '+x.h+'</td><td>'+x.q+'</td><td>'+x.n+'</td>'
   +'<td>'+HGN+'</td><td>'+x.pos.join(' · ')+'</td><td>'+x.tot+'</td></tr>';
 });
 return '<table style="font-size:10.5px"><tr><th>#</th><th>الوحدة</th><th>الضلفة (عرض × طول مللي)</th><th>عدد الضلف</th><th>مفصلة لكل ضلفة</th><th>جهة المفصلة</th><th>مسافات المفصلات من أعلى الضلفة (مللي)</th><th>إجمالي المفصلات</th></tr>'+r+'</table>'
  +'<p style="font-size:13px;margin-top:10px"><b>إجمالي المفصلات: '+tot+'</b></p>'
  +'<p style="font-size:10.5px;color:#666;line-height:1.9"><b>معايير الورشة:</b> كوب المفصلة ٣٥ مللي، مركزه ٢٢.٥ مللي من حرف الضلفة. عدد المفصلات حسب طول الضلفة: لحد ٩٠ سم = ٢، لحد ١٦٠ سم = ٣، لحد ٢٠٠ سم = ٤، أكبر من كده = ٥. أول مفصلة على ١٠ سم من أعلى الضلفة وآخر واحدة على ١٠ سم من تحت، والباقي موزّع بالتساوي.</p>';
}
/* ---------- unit render shots for the client pack ---------- */
function snapFaces(){
 try{unitsG.children.forEach(function(gu){(gu.userData.faces||[]).forEach(function(f){
  for(var i=0;i<40;i++){
   if(f.drawer){const tz=f.pv.userData.bz+(f.open?0.34:0);f.pv.position.z+=(tz-f.pv.position.z)*0.22}
   else{const A=f.ax||'y',D=f.dir||-1;const tr=f.open?D*1.25:0;if(A==='x')f.pv.rotation.x+=(tr-f.pv.rotation.x)*0.22;else f.pv.rotation.y+=(tr-f.pv.rotation.y)*0.22}
  }})})}catch(e){}
}
function cropC3(pad){
 try{
  const cv=$('c3'),W=cv.width,H=cv.height;
  const c2=document.createElement('canvas');c2.width=W;c2.height=H;
  const x2=c2.getContext('2d');x2.drawImage(cv,0,0);
  const id=x2.getImageData(0,0,W,H).data;
  let x0=W,y0=H,x1=0,y1=0,found=false;
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){
   const i=(y*W+x)*4;
   if(id[i]<250||id[i+1]<250||id[i+2]<250){found=true;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  }
  if(!found||x1<=x0||y1<=y0)return '';
  const m=(pad===undefined?14:pad);
  x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(W-1,x1+m);y1=Math.min(H-1,y1+m);
  const c3c=document.createElement('canvas');c3c.width=x1-x0+1;c3c.height=y1-y0+1;
  c3c.getContext('2d').drawImage(c2,x0,y0,c3c.width,c3c.height,0,0,c3c.width,c3c.height);
  return c3c.toDataURL('image/jpeg',0.9);
 }catch(e){return ''}
}
function shotUnit(u,open,W,H,angoff){
 if(!R3)return '';
 const svO={tx:orb.tx,ty:orb.ty,tz:orb.tz,r:orb.r,th:orb.th,ph:orb.ph};
 const svSel=sel;sel=0;
 let _hid=[],_rgv=true;
 try{
  closeFaces(null);
  if(open){try{const gu=unitsG.children.find(function(g){return String(g.userData.uid)===String(u.id)});((gu&&gu.userData.faces)||[]).forEach(function(f){f.open=true})}catch(e){}}
  snapFaces();
  window.__noPF=1;
  try{
   _rgv=roomG.visible;roomG.visible=false;
   unitsG.children.forEach(function(g){
    if(String(g.userData.uid)===String(u.id)){g.visible=true}
    else if(g.visible){g.visible=false;_hid.push(g)}
   });
  }catch(e){}
  const pr=ren.getPixelRatio();ren.setPixelRatio(1.6);
  const _rot=((u.rot||0)%360+360)%360, _nx=Math.sin(_rot*Math.PI/180), _nz=Math.cos(_rot*Math.PI/180);
  const _cx=u.x*0.01, _cy=((u.e||0)+u.h*0.5)*0.01, _cz=u.y*0.01;
  let _bth=Math.atan2(_nx,_nz);
  try{
   const gu=unitsG.children.find(function(g){return String(g.userData.uid)===String(u.id)});
   const pvs=((gu&&gu.userData.faces)||[]).map(function(f){return f.pv}).filter(Boolean);
   if(gu&&pvs.length){
    const cand=[0,Math.PI/2,-Math.PI/2,Math.PI];
    for(let i=0;i<cand.length;i++){
     const th=_bth+cand[i];
     const ox=_cx+3*Math.sin(th), oz=_cz+3*Math.cos(th);
     const rc=new THREE.Raycaster(new THREE.Vector3(ox,_cy,oz),new THREE.Vector3(_cx-ox,0,_cz-oz).normalize(),0.05,6);
     const hh=rc.intersectObject(gu,true);
     let isF=false;
     if(hh.length){let o=hh[0].object;while(o){if(pvs.indexOf(o)>=0){isF=true;break}o=o.parent}}
     if(isF){_bth=th;break}
    }
   }
  }catch(e){}
  try{
   window.__shotTh=window.__shotTh||{};
   if(open&&window.__shotTh[u.id]!==undefined)_bth=window.__shotTh[u.id];
   else window.__shotTh[u.id]=_bth;
  }catch(e){}
  const _th=_bth+(angoff||0);
  let _ph=(u.h>140?1.26:(u.h>95?1.20:1.15));
  let dist=Math.min(2.9,Math.max(0.95,Math.max(u.w,u.d,u.h)/100*1.55+0.55));
  const _clear=function(d,ph,th){
   th=(th===undefined?_th:th);
   try{
    const sp=Math.sin(ph), ox=_cx+d*sp*Math.sin(th), oy=_cy+d*Math.cos(ph), oz=_cz+d*sp*Math.cos(th);
    const dir=new THREE.Vector3(_cx-ox,_cy-oy,_cz-oz).normalize();
    const rc=new THREE.Raycaster(new THREE.Vector3(ox,oy,oz),dir,0.05,Math.max(0.05,d-0.12));
    const hits=rc.intersectObjects(unitsG.children,true);
    for(let i=0;i<hits.length;i++){let o=hits[i].object,uid=null;
     while(o){if(o.userData&&o.userData.uid!=null){uid=o.userData.uid;break}o=o.parent}
     if(uid!=null&&String(uid)!==String(u.id))return false}
    return true;
   }catch(e){return true}
  };
  dist=Math.min(3.4,Math.max(1.0,Math.max(u.w,u.d,u.h)/100*1.35+0.85));
  orb.tx=_cx;orb.ty=_cy;orb.tz=_cz;orb.r=dist;orb.th=_th;orb.ph=_ph;
  cam3();ren.render(scene,cam);
  try{window.__lastShot={p:[+cam.position.x.toFixed(2),+cam.position.y.toFixed(2),+cam.position.z.toFixed(2)],t:[+orb.tx.toFixed(2),+orb.ty.toFixed(2),+orb.tz.toFixed(2)],r:+orb.r.toFixed(2),fov:+cam.fov.toFixed(1)}}catch(e){}
  try{window.__shlog=(window.__shlog||[]);window.__shlog.push({id:u.id,w:u.w,d:u.d,h:u.h,hid:_hid.length,vis:unitsG.children.filter(function(g){return g.visible}).length,r:dist,th:_th,px:cam.position.x,py:cam.position.y,pz:cam.position.z,tx:_cx,ty:_cy,tz:_cz,open:!!open})}catch(e){window.__shlogErr=String(e)}
  let url=$('c3').toDataURL('image/jpeg',0.9);
  const _cr=cropC3(12);if(_cr)url=_cr;
  ren.setPixelRatio(pr);
  return url;
 }catch(e){try{window.__shlog=(window.__shlog||[]);window.__shlog.push({ERR:String(e&&e.message||e),id:u&&u.id})}catch(_){}return ''}
 finally{
  window.__noPF=0;
  try{_hid.forEach(function(g){g.visible=true});roomG.visible=_rgv}catch(e){}
  try{Object.assign(orb,svO);sel=svSel;closeFaces(null);snapFaces();cam3()}catch(e){}
 }
}
function shotScene(W,H){
 if(!R3)return '';
 W=W||1240;H=H||700;
 const svO={tx:orb.tx,ty:orb.ty,tz:orb.tz,r:orb.r,th:orb.th,ph:orb.ph};
 try{
  closeFaces(null);snapFaces();
  window.__noPF=1;
  const pr=ren.getPixelRatio();ren.setPixelRatio(1);ren.setSize(W,H,false);
  try{frame3()}catch(e){}
  try{
   const RR=S.room,MM=0.01,asp=W/H;
   const cx=orb.tx,cz=orb.tz,cy=0.85;
   const hx=RR.w*MM/2,hz=RR.d*MM/2,hy=1.45,pts=[];
   for(let sx=-1;sx<2;sx+=2)for(let sy=0;sy<2;sy++)for(let sz=-1;sz<2;sz+=2)
    pts.push(new THREE.Vector3(cx+sx*hx,sy*hy,cz+sz*hz));
   const sp=Math.sin(orb.ph),ct=Math.cos(orb.ph);
   let lo=1.2,hi=45;
   for(let it=0;it<24;it++){
    const r=(lo+hi)/2;
    const tc=new THREE.PerspectiveCamera(48,asp,0.05,300);
    tc.position.set(cx+r*sp*Math.sin(orb.th),cy+r*ct,cz+r*sp*Math.cos(orb.th));
    tc.lookAt(cx,cy,cz);tc.updateMatrixWorld();tc.updateProjectionMatrix();
    let ok=true;
    for(let i=0;i<pts.length;i++){const v=pts[i].clone().project(tc);if(Math.abs(v.x)>0.90||Math.abs(v.y)>0.90){ok=false;break}}
    if(ok)hi=r;else lo=r;
   }
   orb.ty=cy;orb.r=hi;
  }catch(e){}
  cam3();
  cam.aspect=W/H;cam.fov=48;cam.updateProjectionMatrix();
  ren.render(scene,cam);
  try{const pf=panelFrame();window.__lastScene={r:+orb.r.toFixed(2),ph:+orb.ph.toFixed(2),th:+orb.th.toFixed(2),ty:+orb.ty.toFixed(2),fov:+cam.fov.toFixed(1),asp:+cam.aspect.toFixed(3),cw:$('c3').clientWidth,ch:$('c3').clientHeight,pf:pf?+pf.k.toFixed(2):0,cp:[+cam.position.x.toFixed(2),+cam.position.y.toFixed(2),+cam.position.z.toFixed(2)],W:W,H:H};}catch(e){}
  let url=$('c3').toDataURL('image/jpeg',0.9);
  try{
   const cv0=$('c3'), c2=document.createElement('canvas');
   c2.width=W;c2.height=H;
   const x2=c2.getContext('2d');x2.drawImage(cv0,0,0);
   const id=x2.getImageData(0,0,W,H).data;
   let x0=W,y0=H,x1=0,y1=0,found=false;
   for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){
    const i=(y*W+x)*4;
    if(id[i]<250||id[i+1]<250||id[i+2]<250){found=true;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
   }
   if(found&&x1>x0&&y1>y0){
    const m=18;
    x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(W-1,x1+m);y1=Math.min(H-1,y1+m);
    const c3c=document.createElement('canvas');c3c.width=x1-x0+1;c3c.height=y1-y0+1;
    c3c.getContext('2d').drawImage(c2,x0,y0,c3c.width,c3c.height,0,0,c3c.width,c3c.height);
    url=c3c.toDataURL('image/jpeg',0.9);
   }
  }catch(e){}
  ren.setPixelRatio(pr);ren.setSize(($('c3').clientWidth||800),($('c3').clientHeight||600),false);
  return url;
 }catch(e){return ''}
 finally{window.__noPF=0;try{Object.assign(orb,svO);cam3();render3()}catch(e){}}
}
function unitFaces(u){try{const gu=unitsG&&unitsG.children.find(function(g){return g.userData.uid===u.id});return ((gu&&gu.userData.faces)||[]).length}catch(e){return 0}}
function pkShots(){
 if(window.__pkDry){const a0=[{scene:'data:image/gif;base64,R0lGODlhAQABAAAAACw='}];S.units.forEach(function(u){a0.push({u:num(u),open:0,url:''});a0.push({u:num(u),open:1,url:''})});return a0}
 const out=[];
 out.push({scene:shotScene(1240,1520)});
 S.units.forEach(function(u){
  const nf=unitFaces(u);
  const c=shotUnit(u,false);
  out.push({u:num(u),open:0,url:c});
  if(nf>0){
   const oS=shotUnit(u,true);
   if(oS&&oS!==c)out.push({u:num(u),open:1,url:oS});
   else out.push({u:num(u),open:0,noface:1,alt:1,url:shotUnit(u,false,0,0,0.9)});
  } else out.push({u:num(u),open:0,noface:1,alt:1,url:shotUnit(u,false,0,0,0.9)});
 });
 try{render3()}catch(e){}
 return out;
}
function pkShotPages(shots){
 let h='';
 const scene=shots[0]&&shots[0].scene;
 if(scene)h+=pkPage(pkHead('صور المطبخ')+'<h2 style="margin-bottom:3mm">المطبخ كامل</h2><img src="'+scene+'" style="display:block;margin:0 auto;width:100%;height:auto;border:1px solid #d8d2c0">');
 const units=shots.slice(1);
 try{window.__pkStats={up:Math.ceil(units.length/4),imgs:units.length}}catch(e){}
 for(let i=0;i<units.length;i+=4){
  const chunk=units.slice(i,i+4);
  let cells='';
  chunk.forEach(function(s){
   cells+='<div style="text-align:center"><img src="'+s.url+'" style="width:100%;height:auto;border:1px solid #d8d2c0">'
    +'<div style="font-size:12px;font-weight:800;margin-top:2mm">وحدة #'+s.u+' · '+(s.noface?(s.alt?'مقفولة · زاوية تانية':'مفيش ضلف تفتح'):(s.open?'مفتوحة':'مقفولة'))+'</div></div>';
  });
  h+=pkPage(pkHead('صور الوحدات')+'<div style="display:grid;grid-template-columns:1fr 1fr;gap:7mm 6mm">'+cells+'</div>');
 }
 return h;
}
/* ---------- client PDF pack: cover / quote / plan / elevations / cut list ---------- */
function pkCss(){
 return '@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Tahoma,Arial;color:#15130f;direction:rtl;background:#fff}'
 +'.page{width:210mm;height:297mm;padding:14mm 13mm;page-break-after:always;position:relative;overflow:hidden}'
 +'.page:last-child{page-break-after:auto}'
 +'.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #f5c21b;padding-bottom:6px;margin-bottom:10px}'
 +'.hd b{font-size:15px}.hd span{font-size:11px;color:#555}'
 +'.ft{position:absolute;bottom:8mm;right:13mm;left:13mm;border-top:1px solid #ddd;padding-top:4px;font-size:10px;color:#666;display:flex;justify-content:space-between}'
 +'table{width:100%;border-collapse:collapse;font-size:11.5px}th{background:#15130f;color:#f5c21b;padding:6px;border:1px solid #15130f;text-align:center}'
 +'td{padding:5px;border:1px solid #d8d2c0;text-align:center}tr:nth-child(even) td{background:#faf8f1}'
 +'h1{font-size:30px;margin:0 0 6px}h2{font-size:17px;margin:0 0 10px;color:#8a6a00}'+'.unc{background:#f5c21b;color:#15130f;padding:1px 7px;border-radius:8px;font-size:10px;font-weight:800;white-space:nowrap}'
 +'img{width:100%;height:auto;border:1px solid #ddd}'
 +'.cov{background:#15130f;color:#fff;padding:22mm 16mm;border-radius:0}'
 +'.cov .k{color:#f5c21b;font-size:12px;letter-spacing:2px}'
 +'.cov .bx{margin-top:16mm;border-right:5px solid #f5c21b;padding-right:12px}'
 +'.cov .l{font-size:13px;color:#c9c5ba;margin-top:10px}'
 +'.cov .v{font-size:19px;color:#fff;font-weight:800}';
}
function pkPage(inner,ft){
 const bd=brand();
 return '<div class="page">'+inner+'<div class="ft"><span>'+t('title')+'</span><span>'+[bd.tel,bd.wa].filter(Boolean).join('  /  ')+'</span></div></div>';
}
function pkHead(title){
 const bd=brand();
 return '<div class="hd"><b>'+(bd.name||t('title'))+'</b><span>'+title+'  ·  '+new Date().toLocaleDateString('ar-EG')+'</span></div>';
}
function pkBuild(name,phone){
 const bd=brand();const q=quoteLines();const rows=cutRows();
 const _mrid=(S.mk||{}).row;const _mrow=MKT.find(function(x){return x.id===_mrid});const _mman=((S.mkp||{})[_mrid]!==undefined);
 const UNC=!!(_mrow&&_mrow.ok===0&&!_mman);
 const plan=window.__pkDry?'':drawPlanCanvas(1400,1000).toDataURL('image/png');
 const shop=window.__pkDry?'':shopCanvas('port').toDataURL('image/png');
 let h='<html dir="rtl"><head><meta charset="utf-8"><title>'+t('title')+'</title><style>'+pkCss()+'</style></head><body>';
 /* 1 cover */
 h+='<div class="page" style="padding:0"><div class="cov" style="height:150mm">'
  +'<div class="k">BTAA ALUMETAL</div><h1 style="margin-top:6mm;color:#fff">عرض تصميم مطبخ</h1>'
  +'<div style="width:60mm;height:4px;background:#f5c21b;margin:6mm 0"></div>'
  +'<div class="l">العميل</div><div class="v">'+(name||'—')+'</div>'
  +((phone&&String(phone).trim())?'<div class="l">موبايل</div><div class="v" style="font-size:16px">'+String(phone).trim()+'</div>':'')
  +'</div><div style="padding:14mm 16mm">'
  +'<table style="font-size:13px"><tr><th>الغرفة</th><th>عدد الوحدات</th><th>اللون</th><th>التاريخ</th></tr>'
  +'<tr><td>'+S.room.w+' × '+S.room.d+' × '+S.room.h+' سم</td><td>'+S.units.length+'</td><td>'+colName(S.front)+'</td><td>'+new Date().toLocaleDateString('ar-EG')+'</td></tr></table>'
  +'<p style="font-size:11.5px;color:#555;line-height:1.9;margin-top:8mm">الملف ده فيه: عرض السعر، مسقط المطبخ، الواجهات الأربع، وقايمة القطع التفصيلية.</p>'
  +'<p style="font-size:11.5px;color:#555;line-height:1.9">'+[bd.name||'',bd.addr||'',bd.tel?'ت: '+bd.tel:'',bd.wa?'واتساب: '+bd.wa:''].filter(Boolean).join('  ·  ')+'</p>'
  +'</div></div>';
 /* 1b render shots */
 try{if(!window.__noshots)h+=pkShotPages(pkShots())}catch(e){}
 /* 2 quote */
 let qr='';
 if(q&&q.rows&&q.rows.length){
  q.rows.forEach(function(r,i){const mk=UNC?'*':'';
   qr+='<tr><td>'+(i+1)+'</td><td>#'+r.ids.join(', #')+'</td><td>'+r.type+'</td><td>'+r.w+'×'+r.h+'</td><td>'+r.q+'</td><td>'+r.area.toFixed(2)+'</td><td>'+r.rate+mk+'</td><td>'+(r.line||0).toLocaleString('en-US')+mk+'</td></tr>'});
 }
 h+=pkPage(pkHead('عرض السعر')+'<h2>عرض سعر مبدئي</h2>'
  +'<table><tr><th>#</th><th>الوحدة</th><th>النوع</th><th>المقاس (سم)</th><th>العدد</th><th>المساحة (سم²)</th><th>سعر المتر</th><th>الإجمالي</th></tr>'+qr+'</table>'
  +'<p style="font-size:13px;margin-top:10px"><b>إجمالي المساحة: '+(q?cm2Of(q.area):'٠ سم²')+'</b>  ·  <b>الإجمالي التقديري: '+((q&&q.total)||0).toLocaleString('en-US')+'</b> '+(UNC?'<span class="unc">قيد التأكيد</span>':'')+'</p>'
  +(UNC?'<p style="font-size:11.5px;margin-top:4px"><span class="unc">قيد التأكيد</span> السعر ده مبني على صف «'+((_mrow&&_mrow.ar)||'')+'» وسعره لسه مش متأكد من الورشة. الأرقام اللي عليها * تقديرية وبتتثبت قبل التعاقد.</p>':'')
  +'<p style="font-size:11px;color:#666;line-height:1.9">الأسعار تقديرية وبتتحدد نهائي بعد المعاينة واختيار الخامات والأكوال. مش متضمن: النقل والتركيب إلا لو مكتوب.</p>'
  +(function(){const ap=appList();if(!ap.length)return '';
    let r='';ap.forEach(function(x){r+='<tr><td>'+x.ar+'</td><td>'+x.model+'</td><td>'+x.q+'</td></tr>'});
    return '<div style="margin-top:7mm"><h2 style="font-size:14px;margin-bottom:3mm">أجهزة من العميل — مش داخلة في السعر</h2>'
     +'<table style="font-size:11px"><tr><th>الجهاز</th><th>الموديل</th><th>العدد</th></tr>'+r+'</table>'
     +'<p style="font-size:10.5px;color:#666;margin-top:2mm">الأجهزة دي بيجيبها العميل ومش محسوبة في الإجمالي فوق.</p></div>'})());
 /* 3 plan */
 h+=pkPage(pkHead('مسقط المطبخ')+'<h2>مسقط أفقي</h2><img src="'+plan+'">');
 /* 3b nesting */
 try{if(!window.__noshots){const _np=nestPages();_np.forEach(function(_nu,ix){h+=pkPage(pkHead('خطة القص')+'<h2>خطة القص — صفحة '+(ix+1)+' من '+_np.length+'</h2><img src="'+_nu+'" style="width:100%">')})}}catch(e){}
 /* 4 elevations */
 h+=pkPage(pkHead('الواجهات')+'<h2 style="margin-bottom:4px">الواجهات الأربع وجدول الوحدات</h2><img src="'+shop+'" style="display:block;margin:0 auto;max-width:100%;max-height:238mm;width:auto">');
 /* 5 hinges */
 h+=pkPage(pkHead('تخريم المفصلات')+'<h2>جدول تخريم المفصلات</h2>'+hingeTableHTML());
 /* 6 cut list */
 let cr='';rows.forEach(function(r,i){cr+='<tr><td>'+(i+1)+'</td><td>'+t(r.n)+'</td><td>'+r.l+'</td><td>'+r.w+'</td><td>'+r.q+'</td><td>'+(r.fs||[]).join(' / ')+'</td><td>#'+r.us.join(',#')+'</td></tr>'});
 h+=pkPage(pkHead('قايمة القطع')+'<h2>قايمة القطع (مللي)</h2>'
  +'<table style="font-size:10.5px"><tr><th>#</th><th>القطعة</th><th>الطول</th><th>العرض</th><th>العدد</th><th>التشطيب</th><th>الوحدة</th></tr>'+cr+'</table>');
 if((S.units||[]).some(function(u){return u.k==='ap_heater'||u.vent})){h+=pkPage(pkHead('تنبيه')+'<h2>تنبيه: وحدة السخان مبدئية</h2><div style="background:#fff4d6;border:1px solid #e0b32a;color:#7a5b00;border-radius:3mm;padding:5mm;font-weight:800;line-height:1.9">وحدة السخان في هذا التصميم مبدئية ومش للتصنيع. مفيش فيها أي مقاس خلوص أو فتحات معتمد كمواصفة. لازم فني غاز مؤهل يشوف المكان ويقول ينفع يتقفل عليها ولا لأ قبل أي تنفيذ.</div>')}
 h+='</body></html>';
 try{const _pc=(h.match(/class="page"/g)||[]).length;h=h.split('@@TOTAL@@').join(String(_pc));}catch(e){}
 return h;
}
function pkPageCount(){
 try{window.__pkDry=1;window.__pkStats=null;const h=pkBuild('','');window.__pkDry=0;
  const st=window.__pkStats||{};
  return {total:(h.match(/class="page"/g)||[]).length,up:st.up||0,imgs:st.imgs||0}}catch(e){window.__pkDry=0;return {total:0,up:0,imgs:0}}
}
function pkOutline(st){
 const o=st||{};
 const parts=['غلاف','صورة المطبخ كامل','صور الوحدات ('+(o.imgs||0)+' صورة في '+(o.up||0)+' صفحات)','عرض السعر','مسقط','الواجهات','تخريم المفصلات','قايمة القطع'];
 return '<b>'+(o.total?String(o.total):'@@TOTAL@@')+' صفحة:</b> '+parts.join(' · ');
}
try{document.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest?ev.target.closest('#pkbtn'):null;if(!b)return;ev.preventDefault();try{printPack()}catch(e){toast('خطأ: '+e.message)}},true)}catch(e){}
function printPack(){
 if(!S.units.length){toast(t('empty'));return}
 let el=document.getElementById('pksheet');if(el)el.remove();
 el=document.createElement('div');el.id='pksheet';
 el.style.cssText='position:fixed;inset:0;z-index:430;background:rgba(10,9,7,.55);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Tahoma,Arial';
 el.innerHTML='<div style="background:#fbfaf6;border-radius:16px;width:min(360px,92vw);padding:16px;color:#15130f">'
  +'<b style="font-size:15px;color:#8a6a00">ملف العميل (PDF)</b>'
  +'<div style="font-size:12px;color:#6b675c;margin:6px 0 12px;line-height:1.8">'+pkOutline(pkPageCount())+'</div>'
  +'<input id="pkn" placeholder="اسم العميل" style="width:100%;box-sizing:border-box;border:1px solid #dcd5c2;border-radius:11px;padding:10px 12px;font-size:13px;margin-bottom:8px">'
  +'<input id="pkp" placeholder="موبايل العميل (اختياري)" style="width:100%;box-sizing:border-box;border:1px solid #dcd5c2;border-radius:11px;padding:10px 12px;font-size:13px;margin-bottom:12px">'
  +'<div style="display:flex;gap:8px"><button id="pkok" style="flex:1;background:#f5c21b;border:0;border-radius:12px;padding:12px;font-weight:800;font-size:14px">اطبع / احفظ PDF</button>'
  +'<button id="pkno" style="background:#eee9db;border:0;border-radius:12px;padding:12px 16px;font-size:13px">إلغاء</button></div></div>';
 document.body.appendChild(el);
 const close=function(){el.remove()};
 el.querySelector('#pkno').onclick=close;
 el.querySelector('#pkok').onclick=function(){
  const nm=el.querySelector('#pkn').value.trim(),ph=el.querySelector('#pkp').value.trim();
  close();
  const html=pkBuild(nm,ph);
  const w=window.open('','_blank');
  if(!w){toast('المتصفح منع النافذة، جرّب تاني');return}
  w.document.write(html);w.document.close();
  setTimeout(function(){try{w.focus();w.print()}catch(e){}},900);
 };
}
function showShop(){if(!S.units.length){toast(t('empty'));return}
 const c=shopCanvas(),url=c.toDataURL('image/png');
 modal('<b style="font-size:16px">'+t('sTitle')+'</b><div style="overflow:auto;-webkit-overflow-scrolling:touch;border:1px solid #e0d9c4;margin-top:8px"><img src="'+url+'" style="width:240%;max-width:none;display:block"></div>',[
  {t:t('save3d').replace('3D','PNG'),c:'y',f:()=>c.toBlob(b=>dlBlob(b,'shop-drawings.png'),'image/png')},
  {t:t('print'),f:()=>{const w=window.open('','_blank');if(!w){toast('popup blocked');return}w.document.write('<html><body style="margin:0"><img src="'+url+'" style="width:100%"></body></html>');w.document.close();setTimeout(()=>w.print(),400)}},
  {t:t('close'),f:closeM}])}
/* ---------- chrome ---------- */
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('lang').textContent=LANG==='ar'?'EN':'ع';go(step);$('hint').textContent=view==='2d'?t('hint2'):''}
if($('lang'))$('lang').onclick=()=>{LANG=LANG==='ar'?'en':'ar';localStorage.setItem('kd_lang',LANG);applyLang()};
if($('undo'))$('undo').onclick=()=>{const j=undoStack.pop();if(!j)return;redoStack.push(JSON.stringify(S));S=JSON.parse(j);if(!find(sel))sel=0;save();if(view==='2d')render2();else{build3();render3()}renderDock(true)};
function doRedo(){const j=redoStack.pop();if(!j)return toast('مفيش حاجة للإعادة');undoStack.push(JSON.stringify(S));S=JSON.parse(j);if(!find(sel))sel=0;save();if(view==='2d')render2();else{build3();render3()}renderDock(true)}
new ResizeObserver(()=>{if(view==='2d')render2();else render3()}).observe($('stage'));
/* ---------- اقترح رصّة تلقائي (قواعد حسابية، بدون أي خدمة خارجية) ---------- */
const ANAME={A:'خلفي',B:'أمامي',C:'شمال',D:'يمين'};
function aDef(k){return CAT.find(c=>c.k===k)}
function aLen(cfg,w){return (w==='A'||w==='B')?cfg.w:cfg.d}
function aClamp(v,a,b){return Math.max(a,Math.min(b,v))}
function aCfg(){
 const g=(id,d)=>{const e=document.getElementById(id);const v=e?+e.value:0;return (isFinite(v)&&v>0)?v:d};
 const sel=(id,d)=>{const e=document.getElementById(id);return e&&e.value?e.value:d};
 return {w:aClamp(g('wrw',S.room.w),150,900),d:aClamp(g('wrd',S.room.d),150,900),h:S.room.h||265,
  ww:sel('awwall','A'),wp:Math.max(0,g('awpos',40)),wwid:aClamp(g('aww',120),60,300),
  dw:sel('adwall','C'),dp:Math.max(0,g('adpos',20)),dwid:aClamp(g('adw',90),70,200)};
}
function aSeq(cfg,wall,keys,anchorK,anchorC){
 const L=aLen(cfg,wall);const ws=keys.map(k=>aDef(k).w);const total=ws.reduce((x,y)=>x+y,0);
 if(total>L-4)return null;
 let start;
 if(anchorK&&keys.indexOf(anchorK)>=0){const i=keys.indexOf(anchorK);const before=ws.slice(0,i).reduce((x,y)=>x+y,0);start=anchorC-before-ws[i]/2}
 else start=Math.max(2,(L-total)/2);
 if(start<2)start=2;if(start+total>L-2)start=L-2-total;
 if(start<2)return null;
 let a=start;const out=[];keys.forEach((k,i)=>{out.push({k:k,wall:wall,a:Math.round(a)});a+=ws[i]});
 return out;
}
function aSideWall(cfg,main){
 const cand=main==='A'?['C','D']:main==='B'?['C','D']:main==='C'?['A','B']:['A','B'];
 return cand.sort((p,q)=>aLen(cfg,q)-aLen(cfg,p));
}
function aBuild(cfg,shape){
 const win={a:cfg.wp,w:cfg.wwid};
 const winC=win.a+win.w/2;
 const units=[];
 const main=cfg.ww;
 const mainKeys=['b40','hb60','b40','sk80','b40','fr70'];
 const run=aSeq(cfg,main,mainKeys,'sk80',aClamp(winC,80,aLen(cfg,main)-80));
 if(!run)return {bad:'الحيطة ' + ANAME[main] + ' قصيرة على الرصّة الأساسية (محتاج ' + 290 + ' سم على الأقل)'};
 units.push(...run);
 const sides=aSideWall(cfg,main);
 const sideKeys=['t60','b60','dr60','b80'];
 const sideRuns=[];
 if(shape==='L'||shape==='U'){
  const n=shape==='L'?1:2;
  for(let i=0;i<n;i++){
   const w=sides[i];if(!w)continue;
   const L=aLen(cfg,w);
   const keys=sideKeys.filter((k,j)=>j<2||L>=240);
   const seg=aSeq(cfg,w,keys);
   if(seg&&seg.length){seg.forEach(u=>u.a+=62);const over=seg.filter(u=>u.a+aDef(u.k).w>L-2);if(!over.length){units.push(...seg);sideRuns.push({wall:w,len:seg.reduce((s,u)=>s+aDef(u.k).w,0)})}}
  }
 }
 if(shape==='S'){
  if(cfg.d>=350)units.push({k:'is180',wall:'island',a:0});
  else{const w=main==='A'?'B':main==='B'?'A':main==='C'?'D':'C';
   const seg=aSeq(cfg,w,['b60','dr60','b80']);
   if(seg)units.push(...seg)}
 }
 // wall units + hood
 const winSpan=[win.a-5,win.a+win.w+5];
 run.forEach(u=>{
  const d=aDef(u.k);if(d.kind!=='base'&&d.kind!=='sink'&&d.kind!=='hob'&&d.kind!=='drawer')return;
  const a0=u.a,a1=u.a+d.w;
  if(d.kind==='hob'){units.push({k:(d.w>=90?'hd90':'hd60'),wall:main,a:u.a});return}
  if(a1<winSpan[0]||a0>winSpan[1]){const wk=d.w>=70?'w60':d.w>=50?'w40':'w30';if(d.w>=40)units.push({k:wk,wall:main,a:u.a})}
 });
 return {units:units,main:main,win:win,sideRuns:sideRuns};
}
function aValidate(cfg,p,shape){
 const bad=[];const byWall={};
 p.units.forEach(u=>{const d=aDef(u.k);const lay=u.wall==='island'?'i':LAYER(d.kind);const key=u.wall+':'+lay;(byWall[key]=byWall[key]||[]).push({u:u,d:d})});
 for(const key in byWall){
  const arr=byWall[key].slice().sort((x,y)=>x.u.a-y.u.a);
  for(let i=1;i<arr.length;i++){if(arr[i].u.a<arr[i-1].u.a+arr[i-1].d.w-0.5)bad.push('تداخل بين وحدتين على الحيطة '+ANAME[arr[i].u.wall])}
 }
 // door
 const doorA0=cfg.dp,doorA1=cfg.dp+cfg.dwid;
 p.units.filter(u=>u.wall===cfg.dw).forEach(u=>{const d=aDef(u.k);if(u.a<doorA1-1&&u.a+d.w>doorA0+1)bad.push('وحدة فوق فتحة الباب')});
 // window
 const winA0=cfg.wp,winA1=cfg.wp+cfg.wwid;
 const sink=p.units.find(u=>aDef(u.k).kind==='sink');
 if(sink){const sc=sink.a+aDef(sink.k).w/2;if(sc<winA0||sc>winA1)bad.push('الحوض مش تحت الشباك')}
 else bad.push('مفيش حوض');
 p.units.filter(u=>LAYER(aDef(u.k).kind)==='w').forEach(u=>{const d=aDef(u.k);if(u.wall===cfg.ww&&u.a<winA1+5&&u.a+d.w>winA0-5)bad.push('وحدة علوية فوق الشباك')});
 // hob counters
 const hob=p.units.find(u=>aDef(u.k).kind==='hob');
 if(!hob)bad.push('مفيش بوتاجاز');
 else{
  const base=p.units.filter(u=>u.wall===hob.wall&&['base','sink','hob','drawer'].includes(aDef(u.k).kind));
  const left=base.find(u=>Math.abs((u.a+aDef(u.k).w)-hob.a)<2);
  const right=base.find(u=>Math.abs(u.a-(hob.a+aDef(hob.k).w))<2);
  if(!left||aDef(left.k).w<30)bad.push('مفيش ٣٠ سم يمين البوتاجاز');
  if(!right||aDef(right.k).w<30)bad.push('مفيش ٣٠ سم شمال البوتاجاز');
  if(!p.units.some(u=>aDef(u.k).kind==='hood'&&Math.abs(u.a-hob.a)<2))bad.push('الشفاط مش فوق البوتاجاز');
 }
 // fridge at end
 const fr=p.units.find(u=>aDef(u.k).kind==='fridge');
 if(!fr)bad.push('مفيش تلاجة');
 else{const same=p.units.filter(u=>u.wall===fr.wall&&['base','sink','hob','drawer','tall','fridge'].includes(aDef(u.k).kind));
  const beyond=same.filter(u=>u!==fr&&u.a>fr.a+aDef(fr.k).w-2);if(beyond.length)bad.push('التلاجة مش آخر الرصّة')}
 // aisle
 if(shape==='U'){const gap=cfg.w-120;if(gap<100)bad.push('الممر بين الرصّتين '+Math.round(gap)+' سم (لازم ١٠٠)')}
 if(shape==='L'){const gap=cfg.d-60;if(gap<100)bad.push('الممر أمام الرصّة '+Math.round(gap)+' سم (لازم ١٠٠)')}
 if(shape==='S'){
  if(cfg.d>=350){const g1=(cfg.d-90)/2;if(g1<100)bad.push('الممر حوالين البنك '+Math.round(g1)+' سم (لازم ١٠٠)')}
  else{const gap=cfg.d-120;if(gap<100)bad.push('الممر بين الرصّتين '+Math.round(gap)+' سم (لازم ١٠٠)')}
 }
 return Array.from(new Set(bad));
}
function aPlan(cfg,shape){
 const p=aBuild(cfg,shape);if(p.bad)return {shape:shape,bad:p.bad};
 const bad=aValidate(cfg,p,shape);
 return {shape:shape,bad:bad,units:p.units,cfg:cfg};
}
function aName(s){return s==='L'?'رصّة L':s==='U'?'رصّة U':'حيطة واحدة + بنك'}
function aSummary(pl){
 const g={};pl.units.forEach(u=>{const d=aDef(u.k);if(u.wall==='island')return;(g[u.wall]=g[u.wall]||[]).push(d.k)});
 return Object.keys(g).map(w=>'حيطة '+ANAME[w]+': '+g[w].length+' وحدة ('+g[w].reduce((s,k)=>s+aDef(k).w,0)+' سم)').join(' · ');
}
const AMET={aisle_CD:'الممر بين الرصّتين',aisle_AB:'الممر بين الرصّتين',aisle_island_back:'الممر ورا الجزيرة',aisle_island_front:'الممر قدام الجزيرة',sink_under_window:'الحوض تحت الشباك',hood_covers_hob:'الشفاط فوق البوتاجاز',hob_left:'سطح شمال البوتاجاز',hob_right:'سطح يمين البوتاجاز',hob_flank:'سطح جانب البوتاجاز',door_clear:'مسافة الباب',total_len:'طول الرصّة'};
function aRender(){
 const out=document.getElementById('aout');if(!out)return;
 const E=window.KitchenLayoutEngine;
 if(!E){out.innerHTML='<div class="acard bad"><b>المحرك مش محمّل</b><span>محتاج إعادة تحميل الصفحة</span></div>';return}
 const cfg=aCfg();
 const res=E.generate({count:3,room:{w:cfg.w,d:cfg.d,h:cfg.h},window:{wall:cfg.ww,off:cfg.wp,w:cfg.wwid},door:{wall:cfg.dw,off:cfg.dp,w:cfg.dwid}});
 window.__plans=res.layouts;window.__ctx=res.ctx;
 let h='';
 if(!res.layouts.length){
  const cand=E.candidates({room:{w:cfg.w,d:cfg.d,h:cfg.h},window:{wall:cfg.ww,off:cfg.wp,w:cfg.wwid},door:{wall:cfg.dw,off:cfg.dp,w:cfg.dwid}});
  h+='<div class="acard bad"><b>مفيش رصّة عدّت القواعد بالمقاسات دي</b><span>'+(cand.candidates||[]).slice(0,3).map(c=>(c.name||c.id)+': '+((c.issues||[]).map(x=>x.msg).slice(0,2).join(' · ')||'')).join('<br>')+'</span></div>';
  out.innerHTML=h;return;
 }
 res.layouts.forEach((L,i)=>{
  const m=L.validation.metrics||{};
  const lines=[];
  Object.keys(AMET).forEach(k=>{if(typeof m[k]==='number'&&/aisle|hob|door/.test(k))lines.push(AMET[k]+': '+Math.round(m[k])+' سم')});
  const walls=['A','B','C','D'].filter(w=>(L.walls[w]||[]).length).map(w=>'حيطة '+ANAME[w]+': '+L.walls[w].length+' وحدة ('+L.walls[w].reduce((s,u)=>s+(E.LIB[u.code]?E.LIB[u.code].w:0),0)+' سم)');
  if(L.island)walls.push('جزيرة '+L.island.code);
  h+='<div class="acard"><b>'+L.name+'</b><span>'+walls.join(' · ')+'</span>'+(lines.length?'<span>'+lines.join(' · ')+'</span>':'')+'<i>✓ كل القواعد عدّت: الحوض تحت الشباك · الشفاط فوق البوتاجاز · الممر · التلاجة في النهاية · مفيش تعارض مع الباب</i><button class="btn" data-plan="'+i+'">افتح في المصمم</button></div>';
 });
 out.innerHTML=h;
}
function aApply(L,ctx){
 if(!L)return;
 const E=window.KitchenLayoutEngine;if(!E)return;
 const mk=S.mk,front=S.front,counter=S.counter,handle=S.handle,floor=S.floor,light=S.light,real=S.real,_wc=S.wallCol,_cl=S.ceil,_ft=S.floorTile,_wt=S.wallTile,_fi=S.floorImg,_wi=S.wallImg;
 snap();
 const d=E.toDesign(L,ctx||window.__ctx);
 S=Object.assign({},d,{mk:mk,front:front,counter:counter,handle:handle,floor:floor,light:light,real:real,wallCol:_wc,ceil:_cl,floorTile:_ft,wallTile:_wt,floorImg:_fi,wallImg:_wi});
 S.nid=(S.units||[]).reduce((mx,u)=>Math.max(mx,u.id||0),0)+1;
 // لو المحرك ما حطّش تلاجة، نضيفها آخر أوسع حيطة
 try{
  const hasFr=(S.units||[]).some(u=>u.kind==='fridge');
  if(!hasFr){
   const def=CAT.find(c=>c.k==='fr70');
   let put=null;
   ['A','B','C','D'].forEach(function(w){
    if(put)return;
    const L2=(w==='A'||w==='B')?S.room.w:S.room.d;
    for(let a=0;a+def.w<=L2;a+=5){
     const t=Object.assign({},def,{id:-1,e:0,rot:0,x:0,y:0,hid:0,col:null});t.cat=def.c;delete t.c;
     try{setAlong(t,w,a)}catch(e){continue}
     const b=uBox(t);
     if(freePlaceBox(b.x0,b.y0,t.w,t.d)){put={w:w,a:a};return}
    }
   });
   if(put){const u=Object.assign({},def,{id:S.nid++,e:0,rot:0,x:0,y:0,hid:0});u.cat=def.c;delete u.c;u.col=null;setAlong(u,put.w,put.a);S.units.push(u)}
  }
 }catch(e){}
 sel=0;save();
 wizHide();setView('3d');
 try{build3();frame3();render3();renderDock(true)}catch(e){}
 setTimeout(()=>{try{orb.th=-0.30;orb.ph=1.36;frame3();render3()}catch(e){}},160);
 toast('الرصّة جاهزة: '+L.name);
}
document.addEventListener('click',e=>{
 const b=e.target.closest?e.target.closest('[data-plan]'):null;
 if(b){const i=+b.dataset.plan;if(window.__plans&&window.__plans[i])aApply(window.__plans[i],window.__ctx);return}
 if(e.target&&e.target.id==='agen'){aRender();return}
});
function aAutoDemo(shape){
 const q=new URLSearchParams(location.search);
 const n=(k,d)=>{const v=+q.get(k);return isFinite(v)&&v>0?v:d};
 const cfg={room:{w:n('pw',340),d:n('pd',300),h:265},window:{wall:q.get('ww')||'A',off:n('wp',40),w:n('wwid',120)},door:{wall:q.get('dw')||'C',off:n('dp',20),w:n('dwid',90)}};
 const E=window.KitchenLayoutEngine;
 if(!E)return;
 const res=E.generate({count:3,room:cfg.room,window:cfg.window,door:cfg.door});
 if(!res.layouts.length){toast('مفيش رصّة عدّت القواعد بالمقاسات دي');return}
 const pick=res.layouts.filter(L=>L.id===shape)[0]||res.layouts[0];
 aApply(pick,res.ctx);
}

/* ---------- مكتبة الأجهزة الحقيقية (موديلات CC0 بمقاسات السوق) ---------- */
const APPL=[
 {k:'ap_cooker',ar:'بوتاجاز غاز ٦٠',w:60,d:60,h:93,model:'Otcha Standard 60 Gas Cooker',src:'بي تك',spec:'60×60×60 سم',lic:'CC0 — Innerscene'},
 {k:'ap_hood60',ar:'شفاط ٦٠',w:60,d:48,h:14,glb:'chimney-cooker-hood-91152edc',model:'Fresh Classic Built-In Flat Hood 20860',src:'بي تك',spec:'60×48×13.5 سم',lic:'CC0 — Innerscene',e:150},
 {k:'ap_sink80',ar:'حوض هانز ٨٠',w:80,d:46,h:20,e:70,glb:'kitchen-sink-d805e687',model:'هانز H-80-46 ستانلس ٣٠٤',src:'هانز',spec:'80×46 سم',lic:'CC0 — Kenney'},
 {k:'ap_sink39',ar:'حوض هانز ٣٩',w:48,d:39,h:20,e:70,glb:'kitchen-sink-d805e687',model:'هانز H 39-48B هاند ميد',src:'هانز',spec:'39×48 سم',lic:'CC0 — Kenney'},
 {k:'ap_fridge',ar:'تلاجة ٧٠',w:70,d:72,h:167,glb:'kitchen-fridge-01d555e1',model:'Sharp SJ-58C(ST)',src:'بي تك',spec:'70×72×167 سم',lic:'CC0 — Kenney'},
 {k:'ap_oven60',ar:'فرن بلت إن ٦٠',w:60,d:56,h:60,glb:'built-in-single-oven-2eb3feda',model:'Ocean OEOF 68 I TC',src:'بي تك',spec:'59.5×56.5×59.5 سم',lic:'CC0 — Innerscene'},
 {k:'ap_washer',ar:'غسالة ملابس أوتوماتيك ٦٠',w:60,d:60,h:85,model:'غسالة أمامية ٦٠',src:'—',spec:'60×60×85 سم',lic:'—'},
 {k:'ap_heater',ar:'سخان غاز ٤٠ (مبدئي)',w:40,d:25,h:60,model:'سخان غاز ٤٠ لتر — مكان مبدئي مش للتصنيع',src:'—',spec:'مقاس مبدئي 40×25×60 سم',lic:'—'},
 {k:'ap_dw60',ar:'غسالة أطباق ٦٠',w:60,d:60,h:85,glb:'60-cm-built-in-dishwasher-closed-4b23aede',model:'Ariston DFN436X',src:'٢ ب',spec:'60×59.8×85 سم',lic:'CC0 — Innerscene'},
 {k:'ap_micro',ar:'ميكروويف',w:49,d:41,h:29,glb:'kitchen-microwave-58aa78fb',model:'Smart SMW254ARR',src:'بي تك',spec:'48.5×41×29.3 سم',lic:'CC0 — Kenney',e:150}
];
APPL.forEach(a=>{if(!CAT.find(c=>c.k===a.k))CAT.push({k:a.k,nmAr:a.ar,nmEn:a.ar,c:'app',kind:'appliance',w:a.w,d:a.d,h:a.h,e:a.e||0})});

/* ---------- appliances: procedural meshes, real brand sizes ---------- */
function mkAppl(g,u,w,h,d){
 const k=u.k||'';
 const steel=mat('#c9ced3',{m:0.85,r:0.32}),dark=mat('#1c1e20',{m:0.3,r:0.5}),blk=mat('#111214',{m:0.2,r:0.6}),
       glass=mat('#0d1418',{m:0.6,r:0.12}),grey=mat('#8b9095',{m:0.6,r:0.45}),white=mat('#eef1f3',{m:0.4,r:0.5}),
       bar=mat('#9aa1a7',{m:0.9,r:0.2});
 const fz=d/2, t=0.012;
 const body=(m)=>{B(w,h,d,m||steel,0,h/2,0,g)};
 const barH=(y,wd,z)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,wd,10),bar);b.rotation.z=Math.PI/2;b.position.set(0,y,z||fz+0.03);g.add(b)};
 const barV=(x,y0,y1,z)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,Math.abs(y1-y0),10),bar);b.position.set(x,(y0+y1)/2,z||fz+0.03);g.add(b)};
 if(k==='ap_cooker'){
  body(steel);
  B(w,h*0.42,0.02,dark,0,h*0.21,fz-0.008,g);
  B(w*0.86,h*0.3,0.006,glass,0,h*0.2,fz+0.004,g);
  B(w*0.9,0.03,0.02,bar,0,h*0.36,fz+0.02,g);
  B(w,0.09,d*0.98,blk,0,h*0.68,0,g);
  for(let i=0;i<4;i++){const kn=new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.016,0.022,12),bar);kn.rotation.x=Math.PI/2;kn.position.set(-w*0.33+i*w*0.22,h*0.68,fz+0.008);g.add(kn)}
  B(w,h*0.28,0.03,steel,0,h*0.88,-fz+0.015,g);
  B(w*0.98,0.008,d*0.9,blk,0,h+0.004,0,g);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(p=>{const r=0.085;const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.01,18),grey);c.position.set(p[0]*w*0.24,h+0.01,p[1]*d*0.22);g.add(c);
   const b2=new THREE.Mesh(new THREE.TorusGeometry(r*0.55,0.006,6,16),blk);b2.rotation.x=Math.PI/2;b2.position.set(p[0]*w*0.24,h+0.018,p[1]*d*0.22);g.add(b2)});
 }
 else if(k==='ap_washer'){
  const wm=mat('#f4f5f6',{r:0.42,m:0.12}),wmD=mat('#e6e8ea',{r:0.4,m:0.1});
  body(wm);
  B(w,0.10,d*0.99,wmD,0,h-0.05,0,g);
  B(w*0.24,0.055,0.014,mat('#d3d7db',{r:0.35}),-w*0.30,h-0.05,fz+0.005,g);
  const wk=new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.032,20),bar);
  wk.rotation.x=Math.PI/2;wk.position.set(w*0.29,h-0.055,fz+0.014);g.add(wk);
  B(w*0.30,0.018,0.008,mat('#2b2f33',{r:0.3}),w*0.02,h-0.062,fz+0.004,g);
  const wd=new THREE.Mesh(new THREE.TorusGeometry(w*0.235,0.02,10,40),mat('#dcdfe2',{r:0.24,m:0.5}));
  wd.position.set(0,h*0.50,fz+0.012);g.add(wd);
  const wg2=new THREE.Mesh(new THREE.CircleGeometry(w*0.215,32),mat('#1d2226',{r:0.12,m:0.35}));
  wg2.position.set(0,h*0.50,fz+0.018);g.add(wg2);
  const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.07,10),bar);
  wh.rotation.z=Math.PI/2;wh.position.set(w*0.245,h*0.50,fz+0.036);g.add(wh);
 }
 else if(k==='ap_heater'){
  /* السخان جسم ثابت ٤٠×٢٥×٦٠ جوه الوحدة، والوحدة أكبر منه عشان يبقى فيه خلوص — أيمن ١١ ديسمبر */
  const hw=mat('#f2f4f6',{r:0.4,m:0.1}),hwD=mat('#c9ced3',{r:0.5,m:0.3});
  const hW=Math.min(w-0.10,0.40),hH=Math.min(h-0.10,0.60),hD=Math.min(d-0.05,0.25);
  const hy=(h-hH)/2;
  B(hW,hH,hD,hw,0,hy+hH/2,0,g);
  B(hW*0.88,hH*0.045,hD*0.92,hwD,0,hy+hH*0.07,0,g);
  B(hW*0.92,hH*0.04,hD*0.92,hwD,0,hy+hH-0.025,0,g);
  /* باب السخان: لوح مستوي غامق في الفتحة، مش شكل بارز (أيمن ١١ ديسمبر) */
  B(hW*0.80,hH*0.54,0.012,mat('#2c3238',{r:0.35,m:0.25}),0,hy+hH*0.55,hD/2-0.005,g);
  for(let _i=1;_i<4;_i++)B(hW*0.72,0.008,0.014,mat('#4d555d',{r:0.4,m:0.35}),0,hy+hH*0.55-hH*0.16+_i*hH*0.11,hD/2-0.004,g);
  B(hW*0.3,0.02,0.01,mat('#3a3f44',{r:0.4}),0,hy+hH*0.86,hD/2+0.006,g);
  const hp1=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.1,10),bar);hp1.position.set(-hW*0.22,hy+hH*0.06,hD*0.55);g.add(hp1);
  const hp2=hp1.clone();hp2.position.x=hW*0.22;g.add(hp2);
  /* مدخنة ومواسير الغاز — السخان غاز (أيمن ١١ ديسمبر) */
  const flueM=mat('#b9bec4',{r:0.45,m:0.55});
  const fl=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.34,14),flueM);
  fl.position.set(0,hy+hH+0.17,-hD*0.28);g.add(fl);
  const flc=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.03,14),flueM);
  flc.position.set(0,hy+hH+0.005,-hD*0.28);g.add(flc);
  const gp=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.10,10),mat('#c9a227',{r:0.4,m:0.7}));
  gp.position.set(hW*0.30,hy+hH*0.12,hD*0.52);g.add(gp);
 }
 else if(k==='ap_hood60'){
  B(w*0.32,h*0.98,d*0.42,steel,0,h*0.49,-d*0.28,g);
  const cn=new THREE.Mesh(new THREE.BoxGeometry(w,h*0.18,d*0.92),steel);cn.position.set(0,h*0.09,0);g.add(cn);
  B(w*0.92,0.006,d*0.9,blk,0,-0.002,0,g);
 }
 else if(k==='ap_sink80'){
  B(w,0.03,d,steel,0,0.015,0,g);
  B(w*0.78,0.16,d*0.7,dark,0,0.11,0,g);
  B(w*0.74,0.004,d*0.66,mat('#6f7a82',{m:0.9,r:0.2}),0,0.03,0,g);
  const tp=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,0.26,10),bar);tp.position.set(0,0.16,-d*0.26);g.add(tp);
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.16,10),bar);sp.rotation.x=Math.PI/2;sp.position.set(0,0.28,-d*0.26+0.08);g.add(sp);
 }
 else if(k==='ap_fridge'){
  body(white);
  B(w-0.02,h*0.62,d*0.02,white,0,h*0.68,fz,g);
  B(w-0.02,h*0.34,d*0.02,white,0,h*0.17,fz,g);
  barV(w*0.4,h*0.42,h*0.9,fz+0.03);barV(w*0.4,h*0.06,h*0.3,fz+0.03);
  B(w*0.9,0.004,0.01,dark,0,h*0.5,fz+0.002,g);
 }
 else if(k==='ap_oven60'){
  body(dark);
  B(w-0.03,h-0.03,0.01,grey,0,h/2,fz,g);
  B(w*0.82,h*0.62,0.008,glass,0,h*0.4,fz+0.008,g);
  B(w*0.86,0.028,0.02,bar,0,h*0.78,fz+0.02,g);
  B(w-0.04,0.07,0.012,blk,0,h*0.92,fz+0.008,g);
 }
 else if(k==='ap_dw60'){
  body(steel);
  B(w-0.02,h-0.02,0.012,steel,0,h/2,fz,g);
  B(w-0.04,0.1,0.014,blk,0,h-0.07,fz+0.01,g);
  B(w*0.86,0.026,0.02,bar,0,h*0.8,fz+0.03,g);
  B(w-0.06,0.004,0.01,dark,0,h*0.62,fz+0.004,g);
 }
 else if(k==='ap_micro'){
  body(dark);
  B(w*0.66,h-0.04,0.012,glass,0,h/2,fz+0.006,g);
  B(w*0.3,h-0.06,0.014,blk,w*0.33,h/2,fz+0.008,g);
  B(w*0.86,0.02,0.02,bar,-w*0.05,h*0.9,fz+0.02,g);
 }
 else if(k==='ap_base'){const C3B=col3(u);body(mat(C3B.f,{r:0.55}))}
 else{body(grey)}
}

let APLOADER=null;const APCACHE={};
async function apLoader(){
 if(!APLOADER){const m=await import('./GLTFLoader.js');APLOADER=new m.GLTFLoader()}
 return APLOADER
}
function apFill(u,group){
 const d=APPL.find(a=>a.k===u.k);if(!d)return;
 const fill=()=>{
  const g=APCACHE[d.glb];
  if(!g||!group)return false;
  const box=new THREE.Box3().setFromObject(g.scene),s=box.getSize(new THREE.Vector3());
  const sx=(u.w*0.01)/Math.max(0.001,s.x),sy=(u.h*0.01)/Math.max(0.001,s.y),sz=(u.d*0.01)/Math.max(0.001,s.z);
  const k=Math.min(sx,sy,sz);
  const cl=g.scene.clone(true);
  cl.scale.setScalar(k);
  const b2=new THREE.Box3().setFromObject(cl);const c2=b2.getCenter(new THREE.Vector3());
  cl.position.set(-c2.x, -b2.min.y, -c2.z);
  cl.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  group.children.forEach(c=>{if(c.userData&&c.userData.ph)c.visible=false});
  group.add(cl);
  return true
 };
 if(fill())return;
 apLoader().then(L=>{
  if(APCACHE[d.glb]){fill();return}
  L.load('./models/'+d.glb+'.glb',gl=>{APCACHE[d.glb]=gl;if(!fill()&&group){}} ,undefined,()=>{})
 }).catch(()=>{})
}

try{var _ms=document.createElement('style');_ms.id='kdMobFix';_ms.textContent='@media (max-width:480px){#dock .row.nav{position:sticky!important;bottom:0!important;left:auto!important;right:auto!important;z-index:30!important;background:#f8f6f0!important;box-shadow:0 -10px 18px -6px #ffffffcc!important;border-top:1px solid #e2dccb!important}}';document.head.appendChild(_ms)}catch(e){}
/* boot */
load();
/* نسخة العميل: من غير بناء محرر التصميم خالص، الصفحة بتتعرض على طول */
if(window.__clientMode){try{clientBoot()}catch(e){}}
else{applyBrandUI();try{if(sessionStorage.getItem('kdUtbOff')==='1')document.body.classList.add('utb-off');utbApply();const _s=document.getElementById('utbShow');if(_s)_s.onclick=function(){utbSet(false);try{utbUp()}catch(e){}}}catch(e){}}
if(!S.win)S.win={wall:'A',pos:60,w:120};
const _q=new URLSearchParams(location.search);
if(_q.get('mk')){S.mk={p:_q.get('p')||'k25e',d:_q.get('d')||'single',m:_q.get('m')||'alu',mA:_q.get('mA')||'fiber',mB:_q.get('mB')||'fiber',row:'r1'};if(!S.units.length)build('luxe')}
if(!S.mk){S.mk={p:'k25e',d:'single',m:'alu',mA:'fiber',mB:'fiber',row:'r1'}}
if(_q.get('auto')){try{aAutoDemo(_q.get('auto'))}catch(e){}}
if(_q.get('cat')){cat=_q.get('cat');setTimeout(()=>{try{renderDock()}catch(e){}},900)}
if(_q.get('appl')){setTimeout(()=>{try{snap();S.units=[];S.nid=1;S.room.w=420;S.room.d=340;let x=5;APPL.forEach(a=>{const u=Object.assign({},a,{id:S.nid++,e:a.e||0,rot:0,x:0,y:0,hid:0,cat:'app',kind:'appliance'});setAlong(u,'A',x);S.units.push(u);x+=a.w+4});save();build3();frame3();render3();renderDock(true);console.log('APPL '+S.units.length)}catch(e){console.log('APPL ERR '+e.message)}},700)}

else if(!S.units.length&&!/#[dc]=/.test(location.hash)&&!localStorage.getItem('kd1')){build('luxe');try{tidyDefault();tidyDefault();save()}catch(e){}}
const qs=new URLSearchParams(location.search);
if(qs.get('tpl'))build(qs.get('tpl'));
if(qs.get('lang'))LANG=qs.get('lang');
applyLang();
/* الصفاية لازم تتزامن أول ما البرنامج يفتح، وإلا الزرار يقول شغالة والمشهد فاضي (أيمن ٩ ديسمبر) */
try{setTimeout(function(){try{refresh()}catch(e){}},300)}catch(e){}
/* ---------- side suggestion panel ---------- */
(function(){
 if(document.getElementById('sidep'))return;
 const sp=document.createElement('div');sp.id='sidep';
 const lays=[['','غرفة فاضية'],['straight','حيطة واحدة'],['L','حيطتين L'],['U','٣ حيطان U'],['island','جزيرة']];
 const ST='stroke="#d8d8c8" stroke-width="1.4" fill="none"';
 const shp=[
  ['D','ضلفة','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+'/><circle cx="13" cy="11" r="1.1" fill="#d8d8c8"/>'],
  ['G','زجاج','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+'/><rect x="5" y="5" width="8" height="12" rx="1" fill="#8fb6c9" opacity=".55"/><path d="M5 13l8-6" '+ST+'/>'],
  ['O','مفتوح','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+' stroke-dasharray="3 2"/><path d="M3 12h12" '+ST+'/>'],
  ['V','نص ضلفة','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+'/><path d="M2 12h14" '+ST+'/><circle cx="13" cy="8" r="1.1" fill="#d8d8c8"/>'],
  ['F','ستانلس','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+'/><path d="M4 7h10M4 11h10M4 15h10" '+ST+' stroke="#9fb3c2"/>'],
  ['M','فتحة','<rect x="2" y="2" width="14" height="18" rx="1.5" '+ST+'/><rect x="5" y="5" width="8" height="8" rx="1" fill="#2a2a24" stroke="#d8d8c8" stroke-width="1.2"/>']
 ];
 sp.innerHTML='<div class="spt">رصّات</div><button data-lp="1" class="spbig"><svg width="18" height="18" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="7" height="6" rx="1.5"/><rect x="14" y="14" width="7" height="6" rx="1.5"/></svg><span>الرصّات</span></button>'+
  '<div class="spt">أشكال وحدات</div>'+shp.map(x=>'<button data-s="'+x[0]+'" class="spb"><svg width="18" height="22" viewBox="0 0 18 22">'+x[2]+'</svg><span>'+x[1]+'</span></button>').join('');
 sp.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lp){try{openLays()}catch(err){}}
  else if(b.dataset.l!==undefined){try{relayout(b.dataset.l);setPanel(false)}catch(err){}}
  else if(b.dataset.s){const u=find(sel);if(!u){toast('اختار وحدة الأول');return}
   snap();const n=Math.max(1,(u.lay||'D').split('|').length);u.lay=Array(n).fill(b.dataset.s).join('|');save();refresh()}
 });
 document.body.appendChild(sp);document.body.classList.add('side');
 const tab=document.createElement('button');tab.id='spTab';tab.type='button';tab.setAttribute('aria-label','فتح أو قفل البانل الجانبي');
 const arw=o=>o?'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>':'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
 function spSet(open,persist){document.body.classList.toggle('sp-closed',!open);tab.innerHTML=arw(open);tab.setAttribute('aria-expanded',open?'true':'false');
  if(persist){try{localStorage.setItem('kdSpOpen',open?'1':'0')}catch(e){}}
  setTimeout(()=>{try{render3()}catch(e){}},280)}
 tab.onclick=()=>spSet(document.body.classList.contains('sp-closed'),true);
 document.body.appendChild(tab);
 let _o=window.innerWidth>=700;try{const v=localStorage.getItem('kdSpOpen');if(v!==null)_o=(v==='1')}catch(e){}
 spSet(_o,false);
})();


/* ---------- icon bars ---------- */


/* ---------- layouts page ---------- */
const LAYCARDS=[
 ['','غرفة فاضية','من غير وحدات','<rect x="6" y="6" width="48" height="36" rx="2"/><path d="M6 42h48" stroke-dasharray="3 3"/>'],
 ['straight','حيطة واحدة','وحدات على حيطة واحدة','<rect x="6" y="6" width="48" height="36" rx="2"/><rect x="12" y="8" width="36" height="7" rx="1" fill="#f5c518" stroke="none"/>'],
 ['L','حيطتين L','زاوية على حيطتين','<rect x="6" y="6" width="48" height="36" rx="2"/><rect x="12" y="8" width="30" height="7" rx="1" fill="#f5c518" stroke="none"/><rect x="8" y="15" width="7" height="21" rx="1" fill="#f5c518" stroke="none"/>'],
 ['U','٣ حيطان U','تلات حيطان + ممر','<rect x="6" y="6" width="48" height="36" rx="2"/><rect x="12" y="8" width="36" height="7" rx="1" fill="#f5c518" stroke="none"/><rect x="8" y="15" width="7" height="20" rx="1" fill="#f5c518" stroke="none"/><rect x="45" y="15" width="7" height="20" rx="1" fill="#f5c518" stroke="none"/>'],
 ['island','جزيرة','حيطة واحدة + جزيرة','<rect x="6" y="6" width="48" height="36" rx="2"/><rect x="12" y="8" width="36" height="7" rx="1" fill="#f5c518" stroke="none"/><rect x="22" y="26" width="16" height="9" rx="1" fill="#f5c518" stroke="none"/>']
];
function openLays(){
 let el=document.getElementById('laysPage');
 if(!el){
  el=document.createElement('div');el.id='laysPage';
  el.innerHTML='<div class="lphead"><b>الرصّات</b><button id="lpX" aria-label="قفل">×</button></div><div class="lpgrid">'+
   LAYCARDS.map(c=>'<button class="lpc" data-l="'+c[0]+'"><svg viewBox="0 0 60 48">'+c[3]+'</svg><b>'+c[1]+'</b><span>'+c[2]+'</span></button>').join('')+'</div>';
  document.body.appendChild(el);
  el.addEventListener('click',e=>{
   const x=e.target.closest('#lpX');if(x){closeLays();return}
   const c=e.target.closest('.lpc');if(!c)return;
   closeLays();
   try{relayout(c.dataset.l);setPanel(false);toast('تم ترتيب الوحدات جوه نفس الغرفة')}catch(err){toast('مش قادر أرص: '+err.message)}
  });
 }
 el.classList.add('on');
}
function closeLays(){const el=document.getElementById('laysPage');if(el)el.classList.remove('on')}

const IC={
 panel:'<svg viewBox="0 0 24 24"><path d="M4 5h6v14H4z"/><path d="M14 5h6v14h-6z"/></svg>',
 cube:'<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 3v18M4 7.5l8 4.5 8-4.5"/></svg>',
 ruler:'<svg viewBox="0 0 24 24"><path d="M3 9l6-6 12 12-6 6z"/><path d="M8 8l2 2M11 11l2 2M5 11l2 2"/></svg>',
 layers:'<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg>',
 focus:'<svg viewBox="0 0 24 24"><path d="M4 8V5h3M20 8V5h-3M4 16v3h3M20 16v3h-3"/><circle cx="12" cy="12" r="2.4"/></svg>',
 expand:'<svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.6"/></svg>',
 undo:'<svg viewBox="0 0 24 24"><path d="M9 7H5V3"/><path d="M5 7a8 8 0 1113 7"/></svg>',
 save:'<svg viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3M8 14h8v7H8z"/></svg>',
 lang:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18"/></svg>',
 cut:'<svg viewBox="0 0 24 24"><path d="M6 3l12 12M18 3L6 15"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/></svg>',
 dup:'<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h8"/></svg>',
 del:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
 rot:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 11-3-6"/><path d="M20 4v5h-5"/></svg>',
 div:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h8"/></svg>',
 color:'<svg viewBox="0 0 24 24"><path d="M12 3l7 7-7 7-7-7z"/><path d="M12 17v4"/></svg>',
 ct:'<svg viewBox="0 0 24 24"><path d="M3 8h18M3 8v3h18V8M6 11v9M18 11v9"/></svg>',
 refresh:'<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 11-2.3-5.7"/><path d="M20 4v5h-5"/></svg>',
 ai:'<svg viewBox="0 0 24 24"><path d="M12 4l1.8 4.7L18.5 10l-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.3z"/><path d="M18 16l.9 2.1L21 19l-2.1.9L18 22l-.9-2.1L15 19l2.1-.9z"/></svg>'
};
function barBtn(icon,label,fn,extra){const b=document.createElement('button');b.className='ib'+(extra||'');b.type='button';b.innerHTML=IC[icon]+'<span class="tb">'+label+'</span>';b.setAttribute('aria-label',label);b.onclick=fn;return b}

/* ==== build 74: مكتبات على الطلب ==== */
const LIBS=[
 {id:'units', n:'الوحدات', d:'قواعد وأحواض وبوتاجازات ودواليب حائط وعلوي', g:()=>CAT},
 {id:'profiles', n:'القطاعات', d:'قطاعات الألوميتال وسُمك الحديد للجسم', g:()=>MKP},
 {id:'mats', n:'الخامات', d:'ألوميتال وMDF وفيبر وخامات الوشوش', g:()=>MATS},
 {id:'colors', n:'الألوان', d:'ألوان الوشوش والرخام والتشطيبات والأرضيات', g:()=>[FR,CT,FIN,FL]},
 {id:'acc', n:'الأكسسوارات', d:'مفصلات ومجاري ومقابض وستانلس', g:()=>ACC},
 {id:'doors', n:'الأبواب والزجاج', d:'تصميمات الأبواب والزجاج والجرار', g:()=>MKD}
];
function kdLibState(){try{return JSON.parse(localStorage.getItem('kdLibs')||'{}')||{}}catch(e){return {}}}
function kdLibSave(o){try{localStorage.setItem('kdLibs',JSON.stringify(o))}catch(e){}}
function kdLibOn(id){const st=kdLibState();if(id==='units'&&st.units===undefined)return true;return !!st[id]}
function kdLibSize(id){try{const L=LIBS.filter(x=>x.id===id)[0];if(!L)return 0;return new Blob([JSON.stringify(L.g())]).size}catch(e){return 0}}
function kdKB(id){const b=kdLibSize(id);return b<1024?(b+' بايت'):(Math.round(b/1024)+' كيلوبايت')}
function libGateHTML(id){const L=LIBS.filter(x=>x.id===id)[0];const nm=L?L.n:id;
 return '<div style="padding:12px;text-align:center;font-size:13px;line-height:1.7">حمّل مكتبة '+nm+' الأول'+
  '<button class="btn y" data-golib="'+id+'" style="display:block;width:100%;margin-top:9px;padding:10px;font-size:14px">افتح المكتبات</button></div>'}

/* ==== build 76: نسخ العملاء والمقارنة ==== */
function kdVers(){try{const a=JSON.parse(localStorage.getItem('kdVers')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function kdVersSave(a){try{localStorage.setItem('kdVers',JSON.stringify(a))}catch(e){}}
function versStats(s){
 const U=(s&&s.units)||[];let m=0,up=0,lo=0,prof=0;
 U.forEach(function(u){m+=u.w;try{if(LAYER(u.kind)==='w')up++;else lo++}catch(_){lo++}
  try{parts(u).forEach(function(pp){if(pp[0]==='pDoor'||pp[0]==='pDrw'||pp[0]==='pShelf')return;prof+=(+pp[1]||0)*(+pp[3]||0)})}catch(_){}});
 return {n:U.length,m:Math.round(m),up:up,lo:lo,prof:Math.round(prof/100),room:(((s.room&&s.room.w)||0)+'×'+((s.room&&s.room.d)||0)),col:String((s&&s.front)||'').toUpperCase(),lay:(({straight:'خط واحد',L:'زاوية L',U:'حرف U'})[(s&&s.lay)||'straight']||'خط واحد')};
}
function showVers(){
 let el=document.getElementById('versheet'); if(el)el.remove();
 el=document.createElement('div'); el.id='versheet';
 el.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#fbfaf6;direction:rtl;display:flex;flex-direction:column;font-family:Tahoma,Arial;color:#15130f;overflow:hidden';
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top,0px) + 10px) 12px 8px;border-bottom:1px solid #e6e0ce;background:#fff"><b style="font-size:14px;color:#8a6a00">نسخ العملاء</b><span style="flex:1"></span><button data-vx="1" style="width:34px;height:34px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:16px;color:#15130f">×</button></div>'+
  '<div style="padding:8px 12px;display:flex;gap:6px;align-items:stretch;background:#fff;border-bottom:1px solid #e6e0ce"><input id="vname" placeholder="اسم العميل أو المشروع" style="flex:1 1 0;min-width:0;box-sizing:border-box;background:#fbfaf6;border:1px solid #dcd5c2;border-radius:11px;padding:10px 12px;font-size:13px;color:#15130f"><button id="vsave" style="flex:0 0 auto;white-space:nowrap;padding:10px 12px;border-radius:11px;border:none;background:#f5c21b;color:#15130f;font-weight:800;font-size:12.5px">احفظ الحالية</button></div>'+
  '<div style="padding:0 12px 10px;display:flex;gap:6px;background:#fff;border-bottom:1px solid #e6e0ce"><button id="vexp" style="flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px solid #dcd5c2;background:#fbfaf6;border-radius:11px;padding:9px 4px;font-size:12px;color:#15130f;cursor:pointer">⬇ صدّر ملف</button><button id="vimp" style="flex:1 1 0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:1px solid #dcd5c2;background:#fbfaf6;border-radius:11px;padding:9px 4px;font-size:12px;color:#15130f;cursor:pointer">⬆ استورد ملف</button><input id="vfile" type="file" accept=".json,application/json" hidden></div>'+
  '<div id="vlist" style="flex:1;overflow-y:auto;padding:10px 10px 24px"></div>';
 document.body.appendChild(el);
 window.__expJSON=function(){return JSON.stringify(S)};
 window.__impJSON=function(txt){try{const o=JSON.parse(txt);if(!o||!o.room||!o.units||!o.units.length)return 'bad';S=o;save();return 'ok'}catch(e){return 'ERR '+e.message}};
 try{
  el.querySelector('#vexp').onclick=function(){dlBlob(new Blob([window.__expJSON()],{type:'application/json'}),'kitchen-design.json')};
  el.querySelector('#vimp').onclick=function(){el.querySelector('#vfile').click()};
  el.querySelector('#vfile').onchange=function(ev){const f=ev.target.files&&ev.target.files[0];if(!f)return;const rd=new FileReader();
   rd.onload=function(){const r=window.__impJSON(String(rd.result));
    if(r==='ok'){try{go(2)}catch(e){}try{el.remove();showVers()}catch(e){}toast('تم استيراد التصميم')}
    else toast('الملف ده مش تصميم صالح')};
   rd.readAsText(f)};
 }catch(e){}
 const list=el.querySelector('#vlist');
 const cmp=[];
 const draw=function(){
  const V=kdVers();
  if(!V.length){list.innerHTML='<div style="text-align:center;color:#6b6455;font-size:12.5px;padding:30px 18px;line-height:1.9">مفيش نسخ محفوظة لسه.<br>اكتب اسم العميل فوق واضغط «احفظ الحالية».</div>';return}
  list.innerHTML=V.map(function(v,i){
   const st=versStats(v.S);const on=cmp.indexOf(v.id)>=0;
   const pv=V[i+1]?versStats(V[i+1].S):null;let chg='أول نسخة محفوظة',chgHot=false;
   if(pv){const dl=[];const dn=st.n-pv.n,dm=st.m-pv.m,dp=st.prof-pv.prof;
    if(dn)dl.push((dn>0?'+':'')+dn+' وحدة');
    if(dm)dl.push((dm>0?'+':'')+dm+' سم عروض');
    if(dp)dl.push((dp>0?'+':'')+dp+' م بروفيل');
    if(st.col!==pv.col)dl.push('اللون');
    if(st.lay!==pv.lay)dl.push('الرصة');
    if(st.room!==pv.room)dl.push('الغرفة');
    chg=dl.length?('اتغيّر: '+dl.join(' · ')):'زي اللي قبلها بالظبط';chgHot=dl.length>0;}
   return '<div style="border:1px solid '+(on?'#f5c21b':'#e2dbc8')+';border-radius:12px;background:#fff;padding:8px 9px;margin-bottom:7px">'+
    '<div style="display:flex;align-items:center;gap:6px"><b style="font-size:13px">'+hsc(v.name)+'</b><span style="flex:1"></span><span style="font-size:9.5px;color:#6b6455">'+new Date(v.ts).toLocaleString('ar-EG',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})+'</span></div>'+
    '<div style="font-size:10.5px;color:#4a453a;margin-top:4px;line-height:1.6">'+st.n+' وحدة · '+st.room+' سم · '+st.up+' علوي / '+st.lo+' أرضي · '+st.m+' سم عروض · بروفيل ≈'+st.prof+' م</div>'+
    '<div style="display:flex;align-items:center;gap:6px;margin-top:3px"><span style="display:inline-block;width:11px;height:11px;border-radius:3px;border:1px solid #ccc;background:'+(st.col||'#fff')+'"></span><span style="font-size:9.5px;color:#6b6455;direction:ltr">'+st.col+'</span><span style="font-size:9.5px;color:#8a6a00;font-weight:800">'+st.lay+'</span></div>'+
    '<div style="font-size:10px;margin-top:4px;font-weight:800;color:'+(chgHot?'#8a6a00':'#6b6455')+'">'+chg+'</div>'+
    '<div style="font-size:11px;color:#6b6455;margin-top:3px;direction:ltr;text-align:right">'+st.col+'</div>'+
    '<div style="display:flex;gap:5px;margin-top:6px">'+
     '<button data-act="open" data-i="'+i+'" style="flex:1 1 0;min-width:0;padding:7px 4px;border-radius:9px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:11.5px;font-weight:800;color:#15130f">افتح</button>'+
     '<button data-act="cmp" data-i="'+i+'" style="flex:1 1 0;min-width:0;padding:7px 4px;border-radius:9px;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#f5c21b':'#fff')+';font-size:11.5px;font-weight:800;color:#15130f">'+(on?'مختارة للمقارنة':'قارن')+'</button>'+
     '<button data-act="del" data-i="'+i+'" style="flex:1 1 0;min-width:0;padding:7px 4px;border-radius:9px;border:1px solid #e6cfcf;background:#fff;color:#a33;font-size:11.5px;font-weight:800">حذف</button>'+
    '</div></div>';
  }).join('')+ (cmp.length===2?cmpHTML():'');
  list.querySelectorAll('[data-act]').forEach(function(b){b.onclick=function(){
   const V2=kdVers(),i=+b.dataset.i,v=V2[i];if(!v)return;const a=b.dataset.act;
   if(a==='open'){
    try{snap()}catch(_){}
    S=JSON.parse(JSON.stringify(v.S));
    try{save()}catch(_){} try{refresh()}catch(_){} try{render2()}catch(_){} try{renderDock(true)}catch(_){}
    el.remove();toast('فتحت نسخة: '+v.name);return;
   }
   if(a==='del'){V2.splice(i,1);kdVersSave(V2);const k=cmp.indexOf(v.id);if(k>=0)cmp.splice(k,1);draw();toast('اتمسحت');return;}
   if(a==='cmp'){const k=cmp.indexOf(v.id);if(k>=0)cmp.splice(k,1);else{if(cmp.length>=2)cmp.shift();cmp.push(v.id)}draw();return;}
  }});
  const cx=list.querySelector('[data-cmpclose]');if(cx)cx.onclick=function(){cmp.length=0;draw()};
 };
 const cmpHTML=function(){
  const V=kdVers(),A=V.filter(function(v){return v.id===cmp[0]})[0],B=V.filter(function(v){return v.id===cmp[1]})[0];
  if(!A||!B)return '';
  const a=versStats(A.S),b=versStats(B.S);
  const row=function(l,x,y,d){const same=(String(x)===String(y));return '<tr><td style="padding:6px;border:1px solid #e6e0ce;font-size:11.5px;color:#6b6455;text-align:right">'+l+'</td><td style="padding:6px;border:1px solid #e6e0ce;font-size:11.5px;text-align:center'+(same?'':';background:#fff6d6')+'">'+x+'</td><td style="padding:6px;border:1px solid #e6e0ce;font-size:11.5px;text-align:center'+(same?'':';background:#fff6d6')+'">'+y+'</td></tr>'};
  return '<div style="border:1px solid #e0b100;border-radius:14px;background:#fff;padding:10px;margin-top:4px">'+
   '<div style="display:flex;align-items:center"><b style="font-size:12.5px;color:#8a6a00">مقارنة</b><span style="flex:1"></span><button data-cmpclose="1" style="border:1px solid #dcd5c2;background:#f4f1e8;border-radius:9px;padding:6px 10px;font-size:11px;color:#15130f">قفل</button></div>'+
   '<table style="width:100%;border-collapse:collapse;margin-top:8px"><tr><td style="border:1px solid #e6e0ce"></td><td style="border:1px solid #e6e0ce;padding:6px;font-size:11.5px;font-weight:800;text-align:center">'+hsc(A.name)+'</td><td style="border:1px solid #e6e0ce;padding:6px;font-size:11.5px;font-weight:800;text-align:center">'+hsc(B.name)+'</td></tr>'+
    row('الغرفة (سم)',a.room,b.room)+row('عدد الوحدات',a.n,b.n)+row('علوية',a.up,b.up)+row('أرضية',a.lo,b.lo)+row('مجموع العروض (سم)',a.m,b.m)+row('الرصة',a.lay,b.lay)+
    '<tr><td style="padding:6px;border:1px solid #e6e0ce;font-size:11.5px;color:#6b6455;text-align:right">اللون</td><td style="padding:6px;border:1px solid #e6e0ce;text-align:center"><span style="display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid #ccc;background:'+a.col+';vertical-align:-2px"></span> <span style="font-size:10.5px;direction:ltr">'+a.col+'</span></td><td style="padding:6px;border:1px solid #e6e0ce;text-align:center"><span style="display:inline-block;width:14px;height:14px;border-radius:4px;border:1px solid #ccc;background:'+b.col+';vertical-align:-2px"></span> <span style="font-size:10.5px;direction:ltr">'+b.col+'</span></td></tr>'+
   '</table></div>';
 };
 el.querySelector('[data-vx]').onclick=function(){el.remove()};
 el.querySelector('#vsave').onclick=function(){
  const nm=(el.querySelector('#vname').value||'').trim()||('عميل '+new Date().toLocaleDateString('ar-EG'));
  const V=kdVers();
  V.unshift({id:'v'+Date.now().toString(36),name:nm,ts:Date.now(),S:JSON.parse(JSON.stringify(S))});
  kdVersSave(V.slice(0,40));
  el.querySelector('#vname').value='';
  draw();toast('اتحفظت نسخة: '+nm);
 };
 draw();
}
function showLibs(hl){
 const st=kdLibState();
 let h='<div style="font-size:16px;font-weight:800;margin-bottom:2px">المكتبات</div>'+
  '<div style="font-size:12px;color:#6b6558;margin-bottom:10px">نزّل اللي هتستخدمه بس. التحميل مرة واحدة وبيتخزن على الجهاز.</div>';
 LIBS.forEach(function(L){const on=(L.id==='units'&&st.units===undefined)?true:!!st[L.id];
  h+='<div class="libcard" data-lib="'+L.id+'" style="border:1.5px solid '+(hl===L.id?'#e8b100':'#d8d2bf')+';border-radius:11px;padding:7px 9px;margin:6px 0;display:flex;gap:8px;align-items:center;background:'+(hl===L.id?'#fffbe9':'#fff')+'">'+
   '<div style="flex:1;min-width:0"><b style="font-size:13.5px">'+L.n+'</b>'+
   '<div style="font-size:11px;color:#6b6558;line-height:1.4">'+L.d+'</div>'+
   '<div style="font-size:11px;margin-top:3px;color:#8a8474">'+kdKB(L.id)+' · '+(on?'<span style="color:#1a7f37;font-weight:700">متحمّلة</span>':'<span style="color:#a15c00">مش متحمّلة</span>')+'</div></div>'+
   (on?'<button class="btn libdel" data-lib="'+L.id+'" style="padding:8px 12px;font-size:12.5px;white-space:nowrap">مسح</button>'
      :'<button class="btn y libget" data-lib="'+L.id+'" style="padding:8px 12px;font-size:12.5px;white-space:nowrap">تحميل</button>')+'</div>'});
 const tot=LIBS.reduce((a,L)=>a+kdLibSize(L.id),0);
 h+='<div style="font-size:11.5px;color:#8a8474;margin-top:6px">كل المكتبات مع بعض: '+Math.round(tot/1024)+' كيلوبايت · المقاسات دي حجم البيانات قبل الضغط</div>';
 modal(h,[{t:'إغلاق',f:closeM}]);
 const md=document.getElementById('mdoc');if(!md)return;
 md.querySelectorAll('.libget').forEach(function(b){b.onclick=function(){const s2=kdLibState();s2[b.dataset.lib]=1;kdLibSave(s2);const L=LIBS.filter(x=>x.id===b.dataset.lib)[0];toast('اتحمّلت مكتبة '+(L?L.n:''));showLibs(b.dataset.lib)}});
 md.querySelectorAll('.libdel').forEach(function(b){b.onclick=function(){const s2=kdLibState();delete s2[b.dataset.lib];kdLibSave(s2);toast('اتمسحت المكتبة');showLibs(b.dataset.lib)}});
 md.querySelectorAll('[data-golib]').forEach(function(b){b.onclick=function(){closeM();showLibs(b.dataset.golib)}});
}
/* ==== build 74: ألوان الدهانات + السقف + الحيطة + الإضاءة ==== */
const PAL=[['#F7F4EC','أوف وايت'],['#EFE7DA','بيج'],['#E4DCCB','كريمي'],['#D9D2C3','رملي'],['#C9C3B6','حجري'],['#B7B0A3','جريج'],
 ['#9AA39B','سيدج'],['#A9B7C0','سماوي باهت'],['#C4A79A','طيني'],['#B8A88F','كرافت'],['#8E9AA6','أزرق دخاني'],['#6E7B6B','زيتوني'],
 ['#4A4F52','فحمي'],['#2B2B2B','أسود مط'],['#E8DFC8','شامبانيا'],['#D6C7A1','ذهبي فاتح']];
const WALN={A:'أ',B:'ب',C:'ج',D:'د'};
const ROOMPRESETS=[{n:'أبيض بيج',w:'#F3EFE6',f:'#D9D2C3',c:'#F7F4EC'},{n:'رمادي',w:'#D5D8D6',f:'#9AA0A2',c:'#EDEEEA'},{n:'خشبي',w:'#E8DFC8',f:'#B08A5E',c:'#F5EFE2'},{n:'رملي',w:'#EFE7DA',f:'#C9C3B6',c:'#F7F4EC'}];
const LITY=[['spotg','سبوت أرضي'],['spotc','سبوت سقف'],['ledcab','شريط LED تحت الدواليب'],['ledhid','شريط LED مخفي'],['pend','أباجورة معلقة'],['chand','ثريا'],['incab','إضاءة داخل الدولاب']];
let LT='spotc',LTK=4000,LV=1;
function swr(list,cur,id){return '<div class="chips" id="'+id+'">'+list.map(function(c,i){return '<button type="button" data-i="'+i+'" aria-label="'+c[1]+'" title="'+c[1]+'" style="background:'+c[0]+'" class="'+((cur||'').toLowerCase()===c[0].toLowerCase()?'on':'')+'"></button>'}).join('')+'</div>'}
function kTcol(k){return k<=3000?0xffd2a1:(k<=4600?0xfff1dc:0xdfeeff)}
function kTname(k){return k<=3000?'دافي':(k<=4600?'طبيعي':'بارد')}
function lightName(t){const f=LITY.filter(x=>x[0]===t)[0];return f?f[1]:t}
function addLight(t){
 const u=find(sel),R2=S.room;
 let x=R2.w/2,y=R2.d/2,h=R2.h;
 if(u){x=u.x+u.w/2;y=u.y+u.d/2}
 if(t==='spotg')h=0;else if(t==='incab'){h=u?Math.min(R2.h-20,(u.e||0)+u.h*0.6):120}
 else if(t==='ledcab')h=u?Math.min(R2.h-10,(u.e||0)+u.h-6):150;
 S.lights=S.lights||[];
 S.lights.push({id:'L'+Date.now().toString(36),t:t,x:Math.round(x),y:Math.round(y),h:Math.round(h),i:LV,k:LTK});
 save();refresh();toast('اتضافت: '+lightName(t));try{renderDock(true)}catch(e){}
}
function addLights(){
 if(!S.lights||!S.lights.length)return;
 const M=0.01,R2=S.room;let ln=0;
 const metal=mat('#2a2723',{r:0.5,m:0.6});
 S.lights.forEach(function(L){
  const g=new THREE.Group();g.position.set(L.x*M,L.h*M,L.y*M);
  const em=new THREE.MeshStandardMaterial({color:kTcol(L.k),emissive:kTcol(L.k),emissiveIntensity:Math.min(2,0.5+L.i*0.7),roughness:0.4});
  if(L.t==='spotg'){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.065,0.09,18),metal);c.position.y=0.045;g.add(c);const d=new THREE.Mesh(new THREE.CircleGeometry(0.05,18),em);d.rotation.x=-Math.PI/2;d.position.y=0.093;g.add(d)}
  else if(L.t==='spotc'){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.03,18),metal);g.add(c);const d=new THREE.Mesh(new THREE.CircleGeometry(0.05,18),em);d.rotation.x=Math.PI/2;d.position.y=-0.017;g.add(d)}
  else if(L.t==='ledcab'){const b=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.012,0.03),em);g.add(b)}
  else if(L.t==='ledhid'){const b=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.012,0.05),em);g.add(b)}
  else if(L.t==='pend'){const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.004,0.5,8),metal);cord.position.y=0.25;g.add(cord);const s2=new THREE.Mesh(new THREE.SphereGeometry(0.085,16,12),em);s2.position.y=-0.05;g.add(s2)}
  else if(L.t==='chand'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const s3=new THREE.Mesh(new THREE.SphereGeometry(0.045,12,10),em);s3.position.set(Math.cos(a)*0.16,0.06,Math.sin(a)*0.16);g.add(s3)}const ring=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.008,8,24),metal);ring.rotation.x=Math.PI/2;g.add(ring)}
  else{const b=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.02,0.12),em);g.add(b)}
  roomG.add(g);
  if(ln<6){
   let li;
   if(L.t==='spotc'){li=new THREE.SpotLight(kTcol(L.k),L.i*2.2,6,0.9,0.5,1.2);li.position.set(0,-0.02,0);li.target.position.set(0,-3,0);g.add(li.target);g.add(li)}
   else if(L.t==='spotg'){li=new THREE.PointLight(kTcol(L.k),L.i*1.2,3.2,1.6);li.position.y=0.12;g.add(li)}
   else{li=new THREE.PointLight(kTcol(L.k),L.i*1.5,4.2,1.6);g.add(li)}
   ln++;
  }
 });
}

function buildBars(){
 const fb=document.getElementById('fbar');if(!fb||fb.dataset.b)return;fb.dataset.b='1';
 const add=(p,el)=>p.appendChild(el);
 const _bomfix=document.createElement('button');_bomfix.id='bomfix';_bomfix.type='button';_bomfix.textContent='قايمة القطع';
 _bomfix.style.cssText='display:flex;align-items:center;justify-content:center;height:38px;padding:0 13px;border-radius:999px;border:none;background:#f5c21b;color:#15130f;font-weight:800;font-size:12.5px;white-space:nowrap;cursor:pointer';
 _bomfix.onclick=function(){try{bomOpen()}catch(e){toast('خطأ: '+e.message)}};
 fb.insertBefore(_bomfix,fb.firstChild);
 add(fb,barBtn('panel','المكتبة والتقسيمات',()=>{setPanel(true);go(2);renderDock(true)}));
 try{const _ver=barBtn('save','نسخ العملاء',()=>{try{showVers()}catch(e){toast('خطأ: '+e.message)}});_ver.id='fVer';add(fb,_ver)}catch(e){}
 const cube=barBtn('cube','تبديل 3D / 2D',()=>setView(view==='3d'?'2d':'3d'));cube.id='fCube';add(fb,cube);
 add(fb,barBtn('ruler','حاسبة التخصيم والمقاسات',()=>showDed()));
 const lay=barBtn('layers','ملخص الوحدات والمقاسات',()=>{setPanel(true);go(4);renderDock(true)});add(fb,lay);
 add(fb,barBtn('focus','توسيط الكاميرا على المطبخ',()=>{if(view==='2d')render2();else{frame3();render3()}}));
 try{const fr=barBtn('layers','الشاسيه فقط: يخفي الأبواب والأوجه والرخام ويوري الهيكل بالأرقام',()=>{FRAME_ONLY=!FRAME_ONLY;try{if(FRAME_ONLY&&view!=='3d')setView('3d')}catch(e){}build3();try{frame3()}catch(e){}render3();frameOnlyCard();});fr.id='fFrame';add(fb,fr)}catch(e){}
 add(fb,barBtn('layers','زوايا الكاميرا: منظور / من فوق / من الجنب',()=>{if(view!=='3d')setView('3d');camMode=(camMode+1)%3;try{if(camMode===0){orb.th=-0.6;orb.ph=0.95;frame3()}else if(camMode===1){orb.th=0;orb.ph=1.45;orb.r=Math.max(4,S.room.w*0.012)}else{orb.th=-1.57;orb.ph=0.9;orb.r=Math.max(4,S.room.w*0.012)}render3()}catch(e){}}));
 add(fb,barBtn('ruler','مقاس الغرفة: عدّل الطول والعرض والارتفاع بعد الرسم',()=>{try{roomEdit()}catch(e){toast('خطأ: '+e.message)}}));
add(fb,barBtn('dup','املأ الحيطة بضغطة: وحدات قياسية في الفراغات بس',()=>{try{fillWallAsk()}catch(e){toast('خطأ: '+e.message)}}));
add(fb,barBtn('focus','مثلث العمل: المسافات بين الحوض والثلاجة والبوتاجاز',()=>{try{triModal()}catch(e){toast('خطأ: '+e.message)}}));
add(fb,barBtn('ct','مداخل المياه والكهرباء والصرف: حدّد مكانها على الحيطة',()=>{try{ptsEdit()}catch(e){toast('خطأ: '+e.message)}}));
add(fb,barBtn('expand','ملء الشاشة',()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen();else document.exitFullscreen&&document.exitFullscreen()}));
 const eye=barBtn('eye','إظهار / إخفاء الحوائط',()=>{try{roomG.visible=!roomG.visible;render3();eye.classList.toggle('on',!roomG.visible)}catch(e){}});add(fb,eye);
 const tb=document.getElementById('tbar');
 add(tb,barBtn('undo','تراجع',()=>{const u=document.getElementById('undo');if(u)u.click();else toast('مفيش خطوة للتراجع')}));
 add(tb,barBtn('rot','إعادة',()=>doRedo()));
 add(tb,barBtn('save','حفظ صورة للتصميم',()=>saveImg('3d')));
 add(tb,barBtn('lang','تغيير اللغة',()=>{const l=document.getElementById('lang');if(l)l.click()}));
 try{const _vs2=document.getElementById('vsw');if(_vs2&&!document.getElementById('vmag')){const _m=document.createElement('button');_m.id='vmag';_m.type='button';_m.dataset.mag='1';_m.textContent='محاذاة';if(S.mag!==0)_m.classList.add('on');_m.onclick=function(){S.mag=(S.mag===0?1:0);try{save()}catch(e){}_m.classList.toggle('on',S.mag!==0);try{toast(S.mag?'المحاذاة شغالة':'المحاذاة متوقفة')}catch(e){}};_vs2.appendChild(_m)}}catch(e){}
 try{const _vs=document.getElementById('vsw');if(_vs&&!document.getElementById('vver')){const _b=document.createElement('button');_b.id='vver';_b.type='button';_b.textContent='نسخ العملاء';_b.onclick=function(){try{showVers()}catch(e){toast('خطأ: '+e.message)}};_vs.appendChild(_b)}}catch(e){}
 try{const _vt=barBtn('save','نسخ العملاء',()=>{try{showVers()}catch(e){toast('خطأ: '+e.message)}});_vt.id='fVerT';add(tb,_vt)}catch(e){}
 const rfb=barBtn('refresh','إعادة تحميل المشهد',()=>{try{for(const k in UOPEN)delete UOPEN[k];sel=0;build3();frame3();render3();renderDock(true);toast('تم إعادة بناء المشهد')}catch(e){}});rfb.id='brefresh';add(tb,rfb);
 /* build 56: cut list moved to the summary tab */
 const ctb=barBtn('ct','رخام مستمر على الوحدات المتجاورة',()=>{S.cont=!S.cont;save();refresh();ctb.classList.toggle('y',!!S.cont);toast(S.cont?'رخام مستمر شغال':'رخام مستمر مقفول')});if(S.cont)ctb.classList.add('y');add(tb,ctb);
 const bb=document.getElementById('bbar');
 const pri=document.createElement('button');pri.className='pri';pri.type='button';pri.innerHTML='التالي ←';pri.onclick=()=>{if(step<4){go(step+1);setPanel(true)}else{showQuote()}};bb.appendChild(pri);
 const clickIf=id=>()=>{const b=document.getElementById(id);if(b)b.click();else toast('اختار وحدة من المكتبة الأول')};
 add(bb,barBtn('dup','تكرار الوحدة',clickIf('bdup')));
 add(bb,barBtn('rot','لف الوحدة 90°',clickIf('brot')));
 add(bb,barBtn('div','إضافة تقسيم',clickIf('bdiv')));
 add(bb,barBtn('color','لون الوحدة',()=>{setPanel(true);go(3);renderDock(true)}));
 add(bb,barBtn('del','حذف الوحدة',clickIf('bdel')));
}

/* ---------- floating unit toolbar ---------- */
const UT={pop:''};
const UTIC={
 mv:'<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/><path d="M9.5 5.5L12 3l2.5 2.5M9.5 18.5L12 21l2.5-2.5M5.5 9.5L3 12l2.5 2.5M18.5 9.5L21 12l-2.5 2.5"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
 unlock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 017.4-2"/></svg>',
 hide:'<svg viewBox="0 0 24 24"><path d="M3 3l18 18"/><path d="M2 12s3.6-6 10-6c1.6 0 3 .4 4.2 1M22 12s-3.6 6-10 6c-1.6 0-3-.4-4.2-1"/></svg>',
 iso:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.4"/></svg>',
 copy:'<svg viewBox="0 0 24 24"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>',
 size:'<svg viewBox="0 0 24 24"><path d="M3 9l6-6 12 12-6 6z"/><path d="M8 8l2 2M11 11l2 2"/></svg>',
 marb:'<svg viewBox="0 0 24 24"><path d="M3 8h18M3 8v3h18V8M6 11v9M18 11v9"/></svg>',
 exp:'<svg viewBox="0 0 24 24"><path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 12l7-4M12 12v9M12 12L5 8"/></svg>',
 cut:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/><path d="M18 16l2 2 2-2" transform="translate(-2 2)"/></svg>',
 div:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M12 4v16"/></svg>',
 acc:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>'
};

/* ==== build 77: تحريك الوحدات + دمج ==== */
let drag2=null,drag3=null,mergeFrom=0;
function mergeTwo(aId,bId){
 try{
  const a=find(aId),b=find(bId);if(!a||!b||a===b)return false;
  snap();const gid=a.g||('G'+Date.now().toString(36));a.g=gid;b.g=gid;
  mergeFrom=0;save();refresh();try{mvBar()}catch(e){};toast('اتدمجت الوحدتين في بلوك واحد');return true
 }catch(e){return false}
}
function moveSet(u){
 if(!u)return [];
 if(u.g)return S.units.filter(function(x){return x.g===u.g});
 return [u];
}
function snapPos(o){
 const R=S.room,g=5;
 let x=Math.round(o.x/g)*g,y=Math.round(o.y/g)*g;
 if(x<=8)x=0;else if(R.w-o.w-x<=8)x=R.w-o.w;
 if(y<=8)y=0;else if(R.d-o.d-y<=8)y=R.d-o.d;
 o.x=Math.max(0,Math.min(R.w-o.w,x));o.y=Math.max(0,Math.min(R.d-o.d,y));
}
function clampDelta(list,starts,dx,dy){
 const R=S.room;let dx2=dx,dy2=dy;
 list.forEach(function(o,i){const st=starts[i];if(!st)return;
  dx2=Math.max(dx2,-st.x);dx2=Math.min(dx2,R.w-o.w-st.x);
  dy2=Math.max(dy2,-st.y);dy2=Math.min(dy2,R.d-o.d-st.y)});
 return {dx:dx2,dy:dy2};
}
function mvApply(list,dx,dy){
 const R=S.room;
 list.forEach(function(o){o.x=Math.max(0,Math.min(R.w-o.w,Math.round(o.x+dx)));o.y=Math.max(0,Math.min(R.d-o.d,Math.round(o.y+dy)))});
}
try{window.__units=function(){return S.units.map(function(u){return {id:u.id,x:u.x,y:u.y,g:u.g||0}})}}catch(e){}
try{window.__focusU=function(id,r,th,ph){const u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return null;const mm=(typeof M!=='undefined'&&M)?M:0.01;orb.tx=u.x*mm;orb.ty=((u.e||0)+u.h/2)*mm;orb.tz=u.y*mm;orb.r=r||1.8;orb.th=(th==null?0:th);orb.ph=(ph==null?1.15:ph);cam3();render3();return {tx:orb.tx,ty:orb.ty,tz:orb.tz,r:orb.r}}}catch(e){}
window.__selU=function(id){try{sel=+id;build3();render3();try{renderDock(true)}catch(e){};return 'sel='+sel}catch(e){return 'ERR '+e.message}};
try{window.__focusU=function(id,r,ph0){var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u){return null}var R=S.room;var px=u.x*0.01,pz=u.y*0.01,py=((u.e||0)+u.h/2)*0.01;var dx=(R.w/2-u.x),dz=(R.d/2-u.y);var L=Math.hypot(dx,dz)||1;dx=dx/L;dz=dz/L;orb.tx=px;orb.ty=py;orb.tz=pz;orb.r=(r||1.3);orb.th=Math.atan2(dx,dz)+(window.__THOFF||0);orb.ph=(ph0==null?1.45:ph0);cam3();render3();return {px:px,py:py,pz:pz,th:orb.th,ph:orb.ph,r:orb.r}}}catch(e){}
function _openFaces(id,open){
 try{
  var gs=unitsG.children.filter(function(g){return String(g.userData.uid)===String(id)});
  if(!gs.length)return 'no';
  gs.forEach(function(gu){
   var fs=gu.userData.faces||[];
   fs.forEach(function(f){
    f.open=!!open;
    if(!open){ if(f.ax==='x')f.pv.rotation.x=0; else f.pv.rotation.y=0; return; }
    if(f.drawer){ f.pv.position.z=f.pv.userData.bz+0.34; return; }
    if(f.ax==='x')f.pv.rotation.x=(f.dir||-1)*1.25; else f.pv.rotation.y=(f.dir||-1)*1.25;
   });
  });
  render3();return 'ok';
 }catch(e){return 'ERR:'+e.message}
}
try{window.__openFaces=_openFaces}catch(e){}
try{window.__hgShot=function(id,hg,open){var u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return '';u.hg=hg;try{save()}catch(e){}build3();render3();try{return __shotOne(u,!!open)}catch(e){return 'ERR:'+e.message}}}catch(e){}

/* ================= درج التصدير الموحّد ================= */
function showExport(){
 if(!S.units.length){toast(t('empty'));return}
 const grp=function(title,items){
  return '<div class="lb" style="margin-top:12px">'+title+'</div>'+items.map(function(it){
   return '<button class="btn '+(it[2]||'')+'" data-x="'+it[0]+'" style="width:100%;margin:0 0 7px">'+it[1]+'</button>'}).join('')};
 const h=head('التصدير')+
  '<div class="tip" style="margin-bottom:2px">كل اللي بيطلع من التصميم في مكان واحد: ملفات العميل، ملفات الورشة، والصور.</div>'+
  grp('للعميل',[['quote','عرض سعر PDF','y'],['pack','ملف العميل كامل (PDF)'],['qsheet','ورقة عرض للعميل'],['client','نسخة العميل — انسخ الرابط','y'],['cprev','معاينة نسخة العميل']])+
  grp('للورشة',[['cut','جدول القطع والتقطيع'],['csv','قايمة القص CSV'],['dxf','قايمة القص DXF'],['print','طباعة جدول القطع'],['shop','رسومات التنفيذ'],['drill','تخريم المفصلات']])+
  grp('صور',[['r3d','ريندر 3D عالي الجودة'],['png3d','صورة 3D (PNG)'],['plan','المسقط (PNG)']])+
  grp('مشاركة',[['wa','ابعت على واتساب'],['copy','انسخ قايمة القص'],['link','انسخ رابط التصميم'],['gpr','انسخ برومبت جيمناي']]);
 modal(h,[{t:t('close'),f:closeM}]);
 const rows0=function(){try{return cutRows()}catch(e){return []}};
 const acts={
  quote:quotePDF,pack:printPack,qsheet:showQuote,
  client:copyClient,cprev:function(){window.open(clientLink(),'_blank')},
  cut:showCut,
  csv:function(){const r=rows0();dlBlob(new Blob(['\ufeff'+cutCSV(r)],{type:'text/csv;charset=utf-8'}),'cut-list.csv')},
  dxf:function(){const r=rows0();dlBlob(new Blob([cutDXF(r)],{type:'application/dxf'}),'cut-list.dxf')},
  print:function(){showCut();setTimeout(function(){try{printM()}catch(e){}},350)},
  shop:showShop,drill:showDrill,
  r3d:saveRender,png3d:function(){saveImg('3d')},plan:function(){saveImg('plan')},
  wa:shareWa,
  copy:function(){const r=rows0();copyTxt(cutText(),'اتنسخت القايمة ('+r.length+' صف)')},
  link:function(){copyTxt(location.href.split('#')[0]+'#d='+enc(),t('copied'))},
  gpr:function(){copyTxt(gemPrompt(),'اتنسخ برومبت جيمناي')}
 };
 [].forEach.call(document.querySelectorAll('#mdoc button[data-x]'),function(b){
  b.onclick=function(){const k=b.getAttribute('data-x');const f=acts[k];if(!f)return;try{closeM()}catch(e){}setTimeout(function(){try{f()}catch(e){toast('حصلت مشكلة: '+(e&&e.message||e))}},60)}
 });
}
/* ================= نسخة العميل: صفحة عرض للقراءة فقط ================= */
/* صورة المسقط لنسخة العميل: من غير شريط العنوان الإنجليزي، ومقصوزة على الرسم */
function imgPlanClient(){
 var key='plan';
 if(window.__kimg&&window.__kimg[key])return Promise.resolve(window.__kimg[key]);
 return new Promise(function(res){
  var done=function(b){res(b||null)};
  try{
   var c=drawPlanCanvas(1200,880);
   c.toBlob(function(b){
    if(!b)return done(null);
    imgFromSrc(URL.createObjectURL(b)).then(function(im){
     if(!im)return done(b);
     try{var cc=cropWhite(im);_jpegFromCanvas(cc,0.8).then(function(bb){var r=bb||b;window.__kimg=window.__kimg||{};window.__kimg[key]=r;done(r)})}catch(e){done(b)}
    }).catch(function(){done(b)});
   },'image/png');
  }catch(e){done(null)}
 });
}
/* صورة 3D لنسخة العميل: رندر أكبر وبعدين قص الفراغ الأبيض حوالي المطبخ */
function img3dClient(){
 var key='3d';
 if(window.__kimg&&window.__kimg[key])return Promise.resolve(window.__kimg[key]);
 return new Promise(function(res){
  var done=function(b){res(b||null)};
  try{
   var _cw=700;try{var _el=document.getElementById('kc3dW');if(_el&&_el.offsetWidth)_cw=Math.min(1200,Math.max(640,Math.round(_el.offsetWidth*2)))}catch(e){}
   img3d(true,_cw).then(function(b){
    if(!b)return done(null);
    imgFromSrc(URL.createObjectURL(b)).then(function(im){
     if(!im)return done(b);
     try{var c=cropWhite(im);_jpegFromCanvas(c,0.8).then(function(bb){var r=bb||b;window.__kimg=window.__kimg||{};window.__kimg[key]=r;done(r)})}catch(e){done(b)}
    }).catch(function(){done(b)});
   }).catch(function(){done(null)});
  }catch(e){done(null)}
 });
}
/* نسخة العميل: نفس التصميم بالظبط من غير أسعار ولا هوامش ولا صور مرفوعة */
const CLBAN={pL:1,pU:1,topSheetPrice:1,mkp:1,pSheet:1,pProf:1,pAcc:1,floorImg:1,wallImg:1,shop:1,shopEm:1,shopTel:1,shopWa:1};
function encClient(){
 let bd={name:'',em:'',tel:'',wa:''};
 try{bd=brand()||bd}catch(e){}
 const o={v:2};
 try{
  Object.keys(S).forEach(function(k){
   if(CLBAN[k])return;
   const v=S[k];
   if(typeof v==='string'&&(v.slice(0,5)==='data:'||v.length>4000))return;
   o[k]=v;
  });
 }catch(e){}
 o.shop=bd.name||'';o.shopEm=bd.em||'';o.shopTel=bd.tel||'';o.shopWa=bd.wa||'';
 return btoa(unescape(encodeURIComponent(JSON.stringify(o))))
}
function clientLink(){return location.origin+'/view/#c='+encClient()}
function copyClient(){copyTxt(clientLink(),'اتنسخ رابط نسخة العميل. ابعته للعميل يفتحه ويشوف التصميم من غير ما يعدّل فيه.')}
function clientCSS(){
 if(document.getElementById('kdClientCss'))return;
 const st=document.createElement('style');st.id='kdClientCss';
 st.textContent=[
 '#kdClient{position:fixed;inset:0;z-index:99990;background:#f4f1e8;color:#15130f;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:Tahoma,Arial,sans-serif;padding-bottom:84px}',
 'body.kdc{overflow:hidden}',
 '#kdClient .kc-top{position:sticky;top:0;z-index:3;background:#15130f;color:#fff;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px}',
 '#kdClient .kc-top b{display:block;font-size:15px;color:#f5c21b}',
 '#kdClient .kc-top span{display:block;font-size:11px;color:#cfcbc4;margin-top:3px}',
 '#kdClient .kc-badge{background:#f5c21b;color:#15130f;font-weight:800;font-size:11px;padding:6px 10px;border-radius:20px;white-space:nowrap}',
 '#kdClient .kc-body{padding:12px}',
 '#kdClient .kc-card{background:#fff;border:1px solid #e2dccb;border-radius:14px;padding:12px;margin-bottom:12px}',
 '#kdClient .kc-h{font-weight:800;font-size:13px;margin-bottom:8px;color:#15130f}',
 '#kdClient .kc-img{position:relative;border-radius:12px;overflow:hidden;background:#eceae2;min-height:190px}',
 '#kdClient .kc-img img{display:block;width:100%;height:auto;position:relative;z-index:1}',
 '#kdClient .kc-img.kc-load img{visibility:hidden}',
 '#kdClient .kc-img:not(.kc-load){min-height:0}',
 '#kdClient .kc-img.kc-load:before{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(90deg,#e6e2d6 25%,#f5f2ea 37%,#e6e2d6 63%);background-size:400% 100%;animation:kcpulse 1.4s ease-in-out infinite}',
 '#kdClient .kc-img.kc-load:after{content:"بيتجهّز…";position:absolute;inset:0;z-index:0;display:flex;align-items:center;justify-content:center;font:700 13px Tahoma,Arial;color:#8a8577}',
 '@keyframes kcpulse{0%{background-position:100% 0}100%{background-position:0 0}}',
 '#kdClient .kc-kv{display:flex;justify-content:space-between;font-size:12.5px;padding:5px 0;border-bottom:1px dashed #eee9db}',
 '#kdClient .kc-kv:last-child{border-bottom:0}',
 '#kdClient .kc-kv span{color:#6b6455}#kdClient .kc-kv b{font-weight:800}',
 '#kdClient img{width:100%;height:auto;border-radius:10px;display:block;background:#f7f5ee}',
 '#kdClient .kc-shot img{width:100%;height:auto}',
 '#kdClient table.kc-t{width:100%;border-collapse:collapse;font-size:11.5px}',
 '#kdClient table.kc-t th{background:#f5c21b;color:#15130f;padding:6px 4px;border:1px solid #e6dfc9;font-size:11px}',
 '#kdClient table.kc-t td{padding:5px 4px;border:1px solid #eee9db;text-align:center}',
 '#kdClient .kc-note{font-size:11px;line-height:1.7;color:#6b6455;background:#fffdf4;border:1px dashed #e2dccb;border-radius:12px;padding:10px;margin-bottom:12px}',
 '#kdClient .kc-bar{position:fixed;left:0;right:0;bottom:0;z-index:4;display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e2dccb;box-shadow:0 -8px 18px -10px #00000033}',
 '#kdClient .kc-bar a,#kdClient .kc-bar button{flex:1;text-align:center;padding:12px 8px;border-radius:12px;font-weight:800;font-size:13px;text-decoration:none;border:1px solid #15130f;background:#fff;color:#15130f;font-family:inherit}',
 '#kdClient .kc-bar .kc-wa{background:#f5c21b;border-color:#f5c21b;color:#15130f;flex:1.6}'
 ].join('');
 document.head.appendChild(st);
}
function clientPage(){
 clientCSS();
 document.body.classList.add('kdc');
 if(document.getElementById('kdClient'))return true;
 if(!S.units.length)return false;

 const bd=brand();
 const g=groups();
 const rows=g.map(function(it){return '<tr><td>#'+it.ids.join(',#')+'</td><td>'+hsc(it.n)+'</td><td>'+it.w+'×'+it.d+'×'+it.h+'</td><td>'+hsc(colNameSoft(it.cd||it.c))+'</td><td>'+it.q+'</td></tr>'}).join('');
 const wa=waDigits(bd.wa)||WA;
 const tel=String(bd.tel||'').replace(/[^\d+]/g,'');
 const msg=encodeURIComponent('مساء الخير، بخصوص تصميم المطبخ اللي بعتّهولي');
 var _sh=document.getElementById('kdShell');if(_sh)_sh.remove();
 const el=document.createElement('div');el.id='kdClient';
 el.innerHTML='<div class="kc-top"><div><b>'+hsc(bd.name)+'</b><span>نسخة العميل · للعرض فقط</span></div><div class="kc-badge">تصميم مطبخ</div></div>'+
  '<div class="kc-body">'+
  '<div class="kc-card"><div class="kc-h">ملخص التصميم</div>'+
   '<div class="kc-kv"><span>الأوضة</span><b>'+S.room.w+' × '+S.room.d+' سم</b></div>'+
   '<div class="kc-kv"><span>ارتفاع السقف</span><b>'+S.room.h+' سم</b></div>'+
   '<div class="kc-kv"><span>عدد الوحدات</span><b>'+S.units.length+' وحدة</b></div>'+
   '<div class="kc-kv"><span>التاريخ</span><b>'+new Date().toLocaleDateString('ar-EG')+'</b></div></div>'+
  '<div class="kc-card"><div class="kc-h">الشكل ثلاثي الأبعاد</div><div class="kc-img kc-load" id="kc3dW"><img id="kc3d" alt="3D"></div></div>'+
  '<div class="kc-card"><div class="kc-h">المسقط</div><div class="kc-img kc-load" id="kcplanW"><img id="kcplan" alt="plan"></div></div>'+
  '<div class="kc-card"><div class="kc-h">الوحدات</div><table class="kc-t"><tr><th>#</th><th>النوع</th><th>المقاس (سم)</th><th>اللون</th><th>عدد</th></tr>'+rows+'</table></div>'+
  '<div class="kc-note">المقاسات مبدئية لحد المعاينة على الأرض. السعر النهائي بتحدده الورشة بعد مراجعة التصميم والمعاينة.</div></div>'+
  '<div class="kc-bar"><a class="kc-wa" href="https://wa.me/'+wa+'?text='+msg+'" target="_blank" rel="noopener">كلّم الورشة على واتساب</a>'+(tel?'<a href="tel:'+tel+'">اتصل</a>':'')+'<button id="kcPr">اطبع</button></div>';
 document.body.appendChild(el);
 const pr=document.getElementById('kcPr');if(pr)pr.onclick=function(){window.print()};
 (function(){
  /* الصفحة بتترسم الأول، وبعدين الصور: المسقط قبل الـ3D، كل واحدة بعد ما المتصفح ياخد نفسه */
  const _setImg=function(id,wrId,b){const i=document.getElementById(id),wr=document.getElementById(wrId);if(!i)return;if(b){i.onload=function(){if(wr)wr.classList.remove('kc-load')};i.src=URL.createObjectURL(b);if(i.complete&&wr)wr.classList.remove('kc-load')}else if(wr){wr.classList.remove('kc-load');wr.style.display='none'}};
  const _do3d=function(){try{img3dClient().then(function(b2){_setImg('kc3d','kc3dW',b2)}).catch(function(){})}catch(e){}};
  const _afterPlan=function(){try{requestAnimationFrame(function(){requestAnimationFrame(_do3d)})}catch(e){setTimeout(_do3d,32)}};
  setTimeout(function(){
   try{imgPlanClient().then(function(b){_setImg('kcplan','kcplanW',b);_afterPlan()}).catch(_afterPlan)}catch(e){_afterPlan()}
  },0);
 })();

 return true;
}
/* تشغيل نسخة العميل: بيعيد المحاولة لحد ما التصميم يتحمّل، وبيشتغل كمان لو اللينك اتفتح في تاب مفتوح */
function clientFail(){
 try{
  clientCSS();
  document.body.classList.add('kdc');
  if(document.getElementById('kdClient'))return;
  const bd=brand();const wa=waDigits(bd.wa)||WA;const tel=String(bd.tel||'').replace(/[^\d+]/g,'');
  const el=document.createElement('div');el.id='kdClient';
  el.innerHTML='<div class="kc-top"><div><b>'+hsc(bd.name)+'</b><span>نسخة العميل · للعرض فقط</span></div><div class="kc-badge">تصميم مطبخ</div></div>'+
   '<div class="kc-body"><div class="kc-card"><div class="kc-h">الرابط مش مظبوط</div>'+
   '<div style="font-size:13px;line-height:1.9;color:#3a362e">اللينك اللي فتحته ناقص أو اتقطع في الطريق، فمش قادرين نعرض التصميم. اطلب من الورشة تبعتلك اللينك تاني، أو كلّمهم على واتساب.</div></div>'+
   '<div class="kc-card"><div class="kc-h">تحب تعمل إيه؟</div>'+
   '<div style="font-size:12.5px;line-height:1.9;color:#6b6455">لو انت من الورشة: ارجع للمصمم وانسخ «نسخة العميل» من درج التصدير تاني. اتأكد إن اللينك اتنسخ كله، هو طويل.</div>'+
   '<a href="'+location.pathname+'" style="display:block;text-align:center;margin-top:10px;padding:12px;border-radius:12px;background:#15130f;color:#f5c21b;font-weight:800;text-decoration:none">افتح المصمم</a></div></div>'+
   '<div class="kc-bar"><a class="kc-wa" href="https://wa.me/'+wa+'" target="_blank" rel="noopener">كلّم الورشة على واتساب</a>'+(tel?'<a href="tel:'+tel+'">اتصل</a>':'')+'</div>';
  document.body.appendChild(el);
 }catch(e){}
}
function clientBoot(){
 try{document.title='تصميم مطبخ · نسخة العميل';document.documentElement.setAttribute('data-mode','client')}catch(e){}
 let n=0;
 const tick=function(){
  n++;
  if(window.__cBad){clientFail();return}
  let ok=false;
  try{ok=clientPage()}catch(e){ok=false}
  if(ok)return;
  if(n<50)setTimeout(tick,200);else clientFail();
 };
 tick();
}
try{
 if(/#c=/.test(location.hash)&&!document.getElementById('kdClient'))setTimeout(clientBoot,600);
 window.addEventListener('hashchange',function(){
  try{
   if(/#c=/.test(location.hash)){clientBoot()}
   else{const el=document.getElementById('kdClient');if(el)el.remove();document.body.classList.remove('kdc');try{document.documentElement.removeAttribute('data-cm');var _s2=document.getElementById('kdShell');if(_s2)_s2.remove()}catch(_){}}
  }catch(e){}
 });
}catch(e){}

try{window.__showExport=function(){showExport();return 'ok'};window.__planData=function(){try{return drawPlanCanvas(1500,1100).toDataURL('image/png')}catch(e){return 'ERR '+e.message}};window.__clientLink=function(){return clientLink()};window.__clientPage=function(){clientPage();return 'ok'};window.__neutral=function(){return neutralCol()}}catch(e){}
try{window.__c3=function(id,d,c,f){const u=S.units.filter(function(x){return String(x.id)===String(id)})[0];if(!u)return null;if(d)u.col=d;if(c)u.cCol=c;if(f)u.fCol=f;save();refresh();try{renderDock(true)}catch(e){}return {d:u.col,c:u.cCol,f:u.fCol,id:u.id}}}catch(e){}
/* ===== محرر الوحدة + شجرة الطبقات (أيمن ٨ ديسمبر) ===== */
const UE={on:false,uid:0,hide:{},lock:{},sel:{},del:{},g:null};
let _REDM=null;
function ueRed(){if(_REDM)return _REDM;try{_REDM=new THREE.MeshStandardMaterial({color:0xe01b1b,roughness:0.42,metalness:0.08,emissive:0x330000,envMapIntensity:0.6})}catch(e){}return _REDM}
function ueKeys(k){const A={carcass:['pUprF','pUprB','pTopR','pBotR','pSideF','pCtop','pBot','pDiv','pConn'],doors:['pDoor','pDoorA','pGlz'],drawers:['pDrw'],shelves:['pShelf'],back:['pBack']};if(A[k])return A[k];if(k.indexOf('part:')===0)return [k.slice(5)];return []}
window.__ue=UE;try{window.__ueG=function(){return ueGroup()}}catch(e){}
try{window.__walls=function(){return (S.units||[]).map(function(u){return {id:u.id,w:u.w,x:u.x,y:u.y,wall:(typeof wallOf==='function'?wallOf(u):'?')}})}}catch(e){}
try{window.__testU=function(id,wall,al,dep){const u=find(id);if(!u)return 'nofound';if(dep)u.d=dep;setAlong(u,wall,al);save();refresh();return JSON.stringify({id:u.id,wall:wallOf(u),along:Math.round(along(u)),d:u.d})}}catch(e){}
function ueUnit(){return find(UE.uid)}
function ueGroup(){try{return unitsG.children.filter(function(x){return x.userData&&x.userData.uid===UE.uid})[0]}catch(e){return null}}
function ueApply(){
 try{
  if(!UE.on){if(UE.g)UE.g.visible=false;if(roomG)roomG.visible=true;return}
  const g=ueGroup();
  unitsG.children.forEach(function(x){x.visible=!!(g&&x===g)});
  if(roomG)roomG.visible=false;
  if(UE.g)UE.g.visible=true;
  const _sk={};Object.keys(UE.sel||{}).forEach(function(k){if(UE.sel[k])ueKeys(k).forEach(function(t){_sk[t]=1})});
  const RED=ueRed();
  const _hk={};Object.keys(UE.hide||{}).forEach(function(kk){if(!UE.hide[kk])return;const ks=ueKeys(kk);if(ks.length)ks.forEach(function(t){_hk['part:'+t]=1});else _hk[kk]=1;_hk[kk]=1});
  if(g)g.traverse(function(o){
   const k=o.userData&&o.userData.uek;if(k)o.visible=!_hk[k];
   const pk=o.userData&&o.userData.pk;
   if(pk&&RED){const on=!!_sk[pk];
    if(on){if(!o.userData.om)o.userData.om=o.material;o.material=RED}
    else if(o.userData.om){o.material=o.userData.om;o.userData.om=null}}
  });
 }catch(e){}
}
function ueGround(){
 if(UE.g)return UE.g;
 try{
  const g=new THREE.Group();
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(14,14),new THREE.MeshStandardMaterial({color:0xefeae0,roughness:0.5,metalness:0.02,envMapIntensity:0.6}));
  pl.rotation.x=-Math.PI/2;pl.receiveShadow=true;g.add(pl);
  scene.add(g);UE.g=g;
 }catch(e){}
 return UE.g;
}
function ueFit(){
 const g=ueGroup();if(!g)return;
 try{
  const b=new THREE.Box3().setFromObject(g),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());
  const r=Math.max(2.1,Math.max(s.x,s.y,s.z)*2.95);
  const fovR=(cam&&cam.fov?cam.fov:48)*Math.PI/180;
  const sh=0.17*2*r*Math.tan(fovR/2);
  orb.tx=c.x;orb.ty=c.y-sh;orb.tz=c.z;orb.r=r;orb.th=0.72;orb.ph=1.2;
 }catch(e){}
}
function ueHinges(hcm){return hcm<=90?2:hcm<=160?3:4}
function ueTree(u){
 const out=[];const P=parts(u);
 const agg={};P.forEach(function(p){const k=p[0];const r=agg[k]=agg[k]||{n:p[0],l:p[1],w:p[2],q:0};r.q+=p[3]});
 const NM={pSide:'جنب / قائمة',pSideF:'جنب',pUprF:'قائمة أمامية',pUprB:'قائمة خلفية',pProf:'قطاع ضلفة',pInf:'حشو ضلفة',pCtop:'سطح الوحدة',pTop:'سقف الوحدة',pShf:'حلق رف',pShfI:'حشو رف',pBot:'أرضية',pTopR:'عارضة سقفية',pBotR:'عارضة أرضية',pRail:'عارضة',pBack:'ظهر',pDiv:'فاصل',pDoor:'ضلفة',pDoorA:'ضلفة ألومنيوم',pDrw:'وش درج',pShelf:'رف',pGlz:'ضلفة زجاج',pGlass:'زجاج',pRod:'ماسورة تعليق'};
 const doorsN=(agg.pDoor?agg.pDoor.q:0)+(agg.pDoorA?agg.pDoorA.q:0)+(agg.pGlz?agg.pGlz.q:0);
 const drwN=agg.pDrw?agg.pDrw.q:0, shN=agg.pShelf?agg.pShelf.q:0;
 const carcN=['pSide','pBot','pTopR','pBotR','pRail','pBack','pDiv'].reduce(function(a,k){return a+(agg[k]?agg[k].q:0)},0);
 const doorH=Math.round(u.h-13);
 const hingeN=doorsN*ueHinges(doorH);
 const asm=[{k:'carcass',n:'مجمع الشاسيه',q:1,s:carcN+' قطعة'}];
 if(doorsN)asm.push({k:'doors',n:'مجمع الضلف',q:doorsN,s:doorsN+' ضلفة'});
 if(drwN)asm.push({k:'drawers',n:'مجمع الأدراج',q:drwN,s:drwN+' وش'});
 if(shN)asm.push({k:'shelves',n:'مجمع الرفوف',q:shN,s:shN+' رف'});
 out.push({t:'المجمعات',rows:asm});
 out.push({t:'القطع (سم)',rows:Object.keys(agg).map(function(k){return {k:'part:'+k,n:NM[k]||k,q:agg[k].q,s:agg[k].l+'×'+agg[k].w}}) });
 const acc=[];
 if(doorsN)acc.push({k:'acc:hinge',n:'مفصلات',q:hingeN,s:ueHinges(doorH)+' لكل ضلفة'});
 if(drwN)acc.push({k:'acc:slide',n:'مجاري أدراج',q:drwN,s:'طقم لكل درج'});
 acc.push({k:'acc:handle',n:'مقابض',q:(doorsN+drwN)||0,s:'واحد لكل وش'});
 if(LAYER(u.kind)==='b'||LAYER(u.kind)==='t')acc.push({k:'acc:leg',n:'أرجل / قاعدة',q:4,s:'٤ في الأركان'});
 if(shN)acc.push({k:'acc:shelf',n:'حوامل رفوف',q:shN*4,s:'٤ لكل رف'});
 out.push({t:'الأكسسوار',rows:acc.filter(function(r){return r.q>0})});
 const scr=[];
 if(hingeN)scr.push({k:'scr:hinge',n:'مسامير مفصلات',q:hingeN*2,s:'٢ لكل مفصلة'});
 scr.push({k:'scr:conn',n:'مسامير كونكتورات',q:24,s:'٨ كونكتور × ٣ قطع'});
 out.push({t:'مسامير التجميع',rows:scr});
 return out;
}
function ueBtn(a,k,t,on){
 return '<button data-uea="'+a+'" data-uek="'+k+'" style="padding:6px 7px;border-radius:8px;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#f5c21b':'#f4f1e8')+';color:#15130f;font-size:10.5px;font-weight:800">'+t+'</button>';
}
function ueListHTML(u){
 const T=ueTree(u);let h='';
 T.forEach(function(g){
  h+='<div style="margin:11px 2px 3px;font-size:11.5px;font-weight:900;color:#8a6a00">'+g.t+'</div>';
  g.rows.forEach(function(r){
   const hid=!!UE.hide[r.k],lk=!!UE.lock[r.k],sl=!!(UE.sel&&UE.sel[r.k]),dl=!!UE.del[r.k];
   h+='<div style="display:flex;align-items:center;gap:5px;padding:7px 4px;border-bottom:1px solid #f1ede1;'+(dl?'opacity:.42;text-decoration:line-through':'')+'">'+
    '<span style="flex:1;min-width:0;font-size:12px;font-weight:800">'+r.n+(r.s?' <span style="font-weight:600;color:#8a8577;font-size:10.5px">'+r.s+'</span>':'')+'</span>'+
    '<span style="font-size:11px;font-weight:900;color:#8a6a00;min-width:24px;text-align:center">×'+r.q+'</span>'+
    ueBtn('eye',r.k,hid?'مخفي':'ظاهر',hid)+ueBtn('lock',r.k,lk?'مقفول':'قفل',lk)+ueBtn('sel',r.k,'تحديد',sl)+ueBtn('del',r.k,'مسح',dl)+
    '</div>';
  });
 });
 return h;
}
function ptsEdit(){
 const P=(S.pts=S.pts||{});
 const KEYS=[['water','مياه'],['elec','كهرباء'],['drain','صرف']];
 const row=function(k,lab){
  const cur=P[k]||{};
  return '<div style="border:1px solid #e6dfcb;border-radius:11px;padding:8px;margin:6px 0">'+
   '<div style="font-size:12.5px;font-weight:900;margin-bottom:4px">'+lab+'</div>'+
   '<div style="display:flex;gap:5px;flex-wrap:wrap">'+['A','B','C','D'].map(function(w){return '<button data-pt="'+k+':'+w+'" style="padding:8px 10px;border-radius:9px;border:1.5px solid '+(cur.wall===w?'#f5c21b':'#dcd5c2')+';background:'+(cur.wall===w?'#fff6d6':'#f4f1e8')+';font-weight:800;font-size:11.5px">'+ANAME[w]+'</button>'}).join('')+'</div>'+
   '<div style="display:flex;gap:6px;align-items:center;margin-top:6px"><span style="font-size:11px;color:#6b6455">بعده من أول الحيطة</span><input id="ptp_'+k+'" type="number" inputmode="numeric" value="'+(cur.pos!=null?cur.pos:'')+'" placeholder="سم" style="width:80px;padding:7px;border:1px solid #dcd5c2;border-radius:9px;font-weight:800;text-align:center"></div></div>';
 };
 modal('<div style="direction:rtl;color:#15130f"><b style="font-size:14px">مداخل المياه والكهرباء والصرف</b>'+
  '<div style="font-size:11.5px;color:#6b6455;margin:3px 0 6px">حدّد الحيطة ومكان المدخل بالسنتيمتر من أول الحيطة. بتتخزن مع التصميم وتظهر في قايمة المداخل.</div>'+
  KEYS.map(function(x){return row(x[0],x[1])}).join('')+'</div>',
  [{t:'حفظ المداخل',f:ptsSave},{t:'إلغاء',f:closeM}]);
 setTimeout(function(){
  document.querySelectorAll('[data-pt]').forEach(function(b){b.onclick=function(){['water','elec','drain'].forEach(function(kk){const e=document.getElementById('ptp_'+kk);if(e&&e.value!==''){S.pts[kk]=S.pts[kk]||{};S.pts[kk].pos=Math.max(0,Math.round(+e.value||0))}});const q2=b.getAttribute('data-pt').split(':');const k=q2[0],w=q2[1];S.pts[k]=S.pts[k]||{};S.pts[k].wall=w;try{save()}catch(e){};try{closeM()}catch(e){};ptsEdit()}});
 },80);
}
function ptsSave(){
 let defW=0;
 ['water','elec','drain'].forEach(function(k){const e=document.getElementById('ptp_'+k);if(e&&e.value!==''){S.pts[k]=S.pts[k]||{};if(!S.pts[k].wall){S.pts[k].wall='A';defW++}
  const lim=(S.pts[k].wall==='A'||S.pts[k].wall==='B')?S.room.w:S.room.d;
  S.pts[k].pos=Math.max(0,Math.min(lim,Math.round(+e.value||0)))}});
 try{save()}catch(e){}
 try{closeM()}catch(e){}
 const got=['water','elec','drain'].filter(function(k){return S.pts[k]&&S.pts[k].wall}).length;
 toast('اتحفظت مداخل: '+got+' من ٣'+(defW?' · اللي من غير حيطة اتحط على الحيطة الخلفية افتراضيًا':''),2600);
}
function triInfo(){
 const us=(S.units||[]).filter(function(u){return !u.hid});
 const has=function(u,arr){const k=String(u.kind||'').toLowerCase();return arr.some(function(a){return k.indexOf(a)===0||k.indexOf(a)>=0})};
 const pick=function(arr){return us.filter(function(u){return has(u,arr)})[0]||null};
 const sink=pick(['sink','حوض']), fr=pick(['fridge','refrig','ثلاجة']), st=pick(['hob','oven','stove','cook','بوتاجاز','فرن']);
 if(!sink||!fr||!st)return {missing:!sink?'حوض':(!fr?'ثلاجة':'بوتاجاز'),legs:null};
 const C=function(u){const f=foot(u);return {x:(f.x0+f.x1)/2,y:(f.y0+f.y1)/2,n:uname(u)}};
 const A=C(sink),B=C(fr),D=C(st);
 const d=function(p1,p2){return Math.round(Math.hypot(p1.x-p2.x,p1.y-p2.y))};
 const legs=[{n:'حوض ↔ ثلاجة',v:d(A,B)},{n:'ثلاجة ↔ بوتاجاز',v:d(B,D)},{n:'بوتاجاز ↔ حوض',v:d(D,A)}];
 return {missing:null,legs:legs,total:legs.reduce(function(a,l){return a+l.v},0)};
}
function triModal(){
 const t=triInfo();
 if(t.missing){modal('<div style="direction:rtl;font-size:13px">مثلث العمل محتاج حوض وثلاجة وبوتاجاز في التصميم. الناقص: <b>'+t.missing+'</b>.</div>',[{t:'تمام',f:closeM}]);return}
 const bad=function(v){return v<120||v>270};
 const rows=t.legs.map(function(l){const b=bad(l.v);return '<tr><td>'+l.n+'</td><td><b>'+l.v+'</b> سم ('+(l.v/100).toFixed(2)+' م)</td><td style="color:'+(b?'#b00020':'#0a7a3f')+';font-weight:900">'+(b?'بره المعيار':'مطابق')+'</td></tr>'}).join('');
 const tb=t.total>790;
 const h='<div style="direction:rtl;color:#15130f"><b style="font-size:14px">مثلث العمل</b>'+
  '<div style="font-size:11.5px;color:#6b6455;margin:4px 0 6px">المسافات بين مراكز الحوض والثلاجة والبوتاجاز. المعيار من دليل NKBA: كل ضلع بين ١٢٠ و٢٧٠ سم، ومجموع التلاتة ما يزيدش عن ٧٩٠ سم.</div>'+
  '<table class="wide" style="width:100%"><tr><th>الضلع</th><th>المسافة</th><th>الحكم</th></tr>'+rows+
  '<tr><td><b>المجموع</b></td><td><b>'+t.total+'</b> سم ('+(t.total/100).toFixed(2)+' م)</td><td style="color:'+(tb?'#b00020':'#0a7a3f')+';font-weight:900">'+(tb?'أكبر من ٧٩٠':'مطابق')+'</td></tr></table>'+
  '<div style="font-size:10.5px;color:#8a8474;margin-top:6px">المصدر: NKBA Kitchen Planning Guidelines — media.nkba.org</div></div>';
 modal(h,[{t:'تمام',f:closeM}]);
}
function fillWallAsk(){
 const btns=Object.keys(ANAME).map(function(w){return '<button data-fw="'+w+'" style="padding:12px 14px;margin:4px;border-radius:11px;border:1.5px solid #dcd5c2;background:#f7f5ef;font-weight:900;font-size:13px">حيطة '+ANAME[w]+'</button>'}).join('');
 modal('<div style="direction:rtl;color:#15130f"><b style="font-size:14px">املأ أنهي حيطة؟</b><div style="margin:8px 0">'+btns+'</div><div style="font-size:11.5px;color:#6b6455">بيتضاف وحدات قياسية في الفراغات بس. الموجود مش بيتغيّر، وفيه «تراجع».</div></div>',[{t:'إلغاء',f:closeM}]);
 setTimeout(function(){document.querySelectorAll('[data-fw]').forEach(function(b){b.onclick=function(){try{closeM()}catch(e){};fillWall(b.getAttribute('data-fw'))}})},80);
}
function fillWall(w){
 const len=wallLen(w);
 let used=0;
 (S.units||[]).forEach(function(u){if(u.kind==='island')return;if((typeof wallOf==='function')&&wallOf(u)===w)used+=(+u.w||0)});
 const free=Math.max(0,len-used);
 const n=Math.min(8,Math.floor(free/60));
 if(n<1){toast('مفيش فسحة كفاية على حيطة '+ANAME[w]+' ('+Math.round(free)+' سم فاضية)',2800);return}
 snap();
 let added=0;
 for(let i=0;i<n;i++){
  const d=CAT.find(function(c){return c.k==='b60'});
  if(!d)break;
  const before=(S.units||[]).length;
  let nu=null;try{nu=addUnit(d,w)}catch(e){}
  if(!nu||(S.units||[]).length<=before)break;
  let wl=null;try{wl=wallOf(nu)}catch(e){}
  if(wl&&wl!==w){try{S.units=S.units.filter(function(x){return x!==nu})}catch(e){};break}
  added++;
 }
 try{save()}catch(e){}
 try{refresh()}catch(e){}
 try{build3();if(view==='3d')frame3();render3()}catch(e){}
 try{renderDock(true)}catch(e){}
 toast('اتضاف '+added+' وحدة على حيطة '+ANAME[w]+' ('+Math.round(free)+' سم كانت فاضية) · فيه تراجع',3200);
}
function roomEdit(){
 const inp=(id,lab,v,lo,hi)=>'<label style="display:block;margin:7px 0;font-size:12.5px;font-weight:800">'+lab+
  '<input id="'+id+'" type="number" inputmode="numeric" value="'+v+'" style="width:100%;margin-top:4px;padding:9px;border:1px solid #dcd5c2;border-radius:10px;font-weight:900;font-size:15px;text-align:center;background:#fff"></label>';
 const h='<div style="direction:rtl;color:#15130f"><b style="font-size:14px">مقاس الغرفة</b>'+
  '<div style="font-size:11.5px;color:#6b6455;margin:3px 0 6px">المقاس الحالي '+S.room.w+'×'+S.room.d+'×'+S.room.h+' سم. لو صغّرت الغرفة، الوحدات اللي مش هتدخل بتتظبط مكانها لوحدها، وتقدر ترجّع بزرار «تراجع».</div>'+
  inp('reW','الطول (سم)',S.room.w,150,900)+inp('reD','العرض (سم)',S.room.d,150,900)+inp('reH','الارتفاع (سم)',S.room.h,200,400)+'</div>';
 modal(h,[{t:'طبّق المقاس',f:roomApply},{t:'إلغاء',f:closeM}]);
}
function roomNeed(nw,nd){
 const need={A:0,C:0},up={A:0,C:0};
 (S.units||[]).forEach(function(u){
  if(u.kind==='island')return;
  const wall=(typeof wallOf==='function')?wallOf(u):'A';
  const side=(wall==='A'||wall==='B')?'A':'C';
  if((+u.e||0)>0)up[side]+=(+u.w||0);else need[side]+=(+u.w||0);
 });
 const needA=Math.max(need.A,up.A),needC=Math.max(need.C,up.C);
 return {needA:needA,needC:needC,fitW:Math.max(nw,Math.ceil(needA)),fitD:Math.max(nd,Math.ceil(needC)),overW:needA>nw,overC:needC>nd};
}
function roomApply(){
 const g2=function(id){const e=document.getElementById(id);return e?+e.value:0};
 const nw=Math.max(150,Math.min(900,Math.round(g2('reW')||S.room.w)));
 const nd=Math.max(150,Math.min(900,Math.round(g2('reD')||S.room.d)));
 const nh=Math.max(200,Math.min(400,Math.round(g2('reH')||S.room.h)));
 const need=roomNeed(nw,nd);
 if(need.overW||need.overC){
  const bad=[];if(need.overW)bad.push('الطول '+nw+' سم والوحدات على الحيطة الطويلة محتاجة '+need.fitW+' سم');if(need.overC)bad.push('العرض '+nd+' سم والوحدات على الحيطة القصيرة محتاجة '+need.fitD+' سم');
  modal('<div style="direction:rtl;color:#15130f"><b style="font-size:14px">المقاس الجديد مش مكفي</b><div style="font-size:12.5px;margin:6px 0;line-height:1.6">'+bad.join('<br>')+'</div><div style="font-size:11.5px;color:#6b6455">اختار حل بضغطة:</div></div>',
   [{t:'خلّي الغرفة '+need.fitW+'×'+need.fitD,f:function(){roomGo(need.fitW,need.fitD,nh,'none')}},
    {t:'صغّر الوحدات للمقاس',f:function(){roomGo(nw,nd,nh,'units')}},
    {t:'إلغاء',f:closeM}]);
  return;
 }
 roomGo(nw,nd,nh,'none');
}
function roomGo(nw,nd,nh,mode){
 const need=roomNeed(nw,nd);
 snap();
 S.room.w=nw;S.room.d=nd;S.room.h=nh;
 let moved=0,shrunk=0,over=0;
 if(mode==='units'){
  (S.units||[]).forEach(function(u){
   if(u.kind==='island')return;
   const wall=(typeof wallOf==='function')?wallOf(u):'A';
   const side=(wall==='A'||wall==='B')?'A':'C';
   const tot=(side==='A')?need.needA:need.needC, maxL=(side==='A')?nw:nd;
   if(tot>maxL&&u.w){u.w=Math.max(10,Math.round(u.w*(maxL/tot)));shrunk++}
  });
 }
 const byWall={};
 (S.units||[]).forEach(function(u){
  if(u.kind==='island'){u.x=Math.min(Math.max(0,+u.x||0),Math.max(0,nw-(u.w||0)));u.y=Math.min(Math.max(0,+u.y||0),Math.max(0,nd-(u.d||0)));return}
  const wall=(typeof wallOf==='function')?wallOf(u):'A';
  const maxL=(wall==='A'||wall==='B')?nw:nd;
  const len=(wall==='A'||wall==='B')?u.w:u.d;
  (byWall[wall]=byWall[wall]||[]).push({u:u,len:len,maxL:maxL,wall:wall,a:(typeof along==='function'?along(u):(u.x||0))});
 });
 Object.keys(byWall).forEach(function(w){
  const arr=byWall[w].sort(function(p,q){return p.a-q.a});
  let cur=0;
  arr.forEach(function(it){
   if(cur+it.len<=it.maxL){try{setAlong(it.u,w,cur)}catch(e){};it.u.x=Math.min(Math.max(0,+it.u.x||0),Math.max(0,nw-(it.u.w||0)));it.u.y=Math.min(Math.max(0,+it.u.y||0),Math.max(0,nd-(it.u.d||0)));cur+=it.len}
   else{over++;}
  });
 });
 (S.units||[]).forEach(function(u){if(u.kind==='island')return;const x0=+u.x||0,y0=+u.y||0;const nx=Math.min(Math.max(0,x0),Math.max(0,nw-(u.w||0))),ny=Math.min(Math.max(0,y0),Math.max(0,nd-(u.d||0)));if(nx!==x0||ny!==y0){u.x=nx;u.y=ny;moved++}});
 try{closeM()}catch(e){}
 try{save()}catch(e){}
 try{build3();if(view==='3d')frame3()}catch(e){}
 try{render3()}catch(e){}
 try{render2()}catch(e){}
 try{renderDock(true)}catch(e){}
 toast('الغرفة بقت '+nw+'×'+nd+'×'+nh+' سم'+(moved?' · '+moved+' وحدة اتظبط مكانها':'')+(over?' · تنبيه: '+over+' وحدة مش داخلة في المقاس الجديد':'')+' · فيه تراجع',4200);
}
function ueDims(k,d){const u=ueUnit();if(!u)return;const lo=(k==='d'?20:20);u[k]=Math.max(lo,Math.round((+u[k]||0)+d));try{sel=u.id}catch(e){}try{save()}catch(e){}try{build3();ueGround();ueApply();ueFit()}catch(e){}try{render3()}catch(e){}uePanel()}
function ueAct(a){const u=ueUnit();if(!u)return;try{sel=u.id}catch(e){}
 if(a==='sh-')u.sh=Math.max(0,(u.sh||0)-1);
 else if(a==='sh+')u.sh=Math.min(8,(u.sh||0)+1);
 else if(a==='div')u.div=((u.div||0)+1)%5;
 else if(a==='faces'){try{toggleFaces(u.id)}catch(e){}}
 else if(a==='sys'){try{kdSysPick()}catch(e){}return}
 else if(a==='cmp'){try{cmpOpen(u.id)}catch(e){}return}
 else if(a==='dup'){try{uDup()}catch(e){}return}
 else if(a==='del'){try{uDel();ueClose()}catch(e){}return}
 else if(a==='hideunit'){try{uHide()}catch(e){}return}
 try{save()}catch(e){}
 try{build3();ueGround();ueApply();ueFit()}catch(e){}
 try{render3()}catch(e){}
 uePanel();
}
function colRow(lab,fld,cur){
 const pal=(typeof FR!=='undefined'?FR:[]).slice(0,12);
 const cc=String(cur||'').toUpperCase();
 return '<div style="display:flex;align-items:center;gap:4px;margin:3px 0;overflow-x:auto"><span style="font-size:10.5px;font-weight:900;color:#6b6455;white-space:nowrap;min-width:42px">'+lab+'</span>'+
  pal.map(function(c){return '<button data-uec="'+fld+':'+c[0]+'" title="'+c[1]+'" style="width:24px;height:24px;border-radius:7px;flex:none;border:'+(cc===String(c[0]).toUpperCase()?'3px solid #15130f':'1px solid #d8d2bf')+';background:'+c[0]+'"></button>'}).join('')+'</div>';
}
function ueTools(u){
 const T=document.getElementById('uetools');if(!T)return;
 const dim=(k,n)=>{const v=Math.round(+u[k]||0);return '<div style="display:flex;align-items:center;gap:4px;background:#f7f5ef;border:1px solid #e6dfcb;border-radius:10px;padding:3px 5px"><span style="font-size:10.5px;color:#6b6455;font-weight:700">'+n+'</span><b style="font-size:12.5px;min-width:26px;text-align:center">'+v+'</b><button data-ued="'+k+':-5" style="width:26px;height:26px;border-radius:7px;border:1px solid #dcd5c2;background:#fff;font-weight:900;font-size:14px;line-height:1">−</button><button data-ued="'+k+':5" style="width:26px;height:26px;border-radius:7px;border:1px solid #dcd5c2;background:#fff;font-weight:900;font-size:14px;line-height:1">+</button></div>'};
 const chip=(a,n,on)=>'<button data-ueb="'+a+'" style="padding:8px 9px;border-radius:10px;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#fff6d6':'#f4f1e8')+';font-weight:800;font-size:11px;color:#15130f;white-space:nowrap">'+n+'</button>';
 const sysn=(function(){try{const d=SYS.filter(function(x){return x.id===u.sys})[0];if(d)return (LANG==='ar'?d.ar:d.en)||d.ar;return 'مش متحدد'}catch(e){return 'مش متحدد'}})();
 T.innerHTML='<div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:6px">'+dim('w','عرض')+dim('d','عمق')+dim('h','ارتفاع')+'</div>'+
  '<div style="display:flex;gap:5px;flex-wrap:wrap">'+
  chip('sh-','أرفف −')+'<span style="display:flex;align-items:center;font-weight:900;font-size:12.5px;min-width:16px;justify-content:center">'+((u.sh)||0)+'</span>'+chip('sh+','أرفف +')+
  chip('div','فواصل '+((u.div)||0))+
  chip('faces',(function(){try{return facesState(u.id)?'اقفل الضلف':'افتح الضلف'}catch(e){return 'افتح الضلف'}})())+
  chip('sys','النظام: '+sysn)+chip('cmp','قارن')+
  chip('dup','تكرار')+chip('hideunit',u.hid?'إظهار الوحدة':'إخفاء الوحدة')+chip('del','حذف الوحدة')+'</div>'+
  '<div style="margin-top:6px;border-top:1px solid #ece6d6;padding-top:5px">'+
  colRow('الشاسيه','cCol',u.cCol||(typeof S!=='undefined'?S.cCol:''))+
  colRow('الضلف','col',u.col||(typeof S!=='undefined'?S.front:''))+
  colRow('الفيبر','nCol',u.nCol||(typeof S!=='undefined'?S.nCol:''))+'</div>';
 T.querySelectorAll('[data-ued]').forEach(function(b){b.onclick=function(){const p2=b.getAttribute('data-ued').split(':');ueDims(p2[0],+p2[1])}});
 T.querySelectorAll('[data-ueb]').forEach(function(b){b.onclick=function(){ueAct(b.getAttribute('data-ueb'))}});
 T.querySelectorAll('[data-uec]').forEach(function(b){b.onclick=function(){const p3=b.getAttribute('data-uec').split(':');const uu=ueUnit();if(!uu)return;uu[p3[0]]=p3[1];try{save()}catch(e){}try{build3();ueGround();ueApply();ueFit()}catch(e){}try{render3()}catch(e){}uePanel()}});
}
function uePanel(){
 const u=ueUnit();if(!u)return;
 let el=document.getElementById('uep');
 if(!el){
  el=document.createElement('div');el.id='uep';document.body.appendChild(el);
  el.style.cssText='position:fixed;left:0;right:0;top:0;bottom:0;height:100%;z-index:118;background:#f7f5ef;display:flex;flex-direction:column;direction:rtl;color:#15130f;box-shadow:0 -10px 30px #0003';
  el.innerHTML='<div style="display:flex;align-items:center;gap:7px;padding:9px 12px;border-bottom:2px solid #f5c21b;background:#fff">'+
   '<button id="ueback" style="padding:8px 11px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;color:#15130f;font-weight:800;font-size:12px;white-space:nowrap">→ رجوع</button>'+
   '<b id="uet" style="flex:1;min-width:0;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></b>'+
   '<button id="uex" style="padding:7px 11px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:14px;font-weight:800">×</button></div>'+
   '<div style="display:flex;align-items:center;gap:6px;padding:7px 12px;border-bottom:1px solid #ece6d6;background:#fffdf6">'+
   '<button id="uepeek" style="flex:1;padding:9px 8px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;color:#15130f;font-weight:800;font-size:11.5px">شوف الوحدة</button>'+
   '<button id="ueall" style="flex:1;padding:9px 8px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;color:#15130f;font-weight:800;font-size:11.5px">إظهار الكل</button>'+
   '<button id="ueput" style="flex:1.2;padding:9px 8px;border-radius:10px;border:0;background:#f5c21b;color:#15130f;font-weight:900;font-size:11.5px">رجوع للمطبخ</button></div>'+
   '<div id="uetools" style="padding:7px 12px;border-bottom:1px solid #ece6d6;background:#fff"></div>'+
   '<div id="uel" style="flex:1;overflow-y:auto;padding:4px 11px 34px"></div>';
  el.querySelector('#ueall').onclick=function(){UE.hide={};const uu=ueUnit();if(uu){uu.ueh={};try{save()}catch(e){}}uePanel();try{render3()}catch(e){}};
  el.querySelector('#ueback').onclick=function(){ueClose()};
  el.querySelector('#uex').onclick=function(){ueClose()};
  el.querySelector('#uepeek').onclick=function(){window.__uePeek=!window.__uePeek;uePanel();try{render3()}catch(e){}};
  el.querySelector('#ueput').onclick=function(){const _id=UE.uid;try{sel=_id}catch(e){}try{UE.hide={};const _u=ueUnit();if(_u)_u.ueh={}}catch(e){}ueClose();try{build3();frame3();render3();renderDock(true);save()}catch(e){}try{toast('الوحدة رجعت مكانها في المطبخ',2400)}catch(e){}};
 }
 const t=document.getElementById('uet');if(t)t.textContent='محرر الوحدة #'+num(u)+' · '+u.w+'×'+u.d+'×'+u.h+' سم';
 ueTools(u);
 const _pk=!!window.__uePeek;
 el.style.top=_pk?'auto':'56px';el.style.height=_pk?'86px':'calc(100% - 56px)';el.style.borderRadius=_pk?'16px 16px 0 0':'14px 14px 0 0';
 const _hb=el.querySelector('#ueback');if(_hb)_hb.style.display=_pk?'none':'';
 const _lx=el.querySelector('#uex');if(_lx)_lx.style.display=_pk?'none':'';
 const _pb=el.querySelector('#uepeek');if(_pb)_pb.textContent=_pk?'رجّع القايمة':'شوف الوحدة';
 const _b1=el.firstChild;if(_b1)_b1.style.display=_pk?'none':'';
 const _lb=document.getElementById('uel');if(_lb)_lb.style.display=_pk?'none':'';
 const L=document.getElementById('uel');if(!L)return;
 const sc=L.scrollTop;
 L.innerHTML=ueListHTML(u);
 L.scrollTop=sc;
 L.querySelectorAll('[data-uea]').forEach(function(b){
  b.onclick=function(){
   const k=b.dataset.uek,a=b.dataset.uea;
   if(a==='eye'){UE.hide[k]=!UE.hide[k]}
   else if(a==='lock'){UE.lock[k]=!UE.lock[k]}
   else if(a==='sel'){UE.sel=UE.sel||{};UE.sel[k]=!UE.sel[k]}
   else if(a==='del'){UE.del[k]=!UE.del[k];ueSyncDel()}
   try{const uu=ueUnit();if(uu){uu.ueh=UE.hide;uu.uel=UE.lock;save()}}catch(e){}
   uePanel();try{ueApply()}catch(e){}try{render3()}catch(e){}
  };
 });
}
function ueSyncDel(){
 const u=ueUnit();if(!u)return;
 const arr=[];Object.keys(UE.del).forEach(function(k){if(UE.del[k]&&k.indexOf('part:')===0)arr.push(k.slice(5))});
 u.delP=arr;
 try{save()}catch(e){}
}
function ueOpen(id){
 const u=find(id);if(!u)return;
 UE.on=true;UE.uid=id;UE.hide=(u.ueh&&JSON.parse(JSON.stringify(u.ueh)))||{};UE.lock=(u.uel&&JSON.parse(JSON.stringify(u.uel)))||{};UE.sel={};UE.del={};
 try{setPanel(false)}catch(e){}
 try{document.body.classList.add('ue-full')}catch(e){}
 try{var _st=document.getElementById('uecss');if(!_st){_st=document.createElement('style');_st.id='uecss';_st.textContent='body.ue-full #steps,body.ue-full #dock,body.ue-full #dockTop{display:none!important}';document.head.appendChild(_st)}}catch(e){}
 try{const m=document.getElementById('mvbar');if(m)m.remove()}catch(e){}
 try{const p=document.getElementById('uprops');if(p)p.remove()}catch(e){}
 try{if(view!=='3d')setView('3d')}catch(e){}
 build3();ueGround();ueApply();ueFit();render3();
 uePanel();
}
function ueClose(){
 UE.on=false;UE.uid=0;UE.sel={};window.__uePeek=false;
 try{document.body.classList.remove('ue-full')}catch(e){}
 const p=document.getElementById('uep');if(p)p.remove();
 if(UE.g)UE.g.visible=false;
 build3();try{fitScene()}catch(e){}render3();try{mvBar()}catch(e){}
}
try{window.__pm=function(n){try{return cutMeta(n)}catch(e){return null}};window.__ueOpen=ueOpen;window.__ueClose=ueClose;window.__uePanel=uePanel;
 window.__ueTreeOf=function(id){try{const u=find(id);return u?ueTree(u):null}catch(e){return null}};
 window.__ueVis=function(){try{let n=0,v=0;unitsG.children.forEach(function(g){n++;if(g.visible)v++});const g=ueGroup();let d=0,h=0,pk=0,red=0;if(g)g.traverse(function(o){if(o.userData&&o.userData.uek){d++;if(o.visible)h++}if(o.userData&&o.userData.pk){pk++;if(_REDM&&o.material===_REDM)red++}});return {units:n,visible:v,room:roomG.visible,tagged:d,shown:h,pk:pk,red:red}}catch(e){return String(e)}};
}catch(e){}

function mvBar(){
 const u=find(sel);let el=document.getElementById('mvbar');
 if(!u||view==='walk'){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='mvbar';document.body.appendChild(el)}
 el.style.cssText='position:fixed;left:8px;right:8px;bottom:96px;z-index:96;display:flex;gap:6px;flex-wrap:wrap;background:#fffffff2;border:1px solid #e0b100;border-radius:13px;padding:8px;box-shadow:0 10px 30px #0002';
 const btn=function(k,t,on){return '<button data-mv2="'+k+'" style="flex:1;min-width:64px;padding:9px 6px;border-radius:10px;border:1px solid '+(on?'#f5c21b':'#dcd5c2')+';background:'+(on?'#f5c21b':'#f4f1e8')+';color:'+(on?'#15130f':'#15130f')+';font-size:12px;font-weight:800">'+t+'</button>'};
 const quick=['#F2EDE2','#D9D4C7','#9C9A94','#3B3B3B','#8B6B4A','#2F5D8A'];
 const qrow='<div style="display:flex;gap:6px;width:100%;justify-content:space-between;margin-bottom:6px">'+quick.map(function(c){
  const cur=(u.col||S.front||'').toLowerCase();
  return '<button data-qc="'+c+'" aria-label="'+c+'" style="flex:1;height:34px;border-radius:9px;border:2px solid '+(cur===c.toLowerCase()?'#f5c21b':'#dcd5c2')+';background:'+c+'"></button>';
 }).join('')+'</div>';
 el.innerHTML=qrow+btn('ue','محرر الوحدة',false)+(mergeFrom?btn('merge','دوس على الوحدة التانية',true):btn('merge','دمج مع وحدة',false))+(u.g?btn('unmerge','فك الدمج'):'')+
  '<button data-mv2="close" style="padding:9px 10px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;color:#15130f;font-size:12px">قفل</button>';
 el.querySelectorAll('[data-qc]').forEach(function(b){
  b.onclick=function(){
   const u2=find(sel);if(!u2)return;
   snap();const L=moveSet(u2);L.forEach(function(o){o.col=b.dataset.qc});
   save();refresh();mvBar();toast('اللون اتغير');
  };
 });
 el.querySelectorAll('[data-mv2]').forEach(function(b){
  b.onclick=function(){
   const k=b.dataset.mv2;
   if(k==='close'){mergeFrom=0;el.remove();return}
   if(k==='ue'){ueOpen(u.id);return}
   if(k==='merge'){
    if(!u)return;
    if(!mergeFrom){mergeFrom=u.id;toast('دوس على الوحدة اللي عايز تدمجها معاها');mvBar();return}
    mergeTwo(mergeFrom,u.id);return}
   if(k==='unmerge'){
    const L=moveSet(u);snap();L.forEach(function(o){delete o.g});mergeFrom=0;save();refresh();mvBar();toast('الدمج اتفك');return}
  };
 });
}

/* ==== build 75: مكتبة RAL الكلاسيك ==== */
const RALC=[["1000","Green beige","#CDBA88"],["1001","Beige","#D0B084"],["1002","Sand yellow","#D2AA6D"],["1003","Signal yellow","#F9A800"],["1004","Golden yellow","#E49E00"],["1005","Honey yellow","#CB8E00"],["1006","Maize yellow","#E29000"],["1007","Daffodil yellow","#E88C00"],["1011","Brown beige","#AF804F"],["1012","Lemon yellow","#DDAF27"],["1013","Oyster white","#E3D9C6"],["1014","Ivory","#DDC49A"],["1015","Light ivory","#E6D2B5"],["1016","Sulfur yellow","#F1DD38"],["1017","Saffron yellow","#F6A950"],["1018","Zinc yellow","#FACA30"],["1019","Grey beige","#A48F7A"],["1020","Olive yellow","#A08F65"],["1021","Colza yellow","#F6B600"],["1023","Traffic yellow","#F7B500"],["1024","Ochre yellow","#BA8F4C"],["1026","Luminous yellow","#FFFF00"],["1027","Curry","#A77F0E"],["1028","Melon yellow","#FF9B00"],["1032","Broom yellow","#E2A300"],["1033","Dahlia yellow","#F99A1C"],["1034","Pastel yellow","#EB9C52"],["1035","Pearl beige","#908370"],["1036","Pearl gold","#80643F"],["1037","Sun yellow","#F09200"],["2000","Yellow orange","#DD7907"],["2001","Red orange","#BE4E20"],["2002","Vermilion","#C63927"],["2003","Pastel orange","#FA842B"],["2004","Pure orange","#E75B12"],["2005","Luminous orange","#FF2300"],["2007","Luminous bright orange","#FFA421"],["2008","Bright red orange","#F3752C"],["2009","Traffic orange","#E15501"],["2010","Signal orange","#D4652F"],["2011","Deep orange","#EC7C25"],["2012","Salmon orange","#DB6A50"],["2013","Pearl orange","#954527"],["2017","RAL orange","#FA4402"],["3000","Flame red","#AB2524"],["3001","Signal red","#A02128"],["3002","Carmine red","#A1232B"],["3003","Ruby red","#8D1D2C"],["3004","Purple red","#701F29"],["3005","Wine red","#5E2028"],["3007","Black red","#402225"],["3009","Oxide red","#703731"],["3011","Brown red","#7E292C"],["3012","Beige red","#CB8D73"],["3013","Tomato red","#9C322E"],["3014","Antique pink","#D47479"],["3015","Light pink","#E1A6AD"],["3016","Coral red","#AC4034"],["3017","Rose","#D3545F"],["3018","Strawberry red","#D14152"],["3020","Traffic red","#C1121C"],["3022","Salmon pink","#D56D56"],["3024","Luminous red","#F70000"],["3026","Luminous bright red","#FF0000"],["3027","Raspberry red","#B42041"],["3028","Pure red","#E72512"],["3031","Orient red","#AC323B"],["3032","Pearl ruby red","#711521"],["3033","Pearl pink","#B24C43"],["4001","Red lilac","#8A5A83"],["4002","Red violet","#933D50"],["4003","Heather violet","#D15B8F"],["4004","Claret violet","#691639"],["4005","Blue lilac","#83639D"],["4006","Traffic purple","#992572"],["4007","Purple violet","#4A203B"],["4008","Signal violet","#904684"],["4009","Pastel violet","#A38995"],["4010","Telemagenta","#C63678"],["4011","Pearl violet","#8773A1"],["4012","Pearl blackberry","#6B6880"],["5000","Violet blue","#384C70"],["5001","Green blue","#1F4764"],["5002","Ultramarine blue","#2B2C7C"],["5003","Sapphire blue","#2A3756"],["5004","Black blue","#1D1F2A"],["5005","Signal blue","#154889"],["5007","Brilliant blue","#41678D"],["5008","Grey blue","#313C48"],["5009","Azure blue","#2E5978"],["5010","Gentian blue","#13447C"],["5011","Steel blue","#232C3F"],["5012","Light blue","#3481B8"],["5013","Cobalt blue","#232D53"],["5014","Pigeon blue","#6C7C98"],["5015","Sky blue","#2874B2"],["5017","Traffic blue","#0E518D"],["5018","Turquoise blue","#21888F"],["5019","Capri blue","#1A5784"],["5020","Ocean blue","#0B4151"],["5021","Water blue","#07737A"],["5022","Night blue","#2F2A5A"],["5023","Distant blue","#4D668E"],["5024","Pastel blue","#6A93B0"],["5025","Pearl Gentian blue","#296478"],["5026","Pearl night blue","#102C54"],["6000","Patina green","#327662"],["6001","Emerald green","#28713E"],["6002","Leaf green","#276235"],["6003","Olive green","#4B573E"],["6004","Blue green","#0E4243"],["6005","Moss green","#0F4336"],["6006","Grey olive","#40433B"],["6007","Bottle green","#283424"],["6008","Brown green","#35382E"],["6009","Fir green","#26392F"],["6010","Grass green","#3E753B"],["6011","Reseda green","#68825B"],["6012","Black green","#31403D"],["6013","Reed green","#797C5A"],["6014","Yellow olive","#444337"],["6015","Black olive","#3D403A"],["6016","Turquoise green","#026A52"],["6017","May green","#468641"],["6018","Yellow green","#48A43F"],["6019","Pastel green","#B7D9B1"],["6020","Chrome green","#354733"],["6021","Pale green","#86A47C"],["6022","Olive-drab/brown olive","#3E3C32"],["6024","Traffic green","#008754"],["6025","Fern green","#53753C"],["6026","Opal green","#005D52"],["6027","Light green","#81C0BB"],["6028","Pine green","#2D5546"],["6029","Mint green","#007243"],["6032","Signal green","#0F8558"],["6033","Mint turquoise","#478A84"],["6034","Pastel turquoise","#7FB0B2"],["6035","Pearl green","#1B542C"],["6036","Pearl opal green","#005D4C"],["6037","Pure green","#25E712"],["6038","Luminous green","#00F700"],["7000","Squirrel grey","#7E8B92"],["7001","Silver grey","#8F999F"],["7002","Olive grey","#817F68"],["7003","Moss grey","#7A7B6D"],["7004","Signal grey","#9EA0A1"],["7005","Mouse grey","#6B716F"],["7006","Beige grey","#756F61"],["7008","Khaki grey","#746643"],["7009","Green grey","#5B6259"],["7010","Tarpaulin grey","#575D57"],["7011","Iron grey","#555D61"],["7012","Basalt grey","#596163"],["7013","Brown grey","#555548"],["7015","Slate grey","#51565C"],["7016","Anthracite grey","#373F43"],["7021","Black grey","#2E3234"],["7022","Umbra grey","#4B4D46"],["7023","Concrete grey","#818479"],["7024","Graphite grey","#474A50"],["7026","Granite grey","#374447"],["7030","Stone grey","#939388"],["7031","Blue grey","#5D6970"],["7032","Pebble grey","#B9B9A8"],["7033","Cement grey","#818979"],["7034","Yellow grey","#939176"],["7035","Light grey","#CBD0CC"],["7036","Platinum grey","#9A9697"],["7037","Dusty grey","#7C7F7E"],["7038","Agate grey","#B4B8B0"],["7039","Quartz grey","#6B695F"],["7040","Window grey","#9DA3A6"],["7042","Traffic grey A","#8F9695"],["7043","Traffic grey B","#4E5451"],["7044","Silk grey","#BDBDB2"],["7045","Telegrey 1","#91969A"],["7046","Telegrey 2","#82898E"],["7047","Telegrey 4","#CFD0CF"],["7048","Pearl mouse grey","#888175"],["8000","Green brown","#887142"],["8001","Ochre brown","#9C6B30"],["8002","Signal brown","#7B5141"],["8003","Clay brown","#80542F"],["8004","Copper brown","#8F4E35"],["8007","Fawn brown","#6F4A2F"],["8008","Olive brown","#6F4F28"],["8011","Nut brown","#5A3A29"],["8012","Red brown","#673831"],["8014","Sepia brown","#49392D"],["8015","Chestnut brown","#633A34"],["8016","Mahogany brown","#4C2F26"],["8017","Chocolate brown","#44322D"],["8019","Grey brown","#3F3A3A"],["8022","Black brown","#211F20"],["8023","Orange brown","#A65E2F"],["8024","Beige brown","#79553C"],["8025","Pale brown","#755C49"],["8028","Terra brown","#4E3B2B"],["8029","Pearl copper","#773C27"],["9001","Cream","#EFEBDC"],["9002","Grey white","#DDDED4"],["9003","Signal white","#F4F8F4"],["9004","Signal black","#2E3032"],["9005","Jet black","#0A0A0D"],["9006","White aluminium","#A5A8A6"],["9007","Grey aluminium","#8F8F8C"],["9010","Pure white","#F7F9EF"],["9011","Graphite black","#1C1C1C"],["9012","Clean room white","#FFFDE6"],["9016","Traffic white","#F7FBF5"],["9017","Traffic black","#2A2D2F"],["9018","Papyrus white","#CFD3CD"],["9022","Pearl light grey","#858583"],["9023","Pearl dark grey","#7E8182"]];
function ralFam(hex){
 const n=parseInt(String(hex).replace('#',''),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2/255,s=mx===mn?0:(mx-mn)/(255-Math.abs(mx+mn-255));
 if(l>0.90)return 'أبيض'; if(l<0.12)return 'أسود'; if(s<0.10)return 'رمادي';
 const d=mx-mn;let h;
 if(mx===r)h=((g-b)/d+(g<b?6:0)); else if(mx===g)h=((b-r)/d+2); else h=((r-g)/d+4);
 h=h*60;
 if(h<15||h>=345)return (l<0.35?'نبيتي':'أحمر');
 if(h<45)return (l<0.32?'بني':(l>0.55&&s<0.55?'بيج':'برتقالي'));
 if(h<70)return (l<0.42?'بني':(l>0.72&&s<0.45?'كريمي':'أصفر'));
 if(h<100)return 'ليموني'; if(h<160)return (l<0.30?'زيتوني':'أخضر'); if(h<200)return 'سماوي'; if(h<260)return 'أزرق';
 if(h<300)return 'بنفسجي'; return 'بمبي';
}
function ralStore(k,d){try{const v=JSON.parse(localStorage.getItem(k)||d);return Array.isArray(v)?v:JSON.parse(d)}catch(e){return JSON.parse(d)}}
function ralSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function hgRow(u){
 const cur=u.hg||'L';
 const B2=[['L','شمال'],['R','يمين'],['U','فوق'],['D','تحت']];
 return '<div style="display:flex;gap:5px;align-items:center;margin-top:6px;flex-wrap:wrap"><span style="min-width:76px;font-size:11.5px;font-weight:800">فتح الضلفة</span>'+
  B2.map(function(x){return '<button data-hg="'+x[0]+'" style="padding:7px 11px;border-radius:9px;border:1px solid '+(cur===x[0]?'#e0b100':'#dcd5c2')+';background:'+(cur===x[0]?'#f5c21b':'#fff')+';font-size:11.5px;font-weight:800">'+x[1]+'</button>'}).join('')+'</div>';
}
function doorRow(u){
 if(u.kind==='fridge'||u.kind==='micro')return '';
 const cur=Math.max(1,Math.min(4,u.doors||1));
 const B4=[['1','ضلفة واحدة'],['2','ضلفتين'],['3','3 ضلف'],['4','4 ضلف']];
 return '<div style="display:flex;gap:5px;align-items:center;margin-top:6px;flex-wrap:wrap"><span style="min-width:76px;font-size:11.5px;font-weight:800">عدد الضلف</span>'+
  B4.map(function(x){const on=(cur===+x[0]);return '<button data-dn="'+x[0]+'" style="padding:7px 11px;border-radius:9px;border:1px solid '+(on?'#e0b100':'#dcd5c2')+';background:'+(on?'#f5c21b':'#fff')+';font-size:11.5px;font-weight:800">'+x[1]+'</button>'}).join('')+
  '<span style="font-size:10px;color:#6b6455">ضلفة واحدة = الضلفتين يتضمّوا في ضلفة</span></div>';
}
function uCard(u){
 if(!u)return '';
 const _U=col3(u);const pal=(typeof FR!=='undefined'?FR:[]).slice(0,10);
 const row=function(lbl,field,cur,ral){
  let o='<div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;margin:5px 0"><span style="min-width:76px;font-size:11.5px;font-weight:800">'+lbl+'</span>';
  pal.forEach(function(c){o+='<button data-dc="'+field+'" data-dv="'+c[0]+'" aria-label="'+c[0]+'" style="width:29px;height:29px;border-radius:9px;border:2px solid '+((String(cur||'').toLowerCase()===String(c[0]).toLowerCase())?'#f5c21b':'#dcd5c2')+';background:'+c[0]+'"></button>'});
  o+='<button data-dral="'+ral+'" style="padding:5px 8px;border-radius:9px;border:1px solid #dcd5c2;background:#fff;color:#8a6a00;font-size:11px;font-weight:800">RAL</button></div>';
  return o};
 return '<div id="ucard" style="border:1px solid #e0b100;border-radius:14px;padding:9px;margin:8px 0;background:#fffdf4">'+
  '<div style="display:flex;align-items:center;gap:6px;margin-bottom:5px"><b style="color:#8a6a00;font-size:13px">خصائص الوحدة #'+num(u)+'</b></div>'+
  '<div style="display:flex;gap:5px;align-items:center;margin-bottom:5px;font-size:11.5px"><span>عرض</span><input data-udim="w" type="number" value="'+u.w+'" style="width:58px;padding:6px;border:1px solid #dcd5c2;border-radius:8px;text-align:center"><span>عمق</span><input data-udim="d" type="number" value="'+u.d+'" style="width:58px;padding:6px;border:1px solid #dcd5c2;border-radius:8px;text-align:center"><span>ارتفاع</span><input data-udim="h" type="number" value="'+u.h+'" style="width:58px;padding:6px;border:1px solid #dcd5c2;border-radius:8px;text-align:center"></div>'+
  row('الشاسيه','cCol',_U.c,'c')+row('قطاع الضلفة','pCol',_U.p,'p')+row('حشو الضلفة','fCol',_U.f,'f')+row('قطاع الرف','sCol',_U.s,'s')+row('حشو الرف','sfCol',_U.sf,'sf')+row('الجناب والظهر','nCol',_U.n,'n')+
  hgRow(u)+ddRow(u)+gridRow(u)+
  '<button data-nb="1" style="width:100%;margin-top:5px;padding:9px;border-radius:10px;border:1px solid '+(u.nb?'#e0b100':'#dcd5c2')+';background:'+(u.nb?'#f5c21b':'#fff')+';font-weight:800;font-size:12px">الضهر: '+(u.nb?'من غيره':'معاه')+'</button>'+
  '</div>';
}
function ralSheet(part){
 const u=find(sel); if(!u){toast('اختار وحدة الأول');return}
 const NM={d:'الضلف',p:'قطاع الضلفة',c:'الشاسيه',s:'قطاع الرف',f:'حشو الضلفة (فيبر)',sf:'حشو الرف (فيبر)',n:'الجناب والظهر'}[part]||'اللون';
 const FIELD={d:'col',p:'pCol',c:'cCol',s:'sCol',f:'fCol',sf:'sfCol',n:'nCol'}[part]||'col';
 let el=document.getElementById('ralsheet'); if(el)el.remove();
 el=document.createElement('div'); el.id='ralsheet';
 el.style.cssText='position:fixed;inset:0;z-index:420;background:#fbfaf6;direction:rtl;display:flex;flex-direction:column;font-family:Tahoma,Arial;color:#15130f';
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:12px 12px 8px;border-bottom:1px solid #e6e0ce;background:#fff"><b style="font-size:14px;color:#8a6a00">RAL · لون '+NM+'</b><span style="flex:1"></span><button data-ralx="1" style="width:34px;height:34px;border-radius:10px;border:1px solid #dcd5c2;background:#f4f1e8;font-size:16px;color:#15130f">×</button></div>'+
  '<div style="padding:8px 12px"><input id="ralq" placeholder="دور برقم RAL أو الاسم أو اللون" style="width:100%;box-sizing:border-box;background:#fff;border:1px solid #dcd5c2;border-radius:11px;padding:11px 12px;font-size:13px;color:#15130f"></div>'+
  '<div id="raltabs" style="display:flex;gap:6px;padding:0 12px 8px"></div>'+
  '<div id="ralgrid" style="flex:1;overflow-y:auto;padding:0 10px 24px"></div>';
 document.body.appendChild(el);
 const grid=el.querySelector('#ralgrid'),q=el.querySelector('#ralq'),tabs=el.querySelector('#raltabs');
 let tab='all';
 const draw=function(){
  const s=(q.value||'').trim().toLowerCase();
  const fav=ralStore('kd_ral_fav','[]'),rec=ralStore('kd_ral_rec','[]');
  let list=RALC;
  if(tab==='fav')list=RALC.filter(function(c){return fav.indexOf(c[0])>=0});
  else if(tab==='rec')list=rec.map(function(cd){return RALC.filter(function(c){return c[0]===cd})[0]}).filter(Boolean);
  if(s)list=list.filter(function(c){return c[0].indexOf(s)>=0||c[1].toLowerCase().indexOf(s)>=0||ralFam(c[2]).indexOf(s)>=0});
  if(!list.length){grid.innerHTML='<div style="text-align:center;color:#6b6455;font-size:12px;padding:26px">مفيش نتايج</div>';return}
  grid.innerHTML='<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+list.map(function(c){
   const on=(String(u[FIELD]||'').toLowerCase()===c[2].toLowerCase());
   const st=fav.indexOf(c[0])>=0;
   return '<div data-code="'+c[0]+'" style="position:relative;border:1px solid '+(on?'#f5c21b':'#e2dbc8')+';border-radius:12px;overflow:hidden;background:#fff">'+
    '<div style="height:52px;background:'+c[2]+';border-bottom:1px solid #eceae2"></div>'+
    '<div style="padding:5px 6px 7px"><div style="font-size:11px;font-weight:800;direction:ltr;text-align:right">RAL '+c[0]+'</div>'+
    '<div style="font-size:9px;color:#6b6455;direction:ltr;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+c[1]+'</div>'+
    '<div style="font-size:9px;color:#8a6a00">'+ralFam(c[2])+'</div></div>'+
    '<button data-fav="'+c[0]+'" style="position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:7px;border:1px solid #ffffff88;background:#ffffffcc;font-size:12px;line-height:1;color:'+(st?'#8a6a00':'#b9b2a0')+'">'+(st?'★':'☆')+'</button>'+
    '</div>';
  }).join('')+'</div>';
  grid.querySelectorAll('[data-code]').forEach(function(t){t.onclick=function(e){
   if(e.target.closest('[data-fav]'))return;
   const code=t.dataset.code,c=RALC.filter(function(z){return z[0]===code})[0];if(!c)return;
   try{snap()}catch(_){} u[FIELD]=c[2]; try{save()}catch(_){}
   const rc=ralStore('kd_ral_rec','[]').filter(function(z){return z!==code});rc.unshift(code);ralSave('kd_ral_rec',rc.slice(0,12));
   try{refresh()}catch(_){} try{renderDock(true)}catch(_){}
   el.remove();try{unitProps(u)}catch(_){} toast('اتغير لون '+NM+': RAL '+code);
  }});
  grid.querySelectorAll('[data-fav]').forEach(function(b){b.onclick=function(e){e.stopPropagation();
   const code=b.dataset.fav;let f2=ralStore('kd_ral_fav','[]');const i=f2.indexOf(code);if(i>=0)f2.splice(i,1);else f2.unshift(code);ralSave('kd_ral_fav',f2);draw()}});
 };
 const drawTabs=function(){
  const T=[['all','الكل'],['fav','المفضلة'],['rec','الأخير']];
  tabs.innerHTML=T.map(function(t2){return '<button data-tab="'+t2[0]+'" style="flex:1;padding:8px 4px;border-radius:10px;border:1px solid '+(tab===t2[0]?'#f5c21b':'#dcd5c2')+';background:'+(tab===t2[0]?'#f5c21b':'#f4f1e8')+';font-size:12px;font-weight:800;color:#15130f">'+t2[1]+'</button>'}).join('');
  tabs.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){tab=b.dataset.tab;drawTabs();draw()}});
 };
 drawTabs();draw();
 q.oninput=draw;
 el.querySelector('[data-ralx]').onclick=function(){el.remove()};
}
function unitProps(u){
 const old=document.getElementById('uprops');if(old)old.remove();
 if(!u)return;
 try{setPanel(false)}catch(e){}
 const el=document.createElement('div');el.id='uprops';document.body.appendChild(el);
 el.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:250;background:#fffffff7;border-top:1px solid #e0b100;border-radius:18px 18px 0 0;padding:14px 12px calc(34px + env(safe-area-inset-bottom,0px));color:#15130f;direction:rtl;box-shadow:0 -10px 34px #000c;max-height:62vh;overflow-y:auto';
 const ip='style="width:72px;background:#f7f5ee;color:#8a6a00;border:1px solid #dcd5c2;border-radius:9px;padding:8px;text-align:center;font-weight:800"';
 const _U3=col3(u);const pal=(typeof FR!=='undefined'?FR:[]).slice(0,10);
 const prow=function(lbl,attr,cur){let o='';pal.forEach(function(c){o+='<button data-'+attr+'="'+c[0]+'" aria-label="'+c[0]+'" style="width:38px;height:38px;border-radius:10px;border:2px solid '+((String(cur||'').toLowerCase()===String(c[0]).toLowerCase())?'#f5c21b':'#dcd5c2')+';background:'+c[0]+'"></button>'});
  o+='<button data-ral="'+attr+'" style="flex:0 0 100%;margin-top:6px;padding:8px 9px;border-radius:10px;border:1px solid #dcd5c2;background:#fff;color:#8a6a00;font-size:11.5px;font-weight:800">مكتبة RAL</button>';
  return '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:7px"><span style="min-width:52px;font-size:12px;font-weight:800">'+lbl+'</span>'+o+'</div>'};
 const sw=prow('الشاسيه','ucc',_U3.c)+prow('قطاع الضلفة','ucp',_U3.p)+prow('حشو الضلفة (فيبر)','ucf',_U3.f)+prow('قطاع الرف','ucs',_U3.s)+prow('حشو الرف (فيبر)','ucsf',_U3.sf)+prow('الجناب والظهر (١.٨ سم)','ucn',_U3.n);
 el.innerHTML='<div style="display:flex;align-items:center;gap:8px;margin-bottom:9px"><b style="color:#8a6a00;font-size:13.5px">خصائص الوحدة #'+num(u)+'</b><span style="flex:1"></span>'+
  '<button data-up="ok" style="background:#f5c21b;color:#15130f;border:none;border-radius:9px;padding:8px 14px;font-weight:800">تم</button></div>'+
  '<div style="display:flex;gap:6px;align-items:center;margin-bottom:9px"><span>عرض</span><input data-up="w" type="number" '+ip+' value="'+u.w+'"><span>عمق</span><input data-up="d" type="number" '+ip+' value="'+u.d+'"><span>ارتفاع</span><input data-up="h" type="number" '+ip+' value="'+u.h+'"></div>'+
  sw+doorRow(u)+hgRow(u)+ddRow(u)+gridRow(u)+
  '<div style="display:flex;gap:8px;margin-top:10px"><button data-nb="1" style="flex:1;padding:11px;border-radius:11px;border:1px solid '+(u.nb?'#e0b100':'#dcd5c2')+';background:'+(u.nb?'#f5c21b':'#fff')+';color:#15130f;font-weight:800;font-size:12.5px">الضهر: '+(u.nb?'من غيره':'معاه')+'</button></div>'+
  '<div style="display:flex;gap:8px;margin-top:12px"><button data-mrg="1" style="flex:1;padding:11px;border-radius:11px;border:none;background:#15130f;color:#f5c21b;font-weight:800;font-size:12.5px">دمج مع اللي جنبه</button><button data-umrg="1" style="flex:1;padding:11px;border-radius:11px;border:1px solid #dcd5c2;background:#fff;color:#15130f;font-weight:800;font-size:12.5px">فك الدمج</button></div>';
 el.querySelectorAll('input[data-up]').forEach(function(inp){inp.onchange=function(){
  const k=inp.dataset.up;const v=Math.max(20,Math.min(300,Math.round(+this.value||0)));
  u[k]=v;snap();save();refresh();try{renderDock(true)}catch(e){}}});
 el.querySelectorAll('button[data-uc]').forEach(function(b){b.onclick=function(){u.col=b.dataset.uc;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucc]').forEach(function(b){b.onclick=function(){u.cCol=b.dataset.ucc;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucp]').forEach(function(b){b.onclick=function(){u.pCol=b.dataset.ucp;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucs]').forEach(function(b){b.onclick=function(){u.sCol=b.dataset.ucs;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucn]').forEach(function(b){b.onclick=function(){u.nCol=b.dataset.ucn;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucsf]').forEach(function(b){b.onclick=function(){u.sfCol=b.dataset.ucsf;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ucf]').forEach(function(b){b.onclick=function(){u.fCol=b.dataset.ucf;u.col=b.dataset.ucf;save();refresh();try{renderDock(true)}catch(e){}unitProps(u)}});
 el.querySelectorAll('button[data-ral]').forEach(function(b){b.onclick=function(){const m={uc:'d',ucp:'p',ucc:'c',ucs:'s',ucf:'f',ucsf:'sf',ucn:'n'};ralSheet(m[b.dataset.ral]||'d')}});
 el.querySelectorAll('[data-nb]').forEach(function(b){b.onclick=function(){snap();u.nb=u.nb?0:1;save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-hg]').forEach(function(b){b.onclick=function(){snap();u.hg=b.dataset.hg;save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-dn]').forEach(function(b){b.onclick=function(){snap();u.doors=+b.dataset.dn;save();refresh();try{renderDock(true)}catch(e){}try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-dd]').forEach(function(b){b.onclick=function(){snap();u.dd=+b.dataset.dd;save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-gn]').forEach(function(b){b.onclick=function(){snap();gridSet(u,'n',+b.dataset.gn,0);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-ge]').forEach(function(b){b.onclick=function(){snap();gridSet(u,'eq',0,0);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-gs]').forEach(function(b){b.onclick=function(){snap();gridSet(u,'s',+b.dataset.gs,+b.dataset.gv);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-gt]').forEach(function(b){b.onclick=function(){snap();gridSet(u,'t',+b.dataset.gt,b.dataset.tv);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-ga]').forEach(function(b){b.onclick=function(){snap();gridSet(u,b.dataset.ga,0,0);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('input[data-gsl]').forEach(function(inp){inp.oninput=function(){gridSet(u,'w',+this.dataset.gsl,+this.value);save();if(view==='2d')render2();else{build3();render3()}};inp.onchange=function(){snap();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('input[data-gw]').forEach(function(inp){inp.onchange=function(){snap();gridSet(u,'w',+this.dataset.gw,+this.value);save();refresh();try{unitProps(u)}catch(e){}}});
 el.querySelectorAll('[data-mrg]').forEach(function(b){b.onclick=function(){const r=mergeNeighbour(u);try{toast(r)}catch(e){}el.remove();unitProps(find(sel)||u)}});
 el.querySelectorAll('[data-umrg]').forEach(function(b){b.onclick=function(){const r=unmergeUnit(u);try{toast(r)}catch(e){}el.remove()}});
 const ok=el.querySelector('[data-up="ok"]');if(ok)ok.onclick=function(){el.remove()};
}
function posCard(u){
 let el=document.getElementById('poscard');
 if(el){el.remove()}
 el=document.createElement('div');el.id='poscard';document.body.appendChild(el);
 el.style.cssText='position:fixed;left:8px;right:8px;bottom:150px;z-index:97;background:#fffffff5;border:1px solid #e0b100;border-radius:14px;padding:10px;color:#15130f;font-size:12px;box-shadow:0 10px 30px #0002';
 const ip='style="width:70px;background:#f7f5ee;color:#8a6a00;border:1px solid #dcd5c2;border-radius:8px;padding:8px;text-align:center;font-weight:800"';
 el.innerHTML='<div style="display:flex;gap:6px;align-items:center;margin-bottom:8px"><b style="color:#8a6a00;font-size:13px">موضع الوحدة (سم)</b><span style="flex:1"></span>'+
  '<button data-pc=\"close\" style="background:#f4f1e8;color:#15130f;border:none;border-radius:9px;padding:7px 11px">قفل</button></div>'+
  '<div style="display:flex;gap:6px;align-items:center"><span>س</span><input data-pc="x" type="number" '+ip+' value="'+u.x+'"><span>ص</span><input data-pc="y" type="number" '+ip+' value="'+u.y+'"><span>ارتفاع</span><input data-pc="e" type="number" '+ip+' value="'+(u.e||0)+'"></div>';
 const set=function(k,v){
  const L=moveSet(find(sel));if(!L.length)return;
  snap();
  if(k==='e'){L.forEach(function(o){o.e=Math.max(0,Math.round(v))})}
  else{const d=(k==='x')?Math.round(v)-L[0].x:Math.round(v)-L[0].y;mvApply(L,k==='x'?d:0,k==='y'?d:0)}
  save();refresh();
 };
 el.querySelectorAll('input[data-pc]').forEach(function(inp){inp.onchange=function(){set(inp.dataset.pc,+this.value)}});
 const c=el.querySelector('[data-pc="close"]');if(c)c.onclick=function(){el.remove()};
}


/* delegated dock actions (step-2/step-4 buttons survive re-render) */
function bomOpen(){
 try{setPanel(false)}catch(e){}
 const rr=cutRows();const nu=S.units.filter(function(u){return !u.hid}).length;
 const old=document.getElementById('bomfs');if(old)old.remove();
 const el=document.createElement('div');el.id='bomfs';
 el.style.cssText='position:fixed;inset:0;z-index:240;background:#fdfbf4;color:#15130f;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 10px 84px;direction:rtl;box-sizing:border-box';
 let t2='<div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">'+
  '<button id="bomx" type="button" aria-label="إغلاق" style="width:40px;height:40px;border-radius:999px;border:1px solid #e2dccb;background:#fff;font-size:20px;line-height:1">×</button>'+
  '<div style="font-size:15px;font-weight:800">قايمة القطع · '+rr.length+' قطعة · '+nu+' وحدة</div></div>'+
  '<table style="width:100%;font-size:12.5px;border-collapse:collapse;text-align:center;color:#15130f">'+
  '<tr style="background:#f5c21b;color:#15130f"><th style="padding:7px 3px">#</th><th>القطعة</th><th>طول</th><th>عرض</th><th>كمية</th><th>اللون</th></tr>';
 rr.forEach(function(x,i){const _cc=(x.cs&&x.cs[0])||'';t2+='<tr style="border-bottom:1px solid #e2dccb"><td style="padding:7px 3px">'+(i+1)+'</td><td>'+t(x.n)+'</td><td>'+x.l+'</td><td>'+x.w+'</td><td>'+x.q+'</td><td style="font-size:10.5px;white-space:nowrap"><i style="display:inline-block;width:10px;height:10px;border-radius:3px;border:1px solid #b9b19a;background:'+_cc+';vertical-align:-1px"></i> '+_cc+(x.cs&&x.cs.length>1?' +'+(x.cs.length-1):'')+'</td></tr>'});
 t2+='</table>';
 el.innerHTML=t2;document.body.appendChild(el);
 const x=document.getElementById('bomx');if(x)x.onclick=function(){el.remove()};
}
function layCycle(){
 const seq=['straight','L','U'];const cur=seq.indexOf(S.lay||'straight');const nx=seq[(cur+1)%seq.length];
 const before=S.units.length,bak=JSON.stringify(S.units),bl=S.lay;
 relayout(nx);S.lay=nx;
 if(S.units.length<before){S.units=JSON.parse(bak);S.lay=bl;save();refresh();
  toast('المساحة مش كفاية لرصة '+({straight:'خط واحد',L:'زاوية L',U:'حرف U'})[nx]+' · وحداتك زي ما هي');return}
 save();refresh();
 toast('الرصة بقت '+({straight:'خط واحد',L:'زاوية L',U:'حرف U'})[nx]+' · الوحدات: '+before+' → '+S.units.length);
}
try{
 const _dk=document.getElementById('dock');
 if(_dk&&!_dk.dataset.kddel){
  _dk.dataset.kddel='1';
  _dk.addEventListener('click',function(ev){
   const b=ev.target.closest('#bombtn,#laybtn,#wdopen,#acclib,#drbtn,#warnbtn,#pkbtn,#codeS,#codeL');if(!b)return;
   try{
    if(b.id==='bombtn')bomOpen();
    else if(b.id==='wdopen')wdOpen();
    else if(b.id==='acclib')accLibOpen();
    else if(b.id==='drbtn'){S.drOn=(S.drOn===0)?1:0;if(S.drOn){S.drOff={};try{drainerSync()}catch(e){}}else{try{drainerSync()}catch(e){}}refresh();toast(S.drOn?'الصفاية رجعت فوق كل حوض':'الصفاية اتشالت من فوق الحوض')}
    else if(b.id==='warnbtn')showWarn();
    else if(b.id==='pkbtn')printPack();
    else if(b.id==='codeS')codeSave();
    else if(b.id==='codeL')codeLoad();
    else layCycle();
   }catch(e){ toast('خطأ: '+e.message) }
  });
 }
}catch(e){}

/* ============ فحص الحصر قبل الطباعة (فصل ٣: تحقق قبل ما الحصر يروح للشراء) ============ */
function housrRows(){
 const out=[];
 S.units.forEach(function(u){
  if(u.hid)return;
  const rows=unitRows(u);
  const P2=parts(u);
  const W=Math.round(u.w*10);
  const doors=P2.filter(function(r){return r[0]==='pDoor'}).map(function(r){return {n:r[0],l:r[1],w:r[2],q:r[3]}});
  const drws=P2.filter(function(r){return r[0]==='pDrw'}).map(function(r){return {n:r[0],l:r[1],w:r[2],q:r[3]}});
  if(doors.length&&u.kind!=='corner'){
   /* الضلف بتتجمّع في صف واحد حسب ارتفاعها: الضلفة اللي فوق الضلفة مش بتتجمّع معاها في العرض */
   const rowsH={};
   doors.forEach(function(r){const k=Math.round(r.l);(rowsH[k]=rowsH[k]||[]).push(r)});
   Object.keys(rowsH).forEach(function(k){
    const rr=rowsH[k];let n=0,sum=0,wmin=1e9,wmax=0;
    rr.forEach(function(r){n+=r.q;sum+=r.w*r.q;if(r.w<wmin)wmin=r.w;if(r.w>wmax)wmax=r.w});
    const gap=3*n,diff=Math.round(sum+gap-W);
    out.push({u:num(u),un:uname(u),kind:'مجموع',ok:Math.abs(diff)<=2,
     a:'مجموع عروض الدرف + الفراغات',b:'عرض الوحدة',va:(sum+gap)+' مم',vb:W+' مم',diff:diff,
     note:'صف ارتفاع '+k+' مم · الضلف: '+n+' × '+(wmax!==wmin?(wmin+'–'+wmax):wmin)+' مم · فراغات '+gap+' مم'});
   });
  }
  const glass=P2.filter(function(r){return r[0]==='pGlass'}).map(function(r){return {n:r[0],l:r[1],w:r[2],q:r[3]}});
  if(glass.length){
   const fw=Math.round((S.mk&&+S.mk.fr)||5),grv=Math.round((S.mk&&+S.mk.gr)||7);
   glass.forEach(function(g){
    const doorW=g.w+3,doorH=g.l+3;
    const innerW=doorW-2*fw,innerH=doorH-2*fw;
    const visW=doorW-2*(fw+grv),visH=doorH-2*(fw+grv);
    const okW=(g.w<innerW)&&(g.w>visW),okH=(g.l<innerH)&&(g.l>visH);
    out.push({u:num(u),un:uname(u),kind:'زجاج',info:1,ok:okW&&okH,
     a:'الزجاج من القايمة',b:'فتحة الضلفة الداخلية / الفتحة المرئية',
     va:g.l+'×'+g.w+' مم',vb:innerH+'×'+innerW+' / '+visH+'×'+visW+' مم',diff:0,
     note:'إطار '+fw+' مم · مجرى '+grv+' مم · عدد '+g.q});
   });
  }
 });
 return out;
}
function housrSummary(){const r=housrRows();const bad=r.filter(function(x){return !x.ok});return {all:r,bad:bad}}
function housrHTML(){
 const S2=housrSummary();
 let h='<div style="font-size:11.5px;color:#555;margin:0 0 8px">قاعدتين من مرجع الورشة (فصل ٣) قبل ما الحصر يروح للشراء: <b>قاعدة المجموع</b> (مجموع عروض الدرف مع الفراغات = عرض الوحدة) و<b>قاعدة الزجاج</b> (الزجاج أصغر من فتحة الضلفة الداخلية وأكبر من الفتحة المرئية).</div>';
 if(!S2.all.length){return h+'<div class="tip">مفيش وحدات فيها ضلف أو زجاج تتحقق.</div>'}
 h+='<div style="background:'+(S2.bad.length?'#fdecec':'#eef7ee')+';border:1px solid '+(S2.bad.length?'#e5b4b4':'#bfe0bf')+';border-radius:10px;padding:10px;margin:0 0 8px;font-size:12.5px;font-weight:700;color:#15130f">'+(S2.bad.length?('فيه '+S2.bad.length+' بند محتاج مراجعة قبل الطباعة'):'الفحصين عدّوا على '+S2.all.length+' بند')+'</div>';
 h+='<table class="wide"><tr><th>الوحدة</th><th>الفحص</th><th>القياس</th><th>المقارنة</th><th>النتيجة</th></tr>';
 S2.all.forEach(function(r){
  h+='<tr><td>#'+r.u+' '+r.un+'</td><td>'+r.kind+'</td><td>'+r.va+'</td><td>'+r.vb+'</td><td style="color:'+(r.info?'#1565c0':(r.ok?'#2e7d32':'#c62828'))+';font-weight:800">'+(r.info?'للعلم':(r.ok?'سليم':'راجع'))+'</td></tr>';
  if(r.note)h+='<tr><td colspan="5" style="font-size:10.5px;color:#6b6455;text-align:right">'+r.note+'</td></tr>';
 });
 h+='</table>';
 return h;
}
function showHousr(){
 const S2=housrSummary();
 modal(head('فحص الحصر قبل الطباعة · '+(S2.bad.length?S2.bad.length+' ملاحظة':'كله سليم'))+housrHTML(),[
  {t:'رجوع',f:function(){closeM();try{showCut()}catch(e){}}},
  {t:'إغلاق',f:closeM}]);
}
/* بوابة قبل الطباعة: لو فيه ملاحظة، اعرض الفحص الأول */
function housrGate(then){
 try{
  const S2=housrSummary();
  if(!S2.bad.length){then();return}
  modal(head('فحص الحصر · '+S2.bad.length+' ملاحظة قبل الطباعة')+housrHTML(),[
   {t:'اطبع على أي حال',c:'y',f:function(){closeM();setTimeout(then,120)}},
   {t:'رجوع',f:function(){closeM();try{showCut()}catch(e){}}}]);
 }catch(e){then()}
}
window.__housr=function(){try{return JSON.stringify(housrSummary())}catch(e){return 'ERR '+e.message}};

/* ================= تفكيك الوحدة + مكتبة أدوات كل قطعة ================= */
const EXP={uid:0,on:0,t:0,dist:0.62,hid:0};
const EXPROLE={side:'جنب',top:'سقف',bottom:'قاع',back:'ضهر',shelf:'رف',divider:'فاصل',leaf:'ضلفة',misc:'جزء'};
function expClassify(ch,w,h,d){
 const p=(ch.geometry&&ch.geometry.parameters)||{};const sx=p.width||0,sy=p.height||0,sz=p.depth||0;
 if(sx===undefined||sy===undefined||sz===undefined)return null;
 const x=ch.position.x,y=ch.position.y,z=ch.position.z,TH=0.034;
 if(sx<TH&&Math.abs(x)>w*0.26)return 'side';
 if(sz<TH&&z<-d*0.16&&sy>h*0.22)return 'back';
 if(sy<TH&&y>h*0.52)return 'top';
 if(sy<TH&&y<h*0.42&&sx>w*0.42)return 'bottom';
 if(sx<TH)return 'divider';
 if(sy<TH)return 'shelf';
 return 'misc';
}
function expDir(o){
 const r=o.userData.__role,ch=o.userData.__child;
 const x=ch?ch.position.x:0;
 let v=[0,0,0.55];
 if(r==='side')v=[x>=0?1:-1,0,0];
 else if(r==='top')v=[0,1,0.1];
 else if(r==='bottom')v=[0,-1,0.1];
 else if(r==='back')v=[0,0,-1];
 else if(r==='shelf')v=[0,0.18,1];
 else if(r==='divider')v=[x>=0?0.5:-0.5,0,0.85];
 else if(r==='leaf')v=[0,0,1.25];
 else if(r==='misc')v=[0,0.6,0.35];
 const L=Math.hypot(v[0],v[1],v[2])||1;
 return {x:v[0]/L,y:v[1]/L,z:v[2]/L};
}
function tagParts(g,u){
 try{
  const w=u.w/100,h=u.h/100,d=u.d/100;
  const kids=g.children.slice(),parts=[];
  kids.forEach(function(ch){
   if(ch.userData&&ch.userData.cs)return;
   let role='misc';
   if(ch.isGroup)role='leaf';
   else if(ch.isMesh)role=expClassify(ch,w,h,d);
   else return;
   if(!role)return;
   const wrap=new THREE.Group();
   g.remove(ch);wrap.add(ch);g.add(wrap);
   wrap.userData.__role=role;wrap.userData.__child=ch;wrap.userData.__dir=null;
   ch.userData.__role=role;ch.userData.__wrap=wrap;
   parts.push(wrap);
  });
  g.userData.__parts=parts;
  g.traverse(function(o){if(o.isMesh&&!o.userData.__role)o.userData.__role='misc'});
 }catch(e){}
}
function expUnit(){const g=unitsG&&unitsG.children.find(function(x){return String(x.userData.uid)===String(EXP.uid)});return g||null}
let EXPTK=null;
function animExp(){
 const g=expUnit();if(!g||!g.userData.__parts)return;
 if(EXPTK){clearInterval(EXPTK);EXPTK=null}
 const on=EXP.on?1:0;
 const apply=function(){
  const P=g.userData.__parts||[];
  P.forEach(function(o){
   const bp=o.userData.__bp||(o.userData.__bp=new THREE.Vector3(0,0,0));
   const dv=o.userData.__dir||(o.userData.__dir=expDir(o));
   const k=EXP.t*EXP.dist;
   o.position.set(bp.x+dv.x*k,bp.y+dv.y*k,bp.z+dv.z*k);
  });
 };
 const step=function(){
  const d=on-EXP.t;
  if(Math.abs(d)<0.012){EXP.t=on;apply();try{render3()}catch(e){};if(EXPTK){clearInterval(EXPTK);EXPTK=null}return}
  EXP.t+=d*0.22;apply();try{render3()}catch(e){}
 };
 step();
 if(Math.abs(on-EXP.t)>0.012)EXPTK=setInterval(step,33);
}
function expToggle(){
 const u=find(sel);if(!u){toast('اختار وحدة الأول');return}
 if(EXP.uid!==u.id){EXP.uid=u.id;EXP.t=0;EXP.on=1;EXP.hid=0}
 else EXP.on=EXP.on?0:1;
 if(!EXP.on)EXP.hid=0;
 animExp();utbPop('exp');
}
function expLeaves(show){
 const g=expUnit();if(!g)return;
 (g.userData.__parts||[]).forEach(function(o){if(o.userData.__role==='leaf')o.visible=show?true:false});
 render3();
}
function expLeavesOpen(open){
 const g=expUnit();if(!g)return;
 const uid=g.userData.uid;
 UOPEN[uid]=UOPEN[uid]||[];
 ((g.userData.faces)||[]).forEach(function(f,i){f.open=!!open;UOPEN[uid][i]=!!open});
 animOpen();
}
function expReset(){
 EXP.on=0;EXP.hid=0;
 animExp();
}
/* ---- قايمة القطاعات جوه أي قطعة ---- */
function partRowsFor(u,role){
 const rows=unitRows(u);
 if(role==='misc')return [];
 const PAT={
  leaf:/باب|ضلفة|حشو|درج|وجه درج|^pDoor|^pDrw|^pGlass|^pProf/,
  shelf:/^رف|حلق رف|^pShelf/,
  side:/جنب|^pSide/,
  top:/سقف|^pTop/,
  bottom:/قاع|^pBot/,
  back:/ضهر|^pBack/,
  divider:/فاصل|قايمة|^pDiv|^pRail/
 };
 const re=PAT[role];if(!re)return rows;
 return rows.filter(function(r){const nm=(PART_AR[r.n]||t(r.n))+' '+r.n;return re.test(nm)});
}
function partCardHTML(u,role){
 const rows=partRowsFor(u,role);
 const nm=EXPROLE[role]||'جزء';
 let pc=0,prof=0;rows.forEach(function(r){const m=cutMeta(r.n);pc+=r.q;if(m.cat==='قطاع')prof+=r.l*r.q/1000});
 let h='<div class="tip" style="margin:0 0 8px">'+uname(u)+' · <b>'+nm+'</b> · '+pc+' قطعة'+(prof?' · '+prof.toFixed(2)+' م قطاع':'')+'</div>';
 if(!rows.length){return h+'<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:12px;font-size:12px;color:#3a352c">القطعة دي مش من قايمة القطع (وش جهاز أو إكسسوار مركّب). مش بتتفصّل في الورشة وملهاش قطاعات. دوس على الجنب أو الضلفة أو الرف تشوف قطاعاتها.</div>'}
 h+='<table class="wide"><tr><th>القطعة</th><th>الطول (سم)</th><th>العرض (سم)</th><th>العدد</th><th>النوع</th></tr>';
 rows.forEach(function(r){const m=cutMeta(r.n),pr=(m.cat==='قطاع');
  h+='<tr><td>'+((PART_AR[r.n]||t(r.n)))+'</td><td>'+cmOf(r.l)+'</td><td>'+(pr?'—':cmOf(r.w))+'</td><td>'+r.q+'</td><td>'+m.cat+'</td></tr>'});
 h+='</table>';
 if(role==='leaf'){
  const hg=unitHinges(u);
  h+='<div style="margin-top:10px"><b style="font-size:12.5px">إكسسوار الضلف</b>';
  if(hg.length){
   h+='<table class="wide" style="margin-top:4px"><tr><th>الضلفة (سم)</th><th>عدد</th><th>الجهة</th><th>مفصلات لكل ضلفة</th><th>مواضع الخرم من الحرف (سم)</th></tr>';
   hg.forEach(function(r){h+='<tr><td>'+cmOf(r.h)+'×'+cmOf(r.w)+'</td><td>'+r.q+'</td><td>'+(HGSIDE[r.hg]||r.hg)+'</td><td>'+r.n+'</td><td>'+r.pos.map(cmOf).join(' · ')+'</td></tr>'});
   h+='</table><div style="font-size:10.5px;color:#6b6455;margin-top:3px">مفصلة كوب ٣٥ مم، مركز ٢٢.٥ مم من حرف المفصلة، أول وآخر مفصلة ١٠ سم.</div>';
  }
  h+='<div style="font-size:11.5px;color:#3a352c;margin-top:6px">حلق الضلفة: ٤ قطع لكل ضلفة (من قايمة القطع فوق) · جلدة مجرى ٧ مم.</div></div>';
 }
 else if(role==='side'||role==='top'||role==='bottom'||role==='back'||role==='divider'){
  h+='<div style="margin-top:10px"><b style="font-size:12.5px">إكسسوار التجميع</b><div style="font-size:11.5px;color:#3a352c;margin-top:4px">ده الجزء اللي بيتوصل بيه الشاسيه. الزوايا والوصلات والبراغي مش معرّفة في المكتبة لسه، ومحتاجة تعريف الورشة (النوع والعدد لكل وصلة).</div></div>';
 }
 else if(role==='shelf'){
  h+='<div style="margin-top:10px"><b style="font-size:12.5px">إكسسوار الرف</b><div style="font-size:11.5px;color:#3a352c;margin-top:4px">حامل الرف أو الكابولي بيتحدد من الورشة، مش معرّف في المكتبة.</div></div>';
 }
 return h;
}
function partCard(u,role){
 modal(head('وحدة #'+num(u)+' · '+(EXPROLE[role]||'جزء'))+partCardHTML(u,role),[
  {t:'قايمة قطع الوحدة',f:function(){unitCutCard(u)}},
  {t:'إكسسوارات الوحدة',f:function(){unitAccCard(u)}},
  {t:'رجوع',f:function(){closeM();try{utbUp()}catch(e){}}},
  {t:'إغلاق',f:closeM}]);noChart();
}
function unitCutCard(u){
 modal(head('قطع وحدة #'+num(u))+'<div style="font-size:11.5px;color:#6b6455;margin:0 0 8px">كل قطع الوحدة بمقاساتها وعددها. الزرار بينزّل ورقة الوحدة CSV.</div>'+unitSheetHTML(u),[
  {t:'CSV الوحدة',f:function(){dlBlob(new Blob(['\ufeff'+unitCSV(u)],{type:'text/csv;charset=utf-8'}),'unit-'+num(u)+'-cut.csv')}},
  {t:'طباعة',f:printM},
  {t:'رجوع',f:function(){closeSelCard(u)}},
  {t:'إغلاق',f:closeM}]);noChart();
}
function closeSelCard(u){closeM();try{utbUp()}catch(e){}}
/* كورنر التجميع: ٤ لكل إطار، والنوع مربوط بالقطاع نفسه (أيمن ٧ ديسمبر) */
const CORNERMAP={}; /* كود القطاع → نوع الكورنر. فاضية لحد ما الورشة تعرّفها */
function unitCorners(u){
 const rows=unitRows(u),out=[];
 const sum=function(n){return rows.filter(function(r){return r.n===n}).reduce(function(a,r){return a+r.q},0)};
 const leafP=sum('pProf'),shfP=sum('pShf');
 const leafF=leafP?Math.round(leafP/4):0,shfF=shfP?Math.round(shfP/4):0;
 if(leafF)out.push({part:'الضلف',prof:'حلق ضلفة (قطاع الضلفة)',frames:leafF,corner:leafF*4});
 if(shfF)out.push({part:'الرفوف',prof:'حلق رف (قطاع الرف)',frames:shfF,corner:shfF*4});
 out.push({part:'الشاسيه',prof:'قطاع جنب ١٨ + قايمة أفقية',frames:1,corner:4});
 return out;
}
function connCount(u){
 let sh=0,dv=0;
 try{parts(u).forEach(function(p){if(p[0]==='pShelf')sh+=(p[3]||0);if(p[0]==='pDiv')dv+=(p[3]||0)})}catch(e){}
 const faces=4+(u&&u.nb?0:1); /* جنبين + سقف + قاع + ضهر */
 return {sh:sh,dv:dv,faces:faces,cn2:0,cn3:8,cn3phys:8}; /* ٨ كونكتور ثلاثي: ٤ أركان تحت + ٤ فوق، كل واحد ماسك ٣ قطع (أيمن ١٠:٤٦) */
}
function connHTML(u){
 const k=connCount(u);if(!k.cn2&&!k.cn3)return '';
 return '<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:10px;margin:10px 0 0">'+
  '<b style="font-size:13px">كونكتورات التجميع</b>'+
  '<div style="font-size:11px;color:#6b6455;margin:4px 0 6px">الأرفف والفواصل بتتوصل بالشاسيه بكونكتور ثنائي، والتقاطع اللي فيه تلاتة (فاصل + رف + إطار) بكونكتور ثلاثي.</div>'+
  '<table class="wide"><tr><th>البند</th><th>العدد</th></tr>'+
  '<tr><td>كونكتور ثلاثي — ٤ أركان سفلية (قائمة + جنبية + أرضية)</td><td><b>4</b></td></tr>'+
  '<tr><td>كونكتور ثلاثي — ٤ أركان علوية (قائمة + جنبية + سقفية)</td><td><b>4</b></td></tr>'+
  '<tr><td>كونكتور ثنائي (للرفوف لوحدها)</td><td><b>'+k.cn2+'</b></td></tr>'+
  '<tr><td>كونكتور ثلاثي مخفي (للشاسيهات الدفن)</td><td><b>'+((u&&u.emb)?k.cn3:0)+'</b></td></tr>'+
  '<tr><td>أرفف / فواصل في الوحدة</td><td>'+k.sh+' / '+k.dv+'</td></tr></table>'+
  '<div style="font-size:11px;color:#6b6455;margin-top:5px">الكونكتور المخفي بيظهر لما الوحدة تتحط مدفونة في حيطة أو في جسم وحدة تانية. في الوحدة العادية بيكون صفر.</div>'+
  '<div style="font-size:11px;color:#8a6a00;margin-top:6px">القاعدة من الورشة (أيمن ١٠:٤٦): الشاسيه ١٢ قطعة (٤ قوائم + ٤ سقفية + ٤ أرضية) بيتجمعوا بـ٨ كونكتور ثلاثي، ٤ في الأركان السفلية (قائمة + جنبية + أرضية) و٤ في العلوية (قائمة + جنبية + سقفية). الثنائي للرفوف لوحدها.</div></div>';
}
function cornersHTML(u){
 const c=unitCorners(u);
 let h='<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:10px;margin:10px 0 0"><b style="font-size:13px">كورنر التجميع</b><div style="font-size:11px;color:#6b6455;margin:4px 0 6px">٤ كورنر لكل إطار، ونوع الكورنر مربوط بالقطاع نفسه.</div><table class="wide"><tr><th>الإطار</th><th>القطاع</th><th>عدد الإطارات</th><th>عدد الكورنر</th><th>نوع الكورنر</th></tr>';
 c.forEach(function(r){
  const k=CORNERMAP[r.prof];
  h+='<tr><td>'+r.part+'</td><td>'+r.prof+'</td><td>'+r.frames+'</td><td><b>'+r.corner+'</b></td><td style="color:'+(k?'#2e7d32':'#c62828')+';font-weight:700">'+(k||'محتاجة تعريف الورشة')+'</td></tr>';
 });
 h+='</table></div>';
 return h;
}
function unitAccCard(u){
 const rows=unitRows(u),hg=unitHinges(u);
 const doors=rows.filter(function(r){return r.n==='pDoor'||r.n==='pDrw'||r.n==='pGlass'});
 const drw=rows.filter(function(r){return r.n==='pDrw'});
 let drwN=0;drw.forEach(function(r){drwN+=r.q});
 let h='<div style="font-size:11.5px;color:#6b6455;margin:0 0 8px">كل إكسسوار في الوحدة متوصّل بالقطعة اللي بيثبتها. اللي مش معرّف في المكتبة مكتوب جنبه إنه محتاج تعريف الورشة.</div>';
 h+='<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:10px;margin:0 0 8px"><b style="font-size:13px">الضلف ('+doors.length+' صنف)</b>';
 if(hg.length){
  let tot=0;hg.forEach(function(r){tot+=r.n*r.q});
  h+='<div style="font-size:11.5px;color:#3a352c;margin-top:4px">مفصلات كوب ٣٥ مم: <b>'+tot+'</b> مفصلة</div>';
  h+='<table class="wide" style="margin-top:6px"><tr><th>الضلفة (سم)</th><th>عدد</th><th>لكل ضلفة</th><th>المواضع (سم)</th></tr>';
  hg.forEach(function(r){h+='<tr><td>'+cmOf(r.h)+'×'+cmOf(r.w)+'</td><td>'+r.q+'</td><td>'+r.n+'</td><td>'+r.pos.map(cmOf).join(' · ')+'</td></tr>'});
  h+='</table>';
 }
 const fr=rows.filter(function(r){return r.n==='pProf'});
 if(fr.length){let fq=0;fr.forEach(function(r){fq+=r.q});h+='<div style="font-size:11.5px;color:#3a352c;margin-top:6px">حلق الضلفة: <b>'+fq+'</b> قطعة قطاع · جلدة مجرى ٧ مم</div>'}
 h+='</div>';
 h+='<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:10px;margin:0 0 8px"><b style="font-size:13px">الأدراج</b><div style="font-size:11.5px;color:#3a352c;margin-top:4px">'+(drwN?'أوجه أدراج: <b>'+drwN+'</b> · مجاري درج: <b>'+(drwN*2)+'</b> (٢ لكل درج)':'مفيش أدراج في الوحدة')+'</div></div>';
 h+='<div style="background:#fff;border:1px solid #e2dccb;border-radius:10px;padding:10px"><b style="font-size:13px">الشاسيه</b><div style="font-size:11.5px;color:#3a352c;margin-top:4px">الجناب والسقف والقاع والضهر والفواصل والأرفف. زوايا التجميع والوصلات والبراغي محتاجة تعريف الورشة (النوع والعدد لكل وصلة) عشان تتحسب.</div></div>';
 h+=cornersHTML(u)+connHTML(u);
 modal(head('إكسسوارات وحدة #'+num(u))+h,[
  {t:'قايمة قطع الوحدة',f:function(){unitCutCard(u)}},
  {t:'رجوع',f:function(){closeM();try{utbUp()}catch(e){}}},
  {t:'إغلاق',f:closeM}]);noChart();
}
window.__pc=function(role){try{const u=find(EXP.uid||sel);if(!u)return 'no unit';partCard(u,role);return 'ok'}catch(e){return 'ERR '+e.message}};
window.__partPt=function(role){try{const g=expUnit();if(!g)return 'no';const P=(g.userData.__parts)||[];const o=P.filter(function(x){return x.userData.__role===role})[0];if(!o)return 'none';const v=new THREE.Vector3();o.getWorldPosition(v);const c=$('c3'),r=c.getBoundingClientRect();v.project(cam);return JSON.stringify({x:Math.round(r.left+(v.x*0.5+0.5)*r.width),y:Math.round(r.top+(-v.y*0.5+0.5)*r.height)})}catch(e){return 'ERR '+e.message}};
window.__expState=function(){try{const g=expUnit();const P=(g&&g.userData.__parts)||null;const H={};(P||[]).forEach(function(o){H[o.userData.__role]=(H[o.userData.__role]||0)+1});return JSON.stringify({uid:EXP.uid,on:EXP.on,t:+EXP.t.toFixed(2),dist:EXP.dist,parts:P?P.length:-1,roles:H})}catch(e){return 'ERR '+e.message}};
function pickPart(e){
 try{
  const cv=$('c3');const r=cv.getBoundingClientRect();
  const rc2=new THREE.Raycaster();
  rc2.setFromCamera(new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1),cam);
  const g=expUnit();if(!g)return null;
  const hs=rc2.intersectObjects(g.children,true);
  for(const hh of hs){let o=hh.object;while(o&&!(o.userData&&o.userData.__role))o=o.parent;if(o&&o.userData.__role)return {role:o.userData.__role}}
 }catch(err){}
 return null;
}

try{if(!document.getElementById('modcss')){const st=document.createElement('style');st.id='modcss';st.textContent='body.mod-open #mvbar,body.mod-open #utb,body.mod-open #utbx,body.mod-open #utbShow{display:none!important}body.mod-open #mdoc{padding-bottom:104px!important}';document.head.appendChild(st)}}catch(e){}
try{if(!document.getElementById('kdRepCss')){const _rs=document.createElement('style');_rs.id='kdRepCss';
 _rs.textContent='#cards>.cw{display:flex;flex-direction:column;gap:5px;min-width:0}#cards>.cw>.card{width:100%;flex:1 1 auto}#cards>.cw>.acts{display:flex;gap:4px;width:100%}#cards>.cw>.acts>.repb{flex:1;display:flex;align-items:center;justify-content:center;gap:3px;padding:8px 2px;border-radius:10px;border:1px solid #e2dccb;background:#fffdf4;color:#8a6a00;font-size:11.5px;font-weight:800;line-height:1;white-space:nowrap}#cards>.cw>.acts>.addb{background:#f5c21b;color:#15130f;border-color:#e0b100}#cards>.cw>.repb:active{background:#f5c21b;color:#15130f;border-color:#e0b100}#repbar{margin:2px 0 8px}body.panel-open #mvbar,body.panel-open #utb,body.panel-open #utbx{display:none!important}';
 document.head.appendChild(_rs)}}catch(e){}
function noChart(){try{const d=document.getElementById('dOut');if(d)d.remove()}catch(e){}try{[].forEach.call(document.querySelectorAll('#mdoc .chart'),function(x){x.remove()})}catch(e){}}
function utbEl(){return document.getElementById('utb')}
function uRot(){const u=find(sel);if(!u)return;snap();if(u.kind==='island'){u.rot=((u.rot||0)+90)%360}else{const w=wallOf(u);const nx={A:'D',D:'B',B:'C',C:'A'}[w];setAlong(u,nx,Math.max(0,Math.min(along(u),wallLen(nx)-u.w)))}save();refresh();utbUp()}
function uDup(){const u=find(sel);if(!u)return;const n=Object.assign({},u,{id:S.nid++});snap();if(u.kind==='island'){n.x+=40;n.y+=40}else{const w=wallOf(u);let a=along(u)+u.w;if(a+u.w>wallLen(w))a=Math.max(0,along(u)-u.w);setAlong(n,w,a)}S.units.push(n);sel=n.id;save();refresh();utbUp()}
function uDel(){const u=find(sel);if(!u)return;snap();if(u.dr&&u.src){S.drOff=S.drOff||{};S.drOff[u.src]=1}S.units=S.units.filter(x=>x!==u);sel=0;save();refresh();utbUp()}
function uHide(){const u=find(sel);if(!u)return;snap();u.hid=u.hid?0:1;save();build3();render3();renderDock(true);utbUp()}
function uLock(){const u=find(sel);if(!u)return;snap();u.lock=u.lock?0:1;save();renderDock(true);utbUp()}
function uIso(){const u=find(sel);if(!u)return;S.iso=(S.iso===u.id?0:u.id);save();build3();render3();renderDock(true);utbUp()}
function uNc(){const u=find(sel);if(!u)return;snap();u.nc=!u.nc;save();refresh();utbUp()}
function uShp(){const u=find(sel);if(!u)return;snap();S.units.forEach(x=>{if(x.kind===u.kind&&x!==u){x.doors=u.doors;x.drawers=u.drawers;x.div=u.div;x.glass=u.glass}});save();refresh();toast(t('shapeDone'));utbUp()}
function utbReset(){try{UT.pop='';const pp=document.getElementById('utbPop');if(pp){pp.classList.remove('on');pp.innerHTML=''};const r2=document.getElementById('utbRow2');if(r2)r2.style.display='none'}catch(e){}}
function buildUTB(){
 const el=utbEl();if(!el||el.dataset.b)return;el.dataset.b='1';
 const prim=[['exp','فكّ وتجميع',()=>utbPop('exp')],['cut','قطع الوحدة',()=>{const u=find(sel);if(u)unitCutCard(u)}],['acc','إكسسوار',()=>{const u=find(sel);if(u)unitAccCard(u)}],['size','المقاس',()=>utbPop('sz')],['color','اللون',()=>utbPop('col')]];
 const more=[['dup','تكرار',uDup],['copy','نسخ الشكل',uShp],['div','قسمة الوحدة',()=>utbPop('cu')],['shp','أضف للمجموعات',()=>utbPop('shp')],['mat','الخامة',()=>utbPop('mat')],['marb','رخام',uNc],['hide','إخفاء',uHide],['lock','قفل',uLock],['iso','عزل',uIso],['del','حذف',uDel]];
 const mk=x=>'<button class="ub" type="button" data-k="'+x[0]+'" aria-label="'+x[1]+'">'+(UTIC[x[0]]||IC[x[0]]||'')+'<b>'+x[1]+'</b></button>';
 const MOREIC='<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/></svg>';
 el.innerHTML='<div class="urow" id="utbRow1">'+prim.map(mk).join('')+'<button class="ub" type="button" data-k="more" aria-label="المزيد">'+MOREIC+'<b>المزيد</b></button></div>'
  +'<div class="urow" id="utbRow2" style="display:none">'+more.map(mk).join('')+'</div>'
  +'<div class="upop" id="utbPop"></div>';
 {const xb=el.querySelector('#utbx');if(xb)xb.onclick=function(e){try{e.preventDefault();e.stopPropagation()}catch(_){}utbSet(true)};}
 const run=k=>{const m={exp:()=>utbPop('exp'),cut:()=>{const u=find(sel);if(u)unitCutCard(u)},acc:()=>{const u=find(sel);if(u)unitAccCard(u)},size:()=>utbPop('sz'),color:()=>utbPop('col'),mat:()=>utbPop('mat'),div:()=>utbPop('cu'),shp:()=>utbPop('shp'),dup:uDup,copy:uShp,marb:uNc,hide:uHide,lock:uLock,iso:uIso,del:uDel};
  if(k==='more'){const r2=document.getElementById('utbRow2');if(r2){const on=r2.style.display!=='none';r2.style.display=on?'none':'flex';utbUp()}return}
  if(m[k])m[k]()};
 el.querySelector('#utbRow1').onclick=e=>{const b=e.target.closest('button');if(!b)return;run(b.dataset.k)};
 el.querySelector('#utbRow2').onclick=e=>{const b=e.target.closest('button');if(!b)return;run(b.dataset.k)};
}
function utbPop(k){
 const p=document.getElementById('utbPop');const u=find(sel);if(!p||!u)return;
 UT.pop=(UT.pop===k?'':k);
 if(!UT.pop){p.classList.remove('on');p.innerHTML='';utbUp();return}
 let h='';
 if(UT.pop==='exp'){
  const on=(EXP.uid===u.id&&EXP.on)?1:0;
  const st=EXP.uid===u.id?EXP.t:0;
  h='<div class="upr"><button id="expGo" class="uok">'+(on?'تجميع':'فكّ الوحدة')+'</button>'
   +'<label style="flex:1 1 100%">مسافة الفك<input id="expD" type="range" min="20" max="120" value="'+Math.round(EXP.dist*100)+'" style="padding:0"></label>'
   +'<button id="expOpen">افتح الضلف</button><button id="expClose">اقفل الضلف</button>'
   +'<button id="expOff">فك الضلف</button><button id="expBack">رجّع الضلف</button>'
   +'<span class="utip">دوس على أي قطعة في الوحدة تشوف القطاعات اللي جواها وطولها وعددها.</span></div>'}
 else if(UT.pop==='mv'){const isl=u.kind==='island';
  h='<div class="upr"><button data-mv="-5" aria-label="شمال">◀</button><button data-mv="5" aria-label="يمين">▶</button>'+(isl?'<button data-mv="u" aria-label="فوق">▲</button><button data-mv="d" aria-label="تحت">▼</button>':'')+'<span class="utip">'+(isl?'حرّك 5 سم':'حرّك على الحيطة 5 سم')+'</span></div>'}
 else if(UT.pop==='sz'){
  const _sg=SIZES[sizeGroup(u.kind)]||SIZES.base;
  h='<div style="width:100%"><div style="font-size:11px;color:#6b6455;margin:2px 0 4px">مقاسات '+_sg.n+' الستاندرد (سم) — الأكثر استخدامًا الأول</div><div class="upr" style="flex-wrap:wrap;gap:5px">'
   +_sg.w.map(function(v){return '<button data-sw="'+v+'" style="padding:5px 9px;border-radius:8px;font-size:11.5px;font-weight:800;border:1px solid '+((Math.round(u.w)===v)?'#f5c21b':'#dcd5c2')+';background:'+((Math.round(u.w)===v)?'#f5c21b':'#fff')+'">'+v+' سم</button>'}).join('')
   +'</div></div>'
   +'<div class="upr"><label>عرض<input id="usw" type="number" inputmode="numeric" value="'+u.w+'"></label><label>عمق<input id="usd" type="number" inputmode="numeric" value="'+u.d+'"></label><label>ارتفاع<input id="ush" type="number" inputmode="numeric" value="'+u.h+'"></label><label>من الأرض<input id="use" type="number" inputmode="numeric" value="'+(u.e||0)+'"></label><button class="uok" id="usok">تطبيق</button></div>'}
 else if(UT.pop==='mat'){if(!kdLibOn('mats')){h=libGateHTML('mats')}else{const cur=u.mat||((S.mk&&S.mk.mA)||'fiber');h='<div class="upr matr">'+MATS.map(x=>'<button data-mt="'+x.id+'" class="'+(cur===x.id?'on':'')+'">'+x.ar+'</button>').join('')+'</div>'}}
 else if(UT.pop==='shp'){
  let x='<div style="width:100%"><div style="font-size:11px;color:#6b6455;margin:2px 0 5px">احفظ شكل الوحدة المختارة في المكتبة باسم، وترجع تستخدمه في أي مطبخ.</div>'
   +'<div class="upr"><label style="flex:1 1 100%">اسم الشكل<input id="shpName" type="text" value="'+((u.nmAr||u.kind)+' '+Math.round(u.w)+'×'+Math.round(u.d)+'×'+Math.round(u.h)).replace(/"/g,'')+'"></label>'
   +'<button id="shpAdd" class="uok">أضف للمجموعات</button></div>';
  if(MYSHP.length){
   x+='<div style="width:100%;font-size:11px;color:#6b6455;margin:6px 0 2px">المحفوظ ('+MYSHP.length+')</div>';
   MYSHP.forEach(function(sp){
    x+='<div style="display:flex;gap:6px;align-items:center;margin-top:3px;border:1px solid #e6dfcb;border-radius:9px;padding:4px 6px">'
     +'<b style="flex:1;font-size:11.5px">'+String(sp.name).replace(/</g,'&lt;')+'</b>'
     +'<span style="font-size:10.5px;color:#6b6455">'+Math.round(sp.w)+'×'+Math.round(sp.d)+'×'+Math.round(sp.h)+(sp.off?' · على الجهاز':'')+'</span>'
     +'<button data-shpdel="'+String(sp.name).replace(/"/g,'&quot;')+'" style="padding:3px 7px;border-radius:7px;font-size:11px">مسح</button></div>';
   });
  }else{x+='<div style="font-size:11px;color:#6b6455;margin-top:6px">لسه مفيش أشكال محفوظة.</div>'}
  x+='</div>';
  h=x;
 }
 else if(UT.pop==='cu'){
  const cols=layCols(u),n=cols.length,ws=layWidths(u),base0=LAYER(u.kind)==='b';
  const RN={d:'درج',D:'ضلفة',O:'مفتوح',G:'زجاج'},CY=['d','D','O','G'];
  const FACEN={f:'فيبر أبيض',a:'ألوميتال',g:'زجاج بقطاع'};
  let x='<div style="width:100%"><div style="font-size:11px;color:#6b6455;margin:2px 0 5px">قسمة الوحدة — العرض والارتفاع بالسنتيمتر. دوس على اسم الصف تغيّره.</div>'
   +'<div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin:0 0 5px;font-size:10.5px">'
   +'<label>قطاع بره <input data-ds="dfr" type="number" inputmode="decimal" step="0.5" value="'+(+S.dfr||0.5)+'" style="width:46px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label>'
   +'<label>قطاع جوه <input data-ds="din" type="number" inputmode="decimal" value="'+(+S.din||3)+'" style="width:46px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label>'
   +'<label>خصم الدبل <input data-ds="dbl" type="number" inputmode="decimal" value="'+(+S.dbl||3)+'" style="width:46px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label>'
   +'<label>قطاع الزجاج <input id="cuGF" type="number" inputmode="numeric" value="'+Math.round((+S.gf||4)) +'" style="width:46px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label></div>';
  cols.forEach(function(cs,ci){
   x+='<div style="width:100%;border:1px solid #e6dfcb;border-radius:10px;padding:6px;margin:4px 0">'
    +'<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap"><b style="font-size:11.5px">عمود '+(ci+1)+'</b>'
    +'<label style="font-size:11px">عرض <input data-cw="'+ci+'" type="number" inputmode="numeric" value="'+Math.round(u.w*ws[ci])+'" style="width:58px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label>'
    +(n>1?'<button data-cdel="'+ci+'" style="padding:3px 7px;border-radius:7px;font-size:11px">حذف العمود</button>':'')+'</div>';
   const rh=layRows(cs,((base0?u.h-13:u.h))/100,u,ci);
   cs.forEach(function(t,i){
    x+='<div style="display:flex;gap:6px;align-items:center;margin-top:3px">'
     +'<button data-rt="'+ci+','+i+'" style="padding:3px 7px;border-radius:7px;font-size:11px;min-width:56px;font-weight:800">'+(RN[t]||t)+'</button>'
     +'<label style="font-size:11px">ارتفاع <input data-rh="'+ci+','+i+'" type="number" inputmode="numeric" value="'+Math.round(rh[i]*100)+'" style="width:56px;padding:3px;border:1px solid #dcd5c2;border-radius:6px;font-weight:800;text-align:center"> سم</label>'
     +(t==='D'?'<button data-fc="'+ci+','+i+'" style="padding:3px 7px;border-radius:7px;font-size:10.5px;background:'+(faceOf(u,ci,i)==='g'?'#e8f4fa':(faceOf(u,ci,i)==='a'?'#eef0f3':'#fff'))+'">'+FACEN[faceOf(u,ci,i)]+'</button>':'')
     +(cs.length>1?'<button data-rdel="'+ci+','+i+'" style="padding:3px 6px;border-radius:7px;font-size:11px">×</button>':'')+'</div>';
   });
   x+='<button data-radd="'+ci+'" style="margin-top:4px;padding:3px 8px;border-radius:7px;font-size:11px">+ صف</button></div>';
  });
  const _sum=Math.round(cols.reduce(function(a,c,ci){return a+u.w*ws[ci]},0));
  x+='<div class="upr"><button data-cadd="1">+ عمود</button><button id="cuok" class="uok">حفظ القسمة</button><button id="curs">رجّع التلقائي</button></div>'
   +'<div style="font-size:10.5px;color:#6b6455;margin-top:3px">الوحدة عرضها '+Math.round(u.w)+' سم — الأعمدة بتتوزّع بالنسبة (مجموعها '+_sum+' سم). الارتفاع المتاح للصفوف '+Math.round(base0?u.h-13:u.h)+' سم.</div></div>';
  h=x;
 }
 else{h='<div class="upr sw">'+FR.map((c,i)=>'<button data-c="'+i+'" aria-label="'+t(c[1])+'" style="background:'+c[0]+'" class="'+((u.col||'').toLowerCase()===c[0].toLowerCase()?'on':'')+'"></button>').join('')+'<button class="uok" id="ucp">كارتلة الألوان</button></div>'}
 p.innerHTML=h;p.classList.add('on');
 p.onchange=e=>{if(UT.pop!=='cu')return;const el=e.target;if(!el)return;
  if(el.id==='cuGF'){S.gf=Math.max(1,Math.min(15,+el.value||4));save();refresh();return}
  if(el.dataset&&el.dataset.ds){const k=el.dataset.ds,v=Math.max(0,Math.min(12,+el.value||0));if(k==='dfr')S.dfr=v;else if(k==='din')S.din=v;else S.dbl=v;save();refresh();return}
  if(!el.dataset)return;cuHarvest();save();refresh();};
 p.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(UT.pop==='shp'){
   if(b.id==='shpAdd'){const el=document.getElementById('shpName');const nm=((el&&el.value)||'').trim();if(!nm){toast('اكتب اسم للشكل',2000);return}myShpAdd(u,nm);UT.pop='';utbPop('shp');return}
   if(b.dataset.shpdel!==undefined){myShpDel(b.dataset.shpdel);UT.pop='';utbPop('shp');return}
  }
  if(UT.pop==='cu'){
   if(b.dataset.radd!==undefined){cuHarvest();const ci=+b.dataset.radd,cc=layCols(u);cc[ci].push('D');u.lay=cc.map(c=>c.join('')).join('|');u.layH=null;save();UT.pop='';utbPop('cu');return}
   if(b.dataset.rdel!==undefined){const a=b.dataset.rdel.split(','),ci=+a[0],i=+a[1];cuHarvest();const cc=layCols(u);if(cc[ci].length>1){cc[ci].splice(i,1);u.lay=cc.map(c=>c.join('')).join('|');u.layH=null;save()}UT.pop='';utbPop('cu');return}
   if(b.dataset.fc!==undefined){const a=b.dataset.fc.split(','),ci=+a[0],i=+a[1];cuHarvest();const CY3=['f','a','g'];const cur=faceOf(u,ci,i);faceSet(u,ci,i,CY3[(CY3.indexOf(cur)+1)%3]);save();UT.pop='';utbPop('cu');return}
   if(b.dataset.rt!==undefined){const a=b.dataset.rt.split(','),ci=+a[0],i=+a[1];cuHarvest();const cc=layCols(u),CY2=['d','D','O','G'];cc[ci][i]=CY2[(CY2.indexOf(cc[ci][i])+1)%4];u.lay=cc.map(c=>c.join('')).join('|');save();UT.pop='';utbPop('cu');return}
   if(b.dataset.cadd!==undefined){cuHarvest();const cc=layCols(u);cc.push(['D']);u.lay=cc.map(c=>c.join('')).join('|');u.gc=null;u.layH=null;save();UT.pop='';utbPop('cu');return}
   if(b.dataset.cdel!==undefined){const ci=+b.dataset.cdel;cuHarvest();const cc=layCols(u);if(cc.length>1){cc.splice(ci,1);u.lay=cc.map(c=>c.join('')).join('|');u.gc=null;u.layH=null;save()}UT.pop='';utbPop('cu');return}
   if(b.id==='shpAdd'){cuHarvest();save();const el=document.getElementById('shpName');const nm=((el&&el.value)||'').trim();if(!nm){toast('اكتب اسم للشكل',2000);return}myShpAdd(u,nm);UT.pop='';utbPop('cu');return}
   if(b.dataset.shpdel!==undefined){myShpDel(b.dataset.shpdel);UT.pop='';utbPop('cu');return}
   if(b.id==='cuok'){cuHarvest();save();refresh();utbPop('');return}
   if(b.id==='curs'){snap();u.layH=null;u.gc=null;save();refresh();UT.pop='';utbPop('cu');return}
  }
  if(b.dataset.mv!==undefined){const v=b.dataset.mv;snap();if(v==='u'||v==='d'){u.y=Math.max(u.d/2,Math.min(S.room.d-u.d/2,u.y+(v==='u'?-5:5)))}else{const st=+v;if(u.kind==='island'){u.x=Math.max(u.w/2,Math.min(S.room.w-u.w/2,u.x+st))}else{const w=wallOf(u);setAlong(u,w,Math.max(0,Math.min(wallLen(w)-u.w,along(u)+st)))}}
   save();refresh();utbUp();return}
  if(b.dataset.sw!==undefined){snap();u.w=+b.dataset.sw;if(u.kind!=='island'){const wl=wallOf(u);setAlong(u,wl,Math.max(0,Math.min(wallLen(wl)-u.w,along(u))))}save();refresh();utbUp();return}
  if(b.dataset.c!==undefined){snap();u.col=FR[+b.dataset.c][0];save();UT.pop='';p.classList.remove('on');p.innerHTML='';refresh();utbUp();return}
  if(b.dataset.mt!==undefined){snap();u.mat=b.dataset.mt;save();UT.pop='';p.classList.remove('on');p.innerHTML='';refresh();utbUp();return}
  if(b.id==='usok'){const g=i=>+((document.getElementById(i)||{}).value||0);snap();u.w=Math.max(20,Math.min(300,g('usw')||u.w));u.d=Math.max(20,Math.min(90,g('usd')||u.d));u.h=Math.max(20,Math.min(300,g('ush')||u.h));u.e=Math.max(0,Math.min(250,g('use')));if(u.kind!=='island'){const wl=wallOf(u);setAlong(u,wl,Math.max(0,Math.min(wallLen(wl)-u.w,along(u))))}save();refresh();utbUp();return}
  if(b.id==='ucp'){setPanel(true);go(3);renderDock(true);utbPop('');return}
  if(b.id==='expGo'){expToggle();return}
  if(b.id==='expOpen'){expLeavesOpen(true);return}
  if(b.id==='expClose'){expLeavesOpen(false);return}
  if(b.id==='expOff'){expLeaves(false);return}
  if(b.id==='expBack'){expLeaves(true);return}};
 if(UT.pop==='exp'){const r=p.querySelector('#expD');if(r)r.oninput=function(){EXP.dist=Math.max(0.2,Math.min(1.2,(+r.value||62)/100));if(EXP.uid){EXP.t=0;animExp()}}}

 utbUp();
}
function utbApply(){
 const off=document.body.classList.contains('utb-off');
 const sh=document.getElementById('utbShow');if(sh)sh.style.display=off?'block':'none';
 if(off){const el=utbEl();if(el)el.classList.remove('on')}
}
function utbSet(off){document.body.classList.toggle('utb-off',!!off);
 try{sessionStorage.setItem('kdUtbOff',off?'1':'0')}catch(e){}
 utbApply();
}
function utbUp(){
 const el=utbEl();if(!el)return;
 const xb=document.getElementById('utbx');
 const offX=function(){try{if(xb)xb.classList.remove('on')}catch(e){}};
 if(document.body.classList.contains('utb-off')){el.classList.remove('on');offX();return}
 const u=find(sel);
 if(!u||view==='2d'||!R3||walk.on){el.classList.remove('on');offX();return}
 const f=foot(u),e0=(u.e||0),hh=u.h,M=0.01,cv=$('c3'),r=cv.getBoundingClientRect();
 const xs=[],ys=[];
 [[f.x0,f.y0],[f.x1,f.y0],[f.x0,f.y1],[f.x1,f.y1]].forEach(pt=>{for(const yy of [e0,e0+hh]){const q=new THREE.Vector3(pt[0]*M,yy*M,pt[1]*M).project(cam);if(q.z>1){el.classList.remove('on');return}xs.push(r.left+(q.x*0.5+0.5)*r.width);ys.push(r.top+(-q.y*0.5+0.5)*r.height)}});
 if(!xs.length){el.classList.remove('on');return}
 const top=Math.min.apply(null,ys),bot=Math.max.apply(null,ys),cx=(Math.min.apply(null,xs)+Math.max.apply(null,xs))/2;
 el.classList.add('on');
 const W=el.offsetWidth||Math.min(360,innerWidth-16),H=el.offsetHeight||70;
 el.style.left=Math.max(8,Math.round((innerWidth-W)/2))+'px';
 let lo=8,hi=innerHeight-8;
 try{const vs=document.getElementById('vsw');
  if(vs){const vr=vs.getBoundingClientRect();if(vr.height>0)lo=Math.max(lo,Math.round(vr.bottom+8))}}catch(_){}
 try{const hb=document.getElementById('tbar');
  if(hb){const hr=hb.getBoundingClientRect();if(hr.height>0)lo=Math.max(lo,Math.round(hr.bottom+8))}}catch(_){}
 try{const sp=document.getElementById('steps');
  if(sp&&sp.offsetHeight>0){const sr=sp.getBoundingClientRect();if(sr.top>0)hi=Math.min(hi,Math.round(sr.top-6))}}catch(_){}
 try{const dk=document.getElementById('dock');
  if(dk&&dk.classList.contains('on')){const dh=dk.offsetHeight||0;if(dh>0)hi=Math.min(hi,Math.round(innerHeight-dh-6))}}catch(_){}
 let _t=Math.round(hi-H);
 if(_t<lo)_t=lo;
 if(_t+H>innerHeight-4)_t=Math.max(8,innerHeight-4-H);
 el.style.setProperty('top',_t+'px','important');
 try{if(xb){xb.classList.add('on');const _ur=el.getBoundingClientRect();const _VW=Math.min(innerWidth,document.documentElement.clientWidth||innerWidth);xb.style.left='12px';xb.style.top=Math.max(12,Math.min(Math.round(_ur.top-52),innerHeight-56))+'px';xb.style.right='auto'}}catch(e){}
}

if(!window.__clientMode){buildBars();buildUTB();camBar();wizWire();updBadge();}
try{const _xb=document.getElementById('utbx');if(_xb)_xb.onclick=function(e){try{e.preventDefault();e.stopPropagation()}catch(_){}utbSet(true)}}catch(e){}
if(!window.__clientMode)setTimeout(function(){try{step=1;renderDock();setPanel(false)}catch(e){}},400);
if(!window.__clientMode)if(qs.get('step'))go(+qs.get('step'));
if(!window.__clientMode&&qs.get('sel')){const uu=S.units[+qs.get('sel')];sel=uu?uu.id:0;renderDock(true)}
if(!window.__clientMode)setView(qs.get('view')||view);
if(!window.__clientMode&&qs.get('panel'))setPanel(true);
if(qs.get('lays'))setTimeout(()=>{try{openLays()}catch(e){}},600);
if(qs.get('modal')==='shop')showShop();if(qs.get('modal')==='cut')showCut();if(qs.get('modal')==='quote')showQuote();if(qs.get('modal')==='ded')showDed();
try{var _b3o=build3;build3=function(){var r=_b3o.apply(this,arguments);try{unitsG.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}})}catch(e){}return r};try{unitsG.traverse(function(o){if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});render3()}catch(e){}}catch(e){}
setTimeout(function(){try{if((window.innerWidth||999)<720&&document.body.classList.contains('panel-open'))setPanel(false)}catch(e){}},900);
try{var _mb=document.createElement('button');_mb.id='mobnext';_mb.type='button';_mb.textContent='التالي ←';var _mcs=document.createElement('style');_mcs.textContent='#mobnext{position:fixed;left:12px;right:12px;bottom:calc(64px + env(safe-area-inset-bottom,0px));z-index:70;display:none;padding:14px 0;border:0;border-radius:14px;background:#f5c21b;color:#15130f;font-weight:900;font-size:16px;font-family:inherit;box-shadow:0 10px 24px #00000033}';document.head.appendChild(_mcs);try{var _m2=document.createElement('style');_m2.id='kdNextPad';_m2.textContent='@media (max-width:719px){#dbody{padding-bottom:18px!important}body.v2d.panel-open #steps{top:112px!important;bottom:auto!important}body.panel-open #steps{position:fixed!important;top:auto!important;left:8px!important;right:8px!important;bottom:calc(100dvh - var(--dkt,60dvh) + 90px + env(safe-area-inset-bottom,0px))!important;background:#fff!important;border-radius:16px!important;padding:6px!important;box-shadow:0 6px 18px #0000001a!important;z-index:79!important}body.panel-open #dock{height:40dvh!important}#kdgh{left:8px!important;right:auto!important;top:206px!important;width:36px!important;height:36px!important;font-size:17px!important}#brand{padding-inline-end:48px!important}#brand small{font-size:10.5px!important;white-space:nowrap!important}#mkbadge{top:auto!important;bottom:calc(100dvh - var(--dkt,60dvh) + 132px + env(safe-area-inset-bottom,0px))!important;right:8px!important;left:auto!important;max-width:calc(100% - 24px)!important}#pbar{position:fixed;left:8px;bottom:calc(66px + env(safe-area-inset-bottom,0px));z-index:80;display:none;gap:4px;background:#ffffffe6;border:1px solid #e2dccb;border-radius:14px;padding:4px;box-shadow:0 6px 18px #0000001f}#pbar button{width:38px;height:34px;border-radius:10px;border:0;background:#f4f1e8;font:900 15px inherit;color:#15130f}#pbar button.fit{width:auto;padding:0 10px;font-size:12px}#pbar .pct{min-width:42px;display:flex;align-items:center;justify-content:center;font:800 11.5px Tahoma,Arial;color:#15130f}body.panel-open #vsw{top:auto!important;bottom:calc(100dvh - var(--dkt,60dvh) + 6px + env(safe-area-inset-bottom,0px))!important;left:8px!important;right:8px!important;max-width:calc(100% - 16px)!important}body.c-tab #dock{height:52dvh!important}body.kd-hidenext #n1,body.kd-hidenext #n2,body.kd-hidenext #n3{display:none!important}}@media (min-width:701px){body.panel-open #fbar{left:calc((100vw - min(40vw,620px))/2)!important;z-index:40!important}}@media (min-width:701px) and (max-width:900px){body.panel-open #fbar{left:calc((100vw - 430px)/2)!important}}';document.head.appendChild(_m2)}catch(e){}document.body.appendChild(_mb);try{var _pb=document.createElement('div');_pb.id='pbar';_pb.innerHTML='<button data-pz="out">\u2212</button><span class="pct" id="pctz">100%</span><button data-pz="in">+</button><button data-pz="fit" class="fit">\u0645\u0644\u0627\u0621\u0645\u0629</button>';document.body.appendChild(_pb);
 _pb.addEventListener('click',function(e){var b=e.target.closest?e.target.closest('button[data-pz]'):null;if(!b)return;var k=b.getAttribute('data-pz');
  try{if(k==='fit')window.__vfit();else window.__vzoom(k==='in'?1.6:1/1.6)}catch(err){}
  try{var pz0=document.getElementById('pctz');if(pz0)pz0.textContent=Math.round(V.s/VS0*100)+'%'}catch(err){}});
 setInterval(function(){try{var cc=document.getElementById('c2');var on=(window.innerWidth<720)&&cc&&!cc.hidden;_pb.style.display=on?'flex':'none';try{var pz1=document.getElementById('pctz');if(pz1)pz1.textContent=Math.round(V.s/VS0*100)+'%'}catch(e){}try{var bt2=118;var stx=document.getElementById('steps');if(stx&&stx.offsetHeight){var stT=stx.getBoundingClientRect().top;if(stT>innerHeight*0.5)bt2=Math.max(8,Math.round(innerHeight-stT+8))}_pb.style.bottom=bt2+'px'}catch(e){}var mb2=document.getElementById('mkbadge');if(mb2)mb2.style.visibility=on?'hidden':'';document.body.classList.toggle('v2d',!!on);var dkr=document.getElementById('dock');if(dkr){var dt=dkr.getBoundingClientRect().top;if(dt>60&&dt<window.innerHeight)document.documentElement.style.setProperty('--dkt',Math.round(dt)+'px')};var stb=document.getElementById('steps');if(false&&stb){['position:fixed','top:110px','bottom:auto','left:8px','right:8px','background:#fff','border-radius:14px','padding:3px 6px','z-index:79','box-shadow:0 6px 18px #0000001a'].forEach(function(kv){var i=kv.indexOf(':');stb.style.setProperty(kv.slice(0,i),kv.slice(i+1),'important')});var vsb=document.getElementById('vsw');if(vsb){['position:fixed','top:162px','bottom:auto','left:8px','right:8px','max-width:calc(100% - 16px)','z-index:78'].forEach(function(kv){var i=kv.indexOf(':');vsb.style.setProperty(kv.slice(0,i),kv.slice(i+1),'important')})}}}catch(e){}},600)}catch(e){}
 _mb.onclick=function(){try{go(Math.min(4,step+1));setPanel(true)}catch(e){}};setInterval(function(){try{_mb.style.display='none';if(document.body.classList.contains('kd-hidenext'))document.body.classList.remove('kd-hidenext')}catch(e){}},500)}catch(e){}

/* ---------- تصدير PDF / واتساب: مسقط + واجهة + 3D + جدول القطع ---------- */
function a4c(){var c=document.createElement('canvas');c.width=1240;c.height=1754;return c}
function _jpegFromCanvas(c,q){var o=document.createElement('canvas');o.width=c.width;o.height=c.height;var x=o.getContext('2d');x.fillStyle='#ffffff';x.fillRect(0,0,o.width,o.height);x.drawImage(c,0,0);return new Promise(function(r){try{o.toBlob(function(b){r(b)},'image/jpeg',q||0.8)}catch(e){r(null)}})}
function imgFromSrc(s){return new Promise(function(r){var i=new Image();i.onload=function(){r(i)};i.onerror=function(){r(null)};i.src=s})}
function fitInto(x,img,dx,dy,dw,dh){if(!img)return;var s=Math.min(dw/img.width,dh/img.height);var w=img.width*s,h=img.height*s;x.drawImage(img,dx+(dw-w)/2,dy+(dh-h)/2,w,h)}
function packHead(x,title,sub,pg){
 x.fillStyle='#f5c21b';x.fillRect(0,0,1240,96);
 var bd=brand()||{};
 x.fillStyle='#15130f';x.textBaseline='middle';x.textAlign='right';x.direction='rtl';x.font='800 38px Tahoma,Arial';
 x.fillText(bd.name||'مصمم المطابخ',1200,50);
 x.textAlign='left';x.direction='ltr';x.font='700 26px Tahoma,Arial';
 x.fillText(sub,40,50);
 x.textAlign='right';x.direction='rtl';x.font='800 34px Tahoma,Arial';x.fillStyle='#15130f';
 x.textBaseline='alphabetic';x.fillText(title,1200,162);
 x.strokeStyle='#e6e0ce';x.lineWidth=2;x.beginPath();x.moveTo(40,180);x.lineTo(1200,180);x.stroke();
 if(pg){x.textAlign='left';x.direction='ltr';x.fillStyle='#6b6455';x.font='700 24px Tahoma,Arial';x.fillText(pg,40,162)}
}
function packLbl(x,txt,y){x.textAlign='right';x.direction='rtl';x.fillStyle='#6b6455';x.font='700 24px Tahoma,Arial';x.fillText(txt,1200,y)}
function cropWhite(img,pad){
 var w=img.width,h=img.height;
 var c=document.createElement('canvas');c.width=w;c.height=h;
 var x=c.getContext('2d');x.drawImage(img,0,0);
 var d=x.getImageData(0,0,w,h).data;
 var minX=w,minY=h,maxX=0,maxY=0;
 for(var yy=0;yy<h;yy+=2){for(var xx=0;xx<w;xx+=2){
   var i=(yy*w+xx)*4;
   if(d[i+3]>8&&(d[i]<246||d[i+1]<246||d[i+2]<246)){if(xx<minX)minX=xx;if(xx>maxX)maxX=xx;if(yy<minY)minY=yy;if(yy>maxY)maxY=yy}
 }}
 if(maxX<=minX||maxY<=minY)return c;
 var m=Math.round(Math.min(maxX-minX,maxY-minY)*0.04)+6;
 minX=Math.max(0,minX-m);minY=Math.max(0,minY-m);maxX=Math.min(w-1,maxX+m);maxY=Math.min(h-1,maxY+m);
 var o=document.createElement('canvas');o.width=maxX-minX;o.height=maxY-minY;
 o.getContext('2d').drawImage(c,minX,minY,o.width,o.height,0,0,o.width,o.height);
 return o;
}
async function packPages(){
 var rows=cutRows(),sh=cutSheetCount(rows),pages=[];
 var pcs=rows.reduce(function(a,r){return a+r.q},0);
 var per=26;
 var nestCs=(function(){try{return nestPages()}catch(e){return []}})();
 var nestImgs=[];
 for(var nj=0;nj<nestCs.length;nj++){var _im=await imgFromSrc(nestCs[nj]);if(_im)nestImgs.push(_im)}
 var cutN=Math.ceil(rows.length/per);
 var tot=2+cutN+nestImgs.length;
 var planB=await new Promise(function(r){var c=drawPlanCanvas(1800,1400);c.toBlob(r,'image/png')}),
     elevS=(function(){try{return __elevPNG(2000,1400)}catch(e){return ''}})(),
     d3B=await img3d(true);
 var iPlan=planB?(function(im){return im?cropWhite(im):null})(await imgFromSrc(URL.createObjectURL(planB))):null;
 var iElev=elevS?await imgFromSrc(elevS):null;
 var i3d=d3B?(function(im){return im?cropWhite(im):null})(await imgFromSrc(URL.createObjectURL(d3B))):null;
 var bd=brand()||{};
 var c=a4c(),x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,1240,1754);
 packHead(x,'مطبخ ألوميتال · المسقط والواجهة',S.room.w+' × '+S.room.d+' × '+S.room.h+' سم','1 / '+tot);
 packLbl(x,'المسقط الأفقي (سم)',216);fitInto(x,iPlan,40,226,1160,534);
 packLbl(x,'الواجهة (سم)',820);fitInto(x,iElev,40,830,1160,760);
 x.fillStyle='#f4f1e8';x.fillRect(40,1606,1160,72);
 x.fillStyle='#15130f';x.textAlign='right';x.direction='rtl';x.textBaseline='middle';x.font='700 24px Tahoma,Arial';
 x.fillText(pcs+' قطعة · '+sh.need+' لوح · '+S.room.w+'×'+S.room.d+' سم',1200,1644);
 x.textAlign='left';x.direction='ltr';x.font='600 22px Tahoma,Arial';x.fillStyle='#6b6455';
 var dd=new Date();x.fillText(('0'+dd.getDate()).slice(-2)+'/'+('0'+(dd.getMonth()+1)).slice(-2)+'/'+dd.getFullYear(),40,1644);
 x.textBaseline='alphabetic';
 pages.push(c);
 var c2=a4c(),x2=c2.getContext('2d');
 x2.fillStyle='#fff';x2.fillRect(0,0,1240,1754);
 packHead(x2,'رندر 3D والملخص',S.room.w+' × '+S.room.d+' سم','2 / '+tot);
 packLbl(x2,'المطبخ بالشكل النهائي',216);
 var _ih=i3d?Math.min(500,1160*i3d.height/i3d.width):0;
 fitInto(x2,i3d,40,226,1160,500);
 var sy=Math.round(226+_ih+80);
 x2.fillStyle='#f4f1e8';x2.fillRect(40,sy,1160,300);
 x2.fillStyle='#15130f';x2.textAlign='right';x2.direction='rtl';x2.font='800 28px Tahoma,Arial';
 x2.fillText('ملخص',1200,sy+56);
 x2.font='600 26px Tahoma,Arial';
 var lines=['المقاس: '+S.room.w+' × '+S.room.d+' × '+S.room.h+' سم','عدد الوحدات: '+S.units.length+' وحدة','قطع القطع: '+pcs+' قطعة','ألواح ٢٤٤×١٢٢ سم: '+sh.need+' لوح','الخامة: '+((S.mk&&S.mk.m)==='mdf'?'MDF':((S.mk&&S.mk.m)==='fib'?'فيبر':'ألوميتال'))];
 lines.forEach(function(ln,i2){x2.fillText(ln,1200,sy+96+i2*46)});
 x2.textAlign='left';x2.direction='ltr';x2.font='800 24px Tahoma,Arial';x2.fillStyle='#15130f';
 x2.fillText(bd.name||'',40,sy+96);
 x2.font='600 22px Tahoma,Arial';x2.fillStyle='#6b6455';
 if(bd.wa)x2.fillText(bd.wa,40,sy+150);
 if(bd.tel)x2.fillText(bd.tel,40,sy+198);
 var uy=sy+300+70;
 var gg=(function(){try{return groups()}catch(e){return []}})();
 if(gg.length&&uy<1500){
  x2.textAlign='right';x2.direction='rtl';x2.textBaseline='middle';
  x2.fillStyle='#f5c21b';x2.fillRect(40,uy-44,1160,52);
  x2.fillStyle='#15130f';x2.font='800 22px Tahoma,Arial';
  x2.fillText('الوحدة',1200,uy-16);x2.textAlign='center';
  x2.fillText('العرض',760,uy-16);x2.fillText('العدد',560,uy-16);x2.fillText('الأرقام',300,uy-16);
  var yy=uy+16;
  for(var gi=0;gi<gg.length;gi++){
   if(yy>1660)break;
   var gq=gg[gi];
   if(gi%2===0){x2.fillStyle='#faf8f1';x2.fillRect(40,yy-24,1160,38)}
   x2.fillStyle='#15130f';x2.font='600 20px Tahoma,Arial';x2.textAlign='right';
   x2.fillText(String(gq.n||''),1200,yy);
   x2.textAlign='center';x2.font='600 20px Tahoma,Arial';
   x2.fillText(String(gq.w)+' سم',760,yy);x2.fillText('×'+gq.q,560,yy);
   x2.font='600 18px Tahoma,Arial';x2.fillStyle='#6b6455';
   x2.fillText('#'+(gq.ids||[]).slice(0,4).join(', #')+((gq.ids||[]).length>4?'…':''),300,yy);
   yy+=40;
  }
  x2.textBaseline='alphabetic';
 }
 pages.push(c2);
 for(var p=0;p*per<rows.length;p++){
  var g=a4c(),gx=g.getContext('2d');
  gx.fillStyle='#fff';gx.fillRect(0,0,1240,1754);
  packHead(gx,'جدول القطع',S.room.w+' × '+S.room.d+' سم',(p+3)+' / '+tot);
  var y=250;
  gx.fillStyle='#f5c21b';gx.fillRect(40,y-40,1160,52);
  gx.fillStyle='#15130f';gx.font='800 22px Tahoma,Arial';gx.direction='rtl';gx.textBaseline='middle';
  gx.textAlign='right';gx.fillText('الصنف',1200,y-14);gx.fillText('الوحدة',720,y-14);
  gx.textAlign='center';gx.fillText('الطول',560,y-14);gx.fillText('العرض',430,y-14);gx.fillText('العدد',300,y-14);
  y+=30;
  for(var i=p*per;i<Math.min(rows.length,(p+1)*per);i++){
   var r=rows[i];
   if((i-p*per)%2===0){gx.fillStyle='#faf8f1';gx.fillRect(40,y-26,1160,40)}
   gx.fillStyle='#15130f';gx.font='600 20px Tahoma,Arial';gx.direction='rtl';gx.textBaseline='middle';
   gx.textAlign='right';gx.fillText(String(t(r.n)||r.n||''),1200,y);
   var _us=(r.us||[]);gx.font='600 18px Tahoma,Arial';gx.fillText('#'+_us.slice(0,3).join(', #')+(_us.length>3?'…':''),720,y);
   gx.textAlign='center';gx.font='600 20px Tahoma,Arial';gx.fillText(String(r.l),560,y);gx.fillText(String(r.w),430,y);gx.fillText('×'+r.q,300,y);
   y+=42;
  }
  gx.fillStyle='#6b6455';gx.font='600 20px Tahoma,Arial';gx.textAlign='right';
  gx.fillText('الطول والعرض بالسنتيمتر · اللوح ٢٤٤×١٢٢ سم',1180,1700);
  pages.push(g);
 }
 for(var ni=0;ni<nestImgs.length;ni++){
  var nc0=nestImgs[ni];
  var cn=a4c(),nx=cn.getContext('2d');
  nx.fillStyle='#fff';nx.fillRect(0,0,1240,1754);
  packHead(nx,'خطة القص بالرسم','لوح ٢٤٤×١٢٢ سم وبارات ٦٠٠ سم · مقياس رسم',(3+cutN+ni)+' / '+tot);
  var mw=1160,mh=1440,s2=Math.min(mw/nc0.width,mh/nc0.height);
  var dw=nc0.width*s2,dh=nc0.height*s2;
  nx.drawImage(nc0,40+(mw-dw)/2,226+(mh-dh)/2,dw,dh);
  pages.push(cn);
 }
 return pages;
}
async function packWA(){
 if(!S.units.length){toast(t('empty'));return}
 var pages=await packPages(),files=[];
 for(var i=0;i<pages.length;i++){
  var b=await new Promise(function(r){pages[i].toBlob(r,'image/png')});
  files.push(new File([b],'kitchen-'+(i+1)+'.png',{type:'image/png'}));
 }
 var txt=listText();
 try{
  if(navigator.canShare&&navigator.canShare({files:files})){await navigator.share({files:files,text:txt,title:t('title')});return}
 }catch(e){if(e&&e.name==='AbortError')return}
 files.forEach(function(f){dlBlob(f,f.name)});
 location.href='https://wa.me/'+(waDigits((brand()||{}).wa)||WA)+'?text='+encodeURIComponent(txt);
}
window.__packData=async function(){try{var p=await packPages();return p.map(function(c){return c.toDataURL('image/png')})}catch(e){return ['ERR '+e.message]}};
/* ---------- كاتب PDF خفيف: صفحة A4 لكل كانفس ---------- */
function b64bytes(u){var b=atob(u.split(',')[1]);var a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function pdfFromCanvases(cs){
 var parts=[],off=0;
 function raw(u8){parts.push(u8);off+=u8.length}
 function txt(s){var a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i)&255;raw(a)}
 var offsets={},kids=[];
 var N=cs.length;
 var imgs=cs.map(function(c){return {w:c.width,h:c.height,data:b64bytes(c.toDataURL('image/jpeg',0.92))}});
 txt('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
 function obj(id,head,stream){
  offsets[id]=off;
  txt(id+' 0 obj\n'+head+'\n');
  if(stream){txt('stream\n');raw(stream);txt('\nendstream\n')}
  txt('endobj\n');
 }
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
 for(var i=0;i<N;i++){
  var pg=3+i*3,im=4+i*3,ct=5+i*3;
  kids.push(pg+' 0 R');
  var im2=imgs[i];
  obj(pg,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>');
  offsets[im]=off;
  txt(im+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+im2.w+' /Height '+im2.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+im2.data.length+' >>\nstream\n');
  raw(im2.data);txt('\nendstream\nendobj\n');
  var cont='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
  obj(ct,'<< /Length '+cont.length+' >>',(function(){var a=new Uint8Array(cont.length);for(var k=0;k<cont.length;k++)a[k]=cont.charCodeAt(k)&255;return a})());
 }
 obj(2,'<< /Type /Pages /Count '+N+' /Kids ['+kids.join(' ')+'] >>');
 var xref=off;
 txt('xref\n0 '+(2+N*3+1)+'\n0000000000 65535 f \n');
 for(var id=1;id<=2+N*3;id++){var o=offsets[id]||0;txt(('0000000000'+o).slice(-10)+' 00000 n \n')}
 txt('trailer\n<< /Size '+(2+N*3+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}
async function packPDF(){
 if(!S.units.length){toast(t('empty'));return}
 if(!window.__housrOK){window.__housrOK=1;housrGate(function(){window.__housrOK=0;packPDF()});window.__housrOK=0;return}
 toast('بيجهّز الـPDF…');
 try{
  var pages=await packPages();
  var blob=pdfFromCanvases(pages);
  dlBlob(blob,'kitchen-'+S.room.w+'x'+S.room.d+'.pdf');
  toast('الـPDF جاهز ('+pages.length+' صفحة)');
 }catch(e){toast('حصل خطأ في الـPDF')}
}
window.__pdfData=async function(){try{var p=await packPages();var b=pdfFromCanvases(p);return await new Promise(function(r){var f=new FileReader();f.onload=function(){r(f.result)};f.readAsDataURL(b)})}catch(e){return 'ERR '+e.message}};

try{if(document.readyState==='complete'){setTimeout(myShpLoad,700)}else{window.addEventListener('load',function(){setTimeout(myShpLoad,700)})}}catch(e){}

/* ===== شاشة اختيار الخدمة (أيمن ٨ ديسمبر) ===== */
(function(){
 try{
  const G=[['kitchen','مطابخ','مطبخ كامل: قياسات وتقسيم وألوان ورخام','ابدأ دلوقتي',1],
   ['win','شبابيك','شبابيك ألوميتال بالمقاسات والقطاعات','ابدأ دلوقتي',1],
   ['door','أبواب','أبواب ألوميتال وشبابيك حمام','ابدأ دلوقتي',1],
   ['facade','واجهات','واجهات كلادينج وزجاج','قريبًا',0],
   ['screen','سواتر','سواتر وشيش','قريبًا',0]];
  const box=document.getElementById('svcG'),note=document.getElementById('svcNote');
  if(!box)return;
  box.innerHTML=G.map(function(g){
   return '<button class="svc-c'+(g[4]?' hot':' soon')+'" data-svc="'+g[0]+'"><b>'+g[1]+'</b><span>'+g[2]+'</span><i>'+g[3]+'</i></button>';
  }).join('');
  box.querySelectorAll('[data-svc]').forEach(function(b){
   b.onclick=function(){
    const k=b.dataset.svc;
     if(k==='win'){location.href='/designer/win.html';return;}
     if(k==='door'){location.href='/designer/doors.html';return;}
    if(k==='kitchen'){
     const el=document.getElementById('svc');if(el)el.classList.add('off');
     try{localStorage.setItem('kdSvc','kitchen')}catch(e){}
     try{build3();render3();frame3()}catch(e){}
     return;
    }
    if(!note)return;
    note.innerHTML='برنامج '+b.querySelector('b').textContent+' لسه تحت التنفيذ. كلمنا على <a href="https://wa.me/201204433469">01204433469</a> ونعمله لك بالطلب.';
    note.classList.add('on');
   };
  });
 }catch(e){}
})();

/* ===== فتح المشروع جاهز من لينك المشاركة #d + ربط زراير شاشة الخدمة من الأب (١٠ ديسمبر) ===== */
(function(){
 try{
  document.addEventListener('click',function(e){
   var b=e.target&&e.target.closest?e.target.closest('#svcG [data-svc]'):null;
   if(!b)return;
   var k=b.getAttribute('data-svc');
   if(k==='win'){location.href='/designer/win.html';return}
   if(k==='door'){location.href='/designer/doors.html';return}
   if(k==='kitchen'){
    var el=document.getElementById('svc');if(el)el.classList.add('off');
    try{localStorage.setItem('kdSvc','kitchen')}catch(_){}
    try{build3();render3();frame3()}catch(_){}
   }
  },true);
  var H=location.hash||'';
  if(!/#d=/.test(H))return;
  var badMsg=function(){
   try{
    if(document.getElementById('kdLinkBad'))return;
    var d=document.createElement('div');d.id='kdLinkBad';
    d.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#15130f;color:#f5c21b;display:flex;align-items:center;justify-content:center;text-align:center;padding:28px;font:800 15px Tahoma,Arial,sans-serif;line-height:1.9;direction:rtl';
    d.textContent='اللينك ناقص أو اتقطع في الطريق. اطلب اللينك كامل تاني من الورشة.';
    document.body.appendChild(d);
   }catch(_){}
  };
  if(window.__linkBad){setTimeout(badMsg,600);return}
  var go=function(){
   try{var el=document.getElementById('svc');if(el)el.classList.add('off')}catch(_){}
   try{localStorage.setItem('kdSvc','kitchen')}catch(_){}
   try{setView('3d')}catch(_){}
   try{build3();frame3();render3()}catch(_){}
  };
  setTimeout(go,350);setTimeout(go,1400);setTimeout(go,3000);
 }catch(e){}
})();
/* ================= build 77: إصلاحات اختبار الموبايل ================= */
(function(){
 try{
  var CSS='@media (max-width:900px){\n html body #utb .upr.sw{display:grid!important;grid-template-columns:repeat(auto-fill,minmax(38px,1fr))!important;gap:6px!important}\n html body #utb .upr.sw>button{width:100%!important;min-width:0!important;height:38px!important;border-radius:9px!important}\n html body #utb .upr.sw>button.uok{grid-column:1/-1!important;height:40px!important;font-size:12.5px!important;padding:0!important;margin-top:4px!important;width:100%!important;min-width:0!important}\n html body #utb{max-height:min(68dvh,600px)!important;overflow:auto!important}\n html body #utb::-webkit-scrollbar{width:10px!important}\n html body #utb::-webkit-scrollbar-thumb{background:#b9b3a1!important;border-radius:9px!important}\n html body #tbar .ib .tb{max-width:66px!important;white-space:normal!important;font-size:7.5px!important;line-height:1.05!important;text-align:center!important;overflow:visible!important;text-overflow:clip!important}\n html body #vsw button{min-width:44px!important;min-height:44px!important}\n html body #kdgh{top:calc(62px + env(safe-area-inset-top,0px))!important;left:8px!important;right:auto!important;width:44px!important;height:44px!important;z-index:67!important}\n html body #pbar{z-index:74!important;left:8px!important;right:auto!important;bottom:calc(120px + env(safe-area-inset-bottom,0px))!important;top:auto!important}\n html body #steps,html body.v2d #steps,html body.v2d.panel-open #steps,html body.panel-open #steps,html body.panel-open.kd-u2 #steps,html body.panel-open.kd-u4 #steps,html body.panel-open.c-tab #steps{bottom:54px!important;top:auto!important;max-height:none!important;overflow:visible!important;transform:none!important;left:0!important;right:0!important;z-index:63!important}\n html body #dock,html body.panel-open #dock,html body.panel-open.kd-u2 #dock,html body.panel-open.kd-u4 #dock,html body.panel-open.c-tab #dock{height:56dvh!important;bottom:110px!important}\n html body #toast{top:calc(58px + env(safe-area-inset-top,0px))!important;bottom:auto!important}\n}\n#kdClosedChip{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(114px + env(safe-area-inset-bottom,0px));z-index:62;background:#fff;border:1px solid #e2dccb;color:#6b6455;font:800 11px Tahoma,Arial;border-radius:999px;padding:6px 12px;box-shadow:0 4px 14px #00000014;display:none}\n#steps.closed button.on{background:#f7f5ee!important;color:#4a453a!important;border-color:#e2dccb!important}\n';
  var st=document.createElement('style');st.id='kdpolish';st.textContent=CSS;document.head.appendChild(st);
  var CSS2='@media (max-width:900px){\n html body.v2d #dbody{padding-bottom:72px!important}\n html body #tbar .ib{min-width:44px!important;min-height:44px!important}\n html body #dbody button,html body #dbody [role=button]{min-height:44px!important;min-width:44px!important}\n html body #utb .upr.sw>button{height:42px!important}\n}\n';
  var st2=document.createElement('style');st2.id='kdpolish2';st2.textContent=CSS2;document.head.appendChild(st2);
  var CSS3='@media (max-width:900px){\n html body header button,html body #bbar .ib,html body #tbar .ib{min-width:44px!important;min-height:44px!important}\n html body #utb .upr.sw{grid-template-columns:repeat(auto-fill,minmax(44px,1fr))!important}\n}\n';
  var st3=document.createElement('style');st3.id='kdpolish3';st3.textContent=CSS3;document.head.appendChild(st3);
  var CSS4='@media (max-width:900px){\n html body #tbar{padding-left:124px!important;padding-right:6px!important;justify-content:space-between!important;gap:2px!important;overflow:visible!important}\n html body #tbar .ib{min-width:44px!important;height:44px!important;padding:0 1px!important}\n html body #tbar .ib .tb{max-width:52px!important}\n html body.v2d.panel-open #pbar{bottom:calc(56dvh + 118px)!important}\n html body #utb .upr.sw>button{height:44px!important}\n html body header a.call,html body header button{min-width:44px!important;min-height:44px!important}\n html body #mobnext{min-height:44px!important}\n}\n';
  var st4=document.createElement('style');st4.id='kdpolish4';st4.textContent=CSS4;document.head.appendChild(st4);
  var CSS5='@media (max-width:900px){\n html body #steps button{min-height:44px!important}\n html body #pbar button{min-width:44px!important;min-height:44px!important}\n html body #kdNavOpen{min-width:44px!important;min-height:44px!important}\n}\n';
  var st5=document.createElement('style');st5.id='kdpolish5';st5.textContent=CSS5;document.head.appendChild(st5);
  var CSS6='@media (max-width:900px){\n html body.v2d.panel-open #pbar{bottom:calc(56dvh + 176px)!important}\n html body #tbar .ib{min-width:42px!important}\n}\n';
  var st6=document.createElement('style');st6.id='kdpolish6';st6.textContent=CSS6;document.head.appendChild(st6);
  var CSS7='@media (max-width:719px){\n html body #steps{z-index:95!important}\n html body:not(.panel-open) #dock{display:none!important}\n html body:not(.panel-open) #kdClosedChip{display:block!important}\n html body.panel-open #kdClosedChip{display:none!important}\n html body #kdClosedChip{bottom:calc(114px + env(safe-area-inset-bottom,0px))!important;z-index:96!important;cursor:pointer}\n html body #grip{z-index:62!important}\n html body #mvbar{bottom:calc(118px + env(safe-area-inset-bottom,0px))!important;z-index:96!important}\n html body #tbar{top:calc(112px + env(safe-area-inset-top,0px))!important;height:46px!important;left:6px!important;right:6px!important;border-radius:12px!important;padding:0 6px!important;justify-content:space-around!important;gap:2px!important;background:#fff!important;border:1px solid #e2dccb!important;box-shadow:0 6px 16px #00000012!important}\n html body #tbar .ib{min-width:52px!important;height:44px!important;padding:0 2px!important}\n html body #tbar .ib .tb{max-width:58px!important;font-size:8px!important;line-height:1.15!important;white-space:normal!important}\n html body #toast{top:calc(168px + env(safe-area-inset-top,0px))!important}\n html body #vsw button{font-size:11px!important;padding:0 5px!important}\n html body.v2d #hint{margin-bottom:78px!important}\n html body #dock{z-index:70!important}\n html body #kdgh{top:auto!important;bottom:calc(160px + env(safe-area-inset-bottom,0px))!important;left:8px!important;right:auto!important;z-index:60!important}\n html body.panel-open #kdgh{display:none!important}\n html body.panel-open #grip{display:none!important}\n html body #modal{z-index:120!important}\n html body.mod-open #pbar{display:none!important}\n html body #kdClosedChip{z-index:73!important}\n html body.v2d #kdClosedChip{bottom:calc(214px + env(safe-area-inset-bottom,0px))!important}\n html body #toast{pointer-events:none!important;top:auto!important;bottom:calc(124px + env(safe-area-inset-bottom,0px))!important;left:auto!important;right:8px!important;transform:none!important;max-width:min(184px,48vw)!important;font-size:11.5px!important;padding:7px 10px!important;text-align:center!important;border-radius:12px!important}\n html body #mbar{padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;position:sticky!important;bottom:0!important;background:#fbfaf6!important;padding-top:8px!important}\n}\n';
  var st7=document.createElement('style');st7.id='kdpolish7';st7.textContent=CSS7;document.head.appendChild(st7);
  var busy=false;
  function kdBadges(){
   var box=document.getElementById('cards'); if(!box)return;
   var cws=box.querySelectorAll('.cw');
   for(var i=0;i<cws.length;i++){
    var w=cws[i],card=w.querySelector('.card'); if(!card)continue;
    var k=card.getAttribute('data-k'); if(!k)continue;
    var n=0; try{n=(S.units||[]).filter(function(u){return String(u.k)===String(k)&&!u.hid}).length}catch(e){n=0}
    var bd=card.querySelector('span[data-kdbadge]');
    var olds=card.querySelectorAll('span[style*="inset-inline-end"]:not([data-kdbadge])');
    for(var j=0;j<olds.length;j++){olds[j].parentNode.removeChild(olds[j])}
    if(n>0){
     if(!bd){bd=document.createElement('span');bd.setAttribute('data-kdbadge','1');
      bd.style.cssText='position:absolute;top:4px;inset-inline-end:6px;background:#f5c21b;color:#15130f;font-weight:900;font-size:11px;border-radius:999px;min-width:20px;height:20px;display:flex;align-items:center;justify-content:center;padding:0 5px';
      card.appendChild(bd)}
     if(bd.textContent!=='×'+n)bd.textContent='×'+n;
    } else if(bd&&bd.parentNode)bd.parentNode.removeChild(bd);
   }
  }
  function kdCounts(){
   var d=document.getElementById('dock'); if(!d)return;
   var walk=document.createTreeWalker(d,NodeFilter.SHOW_TEXT,null),ns=[],n;
   while((n=walk.nextNode()))ns.push(n);
   for(var i=0;i<ns.length;i++){
    var t=ns[i],v=t.nodeValue||'';
    var m=v.match(/^(.*قايمة القطع \(BOM\)) · (\d+) قطعة · (\d+) وحدة(.*)$/);
    if(m&&v.indexOf('قطعة قص')<0){t.nodeValue=m[1]+' · '+m[2]+' قطعة قص · '+m[3]+' وحدة'+m[4];continue}
    var m2=v.match(/^(\d+) قطعة$/);
    if(m2){t.nodeValue=m2[1]+' قطعة (مع الإكسسوار)'}
   }
  }
  function kdPin(){
   var s=document.getElementById('steps'); if(!s)return;
   s.style.setProperty('position','fixed','important');
   s.style.setProperty('top','auto','important');
   s.style.setProperty('bottom','54px','important');
   s.style.setProperty('left','0','important');
   s.style.setProperty('right','0','important');
   s.style.setProperty('z-index','95','important');
  }
  function kdChipClick(){
   var ch=document.getElementById('kdClosedChip');
   if(ch&&!ch.__kdC){ch.__kdC=1;ch.addEventListener('click',function(){var b=document.querySelector('#steps button.on')||document.querySelector('#steps button');if(b)b.click()})}
  }
  function kdPanelSync(){
   kdPin();
   var open=document.body.classList.contains('panel-open');
   var stp=document.getElementById('steps');
   if(stp){stp.classList.toggle('closed',!open);
    if(!open){var bs=stp.querySelectorAll('button');for(var i=0;i<bs.length;i++)bs[i].classList.remove('on')}}
   var chip=document.getElementById('kdClosedChip');
   if(!chip){chip=document.createElement('div');chip.id='kdClosedChip';chip.textContent='الشيت مقفول — دوس على أي خطوة تفتحه';document.body.appendChild(chip)}
   chip.style.display=open?'none':'block';
  }
  function kdHomeFix(){
   if(window.__kdHome)return;
   try{var tb=document.querySelectorAll('#tbar .ib');
    var R=[['رخام مستمر على الوحدات المجاورة','رخام مستمر'],['حفظ صورة للتصميم','حفظ صورة'],['تغيير اللغة','اللغة'],['إعادة تحميل المشهد','إعادة تحميل']];
    for(var j=0;j<tb.length;j++){if(/إعادة تحميل/.test(tb[j].textContent||'')){tb[j].style.setProperty('display','none','important')}
     var lb=tb[j].querySelector('.tb');if(lb){for(var q=0;q<R.length;q++){if((lb.textContent||'').trim()===R[q][0]){lb.textContent=R[q][1];break}}
      var wds=(lb.textContent||'').trim().split(/\s+/);if(wds.length>2)lb.textContent=wds.slice(0,2).join(' ')}}
   }catch(e){}
   try{var all=document.querySelectorAll('button,a');
    for(var i=0;i<all.length;i++){var e=all[i];if(e.children.length===0&&(e.textContent||'').trim()==='الرئيسية'){e.style.setProperty('min-height','44px','important');e.style.setProperty('min-width','44px','important');window.__kdHome=1;break}}
   }catch(e){}
  }
  function kdr1(v){return (Math.round(v*10)/10)}
  function kdSysOf(u){try{return SYS.filter(function(x){return x.id===u.sys})[0]||null}catch(e){return null}}
  function kdSysPick(){
   var u=null;try{u=find(sel)}catch(e){}
   if(!u)return;
   var W=u.w,H=u.h,fams=[];
   try{SYS.forEach(function(x){if(fams.indexOf(x.fam)<0)fams.push(x.fam)})}catch(e){}
   var h='<div style="font-size:15px;font-weight:900;margin-bottom:4px">نظام القطاع</div>'+
     '<div style="font-size:11.5px;color:#6b6455;margin-bottom:8px">المقاس '+W+'×'+H+' سم · نفس معادلات حاسبة التخصيم</div>';
   fams.forEach(function(f){
     h+='<div style="font-weight:900;font-size:12.5px;margin:10px 0 3px">'+f+'</div>';
     SYS.filter(function(x){return x.fam===f}).forEach(function(x){
       var sw=evalF(x.sashW,W,H),sh=evalF(x.sashH,W,H),gw=x.glassW?evalF(x.glassW,W,H):null,gh=x.glassH?evalF(x.glassH,W,H):null;
       var on=(u.sys===x.id);
       h+='<button type="button" class="btn" data-sys="'+x.id+'" style="display:block;width:100%;text-align:right;margin:3px 0;padding:9px 10px;font-size:12.5px'+(on?';background:#f5c21b;font-weight:900':'')+'">'+x.ar+
         '<span style="display:block;font-size:10.5px;color:#6b6455;font-weight:700">ضلفة '+kdr1(sw)+'×'+kdr1(sh)+(gw?' · زجاج '+kdr1(gw)+'×'+kdr1(gh):'')+' سم</span></button>';
     });
   });
   h+='<button type="button" class="btn" data-sys="" style="display:block;width:100%;margin-top:8px;padding:9px">بدون نظام</button>';
   modal(h,[{t:'إغلاق',f:closeM}]);
   var md=document.getElementById('mdoc');if(!md)return;
   md.querySelectorAll('[data-sys]').forEach(function(b){
     b.onclick=function(){
       var v=b.getAttribute('data-sys');
       if(v){u.sys=v}else{try{delete u.sys}catch(e){}}
       try{closeM()}catch(e){}
       try{save()}catch(e){}try{refresh()}catch(e){}
       try{toast(v?'اتحدد النظام':'اتشال النظام',1800)}catch(e){}
       kdSysBtn();
     };
   });
  }
  function kdSysBtn(){
   var u=null;try{u=find(sel)}catch(e){return}
   var r2=document.getElementById('utbRow2');
   var old=document.getElementById('kdSysB');
   var need=!!(u&&(u.kind==='window'||u.kind==='door'));
   if(!need){if(old)old.remove();return}
   if(!r2)return;
   if(old){var bb=old.querySelector('b');if(bb){var sy=kdSysOf(u);bb.textContent=sy?('النظام: '+sy.ar.slice(0,14)):'نظام القطاع'}return}
   var b=document.createElement('button');b.className='ub';b.type='button';b.id='kdSysB';
   b.innerHTML='<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h16"/></svg><b>نظام القطاع</b>';
   b.onclick=function(e){try{e.preventDefault();e.stopPropagation()}catch(_){}kdSysPick()};
   r2.appendChild(b);
  }
  try{var _kdParts=parts;parts=function(u){var out=_kdParts(u);
   try{var sy=u&&u.sys?kdSysOf(u):null;
    if(sy&&(u.kind==='window'||u.kind==='door')){
     var sw=evalF(sy.sashW,u.w,u.h),sh=evalF(sy.sashH,u.w,u.h);
     if(isFinite(sw)&&isFinite(sh))out.push(['pDoor',Math.round(sw*10),Math.round(sh*10),sy.n||1]);
     if(sy.glassW&&sy.glassH){var gw=evalF(sy.glassW,u.w,u.h),gh=evalF(sy.glassH,u.w,u.h);
      if(isFinite(gw)&&isFinite(gh))out.push(['pGlass',Math.round(gw*10),Math.round(gh*10),sy.n||1])}
    }}catch(e){}
   return out}}catch(e){}
  function kdTick(){ if(busy)return; busy=true; try{kdBadges();kdCounts()}catch(e){} busy=false; kdPanelSync(); kdHomeFix(); kdChipClick(); kdSysBtn(); }
  var _rd=null; try{_rd=renderDock}catch(e){}
  if(_rd){renderDock=function(){var r=_rd.apply(this,arguments);setTimeout(kdTick,80);return r}}
  try{new MutationObserver(function(){if(busy)return;clearTimeout(window.__kdT);window.__kdT=setTimeout(kdTick,220)}).observe(document.body,{attributes:true,attributeFilter:['class'],childList:true,subtree:true})}catch(e){}
  try{setInterval(kdTick,500)}catch(e){}
  setTimeout(kdTick,900);setTimeout(kdTick,2200);
  var _si=null; try{_si=saveImg}catch(e){}
  if(_si){ saveImg=async function(k){
    if(!S.units.length){toast(t('empty'));return}
    var b=k==='3d'?await img3d():await imgPlan(); if(!b)return;
    var d=new Date(),p2=function(x){return (x<10?'0':'')+x};
    var nm=(k==='3d'?'kitchen-3d-':'kitchen-plan-')+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'-'+p2(d.getHours())+p2(d.getMinutes())+'.png';
    try{dlBlob(b,nm)}catch(e){}
    var url=''; try{url=URL.createObjectURL(b)}catch(e){}
    try{
      modal(head('الصورة اتحفظت')+'<div style="font-size:13px;line-height:1.9;text-align:right">اسم الملف: <b dir="ltr" style="display:inline-block">'+nm+'</b><br>المكان: مجلد التنزيلات في الجهاز.<br>لو مش لاقيها، نزّلها تاني من الزرار اللي تحت.</div>'+
        (url?'<a href="'+url+'" download="'+nm+'" style="display:block;margin-top:10px;text-align:center;background:#f5c21b;color:#15130f;font-weight:900;padding:12px;border-radius:12px;text-decoration:none">نزّل الصورة تاني</a>':''),
        [{t:'تم',f:function(){try{closeM()}catch(e){}}}]);
    }catch(e){ toast('اتحفظ: '+nm,3500) }
  }}
  var _au=null; try{_au=addUnit}catch(e){}
  if(_au){ addUnit=function(def,wallPref){
    var r=_au.apply(this,arguments);
    try{ if(window.innerWidth<720) setTimeout(function(){try{ if(document.body.classList.contains('panel-open')) setPanel(false) }catch(e){}},260) }catch(e){}
    return r;
  }}
 }catch(e){ try{console.warn('polish',e)}catch(_){} }
})();

/* استكمال التصميم السابق + تحذير الخروج (أيمن ١١ ديسمبر) */
try{
 if(!window.__kdResumeDone){
  window.__kdResumeDone=1;
 function kdProvChip(){try{
 var on=(S.units||[]).some(function(u){return u.k==='ap_heater'||u.vent});
 var el=document.getElementById('kdprov');
 if(!on){if(el)el.remove();return}
 if(!el){el=document.createElement('div');el.id='kdprov';
  el.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:96;background:#fff4d6;border:1px solid #e0b32a;color:#7a5b00;font:800 11px Tahoma,Arial;padding:6px 12px;border-radius:999px;box-shadow:0 4px 14px #0002;pointer-events:none;text-align:center;max-width:92vw;line-height:1.5';
  el.textContent='وحدة السخان مبدئية — مش للتصنيع';
  document.body.appendChild(el)}
}catch(_){}}
try{setInterval(kdProvChip,1200);kdProvChip()}catch(_){}
 window.addEventListener('beforeunload',function(e){try{if((S.units||[]).length){e.preventDefault();e.returnValue='';return ''}}catch(err){}});
  setTimeout(function(){try{
    if(location.hash)return;
    if(sessionStorage.getItem('kdResume'))return;
    var raw=null;try{raw=localStorage.getItem('kd1')}catch(e){}
    if(!raw)return;
    var j=null;try{j=JSON.parse(raw)}catch(e){}
    if(!j||!j.units||!j.units.length)return;
    if(document.getElementById('kdResumeBar'))return;
    var d=document.createElement('div');d.id='kdResumeBar';
    d.style.cssText='position:fixed;z-index:99998;left:50%;transform:translateX(-50%);bottom:152px;background:#fffdf6;border:1px solid #e2dccb;border-radius:16px;padding:8px 10px;box-shadow:0 10px 26px rgba(0,0,0,.2);font-family:Cairo,system-ui,sans-serif;font-weight:800;font-size:12px;display:flex;gap:6px;align-items:center;justify-content:center;direction:rtl;white-space:nowrap;box-sizing:border-box;width:calc(100vw - 20px);max-width:340px';
    var sp=document.createElement('span');sp.textContent='تحب تكمل التصميم اللي فات؟';sp.style.color='#151310';sp.style.whiteSpace='nowrap';sp.style.flex='0 1 auto';sp.style.fontSize='12px';
    var by=document.createElement('button');by.type='button';by.textContent='كمّل';by.style.cssText='border:0;border-radius:10px;background:#f5c21b;color:#151310;font-weight:900;padding:8px 12px;font-size:13px';
    var bn=document.createElement('button');bn.type='button';bn.textContent='ابدأ جديد';bn.style.cssText='border:1px solid #d9d2c0;border-radius:10px;background:#fff;color:#151310;font-weight:800;padding:8px 12px;font-size:13px';
    by.onclick=function(){try{sessionStorage.setItem('kdResume','1')}catch(e){};d.remove()};
    bn.onclick=function(){try{localStorage.removeItem('kd1');sessionStorage.setItem('kdResume','1')}catch(e){};location.reload()};
    d.appendChild(sp);d.appendChild(by);d.appendChild(bn);document.body.appendChild(d);
  }catch(e){}},2600);
 }
}catch(e){}

/* ================= قائمة العناصر الجانبية (أيمن ١١:٤٦) ================= */
(function(){
try{
 var KDN={fridge:'تلاجة',drawer:'وحدة سفلية بأدراج',sink:'وحدة حوض',base:'وحدة سفلية',corner:'وحدة ركنية',wall:'وحدة علوية',micro:'نيش ميكروويف',island:'جزيرة',appliance:'جهاز'};
 var APN={ap_cooker:'بوتاجاز',ap_washer:'غسالة',ap_base:'قاعدة جهاز',ap_hoodflat:'شفاط',ap_heater:'سخان',ap_micro:'ميكروويف',ap_fridge:'تلاجة',ap_hood:'شفاط'};
 function nm(u){return (u.kind==='appliance')?(APN[u.k]||'جهاز'):(KDN[u.kind]||'وحدة');}
 function dim(u){return Math.round(u.w)+'×'+Math.round(u.h)+' سم';}
 function cur(){try{return (typeof sel==='undefined')?0:sel}catch(e){return 0}}
 function sig(){try{return S.units.length+'|'+String(cur())+'|'+S.units.map(function(u){return u.id+':'+u.kind+':'+u.w+':'+u.h}).join(',')+'|'+((S.win&&S.win.w)||0)}catch(e){return 'x'}}
 function mk(){
  if(document.getElementById('kdEL'))return;
  var css='#kdELbtn{position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 56px);z-index:2147481500}'
   +'#kdELbtn button{width:38px;height:38px;border-radius:50%;border:1px solid #3a3a2a;background:#15130fdd;color:#f5c21b;font-size:15px;font-weight:800;font-family:Tahoma;box-shadow:0 6px 18px #0005}'
   +'#kdEL{position:fixed;top:0;bottom:0;left:0;width:46%;max-width:330px;min-width:210px;background:#12120cf2;border-right:1px solid #2e2e22;z-index:2147481600;display:none;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif}'
   +'#kdEL.on{display:flex}'
   +'#kdELh{display:flex;align-items:center;justify-content:space-between;padding:12px 12px 8px;color:#f5c21b;font-weight:800;font-size:14px;border-bottom:1px solid #2e2e22}'
   +'#kdELh span{font-size:11px;color:#9a9a86;font-weight:600}'
   +'#kdELx{background:none;border:0;color:#f5c21b;font-size:20px;line-height:1;padding:0 4px}'
   +'#kdELbody{overflow:auto;padding:6px 8px 26px}'
   +'.kdsec{color:#8f8f7c;font-size:11px;font-weight:700;margin:10px 4px 4px}'
   +'.kdelr{display:flex;align-items:center;gap:8px;padding:9px 8px;border-radius:9px;color:#f2f0e8;font-size:13px;border:1px solid transparent}'
   +'.kdelr b{min-width:26px;height:22px;border-radius:6px;background:#2a2a20;color:#f5c21b;font-size:11px;display:flex;align-items:center;justify-content:center;font-weight:800}'
   +'.kdelr .kdt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}'
   +'.kdelr .kdn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}'
   +'.kdelr .kds{font-size:10.5px;color:#9a9a86;font-family:monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
   +'.kdelr.on{background:#f5c21b22;border-color:#f5c21b}'
   +'.kdelr.on b{background:#f5c21b;color:#12120c}'
   +'.kdelr.on .kds{color:#f5c21b}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var b=document.createElement('div');b.id='kdELbtn';
  b.innerHTML='<button id="kdELopen" aria-label="قائمة العناصر">☰</button>';
  var p=document.createElement('div');p.id='kdEL';
  p.innerHTML='<div id="kdELh"><div>العناصر <span id="kdELn"></span></div><button id="kdELx" aria-label="إغلاق">×</button></div><div id="kdELbody"></div>';
  document.body.appendChild(b);document.body.appendChild(p);
  document.getElementById('kdELopen').onclick=function(){p.classList.add('on');draw(true)};
  document.getElementById('kdELx').onclick=function(){p.classList.remove('on')};
  p.addEventListener('click',function(e){
   var r=e.target.closest?e.target.closest('.kdelr'):null;if(!r)return;
   var id=r.getAttribute('data-id');
   if(id==='marble'){try{orb.tx=S.room.w*0.005;orb.ty=1.02;orb.tz=S.room.d*0.005;orb.r=2.6;cam3();render3()}catch(_){}try{render2()}catch(_){}try{toast?toast('الرخام: التاب هيتضاف في المرحلة الجاية'):0}catch(_){};return}
   var u=null;try{u=find(id)}catch(_){}
   if(!u)try{u=S.units.filter(function(x){return String(x.id)===String(id)})[0]}catch(_){}
   if(!u)return;
   try{window.__openProps(id)}catch(_){}
   try{orb.tx=u.x*0.01;orb.ty=((u.e||0)+u.h/2)*0.01;orb.tz=u.y*0.01;orb.r=2.8;cam3();render3()}catch(_){}
   try{render2()}catch(_){}
   draw(true);
  });
 }
 function draw(force){
  var p=document.getElementById('kdEL');if(!p)return;
  if(!p.classList.contains('on')&&!force)return;
  var sg=sig();if(!force&&p.getAttribute('data-sig')===sg)return;p.setAttribute('data-sig',sg);
  var body=document.getElementById('kdELbody');if(!body)return;
  var cs=String(cur());
  function row(id,name,code,sub){return '<div class="kdelr'+(cs===String(id)?' on':'')+'" data-id="'+id+'"><b>'+id+'</b><div class="kdt"><span class="kdn">'+name+'</span><span class="kds" dir="ltr">'+(code||'')+(sub?(' · '+sub):'')+'</span></div></div>'}
  var h='';
  var apps=S.units.filter(function(u){return u.kind==='appliance'||u.kind==='fridge'||u.kind==='micro'});
  var lows=S.units.filter(function(u){return ['base','drawer','sink','corner'].indexOf(u.kind)>=0});
  var ups=S.units.filter(function(u){return u.kind==='wall'});
  if(apps.length){h+='<div class="kdsec">أجهزة</div>';apps.forEach(function(u){h+=row(u.id,nm(u),u.k,dim(u))})}
  if(lows.length){h+='<div class="kdsec">وحدات سفلية</div>';lows.forEach(function(u){h+=row(u.id,nm(u),u.k,dim(u))})}
  if(ups.length){h+='<div class="kdsec">وحدات علوية</div>';ups.forEach(function(u){h+=row(u.id,nm(u),u.k,dim(u))})}
  h+='<div class="kdsec">أسطح</div>'+row('marble','رخام · سطح '+Math.round(S.room.w)+' سم','LTOP','١٠٠ سم');
  if(S.win&&S.win.w)h+='<div class="kdsec">فتحات</div>'+row('win','شباك','win',Math.round(S.win.w)+' سم');
  body.innerHTML=h;
  var n=document.getElementById('kdELn');if(n)n.textContent='('+S.units.length+' وحدة)';
 }
 window.__kdList=function(){draw(true);return 1};
 mk();setInterval(function(){try{draw(false)}catch(e){}},900);
}catch(e){try{console.warn('kdEL',e)}catch(_){}}
})();

/* ================= تاب الرخام (أيمن ١٢ ديسمبر) ================= */
(function(){
try{
 function M(){var d=S.marble;
  if(!d||typeof d!=='object'){d={};S.marble=d}
  if(!(+d.h>0))d.h=100;if(!(+d.t>0))d.t=5;
  if(d.shape!=='I')d.shape='L';
  if(!(+d.segs>0))d.segs=1;
  if(!Array.isArray(d.holes))d.holes=[];
  return d}
 function apply(){try{save()}catch(_){}try{build3()}catch(_){}try{render3()}catch(_){}try{render2()}catch(_){}}
 var PAL=['#FAF8F3','#EFEDE6','#E8E4DA','#D9D2C4','#B9B2A4','#2B2F33'];
 function mk(){
  if(document.getElementById('kdMB'))return;
  var css=''
   +'#kdMBbtn{position:fixed;left:8px;top:calc(env(safe-area-inset-top) + 100px);z-index:2147481500}'
   +'#kdMBbtn button{height:38px;padding:0 10px;border-radius:19px;border:1px solid #3a3a2a;background:#15130fdd;color:#f5c21b;font-size:12px;font-weight:800;font-family:Tahoma;box-shadow:0 6px 18px #0005}'
   +'#kdMB{position:fixed;left:0;right:0;bottom:0;max-height:78%;background:#12120cf7;border-top:1px solid #2e2e22;border-radius:16px 16px 0 0;z-index:2147481700;display:none;flex-direction:column;direction:rtl;font-family:Tahoma,Arial,sans-serif}'
   +'#kdMB.on{display:flex}'
   +'#kdMBh{display:flex;align-items:center;justify-content:space-between;padding:12px 14px 8px;color:#f5c21b;font-weight:800;font-size:14px;border-bottom:1px solid #2e2e22}'
   +'#kdMBx{background:none;border:0;color:#f5c21b;font-size:20px;line-height:1}'
   +'#kdMBbody{overflow:auto;padding:8px 14px 26px}'
   +'#kdMB .msec{color:#8f8f7c;font-size:11.5px;font-weight:700;margin:12px 0 5px}'
   +'#kdMB .mrow{display:flex;gap:8px;flex-wrap:wrap}'
   +'#kdMB .msh{flex:1;min-width:90px;padding:10px 8px;border-radius:10px;border:1px solid #3a3a2a;background:#1b1b14;color:#f2f0e8;font-family:Tahoma;font-size:13px}'
   +'#kdMB .msh.on{background:#f5c21b;color:#12120c;border-color:#f5c21b;font-weight:800}'
   +'#kdMB input[type=number]{width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #3a3a2a;background:#1b1b14;color:#fff;font-family:Tahoma;font-size:15px;text-align:center}'
   +'#kdMB .m4{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
   +'#kdMB .m4 label{font-size:10.5px;color:#9a9a86;display:block;margin-bottom:3px}'
   +'#kdMBcols{display:flex;gap:8px;flex-wrap:wrap}'
   +'#kdMBcols i{width:34px;height:34px;border-radius:9px;border:2px solid #3a3a2a;display:block}'
   +'#kdMBcols i.on{border-color:#f5c21b}'
   +'#kdMBadd{width:100%;margin-top:8px;padding:11px;border-radius:10px;border:1px dashed #f5c21b;background:#f5c21b1a;color:#f5c21b;font-family:Tahoma;font-size:13px;font-weight:800}'
   +'#kdMBholes{margin-top:8px}'
   +'#kdMBholes .mh{display:flex;align-items:center;justify-content:space-between;background:#1b1b14;border:1px solid #2e2e22;border-radius:9px;padding:8px 10px;margin-bottom:6px;color:#f2f0e8;font-size:12px}'
   +'#kdMBholes .mh b{color:#f5c21b}'
   +'#kdMBholes .mh button{background:none;border:0;color:#e07a5f;font-size:12px;font-family:Tahoma}'
   +'#kdMB .mnote{font-size:10.5px;color:#8f8f7c;margin-top:6px;line-height:1.6}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var b=document.createElement('div');b.id='kdMBbtn';b.innerHTML='<button id="kdMBopen">الرخام</button>';
  var p=document.createElement('div');p.id='kdMB';
  p.innerHTML=''
   +'<div id="kdMBh"><div>الرخام</div><button id="kdMBx">×</button></div>'
   +'<div id="kdMBbody">'
   +'<div class="msec">شكل المسطح</div>'
   +'<div class="mrow"><button class="msh" data-shape="L">L (زاوية)</button><button class="msh" data-shape="I">مستقيم</button></div>'
   +'<div class="msec">الارتفاع من الأرض (سم)</div><input id="kdMBh_in" type="number" inputmode="numeric" value="100">'
   +'<div class="msec">السمك (سم)</div><input id="kdMBt_in" type="number" inputmode="numeric" value="5">'
   +'<div class="msec">عدد القطع (الوصلات)</div><input id="kdMBseg_in" type="number" inputmode="numeric" value="1">'
   +'<div class="msec">اللون</div><div id="kdMBcols"></div>'
   +'<div class="msec">تفتيح في الرخام</div>'
   +'<div class="m4"><div><label>العرض سم</label><input id="kdMBhw" type="number" inputmode="numeric" value="45"></div>'
   +'<div><label>العمق سم</label><input id="kdMBhd" type="number" inputmode="numeric" value="45"></div>'
   +'<div><label>من الركن سم</label><input id="kdMBhx" type="number" inputmode="numeric" value="150"></div>'
   +'<div><label>من الحيط سم</label><input id="kdMBhz" type="number" inputmode="numeric" value="126"></div></div>'
   +'<button id="kdMBadd">+ أضف فتحة</button>'
   +'<div id="kdMBholes"></div>'
   +'<div class="mnote">الفتحة بتتقاس بالسنتيمتر: من الركن على طول الحيط، ومن الحيط الخلفي.</div>'
   +'</div>';
  document.body.appendChild(b);document.body.appendChild(p);
  document.getElementById('kdMBopen').onclick=function(){p.classList.add('on');fill()};
  document.getElementById('kdMBx').onclick=function(){p.classList.remove('on')};
  ['kdMBh_in','kdMBt_in','kdMBseg_in'].forEach(function(id){
   document.getElementById(id).addEventListener('change',function(){
    var d=M();
    if(id==='kdMBh_in')d.h=Math.max(60,Math.min(130,+this.value||100));
    if(id==='kdMBt_in')d.t=Math.max(2,Math.min(12,+this.value||5));
    if(id==='kdMBseg_in')d.segs=Math.max(1,Math.min(9,Math.round(+this.value||1)));
    apply();fill();
   });
  });
  p.querySelectorAll('.msh').forEach(function(btn){
   btn.onclick=function(){var d=M();d.shape=this.getAttribute('data-shape');apply();fill()};
  });
  document.getElementById('kdMBadd').onclick=function(){
   var d=M();
   var w=+document.getElementById('kdMBhw').value||45;
   var dd=+document.getElementById('kdMBhd').value||45;
   var x=+document.getElementById('kdMBhx').value||150;
   var z=+document.getElementById('kdMBhz').value||126;
   d.holes.push({w:w,d:dd,x:x,z:z});apply();fill();
  };
 }
 function fill(){
  var p=document.getElementById('kdMB');if(!p||!p.classList.contains('on'))return;
  var d=M();
  document.getElementById('kdMBh_in').value=d.h;
  document.getElementById('kdMBt_in').value=d.t;
  document.getElementById('kdMBseg_in').value=d.segs;
  p.querySelectorAll('.msh').forEach(function(btn){btn.classList.toggle('on',btn.getAttribute('data-shape')===d.shape)});
  var cc=document.getElementById('kdMBcols');
  cc.innerHTML=PAL.map(function(c){return '<i data-c="'+c+'" style="background:'+c+'" class="'+(String(S.counter).toUpperCase()===c.toUpperCase()?'on':'')+'"></i>'}).join('');
  cc.querySelectorAll('i').forEach(function(el){el.onclick=function(){S.counter=this.getAttribute('data-c');apply();fill()}});
  var hl=document.getElementById('kdMBholes');
  hl.innerHTML=d.holes.length?d.holes.map(function(h,i){
   return '<div class="mh"><span>فتحة <b>'+h.w+'×'+h.d+'</b> سم · من الركن '+h.x+' · من الحيط '+h.z+'</span><button data-i="'+i+'">حذف</button></div>'}).join(''):'<div class="mnote">مفيش فتحات مضافة.</div>';
  hl.querySelectorAll('button').forEach(function(el){el.onclick=function(){var dd=M();dd.holes.splice(+this.getAttribute('data-i'),1);apply();fill()}});
 }
 window.__marbleTab=function(){var p=document.getElementById('kdMB');if(!p)return 'no';p.classList.add('on');fill();return M()};
 window.__marbleSet=function(o){var d=M();for(var k in o)d[k]=o[k];apply();fill();return d};
 mk();
}catch(e){try{console.warn('kdMB',e)}catch(_){}}
})();

/* ============ فتح التصميم من لينك قصير (أيمن ١٢ ديسمبر) ============ */
(function(){
try{
 var KD_SAMPLE={"win":{"wall":"C","pos":99,"w":50},"room":{"w":303,"d":154,"h":265},"units":[{"k":"fr70","kind":"fridge","w":70,"d":60,"h":185,"cat":"tall","col":null,"x":268,"y":119,"rot":180,"id":1,"hid":0,"e":0},{"k":"dr30","kind":"drawer","w":30,"d":55,"h":95,"drawers":3,"cat":"base","col":null,"x":218,"y":126.5,"rot":180,"id":2,"hid":0,"e":0},{"k":"ap_washer","kind":"appliance","w":60,"d":60,"h":85,"cat":"app","col":null,"x":173,"y":124,"rot":180,"id":3,"hid":0,"e":0},{"k":"sk50","kind":"sink","w":50,"d":55,"h":95,"doors":2,"cat":"base","col":null,"x":118,"y":126.5,"rot":180,"id":4,"hid":0,"e":0},{"k":"b28","kind":"base","w":28,"d":55,"h":95,"doors":1,"cat":"base","col":null,"x":79,"y":126.5,"rot":180,"id":5,"hid":0,"e":0},{"k":"cnr65","kind":"corner","w":65,"d":55,"h":95,"doors":1,"cat":"base","col":null,"x":32.5,"y":126.5,"rot":180,"id":6,"hid":0,"e":0},{"k":"b34","kind":"base","w":34,"d":55,"h":95,"doors":1,"cat":"base","col":null,"x":27.5,"y":82,"rot":90,"id":7,"hid":0,"e":0},{"k":"ap_cooker","kind":"appliance","w":60,"d":60,"h":93,"cat":"app","col":null,"x":30,"y":35,"rot":90,"id":8,"hid":0,"e":7},{"k":"w25a","kind":"wall","w":25,"d":35,"h":70,"e":160,"doors":1,"cat":"wall","col":null,"x":152.5,"y":136.5,"rot":180,"id":10,"hid":0},{"k":"w70","kind":"wall","w":70,"d":35,"h":70,"e":160,"doors":1,"cat":"wall","col":null,"x":105,"y":136.5,"rot":180,"id":11,"hid":0,"glass":true,"openUp":true,"racks":true},{"k":"w25b","kind":"wall","w":25,"d":35,"h":70,"e":160,"doors":1,"cat":"wall","col":null,"x":57.5,"y":136.5,"rot":180,"id":12,"hid":0},{"k":"frTop","kind":"wall","w":70,"d":55,"h":45,"e":185,"doors":2,"cat":"wall","col":null,"x":268,"y":126.5,"rot":180,"id":13,"hid":0},{"k":"wall","kind":"wall","w":50,"d":30,"h":70,"cat":"app","col":null,"x":27.5,"y":139,"rot":180,"id":41,"hid":0,"e":160,"doors":1,"vent":1},{"k":"wg303","kind":"wall","w":303,"d":55,"h":30,"e":230,"cat":"wall","col":null,"x":151.5,"y":126.5,"rot":180,"id":14,"hid":0,"doors":2,"glass":true},{"k":"ap_hoodflat","kind":"appliance","w":30,"d":3,"h":30,"cat":"app","col":null,"x":1.5,"y":35,"rot":90,"id":42,"hid":0,"e":220},{"k":"ap_heater","kind":"appliance","w":40,"d":25,"h":60,"e":165,"x":27.5,"y":139,"rot":180,"cat":"app","col":null,"id":43,"hid":0},{"k":"ap_micro","kind":"appliance","w":49,"d":41,"h":29,"e":165.5,"x":199,"y":133.5,"rot":180,"cat":"app","col":null,"id":44,"hid":0},{"k":"ap_base","kind":"appliance","w":60,"d":57,"h":7,"e":0,"x":30,"y":36.5,"rot":90,"cat":"app","col":"#2b2f33","id":45,"hid":0},{"k":"mw57","kind":"micro","w":68,"d":55,"h":70,"e":160,"doors":0,"cat":"wall","col":null,"x":199,"y":126.5,"rot":180,"id":46,"hid":0}],"mag":1,"front":"#FAF8F3","counter":"#E8E4DA","floor":"#B98B58","handle":"none","light":"day","led":true,"cont":true,"real":false,"nid":47,"iso":0,"mk":null,"cCol":"#F6F3EC","nCol":"#F0ECE2","fCol":"#FAF8F3","pCol":"#F2EEE5","sCol":"#F5F1E9"};
 function applyDesign(obj){
  try{
   if(!obj||!obj.units||!obj.units.length)return false;
   Object.keys(S).forEach(function(k){try{delete S[k]}catch(e){}});
   Object.assign(S,obj);
   try{sessionStorage.setItem('kdResume','1')}catch(_){}
   var rb=document.getElementById('kdResumeBar');if(rb)rb.remove();
   try{build3()}catch(_){}
   try{frame3()}catch(_){}
   try{render3()}catch(_){}
   try{render2()}catch(_){}
   try{window.__kdList&&window.__kdList()}catch(_){}
   return true;
  }catch(e){return false}
 }
 function openKitchen(){
  try{
   var svc=document.getElementById('svc');
   if(!svc)return false;
   var cs=getComputedStyle(svc);
   if(cs.display==='none'||cs.visibility==='hidden')return false;
   var b=svc.querySelector('[data-svc="kitchen"]')||svc.querySelector('[data-go="kitchen"]')||svc.querySelector('#kitchen');
   if(!b)return false;
   b.click();return true;
  }catch(e){return false}
 }
 function go(){
  try{
   if(/#[dc]=/.test(location.hash))return;
   var qs=new URLSearchParams(location.search);
   var id=qs.get('id')||'';
   var mi=/#i=([A-Za-z0-9_\-]+)/.exec(location.hash);
   if(!id&&mi)id=mi[1];
   var opened=openKitchen();
   var wait=opened?1700:0;
   var apply=function(obj){
    setTimeout(function(){
     if(!applyDesign(obj)){var o2=openKitchen();if(o2)setTimeout(function(){applyDesign(obj)},1400)}
    },wait);
   };
   if(!id){apply(KD_SAMPLE);return}
   var cands=['./'+id+'.json','./1-'+id+'.json','./2-'+id+'.json','./3-'+id+'.json','./designs/'+id+'.json','./designs/1-'+id+'.json'];
   var i=0;
   (function nx(){
    if(i>=cands.length){apply(KD_SAMPLE);return}
    var u=cands[i++];
    fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!applyDesign(j))throw 0}).catch(nx);
   })();
  }catch(e){}
 }
 setTimeout(go,900);
 window.__designJSON=function(){return JSON.stringify(S)};
}catch(e){try{console.warn('kdShort',e)}catch(_){}}
})();
