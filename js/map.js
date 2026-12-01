const MAP_IMAGE = "pics/ineaworldmap.jpg";
const MAP_WIDTH = 2048;
const MAP_HEIGHT = 819;

const TRACE_MODE = true;

const REGIONS = [
    {
        id: "aleriassi",
        name: "The Scholarship of Aleriassi",
        info: "<p><strong>Cultures:</strong> Ruoatath, Amorone</p><p><strong>Government:</strong> Meritocracy</p><p><strong>Capital:</strong> The Great Library</p><p><strong>Backgrounds:</strong> Antiquarian, Archivist, Investigator",
        path: "M 238 126 L 242 147 L 253 171 L 254 179 L 271 172 L 305 190 L 328 189 L 329 174 L 310 166 L 320 153 L 315 139 L 290 116 L 288 97 L 268 121 Z",
        link: "nations.html#aleriassi",
    },
    {
        id: "azaldin",
        name: "The Azaldin Empire",
        info: "<p><strong>Cultures:</strong> Souza, Amorone, Morosus</p><p><strong>Government:</strong> Oligarchy</p><p><strong>Capital:</strong> Azaldin</p><p><strong>Backgrounds:</strong> Delver, Ferrier, Kleptocrat",
        path: "M 834 209 L 848 190 L 865 209 L 855 225 L 847 238 L 842 263 L 853 281 L 858 317 L 873 345 L 896 374 L 894 398 L 891 409 L 877 413 L 878 438 L 867 464 L 854 482 L 802 486 L 759 497 L 743 526 L 712 531 L 672 519 L 653 506 L 635 500 L 591 522 L 570 526 L 510 516 L 487 519 L 460 505 L 403 504 L 369 494 L 367 463 L 373 427 L 377 412 L 372 393 L 372 364 L 396 336 L 457 328 L 476 300 L 507 317 L 521 344 L 579 337 L 604 320 L 676 319 L 736 300 L 762 267 L 794 265 L 806 235 L 792 220 Z",
        link: "nations.html#azaldin",
    },
    {
        id: "ciarza",
        name: "Ciarza Dominance",
        info: "<p><strong>Cultures:</strong> Jicos, Qicca</p><p><strong>Government:</strong> Theocracy</p><p><strong>Capital:</strong> The City</p><p><strong>Backgrounds:</strong> Conscript, Crafter, Compensated Anarchist",
        path: "M 837 62 L 877 47 L 923 14 L 931 52 L 973 61 L 982 37 L 988 14 L 1003 13 L 1015 40 L 1039 32 L 1055 15 L 1076 15 L 1092 45 L 1070 68 L 1082 87 L 1103 87 L 1111 83 L 1143 80 L 1160 61 L 1165 56 L 1187 83 L 1185 111 L 1165 146 L 1138 194 L 1119 211 L 1087 204 L 1067 216 L 1045 237 L 1005 261 L 958 192 L 929 192 L 887 194 L 865 179 L 869 142 L 851 112 L 854 78 Z",
        link: "nations.html#ciarza",
    },
    {
        id: "deridia",
        name: "The Kingdom of Deridia",
        info: "<p><strong>Cultures:</strong> Morosus, Ruoatath, Amorone, Terhux</p><p><strong>Government:</strong> Monarchy</p><p><strong>Capital:</strong> Deridus</p><p><strong>Backgrounds:</strong> Skirmisher, Trafficker, Merchant",
        path: "M 190 153 L 169 161 L 166 178 L 167 199 L 186 215 L 217 227 L 225 243 L 229 257 L 215 258 L 201 246 L 171 246 L 175 270 L 188 307 L 191 329 L 222 355 L 235 369 L 258 360 L 298 348 L 310 331 L 316 326 L 313 313 L 303 303 L 287 299 L 277 290 L 269 274 L 261 261 L 253 253 L 254 240 L 266 229 L 279 218 L 277 210 L 264 208 L 253 205 L 244 198 L 251 191 L 254 185 L 255 181 L 248 173 L 230 166 L 223 155 L 206 160 Z",
        link: "nations.html#deridia",
    },
    {
        id: "drezhe",
        name: "Drezhe",
        info: "<p><strong>Cultures:</strong> Souza, Jicos, Amorone</p><p><strong>Government:</strong> Theocracy</p><p><strong>Capital:</strong> Dremmark</p><p><strong>Backgrounds:</strong> Hired Sword, Smuggler, Cultist",
        path: "M 1009 263 L 1031 249 L 1046 240 L 1054 230 L 1063 218 L 1073 209 L 1090 205 L 1104 205 L 1115 208 L 1113 217 L 1116 225 L 1122 228 L 1118 236 L 1114 243 L 1122 249 L 1123 259 L 1114 267 L 1107 275 L 1097 294 L 1087 300 L 1078 304 L 1070 322 L 1063 322 L 1053 318 L 1056 304 L 1063 288 L 1068 280 L 1061 273 L 1025 270 L 1011 269 Z",
        link: "nations.html#drezhe",
    },
    {
        id: "hadus",
        name: "The Old Hadus Empire",
        info: "<p><strong>Cultures:</strong> Morosus, Terhux</p><p><strong>Government:</strong> Monarchy</p><p><strong>Capital:</strong> Imperatha</p><p><strong>Backgrounds:</strong> Martyr, Orator, Soldier",
        path: "M 262 354 L 288 351 L 304 338 L 310 328 L 321 328 L 336 337 L 349 350 L 367 366 L 374 375 L 378 396 L 374 414 L 373 432 L 376 451 L 365 467 L 364 485 L 377 495 L 401 508 L 439 512 L 453 510 L 465 507 L 480 521 L 499 525 L 508 520 L 515 516 L 529 530 L 537 551 L 528 562 L 510 566 L 509 585 L 483 590 L 465 582 L 458 571 L 419 561 L 389 556 L 350 546 L 341 513 L 326 490 L 346 467 L 351 445 L 337 428 L 313 429 L 303 448 L 292 464 L 277 468 L 248 489 L 217 501 L 190 517 L 175 533 L 154 525 L 132 519 L 132 496 L 145 476 L 159 457 L 175 461 L 211 476 L 226 471 L 219 455 L 220 433 L 229 415 L 239 394 L 258 391 L 273 372 L 274 364 Z",
        link: "nations.html#hadus",
    },
    {
        id: "homeland",
        name: "The Dakrian Isle (aka Homeland)",
        info: "<p><strong>Cultures:</strong> Dakrian, Souza</p><p><strong>Government:</strong> Tribal</p><p><strong>Capital:</strong> None</p><p><strong>Backgrounds:</strong> Berserker, Taleweaver, Pathfinder",
        path: "M 1593 224 L 1552 245 L 1559 264 L 1575 292 L 1553 310 L 1543 337 L 1529 353 L 1556 389 L 1581 377 L 1596 402 L 1592 426 L 1618 428 L 1620 416 L 1637 417 L 1635 400 L 1654 379 L 1676 380 L 1688 385 L 1700 413 L 1690 432 L 1685 449 L 1707 456 L 1717 451 L 1711 479 L 1699 507 L 1696 522 L 1712 527 L 1705 557 L 1701 593 L 1689 606 L 1674 604 L 1647 585 L 1635 580 L 1633 599 L 1642 626 L 1671 651 L 1687 664 L 1715 651 L 1729 635 L 1738 611 L 1771 567 L 1777 554 L 1766 527 L 1777 494 L 1784 461 L 1793 439 L 1782 418 L 1778 388 L 1784 367 L 1798 352 L 1803 331 L 1781 322 L 1784 301 L 1784 291 L 1777 278 L 1765 270 L 1765 259 L 1772 241 L 1775 216 L 1769 197 L 1763 194 L 1718 210 L 1713 241 L 1707 272 L 1698 301 L 1689 330 L 1680 346 L 1663 355 L 1628 352 L 1615 341 L 1621 311 L 1624 283 L 1614 260 L 1625 246 L 1602 228 Z",
        link: "nations.html#homeland",
    },
    {
        id: "kaeralle",
        name: "The Republic of Kaeralle",
        info: "<p><strong>Cultures:</strong> Ruoatath, Amorone, Terhux</p><p><strong>Government:</strong> Republic</p><p><strong>Capital:</strong> Kaeralle</p><p><strong>Backgrounds:</strong> Caravaneer, Sailor, Buccaneer",
        path: "M 527 343 L 511 333 L 508 309 L 500 286 L 486 273 L 477 246 L 474 207 L 472 177 L 454 155 L 469 143 L 473 100 L 470 93 L 488 77 L 488 69 L 502 63 L 503 55 L 522 65 L 531 82 L 526 102 L 517 131 L 509 153 L 528 169 L 525 217 L 530 275 L 532 322 L 538 330 Z",
        link: "nations.html#kaeralle",
    },
    {
        id: "lasil",
        name: "The Monastic Democracy of Lasil",
        info: "<p><strong>Cultures:</strong> Eisak, Ruoatath</p><p><strong>Government:</strong> Democracy</p><p><strong>Capital:</strong> None</p><p><strong>Backgrounds:</strong> Follower, Eldermen, Deviant",
        path: "M 762 71 L 764 64 L 774 48 L 765 34 L 778 7 L 809 17 L 816 39 L 813 61 L 806 72 L 778 80 Z",
        link: "nations.html#lasil",
    },
    {
        id: "maresh",
        name: "The Maresh Confederation",
        info: "<p><strong>Cultures:</strong> Ruoatath, Jicos, Eisak, Qicca</p><p><strong>Government:</strong> Republic</p><p><strong>Capital:</strong> Crossroads</p><p><strong>Backgrounds:</strong> Overseer, Laborer, Mariner",
        path: "M 635 74 L 674 72 L 670 47 L 709 39 L 720 16 L 741 36 L 728 64 L 742 85 L 759 78 L 812 72 L 836 67 L 851 103 L 860 131 L 868 157 L 860 184 L 840 201 L 830 210 L 809 169 L 786 171 L 768 190 L 748 196 L 735 171 L 719 154 L 681 130 L 657 153 L 636 166 L 616 184 L 597 169 L 591 156 L 641 123 Z",
        link: "nations.html#maresh",
    },
    {
        id: "outerisles",
        name: "The Outer Isles",
        info: "<p><strong>Cultures:</strong> Souza, Dakrian</p><p><strong>Government:</strong> None</p><p><strong>Capital:</strong> None</p><p><strong>Backgrounds:</strong> Wanderer, Supplier, Scout",
        path: "M 1043 659 L 1104 668 L 1113 687 L 1108 716 L 1128 708 L 1127 687 L 1153 683 L 1172 679 L 1178 664 L 1194 653 L 1219 638 L 1231 626 L 1245 622 L 1263 630 L 1273 620 L 1263 612 L 1239 604 L 1209 599 L 1193 593 L 1223 568 L 1249 542 L 1272 521 L 1285 507 L 1309 504 L 1326 494 L 1326 479 L 1318 459 L 1306 439 L 1305 397 L 1334 371 L 1375 353 L 1411 337 L 1445 343 L 1459 340 L 1464 325 L 1484 308 L 1489 298 L 1494 288 L 1504 309 L 1510 329 L 1498 344 L 1476 360 L 1462 383 L 1449 383 L 1452 410 L 1455 438 L 1433 452 L 1431 436 L 1434 421 L 1407 413 L 1409 389 L 1387 397 L 1365 418 L 1339 442 L 1332 462 L 1360 475 L 1370 503 L 1378 534 L 1377 557 L 1351 609 L 1320 604 L 1302 631 L 1274 665 L 1246 661 L 1233 657 L 1212 675 L 1192 688 L 1205 729 L 1207 744 L 1222 771 L 1024 769 L 1020 762 L 992 762 L 988 769 L 952 768 L 940 751 L 942 726 L 950 703 L 957 692 L 992 714 L 1032 684 Z",
        link: "nations.html#sostalia",
    },
    {
        id: "phelhar",
        name: "The Princedom of Phelhar",
        info: "<p><strong>Cultures:</strong> Ruoatath, Amorone, Eisak</p><p><strong>Government:</strong> Monarchy</p><p><strong>Capital:</strong> Iaethorn</p><p><strong>Backgrounds:</strong> Survivalist, Stormwatchers, Nomad",
        path: "M 534 88 L 529 65 L 563 53 L 565 39 L 589 43 L 622 45 L 632 55 L 636 71 L 640 88 L 609 108 L 584 114 L 553 115 Z",
        link: "nations.html#phelhar",
    },
    {
        id: "saarden",
        name: "The Saarden Meritocracy",
        info: "<p><strong>Cultures:</strong> Amorone, Ruoatath</p><p><strong>Government:</strong> Meritocracy</p><p><strong>Capital:</strong> Saarden</p><p><strong>Backgrounds:</strong> Corsair, Arbiter, Sporekeeper",
        path: "M 315 99 L 333 116 L 333 134 L 340 144 L 350 151 L 361 146 L 391 152 L 424 160 L 422 151 L 402 146 L 405 128 L 402 117 L 385 110 L 376 99 L 375 83 L 359 80 L 347 90 Z",
        link: "nations.html#saarden",
    },
    {
        id: "sostalia",
        name: "The Sostalian Empire",
        info: "<p><strong>Cultures:</strong> Souza, Dakrian, Jicos, Ruoatath</p><p><strong>Government:</strong> Theocracy</p><p><strong>Capital:</strong> Flaming Crest</p><p><strong>Backgrounds:</strong> Designer, Scholar, Enforcer",
        path: "M 848 194 L 865 212 L 849 243 L 847 262 L 850 278 L 869 286 L 885 304 L 900 315 L 880 347 L 897 367 L 894 377 L 894 407 L 912 444 L 914 477 L 946 484 L 937 555 L 942 572 L 988 590 L 1043 584 L 1153 568 L 1198 596 L 1266 527 L 1297 504 L 1324 498 L 1328 480 L 1310 445 L 1247 410 L 1219 390 L 1211 344 L 1209 322 L 1157 316 L 1147 335 L 1134 345 L 1113 366 L 1024 306 L 1005 262 L 976 238 L 965 204 L 957 193 L 888 187 L 861 174 Z",
        link: "nations.html#sostalia",
    },
    {
        id: "traveler",
        name: "Traveler's Isle",
        info: "<p><strong>Cultures:</strong> Unknown</p><p><strong>Government:</strong> Unknown</p><p><strong>Capital:</strong> Respite</p><p><strong>Backgrounds:</strong> Unknown</p><p>THIS LOCATION CANNOT BE A STARTING LOCATION FOR A PC!</p>",
        path: "M 641 589 L 628 594 L 622 610 L 621 627 L 643 652 L 660 636 L 673 651 L 697 641 L 704 625 L 697 621 L 676 623 L 669 604 L 675 590 L 662 587 Z",
    },
    {
        id: "wastes",
        name: "The Deserted Wastes of the Terhux",
        info: "<p><strong>Cultures:</strong> Ruoatath, Terhux</p><p><strong>Government:</strong> Tribal</p><p><strong>Capital:</strong> None</p><p><strong>Backgrounds:</strong> Raider, Drifter, Desert Mystics",
        path: "M 370 363 L 399 333 L 458 324 L 471 302 L 487 277 L 479 249 L 474 219 L 469 192 L 472 175 L 461 162 L 452 149 L 441 154 L 422 156 L 411 158 L 391 153 L 369 148 L 356 146 L 345 155 L 332 143 L 318 158 L 332 173 L 328 190 L 310 192 L 271 173 L 255 182 L 247 191 L 247 200 L 278 211 L 280 224 L 266 227 L 258 238 L 255 250 L 264 267 L 271 281 L 291 300 L 310 312 L 317 324 Z",
        link: "nations.html#wastes",
    },
    {
        id: "wyld",
        name: "The Jungles of Wyld",
        info: "<p><strong>Cultures:</strong> Qicca</p><p><strong>Government:</strong> Socialism (Under Ciarza Control)</p><p><strong>Capital:</strong> None</p><p><strong>Backgrounds:</strong> Trapper, Apothecary, Guide",
        path: "M 922 10 L 904 33 L 877 50 L 870 77 L 867 103 L 860 123 L 889 144 L 940 170 L 961 153 L 964 113 L 978 92 L 988 72 L 981 51 L 950 58 L 930 48 Z",
            link: "nations.html#wyld",
    },
    {
        id: "zathea",
        name: "The Zathean Rebellion",
        info: "<p><strong>Cultures:</strong> Souza, Jicos, Dakrian, Qicca, Amorone</p><p><strong>Government:</strong> Republic</p><p><strong>Capital:</strong> Fangmoor and Verdance</p><p><strong>Backgrounds:</strong> Politican, Freedom Fighter, Former Serf",
        path: "M 1278 111 L 1278 111 L 1282 104 L 1284 100 L 1293 100 L 1299 106 L 1300 113 L 1295 122 L 1297 133 L 1308 135 L 1314 141 L 1313 133 L 1318 130 L 1329 122 L 1337 111 L 1347 112 L 1356 120 L 1352 125 L 1339 132 L 1330 140 L 1329 149 L 1336 161 L 1352 153 L 1361 141 L 1380 133 L 1382 124 L 1389 127 L 1416 127 L 1442 130 L 1446 140 L 1438 148 L 1401 191 L 1398 195 L 1388 208 L 1385 219 L 1371 223 L 1364 237 L 1361 253 L 1352 265 L 1349 273 L 1350 282 L 1346 287 L 1335 284 L 1326 277 L 1319 284 L 1318 295 L 1325 305 L 1330 307 L 1334 316 L 1334 325 L 1321 325 L 1312 318 L 1311 310 L 1302 309 L 1293 311 L 1286 319 L 1287 331 L 1293 340 L 1287 351 L 1279 356 L 1278 368 L 1279 379 L 1284 383 L 1282 390 L 1276 393 L 1268 393 L 1260 389 L 1259 377 L 1257 367 L 1265 353 L 1262 347 L 1252 342 L 1249 334 L 1251 325 L 1247 318 L 1251 309 L 1246 304 L 1247 296 L 1242 294 L 1234 284 L 1232 274 L 1234 264 L 1238 252 L 1248 257 L 1257 263 L 1265 272 L 1269 283 L 1266 292 L 1274 296 L 1277 303 L 1286 295 L 1296 289 L 1302 277 L 1307 260 L 1296 250 L 1278 239 L 1271 226 L 1278 221 L 1282 208 L 1276 202 L 1264 196 L 1259 189 L 1255 178 L 1255 165 L 1253 155 L 1262 151 L 1268 143 L 1279 131 Z",
        link: "nations.html#zathea",
    },
];

