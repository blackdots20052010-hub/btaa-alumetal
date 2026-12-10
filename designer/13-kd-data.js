/* kd-data.js - build 76 catalog data, loaded as a separate file */
const CATL=[
 {k:'b40',nm:'n_b',c:'base',kind:'base',w:40,d:60,h:85,doors:1},{k:'b60',nm:'n_b',c:'base',kind:'base',w:60,d:60,h:85,doors:1},
 {k:'b80',nm:'n_b',c:'base',kind:'base',w:80,d:60,h:85,doors:2},{k:'b100',nm:'n_b',c:'base',kind:'base',w:100,d:60,h:85,doors:2},
 {k:'dr60',nm:'n_dr',c:'base',kind:'drawer',w:60,d:60,h:85,drawers:3},{k:'dr80',nm:'n_dr',c:'base',kind:'drawer',w:80,d:60,h:85,drawers:3},
 {k:'sk80',nm:'n_sk',c:'base',kind:'sink',w:80,d:60,h:85,doors:2},{k:'sk120',nm:'n_sk',c:'base',kind:'sink',w:120,d:60,h:85,doors:2},
 {k:'hb60',nm:'n_hb',c:'base',kind:'hob',w:60,d:60,h:85,doors:1},{k:'hb90',nm:'n_hb',c:'base',kind:'hob',w:90,d:60,h:85,doors:2},
 {k:'w30',nm:'n_w',c:'wall',kind:'wall',w:30,d:32,h:70,e:140,doors:1},{k:'w40',nm:'n_w',c:'wall',kind:'wall',w:40,d:32,h:70,e:140,doors:1},
 {k:'w60',nm:'n_w',c:'wall',kind:'wall',w:60,d:32,h:70,e:140,doors:1},{k:'w80',nm:'n_w',c:'wall',kind:'wall',w:80,d:32,h:70,e:140,doors:2},
 {k:'w90',nm:'n_w',c:'wall',kind:'wall',w:90,d:32,h:70,e:140,doors:2},{k:'wg60',nm:'n_wg',c:'wall',kind:'wall',w:60,d:32,h:70,e:140,doors:1,glass:1},
 {k:'hd60',nm:'n_hd',c:'wall',kind:'hood',w:60,d:50,h:20,e:150},{k:'hd90',nm:'n_hd',c:'wall',kind:'hood',w:90,d:50,h:20,e:150},
 {k:'t40',nm:'n_t',c:'tall',kind:'tall',w:40,d:60,h:210,doors:1},{k:'t60',nm:'n_t',c:'tall',kind:'tall',w:60,d:60,h:210,doors:1},
 {k:'ov60',nm:'n_ov',c:'tall',kind:'oven',w:60,d:60,h:210},
 {k:'fr70',nm:'n_fr',c:'tall',kind:'fridge',w:70,d:70,h:180},{k:'fr90',nm:'n_fr2',c:'tall',kind:'fridge',w:90,d:75,h:180,two:1},
 {k:'is120',nm:'n_is',c:'tall',kind:'island',w:120,d:70,h:90,doors:2},{k:'is180',nm:'n_is',c:'tall',kind:'island',w:180,d:90,h:90,doors:4},
 {k:'sh80',nm:'n_sh',c:'acc',kind:'shelf',w:80,d:25,h:4,e:150},{k:'sh100',nm:'n_sh',c:'acc',kind:'shelf',w:100,d:25,h:4,e:150},
 {k:'wn120',nm:'n_win',c:'al',kind:'window',w:120,d:10,h:120,e:90,panes:2},{k:'wn180',nm:'n_win',c:'al',kind:'window',w:180,d:10,h:120,e:90,panes:3},
 {k:'wc60',nm:'n_win1',c:'al',kind:'window',w:60,d:10,h:120,e:90,panes:1},{k:'dr90',nm:'n_dor',c:'al',kind:'door',w:90,d:10,h:210,e:0,panes:1},
 {k:'bal',nm:'n_bal',c:'al',kind:'door',w:180,d:10,h:220,e:0,panes:2}];
