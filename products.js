// Permanent IDs match existing order and cart keys. Never change or reuse an ID.
// Edit names, prices and photos here. Use the same product codes.
const products = [
  {
    "id": 0,
    "name": "Black Saree",
    "cat": "Saree",
    "price": 699,
    "code": "KC-001",
    "photos": [
      "https://assets.myntassets.com/assets/images/32008867/2025/6/15/4b09090f-3704-4bf0-9837-59f6791ad6551749980540040-KALINI-Ethnic-Motifs-Printed-Saree-901749980539581-1.jpg",
      "https://assets.myntassets.com/assets/images/32008867/2025/6/15/1b2b35e9-3f18-4fbe-8e68-f949b7e4a3e01749980540011-KALINI-Ethnic-Motifs-Printed-Saree-901749980539581-2.jpg",
      "https://assets.myntassets.com/assets/images/32008867/2025/6/15/5dbefdf2-78df-4a70-9544-2486531a74b61749980539927-KALINI-Ethnic-Motifs-Printed-Saree-901749980539581-5.jpg",
      "https://assets.myntassets.com/assets/images/32008867/2025/6/15/44e328fe-8fb5-416c-b618-51ea9efce2981749980539983-KALINI-Ethnic-Motifs-Printed-Saree-901749980539581-3.jpg"
    ],
    "source": "https://www.myntra.com/sarees/kalini/kalini-ethnic-motifs-printed-saree/32008867/buy",
    "title": "KALINI Ethnic Motifs Printed Saree"
  },
  {
    "id": 1,
    "name": "Purple Saree",
    "cat": "Saree",
    "price": 724,
    "code": "KC-002",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/MAY/21/jGmMMLgb_1aab509aeecb4bc4969d5e277faa1698.jpg",
      "https://assets.myntassets.com/assets/images/2026/MAY/21/yBcqVSDd_9c8c8f0d256d4bbc9988af851baac907.jpg",
      "https://assets.myntassets.com/assets/images/2026/MAY/21/lSPzEHhI_3a1df816bf194532a253d8e1dc85f3cf.jpg",
      "https://assets.myntassets.com/assets/images/2026/MAY/21/tWfSr1oY_809782bef6484d5d8b4a1ada2a479ccb.jpg"
    ],
    "source": "https://www.myntra.com/sarees/sangria/sangria-embellished-embroidered-sequinned-sarees-with-unstitched-blouse-piece/41637578/buy",
    "title": "Sangria Embellished Embroidered Sequinned Sarees With Unstitched Blouse Piece"
  },
  {
    "id": 2,
    "name": "Nude Saree",
    "cat": "Saree",
    "price": 749,
    "code": "KC-003",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/6/b9fce82f01a1475d9d82dfb653c51d6e.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/6/160caa0055804c5a83a09aa5192b5cab.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/6/8209335036754d408905a0b96f7b167b.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/6/8e1f15d0c210417095ad4fac2964f1db.jpg"
    ],
    "source": "https://www.myntra.com/sarees/anouk/anouk-embellished-sequinned-net-saree/30719892/buy",
    "title": "Anouk Embellished Sequinned Net Saree"
  },
  {
    "id": 3,
    "name": "Green Saree",
    "cat": "Saree",
    "price": 774,
    "code": "KC-004",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/7/2548843fa5a54d51977bb4eb43d38129.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/7/9bdf964d47404ff6a44e3811ac3a1067.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/7/3ef3106163bf4c0682d33b48867155da.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/7/6699c212b60f467a9ecd71bdab9eda1f.jpg"
    ],
    "source": "https://www.myntra.com/sarees/festive+look/festive-look-satin-kanjeevaram-saree/49112030/buy",
    "title": "Festive Look Satin Kanjeevaram Saree"
  },
  {
    "id": 4,
    "name": "Champagne Saree",
    "cat": "Saree",
    "price": 799,
    "code": "KC-005",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/18/Idm4JyXk_f5ece24c8d2f486496eba3ee6287672b.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/18/L3Q3uI0f_09927f956ef84f068b60f2d6863390f8.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/18/hO5C72eU_7bd1938de5a44467b9fff4954cc32904.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/18/MbSAsuxh_2ffbeb07a01f483b96d7f2061135349c.jpg"
    ],
    "source": "https://www.myntra.com/sarees/divastri/divastri-embellished-sequinned-silk-blend-saree/38764157/buy",
    "title": "DIVASTRI Embellished Sequinned Silk Blend Saree"
  },
  {
    "id": 5,
    "name": "Gold Saree",
    "cat": "Saree",
    "price": 824,
    "code": "KC-006",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/16/VW3QZ1gy_6411c3f1407544aeaac3d92f4752a48f.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/16/vbVS4CTn_096b91cc20d0481d9c2ddbeb5becda7b.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/16/WmLVR94H_d10816fdb07b48b296d1e07f2359ab05.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/16/ue3dEbU9_9000e2f73ca04d2f8a97d6e590965171.jpg"
    ],
    "source": "https://www.myntra.com/sarees/anouk/anouk-embellished-embroidered-satin-heavy-work-saree/41573047/buy",
    "title": "Anouk Embellished Embroidered Satin Heavy Work Saree"
  },
  {
    "id": 6,
    "name": "Pink Saree",
    "cat": "Saree",
    "price": 849,
    "code": "KC-007",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/24/mC7QlHTR_2b817121e1ea4922a50891f7e8c7313b.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/24/YbBoMGgD_60fe671b0059473e85a9b83ff517ab4b.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/24/Im3UbSL7_92fa653529764b9d94b7b73d5bdf09d9.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/24/hwCEKP1e_9f314a628e8e48758799517a7af13670.jpg"
    ],
    "source": "https://www.myntra.com/sarees/hesvi/hesvi-ethnic-motifs-zari-heavy-work-saree/44574750/buy",
    "title": "HESVI Ethnic Motifs Zari Heavy Work Saree"
  },
  {
    "id": 7,
    "name": "Black Saree 8",
    "cat": "Saree",
    "price": 874,
    "code": "KC-008",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/14/25b8dfa741554dd4a8db3a681458e288.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/14/99d0c0a2469c4095a43237d9516212b9.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/14/e8105c2a2351431aa0648620072686b0.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/14/9901b36f83084af19034659ed1e9cd2d.jpg"
    ],
    "source": "https://www.myntra.com/sarees/arkia/arkia-floral-poly-crepe-saree/49366336/buy",
    "title": "ARKIA Floral Poly Crepe Saree"
  },
  {
    "id": 8,
    "name": "Red Saree",
    "cat": "Saree",
    "price": 899,
    "code": "KC-009",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/7/5jsackhn_2614b2374f854742a911f70fe4dc3d72.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/7/WcXOcZi9_b59944427c43425cbcf6bfb0cacf9d71.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/7/AxoELoZc_01033e79caba434e8e97ccebc505e488.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/7/CVNDUMeB_a0b4a24fa2f54f018725a92bc58cfdad.jpg"
    ],
    "source": "https://www.myntra.com/sarees/desh+bidesh/desh-bidesh-paisley-pure-cotton-jamdani-saree/37839503/buy",
    "title": "DESH BIDESH Paisley Pure Cotton Jamdani Saree"
  },
  {
    "id": 9,
    "name": "Maroon Saree",
    "cat": "Saree",
    "price": 924,
    "code": "KC-010",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/5d98214a4ec24566ad8ecb92fc024345.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/1d352200477a4c16837a944a9a895139.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/4b9662ed0ac3431fa89b04335464e6f5.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/1a50894bdb45483e966e7b2c684f42d1.jpg"
    ],
    "source": "https://www.myntra.com/sarees/kalista/kalista-embellished-embellished-zari-sequinned-satin-saree/46174095/buy",
    "title": "Kalista Embellished Embellished Zari Sequinned Satin Saree"
  },
  {
    "id": 10,
    "name": "White Saree",
    "cat": "Saree",
    "price": 949,
    "code": "KC-011",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/30/634ebb8403cb464eb39b31bc87b97e69.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/30/fbf402fab47249f7a5f1f2c5961eb3f3.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/30/e876a1a067064f6f86a4e42c2069e036.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/30/92a2c3c06f204c7e936c1c6177a33883.jpg"
    ],
    "source": "https://www.myntra.com/sarees/desh+bidesh/desh-bidesh-floral-saree/47751627/buy",
    "title": "DESH BIDESH Floral Saree"
  },
  {
    "id": 11,
    "name": "Beige Saree",
    "cat": "Saree",
    "price": 974,
    "code": "KC-012",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/31/NHaxazdQ_3f61a32939d94df9a567464980e85737.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/31/2WKl3sHl_6124930ea40a4abb898f3ce565f14404.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/31/L1ovVmic_8b80a6872c6e40c08aab913f852142a4.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/31/Oyi5gokN_8521212a14b64de4a2307ff988b6be19.jpg"
    ],
    "source": "https://www.myntra.com/sarees/shreevally/shreevally-floral-embroidered-organza-designer-saree/44816436/buy",
    "title": "Shreevally Floral Embroidered Organza Designer Saree"
  },
  {
    "id": 12,
    "name": "Lavender Saree",
    "cat": "Saree",
    "price": 999,
    "code": "KC-013",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/7/Q0npxxmG_33438be806824d6e9e755705c9f996c9.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/7/LzAhADkQ_2dc6800cba6c474aa84f183cb8162c03.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/7/o0n8K8a5_db867ba4f2bc447d85a966ad20121771.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/7/u5Z2ahzs_9a790159c69544779d7d264f496198c7.jpg"
    ],
    "source": "https://www.myntra.com/sarees/shriyangan/shriyangan-woven-design-zari-art-silk-kanjeevaram-saree/36405876/buy",
    "title": "Shriyangan Woven Design Zari Art Silk Kanjeevaram Saree"
  },
  {
    "id": 13,
    "name": "Navy Blue Saree",
    "cat": "Saree",
    "price": 1024,
    "code": "KC-014",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/24/df689d55c8a846069d21657fc8699c75.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/24/58c7827e72eb45f79ef0caf9ae554176.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/24/08a560d6e891458a8da396839a4b89af.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/24/3a6932982f57499d8809de268b82389c.jpg"
    ],
    "source": "https://www.myntra.com/sarees/desh+bidesh/desh-bidesh-woven-design-zari-pure-cotton-handloom-taant-saree/38397188/buy",
    "title": "DESH BIDESH Woven Design Zari Pure Cotton Handloom Taant Saree"
  },
  {
    "id": 14,
    "name": "Burgundy Saree",
    "cat": "Saree",
    "price": 1049,
    "code": "KC-015",
    "photos": [
      "https://assets.myntassets.com/assets/images/2024/AUGUST/5/EeSksI38_b42085c57fed4f2eb0327c608a9b03e1.jpg",
      "https://assets.myntassets.com/assets/images/2024/AUGUST/5/9WRI94jh_701acce9dd2d44d89a48fa98a8132604.jpg",
      "https://assets.myntassets.com/assets/images/2024/AUGUST/5/M0RBzIAU_b5ded4e17e5441d0aeff98f7eee847ce.jpg",
      "https://assets.myntassets.com/assets/images/2024/AUGUST/5/vcYPAq94_410d72e76986413eb62c28ed34df57d8.jpg"
    ],
    "source": "https://www.myntra.com/sarees/sangria/sangria-woven-design-saree-with-blouse-piece-/30472381/buy",
    "title": "Sangria Woven Design Saree With Blouse Piece"
  },
  {
    "id": 15,
    "name": "Cream Saree",
    "cat": "Saree",
    "price": 1074,
    "code": "KC-016",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/30/VuTM6txc_548082e4f78f42af8d89150ce351e2e5.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/30/V811mrjE_4d7f18996a124553a711aab5a3dd748f.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/30/HaW2pum6_1ee32cdff72f4259b27e45705423ce3a.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/30/po70jMQi_0592107b1b1a42139aba53d1ffdcea41.jpg"
    ],
    "source": "https://www.myntra.com/sarees/hk+tex/hk-tex-embellished-embroidered-silk-blend-designer-saree/44798277/buy",
    "title": "HK TEX Embellished Embroidered Silk Blend Designer Saree"
  },
  {
    "id": 16,
    "name": "Mauve Saree",
    "cat": "Saree",
    "price": 1099,
    "code": "KC-017",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/10/WiXQllMl_1703f32a60434272a8a9972c9a321acb.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/10/8jTBEd8z_ae4d957ea33541ceb13ae87915d19795.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/10/ZV3Cz1rt_d32e676a1bcb4600b0cf44c7adb2e247.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/10/YVpamRUU_330f0dcaee534eba86e41082a01a43c9.jpg"
    ],
    "source": "https://www.myntra.com/sarees/saree+mall/embellished-party-wear-pure-chiffon-heavy-work-saree-with-matching-blouse/36269350/buy",
    "title": "Embellished Party Wear Pure Chiffon Heavy Work Saree with Matching Blouse"
  },
  {
    "id": 17,
    "name": "Pink Saree 18",
    "cat": "Saree",
    "price": 1124,
    "code": "KC-018",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/1/efd94c1c8bc0483a81ea0e49f68b28b7.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/1/5e4690c9a13f404f9cca3847369aa5e2.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/1/460b587a07c3421984c862dc5932a4ad.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/1/b583cc48854b473eac50e2c166121383.jpg"
    ],
    "source": "https://www.myntra.com/sarees/jehan+sarees/jehan-sarees-floral-linen-blend-saree/48879544/buy",
    "title": "Jehan sarees Floral Linen Blend Saree"
  },
  {
    "id": 18,
    "name": "Green Saree 19",
    "cat": "Saree",
    "price": 1149,
    "code": "KC-019",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/MARCH/27/xJNqwplO_35b099347ba949dc82639881e48e7856.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/27/na7Boh91_eacb763f4e164b3ab9035dfc6f85b4f7.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/27/t3D3J9FS_09d8a4fca3124cde99a82894361f3060.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/27/JveFCh6t_851053f6bfaa488abdda0622797b8520.jpg"
    ],
    "source": "https://www.myntra.com/sarees/house+of+pataudi/house-of-pataudi-art-silk-zari-kanjivaram-saree-with-unstitched-blouse-piece/33359975/buy",
    "title": "House Of Pataudi Art Silk Zari Kanjivaram Saree With Unstitched Blouse Piece"
  },
  {
    "id": 19,
    "name": "Maroon Saree 20",
    "cat": "Saree",
    "price": 1174,
    "code": "KC-020",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JUNE/19/HWB3PX2c_0188bb7158404b309a70d439d0075265.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/19/FKQqrgs1_30f5530d2c5c4c0f975e32a33af4b56b.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/19/TbT2DgAG_8268855861694c8e9d582e8d3731c4c8.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/19/E1sgU1pi_f67fd6d6495d4dc4a08e508b161cad7f.jpg"
    ],
    "source": "https://www.myntra.com/sarees/tilfelle/tilfelle-zari-satin-banarasi-saree/43231012/buy",
    "title": "TILFELLE Zari Satin Banarasi Saree"
  },
  {
    "id": 20,
    "name": "Rust Kurti",
    "cat": "Kurti",
    "price": 299,
    "code": "KC-021",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/0dbd406f66f14fdc86426a76aa3e047c.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/8f8b5eed4a67488c95bc0c03b43db2a3.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/4cd98c082f7d49e181643726a328efcb.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/74fd5f7409c844ff95812ab6d41ffc82.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/vishva+fashion/vishva-fashion-cotton-v-neck-short-kurti/49529901/buy",
    "title": "VISHVA FASHION Cotton V Neck Short Kurti"
  },
  {
    "id": 21,
    "name": "Black Kurti",
    "cat": "Kurti",
    "price": 324,
    "code": "KC-022",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/7c1c1f157cae472983a5a9aadc2b942a.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/7e95843c3fef49d6a175e6e51321c3d3.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/712f5deba1184487a3053c29e73e437f.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/ee2506fdac32440a99f1233d914fc04b.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/fillwork/fillwork-women-embellished-square-neck-sequinned-sequinned-kurti/49186775/buy",
    "title": "fillwork Women Embellished Square Neck Sequinned Sequinned Kurti"
  },
  {
    "id": 22,
    "name": "Navy Blue Kurti",
    "cat": "Kurti",
    "price": 349,
    "code": "KC-023",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/2/000fe538cb4342c994daf3d94da361e2.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/2/73567708c8414713a7212b190123d7f8.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/2/2ea8c54a2284404b8e41c81417719d63.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/2/021a6d2def6d4ca99331bade49d59fbf.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/kalini/kalini-women-solid-denim-kurti/48933128/buy",
    "title": "KALINI Women Solid Denim Kurti"
  },
  {
    "id": 23,
    "name": "Yellow Kurti",
    "cat": "Kurti",
    "price": 374,
    "code": "KC-024",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/7b22f0b2a8bb4f16b841964376d9404f.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/0e1a1b2e73ca4b37a1873c5ad9804f51.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/868c6a556edb4ebaa53caffb00a9dad6.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/a28b39987b924248a09d3a479a734b1b.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/anouk+rustic/anouk-rustic-ethnic-motifs-printed-v-neck-pure-cotton-kurti/49432302/buy",
    "title": "Anouk Rustic Ethnic Motifs Printed V-Neck Pure Cotton Kurti"
  },
  {
    "id": 24,
    "name": "Pink Kurti",
    "cat": "Kurti",
    "price": 399,
    "code": "KC-025",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/5e3696749af949fea1fca9aba63f4fe1.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/714390e478e84740be065293af505a73.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/80ae54a9be6c458cbb3c82e3436b494f.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/2937437747674992b5eb7691e648bb50.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/vishva+fashion/vishva-fashion-women-cotton-kurti/49529923/buy",
    "title": "VISHVA FASHION Women Cotton Kurti"
  },
  {
    "id": 25,
    "name": "Black Kurti 6",
    "cat": "Kurti",
    "price": 424,
    "code": "KC-026",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/21/2a937103498944bbbadc6589f28f1996.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/21/a7b18a9575654da48a5486ae9f9cc373.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/21/f5fea24893df44c6a50c0c541e08c58c.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/21/50ec8f671d414478bb32dedc5a01519d.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/sangria/sangria-floral-printed-v-neck-tiered-kurti/48601205/buy",
    "title": "Sangria Floral Printed V-Neck Tiered Kurti"
  },
  {
    "id": 26,
    "name": "Brown Kurti",
    "cat": "Kurti",
    "price": 449,
    "code": "KC-027",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/14/5a96b971ce954e34ba6c9c474320265f.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/14/474574e202614193b017e3e1d252ba55.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/14/a793b1b8591446838be6f0dc6fc22673.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/14/b9eadcea3103407287d3a97c1304516a.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/style+prezone/style-prezone-floral-embroidered-thread-work-thread-work-kurti/46263098/buy",
    "title": "STYLE PREZONE Floral Embroidered Thread Work Thread Work Kurti"
  },
  {
    "id": 27,
    "name": "Rust Kurti 8",
    "cat": "Kurti",
    "price": 474,
    "code": "KC-028",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/1c6b3e2392af49c59eebc233949fc11a.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/41e09f3ccdc54ae7a1e6c66714d3853a.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/b84eb3731b13433c8c4fe56e06776ad5.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/688886fba9d44f13a626bbcd9cb9d167.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/label+tu+hai/label-tu-hai-ethnic-motifs-woven-design-v-neck-flared-sleeves-kurti/49508387/buy",
    "title": "Label Tu Hai Ethnic Motifs Woven Design V-Neck Flared Sleeves Kurti"
  },
  {
    "id": 28,
    "name": "Pink Kurti 9",
    "cat": "Kurti",
    "price": 499,
    "code": "KC-029",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/25/7von2OpD_ff9ccfe41ce6465d80f9d6ce600def75.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/25/haehim65_36602b713c9a46b3a53fc0072dd0c5c9.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/25/hyiTr1Ib_d9776971d68b431c852576d7fb4315d6.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/25/bcOU5Alg_6cf6ff0ac3204793b3a90586ae4f9138.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/masakali/masakali-leheriya-printed-v-neck-kurti/40312955/buy",
    "title": "MASAKALI Leheriya Printed V-Neck Kurti"
  },
  {
    "id": 29,
    "name": "Green Kurti",
    "cat": "Kurti",
    "price": 524,
    "code": "KC-030",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/9/31be7f6a9f1144d2b26f447b67c4c7fd.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/9/8d6fcd2c989a4c23a8d656b237a336d7.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/9/fd36a4fb9a2d44d1b7293f01d7082e53.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/9/8a6690f946e7413c80bab48142afeac8.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/aafami/aafami-v-neck-pure-cotton-kurti/47167302/buy",
    "title": "AAFAMI V-Neck Pure Cotton Kurti"
  },
  {
    "id": 30,
    "name": "Navy Blue Kurti 11",
    "cat": "Kurti",
    "price": 549,
    "code": "KC-031",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/AUGUST/20/b48ddf0d3943429196ac929347537b96.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/20/596f97c1220347fc9ade438a645bf22b.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/20/6cff144d20fc455cab486d3dda6671d2.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/20/004dbc2583b9489a9079ca9e24fe6f5d.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/shirtzone/shirtzone-floral-printed-square-neck-pure-cotton-kurti/45460718/buy",
    "title": "SHIRTZONE Floral Printed Square Neck Pure Cotton Kurti"
  },
  {
    "id": 31,
    "name": "Lavender Kurti",
    "cat": "Kurti",
    "price": 574,
    "code": "KC-032",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/1ef8b1e97a6b42b7bdb5f670e2273bef.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/7f604e29163b42a8917bbeb4c6917ea2.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/c916298770674120abc32e4b70daf50c.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/9b79821f2b1c4b8dacdb7792a930e29d.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/all+about+you/all-about-you-embroidered-thread-work-pure-cotton-blend-thread-work-pleated-kurti/49418584/buy",
    "title": "all about you Embroidered Thread Work Pure Cotton Blend Thread Work Pleated Kurti"
  },
  {
    "id": 32,
    "name": "Red Kurti",
    "cat": "Kurti",
    "price": 599,
    "code": "KC-033",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/4/08fd2371499445d080002c8d9c661ff7.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/4/21309d4b65514971811b56590137c99d.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/4/316bf141902b47ce8fc925419f73022d.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/4/f576704950c641839fb0cc0d97821bf3.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/sangria/sangria-botanical-printed-v-neck-pure-cotton-blend-kurti/46966794/buy",
    "title": "Sangria Botanical Printed V-Neck Pure Cotton Blend Kurti"
  },
  {
    "id": 33,
    "name": "Off White Kurti",
    "cat": "Kurti",
    "price": 624,
    "code": "KC-034",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/MARCH/13/MA7TbcHa_08d1d3ea4f844537a4831d7119ca6216.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/13/2L7KUkyE_dd2e307c5a114b89b75312432355f447.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/15/TsSyu2cY_ff63caedc7814ca880de0fe2a18dc2ba.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/13/TwQilEcu_179757437bed44fda7810406e17fcffc.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/jahida+comfort+with+style/jahida-comfort-with-style-floral-printed-square-neck-pure-cotton-kurti/40663213/buy",
    "title": "JAHIDA COMFORT WITH STYLE Floral Printed Square Neck Pure Cotton Kurti"
  },
  {
    "id": 34,
    "name": "Blue Kurti",
    "cat": "Kurti",
    "price": 649,
    "code": "KC-035",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/22/dYWXFfkq_c680233c67d34768a461c3bb5fbc20b2.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/22/UoquwnLP_ca62e7df23094cfda0642c6765936109.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/22/UESbVJ76_d07bc2ef87b4416285a040ed3f776967.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/22/VOAykOVA_3a0c89f4f47f4d5693c8f1bc832ac737.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/anouk/anouk-floral-embroidered-v-neck-thread-work-liva-blend-thread-work-kurti/44509297/buy",
    "title": "Anouk Floral Embroidered V-Neck Thread Work Liva Blend Thread Work Kurti"
  },
  {
    "id": 35,
    "name": "Maroon Kurti",
    "cat": "Kurti",
    "price": 674,
    "code": "KC-036",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/f9fb075a5ed7483f9866989170f5f55f.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/fe7bdceebffc4307aa124e066ed979ab.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/3f9df32191da4eb38add8ecd83012767.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/8b31c7d46acf46fa915deeb79cc74af8.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/nandani+textile/nandani-textile-ethnic-motifs-printed-v-neck-pure-cotton-blend-anarkali-kurti/49509931/buy",
    "title": "NANDANI TEXTILE Ethnic Motifs Printed V-Neck Pure Cotton Blend Anarkali Kurti"
  },
  {
    "id": 36,
    "name": "Black Kurti 17",
    "cat": "Kurti",
    "price": 699,
    "code": "KC-037",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/19/x7yXHHnH_535313e9388a4349abfc807d744b5577.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/19/Y4UPn0jS_be0725d9d161466b9de6c59f347e7bcb.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/19/wB32KApe_46db1916ddbb4e6c8331552c252738db.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/19/TpQ19KNE_1eb30a2fb1204a04b6634c37ec8a7819.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/qazmi/qazmi-kashmiri-aari-work-viscose-rayon-a-line-flared-kurti/37801325/buy",
    "title": "Qazmi Kashmiri Aari Work Viscose Rayon A-Line Flared Kurti"
  },
  {
    "id": 37,
    "name": "Blue Kurti 18",
    "cat": "Kurti",
    "price": 724,
    "code": "KC-038",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/8/ab2903b63086424eb3b451672dafc22f.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/8/0e217a6ddaf14070b7291b438dd28bcc.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/8/990be6f6dc50475f9288a17d7942498b.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/8/03c510bfc3cb48b98cf196b6de072d6c.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/faneshma/faneshma-floral-printed-square-neck-pure-cotton-kurti/44891384/buy",
    "title": "FANESHMA Floral Printed Square Neck Pure Cotton Kurti"
  },
  {
    "id": 38,
    "name": "Maroon Kurti 19",
    "cat": "Kurti",
    "price": 749,
    "code": "KC-039",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JUNE/6/dx07uHPE_5cbe55c574884494be3472f19793cecb.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/6/yvYjocY7_ba079f940a274f7f9c5401ff387f500f.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/6/p1hn4MQ2_8393fc6a678c4f7ea6854f6cf8ed27d5.jpg",
      "https://assets.myntassets.com/assets/images/2026/JUNE/6/TrVKRCEx_80a0f8952a6848b69400acb498022335.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/kurvee/kurvee-floral-printed-square-neck-pure-cotton-kurti/42874248/buy",
    "title": "KURVEE Floral Printed Square Neck Pure Cotton Kurti"
  },
  {
    "id": 39,
    "name": "Pink Kurti 20",
    "cat": "Kurti",
    "price": 774,
    "code": "KC-040",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/11/079dc487ea834a9980df4c008bd376a8.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/11/88e164bc81024365b52741430a6ef3c8.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/11/db917c00dd1245e0a8b6c71fc0b444ef.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/11/720f1fa087c24db9b593c37b0bf26142.jpg"
    ],
    "source": "https://www.myntra.com/kurtis/here%26now/herenow-ethnic-motifs-printed-v-neck-pure-cotton-blend-kurti/49271113/buy",
    "title": "HERE&NOW Ethnic Motifs Printed V-Neck Pure Cotton Blend Kurti"
  },
  {
    "id": 40,
    "name": "Lavender Lehenga",
    "cat": "Lehenga",
    "price": 1499,
    "code": "KC-041",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/AUGUST/28/oUx9Dlxe_4d005e32f3024e18bc04900ebf96107d.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/28/4R6gyaNr_15455fee67af4940b5c015aa44bbbefd.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/28/gKOeJ3IK_191e4496be994c2589f542f090f996b3.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/28/SK2JwzlN_025aa186bd58418f84f900b7bc36ccab.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/sangria/sangria-embroidered-ready-to-wear-lehenga--blouse-with-dupatta/36653402/buy",
    "title": "Sangria Embroidered Ready to Wear Lehenga & Blouse With Dupatta"
  },
  {
    "id": 41,
    "name": "Gold Lehenga",
    "cat": "Lehenga",
    "price": 1524,
    "code": "KC-042",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/4/56c2da830c2e44d285c84dc995882323.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/4/0a67804aec3b4ce4ac31c201026b378d.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/4/c0bd6c7a53074226a5c9f6824da35b83.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/4/c4cbe8ce0cb54113ab529acbdacf8514.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/swami+studio/swami-studio--semi-stitched-lehenga-choli-with-dupatta-set-gold-maroon/46554585/buy",
    "title": "SWAMI STUDIO  Semi Stitched Lehenga Choli With Dupatta Set Gold Maroon"
  },
  {
    "id": 42,
    "name": "Off White Lehenga",
    "cat": "Lehenga",
    "price": 1549,
    "code": "KC-043",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/16/TrvWzKqm_2abf1f369df94f33a55e6c7017c047a8.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/16/e6dKsAZE_14331844b83749d6bbfc5b13d299b919.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/16/zpx8atSp_16ece7e5cb5e4f8cb10b62debd05b656.jpg",
      "https://assets.myntassets.com/assets/images/2026/FEBRUARY/16/xA3PB4EV_766626969a574f028abe6f90d87cfb8f.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/siddeshwary+fab/siddeshwary-fab-embroidered-sequinned-semi-stitched-lehenga--blouse-with-dupatta/40074009/buy",
    "title": "SIDDESHWARY FAB Embroidered Sequinned Semi-Stitched Lehenga & Blouse With Dupatta"
  },
  {
    "id": 43,
    "name": "Pink Lehenga",
    "cat": "Lehenga",
    "price": 1574,
    "code": "KC-044",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/d68ee7b29b6c448490784c861bda4920.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/05398ea5ca074e01bf3b1c502ca0deda.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/516ea80d80ba41438def52ca82558001.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/e942743a26204e37ad514a62a2c99539.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/reelove+factory/reelove-factory-embroidered-semi-stitched-lehenga--unstitched-blouse-with-dupatta/47630841/buy",
    "title": "REELOVE FACTORY Embroidered Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 44,
    "name": "Blue Lehenga",
    "cat": "Lehenga",
    "price": 1599,
    "code": "KC-045",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/MARCH/11/DFNrA9WT_48da4784e2a74569930172175f070f50.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/11/3KOHshZ4_4284b98fc6ec4e16b9f7009cd3c462c0.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/11/gIKv72ox_7ddfa2adeab84176bcc44f4bcf925837.jpg",
      "https://assets.myntassets.com/assets/images/2025/MARCH/11/j5CZgpNr_e71c1b3c1bba439bbeabe12f1c6db8c8.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/sangria/sangria-printed-ready-to-wear-lehenga--blouse-with-dupatta/33149512/buy",
    "title": "Sangria Printed Ready To Wear Lehenga & Blouse With Dupatta"
  },
  {
    "id": 45,
    "name": "Pink Lehenga 6",
    "cat": "Lehenga",
    "price": 1624,
    "code": "KC-046",
    "photos": [
      "https://assets.myntassets.com/assets/images/33773259/2025/6/9/1e24db02-08e6-46e4-a03e-d74b3c4db0c51749488414227-MADHURAM-Embroidered-Ready-To-Wear-Lehenga--Choli-2131749488-1.jpg",
      "https://assets.myntassets.com/assets/images/33773259/2025/6/9/9f0b8482-3d7f-4f9f-9599-06a6f2c00da71749488414050-MADHURAM-Embroidered-Ready-To-Wear-Lehenga--Choli-2131749488-7.jpg",
      "https://assets.myntassets.com/assets/images/33773259/2025/6/9/049fc62c-be4f-4054-9c0f-b681d5cc94a51749488414136-MADHURAM-Embroidered-Ready-To-Wear-Lehenga--Choli-2131749488-4.jpg",
      "https://assets.myntassets.com/assets/images/33773259/2025/6/9/a88eca4a-6b91-4e8e-be99-625cfbb72f671749488414106-MADHURAM-Embroidered-Ready-To-Wear-Lehenga--Choli-2131749488-5.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/madhuram/madhuram-embroidered-ready-to-wear-v-neck-lehenga--choli/33773259/buy",
    "title": "MADHURAM Embroidered Ready To Wear V-Neck Lehenga & Choli"
  },
  {
    "id": 46,
    "name": "Mauve Lehenga",
    "cat": "Lehenga",
    "price": 1649,
    "code": "KC-047",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/20/0be329e90c4e4fd9a8f31dff3e4a2576.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/20/6dcf673f483348ff956cd2a4533665df.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/20/19af540398f447998af9fb533779f231.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/20/b8170c519a1d4d299f2c39cd8933e1d3.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/sangria/sangria-foil-print-ready-to-wear-lehenga--blouse-with-dupatta/47456228/buy",
    "title": "Sangria Foil Print Ready to Wear Lehenga & Blouse With Dupatta"
  },
  {
    "id": 47,
    "name": "Yellow Lehenga",
    "cat": "Lehenga",
    "price": 1674,
    "code": "KC-048",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/5bcbe7fef61b4e2188749e80c4a46e81.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/f66cf8d46c99491385e1a0c0d2d0bd37.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/1ad2ebfc7ca14e53a10a41a5c1e72b2b.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/4026c1d419574ffa9b4b2b0f95939fa8.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/reelove+factory/reelove-factory-embroidered-semi-stitched-lehenga--unstitched-blouse-with-dupatta/47630836/buy",
    "title": "REELOVE FACTORY Embroidered Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 48,
    "name": "Mustard Lehenga",
    "cat": "Lehenga",
    "price": 1699,
    "code": "KC-049",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/AUGUST/21/0007e6dd1e4741a199e1b1144e0bea03.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/21/914f1b52f4be489e937ce4a436266762.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/21/42ce14cd38d44ec584c422fddb3e9f19.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/21/e2d91f8e56c74278b863791940eb1bd0.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/closin/closin-embroidered-thread-work-ready-to-wear-lehenga--unstitched-blouse-with-dupatta/45468408/buy",
    "title": "Closin Embroidered Thread Work Ready to Wear Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 49,
    "name": "Navy Blue Lehenga",
    "cat": "Lehenga",
    "price": 1724,
    "code": "KC-050",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/MARCH/25/y4oYoTMD_a3648d4bbb7c41cbbd45d6eda331d51b.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/25/19EsIv62_7517b79c227149ca9c03e8d7f4c1c7c2.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/25/0UOaSDAa_3aabbc6f33de42ed90003c455695edc8.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/25/morQs7cB_aeac133cbb504f22a6133d8e25a5f2f5.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/madhuram/madhuram-embroidered-ready-to-wear-lehenga--top/40914046/buy",
    "title": "MADHURAM Embroidered Ready to Wear Lehenga & Top"
  },
  {
    "id": 50,
    "name": "Pink Lehenga 11",
    "cat": "Lehenga",
    "price": 1749,
    "code": "KC-051",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/APRIL/2/qqsScGAR_ecdb3935af2640f497fddbf0e9cde2c4.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/2/LoxxNwFk_eda6da508b66493a9179c0f707cec8ed.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/2/oUefEz1s_1b5a69352e3f4a4bb194afef956a80ce.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/2/HMZ29KUI_cd1f3b2b5eab491cabad36f22e55ad4f.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/shavidr+enterprise/shavidr-enterprise-block-print-ready-to-wear-lehenga--unstitched-blouse-with-dupatta/41100955/buy",
    "title": "SHAVIDR ENTERPRISE Block Print Ready to Wear Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 51,
    "name": "Orange Lehenga",
    "cat": "Lehenga",
    "price": 1774,
    "code": "KC-052",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/8/b9ac6d44b37e40d8acaa9db6630a0aa4.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/8/fdf1504b440045d4b8b2f8680ba41e2d.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/8/19633887cab84677a69279c7b4ec975b.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/8/fd36842822184740afe561f6c37f81eb.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/blush+street/blush-street-embroidered-semi-stitched-lehenga--unstitched-blouse-with-dupatta/47099342/buy",
    "title": "BLUSH STREET Embroidered Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 52,
    "name": "Teal Lehenga",
    "cat": "Lehenga",
    "price": 1799,
    "code": "KC-053",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/APRIL/6/P7hdxXeV_60a7b0be8a7e4cc79cf6dda233bd0395.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/6/5hcPcquz_822c46e50acf48fa8bb455f1bc4d0b04.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/6/vOJdmbUG_4d36564d8d7a43f092b455b1359bdaf5.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/6/bJ5nyZ59_cf01757d7bcf4233bf2ff15788adfc0a.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/madhuram/madhuram-embroidered-ready-to-wear-lehenga-/41172656/buy",
    "title": "MADHURAM Embroidered Ready to Wear Lehenga &"
  },
  {
    "id": 53,
    "name": "Cream Lehenga",
    "cat": "Lehenga",
    "price": 1824,
    "code": "KC-054",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/15/ts8ae6WS_06e6b8d22e964dd3b681d629cb08c499.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/15/Uy7DKtAo_cf52e2ca64894eee8112414c9254605c.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/15/jFjLwlZz_775517b746c54f2ba6aa46b0c1879f55.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/15/GZipfXAs_9fc778be2f5845c392a867c4e3ed9faa.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/drip+chowk/drip-chowk-semi-stitched-lehenga--unstitched-blouse-with-dupatta/44262987/buy",
    "title": "DRIP CHOWK Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 54,
    "name": "White Lehenga",
    "cat": "Lehenga",
    "price": 1849,
    "code": "KC-055",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/e1088bc9c2d84313a45859c15c31e60c.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/54a469730d2e4c34b6ca34acb46ccf48.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/701a934e37634bf6aa6f5da38e355608.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/8b3804e2256149e2bcbf1e5bb3017601.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/baesd/baesd-embroidered-mirror-work-semi-stitched-lehenga--unstitched-blouse-with-dupatta/47613233/buy",
    "title": "BAESD Embroidered Mirror Work Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 55,
    "name": "Pink Lehenga 16",
    "cat": "Lehenga",
    "price": 1874,
    "code": "KC-056",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/c214c56aab954961a0119615261ee26b.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/ca1af6f2afa742af9ab0ca5196706e2d.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/a831bf318eaf4b2c80c5355e998692ce.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/e9e129ee913d4be793ab9b60c34b70ba.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/ivaris/ivaris-ready-to-wear-lehenga--unstitched-blouse-with-dupatta/45356201/buy",
    "title": "IVARIS Ready to Wear Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 56,
    "name": "Cream Lehenga 17",
    "cat": "Lehenga",
    "price": 1899,
    "code": "KC-057",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/AUGUST/29/2iBgjvBn_00ab66dbff734929a5f639823310bf1f.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/29/ULcE44fE_d5b357e0c66e4ccea21ddbdc5ee00c6c.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/29/er5xEXwn_9cb64953c9f249dcb0f15e53a00f6640.jpg",
      "https://assets.myntassets.com/assets/images/2025/AUGUST/29/kZ128Z6K_385259136c3141fb8fd37f03e2482b0a.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/fabcartz/fabcartz-embroidered-semi-stitched-silk-lehenga--unstitched-blouse-with-dupatta/36666793/buy",
    "title": "Fabcartz Embroidered Semi-Stitched Silk Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 57,
    "name": "Pink Lehenga 18",
    "cat": "Lehenga",
    "price": 1924,
    "code": "KC-058",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JANUARY/29/nRse06qW_828972e527eb48e2b3116312655f8f8c.jpg",
      "https://assets.myntassets.com/assets/images/2026/JANUARY/29/94IBgM3R_3f69126e83d5473499612813fff1ccf5.jpg",
      "https://assets.myntassets.com/assets/images/2026/JANUARY/29/pjAVWN4D_a0e9f4014ecc496381ae4b20f5c4651d.jpg",
      "https://assets.myntassets.com/assets/images/2026/JANUARY/29/f166NKwv_5c4a615948a24d149ebe04633121a05d.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/nancy+designer/nancy-designer-embroidered-thread-work-ready-to-wear-lehenga--blouse-with-dupatta/39688647/buy",
    "title": "NANCY DESIGNER Embroidered Thread Work Ready to Wear Lehenga & Blouse With Dupatta"
  },
  {
    "id": 58,
    "name": "Maroon Lehenga",
    "cat": "Lehenga",
    "price": 1949,
    "code": "KC-059",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/d929d8a157064fdf8337c21bdcdd4ec2.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/3312401196e84ab1948acd6e1d6d30d9.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/718ce9c910f14c3284938b35149333f2.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/27/6e82c023a2df48d08a182bc0f445b1f6.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/baesd/baesd-embroidered-semi-stitched-lehenga--unstitched-blouse-with-dupatta/47613199/buy",
    "title": "BAESD Embroidered Semi-Stitched Lehenga & Unstitched Blouse With Dupatta"
  },
  {
    "id": 59,
    "name": "Cream Lehenga 20",
    "cat": "Lehenga",
    "price": 1974,
    "code": "KC-060",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/15/AExMRRck_53acd49618984bddb4b738767c2226e7.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/15/vXj8xuS4_57e64a27c2664f7ab9be901be3325f9c.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/15/dOtb7bUE_cfc283698cfd4dc6a928ff723965d48a.jpg",
      "https://assets.myntassets.com/assets/images/2025/NOVEMBER/15/cGS2bB21_3f1b957eba7f48acbe7f1e6e255affab.jpg"
    ],
    "source": "https://www.myntra.com/lehenga-choli/madhuram/madhuram-embroidered-thread-work-ready-to-wear-lehenga-/37992412/buy",
    "title": "MADHURAM Embroidered Thread Work Ready to Wear Lehenga &"
  },
  {
    "id": 60,
    "name": "Gold Jewellery",
    "cat": "Jewellery",
    "price": 149,
    "code": "KC-061",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/213cf7f052d846168df55f78cba152ce.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/e29cef0670d844859b19f41058da039a.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/78fa8f47537f45f196b69fb4ba4491cf.jpg",
      "https://assets.myntassets.com/assets/images/2026/AUGUST/17/116558faae9341ac87ed54e45467dc4d.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/sangria/sangria-gold-plated-american-diamond-necklace-and-earrings/45361770/buy",
    "title": "Sangria Gold-Plated American Diamond Necklace and Earrings"
  },
  {
    "id": 61,
    "name": "Gold Jewellery 2",
    "cat": "Jewellery",
    "price": 174,
    "code": "KC-062",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/I3qkJ7dq_da358343227345cb80b1f1d15d685b4f.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/EhsfWPbJ_73f5b19b28984d32a3b9119860a0c810.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/vGa5pfU4_eb2430caa90e49eba0451df558acc3a6.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/9COcT8D2_c01c262cd44249f3b669436ad06a3f3d.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/divastri/divastri-gold-plated-american-diamond-studded-jewellery-set/38729575/buy",
    "title": "DIVASTRI Gold Plated American Diamond Studded Jewellery Set"
  },
  {
    "id": 62,
    "name": "Multi Jewellery",
    "cat": "Jewellery",
    "price": 199,
    "code": "KC-063",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/9/eafeb8dcc46e4ed0b518b9728afead78.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/9/26bc237efad44fdf90234f8c5c532049.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/9/972d4c3beeb74f6caa3f84b74ecc4a34.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/9/2a4e8ec665e54cba8c04de5a87da916e.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/vivanta+design/vivanta-design-gold-plated-temple-cubic-zirconia-necklace-and-earrings/47950900/buy",
    "title": "VIVANTA DESIGN Gold-Plated Temple Cubic Zirconia Necklace and Earrings"
  },
  {
    "id": 63,
    "name": "Gold Jewellery 4",
    "cat": "Jewellery",
    "price": 224,
    "code": "KC-064",
    "photos": [
      "https://assets.myntassets.com/assets/images/2024/OCTOBER/16/N8OsQRSx_86249bc59bb84384a245f3b54547b88f.jpg",
      "https://assets.myntassets.com/assets/images/2024/OCTOBER/16/mC2O0mJ1_5506838242b9449f9cbe548fcdfcb83d.jpg",
      "https://assets.myntassets.com/assets/images/2024/OCTOBER/16/6H7f6mdR_b37f55d225cf4a6a97c4506b0af983bb.jpg",
      "https://assets.myntassets.com/assets/images/2024/OCTOBER/16/efB6JrLP_4b594accd74b4bcab6dd092a2c561c4e.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/zaveri+pearls/zaveri-pearls-gold-plated-meenakari-kundan-studded--beaded-jewellery-set/31329208/buy",
    "title": "Zaveri Pearls Gold-Plated Meenakari Kundan-Studded & Beaded Jewellery Set"
  },
  {
    "id": 64,
    "name": "Gold Jewellery 5",
    "cat": "Jewellery",
    "price": 249,
    "code": "KC-065",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/6/f74e02f21f9c4c2d82911614ec65aa4f.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/6/3a57926f281f450c95c398ce1821a1d2.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/6/92a864da3a884448ae41eea497bc01c6.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/6/314c44d811764b3e808013d6a73dae6c.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/sangria/sangria-gold-plated-american-diamond-necklace-and-earrings/47046454/buy",
    "title": "Sangria Gold-Plated American Diamond Necklace and Earrings"
  },
  {
    "id": 65,
    "name": "Gold Jewellery 6",
    "cat": "Jewellery",
    "price": 274,
    "code": "KC-066",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/146ae775122044a7bb3c7ebaeab7ea18.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/99ac056d259944d7bf5841fcb5926cc7.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/c97080a41b2047fb932bdcbe17cb896b.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/16/ce184afdcfec4e918f46d564da726a96.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/durati/durati-gold-plated-choker-stone-studded--beaded-necklace-and-earrings/49451467/buy",
    "title": "DURATI Gold-Plated Choker Stone Studded & Beaded Necklace and Earrings"
  },
  {
    "id": 66,
    "name": "Gold Jewellery 7",
    "cat": "Jewellery",
    "price": 299,
    "code": "KC-067",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/APRIL/25/BZDXejzx_5c212108bcaf40cba9989ca4cb8a4419.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/25/9ofRPJLl_e5c43a096d4c4ea5861ca716f8e87fe9.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/25/1iXFKfJ6_ec572bfed893458580c5ca848e74861a.jpg",
      "https://assets.myntassets.com/assets/images/2026/APRIL/25/0sgZH1jY_5f6c21f0f50a43129d2bd26e8bfb5937.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/talish/talish-gold-plated-american-diamond-necklace-and-earrings/41628464/buy",
    "title": "Talish Gold-Plated American Diamond Necklace and Earrings"
  },
  {
    "id": 67,
    "name": "Purple Jewellery",
    "cat": "Jewellery",
    "price": 324,
    "code": "KC-068",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/MARCH/30/kve7qwGN_228d3cce3a3b479794851b8fee775c40.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/30/3mTs2hU9_33b26ebe6cc94053a0631ed986da3bf8.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/30/cjJLlAxV_8da630723e2a4e769d22a07ecdb8c9ee.jpg",
      "https://assets.myntassets.com/assets/images/2026/MARCH/30/GpXT1qc5_d0dbcff56c21430588380143ec435991.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/stella+bella/stella-bella-gold-plated-crystals/41014154/buy",
    "title": "Stella Bella Gold-Plated Crystals"
  },
  {
    "id": 68,
    "name": "Silver Jewellery",
    "cat": "Jewellery",
    "price": 349,
    "code": "KC-069",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/20/kPF6um6k_9b98fc718ce34458ae64e8e2cdbab72c.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/20/sgO6hSco_77aaf76284664705baba3fe406660a49.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/20/foZcnPLc_966258554f584f9f8c2bdffb41513b2a.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/20/ia5pVCjA_34a53acec6d64fb19a9b5c4671beada8.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/dressberry/dressberry-silver-plated-cz-studded-jewellery-set/31892981/buy",
    "title": "DressBerry Silver-Plated CZ-Studded Jewellery Set"
  },
  {
    "id": 69,
    "name": "Gold Jewellery 10",
    "cat": "Jewellery",
    "price": 374,
    "code": "KC-070",
    "photos": [
      "https://assets.myntassets.com/assets/images/28915384/2024/6/1/aa16ced4-f1b8-4873-80b5-660ec4fea4bb1717214677872-Zaveri-Pearls-Gold-Plated-Austrian-Diamond-Studded-Jewellery-1.jpg",
      "https://assets.myntassets.com/assets/images/28915384/2024/6/1/a27743b4-3399-4254-8cc7-803c9057cd891717214677808-Zaveri-Pearls-Gold-Plated-Austrian-Diamond-Studded-Jewellery-6.jpg",
      "https://assets.myntassets.com/assets/images/28915384/2024/6/1/5f165490-3570-48bb-8a2a-720d9ce8c10d1717214677796-Zaveri-Pearls-Gold-Plated-Austrian-Diamond-Studded-Jewellery-7.jpg",
      "https://assets.myntassets.com/assets/images/28915384/2024/6/1/cb6d3fb6-8d63-410b-8a0c-a14f39f03b131717214677859-Zaveri-Pearls-Gold-Plated-Austrian-Diamond-Studded-Jewellery-2.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/zaveri+pearls/zaveri-pearls-gold-plated-austrian-diamond-studded-jewellery-set/28915384/buy",
    "title": "Zaveri Pearls Gold-Plated Austrian Diamond-Studded Jewellery Set"
  },
  {
    "id": 70,
    "name": "Green Jewellery",
    "cat": "Jewellery",
    "price": 399,
    "code": "KC-071",
    "photos": [
      "https://assets.myntassets.com/assets/images/34150971/2025/6/2/9fb381b7-850e-469c-b04b-5e0999162d301748871796370-Zaveri-Pearls-Kundan-Studded--Beaded-Jewellery-Set-936174887-1.jpg",
      "https://assets.myntassets.com/assets/images/34150971/2025/6/2/996962f2-a912-4810-b1bb-98fa4ac0c3f61748871796227-Zaveri-Pearls-Kundan-Studded--Beaded-Jewellery-Set-936174887-5.jpg",
      "https://assets.myntassets.com/assets/images/34150971/2025/6/2/511047c8-bab9-4ef8-a02e-70b055abe84c1748871796299-Zaveri-Pearls-Kundan-Studded--Beaded-Jewellery-Set-936174887-3.jpg",
      "https://assets.myntassets.com/assets/images/34150971/2025/6/2/dad7e679-5f18-4ba7-ba3f-473f1c7002e81748871796335-Zaveri-Pearls-Kundan-Studded--Beaded-Jewellery-Set-936174887-2.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/zaveri+pearls/zaveri-pearls-kundan-studded--beaded-jewellery-set/34150971/buy",
    "title": "Zaveri Pearls Kundan-Studded & Beaded Jewellery Set"
  },
  {
    "id": 71,
    "name": "White Jewellery",
    "cat": "Jewellery",
    "price": 424,
    "code": "KC-072",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/6/c38182f2825249b49efd67dfc0cd6275.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/6/04b3937d63b1415a9a98b507133d3a55.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/6/599360b4a92848b9b57d436afdac2046.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/6/2dfff5b622784cc5806733f025994f14.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/fab+creations/fab-creations-gold-plated-kundan-necklace-and-earrings/49091814/buy",
    "title": "FAB CREATIONS Gold-Plated Kundan Necklace and Earrings"
  },
  {
    "id": 72,
    "name": "Gold Jewellery 13",
    "cat": "Jewellery",
    "price": 449,
    "code": "KC-073",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/1a88973905cf4e83bfaccf562dc1ded4.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/e958d160979d46fd826eed403dbb307f.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/a4fbc8ea236b450cb69b560699ddefc5.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/24bab195d52b4dfda01100c9bbd78b43.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/rubans/rubans-22k-gold-plated-emerald-green-stone-studded-choker-necklace-set-with-gold-beads/29582428/buy",
    "title": "Rubans 22K Gold-Plated Emerald Green Stone Studded Choker Necklace Set with Gold Beads"
  },
  {
    "id": 73,
    "name": "Gold Jewellery 14",
    "cat": "Jewellery",
    "price": 474,
    "code": "KC-074",
    "photos": [
      "https://assets.myntassets.com/assets/images/34335028/2025/5/29/6b9b1d5e-b432-46c2-a7b5-f1cbfb5a0d581748538127650-Zaveri-Pearls-Set-Of-2-Gold-Plated-Stone-Studded-Jewellery-S-1.jpg",
      "https://assets.myntassets.com/assets/images/34335028/2025/5/29/bcaa5371-e06f-412f-ae5d-0d6d9414373c1748538127508-Zaveri-Pearls-Set-Of-2-Gold-Plated-Stone-Studded-Jewellery-S-5.jpg",
      "https://assets.myntassets.com/assets/images/34335028/2025/5/29/fa446730-0d23-4a15-841c-ec0297ee12551748538127473-Zaveri-Pearls-Set-Of-2-Gold-Plated-Stone-Studded-Jewellery-S-6.jpg",
      "https://assets.myntassets.com/assets/images/34335028/2025/5/29/e2f5e12b-72dd-497c-bf56-9d63acf8a5921748538127614-Zaveri-Pearls-Set-Of-2-Gold-Plated-Stone-Studded-Jewellery-S-2.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/zaveri+pearls/zaveri-pearls-set-of-2-gold-plated-stone-studded-jewellery-sets/34335028/buy",
    "title": "Zaveri Pearls Set Of 2 Gold-Plated Stone Studded Jewellery Sets"
  },
  {
    "id": 74,
    "name": "Gold Jewellery 15",
    "cat": "Jewellery",
    "price": 499,
    "code": "KC-075",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/RZZ4V9jb_195effac1afe4a928a714fa28d71ee8f.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/w3n2GHUH_cba2a809e6934398a8404b9103bbf49c.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/45muU8w2_fe058b2370ee4d3c8bfb8a6ae328409e.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/17/qoQpBlm6_c606492262e348c8943d26bb2c6446dd.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/divastri/divastri-gold-plated-american-diamond-studded-jewellery-set/38729578/buy",
    "title": "DIVASTRI Gold Plated American Diamond Studded Jewellery Set"
  },
  {
    "id": 75,
    "name": "Gold Jewellery 16",
    "cat": "Jewellery",
    "price": 524,
    "code": "KC-076",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/38300d918cc0428cb78aa01edfe3c67c.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/070f1798d3ad453dadd372ed699c9f8c.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/8a144aa6bc4142ba8b249a1faf31fe9d.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/18/2f14a88b6df4428e8299dfcf80cfcf48.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/rubans/rubans-22k-gold-plated-brass-emerald-ruby-pink-kundan--cz-stone-traditional-necklace-set/24947008/buy",
    "title": "Rubans 22K Gold-Plated Brass Emerald Ruby Pink Kundan & CZ Stone Traditional Necklace Set"
  },
  {
    "id": 76,
    "name": "Gold Jewellery 17",
    "cat": "Jewellery",
    "price": 549,
    "code": "KC-077",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/21/hv2rquli_5ab48f8a2ff640d797b4901e54bd76d2.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/21/I3UV8wak_ab57348d2e0e4ce4918283ef3c1f33cf.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/21/PJ9A7cHf_dbfac2815f4f469bb5845ab6879d18e4.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/21/Gd9xzMCg_d1568305435d434e8178ef549e79c9fd.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/neelayaa/neelayaa-22k-gold-plated-cubic-zirconia-stone-studded-jewellery-set-/44328468/buy",
    "title": "Neelayaa 22k Gold-plated Cubic Zirconia Stone Studded Jewellery Set"
  },
  {
    "id": 77,
    "name": "White Jewellery 18",
    "cat": "Jewellery",
    "price": 574,
    "code": "KC-078",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/20/2f66f5cb9b654a02a7e7e61dc70d8a2a.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/20/48fa8901d46d468f96b7c0702b90fd38.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/20/bbe52ac47da94458951420ef33e87db3.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/20/430e114248014bf897e9c4efb68ecec3.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/vayu+jewellery/vayu-jewellery-silver-plated-layered-stone-studded-necklace-and-earrings/49588298/buy",
    "title": "VAYU JEWELLERY Silver-Plated Layered Stone-Studded Necklace and Earrings"
  },
  {
    "id": 78,
    "name": "Gold Jewellery 79",
    "cat": "Jewellery",
    "price": 599,
    "code": "KC-079",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/23/46c082c4c6014b4ebce95f913b438a50.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/23/1e28ffc9909c405ca7018049136ab084.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/23/4673c80d672a44b7bd730a9f599800dd.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/23/59c632b478fd407494b79d1586244c31.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/ixia+by+giva/ixia-by-giva-gold-plated-necklace-and-earrings/48611491/buy",
    "title": "IXIA by GIVA Gold-Plated Necklace and Earrings"
  },
  {
    "id": 79,
    "name": "Gold Jewellery 20",
    "cat": "Jewellery",
    "price": 624,
    "code": "KC-080",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/14/oPd3jQvQ_31353b3c1b9b4c6dabe38f39433bfa50.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/14/EgQc787U_d8bea57fb2134467beb409e3e30d6928.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/14/msw4coNG_a15f5ccaa1cd4ccda9c1ed1fef97b526.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/14/s89WrOH5_6a985f442d87459ab5112c26b15cda73.jpg"
    ],
    "source": "https://www.myntra.com/jewellery-set/anouk/anouk-gold-plated-kundan-jewellery-set/28260538/buy",
    "title": "Anouk Gold-Plated Kundan Jewellery Set"
  },
  {
    "id": 80,
    "name": "Pink Bag",
    "cat": "Bag",
    "price": 349,
    "code": "KC-081",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/25/d946a32d43174bcda745454fcda7f4ad.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/25/8c8c806077214992965dafe43b69aa93.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/25/f1cf336ec52f41668376198c36fd4ce0.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/25/b3f98b9b67494ed8843357230dadf5ff.jpg"
    ],
    "source": "https://www.myntra.com/handbags/mast+%26+harbour/mast--harbour-oversized-zip-detail-shopper-tote-bag/39290664/buy",
    "title": "Mast & Harbour Oversized Zip Detail Shopper Tote Bag"
  },
  {
    "id": 81,
    "name": "Black Bag",
    "cat": "Bag",
    "price": 374,
    "code": "KC-082",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/17/ab18ea660a234894a26b67defd2ad836.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/17/7eb18b8d36274baebf9c5ea659b3b045.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/17/3eb34620f0454881a6f913adea7cb9c9.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/17/44606fe0b98340b69f101965a37b3c03.jpg"
    ],
    "source": "https://www.myntra.com/handbags/puma/puma-academy-portable-bag/35360811/buy",
    "title": "Puma Academy Portable Bag"
  },
  {
    "id": 82,
    "name": "Black Bag 3",
    "cat": "Bag",
    "price": 399,
    "code": "KC-083",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/JULY/26/r3X3Kt4L_ef8c19044f234659b2cf634ae1a22630.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/26/jD7ioPyD_9e97608932dd438fbec52b6c1db71b95.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/26/jDrXykf6_cb86a7dca17641f7a69481f15203ed8c.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/26/fxlymxcc_c855dff939484cccab7b79798574ec26.jpg"
    ],
    "source": "https://www.myntra.com/handbags/goatter/goatter-textured-zip-detail-leather-structured-sling-bag/36008397/buy",
    "title": "Goatter Textured Zip Detail Leather Structured Sling Bag"
  },
  {
    "id": 83,
    "name": "Brown Bag",
    "cat": "Bag",
    "price": 424,
    "code": "KC-084",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/25/18585d110edb43eeb8839e8924345497.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/25/d66e801ce42e43a6ab29cdf4deffca77.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/25/ca38f3d94ee1407db1bd087b54224c33.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/25/e3ba54fa069943dbb5d5a6ba226d6c9c.jpg"
    ],
    "source": "https://www.myntra.com/handbags/zouk/zouk-mandala-ethnic-motifs-printed-synthetic-leather-structured-sling-bag/29799030/buy",
    "title": "ZOUK Mandala Ethnic Motifs Printed Synthetic Leather Structured Sling Bag"
  },
  {
    "id": 84,
    "name": "Blue Bag",
    "cat": "Bag",
    "price": 449,
    "code": "KC-085",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/30/de166e42d28c4374ab99eadcf08a16a3.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/30/7d19841a6f6d485a85f4f795e16b7c95.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/30/656d4049a9b54903817b60ba75b999a0.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/30/95795bc7df39400cbd4b12ad658e1647.jpg"
    ],
    "source": "https://www.myntra.com/handbags/zouk/zouk-flomotif-floral-leather-printed-adjustable-strap-zip-detail-structured-sling-bag/29799034/buy",
    "title": "ZOUK Flomotif Floral Leather Printed Adjustable Strap Zip Detail Structured Sling Bag"
  },
  {
    "id": 85,
    "name": "Grey Bag",
    "cat": "Bag",
    "price": 474,
    "code": "KC-086",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/ba14a17142ae4cfeb157f784ffceedcf.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/81d738216b2944869bbcc34c1a0d21f0.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/bbc1276651304378b4750c014ad0fb08.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/55648ed607894623baf7ec9c3348d9a8.jpg"
    ],
    "source": "https://www.myntra.com/handbags/adidas/adidas-brand-logo-crossbody-bag/45670107/buy",
    "title": "ADIDAS Brand Logo Crossbody Bag"
  },
  {
    "id": 86,
    "name": "Brown Bag 7",
    "cat": "Bag",
    "price": 499,
    "code": "KC-087",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/3/d855f5a9dc4148358b8c56debcda5a82.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/3/52072e03ad164a6697a57c887dd1e681.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/3/4a0c53f13912472aaa93ba9f36da59b1.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/3/715bf448ba634d0ca108dee4f4e08b73.jpg"
    ],
    "source": "https://www.myntra.com/handbags/here%26now/herenow-textured/48999307/buy",
    "title": "HERE&NOW Textured"
  },
  {
    "id": 87,
    "name": "Black Bag 8",
    "cat": "Bag",
    "price": 524,
    "code": "KC-088",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/f593432f8fc947e0a48c6b202412ef9d.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/4e5ee5edc4074b8ca840b76bc659d880.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/1cb5e46fa2d64b4589bf2ffe950d5b04.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/2/784c77924fad4efa81ad3127b702a0ae.jpg"
    ],
    "source": "https://www.myntra.com/handbags/adidas/adidas-brand-logo-crossbody-bag/45670106/buy",
    "title": "ADIDAS Brand Logo Crossbody Bag"
  },
  {
    "id": 88,
    "name": "Cream Bag",
    "cat": "Bag",
    "price": 549,
    "code": "KC-089",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/12/c8a65691ee464678a0e6f6f74d53b294.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/12/ea670247f8d44242ba017873373265f7.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/12/1b20654494b44f4a902f5be47a95f057.jpg",
      "https://assets.myntassets.com/assets/images/2026/NOVEMBER/12/ce112b0aea9b47a3935acd28eda8747a.jpg"
    ],
    "source": "https://www.myntra.com/handbags/uppercase/uppercase-cubo-crossbody-sling-bag-with-multipocket-and-adjustable-straps/42291459/buy",
    "title": "uppercase Cubo Crossbody Sling Bag with Multipocket and Adjustable Straps"
  },
  {
    "id": 89,
    "name": "Pink Bag 10",
    "cat": "Bag",
    "price": 574,
    "code": "KC-090",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/JULY/25/9fpwuy1h_d57cdb937de34713813eb2754fd16ac0.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/25/eSV5wCMr_fb29097dca3c44ce93924af6f1336bea.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/25/TbBKD73t_ba46e6e9b31344f6974fb197a1ac9eab.jpg",
      "https://assets.myntassets.com/assets/images/2025/JULY/25/wsGPGTvr_cbcec5ed25c04b48940f3fad93784410.jpg"
    ],
    "source": "https://www.myntra.com/handbags/mokobara/mokobara-unisex-the-aisle-crossbody--aerology-nylon-casual-small-pink/35949913/buy",
    "title": "MOKOBARA Unisex The Aisle Crossbody  Aerology Nylon Casual Small Pink"
  },
  {
    "id": 90,
    "name": "Brown Bag 11",
    "cat": "Bag",
    "price": 599,
    "code": "KC-091",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/JULY/28/1OnS1Pf2_3ca1ac4f92be43dea0bc21c63f9284f3.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/28/Tbb0Fgu6_2e7ed86e1c8e47e98ac691ec00e9e4da.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/28/dSOF5SCx_7e2ffea74f39423d800ccfd4f5e0db2c.jpg",
      "https://assets.myntassets.com/assets/images/2026/JULY/28/ZWOQnim0_237a4e677481489497e3706bb973419a.jpg"
    ],
    "source": "https://www.myntra.com/handbags/mast+%26+harbour/mast--harbour-oversized-zip-detail-structured-tote-bag/39290669/buy",
    "title": "Mast & Harbour Oversized Zip Detail Structured Tote Bag"
  },
  {
    "id": 91,
    "name": "Cream Bag 12",
    "cat": "Bag",
    "price": 624,
    "code": "KC-092",
    "photos": [
      "https://assets.myntassets.com/assets/images/19494632/2024/1/8/87cd995a-953f-463d-9a40-2f7df070c2ef1704713255577ExoticCream-ColouredPUStructuredHandheldBag1.jpg",
      "https://assets.myntassets.com/assets/images/19494632/2024/1/8/bc48c06b-4129-4170-9507-644159953e1c1704713255586ExoticCream-ColouredPUStructuredHandheldBag2.jpg",
      "https://assets.myntassets.com/assets/images/19494632/2024/1/8/3edf4d7c-6a5c-4b1a-b8e7-cb52490137ff1704713255633ExoticCream-ColouredPUStructuredHandheldBag6.jpg",
      "https://assets.myntassets.com/assets/images/19494632/2024/1/8/f8d7005d-ed52-41d9-83b6-a071211125741704713255598ExoticCream-ColouredPUStructuredHandheldBag3.jpg"
    ],
    "source": "https://www.myntra.com/handbags/exotic/exotic-solid-detachable-strap-structured-handheld-bag/19494632/buy",
    "title": "Exotic Solid Detachable Strap Structured Handheld Bag"
  },
  {
    "id": 92,
    "name": "Green Bag",
    "cat": "Bag",
    "price": 649,
    "code": "KC-093",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/21f3db37cb4747ee8d524b86fc4727ee.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/fea57bee405d402392ecc64ed466ad6b.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/6295fcb1e10f45888a985132e7dcd38e.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/8/ea61ddb6e379444d820df511cea0bdfc.jpg"
    ],
    "source": "https://www.myntra.com/handbags/bag+pepper/bag-pepper/49190583/buy",
    "title": "Bag Pepper"
  },
  {
    "id": 93,
    "name": "Off White Bag",
    "cat": "Bag",
    "price": 674,
    "code": "KC-094",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/24/03db2be65d8843e4bacdb86fc0721624.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/24/597c8d6066ab422e95dc3a099123ec5a.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/24/8e52b5208be444d3a94926fb8ada92c0.jpg",
      "https://assets.myntassets.com/assets/images/2026/DECEMBER/24/e0641b24ae384c8a89c283b9023ca1b0.jpg"
    ],
    "source": "https://www.myntra.com/handbags/swiss+military/swiss-military-textured-regular-zip-closure-sling-bag/44461557/buy",
    "title": "SWISS MILITARY Textured Regular Zip Closure Sling Bag"
  },
  {
    "id": 94,
    "name": "Black Bag 15",
    "cat": "Bag",
    "price": 699,
    "code": "KC-095",
    "photos": [
      "https://assets.myntassets.com/assets/images/2024/SEPTEMBER/21/7Qo4bvX0_c93033c6a0004193b9dd34a60fccd1f9.jpg",
      "https://assets.myntassets.com/assets/images/2024/SEPTEMBER/21/WFvAwXxw_310a1382d47c46aea18fba9e1cb8765d.jpg",
      "https://assets.myntassets.com/assets/images/2024/SEPTEMBER/21/bPqGVhcN_499ec00a35aa429582cf671ef3513a0c.jpg",
      "https://assets.myntassets.com/assets/images/2024/SEPTEMBER/21/LwPrxKiF_cb770995a1484b0ea06fc9839f6cbf81.jpg"
    ],
    "source": "https://www.myntra.com/handbags/zouk/zouk-taj-guldasta-floral-jute-water-resistant-shopper-tote-bag/31064947/buy",
    "title": "ZOUK Taj Guldasta Floral Jute Water Resistant Shopper Tote Bag"
  },
  {
    "id": 95,
    "name": "Black Bag 16",
    "cat": "Bag",
    "price": 724,
    "code": "KC-096",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/d874187ddbad45a7a2cc5262107de7cb.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/c3c9be4345a042f1b76a466a7b04ffcf.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/c3a2571953964f3fa2b411720945f905.jpg",
      "https://assets.myntassets.com/assets/images/2026/SEPTEMBER/11/84667643c2774b7fb49cf86c24f06fdf.jpg"
    ],
    "source": "https://www.myntra.com/handbags/adidas/adidas-textured-handbags/46178056/buy",
    "title": "ADIDAS Textured Handbags"
  },
  {
    "id": 96,
    "name": "Black Bag 17",
    "cat": "Bag",
    "price": 749,
    "code": "KC-097",
    "photos": [
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/5/pna3cttF_4bc545994cc24cfb8e22f879339bc48c.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/5/B7EZ6tso_5c7168d6054244d88c49542f0b6c8a5b.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/5/94Mws1Eu_9331fe67422644f997ae2abad88df83d.jpg",
      "https://assets.myntassets.com/assets/images/2025/DECEMBER/5/e9G99eVY_dd7a7023bf4c4866923154bffc8b78f6.jpg"
    ],
    "source": "https://www.myntra.com/handbags/bewakoof/bewakoof-lost-structured-sling-bag/38450142/buy",
    "title": "Bewakoof Lost Structured Sling Bag"
  },
  {
    "id": 97,
    "name": "Black Bag 18",
    "cat": "Bag",
    "price": 774,
    "code": "KC-098",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/14/9c43aa0eb6104c14a26b330b2ca07635.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/14/be55e57207a64279817b69a1a4aa140b.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/14/ba3ca947f2a94a208328ae9b1f6eafb6.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/14/82fd484702584b6b92b0df327dc002d4.jpg"
    ],
    "source": "https://www.myntra.com/handbags/bag-age/bag-age-sling-bag/47294593/buy",
    "title": "BAG-AGE Sling Bag"
  },
  {
    "id": 98,
    "name": "Maroon Bag",
    "cat": "Bag",
    "price": 799,
    "code": "KC-099",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/3/40169f037de142d699357ea07023dc84.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/3/a836cd7662c94996af8bb3a52970594e.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/3/ca62aa52c0cb440a87a2a966fcb30d2d.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/3/2e202ebf36e14298a6e66de3ec848342.jpg"
    ],
    "source": "https://www.myntra.com/handbags/lino+perros/lino-perros-structured-sling-bag/46577143/buy",
    "title": "Lino Perros Structured Sling Bag"
  },
  {
    "id": 99,
    "name": "Black Bag 20",
    "cat": "Bag",
    "price": 824,
    "code": "KC-100",
    "photos": [
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/31/34163852048e4865a7d2e533d7f49d20.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/31/7c8ef144096641da9cdc08ff9b04f3f3.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/31/e05c2aaaa59649a4aee1fe734eeafb63.jpg",
      "https://assets.myntassets.com/assets/images/2026/OCTOBER/31/3bb126e8aefc47559e22d46fc6cb42bd.jpg"
    ],
    "source": "https://www.myntra.com/handbags/fostelo/fostelo-pu-structured-handheld-bag/47825176/buy",
    "title": "Fostelo PU Structured Handheld Bag"
  }
];