//Smaller location's with tag over them. 
const LOCATIONS = [
    {
        name: "Adventurer's Crossing",
        info: "This outpost town is part of the Sostalia Empire on the Outer Isles, called the Adventurer's Crossing due to the large amount of explorers that make their way here to venture out into the Outer Islands from there. This is often the first stop for people wishing to trade with the Dakrian, or for Dakrians first venturing into the &quot;civilized&quot; western lands.",
        path: "M 1037 418 L 1046 420 L 1049 423 L 1050 430 L 1047 433 L 1042 436 L 1034 435 L 1028 433 L 1028 424 L 1032 417 Z",
        minZoom: 1.2,
    },
    {
        name: "Azaldin",
        info: "The Captial city of the Azaldin Empire, named for the Azaldin family who is in charge of it. Most of the people here work, in some way, for the Azaldin family or one of the other five ruling families. This is the primary seat of the 15th Phoenix of the Azaldin seat, one of the two claiming to be the reincarnated Phoenix of the Cult of the Phoenix.",
        path: "M 807 228 L 815 225 L 818 221 L 819 215 L 813 209 L 803 211 L 797 216 L 795 222 L 800 227 L 804 229 Z",
        minZoom: 1.2,
    },
    {
        name: "Cadaesium",
        info: "The primary city of commerce in the Hadus Empire, known for maintaining most of the monetary power of the empire and providing much of the work for the people there. This is also home to the Grand Colluseum - a gladiator pit where aspiring champions come to test their skills.",
        path: "M 346 406 L 350 413 L 347 421 L 345 423 L 336 425 L 331 423 L 331 416 L 331 409 L 338 404 Z",
        minZoom: 1.2,
    },
    {
        name: "Caeredan",
        info: "Also known as &quot;The City On Top Of The World&quot;. This is one of the primary ports between Deridia, the rest of the western continent, and Lasil. Many thrill seekers looking to make the attempt to explore or get past the leviathan waters spend much of their time and energy.",
        path: "M 184 162 L 190 167 L 199 168 L 207 165 L 209 160 L 207 153 L 203 146 L 195 141 L 188 146 L 182 155 Z",
        minZoom: 1.2,
    },
    {
        name: "Coreseek",
        info: "The great mining town - once a stalwart part of the Hadus Empire but taken by the Azaldin Empire in the recent war with Hadus of 976 (1026 by the Souzan calendar). This city is entirely built into the mountainside, and while it is likely centuries old with maze-like caverns stretching from it through a great deal of the western mountains, most of it is from eons long past and has not been fully explored. It is now under the rule of the Porta family.",
        path: "M 419 455 L 425 473 L 438 474 L 443 465 L 442 454 L 434 450 Z",
        minZoom: 1.2,
    },
    {
        name: "Crossroads",
        info: "One of the key locations of trade in the world. Home to the ten factional guilds that constantly vy with eachother for power over the mercantile enterprises that make up the Inean economy. Anyone who wants to be a part of the mercantile world in any substantive way generally finds their way into the good graces of one or more of the ten guilds.",
        path: "M 610 144 L 617 154 L 617 159 L 611 161 L 606 161 L 602 158 L 600 155 L 599 149 L 605 145 L 604 146 L 604 145 Z",
        minZoom: 1.2,
    },
    {
        name: "Deridus",
        info: "Pronounced: deh-RIHD-us. The capital city of the kingdom of Deridia, and one of the largest cities in the world. It sits on a cultural line between the Amorone, the Morosus, and the Ruoatath. Ruled by Emperor Darius VI, though his claim to &quot;Emperor&quot; is because of his claim on the Hadus Empire as Deridia is not considered to be an Empire.",
        path: "M 205 260 L 197 269 L 200 283 L 211 292 L 233 290 L 241 278 L 240 269 L 231 259 L 221 258 Z",
        minZoom: 1.2,
    },
    {
        name: "Dockland",
        info: "The only true city on the Dakrian Isle of Homeland, this was created by Souzan settlers roughly fifty years ago. While it is still mostly mud and dirt, the nearby Dakrian clans have agreed to protect the place in exchange for fees paid by the settlers, and it is the only place that outsiders are permitted to land their ships on the Dakrian isle on fear of death.",
        path: "M 1580 311 L 1588 308 L 1588 301 L 1582 293 L 1578 289 L 1570 295 L 1565 300 L 1565 307 L 1572 312 Z",
        minZoom: 1.2,
    },
    {
        name: "Dremmark",
        info: "This is the capital city of the nation of Drezhe, located on some of the only properly fertile land that the country boasts. Due to the common coastal disasters and lack of decent soil for crops, this city is often filled with refugees. This is the location of the temple of the Drowned God, though it is only barely standing due to the poor funding of most of the god's worshippers.",
        path: "M 1055 307 L 1069 298 L 1077 305 L 1073 316 L 1061 324 L 1052 318 Z",
        minZoom: 1.2,
    },
    {
        name: "Eastbridge",
        info: "The eastern half of the twin cities of East and West Bridge, these create a ferry-bridge between the east and west continents, primarily useful to the citizens of the Azaldin Empire to allow them to avoid using the Strait, and also to give them a foothold in the world's economy. This is ruled primarily by the Marizan family of Azaldin.",
        path: "M 572 343 L 586 345 L 591 338 L 588 332 L 577 332 L 570 337 Z",
        minZoom: 1.2,
    },
    {
        name: "Fangmoor",
        info: "One of the twin capital cities of Zathea, build more for the benefits of the animalistic ixrean that live there. This was once a farming settlement of the Sostalian Empire, since taken by rebels who sought to create an ixrean homeland.",
        path: "M 1277 145 L 1280 147 L 1286 153 L 1287 161 L 1282 169 L 1271 170 L 1259 162 L 1259 157 L 1262 150 L 1271 145 Z",
        minZoom: 1.2,
    },
    {
        name: "Ferrum",
        info: "Once a small fort town that has built itself into a large castle complex during the last 5 years of the war between Hadus and Deridia, this is one of the greater strongholds of Hadus' military complex and home of the emperor, Tidus II.",
        path: "M 284 362 L 297 373 L 307 370 L 318 359 L 316 352 L 310 345 L 302 345 L 288 354 Z",
        minZoom: 1.2,
    },
    {
        name: "Flaming Crest",
        info: "The capital of the Sostalian Empire and the seat of the 14th Phoenix, one of the two vying for the leadership of the Cult of the Phoenix religion. This is often considered the height of culture in Inea, at least by the Souza, and is the home of a great deal of artists, designers, and highly skilled craftsmen.",
        path: "M 922 407 L 923 408 L 935 405 L 933 398 L 930 391 L 921 389 L 915 392 L 910 396 L 908 403 L 915 407 Z",
        minZoom: 1.2, 
    },
    {
        name: "The Floating City",
        info: "The one place that could truly be called the Amorone homeland - this is a collection of massive amounts ships that have been tied together for so long that many of them can no longer separate from each other - with board bridges lashed between them. Ships will often dock here when traveling across the Inner Sea, lashing themselves to one of the other ships on the outskirts to join the city temporarily.",
        path: "M 607 220 L 598 228 L 601 234 L 607 239 L 621 236 L 624 227 L 616 221 Z",
        minZoom: 1.2,
    },
    {
        name: "Fortuna",
        info: "A massive Deridian fortress built over the course of the war with Hadus that has formed its own military town structure. Known for housing much of the Deridian might in the Deridia-Hadus war and seen as a key location where soldiers and warriors seeking their fortune go to join the war on Deridia's side.",
        path: "M 267 327 L 279 335 L 278 342 L 269 348 L 262 351 L 254 346 L 250 343 L 254 331 Z",
        minZoom: 1.2,
    },
    {
        name: "The Golden Lake",
        info: "A massive lake in the center of the desert that is full of an acidic golden poison. Wildlife that can be found around it often seem infected with the stuff, with acid dripping from orifices as though they swim in it.",
        path: "M 349 259 L 371 248 L 380 251 L 383 264 L 383 273 L 389 276 L 388 283 L 380 287 L 373 291 L 362 288 L 352 293 L 348 296 L 346 286 Z",
        minZoom: 1.2,
    },
    {
        name: "The Great Library",
        info: "A large library tower - considered the largest collection of knowledge on the western continent. Scholars from around the world will often travel to the Great Library in order to seek further knowledge, study among them, or to collect tomes or information from them.",
        path: "M 268 122 L 278 127 L 284 123 L 285 95 L 279 92 L 277 92 L 270 95 Z",
        minZoom: 1.2,
    },
    {
        name: "Heartseat",
        info: "A city-state located in the small peninsula going into the Lake of the Goddess, in the heartland of Souza cultural territory. This is the seat of power for the Phoenix, the religious leader of the Cult of the Phoenix, however the seat has sat empty for nearly a decade as the worshippers struggle to discover the truth behind which of the two Phoenixes vying for power belong on the throne.",
        path: "M 870 295 L 865 307 L 872 316 L 888 310 L 887 297 L 873 291 Z",
        minZoom: 1.2,
    },
    {
        name: "Home Tree",
        info: "A massive central tree that sits almost three miles in width. While the people of Wyld do not live there, they will often gather beneath its branches and they call it the Home Tree to honor it as the largest on the continent, and generally assumed to be the largest in the world. It is considered sacred to followers of the Mother Tree religion.",
        path: "M 904 86 L 908 101 L 914 106 L 921 105 L 925 91 L 922 84 Z",
        minZoom: 1.2,
    },
    {
        name: "Iaethorn",
        info: "Pronounced: YAH-thorn. One of the most fortified cities on the fact of Inea, built with the ultimate purpose of surviving the natural disasters that plague the Strait. After the wars that rages between the Jicos Empire and the Hadus Empire as they attempted to take the Strait, it was created to deter either side from attempting to cross again.",
        path: "M 586 65 L 578 69 L 577 74 L 583 83 L 592 79 L 596 70 L 589 65 Z",
        minZoom: 1.2,
    },
    {
        name: "Imperatha",
        info: "The capital of the Hadus Empire and the seat of the religious leader, the High Prophet of the Children of the Martyr. This was, for many years, considered the height of culture in the world. However, with the steady decline of the Empire it has become a city steeped in tradition and history, more used for tourists than as a place to find modern art.",
        path: "M 230 436 L 244 443 L 247 454 L 243 460 L 238 464 L 228 466 L 217 465 L 212 459 L 214 451 L 218 440 Z",
        minZoom: 1.2,
    },
    {
        name: "The City (Jicoza)",
        info: "Pronounced: jee-COH-zah (though usually just called &quot;The City&quot; by the locals, it at some point was given the name Jicoza by a Lasil cartographer, and the name has stuck for those outside of the Dominance. Home of the Oracle and his Augurs, the leadership of the Balance religion. Many petitioners travel here to learn of their future and what actions they should take to achieve it.",
        path: "M 1058 77 L 1055 91 L 1056 98 L 1065 102 L 1072 101 L 1076 95 L 1075 84 L 1069 78 Z",
        minZoom: 1.2,
    },
    { 
        name: "Kaeralle", 
        info: "Pronounced: KAY-rah-EHLL. This is one of the few actual cities that many Amorone will call home, sharing it with the Ruoatath that take it as a place to rest on their journey between the western and eastern continents. Mostly known as a neutral third party in many of the wars, the people here prefer to deal in trade wars over combat, and because of their location they haven't had to deal with it in some time.",
        path: "M 501 151 L 491 159 L 498 167 L 508 165 L 510 157 Z", 
        minZoom: 1.2, 
    },
    {
        name: "Keers",
        info: "Pronounced: KEYRZ. A small island swamp that contains some of the most deadily toxins and creatures in Inea (save only Wyld). Claimed by the Ciarza Dominance, but typically filled with Qicca who are the only people able to survive such harsh environment.",
        path: "M 1167 55 L 1154 66 L 1155 71 L 1165 73 L 1171 76 L 1175 82 L 1173 86 L 1175 97 L 1181 103 L 1188 97 L 1187 82 L 1188 79 L 1182 76 L 1176 67 L 1172 56 Z",
        minZoom: 1.2,
    },
    {
        name: "Orren Vael",
        info: "Pronounced: OH-ren VAYUHL. While the Eisak of Lasil do not call any particular place their capital, this grand city is often treated as such by outsiders seeking to trade or deal with them. Many of the more social monasteries are located in and around the city, using it as a place for practice for their research and debate skills.",
        path: "M 791 51 L 780 45 L 786 37 L 793 36 L 801 40 L 802 46 Z",
        minZoom: 1.2,
    },
    {
        name: "Outside",
        info: "What was once a small outpost on the Outer Isles built by Souzan explorers has since become a bustling trade city, often used by people wishing to trade with Dakrian smugglers, clans that generally break the unspoken law that Dakrian should remain on Homeland and rebels who consider the rule to be unintuitive.",
        path: "M 1350 380 L 1354 394 L 1347 399 L 1328 397 L 1323 393 L 1331 381 L 1343 377 Z",
        minZoom: 1.2,
    },
    {
        name: "Respite",
        info: "Little is known about this capital city of the Traveler's Isle. It is the only place on the isle that allows travelers to dock there in order to deliver or sell goods to the Traveler's Cult there. Those who do not belong to the cult itself are not allowed within the walls of the city - and instead must spend much of their time in the small market and docks just outside.",
        path: "M 639 593 L 640 598 L 645 604 L 654 603 L 660 595 L 658 589 L 650 581 Z",
        minZoom: 1.2,
    },
    {
        name: "Saarden",
        info: "The capital of the Saarden nation, and once used as the warden's seat when Saarden was a prison penninsula. Since then, it has become a thriving meritocracy, though it is generally still considered to be a place where criminals thrive by the outside world, making it somewhere that is generally avoided by merchants and travelers. Many of those seeking to adventure in the oceans beyond Inea will set up their ships here in preparation for their attempts to get past the Leviathans.",
        path: "M 349 106 L 339 115 L 335 124 L 343 130 L 355 127 L 359 121 Z",
        minZoom: 1.2,
    },
    {
        name: "The Shadow Lake",
        info: "The smaller twin of the Golden Lake beside it - this is a lake made almost entirely of some kind of dark mist. Anyone who attempts to enter the lake vanishes, never to be seen again. While some Tehrux claim that they have been inside the Shadow Lake and returned, no study has ever successfuly found someone able to do so.",
        path: "M 423 258 L 416 262 L 409 265 L 410 274 L 414 287 L 423 284 L 430 274 L 431 263 Z",
        minZoom: 1.2,
    },
    {
        name: "Southbend",
        info: "The southernmost part of the continent, ruled by the Kerazhan family of the Azaldin Empire. This is the primary stop for merchants going from Hadus to Sostalia, and so it is a relatively well off port town. This is also one of the few places to find ferries to the Traveler's Isle, making it a place for some of those attempting to break their way onto the isle.",
        path: "M 761 474 L 755 480 L 757 487 L 764 488 L 771 486 L 770 479 Z",
        minZoom: 1.2,
    },
    { 
        name: "Verdance",
        info: "One of the twin cities of Zathea, this one built more for the plant ixrean that live there. This was once a logging and mining site when it was under the control of the Sostalian Empire a few decades back, though it was taken by the Zathean rebels to create a homeland for the Ixreans.",
        path: "M 1256 291 L 1245 300 L 1246 307 L 1256 310 L 1274 306 L 1279 299 L 1274 290 L 1263 289 Z",
        minZoom: 1.2,
    },
    {
        name: "Vigilium",
        info: "Mostly an old ruin of a city now, a few people still consider Vigilium to be their home. What was once a great city and a military marvel of the Hadus Empire was wiped out in the wars between the Azaldin and Hadus Empires many decades ago. The city never truly recovered, though there are still a few towns and people who call it home. Now it is mostly a site of archaeology.",
        path: "M 488 553 L 476 561 L 477 569 L 488 574 L 497 576 L 507 571 L 514 565 L 508 556 L 497 551 Z",
        minZoom: 1.2,
    },
    {
        name: "Westbridge",
        info: "The western half of the twin cities of East and West Bridge, these create a ferry-bridge between the east and west continents, primarily useful to the citizens of the Azaldin Empire to allow them to avoid using the Strait, and also to give them a foothold in the world's economy. This is ruled primarily by the Oljudane family of Azaldin.",
        path: "M 526 368 L 536 366 L 541 361 L 539 355 L 530 351 L 523 352 L 518 357 L 519 366 Z",
        minZoom: 1.2,
    },
];