const FR=[['#F2EDE2','f_cream'],['#FFFFFF','f_white'],['#D9D4C7','f_beige'],['#9C9A94','f_grey'],['#3B3B3B','f_char'],['#1E1E1E','f_black'],['#8B5A3C','f_walnut'],['#C69C6D','f_oak'],['#6E7F5A','f_olive'],['#2F4B6E','f_blue'],['#9C2F2F','f_red'],['#CDBB9A','f_sand'],['#CFCBC4','f_lgrey']];
const CT=[['#2E2E2E','c_gran'],['#F1EFEA','c_stone'],['#E8E4DA','c_marble'],['#8F8B84','c_grey'],['#6B4A33','c_wood'],['#C9C3B3','c_beige']];
const FIN=[['#C8CBCE','فضي أنودايز','Anodised silver'],['#D8C9A8','شامبانيا','Champagne'],['#8A6A4F','برونزي','Bronze'],['#2A2A2A','أسود','Black'],['#F4F1EA','RAL 9016','RAL 9016'],['#EAEAE6','RAL 9010','RAL 9010'],['#0E0E0E','RAL 9005','RAL 9005'],['#3A4248','RAL 7016','RAL 7016'],['#C5C7C4','RAL 7035','RAL 7035'],['#6A4A34','RAL 8017','RAL 8017'],['#D9C7A7','بيج','Beige'],['#8B5A3C','خشب','Wood grain']];
const FL=[['#B98B58','fl_oak'],['#6B4A33','fl_dark'],['#A9A59B','fl_grey']];
const MKP=[
 {id:'k25e',ar:'قطاع مطبخ مصري 25×25',cw:25,cd:25,wall:0.7,src:'بن صبري 2023: جسم 25×25×0.7 مم'},
 {id:'k25s',ar:'قطاع مطبخ سعودي 25×25',cw:25,cd:25,wall:0.4,src:'بن صبري 2023: جسم 25×25×0.4 مم'},
 {id:'k40',ar:'قطاع تقيل 40×40',cw:40,cd:40,wall:1.2,src:'مقاس شائع في السوق المصري'},
 {id:'k45',ar:'قطاع خاص 45×45',cw:45,cd:45,wall:1.4,src:'مقاس شائع في السوق المصري'}
];
const MKD=[
 {id:'single',ar:'ضلفة فيبر مفرد',n:1,note:'فيبر 1.8 مم جوه القطاع'},
 {id:'double',ar:'دبل فيبر (بره وجوه)',n:2,note:'فيبر 1.8 مم من الوشين'},
 {id:'face',ar:'وش فقط (من غير فيبر)',n:0,note:'الوش بس راكب على القطاع'}
];
const MKT=[
 {id:'r1',ar:'مطبخ فيبر كامل',p:5000},
 {id:'r2',ar:'مطبخ كلادينج 2 مم دواخل فيبر',p:5800},
 {id:'r3',ar:'مطبخ كلادينج 4 مم دواخل فيبر',p:6500},
 {id:'r4',ar:'مطبخ خشمنيوم 2 مم دواخل فيبر',p:7300},
 {id:'r5',ar:'مطبخ خشمنيوم 4 مم دواخل فيبر',p:8000,ok:0},
 {id:'r6',ar:'مطبخ الفا كلادينج 2 مم دواخل فيبر',p:8000},
 {id:'r7',ar:'مطبخ الفا كلادينج 4 مم دواخل فيبر',p:9000},
 {id:'r8',ar:'مطبخ مكسيم كلادينج 2 مم دواخل فيبر',p:6500},
 {id:'r9',ar:'مطبخ مكسيم كلادينج 4 مم دواخل فيبر',p:7500}
];
const MATS=[
 {id:'fiber',ar:'فيبر',t:1.8,r:0.62,m:0.0,note:'مطفي بملمس بسيط'},
 {id:'clad2',ar:'كلادينج 2 مم',t:2,r:0.48,m:0.22,seam:1,note:'خط لحام ظاهر'},
 {id:'clad4',ar:'كلادينج 4 مم',t:4,r:0.45,m:0.25,seam:1,note:'أثقل وأصلب'},
 {id:'khash2',ar:'خشمنيوم 2 مم',t:2,r:0.5,m:0.18,note:'خشب ألومنيوم'},
 {id:'khash4',ar:'خشمنيوم 4 مم',t:4,r:0.47,m:0.2,note:'خشب ألومنيوم تقيل'},
 {id:'alsheet',ar:'شيت ألومنيوم ملون',t:2,r:0.26,m:0.68,note:'لمعة خفيفة'},
 {id:'uv',ar:'UV sheet',t:18,r:0.74,m:0.03,note:'مطفي ناعم'}
];
export {CATL,FR,CT,FIN,FL,MKP,MKD,MKT,MATS};
