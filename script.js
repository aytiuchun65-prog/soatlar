/* ==========================================================================
   JACO TIME — HOROLOGICAL LUXURY STORE & AUTONOMOUS JACO VOICE AI
   Pure ES6+ Vanilla JavaScript | 240+ Unique Watches | LocalStorage SPA
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. VERIFIED CATEGORY-MATCHED WATCH IMAGE POOLS (100% HTTPS, TESTED 200 OK)
     ------------------------------------------------------------------------ */
  const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80';

  const IMAGE_POOLS = {
  "classicLeather": [
    "https://images.pexels.com/photos/6349111/pexels-photo-6349111.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/10591429/pexels-photo-10591429.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/30094119/pexels-photo-30094119/free-photo-of-vintage-leather-strap-watches-on-display.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=700&q=80",
    "https://live.staticflickr.com/8605/15989780599_6cd9c88851_b.jpg",
    "https://live.staticflickr.com/8508/8509601477_35a04c9586_b.jpg",
    "https://live.staticflickr.com/5647/20658336661_4a2008edde_b.jpg",
    "https://live.staticflickr.com/1590/25973853670_aaa71c69f2_b.jpg",
    "https://live.staticflickr.com/2791/4253003336_26998cf001_b.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/380/507/large_smg00084276.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/374/39/large_2001_0177__0002_.jpg",
    "https://live.staticflickr.com/298/20068835576_680ea90deb_b.jpg",
    "https://live.staticflickr.com/2443/3845227620_3ecf9cc848_b.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/374/37/large_2001_0177__0001_.jpg",
    "https://live.staticflickr.com/309/19474209523_a8a615db5e_b.jpg",
    "https://live.staticflickr.com/273/19907231220_0292669048_b.jpg",
    "https://live.staticflickr.com/497/20087273132_be9bbcac25_b.jpg",
    "https://live.staticflickr.com/259/19472654164_f7ae6b0c35_b.jpg",
    "https://live.staticflickr.com/255/20095100315_692f11672b_b.jpg",
    "https://live.staticflickr.com/363/19474319893_261b005bac_b.jpg",
    "https://live.staticflickr.com/3907/14168200310_6ec4000ab1.jpg",
    "https://live.staticflickr.com/2526/3780686484_acd75aa745_b.jpg",
    "https://live.staticflickr.com/4669/38747412005_24069df29b_b.jpg",
    "https://live.staticflickr.com/4615/24775307077_6418a15500_b.jpg",
    "https://live.staticflickr.com/3194/3008395646_763008a3e2_m.jpg",
    "https://live.staticflickr.com/3086/2610768807_b0bc01ff14_b.jpg",
    "https://live.staticflickr.com/2783/4337446250_fcab2e251b_b.jpg",
    "https://live.staticflickr.com/3168/2848923086_63aee61885_b.jpg",
    "https://live.staticflickr.com/1499/25547929841_10ccee8827_b.jpg",
    "https://live.staticflickr.com/3074/2611578644_2f4b757a06_b.jpg",
    "https://live.staticflickr.com/3100/2603797133_6434407943_b.jpg",
    "https://live.staticflickr.com/3053/2848076631_e861d2d36e_b.jpg",
    "https://live.staticflickr.com/3127/2596291920_b8c5f7db58_b.jpg",
    "https://live.staticflickr.com/3056/2848926706_181c3ca682_b.jpg",
    "https://live.staticflickr.com/3230/2592260427_e2326e4752_b.jpg",
    "https://live.staticflickr.com/3260/2592257161_8dc0819abe_b.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/716/478/large_l2015_3564__0003_.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/696/583/large_l2015_3403__0002_.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/696/582/large_l2015_3403__0001_.jpg",
    "https://live.staticflickr.com/65535/54485450842_e0734c4605_b.jpg"
  ],
  "chronograph": [
    "https://images.unsplash.com/photo-1548171838-1fd4cb4ab854?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=700&q=80",
    "https://images.pexels.com/photos/33423909/pexels-photo-33423909.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/380782/pexels-photo-380782.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/16739804/pexels-photo-16739804/free-photo-of-close-up-of-a-mens-wristwatch.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://live.staticflickr.com/2596/4001093079_041e78b261_b.jpg",
    "https://live.staticflickr.com/5212/5433433662_da2a7aa4f1_b.jpg",
    "https://live.staticflickr.com/3067/3007629173_0e31c242e7_m.jpg",
    "https://live.staticflickr.com/3251/3008469318_22afae0001_m.jpg",
    "https://live.staticflickr.com/3225/3008469300_4d11abf369.jpg",
    "https://live.staticflickr.com/5013/5424986061_d64f0cfd84_b.jpg",
    "https://live.staticflickr.com/8017/7419453422_8c72765567_b.jpg",
    "https://live.staticflickr.com/5179/5452781795_c8f5dccbd5_b.jpg",
    "https://live.staticflickr.com/7161/6549075417_785f3ce3d2_b.jpg",
    "https://live.staticflickr.com/5292/5425587148_ee8b39065c_b.jpg",
    "https://live.staticflickr.com/3187/3007629083_db02ce62fb_m.jpg",
    "https://live.staticflickr.com/5536/14402355879_39fae6c090_b.jpg",
    "https://live.staticflickr.com/5067/5886489435_1698ea02d4_b.jpg",
    "https://live.staticflickr.com/3142/3008469362_59b6b94216.jpg",
    "https://live.staticflickr.com/5111/5887058382_37a7df28d8_b.jpg",
    "https://live.staticflickr.com/3135/3007629049_abb1ff19c8_m.jpg",
    "https://live.staticflickr.com/5133/5425585758_45e07aee2c_b.jpg",
    "https://live.staticflickr.com/3006/2659002848_068a0af977.jpg",
    "https://live.staticflickr.com/3216/3008469224_051a1e04b5_m.jpg",
    "https://live.staticflickr.com/5251/5424980963_350efea41e_b.jpg",
    "https://live.staticflickr.com/2931/14402298560_7903963b64_b.jpg",
    "https://live.staticflickr.com/5015/5424982163_44b9f3d278_b.jpg",
    "https://live.staticflickr.com/3156/3007628989_2d2d7617e8_m.jpg",
    "https://live.staticflickr.com/5152/5887040088_a94279a992_b.jpg",
    "https://live.staticflickr.com/3178/3008395884_bd61a8a64a.jpg",
    "https://live.staticflickr.com/3231/3008395906_309db4e131.jpg",
    "https://live.staticflickr.com/5034/8412316558_f0eec0006c_b.jpg",
    "https://live.staticflickr.com/4132/5186208673_942a7889e8_b.jpg",
    "https://live.staticflickr.com/7174/6821025733_55ccd73f26_b.jpg",
    "https://live.staticflickr.com/3880/14565895216_ac1eb77bb9_b.jpg",
    "https://live.staticflickr.com/3206/2658175297_8756c6579f.jpg",
    "https://live.staticflickr.com/3035/3007555935_7304e820bb_m.jpg",
    "https://live.staticflickr.com/7008/6712785439_01eaf45212_b.jpg",
    "https://live.staticflickr.com/2360/1769927244_67a2e0637f.jpg",
    "https://live.staticflickr.com/7064/6804319826_9d8f37ba08_b.jpg",
    "https://live.staticflickr.com/3048/3007555971_281cbf4a05.jpg",
    "https://live.staticflickr.com/8301/7994754425_0d93eed5a4_b.jpg",
    "https://live.staticflickr.com/8443/7994756902_397b92f69f_b.jpg",
    "https://live.staticflickr.com/1364/4727950051_a019bab251_b.jpg",
    "https://live.staticflickr.com/8443/7994759022_f64fce802a_b.jpg",
    "https://live.staticflickr.com/2423/3856937820_1fea44e191_b.jpg",
    "https://live.staticflickr.com/2940/14183731506_93894fea24_b.jpg",
    "https://live.staticflickr.com/2756/4311343692_5f77bfbb2e_b.jpg",
    "https://live.staticflickr.com/5285/5342029601_27d5815846_b.jpg",
    "https://live.staticflickr.com/7017/6737344271_d62e8ed8f2_b.jpg",
    "https://live.staticflickr.com/8172/7994757806_950c4f03d9_b.jpg",
    "https://live.staticflickr.com/7022/6737344873_f8dcdc523b_b.jpg",
    "https://live.staticflickr.com/3525/3890027089_2b739decea_b.jpg",
    "https://live.staticflickr.com/4088/5013939009_3b2624ac37_b.jpg",
    "https://live.staticflickr.com/8295/7994753525_fd2f58579e_b.jpg",
    "https://live.staticflickr.com/7202/6950430371_0c83ec963d_b.jpg",
    "https://live.staticflickr.com/1198/4727949799_bee88afe2b_b.jpg",
    "https://live.staticflickr.com/6070/6148569305_1a7029c787_b.jpg",
    "https://live.staticflickr.com/7201/6804319454_7cabd0fc0e_b.jpg",
    "https://live.staticflickr.com/2296/1769082447_f30607a439.jpg",
    "https://live.staticflickr.com/7088/7177342821_a2483686ed_b.jpg",
    "https://live.staticflickr.com/1287/4702267543_caa423cd58_b.jpg",
    "https://live.staticflickr.com/7159/6737343699_9571cd73cf_b.jpg",
    "https://live.staticflickr.com/7169/6737341233_c74803dd99_b.jpg",
    "https://live.staticflickr.com/7024/6737342653_21d08fd385_b.jpg",
    "https://live.staticflickr.com/7188/6804319348_203c863889_b.jpg",
    "https://live.staticflickr.com/7163/6737341839_308b9e566a_b.jpg",
    "https://live.staticflickr.com/39/81588405_d366fc243d_b.jpg",
    "https://live.staticflickr.com/2549/5757950798_d20ab937b2_b.jpg",
    "https://live.staticflickr.com/2310/1769931954_50fa42991f_b.jpg",
    "https://live.staticflickr.com/4051/4310605065_bbddc76cfd_b.jpg",
    "https://live.staticflickr.com/7123/7725826788_484d0ef9b2_b.jpg",
    "https://live.staticflickr.com/6166/6157503875_006e651b15_b.jpg",
    "https://live.staticflickr.com/7144/6737345339_8873e3a3b6_b.jpg",
    "https://live.staticflickr.com/2590/3677416298_72e8b4770d_b.jpg",
    "https://live.staticflickr.com/2790/4276164545_0c84939efa_b.jpg",
    "https://live.staticflickr.com/3130/2656209681_36743ab2c3.jpg",
    "https://live.staticflickr.com/3065/2657037928_6f7d3aa971.jpg",
    "https://live.staticflickr.com/2704/4482194986_7df9d1f8de_b.jpg",
    "https://live.staticflickr.com/4052/4328167058_8be8e4b5ae_b.jpg",
    "https://live.staticflickr.com/5051/5520411358_a7f95d375d_b.jpg",
    "https://live.staticflickr.com/2803/4327434805_63f9115097_b.jpg",
    "https://live.staticflickr.com/4020/4409343112_5e130af155_b.jpg",
    "https://live.staticflickr.com/4015/4482198298_d1ff84cb10_b.jpg",
    "https://live.staticflickr.com/7305/12419308564_70eab06347_b.jpg",
    "https://live.staticflickr.com/7847/32033437947_c49c75a8a3_b.jpg",
    "https://live.staticflickr.com/4850/32033458427_ce4ef0a881_b.jpg"
  ],
  "diverSport": [
    "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1730757679771-b53e798846cf?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",
    "https://images.pexels.com/photos/2532053/pexels-photo-2532053.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://live.staticflickr.com/2485/3677691050_2f6f71d581_b.jpg",
    "https://live.staticflickr.com/2530/3949785328_a897ff80a3_b.jpg",
    "https://live.staticflickr.com/4134/4852702508_fb2314ef53_b.jpg",
    "https://live.staticflickr.com/3338/4630994225_a223f4eeb0_b.jpg",
    "https://live.staticflickr.com/4098/4852699200_05705bb0cc_b.jpg",
    "https://live.staticflickr.com/6015/5921864690_c5fe9b999c_b.jpg",
    "https://live.staticflickr.com/65535/52102370558_b856b463f4_b.jpg",
    "https://live.staticflickr.com/3749/13653576845_f5d9fce6f1_b.jpg",
    "https://live.staticflickr.com/5285/5301886253_579f082988_b.jpg",
    "https://live.staticflickr.com/2590/3667162360_a773444fed_b.jpg",
    "https://live.staticflickr.com/3764/12262237515_0cb224eef8_b.jpg",
    "https://live.staticflickr.com/2843/11777575946_c73a8672aa_b.jpg",
    "https://live.staticflickr.com/2649/3909708617_5b2b5dc30f.jpg",
    "https://live.staticflickr.com/4045/4356626643_dbf1773598.jpg",
    "https://live.staticflickr.com/2597/3909708919_9a3f6b1c0c.jpg",
    "https://live.staticflickr.com/2762/5839404022_1529b25e7f.jpg",
    "https://live.staticflickr.com/2559/3956993576_9f6b4521d4.jpg",
    "https://live.staticflickr.com/2612/3910492434_c6eba96d68.jpg",
    "https://live.staticflickr.com/3443/3910492586_efcb54417d.jpg",
    "https://live.staticflickr.com/4032/4280478376_68a7da5bb4.jpg",
    "https://live.staticflickr.com/2675/3909708405_8239a62fe6.jpg",
    "https://live.staticflickr.com/2683/4357373636_5e2ee48faf.jpg",
    "https://live.staticflickr.com/3460/3909708215_c4e2c58576.jpg",
    "https://live.staticflickr.com/2505/4242663924_222a1f0f35.jpg",
    "https://live.staticflickr.com/3534/3956214819_b5e49f9437.jpg",
    "https://live.staticflickr.com/4019/4279733937_bed6c7fb53.jpg",
    "https://live.staticflickr.com/2505/3909708725_5d90a7d38f.jpg",
    "https://live.staticflickr.com/4011/4279725285_6b7219a931.jpg",
    "https://live.staticflickr.com/3270/3666823442_4a177e90d4.jpg",
    "https://live.staticflickr.com/883/39460867900_cc87cde3ab_b.jpg",
    "https://live.staticflickr.com/887/39460772660_8ec6f65867_b.jpg",
    "https://live.staticflickr.com/4045/4435845569_16ec4f01e5.jpg",
    "https://live.staticflickr.com/2750/4094232626_52ee7e11b2.jpg",
    "https://live.staticflickr.com/2440/3956993284_19aef3ff09.jpg",
    "https://live.staticflickr.com/4064/4356626327_08502d7679.jpg",
    "https://live.staticflickr.com/4030/4666623040_77e8581260.jpg",
    "https://live.staticflickr.com/4011/4279725169_91cd5eb9a3.jpg",
    "https://live.staticflickr.com/2483/3910492126_6e903a038d.jpg",
    "https://live.staticflickr.com/2730/4241891145_546164c79f.jpg",
    "https://live.staticflickr.com/2571/3909708311_94397fd864.jpg",
    "https://live.staticflickr.com/4056/4280478254_531be3c6cd.jpg",
    "https://live.staticflickr.com/3599/3666823688_765855cc3c.jpg",
    "https://live.staticflickr.com/3458/4563673497_bb46fc99f4.jpg",
    "https://live.staticflickr.com/4018/4665999515_3358b95b2a.jpg",
    "https://live.staticflickr.com/4020/4666622944_5ecea9a01b.jpg",
    "https://live.staticflickr.com/3451/3727309011_f6233880cb.jpg",
    "https://live.staticflickr.com/4038/4279724739_79d0f30276.jpg",
    "https://live.staticflickr.com/2699/4279724921_4e584f2e63.jpg",
    "https://live.staticflickr.com/4072/4279725023_6fae88c747.jpg",
    "https://live.staticflickr.com/4006/4436618998_58ccf78e52.jpg",
    "https://live.staticflickr.com/3300/4564304464_f996f6e572.jpg",
    "https://live.staticflickr.com/3375/3666824182_87dbfd9432.jpg",
    "https://live.staticflickr.com/2669/4435845295_4f3173a357.jpg",
    "https://live.staticflickr.com/3519/3820939212_73f93f8002.jpg",
    "https://live.staticflickr.com/3235/2658175207_9478878142.jpg",
    "https://live.staticflickr.com/4099/4815007232_3b043a3482_b.jpg",
    "https://live.staticflickr.com/4100/4789108405_6fe75bbc38_b.jpg",
    "https://live.staticflickr.com/4142/4815004498_387d6cff60_b.jpg",
    "https://live.staticflickr.com/5307/5560535070_1da04b63e8_b.jpg",
    "https://live.staticflickr.com/5174/5560536424_e37f9dc9d3_b.jpg",
    "https://live.staticflickr.com/4720/25305941387_03a360dc69_b.jpg",
    "https://live.staticflickr.com/1878/43830697765_a0d3577d00_b.jpg",
    "https://live.staticflickr.com/4711/38496459180_331a559514_b.jpg",
    "https://live.staticflickr.com/8713/16979032636_6bca11b02b_b.jpg"
  ],
  "skeletonMechanical": [
    "https://images.pexels.com/photos/13792833/pexels-photo-13792833.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/30250930/pexels-photo-30250930/free-photo-of-elegant-mechanical-watch-with-roman-numerals.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80",
    "https://live.staticflickr.com/2576/4040220060_49fba7cd6e_b.jpg",
    "https://live.staticflickr.com/1511/25857864283_2bb29315c7_b.jpg",
    "https://live.staticflickr.com/4214/34988358642_ffba679d64.jpg",
    "https://live.staticflickr.com/4639/39525902801_9e0bb81b74_b.jpg",
    "https://live.staticflickr.com/1772/42114094455_079858196f_b.jpg",
    "https://live.staticflickr.com/786/27303070978_5b2132a5bc_b.jpg",
    "https://live.staticflickr.com/1821/43358902601_38213c80f7_b.jpg",
    "https://live.staticflickr.com/14/17945646_1eb71934b2_b.jpg",
    "https://live.staticflickr.com/3459/3906226598_064ea7da99_b.jpg",
    "https://live.staticflickr.com/2130/2483912304_7c10c06b64_b.jpg",
    "https://live.staticflickr.com/8065/8202948806_5ac24685e8_b.jpg",
    "https://live.staticflickr.com/8205/8191996200_119c680d04_b.jpg"
  ],
  "minimalistSlim": [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=80",
    "https://images.pexels.com/photos/25052866/pexels-photo-25052866/free-photo-of-man-wearing-analog-wristwatch.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://upload.wikimedia.org/wikipedia/commons/c/c5/Junghans_Mega.jpg",
    "https://live.staticflickr.com/5144/5634025979_1e6bcd699a_b.jpg",
    "https://live.staticflickr.com/2826/9763626844_945b429483_b.jpg",
    "https://live.staticflickr.com/2517/4140796000_1f92d91dcb.jpg",
    "https://live.staticflickr.com/3876/14542510891_e4ba1402c7_b.jpg",
    "https://live.staticflickr.com/5476/14359325208_a57044d620_b.jpg",
    "https://live.staticflickr.com/3813/10576652025_bfaf89d374.jpg",
    "https://live.staticflickr.com/3872/14359444137_9575f9f549_b.jpg",
    "https://live.staticflickr.com/2918/14566021483_cdefd39772_b.jpg",
    "https://live.staticflickr.com/2903/14359298789_a6d2d831e6_b.jpg",
    "https://live.staticflickr.com/5585/14359320218_93aaa1648e_b.jpg",
    "https://live.staticflickr.com/1726/27652358157_1012a0c478_b.jpg",
    "https://live.staticflickr.com/8193/8396129734_e848375b36_b.jpg",
    "https://live.staticflickr.com/4050/4450450940_0e88faf2bf_b.jpg",
    "https://live.staticflickr.com/4070/4708742552_868df4f1df_b.jpg",
    "https://live.staticflickr.com/2922/14566017933_b3f902deba_b.jpg",
    "https://live.staticflickr.com/3149/3007555601_d8018e21d8_m.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/4/44/Armbandantenne_Junghans_Mega.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=original",
    "https://live.staticflickr.com/4039/4450372554_d0b2d38452_b.jpg",
    "https://live.staticflickr.com/8234/8395045327_8ab140814b_b.jpg",
    "https://live.staticflickr.com/2740/4449738325_0238a15923_b.jpg",
    "https://live.staticflickr.com/3063/3007555609_159d4daa67_m.jpg",
    "https://live.staticflickr.com/4053/4450373000_e9baedf5f3_b.jpg",
    "https://live.staticflickr.com/3248/3007555589_b78ea046f9_m.jpg",
    "https://live.staticflickr.com/4022/4678405354_c4f408698a_b.jpg",
    "https://live.staticflickr.com/3291/2656078557_b168501849.jpg",
    "https://live.staticflickr.com/7233/7153010165_847de4b9c9_b.jpg",
    "https://live.staticflickr.com/4031/4677775621_45ed430b5a_b.jpg",
    "https://live.staticflickr.com/5118/7170808304_1643b9eef3_b.jpg",
    "https://live.staticflickr.com/5347/7002953300_a27bdc4128_b.jpg",
    "https://live.staticflickr.com/3796/11753150704_a2d9f713f2_b.jpg",
    "https://live.staticflickr.com/8052/8396128232_e338ba8b3c_b.jpg",
    "https://live.staticflickr.com/7225/7159775646_12254c877a_b.jpg",
    "https://live.staticflickr.com/5566/14699626922_645028ab02.jpg",
    "https://live.staticflickr.com/8008/7006920048_89f1318aaf_b.jpg",
    "https://live.staticflickr.com/3680/9531197416_3478b49f92_b.jpg",
    "https://live.staticflickr.com/3877/14513468857_ec574f442b_b.jpg",
    "https://live.staticflickr.com/5470/17214719961_5d56cf6942_b.jpg",
    "https://live.staticflickr.com/5589/14719781563_72ebb5819c.jpg",
    "https://live.staticflickr.com/8011/7170808056_4a24f0e6a9_b.jpg",
    "https://live.staticflickr.com/2924/14513467587_62b3870ea6.jpg",
    "https://live.staticflickr.com/7460/11752996123_987318ff60_b.jpg",
    "https://live.staticflickr.com/3848/14676898076_4dc76915b6.jpg",
    "https://live.staticflickr.com/2929/14699626382_349cc20991.jpg",
    "https://live.staticflickr.com/2902/14699627232_70c369bb1f_b.jpg",
    "https://live.staticflickr.com/2895/14697516614_0c3f31f7a1.jpg",
    "https://live.staticflickr.com/4545/38010848995_5a737582e2_b.jpg",
    "https://live.staticflickr.com/1451/25814957546_75e4d95f80_b.jpg",
    "https://live.staticflickr.com/683/22705616302_6023df45b5_b.jpg",
    "https://live.staticflickr.com/1631/24320317744_0d864443de_b.jpg",
    "https://live.staticflickr.com/8609/15848207371_3e517da3b9.jpg",
    "https://live.staticflickr.com/3765/14266617122_5858b9dec4.jpg",
    "https://live.staticflickr.com/4123/35730055245_e0b072a59e_b.jpg",
    "https://upload.wikimedia.org/wikipedia/commons/2/23/Daniel-wellington-watch-review.jpg",
    "https://live.staticflickr.com/47/130498471_8f34939ab4_b.jpg",
    "https://live.staticflickr.com/65535/51314281834_c0a901bb52_b.jpg",
    "https://live.staticflickr.com/65535/51313552836_6ffcb63267_b.jpg",
    "https://live.staticflickr.com/65535/51314281524_b8586cd04c_b.jpg",
    "https://live.staticflickr.com/4065/4446015888_f3a3f0180f_b.jpg",
    "https://live.staticflickr.com/3733/11304026764_fa499baf00_b.jpg",
    "https://live.staticflickr.com/3691/9341293912_ef07436cdf.jpg"
  ],
  "goldLuxury": [
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80",
    "https://live.staticflickr.com/4166/33868195874_f562a1ae52_b.jpg",
    "https://live.staticflickr.com/4190/33868201994_fe8dbd3578_b.jpg",
    "https://live.staticflickr.com/4157/34710346675_1b5b1a07d3_b.jpg",
    "https://live.staticflickr.com/4184/33868217384_8145410b91_b.jpg",
    "https://live.staticflickr.com/182/455606664_ff1a38e19e_b.jpg",
    "https://live.staticflickr.com/2842/13106946564_2ac5c86f20_b.jpg",
    "https://live.staticflickr.com/5556/14081830427_ee34d9fe82_b.jpg",
    "https://live.staticflickr.com/5187/5670675023_1824df524b_b.jpg",
    "https://live.staticflickr.com/8461/7892741610_4876959e57_m.jpg",
    "https://live.staticflickr.com/4164/33868206744_f531e88314_b.jpg",
    "https://live.staticflickr.com/2626/3967614573_d277b9395e_b.jpg",
    "https://live.staticflickr.com/4172/33868208474_8764d4f5ef_b.jpg",
    "https://live.staticflickr.com/8044/8114908311_b50a479d5b.jpg",
    "https://live.staticflickr.com/4176/34548717342_09a430f06c.jpg",
    "https://live.staticflickr.com/4170/33868199254_9d554a2b18_b.jpg",
    "https://live.staticflickr.com/4162/33868202704_6e9395b9ac_b.jpg",
    "https://live.staticflickr.com/4175/34548716842_c46660ca33_b.jpg",
    "https://live.staticflickr.com/4186/34548717542_4c9344b400_b.jpg",
    "https://live.staticflickr.com/4182/33868215614_3e4abf77d0_b.jpg",
    "https://live.staticflickr.com/4184/33868198564_e4742d96a1_b.jpg",
    "https://live.staticflickr.com/4186/34548717992_ec6ee6712c_b.jpg",
    "https://live.staticflickr.com/4166/34548713982_a22c959808_b.jpg",
    "https://live.staticflickr.com/4170/34326106740_ee26950615_b.jpg",
    "https://live.staticflickr.com/4170/34326100790_0447547370_b.jpg",
    "https://live.staticflickr.com/4166/34548716452_c76340cf5d_b.jpg",
    "https://live.staticflickr.com/4189/34548718382_31fd27d615_b.jpg",
    "https://live.staticflickr.com/4156/34710345315_e38868d0d6_b.jpg",
    "https://live.staticflickr.com/4162/34548708542_777f5357d9_b.jpg",
    "https://live.staticflickr.com/4173/33868204154_b55efa6ddb_b.jpg"
  ],
  "womens": [
    "https://images.pexels.com/photos/228586/pexels-photo-228586.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/35989300/pexels-photo-35989300/free-photo-of-elegant-rectangular-watches-in-rose-and-black.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://images.pexels.com/photos/9261534/pexels-photo-9261534.jpeg?auto=compress&cs=tinysrgb&w=700",
    "https://live.staticflickr.com/4226/34802057686_172b98e2ea_b.jpg",
    "https://live.staticflickr.com/4201/34678259922_9508d49e78_b.jpg",
    "https://live.staticflickr.com/8554/8711446365_9a0e555eab_b.jpg",
    "https://live.staticflickr.com/4270/34031722963_e2b33510c2_b.jpg",
    "https://live.staticflickr.com/4224/34455332990_3db6233941_b.jpg",
    "https://live.staticflickr.com/4219/34455333710_23db4f7216_b.jpg",
    "https://live.staticflickr.com/4249/34455331690_239e7142ab_b.jpg",
    "https://live.staticflickr.com/4735/39166329812_c659bf0636_b.jpg",
    "https://live.staticflickr.com/65535/48389289321_554530928d_b.jpg",
    "https://live.staticflickr.com/5245/5252094934_c51bd300bd_b.jpg",
    "https://live.staticflickr.com/5046/5251487317_f09ff736ba_b.jpg",
    "https://live.staticflickr.com/2630/4067481957_c08686a8b2_b.jpg",
    "https://live.staticflickr.com/5771/21994472021_498c5d68f2.jpg",
    "https://live.staticflickr.com/5218/5385246155_a1d6b3b164_b.jpg",
    "https://live.staticflickr.com/5213/5385853948_a68b59dfbd_b.jpg",
    "https://live.staticflickr.com/5295/5388349030_267a4566e5_b.jpg",
    "https://live.staticflickr.com/8600/16296624285_af18e4d0fc_b.jpg",
    "https://live.staticflickr.com/7050/6778775412_2bfef41f14.jpg",
    "https://live.staticflickr.com/4194/33907219544_37c6f1a5f3_b.jpg",
    "https://live.staticflickr.com/4193/34617871391_3ee0f091b0_b.jpg",
    "https://live.staticflickr.com/4200/33907218654_455191c322_b.jpg",
    "https://live.staticflickr.com/3845/33340536116_ab6607c34f.jpg",
    "https://live.staticflickr.com/4181/34617870431_4381db333d_b.jpg",
    "https://live.staticflickr.com/4064/4238979670_c63d44060c_b.jpg",
    "https://live.staticflickr.com/5216/5385245069_e79a306506_b.jpg",
    "https://live.staticflickr.com/2099/2378172172_09def28484_b.jpg",
    "https://live.staticflickr.com/1299/5182652625_26c8938361_b.jpg",
    "https://live.staticflickr.com/3907/32998276430_2315316783.jpg",
    "https://live.staticflickr.com/7062/6824122978_f66342eda5_b.jpg",
    "https://live.staticflickr.com/2456/3761926820_9ba8cb5258_b.jpg",
    "https://live.staticflickr.com/7069/6826749522_13824e6818_b.jpg",
    "https://live.staticflickr.com/7045/6970246441_54ba1a81b8_b.jpg",
    "https://live.staticflickr.com/2717/4293353606_f3787dc3db_b.jpg",
    "https://live.staticflickr.com/7057/6970245257_1f6d55c521.jpg",
    "https://live.staticflickr.com/6033/6357289635_17a879dc4d_b.jpg",
    "https://live.staticflickr.com/7042/6950267729_7353b05cd7_b.jpg",
    "https://live.staticflickr.com/7201/6946715765_1a760c9eb3.jpg",
    "https://live.staticflickr.com/7064/6824126958_5cb276f4dd_b.jpg",
    "https://live.staticflickr.com/7185/6826753228_75b9812476.jpg",
    "https://live.staticflickr.com/7043/6824124586_e600b89b65_b.jpg",
    "https://live.staticflickr.com/7040/6970244979_eb4888e424_b.jpg",
    "https://live.staticflickr.com/7197/6839720818_8466f5db0b_b.jpg",
    "https://live.staticflickr.com/65535/48954773686_57f225ec04_b.jpg",
    "https://live.staticflickr.com/7185/6972870779_32e00beeb5_b.jpg",
    "https://live.staticflickr.com/2752/4179614841_2e99e03e4e_b.jpg",
    "https://live.staticflickr.com/3533/4061393952_f316c4c917_b.jpg",
    "https://live.staticflickr.com/4847/44751012460_36dabf639e.jpg",
    "https://live.staticflickr.com/65535/53735808363_2fd1388b15_b.jpg"
  ],
  "gmtTitanium": [
    "https://live.staticflickr.com/824/26867654337_2159b38ce5_b.jpg",
    "https://live.staticflickr.com/907/27917597568_fc39116d08_b.jpg",
    "https://live.staticflickr.com/957/39925392360_6e43aa7f56_b.jpg",
    "https://live.staticflickr.com/967/41015296814_09886cbabd_b.jpg",
    "https://live.staticflickr.com/1658/26220760576_3d0692f93d_b.jpg",
    "https://live.staticflickr.com/1670/26154232862_d2e31b3c7f_b.jpg",
    "https://live.staticflickr.com/4117/4764339839_60590371ed.jpg",
    "https://live.staticflickr.com/1301/4666623484_7b207effc1.jpg",
    "https://live.staticflickr.com/4077/4764988166_8f49110144.jpg",
    "https://live.staticflickr.com/4030/4666623572_d43d1c124f.jpg",
    "https://live.staticflickr.com/4082/4764352167_28bd938bf2.jpg",
    "https://live.staticflickr.com/2789/4280464376_523395c57b.jpg",
    "https://live.staticflickr.com/903/41695105752_daab45cb84.jpg",
    "https://live.staticflickr.com/4035/4666623396_45ea4b50ff.jpg",
    "https://live.staticflickr.com/2792/4481837327_62456bf961.jpg",
    "https://live.staticflickr.com/4136/4764352515_d5d31cc054.jpg",
    "https://live.staticflickr.com/31/56897050_4ceb9d4fb5_b.jpg",
    "https://live.staticflickr.com/3193/4558270365_510777fb2c.jpg",
    "https://live.staticflickr.com/4080/4778081009_161152b478.jpg",
    "https://live.staticflickr.com/4100/4802736722_2fd2c6a6da.jpg",
    "https://live.staticflickr.com/4080/4802107121_3e00bd1654.jpg",
    "https://live.staticflickr.com/4097/4802737140_dc19c026f3.jpg",
    "https://live.staticflickr.com/4122/4778715204_5ebc441111.jpg",
    "https://live.staticflickr.com/4135/4764352339_1c517afbda.jpg",
    "https://live.staticflickr.com/4082/4764975860_1538fa0ec7.jpg",
    "https://live.staticflickr.com/4122/4764339473_328954da8e.jpg",
    "https://live.staticflickr.com/4094/4778714978_1eb56e65af.jpg",
    "https://live.staticflickr.com/2775/4280464162_5338364d8e.jpg",
    "https://live.staticflickr.com/1/130540830_71ad2412fc_b.jpg",
    "https://live.staticflickr.com/4081/4764988316_ca437b39ea.jpg",
    "https://live.staticflickr.com/4021/4666623252_7892e23f9c.jpg",
    "https://live.staticflickr.com/4135/4802737364_b7bb789f24.jpg",
    "https://live.staticflickr.com/2687/4405221012_aa8901cd61.jpg",
    "https://live.staticflickr.com/4021/4280464268_ecb38a34c8.jpg",
    "https://live.staticflickr.com/2694/4404457071_3d45964087.jpg",
    "https://live.staticflickr.com/4036/4404457605_9f3dc5ba82.jpg",
    "https://live.staticflickr.com/3452/4552522350_1c1bdffa82.jpg",
    "https://live.staticflickr.com/4011/4482485042_0b23989ed3.jpg",
    "https://live.staticflickr.com/4094/4764351669_5932338cf1.jpg",
    "https://live.staticflickr.com/3346/4558270555_febe4d8a23.jpg",
    "https://live.staticflickr.com/4021/4666000019_916e85757f.jpg",
    "https://live.staticflickr.com/3258/4564304192_93fd8a85b1.jpg",
    "https://live.staticflickr.com/4093/4802736852_36f552c655.jpg",
    "https://live.staticflickr.com/3167/4558899976_1447849389.jpg",
    "https://live.staticflickr.com/4062/4482485310_393d6e26c2.jpg",
    "https://live.staticflickr.com/4082/4802107413_961388256a.jpg",
    "https://live.staticflickr.com/7881/45870732665_9469c6885f_b.jpg",
    "https://live.staticflickr.com/2589/3957038861_57c20a6072_b.jpg",
    "https://live.staticflickr.com/1640/26163097330_638e544acc_b.jpg",
    "https://live.staticflickr.com/5345/16969265783_d3ecf2aa66_b.jpg",
    "https://live.staticflickr.com/7700/17260503632_5487af1f89_b.jpg",
    "https://live.staticflickr.com/65535/48670190762_8601eebc7b_m.jpg"
  ],
  "automaticReserve": [
    "https://live.staticflickr.com/3563/3694491125_1140b6cc97_b.jpg",
    "https://live.staticflickr.com/3204/2714993937_72b2839c24_b.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/716/476/large_l2015_3564__0002_.jpg",
    "https://live.staticflickr.com/7702/17149598946_ec3df97053_b.jpg",
    "https://live.staticflickr.com/7716/16988004700_a720cdf4ea_b.jpg",
    "https://coimages.sciencemuseumgroup.org.uk/716/477/large_l2015_3564__0001_.jpg",
    "https://live.staticflickr.com/5051/5485597490_0f5d4fd05b_b.jpg",
    "https://live.staticflickr.com/5177/5484999993_543318174d_b.jpg",
    "https://live.staticflickr.com/5137/5484997543_cc7e4d67f8_b.jpg",
    "https://live.staticflickr.com/5251/5484996301_e4a3570a76_b.jpg",
    "https://live.staticflickr.com/8516/8451238649_0b5fa3767b_b.jpg",
    "https://live.staticflickr.com/5295/5480669177_84bd98fb77_b.jpg",
    "https://live.staticflickr.com/5028/5875841075_2a4aea871c_b.jpg",
    "https://live.staticflickr.com/5172/5485594326_573393975d_b.jpg",
    "https://live.staticflickr.com/5136/5485591076_4fe147cee2_b.jpg",
    "https://live.staticflickr.com/5169/5227094737_cfcc722e20_b.jpg",
    "https://live.staticflickr.com/5210/5245424998_d4aafac6b5_b.jpg",
    "https://live.staticflickr.com/5317/5886484815_fbb7cf6e26_b.jpg",
    "https://live.staticflickr.com/5261/5886474795_feaf9692c4_b.jpg",
    "https://live.staticflickr.com/5057/5484994907_3bb8342017_b.jpg",
    "https://live.staticflickr.com/5309/5886487545_690839c074_b.jpg",
    "https://live.staticflickr.com/5295/5485001157_bffe05e4db_b.jpg",
    "https://live.staticflickr.com/7165/6563733801_bcb2ef8fb5_b.jpg",
    "https://live.staticflickr.com/5302/5875847883_e2861cfcfc_b.jpg",
    "https://live.staticflickr.com/65535/51931066777_425acc6b51_b.jpg",
    "https://live.staticflickr.com/5309/5886480489_9c585729b0_b.jpg",
    "https://live.staticflickr.com/7214/7164914531_3c1eafeb6c_b.jpg",
    "https://live.staticflickr.com/8452/7892675850_1c797f2050.jpg",
    "https://live.staticflickr.com/65535/52710004844_449fcdefd2_b.jpg",
    "https://live.staticflickr.com/8148/7597498726_e1913eb8d7_b.jpg",
    "https://live.staticflickr.com/3049/3008395946_4cfc732bf2.jpg",
    "https://live.staticflickr.com/3147/3007555645_5cb817f403_m.jpg",
    "https://live.staticflickr.com/8178/7892743280_c74d8e75eb_b.jpg",
    "https://live.staticflickr.com/8169/7892744740_53ba62e802.jpg",
    "https://live.staticflickr.com/8180/7892743582_accc4298b7_b.jpg",
    "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2Zyd2F0Y2hfdGltZV9zd2F0Y2hfY2xvY2staW1hZ2Uta3oyZTdrZHkuanBn.jpg",
    "https://live.staticflickr.com/6013/5875849321_57cb466863_b.jpg",
    "https://live.staticflickr.com/8447/7892741260_3b57284550.jpg",
    "https://live.staticflickr.com/8171/7892741876_b626d636d3_m.jpg",
    "https://live.staticflickr.com/3206/3007555625_84727fc15b_m.jpg",
    "https://live.staticflickr.com/8305/7892741500_da78e9d281.jpg",
    "https://live.staticflickr.com/24/56897049_7222eb2d84_b.jpg",
    "https://live.staticflickr.com/3106/2659002792_7223f02eb6.jpg",
    "https://live.staticflickr.com/8455/7892741380_5f5712e642_m.jpg",
    "https://live.staticflickr.com/8460/7892742660_57ce43ba2e_b.jpg",
    "https://live.staticflickr.com/8029/7892678162_52dc8f49b1.jpg",
    "https://live.staticflickr.com/8622/15632985383_cede1ea4dd_b.jpg",
    "https://live.staticflickr.com/8173/7892742164_f86dbf914a.jpg",
    "https://live.staticflickr.com/8313/7892675188_d91e00fac5_m.jpg"
  ]
};

  const usedWatchImages = new Set();

  /**
   * Selects a STRICTLY UNIQUE (zero-duplicate) category-, material-, and gender-matched wristwatch URL.
   */
  function selectWatchImage(category, material, gender) {
    const order = [];

    if (gender === 'Ayollar' && category !== 'Xronograf' && category !== 'Sport / Diver') {
      order.push('womens', 'minimalistSlim', 'goldLuxury', 'classicLeather');
    } else if (material === 'Oltin / PVD' && (category === 'Klassik' || category === 'Minimalist' || category === 'Skelet')) {
      order.push('goldLuxury', 'classicLeather', 'skeletonMechanical');
    } else if (category === 'Xronograf') {
      order.push('chronograph', 'gmtTitanium', 'diverSport');
    } else if (category === 'Sport / Diver') {
      order.push('diverSport', 'gmtTitanium', 'chronograph');
    } else if (category === 'Skelet') {
      order.push('skeletonMechanical', 'goldLuxury', 'automaticReserve', 'classicLeather');
    } else if (category === 'Minimalist') {
      order.push('minimalistSlim', 'classicLeather', 'womens');
    } else if (category === 'GMT') {
      order.push('gmtTitanium', 'diverSport', 'chronograph');
    } else if (category === 'Mexanik') {
      order.push(material === 'Charm' ? 'classicLeather' : 'skeletonMechanical', 'automaticReserve', 'gmtTitanium');
    } else if (category === 'Kvars') {
      order.push(material === 'Charm' ? 'classicLeather' : 'minimalistSlim', 'automaticReserve');
    } else if (category === 'Klassik') {
      order.push(material === 'Charm' ? 'classicLeather' : 'gmtTitanium', 'minimalistSlim', 'automaticReserve');
    }

    order.push(
      'automaticReserve',
      'classicLeather',
      'chronograph',
      'diverSport',
      'minimalistSlim',
      'gmtTitanium',
      'goldLuxury',
      'womens',
      'skeletonMechanical'
    );

    for (const poolKey of order) {
      const list = IMAGE_POOLS[poolKey] || [];
      for (const url of list) {
        if (!usedWatchImages.has(url)) {
          usedWatchImages.add(url);
          return url;
        }
      }
    }
    return FALLBACK_IMAGE;
  }

  /* ------------------------------------------------------------------------
     2. INTERNATIONALIZATION (UZBEK DEFAULT + RUSSIAN + ENGLISH)
     ------------------------------------------------------------------------ */
  const I18N = {
    uz: {
      ribbonPromo: "JACO15 promo-kodi bilan barcha soatlarga 15% chegirma • O'zbekiston bo'ylab bepul yetkazib berish",
      logoSub: "HOROLOGICAL MAISON",
      navHome: "Bosh sahifa",
      navJaco: "JACO Kolleksiyasi",
      navCatalog: "Katalog (240+)",
      navOrders: "Buyurtmalar",
      headerAiBtn: "JACO Voice AI",
      cartBtn: "Savatcha",
      heroEyebrow: "JACO MANUFACTURE • 2026 KOLLEKSIYASI",
      heroTitle: "Vaqtning Mutlaq Aniqligi va Sokit Hashamati",
      heroSubtitle:
        "Shveytsariya kalibri va mualliflik dizayniga ega <strong>JACO</strong> flagman modellari hamda 240 dan ortiq saralangan qo'l soatlari. O'zingizga mos soatni mustaqil ovozli <strong>JACO AI</strong> bilan birga tanlang.",
      heroCtaJaco: "JACO Kolleksiyasini Ko'rish",
      heroCtaAi: "JACO AI bilan Gaplashish",
      statModels: "Noyob modellar",
      statJaco: "JACO flagmanlari",
      statWarranty: "Rasmiy kafolat",
      statPromo: "15% chegirma kodi",
      filtersTitle: "Filtrlar",
      resetFilters: "Tozalash",
      filterSearch: "Qidiruv (nom, model, kalibr)",
      filterBrand: "Brend / Liniya",
      filterCategory: "Soat turi",
      filterGender: "Kimga mo'ljallangan",
      genderAll: "Barchasi",
      genderMen: "Erkaklar",
      genderWomen: "Ayollar",
      genderUnisex: "Uniseks",
      filterMaterial: "Korpus / Tasma materiali",
      filterMovement: "Mexanizm turi",
      filterPrice: "Narx oralig'i (USD)",
      sidebarAiTitle: "Qaysi soatni tanlashni bilmayapsizmi?",
      sidebarAiDesc: "Mustaqil AI maslahatchi bilan ovozli gaplashing — u didingiz va byudjetingizga mos modellarni topib beradi.",
      sidebarAiBtn: "Ovozli suhbatni boshlash",
      jacoMainHeading: "JACO — Asosiy kolleksiya",
      allCatalogHeading: "Barcha Qo'l Soatlari Katalogi",
      sortLabel: "Saralash:",
      sortJaco: "JACO tavsiyasi",
      sortCheap: "Eng arzon",
      sortExpensive: "Eng qimmat",
      sortNewest: "Yangilar",
      sortRating: "Yuqori reyting",
      emptyTitle: "Mos soatlar topilmadi",
      emptyDesc: "Filtr parametrlarini o'zgartiring yoki barcha soatlarni ko'rish uchun filtrlarni tozalang.",
      compareTitle: "Solishtirish ro'yxati",
      clearBtn: "Tozalash",
      compareNow: "Solishtirish",
      compareModalTitle: "Soatlarni yonma-yon solishtirish",
      wishlistTitle: "Sevimli soatlar",
      ordersTitle: "Buyurtmalar tarixi",
      checkoutTitle: "Buyurtmani rasmiylashtirish",
      coNameLabel: "Ism va familiya *",
      coPhoneLabel: "Telefon raqami *",
      coCityLabel: "Shahar / Manzil *",
      coPayLabel: "To'lov usuli",
      coNoteLabel: "Izoh (ixtiyoriy)",
      cancelBtn: "Bekor qilish",
      confirmOrderBtn: "Buyurtmani tasdiqlash",
      cartTitle: "Savatcha",
      promoLabel: "Promo-kod (masalan: JACO15)",
      applyBtn: "Qo'llash",
      subtotalLabel: "Jami:",
      finalTotalLabel: "To'lov summasi:",
      checkoutBtn: "Buyurtmani rasmiylashtirish",
      aiBadge: "Mustaqil AI Maslahatchi",
      startAutoVoice: "Gaplashishni boshlash",
      stopAutoVoice: "To'xtatish",
      aiMemoryLabel: "AI Xotirasi:",
      footerDesc: "Horological Luxury & Precision. JACO brendi va dunyo soatsozligining eng sara 240+ modeli bir makonda.",
      quickView: "Tezkor ko'rish",
      addToCart: "Savatchaga",
      addedToCart: "Savatchaga qo'shildi",
      emptyCart: "Savatchangiz hozircha bo'sh. Katalogdan yoqqan soatingizni qo'shing.",
      emptyWishlist: "Sevimlilar ro'yxati bo'sh. Soat kartochkasidagi yurakcha tugmasini bosing.",
      emptyOrders: "Hali buyurtmalar rasmiylashtirilmagan.",
      allBrandsOpt: "Barchasi (JACO birinchi)",
      allJacoOpt: "JACO (Barcha JACO modellari)",
      allMovOpt: "Barcha mexanizmlar",
      resultsMetaTpl: "{total} ta soatdan {from}–{to} ko'rsatilmoqda"
    },
    ru: {
      ribbonPromo: "Скидка 15% по промокоду JACO15 • Бесплатная доставка по всему Узбекистану",
      logoSub: "ЧАСОВОЙ ДОМ",
      navHome: "Главная",
      navJaco: "Коллекция JACO",
      navCatalog: "Каталог (240+)",
      navOrders: "Заказы",
      headerAiBtn: "JACO Voice AI",
      cartBtn: "Корзина",
      heroEyebrow: "JACO MANUFACTURE • КОЛЛЕКЦИЯ 2026",
      heroTitle: "Абсолютная Точность Времени и Тихая Роскошь",
      heroSubtitle:
        "Флагманские модели <strong>JACO</strong> со швейцарским калибром и авторским дизайном, а также более 240 отобранных наручных часов. Выберите идеальную модель с голосовым <strong>JACO AI</strong>.",
      heroCtaJaco: "Смотреть коллекцию JACO",
      heroCtaAi: "Поговорить с JACO AI",
      statModels: "Уникальных моделей",
      statJaco: "Флагманов JACO",
      statWarranty: "Официальная гарантия",
      statPromo: "Промокод -15%",
      filtersTitle: "Фильтры",
      resetFilters: "Сбросить",
      filterSearch: "Поиск (название, модель, калибр)",
      filterBrand: "Бренд / Линия",
      filterCategory: "Тип часов",
      filterGender: "Для кого",
      genderAll: "Все",
      genderMen: "Мужские",
      genderWomen: "Женские",
      genderUnisex: "Унисекс",
      filterMaterial: "Материал корпуса / ремешка",
      filterMovement: "Тип механизма",
      filterPrice: "Диапазон цены (USD)",
      sidebarAiTitle: "Не знаете, какие часы выбрать?",
      sidebarAiDesc: "Поговорите с автономным ИИ-консультантом голосом — он подберет модели под ваш вкус и бюджет.",
      sidebarAiBtn: "Начать голосовой диалог",
      jacoMainHeading: "JACO — Основная коллекция",
      allCatalogHeading: "Весь каталог наручных часов",
      sortLabel: "Сортировка:",
      sortJaco: "Выбор JACO",
      sortCheap: "Сначала дешевле",
      sortExpensive: "Сначала дороже",
      sortNewest: "Новинки",
      sortRating: "По рейтингу",
      emptyTitle: "Подходящие часы не найдены",
      emptyDesc: "Измените параметры фильтра или сбросьте фильтры для просмотра всех часов.",
      compareTitle: "Список сравнения",
      clearBtn: "Очистить",
      compareNow: "Сравнить",
      compareModalTitle: "Сравнение часов",
      wishlistTitle: "Избранные часы",
      ordersTitle: "История заказов",
      checkoutTitle: "Оформление заказа",
      coNameLabel: "Имя и фамилия *",
      coPhoneLabel: "Номер телефона *",
      coCityLabel: "Город / Адрес *",
      coPayLabel: "Способ оплаты",
      coNoteLabel: "Комментарий (необязательно)",
      cancelBtn: "Отмена",
      confirmOrderBtn: "Подтвердить заказ",
      cartTitle: "Корзина",
      promoLabel: "Промокод (например: JACO15)",
      applyBtn: "Применить",
      subtotalLabel: "Итого:",
      finalTotalLabel: "К оплате:",
      checkoutBtn: "Оформить заказ",
      aiBadge: "Автономный ИИ-консультант",
      startAutoVoice: "Начать разговор",
      stopAutoVoice: "Остановить",
      aiMemoryLabel: "Память ИИ:",
      footerDesc: "Horological Luxury & Precision. Бренд JACO и более 240 лучших моделей часового искусства.",
      quickView: "Быстрый просмотр",
      addToCart: "В корзину",
      addedToCart: "Добавлено в корзину",
      emptyCart: "Ваша корзина пока пуста. Добавьте понравившиеся часы из каталога.",
      emptyWishlist: "Список избранного пуст. Нажмите на сердце на карточке часов.",
      emptyOrders: "Заказы еще не оформлены.",
      allBrandsOpt: "Все (сначала JACO)",
      allJacoOpt: "JACO (Все модели JACO)",
      allMovOpt: "Все механизмы",
      resultsMetaTpl: "Показано {from}–{to} из {total} часов"
    },
    en: {
      ribbonPromo: "15% off all timepieces with promo code JACO15 • Complimentary insured delivery",
      logoSub: "HOROLOGICAL MAISON",
      navHome: "Home",
      navJaco: "JACO Collection",
      navCatalog: "Catalog (240+)",
      navOrders: "Orders",
      headerAiBtn: "JACO Voice AI",
      cartBtn: "Bag",
      heroEyebrow: "JACO MANUFACTURE • 2026 COLLECTION",
      heroTitle: "Absolute Precision & Quiet Horological Luxury",
      heroSubtitle:
        "Discover signature <strong>JACO</strong> flagship calibres alongside 240+ curated timepieces. Speak naturally with the autonomous <strong>JACO AI</strong> horologist to find your perfect watch.",
      heroCtaJaco: "Explore JACO Collection",
      heroCtaAi: "Talk to JACO AI",
      statModels: "Unique models",
      statJaco: "JACO flagships",
      statWarranty: "Official warranty",
      statPromo: "15% promo code",
      filtersTitle: "Filters",
      resetFilters: "Reset",
      filterSearch: "Search (name, model, calibre)",
      filterBrand: "Brand / Line",
      filterCategory: "Watch Type",
      filterGender: "Audience",
      genderAll: "All",
      genderMen: "Men",
      genderWomen: "Women",
      genderUnisex: "Unisex",
      filterMaterial: "Case / Strap Material",
      filterMovement: "Movement",
      filterPrice: "Price Range (USD)",
      sidebarAiTitle: "Need help choosing a timepiece?",
      sidebarAiDesc: "Start a live voice conversation with our autonomous AI specialist for tailored picks.",
      sidebarAiBtn: "Start Voice Dialogue",
      jacoMainHeading: "JACO — Core Collection",
      allCatalogHeading: "Complete Timepiece Catalog",
      sortLabel: "Sort:",
      sortJaco: "JACO Curated",
      sortCheap: "Price: Low to High",
      sortExpensive: "Price: High to Low",
      sortNewest: "Newest Arrivals",
      sortRating: "Top Rated",
      emptyTitle: "No matching timepieces found",
      emptyDesc: "Adjust your sidebar filters or reset to browse the full 240+ collection.",
      compareTitle: "Compare List",
      clearBtn: "Clear",
      compareNow: "Compare",
      compareModalTitle: "Side-by-Side Comparison",
      wishlistTitle: "Saved Wishlist",
      ordersTitle: "Order History",
      checkoutTitle: "Concierge Checkout",
      coNameLabel: "Full Name *",
      coPhoneLabel: "Phone Number *",
      coCityLabel: "City / Address *",
      coPayLabel: "Payment Method",
      coNoteLabel: "Order Note (optional)",
      cancelBtn: "Cancel",
      confirmOrderBtn: "Confirm Order",
      cartTitle: "Shopping Bag",
      promoLabel: "Promo code (try: JACO15)",
      applyBtn: "Apply",
      subtotalLabel: "Subtotal:",
      finalTotalLabel: "Total Due:",
      checkoutBtn: "Proceed to Checkout",
      aiBadge: "Autonomous Voice AI",
      startAutoVoice: "Start Talking",
      stopAutoVoice: "Stop",
      aiMemoryLabel: "AI Memory:",
      footerDesc: "Horological Luxury & Precision. JACO Manufacture and 240+ curated wristwatches.",
      quickView: "Quick View",
      addToCart: "Add to Bag",
      addedToCart: "Added to bag",
      emptyCart: "Your shopping bag is empty. Add a timepiece from the catalog.",
      emptyWishlist: "Your wishlist is empty. Tap the heart icon on any watch card.",
      emptyOrders: "No orders placed yet.",
      allBrandsOpt: "All (JACO First)",
      allJacoOpt: "JACO (All JACO Models)",
      allMovOpt: "All Movements",
      resultsMetaTpl: "Showing {from}–{to} of {total} watches"
    }
  };

  /* ------------------------------------------------------------------------
     3. 240+ UNIQUE WATCH DATA ENGINE (JACO PRIORITY + COMPANION LINES)
     ------------------------------------------------------------------------ */
  const JACO_SERIES = [
    'JACO Heritage',
    'JACO Chrono',
    'JACO Classic',
    'JACO Sport',
    'JACO Titanium',
    'JACO Slim',
    'JACO GMT',
    'JACO Dress',
    'JACO Skeleton',
    'JACO Ladies'
  ];

  const PARTNER_BRANDS = [
    'Kronos Geneva',
    'Vespera Atelier',
    'Nordic Minimal',
    'Aethelgard Marine',
    'Bregmann Horology'
  ];

  const CATEGORIES = [
    'Klassik',
    'Xronograf',
    'Mexanik',
    'Kvars',
    'Sport / Diver',
    'Minimalist',
    'Skelet',
    'GMT'
  ];

  const MATERIALS = [
    "Po'lat",
    'Charm',
    'Titan',
    'Oltin / PVD',
    'Kauchuk',
    'Kumush'
  ];

  const MOVEMENTS = [
    'Avtomatik',
    'Mexanik',
    'Kvars',
    'Chronometer',
    'Tourbillon'
  ];

  function generateWatchCatalog() {
    const watches = [];

    // 1. Handcrafted JACO Flagship Models (Priority 1..12)
    const flagships = [
      {
        id: 'JCO-001',
        brand: 'JACO',
        series: 'JACO Heritage',
        name: 'JACO Heritage Perpetual Automatic',
        category: 'Mexanik',
        gender: 'Erkaklar',
        caseMaterial: "Po'lat",
        strapMaterial: 'Charm',
        materialGroup: 'Charm',
        movement: 'Avtomatik',
        caliber: 'Cal. JACO-8901 Manufacture',
        diameterMm: 40,
        thicknessMm: 9.8,
        waterResistance: '10 ATM (100m)',
        powerReserve: '72 soat',
        warranty: '5 Yil',
        price: 2850,
        oldPrice: 3200,
        rating: 4.98,
        isNew: true,
        isLimited: true,
        isJaco: true,
        priority: 1,
        dialColor: "Ko'k-kumush",
        image: null
      },
      {
        id: 'JCO-002',
        brand: 'JACO',
        series: 'JACO Chrono',
        name: 'JACO Chrono Master Tachymeter',
        category: 'Xronograf',
        gender: 'Erkaklar',
        caseMaterial: "Po'lat",
        strapMaterial: "Po'lat",
        materialGroup: "Po'lat",
        movement: 'Chronometer',
        caliber: 'Cal. JACO-7750 Co-Axial',
        diameterMm: 42,
        thicknessMm: 12.4,
        waterResistance: '10 ATM (100m)',
        powerReserve: '60 soat',
        warranty: '5 Yil',
        price: 3490,
        oldPrice: 3900,
        rating: 4.95,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 2,
        dialColor: 'Qora antratsit',
        image: null
      },
      {
        id: 'JCO-003',
        brand: 'JACO',
        series: 'JACO Titanium',
        name: 'JACO Titanium Abyssal Diver 300M',
        category: 'Sport / Diver',
        gender: 'Erkaklar',
        caseMaterial: 'Titan',
        strapMaterial: 'Titan',
        materialGroup: 'Titan',
        movement: 'Avtomatik',
        caliber: 'Cal. JACO-3235 Anti-Mag',
        diameterMm: 43,
        thicknessMm: 13.0,
        waterResistance: '30 ATM (300m)',
        powerReserve: '70 soat',
        warranty: '5 Yil',
        price: 2640,
        oldPrice: null,
        rating: 4.92,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 3,
        dialColor: 'Tinch okean ko‘ki',
        image: null
      },
      {
        id: 'JCO-004',
        brand: 'JACO',
        series: 'JACO Skeleton',
        name: 'JACO Skeleton Atelier Tourbillon',
        category: 'Skelet',
        gender: 'Erkaklar',
        caseMaterial: 'Oltin / PVD',
        strapMaterial: 'Charm',
        materialGroup: 'Oltin / PVD',
        movement: 'Tourbillon',
        caliber: 'Cal. JACO-9900 Openworked',
        diameterMm: 41,
        thicknessMm: 10.6,
        waterResistance: '5 ATM (50m)',
        powerReserve: '80 soat',
        warranty: '5 Yil',
        price: 6850,
        oldPrice: 7400,
        rating: 5.0,
        isNew: true,
        isLimited: true,
        isJaco: true,
        priority: 4,
        dialColor: 'Ochiq oltin mexanizm',
        image: null
      },
      {
        id: 'JCO-005',
        brand: 'JACO',
        series: 'JACO Classic',
        name: 'JACO Classic Genève Dress 1968',
        category: 'Klassik',
        gender: 'Erkaklar',
        caseMaterial: "Po'lat",
        strapMaterial: 'Charm',
        materialGroup: 'Charm',
        movement: 'Mexanik',
        caliber: 'Cal. JACO-410 Manual',
        diameterMm: 39,
        thicknessMm: 8.2,
        waterResistance: '5 ATM (50m)',
        powerReserve: '54 soat',
        warranty: '5 Yil',
        price: 1290,
        oldPrice: 1450,
        rating: 4.9,
        isNew: false,
        isLimited: false,
        isJaco: true,
        priority: 5,
        dialColor: 'Fil suyagi (Ivory)',
        image: null
      },
      {
        id: 'JCO-006',
        brand: 'JACO',
        series: 'JACO GMT',
        name: 'JACO GMT Dual-Time Aviator',
        category: 'GMT',
        gender: 'Erkaklar',
        caseMaterial: "Po'lat",
        strapMaterial: "Po'lat",
        materialGroup: "Po'lat",
        movement: 'Chronometer',
        caliber: 'Cal. JACO-3285 GMT',
        diameterMm: 41,
        thicknessMm: 11.8,
        waterResistance: '15 ATM (150m)',
        powerReserve: '70 soat',
        warranty: '5 Yil',
        price: 3180,
        oldPrice: null,
        rating: 4.94,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 6,
        dialColor: 'Zumrad va oltin',
        image: null
      },
      {
        id: 'JCO-007',
        brand: 'JACO',
        series: 'JACO Slim',
        name: 'JACO Slim Bauhaus Ultra-Thin 5.9mm',
        category: 'Minimalist',
        gender: 'Uniseks',
        caseMaterial: "Po'lat",
        strapMaterial: 'Charm',
        materialGroup: 'Charm',
        movement: 'Kvars',
        caliber: 'Swiss Ronda 7004.P',
        diameterMm: 38,
        thicknessMm: 5.9,
        waterResistance: '5 ATM (50m)',
        powerReserve: '48 oy (Batareya)',
        warranty: '3 Yil',
        price: 490,
        oldPrice: 560,
        rating: 4.88,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 7,
        dialColor: 'Mat oq',
        image: null
      },
      {
        id: 'JCO-008',
        brand: 'JACO',
        series: 'JACO Ladies',
        name: 'JACO Ladies Lumière Rose Gold',
        category: 'Klassik',
        gender: 'Ayollar',
        caseMaterial: 'Oltin / PVD',
        strapMaterial: 'Kumush',
        materialGroup: 'Oltin / PVD',
        movement: 'Kvars',
        caliber: 'Swiss ETA E61.111',
        diameterMm: 34,
        thicknessMm: 7.4,
        waterResistance: '5 ATM (50m)',
        powerReserve: '42 oy (Batareya)',
        warranty: '3 Yil',
        price: 780,
        oldPrice: 890,
        rating: 4.93,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 8,
        dialColor: 'Marvarid (Mother of Pearl)',
        image: null
      },
      {
        id: 'JCO-009',
        brand: 'JACO',
        series: 'JACO Sport',
        name: 'JACO Sport Regatta Chronograph',
        category: 'Xronograf',
        gender: 'Erkaklar',
        caseMaterial: "Po'lat",
        strapMaterial: 'Kauchuk',
        materialGroup: 'Kauchuk',
        movement: 'Kvars',
        caliber: 'Swiss ETA G10.212',
        diameterMm: 44,
        thicknessMm: 12.2,
        waterResistance: '20 ATM (200m)',
        powerReserve: '38 oy (Batareya)',
        warranty: '3 Yil',
        price: 640,
        oldPrice: null,
        rating: 4.86,
        isNew: false,
        isLimited: false,
        isJaco: true,
        priority: 9,
        dialColor: 'Qizil-qora',
        image: null
      },
      {
        id: 'JCO-010',
        brand: 'JACO',
        series: 'JACO Dress',
        name: 'JACO Dress Sovereign Roman',
        category: 'Klassik',
        gender: 'Erkaklar',
        caseMaterial: 'Oltin / PVD',
        strapMaterial: 'Charm',
        materialGroup: 'Oltin / PVD',
        movement: 'Avtomatik',
        caliber: 'Cal. JACO-2892-A2',
        diameterMm: 40,
        thicknessMm: 8.9,
        waterResistance: '5 ATM (50m)',
        powerReserve: '56 soat',
        warranty: '5 Yil',
        price: 2150,
        oldPrice: 2400,
        rating: 4.91,
        isNew: false,
        isLimited: true,
        isJaco: true,
        priority: 10,
        dialColor: 'Shampan oltin',
        image: null
      },
      {
        id: 'JCO-011',
        brand: 'JACO',
        series: 'JACO Ladies',
        name: 'JACO Ladies Milanese Silver Mesh',
        category: 'Minimalist',
        gender: 'Ayollar',
        caseMaterial: 'Kumush',
        strapMaterial: 'Kumush',
        materialGroup: 'Kumush',
        movement: 'Kvars',
        caliber: 'Swiss Ronda 763',
        diameterMm: 32,
        thicknessMm: 6.5,
        waterResistance: '3 ATM (30m)',
        powerReserve: '40 oy (Batareya)',
        warranty: '3 Yil',
        price: 420,
        oldPrice: null,
        rating: 4.89,
        isNew: true,
        isLimited: false,
        isJaco: true,
        priority: 11,
        dialColor: 'Kumushrang quyosh nurli',
        image: null
      },
      {
        id: 'JCO-012',
        brand: 'JACO',
        series: 'JACO Heritage',
        name: 'JACO Heritage Gold Chronograph 1954',
        category: 'Xronograf',
        gender: 'Erkaklar',
        caseMaterial: 'Oltin / PVD',
        strapMaterial: 'Charm',
        materialGroup: 'Charm',
        movement: 'Mexanik',
        caliber: 'Cal. JACO-1861 Column Wheel',
        diameterMm: 40,
        thicknessMm: 11.4,
        waterResistance: '5 ATM (50m)',
        powerReserve: '62 soat',
        warranty: '5 Yil',
        price: 4350,
        oldPrice: 4800,
        rating: 4.97,
        isNew: true,
        isLimited: true,
        isJaco: true,
        priority: 12,
        dialColor: 'Jigarrang-oltin',
        image: null
      }
    ];

    flagships.forEach((f) => {
      const img = selectWatchImage(f.category, f.materialGroup, f.gender);
      watches.push({
        ...f,
        image: img,
        description: buildWatchDescription(f)
      });
    });

    // 2. Programmatic Generator for Remaining 228 Watches (Total = 240 Unique Watches)
    const editionSuffixes = [
      'Atelier', 'Signature', 'Grand Prix', 'Meridian', 'Eclipse', 'Monarch',
      'Nocturne', 'Vanguard', 'Alpinist', 'Observatoire', 'Prestige', 'Solstice',
      'Sovereign', 'Imperium', 'Horizon', 'Regency', 'Virtuoso', 'Calibre',
      'Vitesse', 'Édition Noire', 'Veritas', 'Luminor', 'Aurelia', 'Zenithal'
    ];

    const dialColors = [
      "To'q ko'k", 'Antratsit qora', 'Kumushrang oq', 'Zumrad yashil',
      'Shampan oltin', 'Bordo', 'Grafit kulrang', 'Fil suyagi'
    ];

    const seriesCategoryMap = {
      'JACO Heritage': ['Klassik', 'Mexanik', 'Xronograf'],
      'JACO Chrono': ['Xronograf', 'Sport / Diver'],
      'JACO Classic': ['Klassik', 'Kvars', 'Mexanik'],
      'JACO Sport': ['Sport / Diver', 'Xronograf', 'Kvars'],
      'JACO Titanium': ['Sport / Diver', 'GMT', 'Xronograf'],
      'JACO Slim': ['Minimalist', 'Kvars', 'Klassik'],
      'JACO GMT': ['GMT', 'Mexanik'],
      'JACO Dress': ['Klassik', 'Minimalist', 'Mexanik'],
      'JACO Skeleton': ['Skelet', 'Mexanik'],
      'JACO Ladies': ['Klassik', 'Minimalist', 'Kvars']
    };

    const totalTarget = 240;
    for (let i = 13; i <= totalTarget; i++) {
      // First 128 models belong to JACO, next 112 belong to curated companion brands
      const isJaco = i <= 128;
      const series = isJaco
        ? JACO_SERIES[(i - 13) % JACO_SERIES.length]
        : PARTNER_BRANDS[(i - 129) % PARTNER_BRANDS.length];
      const brand = isJaco ? 'JACO' : series;

      const possibleCats = isJaco
        ? seriesCategoryMap[series]
        : CATEGORIES;
      const category = possibleCats[(i * 3) % possibleCats.length];

      let gender = 'Erkaklar';
      if (series === 'JACO Ladies' || (!isJaco && i % 5 === 0)) {
        gender = 'Ayollar';
      } else if (category === 'Minimalist' && i % 3 === 0) {
        gender = 'Uniseks';
      }

      // Match material realistically to category/series
      let materialGroup = MATERIALS[(i * 7) % MATERIALS.length];
      if (series === 'JACO Titanium') materialGroup = 'Titan';
      if (category === 'Sport / Diver' && materialGroup === 'Charm') materialGroup = 'Kauchuk';
      if (category === 'Klassik' && materialGroup === 'Kauchuk') materialGroup = 'Charm';
      if (category === 'Minimalist' && materialGroup === 'Kauchuk') materialGroup = 'Charm';

      const caseMaterial =
        materialGroup === 'Charm' || materialGroup === 'Kauchuk'
          ? (i % 2 === 0 ? "Po'lat" : 'Titan')
          : materialGroup;
      const strapMaterial =
        materialGroup === 'Oltin / PVD'
          ? (i % 2 === 0 ? 'Charm' : 'Oltin / PVD')
          : materialGroup;

      // Movement logic
      let movement = MOVEMENTS[(i * 5) % MOVEMENTS.length];
      if (category === 'Kvars') movement = 'Kvars';
      else if (category === 'Skelet') movement = i % 3 === 0 ? 'Tourbillon' : 'Avtomatik';
      else if (category === 'Mexanik') movement = i % 2 === 0 ? 'Avtomatik' : 'Mexanik';
      else if (category === 'Minimalist' && i % 2 === 0) movement = 'Kvars';
      else if (movement === 'Tourbillon' && !isJaco) movement = 'Chronometer';

      // Diameter & thickness
      const diameterMm =
        gender === 'Ayollar'
          ? 32 + (i % 5) // 32-36mm
          : category === 'Minimalist' || series === 'JACO Slim'
          ? 38 + (i % 3) // 38-40mm
          : category === 'Sport / Diver' || category === 'Xronograf'
          ? 41 + (i % 4) // 41-44mm
          : 39 + (i % 3); // 39-41mm

      const thicknessMm =
        series === 'JACO Slim' || category === 'Minimalist'
          ? Number((5.8 + (i % 4) * 0.4).toFixed(1))
          : category === 'Sport / Diver' || category === 'Xronograf'
          ? Number((11.5 + (i % 5) * 0.4).toFixed(1))
          : Number((8.4 + (i % 5) * 0.5).toFixed(1));

      // Water resistance
      const waterResistance =
        category === 'Sport / Diver'
          ? i % 2 === 0 ? '30 ATM (300m)' : '20 ATM (200m)'
          : category === 'GMT' || category === 'Xronograf'
          ? '10 ATM (100m)'
          : category === 'Minimalist'
          ? '3 ATM (30m)'
          : '5 ATM (50m)';

      // Realistic luxury pricing ($160 to $11,500)
      let basePrice = 240;
      if (movement === 'Kvars') basePrice = 175 + (i % 9) * 45;
      else if (movement === 'Mexanik') basePrice = 690 + (i % 10) * 140;
      else if (movement === 'Avtomatik') basePrice = 980 + (i % 12) * 190;
      else if (movement === 'Chronometer') basePrice = 1850 + (i % 11) * 260;
      else if (movement === 'Tourbillon') basePrice = 4900 + (i % 8) * 750;

      if (materialGroup === 'Oltin / PVD') basePrice += 420;
      if (materialGroup === 'Titan') basePrice += 260;
      if (isJaco) basePrice = Math.round(basePrice * 1.05);

      // Round price nicely to nearest 10
      const price = Math.round(basePrice / 10) * 10;
      const hasDiscount = i % 4 === 0;
      const oldPrice = hasDiscount ? Math.round((price * 1.16) / 10) * 10 : null;

      const suffix = editionSuffixes[(i * 3) % editionSuffixes.length];
      const refNum = 100 + i;
      const shortBrand = isJaco ? series : brand.split(' ')[0];
      const name = `${shortBrand} ${suffix} ${refNum}`;

      const caliber =
        movement === 'Kvars'
          ? `Swiss Ronda ${700 + (i % 80)}`
          : isJaco
          ? `Cal. JACO-${2800 + (i * 11) % 900}`
          : `Cal. SW-${200 + (i * 7) % 350}`;

      const powerReserve =
        movement === 'Kvars'
          ? `${36 + (i % 18)} oy (Batareya)`
          : `${48 + (i % 34)} soat`;

      const warranty = isJaco ? (price >= 1000 ? '5 Yil' : '3 Yil') : '2 Yil';
      const rating = Number((4.62 + ((i * 13) % 38) / 100).toFixed(2));
      const isNew = i <= 38 || i % 7 === 0;
      const isLimited = price >= 3200 || i % 15 === 0;
      const dialColor = dialColors[i % dialColors.length];
      const id = `${isJaco ? 'JCO' : 'HTL'}-${String(i).padStart(3, '0')}`;

      const watchObj = {
        id,
        brand,
        series,
        name,
        category,
        gender,
        caseMaterial,
        strapMaterial,
        materialGroup,
        movement,
        caliber,
        diameterMm,
        thicknessMm,
        waterResistance,
        powerReserve,
        warranty,
        price,
        oldPrice,
        rating,
        isNew,
        isLimited,
        isJaco,
        priority: isJaco ? i : 1000 + i,
        dialColor,
        image: selectWatchImage(category, materialGroup, gender, i)
      };

      watchObj.description = buildWatchDescription(watchObj);
      watches.push(watchObj);
    }

    return watches;
  }

  function buildWatchDescription(w) {
    return `${w.series} kolleksiyasiga mansub ${w.name} — tirnalishga chidamli safir shisha, ${w.diameterMm} mm ${w.caseMaterial.toLowerCase()} korpus va ${w.caliber} aniqlikdagi ${w.movement.toLowerCase()} mexanizmi bilan jihozlangan. ${w.waterResistance} suv o'tkazmaslik darajasi va ${w.strapMaterial.toLowerCase()} tasma kundalik hamda rasmiy uslub uchun mukammal muvozanat yaratadi.`;
  }

  const WATCHES = generateWatchCatalog();

  /* ------------------------------------------------------------------------
     4. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
     ------------------------------------------------------------------------ */
  const STORAGE_KEYS = {
    CART: 'jaco_time_cart',
    WISHLIST: 'jaco_time_wishlist',
    COMPARE: 'jaco_time_compare',
    ORDERS: 'jaco_time_orders',
    PROMO: 'jaco_time_promo',
    THEME: 'jaco_time_theme',
    LANG: 'jaco_time_lang',
    AI_CHAT: 'jaco_time_ai_chat',
    AI_MEMORY: 'jaco_time_ai_memory',
    AI_SETTINGS: 'jaco_time_ai_settings'
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Ignore storage quota issues gracefully */
    }
  }

  const state = {
    lang: readStorage(STORAGE_KEYS.LANG, 'uz'),
    theme: readStorage(STORAGE_KEYS.THEME, 'light'),
    cart: readStorage(STORAGE_KEYS.CART, []),
    wishlist: readStorage(STORAGE_KEYS.WISHLIST, []),
    compare: readStorage(STORAGE_KEYS.COMPARE, []),
    orders: readStorage(STORAGE_KEYS.ORDERS, []),
    promoCode: readStorage(STORAGE_KEYS.PROMO, ''),
    filters: {
      search: '',
      brand: 'all', // 'all' (JACO first), 'JACO_ALL', or specific series/brand
      category: 'all',
      gender: 'all',
      material: 'all',
      movement: 'all',
      minPrice: 0,
      maxPrice: 12500,
      sort: 'jaco-priority'
    },
    currentPage: 1,
    perPage: 24,
    ai: {
      chatHistory: readStorage(STORAGE_KEYS.AI_CHAT, []),
      memory: readStorage(STORAGE_KEYS.AI_MEMORY, {
        budgetMin: null,
        budgetMax: null,
        category: null,
        material: null,
        movement: null,
        gender: null,
        occasion: null,
        preferJaco: true,
        shownIds: [],
        turns: 0
      }),
      settings: readStorage(STORAGE_KEYS.AI_SETTINGS, {
        voiceEnabled: true,
        speechLang: 'uz-UZ',
        speechRate: 1.0,
        voiceURI: '',
        apiKey: '',
        apiEndpoint: 'https://api.openai.com/v1/chat/completions'
      }),
      autoVoiceActive: false,
      isListening: false,
      isSpeaking: false,
      recognition: null
    }
  };

  /* ------------------------------------------------------------------------
     5. DOM ELEMENTS CACHE
     ------------------------------------------------------------------------ */
  const el = {
    liveClockTashkent: document.getElementById('liveClockTashkent'),
    liveClockGeneva: document.getElementById('liveClockGeneva'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    langBtns: document.querySelectorAll('.lang-btn'),
    heroShowcase: document.getElementById('heroShowcase'),
    heroTotalWatches: document.getElementById('heroTotalWatches'),
    jacoLinesStrip: document.getElementById('jacoLinesStrip'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    brandSelect: document.getElementById('brandSelect'),
    categoryFilterList: document.getElementById('categoryFilterList'),
    genderFilterGroup: document.getElementById('genderFilterGroup'),
    materialFilterList: document.getElementById('materialFilterList'),
    movementSelect: document.getElementById('movementSelect'),
    minPriceInput: document.getElementById('minPriceInput'),
    maxPriceInput: document.getElementById('maxPriceInput'),
    maxPriceSlider: document.getElementById('maxPriceSlider'),
    priceRangeReadout: document.getElementById('priceRangeReadout'),
    sortSelect: document.getElementById('sortSelect'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    activeFiltersBar: document.getElementById('activeFiltersBar'),
    catalogHeading: document.getElementById('catalogHeading'),
    collectionKicker: document.getElementById('collectionKicker'),
    resultsMeta: document.getElementById('resultsMeta'),
    watchesGrid: document.getElementById('watchesGrid'),
    emptyState: document.getElementById('emptyState'),
    paginationBar: document.getElementById('paginationBar'),

    compareCountBadge: document.getElementById('compareCountBadge'),
    wishlistCountBadge: document.getElementById('wishlistCountBadge'),
    cartCountBadge: document.getElementById('cartCountBadge'),
    floatingCompareBar: document.getElementById('floatingCompareBar'),
    compareBarNames: document.getElementById('compareBarNames'),
    openCompareBarBtn: document.getElementById('openCompareBarBtn'),
    clearCompareBtn: document.getElementById('clearCompareBtn'),

    quickViewModal: document.getElementById('quickViewModal'),
    quickViewBody: document.getElementById('quickViewBody'),
    compareModal: document.getElementById('compareModal'),
    compareModalBody: document.getElementById('compareModalBody'),
    wishlistModal: document.getElementById('wishlistModal'),
    wishlistModalBody: document.getElementById('wishlistModalBody'),
    ordersModal: document.getElementById('ordersModal'),
    ordersModalBody: document.getElementById('ordersModalBody'),
    checkoutModal: document.getElementById('checkoutModal'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutSummaryBox: document.getElementById('checkoutSummaryBox'),

    cartDrawerBackdrop: document.getElementById('cartDrawerBackdrop'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    promoCodeInput: document.getElementById('promoCodeInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    promoStatusMsg: document.getElementById('promoStatusMsg'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartDiscountRow: document.getElementById('cartDiscountRow'),
    cartDiscountVal: document.getElementById('cartDiscountVal'),
    cartFinalTotal: document.getElementById('cartFinalTotal'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),

    aiStudioBackdrop: document.getElementById('aiStudioBackdrop'),
    aiVoiceOrb: document.getElementById('aiVoiceOrb'),
    aiStatusText: document.getElementById('aiStatusText'),
    aiVoiceToggleBtn: document.getElementById('aiVoiceToggleBtn'),
    aiVoiceIcon: document.getElementById('aiVoiceIcon'),
    aiExpandBtn: document.getElementById('aiExpandBtn'),
    aiSettingsToggleBtn: document.getElementById('aiSettingsToggleBtn'),
    aiResetChatBtn: document.getElementById('aiResetChatBtn'),
    aiCloseBtn: document.getElementById('aiCloseBtn'),
    aiStartAutoVoiceBtn: document.getElementById('aiStartAutoVoiceBtn'),
    aiAutoVoiceLabel: document.getElementById('aiAutoVoiceLabel'),
    aiStopAutoVoiceBtn: document.getElementById('aiStopAutoVoiceBtn'),
    aiWaveform: document.getElementById('aiWaveform'),
    aiSpeechLangSelect: document.getElementById('aiSpeechLangSelect'),
    aiMemoryChips: document.getElementById('aiMemoryChips'),
    aiClearMemoryBtn: document.getElementById('aiClearMemoryBtn'),
    aiSettingsDrawer: document.getElementById('aiSettingsDrawer'),
    aiSpeechVoiceSelect: document.getElementById('aiSpeechVoiceSelect'),
    aiSpeechRateInput: document.getElementById('aiSpeechRateInput'),
    aiSpeechRateVal: document.getElementById('aiSpeechRateVal'),
    aiApiKeyInput: document.getElementById('aiApiKeyInput'),
    aiApiEndpointInput: document.getElementById('aiApiEndpointInput'),
    saveAiSettingsBtn: document.getElementById('saveAiSettingsBtn'),
    aiMessages: document.getElementById('aiMessages'),
    aiQuickPrompts: document.getElementById('aiQuickPrompts'),
    aiChatForm: document.getElementById('aiChatForm'),
    aiSingleMicBtn: document.getElementById('aiSingleMicBtn'),
    aiTextInput: document.getElementById('aiTextInput'),

    toastContainer: document.getElementById('toastContainer')
  };

  /* ------------------------------------------------------------------------
     6. UTILITIES (FORMATTING, I18N, TOASTS, LIVE CLOCK)
     ------------------------------------------------------------------------ */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.uz[key] || key;
  }

  function formatUSD(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  function updateHorologicalClocks() {
    const now = new Date();
    try {
      el.liveClockTashkent.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tashkent',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
      el.liveClockGeneva.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Zurich',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      }).format(now);
    } catch {
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      el.liveClockTashkent.textContent = `${hh}:${mm}:${ss}`;
      el.liveClockGeneva.textContent = `${hh}:${mm}:${ss}`;
    }
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    writeStorage(STORAGE_KEYS.THEME, theme);
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.setAttribute('lang', lang);
    writeStorage(STORAGE_KEYS.LANG, lang);

    el.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      const translated = t(key);
      if (translated) {
        if (translated.includes('<strong>')) {
          node.innerHTML = translated;
        } else {
          node.textContent = translated;
        }
      }
    });

    // Update select placeholders/options
    populateFilterOptions();
    renderQuickPrompts();
    renderCatalog();
    renderCart();
  }

  /* ------------------------------------------------------------------------
     7. HERO SHOWCASE & JACO SUB-LINES STRIP
     ------------------------------------------------------------------------ */
  function renderHeroShowcase() {
    const mainWatch = WATCHES[0]; // JACO Heritage Perpetual Automatic
    const side1 = WATCHES[1];     // JACO Chrono Master
    const side2 = WATCHES[3];     // JACO Skeleton Tourbillon

    el.heroTotalWatches.textContent = `${WATCHES.length}+`;

    el.heroShowcase.innerHTML = `
      <div class="hero-main-card" data-qv-id="${mainWatch.id}">
        <div class="hero-main-img-wrap">
          <span class="hero-flagship-tag">JACO FLAGSHIP #01</span>
          <img src="${mainWatch.image}" alt="${escapeHtml(mainWatch.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        </div>
        <div class="hero-main-info">
          <div>
            <span class="hero-main-series">${escapeHtml(mainWatch.series)}</span>
            <h3>${escapeHtml(mainWatch.name)}</h3>
            <p class="hero-main-specs">${escapeHtml(mainWatch.caliber)} • ${mainWatch.diameterMm}mm • ${escapeHtml(mainWatch.waterResistance)}</p>
          </div>
          <span class="hero-main-price tabular-nums">${formatUSD(mainWatch.price)}</span>
        </div>
      </div>

      <div class="hero-side-stack">
        ${[side1, side2]
          .map(
            (w) => `
          <div class="hero-mini-card" data-qv-id="${w.id}">
            <img src="${w.image}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
            <div class="hero-mini-meta">
              <span class="hero-mini-line">${escapeHtml(w.series)}</span>
              <div class="hero-mini-name">${escapeHtml(w.name)}</div>
              <div class="hero-mini-spec">${escapeHtml(w.movement)} • ${w.diameterMm}mm • ${escapeHtml(w.waterResistance)}</div>
              <div class="hero-mini-price tabular-nums">${formatUSD(w.price)}</div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    // JACO Sub-lines quick strip
    const lines = [
      { value: 'all', label: state.lang === 'ru' ? 'Все (JACO первые)' : state.lang === 'en' ? 'All (JACO First)' : 'Barchasi (JACO birinchi)' },
      { value: 'JACO_ALL', label: 'JACO (Barchasi)' },
      ...JACO_SERIES.map((s) => ({ value: s, label: s }))
    ];

    el.jacoLinesStrip.innerHTML = lines
      .map(
        (l) => `
        <button type="button" class="jaco-line-chip ${state.filters.brand === l.value ? 'active' : ''}" data-jaco-line="${escapeHtml(l.value)}">
          ${escapeHtml(l.label)}
        </button>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. SIDEBAR FILTERS INITIALIZATION & FILTERING ENGINE
     ------------------------------------------------------------------------ */
  function populateFilterOptions() {
    // Brand / Line select (JACO first)
    const currentBrand = state.filters.brand;
    el.brandSelect.innerHTML = `
      <option value="all">${escapeHtml(t('allBrandsOpt'))}</option>
      <option value="JACO_ALL">${escapeHtml(t('allJacoOpt'))}</option>
      <optgroup label="JACO Liniyalari">
        ${JACO_SERIES.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('')}
      </optgroup>
      <optgroup label="Hamkor Brendlar">
        ${PARTNER_BRANDS.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join('')}
      </optgroup>
    `;
    el.brandSelect.value = currentBrand;

    // Category pills
    const catAllLabel = state.lang === 'ru' ? 'Все' : state.lang === 'en' ? 'All' : 'Barchasi';
    el.categoryFilterList.innerHTML = [
      { value: 'all', label: catAllLabel },
      ...CATEGORIES.map((c) => ({ value: c, label: c }))
    ]
      .map(
        (c) => `
        <button type="button" class="filter-pill ${state.filters.category === c.value ? 'active' : ''}" data-cat="${escapeHtml(c.value)}">
          ${escapeHtml(c.label)}
        </button>
      `
      )
      .join('');

    // Material pills
    el.materialFilterList.innerHTML = [
      { value: 'all', label: catAllLabel },
      ...MATERIALS.map((m) => ({ value: m, label: m }))
    ]
      .map(
        (m) => `
        <button type="button" class="filter-pill ${state.filters.material === m.value ? 'active' : ''}" data-mat="${escapeHtml(m.value)}">
          ${escapeHtml(m.label)}
        </button>
      `
      )
      .join('');

    // Movement select
    const currentMov = state.filters.movement;
    el.movementSelect.innerHTML = `
      <option value="all">${escapeHtml(t('allMovOpt'))}</option>
      ${MOVEMENTS.map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('')}
    `;
    el.movementSelect.value = currentMov;
  }

  function getFilteredWatches() {
    const f = state.filters;
    const q = f.search.trim().toLowerCase();

    const filtered = WATCHES.filter((w) => {
      if (q) {
        const hay = `${w.name} ${w.series} ${w.brand} ${w.id} ${w.category} ${w.caliber} ${w.materialGroup} ${w.movement}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      if (f.brand === 'JACO_ALL') {
        if (!w.isJaco) return false;
      } else if (f.brand !== 'all') {
        if (w.series !== f.brand && w.brand !== f.brand) return false;
      }

      if (f.category !== 'all' && w.category !== f.category) return false;
      if (f.gender !== 'all' && w.gender !== f.gender) return false;
      if (
        f.material !== 'all' &&
        w.materialGroup !== f.material &&
        w.caseMaterial !== f.material &&
        w.strapMaterial !== f.material
      ) {
        return false;
      }
      if (f.movement !== 'all' && w.movement !== f.movement) return false;
      if (w.price < f.minPrice || w.price > f.maxPrice) return false;

      return true;
    });

    // Sort
    filtered.sort((a, b) => {
      if (f.sort === 'jaco-priority') {
        return a.priority - b.priority;
      }
      if (f.sort === 'price-asc') return a.price - b.price;
      if (f.sort === 'price-desc') return b.price - a.price;
      if (f.sort === 'newest') {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        return a.priority - b.priority;
      }
      if (f.sort === 'rating') return b.rating - a.rating;
      return a.priority - b.priority;
    });

    return filtered;
  }

  function renderActiveFilterChips() {
    const f = state.filters;
    const chips = [];

    if (f.search) chips.push({ key: 'search', label: `"${f.search}"` });
    if (f.brand !== 'all') chips.push({ key: 'brand', label: f.brand === 'JACO_ALL' ? 'JACO' : f.brand });
    if (f.category !== 'all') chips.push({ key: 'category', label: f.category });
    if (f.gender !== 'all') chips.push({ key: 'gender', label: f.gender });
    if (f.material !== 'all') chips.push({ key: 'material', label: f.material });
    if (f.movement !== 'all') chips.push({ key: 'movement', label: f.movement });
    if (f.minPrice > 0 || f.maxPrice < 12500) {
      chips.push({ key: 'price', label: `${formatUSD(f.minPrice)} – ${formatUSD(f.maxPrice)}` });
    }

    el.activeFiltersBar.innerHTML = chips
      .map(
        (c) => `
      <span class="active-chip">
        ${escapeHtml(c.label)}
        <button type="button" data-clear-chip="${c.key}" aria-label="Remove filter">&times;</button>
      </span>
    `
      )
      .join('');
  }

  function renderCatalog() {
    const filtered = getFilteredWatches();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const startIdx = (state.currentPage - 1) * state.perPage;
    const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

    // Update heading to reflect JACO priority
    const isJacoFocused =
      state.filters.brand === 'all' ||
      state.filters.brand === 'JACO_ALL' ||
      state.filters.brand.startsWith('JACO');
    el.catalogHeading.textContent = isJacoFocused ? t('jacoMainHeading') : t('allCatalogHeading');
    el.collectionKicker.textContent = isJacoFocused
      ? 'JACO MANUFACTURE PRIORITY'
      : escapeHtml(state.filters.brand.toUpperCase());

    const fromNum = total === 0 ? 0 : startIdx + 1;
    const toNum = startIdx + pageItems.length;
    el.resultsMeta.textContent = t('resultsMetaTpl')
      .replace('{total}', total)
      .replace('{from}', fromNum)
      .replace('{to}', toNum);

    el.priceRangeReadout.textContent = `${formatUSD(state.filters.minPrice)} – ${formatUSD(state.filters.maxPrice)}`;
    renderActiveFilterChips();

    // Update JACO strip active chip
    el.jacoLinesStrip.querySelectorAll('.jaco-line-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.jacoLine === state.filters.brand);
    });

    if (pageItems.length === 0) {
      el.watchesGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      el.paginationBar.innerHTML = '';
      return;
    }

    el.emptyState.classList.add('hidden');
    el.watchesGrid.innerHTML = pageItems.map(renderWatchCard).join('');
    renderPagination(totalPages);
  }

  function renderWatchCard(w) {
    const inWish = state.wishlist.includes(w.id);
    const inCompare = state.compare.includes(w.id);

    return `
      <article class="watch-card ${w.isJaco ? 'is-jaco' : ''}" data-watch-id="${w.id}">
        <div class="watch-media" data-qv-id="${w.id}">
          <div class="watch-badges">
            ${w.isJaco ? '<span class="badge-tag badge-jaco">JACO</span>' : ''}
            ${w.isNew ? '<span class="badge-tag badge-new">YANGI</span>' : ''}
            ${w.isLimited ? '<span class="badge-tag badge-limited">LIMITED</span>' : ''}
          </div>

          <div class="watch-top-actions">
            <button type="button" class="card-mini-btn ${inWish ? 'active' : ''}" data-wish-id="${w.id}" title="Sevimlilarga" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            <button type="button" class="card-mini-btn ${inCompare ? 'active' : ''}" data-compare-id="${w.id}" title="Solishtirish" aria-label="Compare">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>
              </svg>
            </button>
          </div>

          <img src="${w.image}" alt="${escapeHtml(w.name)}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />

          <div class="watch-hover-overlay">
            <button type="button" class="overlay-btn overlay-qv" data-qv-id="${w.id}">${escapeHtml(t('quickView'))}</button>
            <button type="button" class="overlay-btn overlay-cart" data-add-cart="${w.id}">${escapeHtml(t('addToCart'))}</button>
          </div>
        </div>

        <div class="watch-body">
          <div class="watch-line-row">
            <span class="watch-series">${escapeHtml(w.series)}</span>
            <span class="watch-rating tabular-nums">★ ${w.rating}</span>
          </div>
          <h3 class="watch-name" data-qv-id="${w.id}">${escapeHtml(w.name)}</h3>
          <div class="watch-specs-pills">
            <span class="spec-pill">${escapeHtml(w.movement)}</span>
            <span class="spec-pill">${w.diameterMm}mm</span>
            <span class="spec-pill">${escapeHtml(w.waterResistance.split(' ')[0] + ' ' + w.waterResistance.split(' ')[1])}</span>
            <span class="spec-pill">${escapeHtml(w.materialGroup)}</span>
          </div>
          <div class="watch-footer">
            <div>
              <span class="watch-price tabular-nums">${formatUSD(w.price)}</span>
              ${w.oldPrice ? `<span class="watch-old-price tabular-nums">${formatUSD(w.oldPrice)}</span>` : ''}
            </div>
            <button type="button" class="card-add-inline" data-add-cart="${w.id}">+ ${escapeHtml(t('addToCart'))}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderPagination(totalPages) {
    if (totalPages <= 1) {
      el.paginationBar.innerHTML = '';
      return;
    }

    const curr = state.currentPage;
    const buttons = [];

    buttons.push(
      `<button type="button" class="page-btn" data-page="${curr - 1}" ${curr === 1 ? 'disabled' : ''}>&larr;</button>`
    );

    const pagesToShow = new Set([1, totalPages, curr - 1, curr, curr + 1]);
    const sortedPages = [...pagesToShow].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);

    let last = 0;
    for (const p of sortedPages) {
      if (last && p - last > 1) {
        buttons.push('<span class="page-dots">...</span>');
      }
      buttons.push(
        `<button type="button" class="page-btn tabular-nums ${p === curr ? 'active' : ''}" data-page="${p}">${p}</button>`
      );
      last = p;
    }

    buttons.push(
      `<button type="button" class="page-btn" data-page="${curr + 1}" ${curr === totalPages ? 'disabled' : ''}>&rarr;</button>`
    );

    el.paginationBar.innerHTML = buttons.join('');
  }

  function resetAllFilters() {
    state.filters = {
      search: '',
      brand: 'all',
      category: 'all',
      gender: 'all',
      material: 'all',
      movement: 'all',
      minPrice: 0,
      maxPrice: 12500,
      sort: 'jaco-priority'
    };
    state.currentPage = 1;
    el.searchInput.value = '';
    el.brandSelect.value = 'all';
    el.movementSelect.value = 'all';
    el.minPriceInput.value = 0;
    el.maxPriceInput.value = 12500;
    el.maxPriceSlider.value = 12500;
    el.sortSelect.value = 'jaco-priority';

    el.genderFilterGroup.querySelectorAll('.seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.gender === 'all');
    });
    populateFilterOptions();
    renderCatalog();
  }

  /* ------------------------------------------------------------------------
     9. MODALS: QUICK VIEW, COMPARE, WISHLIST, ORDERS, CART & CHECKOUT
     ------------------------------------------------------------------------ */
  function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function openQuickView(watchId) {
    const w = WATCHES.find((item) => item.id === watchId);
    if (!w) return;
    const inWish = state.wishlist.includes(w.id);
    const inCompare = state.compare.includes(w.id);

    el.quickViewBody.innerHTML = `
      <div class="qv-img-box">
        <img src="${w.image}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
      </div>
      <div>
        <div class="qv-brand-row">
          <span class="badge-tag badge-jaco">${escapeHtml(w.series)}</span>
          <span class="qv-sku tabular-nums">REF: ${escapeHtml(w.id)} • ★ ${w.rating}</span>
        </div>
        <h2 class="qv-title" id="qvTitle">${escapeHtml(w.name)}</h2>
        <div class="qv-price-row">
          <span class="qv-price tabular-nums">${formatUSD(w.price)}</span>
          ${w.oldPrice ? `<span class="watch-old-price tabular-nums">${formatUSD(w.oldPrice)}</span>` : ''}
        </div>
        <p class="qv-desc">${escapeHtml(w.description)}</p>

        <div class="qv-specs-grid">
          <div class="qv-spec-item"><span>Mexanizm / Kalibr</span><strong>${escapeHtml(w.movement)} (${escapeHtml(w.caliber)})</strong></div>
          <div class="qv-spec-item"><span>Korpus diametri</span><strong>${w.diameterMm} mm (Qalinligi ${w.thicknessMm} mm)</strong></div>
          <div class="qv-spec-item"><span>Suv o'tkazmasligi</span><strong>${escapeHtml(w.waterResistance)}</strong></div>
          <div class="qv-spec-item"><span>Korpus / Tasma</span><strong>${escapeHtml(w.caseMaterial)} / ${escapeHtml(w.strapMaterial)}</strong></div>
          <div class="qv-spec-item"><span>Quvvat zaxirasi</span><strong>${escapeHtml(w.powerReserve)}</strong></div>
          <div class="qv-spec-item"><span>Rasmiy kafolat</span><strong>${escapeHtml(w.warranty)} • Safir shisha</strong></div>
        </div>

        <div class="qv-actions">
          <button type="button" class="btn btn-primary" data-add-cart="${w.id}">${escapeHtml(t('addToCart'))}</button>
          <button type="button" class="btn btn-glass" data-wish-id="${w.id}">${inWish ? '♥ Sevimlilarda' : '♡ Sevimlilarga'}</button>
          <button type="button" class="btn btn-ghost" data-compare-id="${w.id}">${inCompare ? '✓ Solishtirishda' : '⇄ Solishtirish'}</button>
        </div>
      </div>
    `;

    openModal('quickViewModal');
  }

  /* --- Cart --- */
  function addToCart(watchId, openDrawer = false) {
    const w = WATCHES.find((item) => item.id === watchId);
    if (!w) return;
    const existing = state.cart.find((item) => item.id === watchId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: watchId, qty: 1 });
    }
    writeStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    showToast(`${w.name} — ${t('addedToCart')}`);
    if (openDrawer) openCartDrawer();
  }

  function updateCartQty(watchId, delta) {
    const idx = state.cart.findIndex((i) => i.id === watchId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    writeStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
  }

  function getCartCalculations() {
    let subtotal = 0;
    let totalCount = 0;
    const items = [];

    for (const c of state.cart) {
      const w = WATCHES.find((item) => item.id === c.id);
      if (w) {
        subtotal += w.price * c.qty;
        totalCount += c.qty;
        items.push({ watch: w, qty: c.qty });
      }
    }

    const promoActive = state.promoCode.toUpperCase() === 'JACO15';
    const discount = promoActive ? Math.round(subtotal * 0.15) : 0;
    const finalTotal = Math.max(0, subtotal - discount);

    return { items, totalCount, subtotal, discount, finalTotal, promoActive };
  }

  function renderCart() {
    const calc = getCartCalculations();
    el.cartCountBadge.textContent = calc.totalCount;

    if (calc.items.length === 0) {
      el.cartItemsContainer.innerHTML = `<p class="empty-cart-note">${escapeHtml(t('emptyCart'))}</p>`;
    } else {
      el.cartItemsContainer.innerHTML = calc.items
        .map(
          ({ watch, qty }) => `
        <div class="cart-item">
          <img src="${watch.image}" alt="${escapeHtml(watch.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
          <div class="cart-item-info">
            <div class="cart-item-name">${escapeHtml(watch.name)}</div>
            <div class="cart-item-meta">${escapeHtml(watch.series)} • ${formatUSD(watch.price)}</div>
            <div class="cart-item-controls">
              <div class="qty-box">
                <button type="button" data-cart-dec="${watch.id}">-</button>
                <span class="tabular-nums">${qty}</span>
                <button type="button" data-cart-inc="${watch.id}">+</button>
              </div>
              <strong class="tabular-nums">${formatUSD(watch.price * qty)}</strong>
              <button type="button" class="reset-filters-btn" data-cart-rem="${watch.id}">&times;</button>
            </div>
          </div>
        </div>
      `
        )
        .join('');
    }

    el.cartSubtotal.textContent = formatUSD(calc.subtotal);
    if (calc.promoActive && calc.subtotal > 0) {
      el.cartDiscountRow.classList.remove('hidden');
      el.cartDiscountVal.textContent = `-${formatUSD(calc.discount)}`;
      el.promoCodeInput.value = 'JACO15';
      el.promoStatusMsg.textContent = '✓ JACO15 faollashtirildi (-15% chegirma)';
      el.promoStatusMsg.className = 'promo-status ok';
    } else {
      el.cartDiscountRow.classList.add('hidden');
      if (!state.promoCode) el.promoStatusMsg.textContent = '';
    }
    el.cartFinalTotal.textContent = formatUSD(calc.finalTotal);
  }

  function openCartDrawer() {
    renderCart();
    el.cartDrawerBackdrop.classList.remove('hidden');
  }

  function closeCartDrawer() {
    el.cartDrawerBackdrop.classList.add('hidden');
  }

  function applyPromoCode() {
    const code = el.promoCodeInput.value.trim().toUpperCase();
    if (code === 'JACO15') {
      state.promoCode = 'JACO15';
      writeStorage(STORAGE_KEYS.PROMO, 'JACO15');
      el.promoStatusMsg.textContent = '✓ JACO15 promo-kodi qabul qilindi (-15%)';
      el.promoStatusMsg.className = 'promo-status ok';
      renderCart();
      showToast('JACO15 promo-kodi faollashtirildi (-15%)');
    } else if (!code) {
      state.promoCode = '';
      writeStorage(STORAGE_KEYS.PROMO, '');
      el.promoStatusMsg.textContent = '';
      renderCart();
    } else {
      el.promoStatusMsg.textContent = 'Promo-kod topilmadi. JACO15 kodini sinab ko‘ring.';
      el.promoStatusMsg.className = 'promo-status err';
    }
  }

  /* --- Wishlist --- */
  function toggleWishlist(watchId) {
    const idx = state.wishlist.indexOf(watchId);
    if (idx === -1) {
      state.wishlist.push(watchId);
      showToast('Sevimlilarga saqlandi');
    } else {
      state.wishlist.splice(idx, 1);
      showToast('Sevimlilardan olib tashlandi');
    }
    writeStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
    updateBadges();
    renderCatalog();
    if (!el.wishlistModal.classList.contains('hidden')) renderWishlistModal();
  }

  function renderWishlistModal() {
    const list = WATCHES.filter((w) => state.wishlist.includes(w.id));
    if (list.length === 0) {
      el.wishlistModalBody.innerHTML = `<p>${escapeHtml(t('emptyWishlist'))}</p>`;
      return;
    }
    el.wishlistModalBody.innerHTML = list
      .map(
        (w) => `
      <div class="wishlist-item-row">
        <img src="${w.image}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
        <div style="flex:1">
          <span class="watch-series">${escapeHtml(w.series)}</span>
          <h4>${escapeHtml(w.name)}</h4>
          <small>${escapeHtml(w.movement)} • ${w.diameterMm}mm • ${escapeHtml(w.waterResistance)}</small>
        </div>
        <strong class="tabular-nums">${formatUSD(w.price)}</strong>
        <button type="button" class="btn btn-primary btn-sm" data-add-cart="${w.id}">${escapeHtml(t('addToCart'))}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-wish-id="${w.id}">&times;</button>
      </div>
    `
      )
      .join('');
  }

  /* --- Compare (2-3 watches side-by-side) --- */
  function toggleCompare(watchId) {
    const idx = state.compare.indexOf(watchId);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
      showToast('Solishtirish ro‘yxatidan o‘chirildi');
    } else {
      if (state.compare.length >= 3) {
        showToast('Maksimal 3 ta soatni solishtirish mumkin. Birinchisi almashtirildi.');
        state.compare.shift();
      }
      state.compare.push(watchId);
      showToast('Solishtirish ro‘yxatiga qo‘shildi');
    }
    writeStorage(STORAGE_KEYS.COMPARE, state.compare);
    updateBadges();
    renderCatalog();
  }

  function renderCompareModal() {
    const list = WATCHES.filter((w) => state.compare.includes(w.id));
    if (list.length === 0) {
      el.compareModalBody.innerHTML = `<p>Solishtirish uchun kamida 2 ta soat tanlang (soat kartochkasidagi ⇄ tugmasi orqali).</p>`;
      openModal('compareModal');
      return;
    }

    const minPrice = Math.min(...list.map((w) => w.price));
    const maxRating = Math.max(...list.map((w) => w.rating));

    el.compareModalBody.innerHTML = `
      <table class="compare-table">
        <thead>
          <tr>
            <th>Model</th>
            ${list
              .map(
                (w) => `
              <td>
                <div class="compare-head-card">
                  <img src="${w.image}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                  <span class="watch-series">${escapeHtml(w.series)}</span>
                  <strong>${escapeHtml(w.name)}</strong>
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn btn-primary btn-sm" data-add-cart="${w.id}">${escapeHtml(t('addToCart'))}</button>
                    <button type="button" class="btn btn-ghost btn-sm" data-compare-id="${w.id}">&times;</button>
                  </div>
                </div>
              </td>
            `
              )
              .join('')}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Narxi</th>
            ${list.map((w) => `<td class="tabular-nums ${w.price === minPrice && list.length > 1 ? 'compare-best' : ''}">${formatUSD(w.price)}</td>`).join('')}
          </tr>
          <tr>
            <th>Mexanizm &amp; Kalibr</th>
            ${list.map((w) => `<td>${escapeHtml(w.movement)} — ${escapeHtml(w.caliber)}</td>`).join('')}
          </tr>
          <tr>
            <th>Korpus / Tasma</th>
            ${list.map((w) => `<td>${escapeHtml(w.caseMaterial)} / ${escapeHtml(w.strapMaterial)}</td>`).join('')}
          </tr>
          <tr>
            <th>O'lchami</th>
            ${list.map((w) => `<td class="tabular-nums">${w.diameterMm} mm × ${w.thicknessMm} mm</td>`).join('')}
          </tr>
          <tr>
            <th>Suv o'tkazmasligi</th>
            ${list.map((w) => `<td>${escapeHtml(w.waterResistance)}</td>`).join('')}
          </tr>
          <tr>
            <th>Quvvat zaxirasi</th>
            ${list.map((w) => `<td>${escapeHtml(w.powerReserve)}</td>`).join('')}
          </tr>
          <tr>
            <th>Kafolat</th>
            ${list.map((w) => `<td>${escapeHtml(w.warranty)}</td>`).join('')}
          </tr>
          <tr>
            <th>Reyting</th>
            ${list.map((w) => `<td class="tabular-nums ${w.rating === maxRating && list.length > 1 ? 'compare-best' : ''}">★ ${w.rating}</td>`).join('')}
          </tr>
        </tbody>
      </table>
    `;
    openModal('compareModal');
  }

  /* --- Checkout & Order History --- */
  function openCheckoutModal() {
    const calc = getCartCalculations();
    if (calc.items.length === 0) {
      showToast('Savatchangiz bo‘sh!');
      return;
    }

    el.checkoutSummaryBox.innerHTML = `
      <h4 style="margin-bottom:10px;font-family:var(--font-serif);">Buyurtma tarkibi (${calc.totalCount})</h4>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
        ${calc.items
          .map(
            ({ watch, qty }) => `
          <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
            <span>${escapeHtml(watch.name)} × ${qty}</span>
            <strong class="tabular-nums">${formatUSD(watch.price * qty)}</strong>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="border-top:1px solid var(--border-light);padding-top:10px;display:flex;flex-direction:column;gap:4px;">
        <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
          <span>Jami:</span><span class="tabular-nums">${formatUSD(calc.subtotal)}</span>
        </div>
        ${
          calc.promoActive
            ? `<div style="display:flex;justify-content:space-between;font-size:0.84rem;color:var(--accent-emerald);"><span>JACO15 (-15%):</span><span class="tabular-nums">-${formatUSD(calc.discount)}</span></div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;font-size:1.08rem;font-weight:700;margin-top:6px;">
          <span>To'lov:</span><span class="tabular-nums">${formatUSD(calc.finalTotal)}</span>
        </div>
      </div>
    `;

    closeCartDrawer();
    openModal('checkoutModal');
  }

  function submitOrder(e) {
    e.preventDefault();
    const calc = getCartCalculations();
    if (calc.items.length === 0) return;

    const order = {
      orderId: 'ORD-' + Date.now().toString().slice(-6),
      date: new Date().toLocaleString('uz-UZ'),
      customerName: document.getElementById('coName').value.trim(),
      phone: document.getElementById('coPhone').value.trim(),
      city: document.getElementById('coCity').value.trim(),
      payment: document.getElementById('coPayment').value,
      note: document.getElementById('coNote').value.trim(),
      promoApplied: calc.promoActive ? 'JACO15' : null,
      total: calc.finalTotal,
      items: calc.items.map((i) => ({ id: i.watch.id, name: i.watch.name, price: i.watch.price, qty: i.qty }))
    };

    state.orders.unshift(order);
    writeStorage(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    writeStorage(STORAGE_KEYS.CART, state.cart);
    renderCart();
    closeModal('checkoutModal');
    e.target.reset();
    showToast(`Buyurtma #${order.orderId} muvaffaqiyatli qabul qilindi!`);
    renderOrdersModal();
    openModal('ordersModal');
  }

  function renderOrdersModal() {
    if (state.orders.length === 0) {
      el.ordersModalBody.innerHTML = `<p>${escapeHtml(t('emptyOrders'))}</p>`;
      return;
    }
    el.ordersModalBody.innerHTML = state.orders
      .map(
        (ord) => `
      <div class="order-card">
        <div class="order-card-head">
          <strong>Buyurtma #${escapeHtml(ord.orderId)}</strong>
          <span class="tabular-nums">${escapeHtml(ord.date)}</span>
        </div>
        <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:8px;">
          Mijoz: ${escapeHtml(ord.customerName)} (${escapeHtml(ord.phone)}) • Manzil: ${escapeHtml(ord.city)}
        </p>
        <ul style="padding-left:18px;font-size:0.84rem;margin-bottom:8px;">
          ${ord.items.map((it) => `<li>${escapeHtml(it.name)} × ${it.qty} — ${formatUSD(it.price * it.qty)}</li>`).join('')}
        </ul>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="badge-tag badge-new">Tasdiqlangan</span>
          <strong class="tabular-nums">Jami: ${formatUSD(ord.total)}</strong>
        </div>
      </div>
    `
      )
      .join('');
  }

  function updateBadges() {
    el.wishlistCountBadge.textContent = state.wishlist.length;
    el.compareCountBadge.textContent = state.compare.length;

    if (state.compare.length > 0) {
      el.floatingCompareBar.classList.remove('hidden');
      const names = WATCHES.filter((w) => state.compare.includes(w.id))
        .map((w) => w.name)
        .join('  •  ');
      el.compareBarNames.textContent = names;
      el.openCompareBarBtn.textContent = `${t('compareNow')} (${state.compare.length}/3)`;
    } else {
      el.floatingCompareBar.classList.add('hidden');
    }
  }

  /* ------------------------------------------------------------------------
     10. JACO VOICE AI — AUTONOMOUS CONVERSATIONAL ENGINE & WEB SPEECH API
     ------------------------------------------------------------------------ */
  function openAiStudio() {
    el.aiStudioBackdrop.classList.remove('hidden');
    if (state.ai.chatHistory.length === 0) {
      pushAiGreeting();
    } else {
      renderAiMessages();
    }
    renderAiMemoryChips();
  }

  function closeAiStudio() {
    stopAutoVoiceMode();
    el.aiStudioBackdrop.classList.add('hidden');
  }

  function pushAiGreeting() {
    const greetings = {
      uz: "Assalomu alaykum! Men **JACO VOICE AI** — sizning shaxsiy soatsozlik maslahatchingizman. 240 dan ortiq noyob modellar, jumladan JACO flagmanlari orasidan aynan didingizga mos soatni topib beraman. Ayting-chi, soatni o'zingizga qidiryapsizmi yoki sovg'a uchunmi, va taxminiy byudjetingiz qancha?",
      ru: "Здравствуйте! Я **JACO VOICE AI** — ваш персональный часовой эксперт. Подберу идеальные часы среди 240+ моделей и флагманов JACO. Подскажите, вы ищете часы для себя или в подарок, и какой бюджет рассматриваете?",
      en: "Hello! I am **JACO VOICE AI**, your personal horology specialist. I can curate the finest match from our 240+ watches and JACO flagships. Tell me, are you shopping for yourself or a gift, and what budget or style do you prefer?"
    };
    const msg = {
      role: 'assistant',
      text: greetings[state.lang] || greetings.uz,
      watchIds: [WATCHES[0].id, WATCHES[1].id, WATCHES[6].id],
      ts: Date.now()
    };
    state.ai.chatHistory = [msg];
    writeStorage(STORAGE_KEYS.AI_CHAT, state.ai.chatHistory);
    renderAiMessages();
    return msg.text;
  }

  function renderQuickPrompts() {
    const prompts = {
      uz: [
        "Byudjetim $500 gacha, klassik charm tasmali JACO kerak",
        "Sport va suzish uchun suv o'tkazmaydigan soat tavsiya qil",
        "Sovg'aga $1500 atrofida avtomatik JACO soati",
        "Ayollar uchun nozik tilla yoki kumush soatlar",
        "JACO15 promo-kodi haqida ma'lumot ber"
      ],
      ru: [
        "Бюджет до $500, нужны классические JACO с кожаным ремешком",
        "Посоветуй водонепроницаемые спортивные часы",
        "Автоматические JACO в подарок до $1500",
        "Изящные женские золотые или серебряные часы"
      ],
      en: [
        "Classic leather JACO watch under $500",
        "Waterproof diver or sport watch recommendation",
        "Automatic JACO timepiece around $1500 for a gift",
        "Minimalist slim watch for everyday wear"
      ]
    };

    const list = prompts[state.lang] || prompts.uz;
    el.aiQuickPrompts.innerHTML = list
      .map((p) => `<button type="button" class="ai-prompt-chip">${escapeHtml(p)}</button>`)
      .join('');
  }

  function renderAiMemoryChips() {
    const m = state.ai.memory;
    const items = [];
    if (m.budgetMax) items.push(`Byudjet: ${m.budgetMin ? formatUSD(m.budgetMin) + '–' : '≤ '}${formatUSD(m.budgetMax)}`);
    if (m.category) items.push(`Tur: ${m.category}`);
    if (m.material) items.push(`Material: ${m.material}`);
    if (m.movement) items.push(`Mexanizm: ${m.movement}`);
    if (m.gender) items.push(`Auditoriya: ${m.gender}`);
    if (m.occasion) items.push(`Maqsad: ${m.occasion}`);

    if (items.length === 0) {
      el.aiMemoryChips.innerHTML = `<span class="mem-empty">${state.lang === 'ru' ? 'Предпочтения еще не заданы' : state.lang === 'en' ? 'No preferences saved yet' : 'Hali afzalliklar aniqlanmagan'}</span>`;
    } else {
      el.aiMemoryChips.innerHTML = items.map((i) => `<span class="mem-chip">${escapeHtml(i)}</span>`).join('');
    }
  }

  function renderAiMessages() {
    el.aiMessages.innerHTML = state.ai.chatHistory
      .map((m) => {
        const formattedText = escapeHtml(m.text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        let recHtml = '';
        if (m.watchIds && m.watchIds.length > 0) {
          const recWatches = m.watchIds
            .map((id) => WATCHES.find((w) => w.id === id))
            .filter(Boolean);
          if (recWatches.length > 0) {
            recHtml = `
              <div class="ai-rec-list">
                ${recWatches
                  .map(
                    (w) => `
                  <div class="ai-rec-card">
                    <div class="ai-rec-top">
                      <img src="${w.image}" alt="${escapeHtml(w.name)}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';" />
                      <div class="ai-rec-info">
                        <div class="ai-rec-line">${escapeHtml(w.series)}</div>
                        <div class="ai-rec-name">${escapeHtml(w.name)}</div>
                        <div class="ai-rec-specs">${escapeHtml(w.movement)} • ${w.diameterMm}mm • ${escapeHtml(w.waterResistance)}</div>
                        <div class="ai-rec-price tabular-nums">${formatUSD(w.price)}</div>
                      </div>
                    </div>
                    <div class="ai-rec-actions">
                      <button type="button" data-qv-id="${w.id}">${escapeHtml(t('quickView'))}</button>
                      <button type="button" data-add-cart="${w.id}">+ ${escapeHtml(t('addToCart'))}</button>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            `;
          }
        }

        return `
          <div class="ai-msg ${m.role}">
            <div class="ai-bubble">${formattedText}</div>
            ${recHtml}
          </div>
        `;
      })
      .join('');

    el.aiMessages.scrollTop = el.aiMessages.scrollHeight;
  }

  /**
   * NLP Intent & Entity Extraction (Uzbek, Russian, English)
   * Updates persistent AI memory and understands budget in USD or UZS millions.
   */
  function extractPreferencesFromText(rawText) {
    const text = rawText.toLowerCase();
    const mem = state.ai.memory;
    const detected = {};

    // 1. Budget extraction (USD or millions of so'm)
    const mlnMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:mln|million|миллион|миллиона)/i);
    const usdMatch = text.match(/(?:\$\s*(\d{2,5}))|(?:(\d{2,5})\s*(?:\$|dollar|usd|доллар|бакс))/i);
    const plainNumMatch = text.match(/\b(\d{3,5})\b/);

    if (mlnMatch) {
      const mln = parseFloat(mlnMatch[1].replace(',', '.'));
      // 1 USD ≈ 12,800 UZS
      const usdApprox = Math.round((mln * 1000000) / 12800);
      mem.budgetMax = Math.max(180, usdApprox);
      mem.budgetMin = Math.max(0, Math.round(mem.budgetMax * 0.45));
      detected.budget = true;
    } else if (usdMatch) {
      const val = parseInt(usdMatch[1] || usdMatch[2], 10);
      if (val >= 100 && val <= 20000) {
        mem.budgetMax = val;
        mem.budgetMin = text.includes('dan') || text.includes('atraf') || text.includes('around')
          ? Math.round(val * 0.65)
          : 0;
        detected.budget = true;
      }
    } else if (plainNumMatch && (text.includes('byudjet') || text.includes('narx') || text.includes('gacha') || text.includes('до') || text.includes('budget'))) {
      const val = parseInt(plainNumMatch[1], 10);
      if (val >= 100 && val <= 20000) {
        mem.budgetMax = val;
        detected.budget = true;
      }
    }

    if (/(arzon|hamyonbop|дешев|бюджетн|affordable|cheap)/i.test(text)) {
      mem.budgetMin = 0;
      mem.budgetMax = 500;
      detected.budget = true;
    } else if (/(qimmat|lyuks|premium|премиум|дорог|luxury|flagman)/i.test(text)) {
      mem.budgetMin = 1500;
      mem.budgetMax = 12000;
      detected.budget = true;
    }

    // 2. Watch Category / Style
    if (/(xronograf|chronograph|хронограф|sekundomer)/i.test(text)) {
      mem.category = 'Xronograf';
      detected.category = true;
    } else if (/(sport|diver|suzish|basseyn|suv|водо|дайв|waterproof|swim)/i.test(text)) {
      mem.category = 'Sport / Diver';
      detected.category = true;
    } else if (/(skelet|skeleton|ochiq|скелет|open)/i.test(text)) {
      mem.category = 'Skelet';
      detected.category = true;
    } else if (/(minimalist|ingichka|slim|yupqa|минимал|тонк)/i.test(text)) {
      mem.category = 'Minimalist';
      detected.category = true;
    } else if (/(gmt|sayohat|dual|авиа|travel)/i.test(text)) {
      mem.category = 'GMT';
      detected.category = true;
    } else if (/(klassik|rasmiy|kostyum|ofis|бизнес|классик|classic|dress)/i.test(text)) {
      mem.category = 'Klassik';
      detected.category = true;
    }

    // 3. Movement
    if (/(avtomatik|avtopodzavod|автомат|automatic)/i.test(text)) {
      mem.movement = 'Avtomatik';
      detected.movement = true;
    } else if (/(mexanik|механик|mechanical)/i.test(text)) {
      mem.movement = 'Mexanik';
      detected.movement = true;
    } else if (/(kvars|batarey|кварц|quartz)/i.test(text)) {
      mem.movement = 'Kvars';
      detected.movement = true;
    } else if (/(tourbillon|turbiyon|турбийон)/i.test(text)) {
      mem.movement = 'Tourbillon';
      detected.movement = true;
    }

    // 4. Material
    if (/(charm|koja|кожан|leather)/i.test(text)) {
      mem.material = 'Charm';
      detected.material = true;
    } else if (/(titan|титан|titanium)/i.test(text)) {
      mem.material = 'Titan';
      detected.material = true;
    } else if (/(tilla|oltin|gold|золот)/i.test(text)) {
      mem.material = 'Oltin / PVD';
      detected.material = true;
    } else if (/(kumush|silver|серебр)/i.test(text)) {
      mem.material = 'Kumush';
      detected.material = true;
    } else if (/(po'lat|polat|metall|braslet|сталь|steel)/i.test(text)) {
      mem.material = "Po'lat";
      detected.material = true;
    } else if (/(kauchuk|rezina|silikon|каучук|rubber)/i.test(text)) {
      mem.material = 'Kauchuk';
      detected.material = true;
    }

    // 5. Gender
    if (/(ayol|qiz|xotin|turmush o'rtog'im|ona|женск|девуш|women|wife|lady)/i.test(text)) {
      mem.gender = 'Ayollar';
      detected.gender = true;
    } else if (/(erkak|yigit|ota|aka|aka-uka|мужск|мужчин|men|father)/i.test(text)) {
      mem.gender = 'Erkaklar';
      detected.gender = true;
    } else if (/(uniseks|har ikki|унисекс|unisex)/i.test(text)) {
      mem.gender = 'Uniseks';
      detected.gender = true;
    }

    // 6. Occasion
    if (/(sovg'a|sovga|tug'ilgan kun|подарок|gift)/i.test(text)) {
      mem.occasion = "Sovg'a";
    } else if (/(kundalik|har kuni|повседнев|daily|casual)/i.test(text)) {
      mem.occasion = 'Kundalik';
    } else if (/(to'y|rasmiy|uchrashuv|деловой|official|formal)/i.test(text)) {
      mem.occasion = 'Rasmiy';
    } else if (/(sport|mashq|yugurish|suzish|спорт)/i.test(text)) {
      mem.occasion = 'Sport';
    }

    mem.turns += 1;
    writeStorage(STORAGE_KEYS.AI_MEMORY, mem);
    renderAiMemoryChips();
    return detected;
  }

  function rankWatchesForMemory(excludeShown = false) {
    const mem = state.ai.memory;
    const scored = WATCHES.map((w) => {
      let score = w.isJaco ? 28 : 5;
      score += w.rating * 4;
      if (w.priority <= 12) score += 10;

      if (mem.category) {
        if (w.category === mem.category) score += 45;
        else if (mem.category === 'Sport / Diver' && w.waterResistance.includes('20 ATM')) score += 20;
      }

      if (mem.material) {
        if (w.materialGroup === mem.material || w.caseMaterial === mem.material || w.strapMaterial === mem.material) {
          score += 36;
        }
      }

      if (mem.movement) {
        if (w.movement === mem.movement) score += 32;
        else if (mem.movement === 'Mexanik' && w.movement === 'Avtomatik') score += 22;
      }

      if (mem.gender) {
        if (w.gender === mem.gender) score += 40;
        else if (w.gender === 'Ayollar' && w.gender === 'Erkaklar') score -= 60;
      }

      if (mem.budgetMax) {
        const min = mem.budgetMin || 0;
        if (w.price >= min && w.price <= mem.budgetMax) {
          score += 48;
        } else if (w.price <= mem.budgetMax * 1.18) {
          score += 18;
        } else {
          score -= Math.min(80, Math.round((w.price - mem.budgetMax) / 40));
        }
      }

      if (excludeShown && mem.shownIds.includes(w.id)) {
        score -= 55;
      }

      return { watch: w, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 3).map((s) => s.watch);
    mem.shownIds = [...new Set([...mem.shownIds, ...top.map((w) => w.id)])].slice(-18);
    writeStorage(STORAGE_KEYS.AI_MEMORY, mem);
    return top;
  }

  /**
   * Autonomous Local Horology AI Response Engine (Zero-API-Key Required!)
   */
  function generateLocalAiResponse(userText) {
    const text = userText.toLowerCase();
    const lang = state.lang;

    // Special direct intent: Promo code
    if (/(jaco15|promo|chegirma|skidka|скидк|discount)/i.test(text)) {
      if (lang === 'ru') {
        return {
          text: "Промокод **JACO15** даёт **15% скидки** на любые часы в корзине! Откройте корзину, введите `JACO15` и нажмите «Применить». Хотите, я подберу 3 лучшие модели с учётом этой скидки?",
          watchIds: rankWatchesForMemory().map((w) => w.id)
        };
      }
      if (lang === 'en') {
        return {
          text: "Use promo code **JACO15** in your bag for **15% off** any timepiece! Would you like me to filter our top JACO models within your budget?",
          watchIds: rankWatchesForMemory().map((w) => w.id)
        };
      }
      return {
        text: "**JACO15** promo-kodi barcha soatlarga **15% chegirma** beradi! Savatchani ochib `JACO15` kodini kiritsangiz, narx avtomatik qayta hisoblanadi. Sizga ushbu chegirma bilan eng maqbul JACO modellarini ko'rsataymi?",
        watchIds: rankWatchesForMemory().map((w) => w.id)
      };
    }

    // Special direct intent: Warranty / Delivery / Address
    if (/(kafolat|yetkaz|dostavka|manzil|garant|warranty|delivery|address)/i.test(text)) {
      if (lang === 'ru') {
        return {
          text: "На флагманские часы JACO предоставляется официальная гарантия **до 5 лет**. Доставка по Ташкенту и всему Узбекистану — бесплатная и застрахованная. Какой стиль часов вас интересует?",
          watchIds: []
        };
      }
      if (lang === 'en') {
        return {
          text: "JACO Manufacture watches include up to **5 years of official warranty**, and delivery is complimentary and fully insured. What style or budget would you like to explore next?",
          watchIds: []
        };
      }
      return {
        text: "JACO flagman soatlariga **5 yilgacha rasmiy kafolat** beriladi. Toshkent va butun O'zbekiston bo'ylab yetkazib berish bepul va sug'urtalangan. Do'konimiz Amir Temur 108 manzilida joylashgan. Qanday uslubdagi soatni ko'rib chiqamiz?",
        watchIds: []
      };
    }

    // Special direct intent: Reset preferences
    if (/(tozala|yangi|boshidan|сброс|заново|reset)/i.test(text)) {
      state.ai.memory = {
        budgetMin: null, budgetMax: null, category: null, material: null,
        movement: null, gender: null, occasion: null, preferJaco: true, shownIds: [], turns: 0
      };
      writeStorage(STORAGE_KEYS.AI_MEMORY, state.ai.memory);
      renderAiMemoryChips();
      return {
        text: lang === 'ru'
          ? "Память обновлена! Расскажите, какие часы вы ищете — для себя или в подарок, и на какой бюджет?"
          : lang === 'en'
          ? "Memory cleared! Tell me what style, occasion, or budget you have in mind."
          : "Xotira yangilandi! Ayting-chi, qanday uslubdagi va qancha byudjetdagi soat izlayapsiz?",
        watchIds: []
      };
    }

    // Extract entities into persistent memory
    const detected = extractPreferencesFromText(userText);
    const mem = state.ai.memory;
    const askMore = /(yana|boshqa|ko'proq|variant|еще|друг|more|other)/i.test(text);
    const recs = rankWatchesForMemory(askMore);

    // Determine next intelligent follow-up question
    let nextQuestion = '';
    if (!mem.budgetMax) {
      nextQuestion = lang === 'ru'
        ? "На какой примерный бюджет вы ориентируетесь (например, до $500 или $1500)?"
        : lang === 'en'
        ? "What approximate budget would you like to stay within?"
        : "Taxminiy byudjetingiz qancha (masalan, $500 gacha yoki $1500 atrofida)?";
    } else if (!mem.category) {
      nextQuestion = lang === 'ru'
        ? "Какой стиль вам ближе: классика, хронограф, дайверский спорт или ультратонкий минимализм?"
        : lang === 'en'
        ? "Which style appeals most to you: Classic, Chronograph, Sport Diver, or Minimalist?"
        : "Qaysi uslub sizga yaqinroq: klassik, xronograf, sport/diver yoki minimalist?";
    } else if (!mem.material) {
      nextQuestion = lang === 'ru'
        ? "Какой ремешок и корпус предпочитаете: кожа, сталь, титан или золото?"
        : lang === 'en'
        ? "Do you prefer leather, stainless steel, titanium, or gold?"
        : "Tasma va korpus materiali qaysi biri ma'qul: charm, po'lat, titan yoki oltin?";
    } else {
      nextQuestion = lang === 'ru'
        ? "Если хотите, сравним эти модели по характеристикам или добавим понравившуюся в корзину со скидкой JACO15?"
        : lang === 'en'
        ? "Would you like to compare these side-by-side or add one to your bag with code JACO15?"
        : "Ushbu modellarni solishtirib ko'ramizmi yoki yoqqanini JACO15 chegirmasi bilan savatchaga qo'shamizmi?";
    }

    // Build personalized explanation
    const summaryParts = [];
    if (mem.gender) summaryParts.push(mem.gender);
    if (mem.category) summaryParts.push(mem.category);
    if (mem.material) summaryParts.push(mem.material);
    if (mem.movement) summaryParts.push(mem.movement);
    if (mem.budgetMax) summaryParts.push(`${formatUSD(mem.budgetMax)} gacha`);

    const hasEnoughCriteria = Boolean(mem.category || mem.budgetMax || mem.material || mem.gender || mem.movement || askMore);

    if (!hasEnoughCriteria && Object.keys(detected).length === 0) {
      return {
        text: lang === 'ru'
          ? `Понял вас! Чтобы подобрать идеальные часы из 240+ моделей, уточните пожалуйста: ${nextQuestion}`
          : lang === 'en'
          ? `Got it! To narrow down the 240+ watches to your best match: ${nextQuestion}`
          : `Tushunarli! 240+ soat ichidan sizga eng mosini aniq topishim uchun ayting-chi: ${nextQuestion}`,
        watchIds: []
      };
    }

    const topPick = recs[0];
    if (lang === 'ru') {
      return {
        text: `По вашим параметрам (${summaryParts.join(', ') || 'лучшее от JACO'}) я подобрал 3 отличные модели. Лидер подборки — **${topPick.name}** (${formatUSD(topPick.price)}, ${topPick.movement}, ${topPick.waterResistance}). ${nextQuestion}`,
        watchIds: recs.map((w) => w.id)
      };
    }
    if (lang === 'en') {
      return {
        text: `Based on your preferences (${summaryParts.join(', ') || 'JACO curated'}), here are 3 tailored picks. My top recommendation is **${topPick.name}** at ${formatUSD(topPick.price)} (${topPick.movement}, ${topPick.waterResistance}). ${nextQuestion}`,
        watchIds: recs.map((w) => w.id)
      };
    }
    return {
      text: `Sizning talablaringiz (${summaryParts.join(', ') || 'JACO tavsiyasi'}) asosida 240+ soat ichidan eng mos 3 ta modelni saraladim. Eng yaxshi tanlov — **${topPick.name}** (${formatUSD(topPick.price)}, ${topPick.movement}, ${topPick.waterResistance}). ${nextQuestion}`,
      watchIds: recs.map((w) => w.id)
    };
  }

  async function processAiUserInput(rawText, fromVoice = false) {
    const clean = rawText.trim();
    if (!clean) return;

    state.ai.chatHistory.push({ role: 'user', text: clean, ts: Date.now() });
    writeStorage(STORAGE_KEYS.AI_CHAT, state.ai.chatHistory);
    renderAiMessages();
    setAiStatus(state.lang === 'ru' ? 'Анализирую каталог...' : state.lang === 'en' ? 'Analyzing catalog...' : 'Tahlil qilmoqda...');

    let replyObj = null;

    // Optional custom LLM API key if user configured one
    if (state.ai.settings.apiKey && state.ai.settings.apiKey.trim().length > 8) {
      try {
        extractPreferencesFromText(clean);
        const candidates = rankWatchesForMemory(false);
        const contextStr = candidates
          .map((w) => `${w.id}: ${w.name} (${w.series}, ${w.category}, ${w.movement}, ${w.materialGroup}, ${w.waterResistance}, $${w.price})`)
          .join('\n');

        const res = await fetch(state.ai.settings.apiEndpoint || 'https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${state.ai.settings.apiKey.trim()}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: `You are JACO VOICE AI, an expert luxury watch advisor for JACO TIME. Answer concisely in ${state.lang}. Recommend from these matching catalog watches and ask a helpful follow-up question:\n${contextStr}`
              },
              { role: 'user', content: clean }
            ],
            temperature: 0.6
          })
        });
        if (res.ok) {
          const data = await res.json();
          const llmText = data.choices?.[0]?.message?.content;
          if (llmText) {
            replyObj = { text: llmText, watchIds: candidates.map((w) => w.id) };
          }
        }
      } catch {
        /* Seamless fallback to local engine */
      }
    }

    if (!replyObj) {
      replyObj = generateLocalAiResponse(clean);
    }

    state.ai.chatHistory.push({
      role: 'assistant',
      text: replyObj.text,
      watchIds: replyObj.watchIds || [],
      ts: Date.now()
    });
    writeStorage(STORAGE_KEYS.AI_CHAT, state.ai.chatHistory);
    renderAiMessages();

    // Speak aloud if voice output enabled or user spoke via voice
    if (state.ai.settings.voiceEnabled || state.ai.autoVoiceActive || fromVoice) {
      speakAiText(replyObj.text, () => {
        if (state.ai.autoVoiceActive) {
          startSpeechRecognition(true);
        } else {
          setAiStatus('Tayyor — gaplashing yoki yozing');
        }
      });
    } else {
      setAiStatus('Tayyor — gaplashing yoki yozing');
    }
  }

  /* --- Web Speech API: SpeechSynthesis & SpeechRecognition --- */
  function setAiStatus(text, mode = 'idle') {
    el.aiStatusText.textContent = text;
    el.aiVoiceOrb.classList.toggle('listening', mode === 'listening');
    el.aiVoiceOrb.classList.toggle('speaking', mode === 'speaking');
    el.aiWaveform.classList.toggle('active', mode === 'listening' || mode === 'speaking');
  }

  function populateVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;

    el.aiSpeechVoiceSelect.innerHTML = `
      <option value="">Avtomatik (Tilga mos)</option>
      ${voices
        .map(
          (v) =>
            `<option value="${escapeHtml(v.voiceURI)}" ${state.ai.settings.voiceURI === v.voiceURI ? 'selected' : ''}>${escapeHtml(v.name)} (${escapeHtml(v.lang)})</option>`
        )
        .join('')}
    `;
  }

  function cleanTextForSpeech(text) {
    return text
      .replace(/\*\*/g, '')
      .replace(/`/g, '')
      .replace(/\$/g, ' dollar ')
      .replace(/JACO15/g, 'JACO 15');
  }

  function speakAiText(rawText, onEndCallback) {
    if (!('speechSynthesis' in window) || !state.ai.settings.voiceEnabled) {
      if (onEndCallback) onEndCallback();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(cleanTextForSpeech(rawText));
      const targetLang = state.ai.settings.speechLang || 'uz-UZ';
      utter.lang = targetLang;
      utter.rate = Number(state.ai.settings.speechRate) || 1.0;

      const voices = window.speechSynthesis.getVoices();
      if (state.ai.settings.voiceURI) {
        const chosen = voices.find((v) => v.voiceURI === state.ai.settings.voiceURI);
        if (chosen) utter.voice = chosen;
      } else if (voices.length) {
        const prefix = targetLang.slice(0, 2).toLowerCase();
        const exact = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
        const fallbackVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ru') || v.lang.toLowerCase().startsWith('en'));
        if (exact) utter.voice = exact;
        else if (fallbackVoice) utter.voice = fallbackVoice;
      }

      state.ai.isSpeaking = true;
      setAiStatus(
        state.lang === 'ru' ? 'JACO AI говорит...' : state.lang === 'en' ? 'JACO AI is speaking...' : 'JACO AI gapirmoqda...',
        'speaking'
      );

      utter.onend = () => {
        state.ai.isSpeaking = false;
        setAiStatus('Tayyor', 'idle');
        if (onEndCallback) onEndCallback();
      };
      utter.onerror = () => {
        state.ai.isSpeaking = false;
        setAiStatus('Tayyor', 'idle');
        if (onEndCallback) onEndCallback();
      };

      window.speechSynthesis.speak(utter);
    } catch {
      state.ai.isSpeaking = false;
      if (onEndCallback) onEndCallback();
    }
  }

  function startSpeechRecognition(continuousChain = false) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast("Brauzeringiz Web Speech Recognition'ni qo'llab-quvvatlamaydi. Matn orqali yozishingiz mumkin.");
      stopAutoVoiceMode();
      return;
    }

    if (state.ai.isListening && state.ai.recognition) {
      try {
        state.ai.recognition.stop();
      } catch {
        /* ignore */
      }
      return;
    }

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    const rec = new SpeechRec();
    rec.lang = state.ai.settings.speechLang || 'uz-UZ';
    rec.interimResults = true;
    rec.maxAlternatives = 1;
    state.ai.recognition = rec;

    let finalTranscript = '';

    rec.onstart = () => {
      state.ai.isListening = true;
      el.aiSingleMicBtn.classList.add('listening');
      setAiStatus(
        state.lang === 'ru' ? 'Слушаю вас...' : state.lang === 'en' ? 'Listening to you...' : 'Sizni eshitmoqda...',
        'listening'
      );
    };

    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const tPart = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += tPart + ' ';
        } else {
          interim += tPart;
        }
      }
      el.aiTextInput.value = (finalTranscript + interim).trim();
    };

    rec.onerror = (err) => {
      state.ai.isListening = false;
      el.aiSingleMicBtn.classList.remove('listening');
      if (err.error === 'not-allowed' || err.error === 'service-not-allowed') {
        showToast('Mikrofonga ruxsat berilmadi.');
        stopAutoVoiceMode();
      } else if (err.error === 'no-speech' && state.ai.autoVoiceActive) {
        setAiStatus('Ovoz eshitilmadi — yana tinglamoqda...', 'idle');
      } else {
        setAiStatus('Mikrofon tayyor', 'idle');
      }
    };

    rec.onend = () => {
      state.ai.isListening = false;
      el.aiSingleMicBtn.classList.remove('listening');
      const spoken = finalTranscript.trim() || el.aiTextInput.value.trim();
      if (spoken) {
        el.aiTextInput.value = '';
        processAiUserInput(spoken, true);
      } else if (continuousChain && state.ai.autoVoiceActive) {
        setAiStatus('Uzluksiz muloqot faol — mikrofonni bosing yoki gapiring', 'idle');
      }
    };

    try {
      rec.start();
    } catch {
      state.ai.isListening = false;
    }
  }

  function startAutoVoiceMode() {
    openAiStudio();
    state.ai.autoVoiceActive = true;
    state.ai.settings.voiceEnabled = true;
    el.aiStartAutoVoiceBtn.classList.add('active');
    el.aiStopAutoVoiceBtn.classList.remove('hidden');
    el.aiAutoVoiceLabel.textContent =
      state.lang === 'ru' ? 'Диалог активен' : state.lang === 'en' ? 'Live Dialogue Active' : 'Jonli suhbat faol';
    updateVoiceToggleUI();

    const opener =
      state.lang === 'ru'
        ? 'Привет! Я JACO AI. Расскажите, какие часы вы ищете — для себя или в подарок, и какой у вас бюджет?'
        : state.lang === 'en'
        ? 'Hello! I am JACO AI. Tell me what kind of watch you are looking for and your preferred budget?'
        : "Salom! Men JACO AI maslahatchisiman. Ayting-chi, qanday qo'l soati qidiryapsiz va taxminiy byudjetingiz qancha?";

    state.ai.chatHistory.push({ role: 'assistant', text: opener, watchIds: [], ts: Date.now() });
    writeStorage(STORAGE_KEYS.AI_CHAT, state.ai.chatHistory);
    renderAiMessages();

    speakAiText(opener, () => {
      if (state.ai.autoVoiceActive) {
        startSpeechRecognition(true);
      }
    });
  }

  function stopAutoVoiceMode() {
    state.ai.autoVoiceActive = false;
    state.ai.isListening = false;
    state.ai.isSpeaking = false;
    el.aiStartAutoVoiceBtn.classList.remove('active');
    el.aiStopAutoVoiceBtn.classList.add('hidden');
    el.aiSingleMicBtn.classList.remove('listening');
    el.aiAutoVoiceLabel.textContent = t('startAutoVoice');

    if (state.ai.recognition) {
      try {
        state.ai.recognition.stop();
      } catch {
        /* ignore */
      }
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setAiStatus('Tayyor — gaplashing yoki yozing', 'idle');
  }

  function updateVoiceToggleUI() {
    el.aiVoiceIcon.textContent = state.ai.settings.voiceEnabled ? '🔊' : '🔇';
    el.aiVoiceToggleBtn.classList.toggle('muted', !state.ai.settings.voiceEnabled);
  }

  /* ------------------------------------------------------------------------
     11. EVENT LISTENERS & INITIALIZATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Theme toggle
    el.themeToggleBtn.addEventListener('click', () => {
      applyTheme(state.theme === 'light' ? 'dark' : 'light');
    });

    // Language switcher
    el.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Header navigation shortcuts
    document.getElementById('navJacoBtn').addEventListener('click', () => {
      state.filters.brand = 'JACO_ALL';
      el.brandSelect.value = 'JACO_ALL';
      state.currentPage = 1;
      renderCatalog();
    });

    document.getElementById('navAllBtn').addEventListener('click', () => {
      state.filters.brand = 'all';
      el.brandSelect.value = 'all';
      state.currentPage = 1;
      renderCatalog();
    });

    document.getElementById('navOrdersBtn').addEventListener('click', () => {
      renderOrdersModal();
      openModal('ordersModal');
    });

    document.getElementById('heroExploreJacoBtn').addEventListener('click', () => {
      state.filters.brand = 'JACO_ALL';
      el.brandSelect.value = 'JACO_ALL';
      state.currentPage = 1;
      renderCatalog();
    });

    // JACO lines strip
    el.jacoLinesStrip.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-jaco-line]');
      if (!chip) return;
      state.filters.brand = chip.dataset.jacoLine;
      el.brandSelect.value = state.filters.brand;
      state.currentPage = 1;
      renderCatalog();
      document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
    });

    // Sidebar Filters
    el.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      state.currentPage = 1;
      renderCatalog();
    });

    el.clearSearchBtn.addEventListener('click', () => {
      el.searchInput.value = '';
      state.filters.search = '';
      state.currentPage = 1;
      renderCatalog();
    });

    el.brandSelect.addEventListener('change', (e) => {
      state.filters.brand = e.target.value;
      state.currentPage = 1;
      renderCatalog();
    });

    el.categoryFilterList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.filters.category = btn.dataset.cat;
      state.currentPage = 1;
      populateFilterOptions();
      renderCatalog();
    });

    el.genderFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gender]');
      if (!btn) return;
      state.filters.gender = btn.dataset.gender;
      state.currentPage = 1;
      el.genderFilterGroup.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog();
    });

    el.materialFilterList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mat]');
      if (!btn) return;
      state.filters.material = btn.dataset.mat;
      state.currentPage = 1;
      populateFilterOptions();
      renderCatalog();
    });

    el.movementSelect.addEventListener('change', (e) => {
      state.filters.movement = e.target.value;
      state.currentPage = 1;
      renderCatalog();
    });

    el.minPriceInput.addEventListener('input', (e) => {
      state.filters.minPrice = Math.max(0, Number(e.target.value) || 0);
      state.currentPage = 1;
      renderCatalog();
    });

    el.maxPriceInput.addEventListener('input', (e) => {
      const val = Math.min(12500, Math.max(150, Number(e.target.value) || 12500));
      state.filters.maxPrice = val;
      el.maxPriceSlider.value = val;
      state.currentPage = 1;
      renderCatalog();
    });

    el.maxPriceSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      state.filters.maxPrice = val;
      el.maxPriceInput.value = val;
      state.currentPage = 1;
      renderCatalog();
    });

    document.querySelectorAll('.quick-budget-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const min = Number(btn.dataset.min);
        const max = Number(btn.dataset.max);
        state.filters.minPrice = min;
        state.filters.maxPrice = max;
        el.minPriceInput.value = min;
        el.maxPriceInput.value = max;
        el.maxPriceSlider.value = max;
        state.currentPage = 1;
        renderCatalog();
      });
    });

    el.sortSelect.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      state.currentPage = 1;
      renderCatalog();
    });

    el.resetFiltersBtn.addEventListener('click', resetAllFilters);
    el.emptyResetBtn.addEventListener('click', resetAllFilters);

    el.activeFiltersBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear-chip]');
      if (!btn) return;
      const k = btn.dataset.clearChip;
      if (k === 'search') {
        state.filters.search = '';
        el.searchInput.value = '';
      } else if (k === 'brand') {
        state.filters.brand = 'all';
        el.brandSelect.value = 'all';
      } else if (k === 'category') {
        state.filters.category = 'all';
      } else if (k === 'gender') {
        state.filters.gender = 'all';
        el.genderFilterGroup.querySelectorAll('.seg-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.gender === 'all');
        });
      } else if (k === 'material') {
        state.filters.material = 'all';
      } else if (k === 'movement') {
        state.filters.movement = 'all';
        el.movementSelect.value = 'all';
      } else if (k === 'price') {
        state.filters.minPrice = 0;
        state.filters.maxPrice = 12500;
        el.minPriceInput.value = 0;
        el.maxPriceInput.value = 12500;
        el.maxPriceSlider.value = 12500;
      }
      state.currentPage = 1;
      populateFilterOptions();
      renderCatalog();
    });

    // Pagination clicks
    el.paginationBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page]');
      if (!btn || btn.disabled) return;
      state.currentPage = Number(btn.dataset.page);
      renderCatalog();
      document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
    });

    // Global delegated clicks for Quick View, Add to Cart, Wishlist, Compare
    document.addEventListener('click', (e) => {
      const addCartBtn = e.target.closest('[data-add-cart]');
      if (addCartBtn) {
        e.stopPropagation();
        addToCart(addCartBtn.dataset.addCart);
        return;
      }

      const wishBtn = e.target.closest('[data-wish-id]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.wishId);
        if (!el.quickViewModal.classList.contains('hidden')) {
          openQuickView(wishBtn.dataset.wishId);
        }
        return;
      }

      const compBtn = e.target.closest('[data-compare-id]');
      if (compBtn) {
        e.stopPropagation();
        toggleCompare(compBtn.dataset.compareId);
        if (!el.compareModal.classList.contains('hidden')) {
          renderCompareModal();
        } else if (!el.quickViewModal.classList.contains('hidden')) {
          openQuickView(compBtn.dataset.compareId);
        }
        return;
      }

      const qvTrigger = e.target.closest('[data-qv-id]');
      if (qvTrigger) {
        openQuickView(qvTrigger.dataset.qvId);
        return;
      }

      const closeModalBtn = e.target.closest('[data-close-modal]');
      if (closeModalBtn) {
        closeModal(closeModalBtn.dataset.closeModal);
        return;
      }

      // Close modal when clicking backdrop
      if (e.target.classList.contains('modal-backdrop')) {
        e.target.classList.add('hidden');
      }
    });

    // Header & Floating Bar Buttons
    document.getElementById('openCartBtn').addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn').addEventListener('click', closeCartDrawer);
    el.cartDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === el.cartDrawerBackdrop) closeCartDrawer();
    });

    el.cartItemsContainer.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) return updateCartQty(inc.dataset.cartInc, 1);
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) return updateCartQty(dec.dataset.cartDec, -1);
      const rem = e.target.closest('[data-cart-rem]');
      if (rem) return updateCartQty(rem.dataset.cartRem, -9999);
    });

    el.applyPromoBtn.addEventListener('click', applyPromoCode);
    el.proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
    el.checkoutForm.addEventListener('submit', submitOrder);

    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      renderWishlistModal();
      openModal('wishlistModal');
    });

    document.getElementById('openCompareHeaderBtn').addEventListener('click', renderCompareModal);
    el.openCompareBarBtn.addEventListener('click', renderCompareModal);
    el.clearCompareBtn.addEventListener('click', () => {
      state.compare = [];
      writeStorage(STORAGE_KEYS.COMPARE, state.compare);
      updateBadges();
      renderCatalog();
    });

    // JACO VOICE AI Triggers & Controls
    document.getElementById('openAiHeaderBtn').addEventListener('click', openAiStudio);
    document.getElementById('aiFloatingFab').addEventListener('click', openAiStudio);
    document.getElementById('sidebarAiBtn').addEventListener('click', () => {
      openAiStudio();
      startAutoVoiceMode();
    });
    document.getElementById('heroStartVoiceAiBtn').addEventListener('click', () => {
      openAiStudio();
      startAutoVoiceMode();
    });

    el.aiCloseBtn.addEventListener('click', closeAiStudio);
    el.aiStudioBackdrop.addEventListener('click', (e) => {
      if (e.target === el.aiStudioBackdrop) closeAiStudio();
    });

    el.aiExpandBtn.addEventListener('click', () => {
      el.aiStudioBackdrop.classList.toggle('expanded');
    });

    el.aiVoiceToggleBtn.addEventListener('click', () => {
      state.ai.settings.voiceEnabled = !state.ai.settings.voiceEnabled;
      writeStorage(STORAGE_KEYS.AI_SETTINGS, state.ai.settings);
      updateVoiceToggleUI();
      if (!state.ai.settings.voiceEnabled && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    });

    el.aiSettingsToggleBtn.addEventListener('click', () => {
      el.aiSettingsDrawer.classList.toggle('hidden');
    });

    el.aiSpeechRateInput.addEventListener('input', (e) => {
      el.aiSpeechRateVal.textContent = `${e.target.value}x`;
    });

    el.saveAiSettingsBtn.addEventListener('click', () => {
      state.ai.settings.voiceURI = el.aiSpeechVoiceSelect.value;
      state.ai.settings.speechRate = Number(el.aiSpeechRateInput.value);
      state.ai.settings.apiKey = el.aiApiKeyInput.value.trim();
      state.ai.settings.apiEndpoint = el.aiApiEndpointInput.value.trim();
      writeStorage(STORAGE_KEYS.AI_SETTINGS, state.ai.settings);
      el.aiSettingsDrawer.classList.add('hidden');
      showToast('JACO AI sozlamalari saqlandi');
    });

    el.aiSpeechLangSelect.addEventListener('change', (e) => {
      state.ai.settings.speechLang = e.target.value;
      writeStorage(STORAGE_KEYS.AI_SETTINGS, state.ai.settings);
    });

    el.aiResetChatBtn.addEventListener('click', () => {
      stopAutoVoiceMode();
      pushAiGreeting();
      showToast('Suhbat qayta boshlandi');
    });

    el.aiClearMemoryBtn.addEventListener('click', () => {
      state.ai.memory = {
        budgetMin: null, budgetMax: null, category: null, material: null,
        movement: null, gender: null, occasion: null, preferJaco: true, shownIds: [], turns: 0
      };
      writeStorage(STORAGE_KEYS.AI_MEMORY, state.ai.memory);
      renderAiMemoryChips();
      showToast('AI xotirasi tozalandi');
    });

    el.aiStartAutoVoiceBtn.addEventListener('click', startAutoVoiceMode);
    el.aiStopAutoVoiceBtn.addEventListener('click', stopAutoVoiceMode);
    el.aiSingleMicBtn.addEventListener('click', () => startSpeechRecognition(false));

    el.aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = el.aiTextInput.value;
      el.aiTextInput.value = '';
      processAiUserInput(val, false);
    });

    el.aiQuickPrompts.addEventListener('click', (e) => {
      const chip = e.target.closest('.ai-prompt-chip');
      if (!chip) return;
      processAiUserInput(chip.textContent, false);
    });
  }

  /* ------------------------------------------------------------------------
     12. BOOTSTRAP APPLICATION
     ------------------------------------------------------------------------ */
  function init() {
    applyTheme(state.theme);
    updateHorologicalClocks();
    setInterval(updateHorologicalClocks, 1000);

    // Sync AI settings UI
    el.aiSpeechLangSelect.value = state.ai.settings.speechLang || 'uz-UZ';
    el.aiSpeechRateInput.value = state.ai.settings.speechRate || 1.0;
    el.aiSpeechRateVal.textContent = `${el.aiSpeechRateInput.value}x`;
    el.aiApiKeyInput.value = state.ai.settings.apiKey || '';
    el.aiApiEndpointInput.value = state.ai.settings.apiEndpoint || 'https://api.openai.com/v1/chat/completions';
    updateVoiceToggleUI();

    if ('speechSynthesis' in window) {
      populateVoices();
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }

    renderHeroShowcase();
    populateFilterOptions();
    applyLanguage(state.lang);
    updateBadges();
    bindEvents();
  }

  init();
})();