const WorldMap = () => `
    <div class="map-scroll">
        <div class="map-wrap" id="map-wrap">
            <svg id="map-svg" viewBox="0 0 ${MAP_WIDTH} ${MAP_HEIGHT}" role="group" aria-label="Map of Inea">
                <image href="${MAP_IMAGE}" width="${MAP_WIDTH}" height="${MAP_HEIGHT}"></image>
                ${REGIONS.map(r => `
                    <path class="region" id="region-${r.id}" data-id="${r.id}"
                        d="${r.path}" tabindex="0" role="button" aria-label="${r.name}"></path>
                `).join("")}
                 <g id="markers">
                    ${LOCATIONS.map((l, i) => l.path ? `
                        <g class="marker area" data-i="${i}" data-x="${l.labelX ?? ""}" data-y="${l.labelY ?? ""}" data-min="${l.minZoom ?? 2}">
                            <path class="area-shape" d="${l.path}"></path>
                            <text class="area-label" x="0" y="0">${l.name}</text>
                        </g>
                    ` : `
                        <g class="marker" data-i="${i}" data-x="${l.x}" data-y="${l.y}" data-min="${l.minZoom ?? 2}">
                            <circle class="marker-hit" r="14"></circle>
                            <circle class="marker-dot" r="5"></circle>
                            <text x="10" y="4">${l.name}</text>
                        </g>
                    `).join("")}
                </g>
            </svg>
            <div class="map-tip" id="map-tip" hidden></div>
            <div class="map-controls">
                <button type="button" id="zoom-in" aria-label="Zoom in">+</button>
                <button type="button" id="zoom-out" aria-label="Zoom out">−</button>
                <button type="button" id="zoom-reset" aria-label="Reset zoom">⟲</button>
            </div>
        </div>
    </div>`;

