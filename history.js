// История выпусков и реестр тем
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "Искусство слушать друг друга в паре",
    "date": "2026-10-26T05:29:08.843989",
    "duration_sec": 179.41,
    "duration_min": 2.99,
    "video_file": "podcast_ep1_20261026_052731.mp4",
    "thumbnail_file": "thumb_ep1_20261026_052731.jpg",
    "platform": "Local"
  },
  {
    "episode": 2,
    "topic": "Искусство говорить 'нет' ради любви",
    "date": "2026-10-29T02:43:05.197635",
    "duration_sec": 173.38,
    "duration_min": 2.89,
    "video_file": "podcast_ep2_20261029_024153.mp4",
    "thumbnail_file": "thumb_ep2_20261029_024153.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Искусство быть собой рядом с любимым",
    "date": "2026-10-29T08:17:19.575223",
    "duration_sec": 1375.21,
    "duration_min": 22.92,
    "video_file": "podcast_ep3_20261029_075637.mp4",
    "thumbnail_file": "thumb_ep3_20261029_075637.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Искусство доверять, когда страшно",
    "date": "2026-10-30T08:12:08.366235",
    "duration_sec": 1328.75,
    "duration_min": 22.15,
    "video_file": "podcast_ep4_20261030_075908.mp4",
    "thumbnail_file": "thumb_ep4_20261030_075908.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Искусство благодарить: как сделать комплимент по-настоящему ценным",
    "date": "2026-10-31T08:08:48.395945",
    "duration_sec": 1378.91,
    "duration_min": 22.98,
    "video_file": "podcast_ep5_20261031_075442.mp4",
    "thumbnail_file": "thumb_ep5_20261031_075442.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Искусство близости: как сохранить интимность в долгосрочных отношениях",
    "date": "2026-11-01T08:58:47.025517",
    "duration_sec": 1397.17,
    "duration_min": 23.29,
    "video_file": "podcast_ep6_20261101_083725.mp4",
    "thumbnail_file": "thumb_ep6_20261101_083725.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Искусство строить мосты после шторма: как примиряться, не теряя себя",
    "date": "2026-11-02T09:05:04.441911",
    "duration_sec": 1463.46,
    "duration_min": 24.39,
    "video_file": "podcast_ep7_20261102_084639.mp4",
    "thumbnail_file": "thumb_ep7_20261102_084639.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Искусство просить о нежности: как говорить, чтобы слышали",
    "date": "2026-11-03T09:19:36.442315",
    "duration_sec": 1375.79,
    "duration_min": 22.93,
    "video_file": "podcast_ep8_20261103_085657.mp4",
    "thumbnail_file": "thumb_ep8_20261103_085657.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Искусство отпускать обиды: возвращать близость без наказаний",
    "date": "2026-11-04T08:50:19.730573",
    "duration_sec": 1367.29,
    "duration_min": 22.79,
    "video_file": "podcast_ep9_20261104_082917.mp4",
    "thumbnail_file": "thumb_ep9_20261104_082917.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Искусство тёплых разговоров: как обсуждать сложное без холодной защиты",
    "date": "2026-11-05T09:14:38.062670",
    "duration_sec": 1400.36,
    "duration_min": 23.34,
    "video_file": "podcast_ep10_20261105_085338.mp4",
    "thumbnail_file": "thumb_ep10_20261105_085338.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Искусство успокаивать друг друга: как снижать тревогу, а не раздувать её",
    "date": "2026-11-06T09:06:12.304948",
    "duration_sec": 1378.74,
    "duration_min": 22.98,
    "video_file": "podcast_ep11_20261106_085241.mp4",
    "thumbnail_file": "thumb_ep11_20261106_085241.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Искусство договариваться о границах и беречь нежность",
    "date": "2026-11-07T08:34:04.546251",
    "duration_sec": 1378.81,
    "duration_min": 22.98,
    "video_file": "podcast_ep12_20261107_081238.mp4",
    "thumbnail_file": "thumb_ep12_20261107_081238.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Искусство разговора без уколов: как спорить, не разрушая связь",
    "date": "2026-11-08T08:50:43.819567",
    "duration_sec": 1366.33,
    "duration_min": 22.77,
    "video_file": "podcast_ep13_20261108_082911.mp4",
    "thumbnail_file": "thumb_ep13_20261108_082911.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Искусство примирять близость и свободу: не терять себя в любви",
    "date": "2026-11-09T09:20:09.943178",
    "duration_sec": 1377.61,
    "duration_min": 22.96,
    "video_file": "podcast_ep14_20261109_085914.mp4",
    "thumbnail_file": "thumb_ep14_20261109_085914.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Искусство просить прощения так, чтобы возвращать доверие",
    "date": "2026-11-10T09:33:04.397173",
    "duration_sec": 1356.32,
    "duration_min": 22.61,
    "video_file": "podcast_ep15_20261110_091128.mp4",
    "thumbnail_file": "thumb_ep15_20261110_091128.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Искусство устойчивой близости: как переживать дистанцию, не теряя себя",
    "date": "2026-11-11T09:01:28.568914",
    "duration_sec": 1378.76,
    "duration_min": 22.98,
    "video_file": "podcast_ep16_20261111_084614.mp4",
    "thumbnail_file": "thumb_ep16_20261111_084614.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Искусство начинать разговор первым: как просить близость без страха отказа",
    "date": "2026-11-12T09:22:42.626185",
    "duration_sec": 1368.35,
    "duration_min": 22.81,
    "video_file": "podcast_ep17_20261112_090836.mp4",
    "thumbnail_file": "thumb_ep17_20261112_090836.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Искусство безопасной уязвимости: как говорить о чувствах, не теряя опоры",
    "date": "2026-11-13T09:19:43.471342",
    "duration_sec": 1352.24,
    "duration_min": 22.54,
    "video_file": "podcast_ep18_20261113_090000.mp4",
    "thumbnail_file": "thumb_ep18_20261113_090000.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Искусство просить о поддержке: как быть рядом и не тянуть всё самой",
    "date": "2026-11-14T08:42:09.376636",
    "duration_sec": 1353.35,
    "duration_min": 22.56,
    "video_file": "podcast_ep19_20261114_082932.mp4",
    "thumbnail_file": "thumb_ep19_20261114_082932.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Искусство нежной просьбы о близости: как снизить страх отказа и сохранить тепло",
    "date": "2026-11-15T09:01:45.408477",
    "duration_sec": 1359.99,
    "duration_min": 22.67,
    "video_file": "podcast_ep20_20261115_084445.mp4",
    "thumbnail_file": "thumb_ep20_20261115_084445.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Искусство просить “обнимите меня” по-взрослому: как заменить контроль на близость",
    "date": "2026-11-16T09:09:33.999886",
    "duration_sec": 1360.21,
    "duration_min": 22.67,
    "video_file": "podcast_ep21_20261116_085548.mp4",
    "thumbnail_file": "thumb_ep21_20261116_085548.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Искусство обсуждать страхи без обвинений: как говорить о тревоге и оставаться рядом",
    "date": "2026-11-17T10:24:27.511371",
    "duration_sec": 1370.03,
    "duration_min": 22.83,
    "video_file": "podcast_ep22_20261117_100229.mp4",
    "thumbnail_file": "thumb_ep22_20261117_100229.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Искусство ремонтировать паузы: как возвращать тепло после холодного молчания",
    "date": "2026-11-18T09:57:35.528189",
    "duration_sec": 1393.45,
    "duration_min": 23.22,
    "video_file": "podcast_ep23_20261118_093938.mp4",
    "thumbnail_file": "thumb_ep23_20261118_093938.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Искусство просить о разговоре вовремя: как не копить и не взрываться",
    "date": "2026-11-19T10:14:31.052403",
    "duration_sec": 1374.32,
    "duration_min": 22.91,
    "video_file": "podcast_ep24_20261119_095147.mp4",
    "thumbnail_file": "thumb_ep24_20261119_095147.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Искусство нежных границ в переписке: как не терять тепло и не накручивать себя",
    "date": "2026-11-20T09:54:17.956242",
    "duration_sec": 1295.56,
    "duration_min": 21.59,
    "video_file": "podcast_ep25_20261120_093420.mp4",
    "thumbnail_file": "thumb_ep25_20261120_093420.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Искусство договариваться о близости в разные периоды: как не терять “мы”",
    "date": "2026-11-21T09:27:23.132923",
    "duration_sec": 1376.53,
    "duration_min": 22.94,
    "video_file": "podcast_ep26_20261121_090628.mp4",
    "thumbnail_file": "thumb_ep26_20261121_090628.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Искусство просить и принимать поддержку: как перестать тянуть всё самой",
    "date": "2026-11-22T09:27:57.327251",
    "duration_sec": 1371.8,
    "duration_min": 22.86,
    "video_file": "podcast_ep27_20261122_091427.mp4",
    "thumbnail_file": "thumb_ep27_20261122_091427.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Искусство спорить о важном так, чтобы не терять “мы”",
    "date": "2026-11-23T10:26:47.325699",
    "duration_sec": 1358.91,
    "duration_min": 22.65,
    "video_file": "podcast_ep28_20261123_101124.mp4",
    "thumbnail_file": "thumb_ep28_20261123_101124.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Искусство нежного “приближения”: как просить близость, не требуя",
    "date": "2026-11-24T12:18:26.659668",
    "duration_sec": 1402.31,
    "duration_min": 23.37,
    "video_file": "podcast_ep29_20261124_115616.mp4",
    "thumbnail_file": "thumb_ep29_20261124_115616.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Искусство просить «побыть со мной» без требований",
    "date": "2026-11-25T11:11:03.767385",
    "duration_sec": 1425.52,
    "duration_min": 23.76,
    "video_file": "podcast_ep30_20261125_104832.mp4",
    "thumbnail_file": "thumb_ep30_20261125_104832.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Искусство ясного “я” в паре: как говорить о себе, не разрушая любовь",
    "date": "2026-11-26T10:39:34.144184",
    "duration_sec": 1321.81,
    "duration_min": 22.03,
    "video_file": "podcast_ep31_20261126_102715.mp4",
    "thumbnail_file": "thumb_ep31_20261126_102715.jpg",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Искусство спокойной уверенности: как перестать доказывать любовь",
    "date": "2026-11-27T10:44:27.061930",
    "duration_sec": 1379.77,
    "duration_min": 23.0,
    "video_file": "podcast_ep32_20261127_102709.mp4",
    "thumbnail_file": "thumb_ep32_20261127_102709.jpg",
    "platform": "Local"
  },
  {
    "episode": 33,
    "topic": "Искусство выбирать близость: как перестать уходить в холод и возвращаться к “мы”",
    "date": "2026-11-28T10:04:13.415835",
    "duration_sec": 1358.7,
    "duration_min": 22.64,
    "video_file": "podcast_ep33_20261128_094301.mp4",
    "thumbnail_file": "thumb_ep33_20261128_094301.jpg",
    "platform": "Local"
  },
  {
    "episode": 34,
    "topic": "Искусство нежного отказа: как говорить «нет» и оставаться близкими",
    "date": "2026-11-29T10:06:45.530100",
    "duration_sec": 1347.2,
    "duration_min": 22.45,
    "video_file": "podcast_ep34_20261129_094537.mp4",
    "thumbnail_file": "thumb_ep34_20261129_094537.jpg",
    "platform": "Local"
  },
  {
    "episode": 35,
    "topic": "Искусство возвращать контакт: как прекратить отдаление и снова “мы”",
    "date": "2026-11-30T11:17:23.836270",
    "duration_sec": 1354.47,
    "duration_min": 22.57,
    "video_file": "podcast_ep35_20261130_105649.mp4",
    "thumbnail_file": "thumb_ep35_20261130_105649.jpg",
    "platform": "Local"
  },
  {
    "episode": 36,
    "topic": "Искусство просить и не торговаться: как перестать «выкупать» любовь",
    "date": "2026-12-01T18:51:49.607883",
    "duration_sec": 1356.92,
    "duration_min": 22.62,
    "video_file": "podcast_ep36_20261201_183016.mp4",
    "thumbnail_file": "thumb_ep36_20261201_183016.jpg",
    "platform": "Local"
  },
  {
    "episode": 37,
    "topic": "Искусство “мягкого” возвращения: как снова сближаться после неловкости и стыда",
    "date": "2026-12-03T00:02:41.921008",
    "duration_sec": 1361.17,
    "duration_min": 22.69,
    "video_file": "podcast_ep37_20261202_234422.mp4",
    "thumbnail_file": "thumb_ep37_20261202_234422.jpg",
    "platform": "Local"
  },
  {
    "episode": 38,
    "topic": "Искусство просить о заботе без роли «нищего внимания»: как формировать взаимность",
    "date": "2026-12-04T03:09:58.132104",
    "duration_sec": 1361.72,
    "duration_min": 22.7,
    "video_file": "podcast_ep38_20261204_024735.mp4",
    "thumbnail_file": "thumb_ep38_20261204_024735.jpg",
    "platform": "Local"
  },
  {
    "episode": 39,
    "topic": "Искусство спокойной честности: говорить правду без холодной строгости",
    "date": "2026-12-05T10:21:20.907602",
    "duration_sec": 1445.56,
    "duration_min": 24.09,
    "video_file": "podcast_ep39_20261205_100416.mp4",
    "thumbnail_file": "thumb_ep39_20261205_100416.jpg",
    "platform": "Local"
  },
  {
    "episode": 40,
    "topic": "Искусство нежной ясности: как говорить о потребностях, не превращая разговор в требование",
    "date": "2026-12-06T10:10:37.257045",
    "duration_sec": 1365.59,
    "duration_min": 22.76,
    "video_file": "podcast_ep40_20261206_094754.mp4",
    "thumbnail_file": "thumb_ep40_20261206_094754.jpg",
    "platform": "Local"
  },
  {
    "episode": 41,
    "topic": "Искусство эмоциональной безопасности: как не накалять тишину и возвращать «мы»",
    "date": "2026-12-07T11:12:04.345436",
    "duration_sec": 1375.45,
    "duration_min": 22.92,
    "video_file": "podcast_ep41_20261207_105419.mp4",
    "thumbnail_file": "thumb_ep41_20261207_105419.jpg",
    "platform": "Local"
  },
  {
    "episode": 42,
    "topic": "Искусство просить тепло через действия: как быть услышанной без лишних разговоров",
    "date": "2026-12-08T13:02:53.925041",
    "duration_sec": 1391.12,
    "duration_min": 23.19,
    "video_file": "podcast_ep42_20261208_124449.mp4",
    "thumbnail_file": "thumb_ep42_20261208_124449.jpg",
    "platform": "Local"
  },
  {
    "episode": 43,
    "topic": "Искусство просить «давай обсудим позже»: как выдерживать паузы в паре без тревоги и отдаления",
    "date": "2026-12-09T14:29:41.212422",
    "duration_sec": 1372.33,
    "duration_min": 22.87,
    "video_file": "podcast_ep43_20261209_140749.mp4",
    "thumbnail_file": "thumb_ep43_20261209_140749.jpg",
    "platform": "Local"
  },
  {
    "episode": 44,
    "topic": "Искусство обсуждать потребности, когда «привычно молчать»: как говорить, не превращая близость в допрос",
    "date": "2026-12-10T16:44:42.755419",
    "duration_sec": 1388.24,
    "duration_min": 23.14,
    "video_file": "podcast_ep44_20261210_161744.mp4",
    "thumbnail_file": "thumb_ep44_20261210_161744.jpg",
    "platform": "Local"
  },
  {
    "episode": 45,
    "topic": "Искусство нежного примирения после конфликта: как возвращать «мы» без проигравших",
    "date": "2026-12-11T17:55:30.180957",
    "duration_sec": 1310.03,
    "duration_min": 21.83,
    "video_file": "podcast_ep45_20261211_173206.mp4",
    "thumbnail_file": "thumb_ep45_20261211_173206.jpg",
    "platform": "Local"
  },
  {
    "episode": 46,
    "topic": "Искусство бережного “мы”: как договариваться без скрытых ожиданий",
    "date": "2026-12-12T16:44:07.915059",
    "duration_sec": 1343.39,
    "duration_min": 22.39,
    "video_file": "podcast_ep46_20261212_162343.mp4",
    "thumbnail_file": "thumb_ep46_20261212_162343.jpg",
    "platform": "Local"
  },
  {
    "episode": 47,
    "topic": "Искусство просить «объясни» без допроса: как вернуть ясность и нежность",
    "date": "2026-12-13T15:45:26.457863",
    "duration_sec": 1344.99,
    "duration_min": 22.42,
    "video_file": "podcast_ep47_20261213_152501.mp4",
    "thumbnail_file": "thumb_ep47_20261213_152501.jpg",
    "platform": "Local"
  },
  {
    "episode": 48,
    "topic": "Искусство тёплого «давай вместе»: как обсуждать решения, не превращая их в бой",
    "date": "2026-12-14T17:09:35.899671",
    "duration_sec": 1344.99,
    "duration_min": 22.42,
    "video_file": "podcast_ep48_20261214_164541.mp4",
    "thumbnail_file": "thumb_ep48_20261214_164541.jpg",
    "platform": "Local"
  },
  {
    "episode": 49,
    "topic": "Искусство возвращать нежность после обиды: как говорить «мне больно» и не рушить «мы»",
    "date": "2026-12-15T21:45:07.915893",
    "duration_sec": 1386.01,
    "duration_min": 23.1,
    "video_file": "podcast_ep49_20261215_212428.mp4",
    "thumbnail_file": "thumb_ep49_20261215_212428.jpg",
    "platform": "Local"
  },
  {
    "episode": 50,
    "topic": "Искусство просить “просто побыть рядом”: как выдерживать близость без тревожной проверки",
    "date": "2026-12-16T13:20:38.498312",
    "duration_sec": 1348.57,
    "duration_min": 22.48,
    "video_file": "podcast_ep50_20261216_130621.mp4",
    "thumbnail_file": "thumb_ep50_20261216_130621.jpg",
    "platform": "Local"
  },
  {
    "episode": 51,
    "topic": "Искусство просить “время на себя” так, чтобы отношения становились устойчивее, а не холоднее",
    "date": "2026-12-17T08:16:44.077717",
    "duration_sec": 1396.19,
    "duration_min": 23.27,
    "video_file": "podcast_ep51_20261217_075909.mp4",
    "thumbnail_file": "thumb_ep51_20261217_075909.jpg",
    "platform": "Local"
  },
  {
    "episode": 52,
    "topic": "Искусство говорить «мне важно» вместо «ты должен»: как просить о своём и сохранять любовь",
    "date": "2026-12-18T07:54:11.285832",
    "duration_sec": 1375.4,
    "duration_min": 22.92,
    "video_file": "podcast_ep52_20261218_074101.mp4",
    "thumbnail_file": "thumb_ep52_20261218_074101.jpg",
    "platform": "Local"
  },
  {
    "episode": 53,
    "topic": "Искусство “мне так страшно”: как говорить о тревоге и не разрушать близость",
    "date": "2026-12-19T07:39:26.715600",
    "duration_sec": 1365.85,
    "duration_min": 22.76,
    "video_file": "podcast_ep53_20261219_072209.mp4",
    "thumbnail_file": "thumb_ep53_20261219_072209.jpg",
    "platform": "Local"
  },
  {
    "episode": 54,
    "topic": "Искусство исцелять паузу: как пережить отдаление и не потерять любовь",
    "date": "2026-12-20T07:48:32.493005",
    "duration_sec": 1392.78,
    "duration_min": 23.21,
    "video_file": "podcast_ep54_20261220_073111.mp4",
    "thumbnail_file": "thumb_ep54_20261220_073111.jpg",
    "platform": "Local"
  },
  {
    "episode": 55,
    "topic": "Искусство «мягкого ремонта»: как чинить близость после обид и неловкости",
    "date": "2026-12-21T08:38:23.116859",
    "duration_sec": 1364.94,
    "duration_min": 22.75,
    "video_file": "podcast_ep55_20261221_081925.mp4",
    "thumbnail_file": "thumb_ep55_20261221_081925.jpg",
    "platform": "Local"
  },
  {
    "episode": 56,
    "topic": "Искусство возвращать доверие после фразы «я больше не верю»",
    "date": "2026-12-22T08:45:34.897162",
    "duration_sec": 1370.32,
    "duration_min": 22.84,
    "video_file": "podcast_ep56_20261222_082302.mp4",
    "thumbnail_file": "thumb_ep56_20261222_082302.jpg",
    "platform": "Local"
  },
  {
    "episode": 57,
    "topic": "Искусство просить бережно: как называть чувства и не включать обиду",
    "date": "2026-12-23T08:31:23.447685",
    "duration_sec": 1398.61,
    "duration_min": 23.31,
    "video_file": "podcast_ep57_20261223_081355.mp4",
    "thumbnail_file": "thumb_ep57_20261223_081355.jpg",
    "platform": "Local"
  },
  {
    "episode": 58,
    "topic": "Искусство «остановки»: как вовремя снижать накал и возвращать нежность в паре",
    "date": "2026-12-24T08:35:40.809204",
    "duration_sec": 1402.04,
    "duration_min": 23.37,
    "video_file": "podcast_ep58_20261224_081126.mp4",
    "thumbnail_file": "thumb_ep58_20261224_081126.jpg",
    "platform": "Local"
  },
  {
    "episode": 59,
    "topic": "Искусство просить поддержку, когда кажется, что «не имеешь права»",
    "date": "2026-12-25T08:46:37.930590",
    "duration_sec": 1362.44,
    "duration_min": 22.71,
    "video_file": "podcast_ep59_20261225_082926.mp4",
    "thumbnail_file": "thumb_ep59_20261225_082926.jpg",
    "platform": "Local"
  },
  {
    "episode": 60,
    "topic": "Искусство говорить о боли «без атаки»: как снижать оборону и сохранять близость",
    "date": "2026-12-26T08:19:56.517745",
    "duration_sec": 1360.93,
    "duration_min": 22.68,
    "video_file": "podcast_ep60_20261226_080337.mp4",
    "thumbnail_file": "thumb_ep60_20261226_080337.jpg",
    "platform": "Local"
  },
  {
    "episode": 61,
    "topic": "Искусство тёплых границ: как защищать себя и не превращать любовь в бой",
    "date": "2026-12-27T08:18:49.363807",
    "duration_sec": 1362.76,
    "duration_min": 22.71,
    "video_file": "podcast_ep61_20261227_080511.mp4",
    "thumbnail_file": "thumb_ep61_20261227_080511.jpg",
    "platform": "Local"
  },
  {
    "episode": 62,
    "topic": "Искусство нежного «я слышу тебя»: как отвечать так, чтобы не спорить с любовью",
    "date": "2026-12-28T09:33:28.545233",
    "duration_sec": 1418.32,
    "duration_min": 23.64,
    "video_file": "podcast_ep62_20261228_091508.mp4",
    "thumbnail_file": "thumb_ep62_20261228_091508.jpg",
    "platform": "Local"
  },
  {
    "episode": 63,
    "topic": "Искусство тёплого «пойми меня»: как просить, чтобы вас не спасали, а слышали",
    "date": "2026-12-29T09:14:31.993996",
    "duration_sec": 1353.32,
    "duration_min": 22.56,
    "video_file": "podcast_ep63_20261229_090038.mp4",
    "thumbnail_file": "thumb_ep63_20261229_090038.jpg",
    "platform": "Local"
  },
  {
    "episode": 64,
    "topic": "Искусство бережного «я выбираю тебя»: как возвращать близость, когда внутри сомнения",
    "date": "2026-12-30T09:15:03.572441",
    "duration_sec": 1316.96,
    "duration_min": 21.95,
    "video_file": "podcast_ep64_20261230_085551.mp4",
    "thumbnail_file": "thumb_ep64_20261230_085551.jpg",
    "platform": "Local"
  },
  {
    "episode": 65,
    "topic": "Искусство говорить о расхождении, не превращая его в разрыв",
    "date": "2026-12-31T09:08:10.576865",
    "duration_sec": 1370.43,
    "duration_min": 22.84,
    "video_file": "podcast_ep65_20261231_085349.mp4",
    "thumbnail_file": "thumb_ep65_20261231_085349.jpg",
    "platform": "Local"
  },
  {
    "episode": 66,
    "topic": "Искусство «контракта близости»: как договориться о правилах нежности без давления и молчаливых ожиданий",
    "date": "2027-01-01T09:26:47.326656",
    "duration_sec": 1372.74,
    "duration_min": 22.88,
    "video_file": "podcast_ep66_20270101_091222.mp4",
    "thumbnail_file": "thumb_ep66_20270101_091222.jpg",
    "platform": "Local"
  },
  {
    "episode": 67,
    "topic": "Искусство безопасных «разговоров по кругу»: как не спорить до отдаления",
    "date": "2027-01-02T09:04:29.952607",
    "duration_sec": 1376.15,
    "duration_min": 22.94,
    "video_file": "podcast_ep67_20270102_084449.mp4",
    "thumbnail_file": "thumb_ep67_20270102_084449.jpg",
    "platform": "Local"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