const Overview = () => `
    <section class="overview" id="overview">
        <div>
            <h2>Overview</h2>
            <p>This interactive map is here to give you a small bit of information about the world, locations, and various places that you could be from or that you could have heard about. These locations are not entirely static - different interactions between factions, players, and NPCs can make changes to the face of the map, make some locations accessible or inaccessible, or it could be wiped out entirely. Actions have consequences, after all.</p>
            <p>If you hover over different elements on the map page, you'll be able to see the different nations highlighted. Various objects on the map will also be highlighted, allowing you to get a better idea of where different cities are located around the world. Clicking on a nation will bring you to it's nation information on the Inean Nation page, while clicking on a city or point of interest will bring you to the current events page for that region.</p>
        </div>
    </section>`;

document.getElementById("app").innerHTML = `
${Overview()}
${WorldMap()}`;

const wrap = document.getElementById("map-wrap");
const tip = document.getElementById("map-tip");

const mapSvg = document.getElementById("map-svg");
const MAX_ZOOM = 8;
let view = { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT };

function applyView() {
    view.x = Math.max(0, Math.min(view.x, MAP_WIDTH - view.w));
    view.y = Math.max(0, Math.min(view.y, MAP_HEIGHT - view.h));
    mapSvg.setAttribute("viewBox", `${view.x} ${view.y} ${view.w} ${view.h}`);
    updateMarkers();
}

function updateMarkers() {
    const zoom = MAP_WIDTH / view.w;
    const unit = view.w / mapSvg.clientWidth;
    document.querySelectorAll(".marker").forEach(m => {
        m.style.display = zoom >= Number(m.dataset.min) ? "" : "none";
        const target = m.classList.contains("area") ? m.querySelector("text") : m;
        target.setAttribute("transform", `translate(${m.dataset.x} ${m.dataset.y}) scale(${unit})`);
    });
}

window.addEventListener("resize", updateMarkers);

function zoomAt(factor, clientX, clientY) {
    const pt = mapSvg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const p = pt.matrixTransform(mapSvg.getScreenCTM().inverse());

    const newW = Math.min(MAP_WIDTH, Math.max(MAP_WIDTH / MAX_ZOOM, view.w * factor));
    const scale = newW / view.w;
    view.x = p.x - (p.x - view.x) * scale;
    view.y = p.y - (p.y - view.y) * scale;
    view.w = newW;
    view.h = newW * MAP_HEIGHT / MAP_WIDTH;
    applyView();
}

mapSvg.addEventListener("wheel", e => {
    e.preventDefault();
    zoomAt(e.deltaY < 0 ? 0.85 : 1 / 0.85, e.clientX, e.clientY);
}, { passive: false });

let drag = null;
let justDragged = false;

mapSvg.addEventListener("pointerdown", e => {
    drag = { x: e.clientX, y: e.clientY, moved: false };
});

window.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    const rect = mapSvg.getBoundingClientRect();
    view.x -= dx * (view.w / rect.width);
    view.y -= dy * (view.h / rect.height);
    drag.x = e.clientX;
    drag.y = e.clientY;
    applyView();
});

window.addEventListener("pointerup", () => {
    if (drag && drag.moved) {
        justDragged = true;
        setTimeout(() => { justDragged = false; }, 0);
    }
    drag = null;
});

mapSvg.addEventListener("click", e => {
    if (justDragged) e.stopImmediatePropagation();
}, true);

function zoomButton(factor) {
    const r = mapSvg.getBoundingClientRect();
    zoomAt(factor, r.left + r.width / 2, r.top + r.height / 2);
}
document.getElementById("zoom-in").addEventListener("click", () => zoomButton(0.7));
document.getElementById("zoom-out").addEventListener("click", () => zoomButton(1 / 0.7));
document.getElementById("zoom-reset").addEventListener("click", () => {
    view = { x: 0, y: 0, w: MAP_WIDTH, h: MAP_HEIGHT };
    applyView();
});

document.querySelectorAll(".marker.area").forEach(m => {
        if (m.dataset.x !== "") return;           // you gave a labelX/labelY
        const b = m.querySelector("path").getBBox();
        m.dataset.x = b.x + b.width / 2;
        m.dataset.y = b.y + b.height / 2;
});

updateMarkers();

function showTip(region, x, y) {
    tip.innerHTML = `<h2 class=tip-text>${region.name}</h2>${region.info}`;
    tip.hidden = false;

    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const pad = 8;

    if (x + w > wrap.clientWidth - pad) x = Math.max(pad, x - w - 24);
    if (y + h > wrap.clientHeight - pad) y = Math.max(pad, y - h - 24);

    tip.style.left = x + "px";
    tip.style.top = y + "px";
}

wrap.addEventListener("pointermove", e => {
    const markerEl = e.target.closest(".marker");
    const regionEl = e.target.closest(".region");
    const item = markerEl
        ? LOCATIONS[Number(markerEl.dataset.i)]
        : regionEl && REGIONS.find(r => r.id === regionEl.dataset.id);
    if (!item || drag?.moved) { tip.hidden = true; return; }
    const box = wrap.getBoundingClientRect();
    showTip(item, e.clientX - box.left + 12, e.clientY - box.top + 12);
});

wrap.addEventListener("pointerleave", () => { tip.hidden = true; });

wrap.addEventListener("focusin", e => {
    const el = e.target.closest(".region");
    if (!el) return;
    const region = REGIONS.find(r => r.id === el.dataset.id);
    const box = el.getBoundingClientRect();
    const wbox = wrap.getBoundingClientRect();
    showTip(region, box.left - wbox.left + box.width / 2, box.top - wbox.top + box.height / 2);
});

wrap.addEventListener("focusout", () => { tip.hidden = true; });

function goToRegion(el) {
    const region = REGIONS.find(r => r.id === el.dataset.id);
    if (region?.link) window.location.href = region.link;
}

wrap.addEventListener("click", e => {
    if (TRACE_MODE) return;                 // don't navigate while tracing
    const el = e.target.closest(".region");
    if (el) goToRegion(el);
});

wrap.addEventListener("keydown", e => {
    if (TRACE_MODE) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    const el = e.target.closest(".region");
    if (!el) return;
    e.preventDefault();
    goToRegion(el);
});

function updateRegion(id, changes) {
    const region = REGIONS.find(r => r.id === id);
    if (!region) return;
    Object.assign(region, changes);
    const el = document.getElementById(`region-${id}`);
    if (changes.color) el.style.fill = changes.color;
    if (changes.path) el.setAttribute("d", changes.path);
    if (changes.hidden !== undefined) el.style.display = changes.hidden ? "none" : "";
}

let points = [];

if (TRACE_MODE) {
    const svg = document.getElementById("map-svg");
    const preview = document.createElementNS("http://www.w3.org/2000/svg", "path");
    preview.setAttribute("fill", "rgba(255,0,0,0.25)");
    preview.setAttribute("stroke", "red");
    preview.setAttribute("stroke-width", "2");
    preview.style.pointerEvents = "none";
    svg.appendChild(preview);

    const pathString = () => points.length ? "M " + points.join(" L ") + " Z" : "";
    const redraw = () => preview.setAttribute("d", pathString());

    svg.addEventListener("click", e => {
        const pt = svg.createSVGPoint();
        pt.x = e.clientX;
        pt.y = e.clientY;
        const p = pt.matrixTransform(svg.getScreenCTM().inverse());
        points.push(`${Math.round(p.x)} ${Math.round(p.y)}`);
        redraw();
    });

    window.addEventListener("keydown", e => {
        if (e.key === "Backspace") { points.pop(); redraw(); }
        if (e.key === "Enter") {
            const d = pathString();
            console.log(d);
            navigator.clipboard?.writeText(d);
            points = [];
            redraw();
        }
    });
}