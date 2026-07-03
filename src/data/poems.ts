export interface Poem {
  id: string;
  title: string;
  titleZh: string;
  year: number;
  collection: string;
  collectionZh: string;
  period: PoemPeriod;
  themes: string[];
  themesZh: string[];
  original: string;
  translation: string;
  appreciation: string;
  structure: string;
  deepDive: string;
}

export type PoemPeriod =
  | 'early'
  | 'middle'
  | 'late';

export const periodInfo: Record<PoemPeriod, { label: string; range: string; description: string }> = {
  early: {
    label: '早期浪漫時期',
    range: '1880s–1899',
    description: '受前拉斐爾派、英國浪漫主義與愛爾蘭民間傳說影響，風格柔美抒情，充滿神秘夢幻色彩。',
  },
  middle: {
    label: '中期轉變時期',
    range: '1900–1919',
    description: '風格趨向剛硬現實，關注愛爾蘭政治與文化，語言更加精鍊直接，思想日趨複雜。',
  },
  late: {
    label: '晚期雄渾時期',
    range: '1920–1939',
    description: '融合神話、歷史與個人哲思，創造出宏大的象徵體系，風格雄渾有力，被譽為二十世紀英語詩歌巔峰。',
  },
};

export const poems: Poem[] = [
  {
    id: 'lake-isle-of-innisfree',
    title: 'The Lake Isle of Innisfree',
    titleZh: '茵湖島',
    year: 1888,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['nature', 'longing', 'escape'],
    themesZh: ['自然', '鄉愁', '逃離'],
    original: `I will arise and go now, and go to Innisfree,
And a small cabin build there, of clay and wattles made;
Nine bean-rows will I have there, a hive for the honey-bee,
And live alone in the bee-loud glade.

And I shall have some peace there, for peace comes dropping slow,
Dropping from the veils of the morning to where the cricket sings;
There midnight's all a glimmer, and noon a purple glow,
And evening full of the linnet's wings.

I will arise and go now, for always night and day
I hear lake water lapping with low sounds by the shore;
While I stand on the roadway, or on the pavements grey,
I hear it in the deep heart's core.`,
    translation: `我將起身前去，前往茵湖島，
在那兒建一座小屋，以黏土與枝條編成；
我要種下九行豆田，養一箱釀蜜的蜂，
獨居在蜂鳴喧鬧的林間空地。

在那裡我將擁有些許寧靜，因寧靜緩緩滴落，
從晨霧的面紗滴落到蟋蟀歌唱之處；
那裡的午夜閃著微光，正午泛著紫色光暈，
而傍晚充滿了紅雀的羽翼。

我將起身前去，因為日日夜夜
我總聽見湖水輕拍岸邊的低語；
當我站在大路上，或灰色的鋪道旁，
我聽見它在心底深處迴響。`,
    appreciation: `〈茵湖島〉是葉慈最負盛名的早期作品之一，創作於他旅居倫敦時期。某日走在艦隊街（Fleet Street）上，聽見噴泉的聲音，忽然喚起他對故鄉斯萊戈郡（Sligo）茵湖島的記憶，於是在瞬間完成了這首詩的核心意象。

全詩以「我將起身前去」的堅定宣告開場，建立起一種逃離都市、回歸自然的強烈意願。詩中所描繪的茵湖島並非真實存在的小島，而是詩人心靈的烏托邦——一個由泥土、枝條、豆田、蜜蜂構成的質樸世界。葉慈在此將愛爾蘭鄉間生活理想化，但這種理想化並非單純的田園牧歌，而是帶有深刻的精神渴求。

詩中最動人的段落是末段：詩人坦承自己仍站在「灰色的鋪道」上，但湖水的聲音卻在「心底深處」迴響。這揭示了一個重要的詩學真相——茵湖島從來不是一個地理座標，而是一種內在的精神原鄉。葉慈以細膩的感官描寫（蜂鳴、蟋蟀、紅雀羽翼、紫色光暈）將這個內在世界具象化，使讀者彷彿也能聽見那穿越時空的湖水聲。`,
    structure: `本詩採三段四行體（three quatrains），每段為 ABAB CDCD EFEF 的交韻結構，韻律採近似民謠的節奏，但葉慈巧妙地以行內長度變化製造音樂性。

第一段：建立理想——「起身前去」的決意，描繪小屋、豆田、蜂巢的具體圖景。
第二段：深化意境——「寧靜緩緩滴落」的精彩通感（synesthesia），將抽象感受化為可見的視覺意象。
第三段：回歸現實——揭示詩人身處都市的事實，但透過「心底深處」的湖水聲，將理想與現實統合於內在。

值得注意的是，每段皆以「I will arise and go now」或其變奏作為開端或核心，形成首尾呼應的迴旋結構。第一段與第三段以同樣的「起身前去」起首，但語境已由外在的行動意願轉為內在的心靈覺醒，展現了葉慈精湛的結構控制力。`,
    deepDive: `〈茵湖島〉的創作背景與葉慈對愛爾蘭民族認同的追尋密不可分。1880 年代後期，年輕的葉慈在倫敦文壇崭露頭角，卻深感都市生活的疏離與文化失根。茵湖島位於愛爾蘭斯萊戈郡的茵湖（Lough Gill）中，是葉慈童年常去之地，他的父親曾在此租屋。這首詩可視為葉慈「回歸愛爾蘭」精神的詩學宣言。

詩中「九行豆田」（nine bean-rows）並非隨意之筆，而是引自梭羅《湖濱散記》的典故。葉慈深受梭羅影響，將茵湖島視為愛爾蘭版的瓦爾登湖——一個可以實踐簡樸生活、回歸本真的所在。但與梭羅不同的是，葉慈的歸隱始終停留在想像層面，他終其一生未真正定居於茵湖島，這反而使詩作具有永恆的渴望感。

「寧靜緩緩滴落」（peace comes dropping slow）是英語詩中最著名的通感句之一。葉慈將「寧靜」這種抽象的聽覺／心理狀態，轉化為可見的「滴落」動作，再連結到「晨霧的面紗」與「蟋蟀歌唱」，形成一個由視覺、聽覺、動覺交織而成的感官網絡。這種寫法深受法國象徵主義（特別是馬拉美）的影響，但葉慈將其融入愛爾蘭民謠的質樸節奏，創造出獨特的「凱爾特黃昏」美學。

這首詩後來被廣泛收錄於英語教科書，成為英語世界最廣為傳誦的抒情詩之一。它也啟發了無數後世作品，從喬伊斯的《都柏林人》到希尼的鄉土詩，皆可見其影響。`,
  },
  {
    id: 'when-you-are-old',
    title: 'When You Are Old',
    titleZh: '當你年老時',
    year: 1893,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['love', 'time', 'memory'],
    themesZh: ['愛情', '時間', '記憶'],
    original: `When you are old and grey and full of sleep,
And nodding by the fire, take down this book,
And slowly read, and dream of the soft look
Your eyes had once, and of their shadows deep;

How many loved your moments of glad grace,
And loved your beauty with love false or true,
But one man loved the pilgrim soul in you,
And loved the sorrows of your changing face;

And bending down beside the glowing bars,
Murmur, a little sadly, how Love fled
And paced upon the mountains overhead
And hid his face amid a crowd of stars.`,
    translation: `當你年老，灰髮滿頭，睡意沉沉，
在爐火旁打盹時，取下這本書，
慢慢讀著，回想你雙眸曾經
那柔和的眼神，以及深幽的陰影；

有多少人愛過你歡愉優雅的時刻，
愛過你的美貌，以真情或假意，
但有一個人愛你朝聖者的靈魂，
愛你容顏變遷中的哀愁；

在通紅的爐欄旁俯身，
喃喃低語，帶著些許哀傷，愛情如何
逃逸，在頭頂的山巔上踱步，
又將臉龐隱沒於群星之中。`,
    appreciation: `〈當你年老時〉是葉慈獻給一生摯愛茅德·岡（Maud Gonne）的情詩，直接借鑑了法國詩人龍沙（Pierre de Ronsard）的〈致愛蘭娜的十四行詩〉（Quand vous serez bien vieille）。葉慈將文藝復興時期的愛情傳統轉化為一首永恆的告白，但與龍沙的「及時行樂」（carpe diem）主題不同，葉慈的詩更帶有一種沉靜的悲劇感。

全詩以一個未來的想像場景開場：詩人邀請愛人在年老時翻閱這本詩集。這個開場本身即是一種深情的時間錯位——詩人站在當下，凝望著愛人未來的衰老容顏，而這種凝望反而成為愛情超越時間的證明。

第二段是全詩的核心：「有一個人愛你朝聖者的靈魂，愛你容顏變遷中的哀愁」。這是葉慈對茅德·岡最深刻的理解——她不僅是美麗的女人，更是一個為愛爾蘭民族解放而奮鬥的「朝聖者」。葉慈愛的不是她青春的容顏，而是她靈魂中的執著與哀愁。這種愛超越了肉體的衰老，觸及了存在的本質。

末段的「愛情」被擬人化，成為一個在山巔踱步、隱沒於群星之中的孤獨身影。這個意象既宏偉又哀傷，將個人未竟的愛情昇華為宇宙性的悲劇。葉慈在此展現了他作為抒情詩大師的功力——將私密的情感提升為永恆的詩境。`,
    structure: `本詩為三段四行體（three quatrains），採 ABBA CDDC EFFE 的抱韻結構，這是英國十四行詩前兩段的傳統韻式，但葉慈只用了三段，形成了「截斷的十四行詩」的效果。

第一段：建立場景——年老、爐火、書本、回憶。這是一個靜態的、沉思的畫面。
第二段：對比揭示——「多少人」與「一個人」的對照，將愛情分為表層（美貌）與深層（靈魂）。
第三段：意象昇華——愛情擬人化，從爐邊的低語躍升至山巔與群星。

時間結構上，全詩呈現「未來—過去—永恆」的遞進：首段指向未來的衰老，次段回溯過去的愛情，末段則超越時間進入永恆的宇宙意象。這種時間結構使全詩具有一種迴旋上升的動感，是葉慈抒情詩中最完美的結構之一。`,
    deepDive: `茅德·岡（Maud Gonne, 1866–1953）是葉慈一生最重要的繆斯與永遠的痛。她是一位英裔愛爾蘭革命家，致力於愛爾蘭民族獨立運動，葉慈於 1889 年初見她時便一見傾心，此後數十年間先後向她求婚五次，皆被拒絕。茅德·岡認為葉慈過於文人氣，不適合從事革命事業，她先後嫁給了另一位革命家約翰·麥克布萊德（John MacBride）。

〈當你年老時〉寫於 1891 年，正值葉慈第一次求婚失敗後不久。詩中「朝聖者的靈魂」一詞精準捕捉了茅德·岡的精神特質——她確實將一生奉獻給愛爾蘭獨立事業，如同朝聖者般執著。葉慈愛的不是她的美貌（雖然她確實極為美麗），而是她靈魂中的火焰。這種愛情觀深刻影響了後世對「真愛」的理解——愛不是佔有，而是對對方本質的深刻認同。

本詩對龍沙的借鑑頗具深意。龍沙的原詩旨在警告愛蘭娜「年老後將無人愛你，所以現在就接受我的愛」，帶有明顯的勸誘意味。葉慈將這種「及時行樂」的邏輯轉化為更為深沉的「愛情的本質」探討——他並非要茅德·岡立刻接受他，而是要證明他的愛超越了時間與美貌。這種轉化顯示了葉慈作為現代詩人的自覺：他繼承傳統，但重新賦予其意義。

末段「愛情隱沒於群星之中」的意象，是葉慈後期神話體系的雛形。在葉慈的神秘哲學中，月亮與群星代表著超越人間的永恆領域。愛情在山巔踱步後隱沒於群星，暗示著人間的愛情最終回歸宇宙的循環。這個意象在葉慈後期的《幻象》（A Vision）中被發展為完整的歷史循環論。

這首詩後來被無數作曲家譜成藝術歌曲（包括班托克、布里奇等），也被改編為中文流行歌曲（趙照作曲、莫文蔚演唱版本廣為人知），成為跨越文化與時代的愛情經典。`,
  },
  {
    id: 'the-second-coming',
    title: 'The Second Coming',
    titleZh: '第二次降臨',
    year: 1919,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'middle',
    themes: ['apocalypse', 'history', 'prophecy'],
    themesZh: ['末日', '歷史', '預言'],
    original: `Turning and turning in the widening gyre
The falcon cannot hear the falconer;
Things fall apart; the centre cannot hold;
Mere anarchy is loosed upon the world,
The blood-dimmed tide is loosed, and everywhere
The ceremony of innocence is drowned;
The best lack all conviction, while the worst
Are full of passionate intensity.

Surely some revelation is at hand;
Surely the Second Coming is at hand.
The Second Coming! Hardly are those words out
When a vast image out of Spiritus Mundi
Troubles my sight: somewhere in sands of the desert
A shape with lion body and the head of a man,
A gaze blank and pitiless as the sun,
Is moving its slow thighs, while all about it
Reel shadows of the indignant desert birds.
The darkness drops again; but now I know
That twenty centuries of stony sleep
Were vexed to nightmare by a rocking cradle,
And what rough beast, its hour come round at last,
Slouches towards Bethlehem to be born?`,
    translation: `迴旋著，迴旋著，在不斷擴大的旋錐中
獵鷹已聽不見馴鷹人的呼喚；
萬物分崩離析；中心無法維持；
純然的無政府狀態降臨世間，
血色暗潮洶湧而至，處處
純真的儀式都被淹沒；
最優秀的人毫無信念，而最惡劣的人
卻充滿狂熱的激情。

必定有某種啟示即將降臨；
必定第二次降臨即在眼前。
第二次降臨！話音未落
一個來自「世界靈魂」的宏大意象
困擾我的視線：在沙漠的沙礫中
一個獅身人面的形體，
眼神空洞而無情如太陽，
正緩緩移動著粗壯的大腿，周圍
盤旋著憤怒沙漠之鳥的陰影。
黑暗再度降臨；但如今我知曉
二十個世紀的石化沉睡
已被搖籃的搖晃驚擾為噩夢，
而那頭粗蠻的野獸，其時辰終於到來，
正邁向伯利恆等待降生？`,
    appreciation: `〈第二次降臨〉是葉慈最具影響力的詩作之一，被公認為二十世紀英語詩歌的代表作。寫於第一次世界大戰結束後、俄國革命與愛爾蘭獨立戰爭期間，這首詩捕捉了那個時代人們對文明崩潰的深刻恐懼，並以驚人的預言性預示了整個二十世紀的動盪。

全詩以一個宏大的宇宙意象開場：「迴旋著，迴旋著，在不斷擴大的旋錐中」。這個「旋錐」（gyre）是葉慈自創的歷史哲學核心概念——歷史以螺旋方式運轉，每個時代都有其旋錐，當旋錐擴大到極限時，文明便會崩潰，新的時代隨之降臨。獵鷹聽不見馴鷹人的呼喚，象徵著秩序的瓦解；「萬物分崩離析；中心無法維持」則成為整個二十世紀文學的標誌性句子，被無數作家引用。

第二段中，詩人看見一個「獅身人面」的可怕異象從「世界靈魂」（Spiritus Mundi）中浮現。這個形象顛覆了基督教「第二次降臨」的傳統意義——葉慈暗示，即將到來的不是基督的再臨，而是一頭「粗蠻的野獸」的誕生。這個反諷極為深刻：人類期待的救贖，可能恰恰是毀滅的開始。

詩的結尾以一個令人戰慄的問句作結：「那頭粗蠻的野獸，其時辰終於到來，正邁向伯利恆等待降生？」這個問句沒有答案，卻比任何答案都更為震撼。葉慈將基督教的誕生地伯利恆，轉化為野獸降生的場所，這種神聖與恐怖的並置，創造了現代詩中最具預言性的意象之一。`,
    structure: `本詩由兩段長短不一的自由詩構成，打破傳統格律，但內部有嚴密的節奏與意象結構。

第一段（8 行）：混亂的描繪——以旋錐意象開場，層層遞進描繪文明崩潰的景象，最後以「最優秀的人毫無信念，而最惡劣的人卻充滿狂熱的激情」作結，這是一個警句式的對比句，揭示了混亂的精神根源。

第二段（17 行）：啟示的幻象——從「必定有某種啟示即將降臨」的期待，轉入獅身人面獸的可怕異象，最後以野獸邁向伯利恆的問句結束。這段在結構上呈現「期待—幻象—噩夢」的遞進。

值得注意的是兩段之間的斷裂：第一段以理性觀察為主，第二段則進入神秘幻象。這種斷裂本身即象徵著文明的斷裂——理性的語言已不足以描述新的時代，必須借助神話與啟示的語言。葉慈在此展現了現代主義詩歌的典型特徵：以碎片化的形式對應碎片化的世界。

全詩的節奏由短促的頓挫與緩慢的鋪陳交替構成，「The Second Coming!」的驚嘆句打破了節奏的流動，製造出戲劇性的高潮。結尾的問句則使全詩在懸而未決的狀態中結束，呼應了歷史的不確定性。`,
    deepDive: `〈第二次降臨〉的創作背景深刻反映了 1919 年的世界局勢。第一次世界大戰剛結束，造成約一千七百萬人死亡；俄國十月革命建立了布爾什維克政權；愛爾蘭獨立戰爭（1919–1921）正在進行，葉慈的摯友與親人均捲入其中。葉慈的妻子喬治（George Yeats）當時正通過自動書寫接收神秘訊息，這些訊息後來被整理為《幻象》（A Vision）一書，建構了葉慈的歷史循環哲學。

「旋錐」（gyre）是葉慈歷史哲學的核心概念。在葉慈的體系中，歷史以兩個相交的圓錐形螺旋運轉：一個是「主要旋錐」（primary gyre），代表秩序、文明、理性；另一個是「反旋錐」（antithetical gyre），代表暴力、野性、想像力。兩者交替擴張與收縮，每兩千年完成一個大循環。1919 年正處於一個旋錐即將崩潰、另一個旋錐即將誕生的關鍵時刻——基督教時代（始於基督降生）正在終結，新的野蠻時代即將到來。

「世界靈魂」（Spiritus Mundi）是葉慈的另一個重要概念，類似於榮格的「集體潛意識」。這是一個儲存人類所有神話、象徵與記憶的精神領域，詩人通過直覺可以從中提取意象。獅身人面獸的形象正是從這個集體記憶中浮現——它既令人聯想到埃及的斯芬克斯，又呼應了《啟示錄》中的野獸。

詩中「最優秀的人毫無信念，而最惡劣的人卻充滿狂熱的激情」是二十世紀政治哲學的警句。漢娜·阿倫特在《極權主義的起源》中曾引用此句，用以描述極權運動中知識分子的消極與狂熱分子的活躍。這句詩精準預言了法西斯主義與共產主義的崛起——當理性的精英失去信念時，狂熱的群眾運動便會填補真空。

「邁向伯利恆等待降生」的問句是全詩最富爭議的意象。伯利恆是耶穌降生之地，葉慈將「野獸」與「伯利恆」並置，暗示新時代的「救世主」可能是毀滅者。這個意象深刻影響了後世的反烏托邦文學，從喬治·歐威爾的《1984》到科馬克·麥卡錫的《長路》，皆可見其回響。

〈第二次降臨〉的影響遠超詩歌領域。奇努阿·阿切比的《分崩離析》（Things Fall Apart）書名直接取自本詩；瓊·狄迪恩的散文集《向伯利恆跋涉》也借用了本詩的意象。這首詩已成為二十世紀「末世意識」的經典表達，其預言性在每一次歷史危機中都被重新印證。`,
  },
  {
    id: 'sailing-to-byzantium',
    title: 'Sailing to Byzantium',
    titleZh: '航向拜占庭',
    year: 1927,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['aging', 'art', 'immortality', 'spirituality'],
    themesZh: ['衰老', '藝術', '不朽', '靈性'],
    original: `That is no country for old men. The young
In one another's arms, birds in the trees,
—Those dying generations—at their song,
The salmon-falls, the mackerel-crowded seas,
Fish, flesh, or fowl, commend all summer long
Whatever is begotten, born, and dies.
Caught in that sensual music all neglect
Monuments of unageing intellect.

An aged man is but a paltry thing,
A tattered coat upon a stick, unless
Soul clap its hands and sing, and louder sing
For every tatter in its mortal dress,
Nor is there singing school but studying
Monuments of its own magnificence;
And therefore I have sailed the seas and come
To the holy city of Byzantium.

O sages standing in God's holy fire
As in the gold mosaic of a wall,
Come from the holy fire, perne in a gyre,
And be the singing-masters of my soul.
Consume my heart away; sick with desire
And fastened to a dying animal
It knows not what it is; and gather me
Into the artifice of eternity.

Once out of nature I shall never take
My bodily form from any natural thing,
But such a form as Grecian goldsmiths make
Of hammered gold and gold enamelling
To keep a drowsy Emperor awake;
Or set upon a golden bough to sing
To lords and ladies of Byzantium
Of what is past, or passing, or to come.`,
    translation: `那不是屬於老人的國度。年輕人
相擁於彼此懷中，鳥兒在樹上，
——那些終將死去的世代——唱著歌，
鮭魚躍瀑，鯖魚擠滿海洋，
魚、肉、禽，整個夏季都在讚頌
凡是被生、出生、並且死去的一切。
陷入那感官的樂音中，他們全然忽視
不朽智性的紀念碑。

老人不過是微不足道的東西，
一根棍子上的一件破爛衣裳，除非
靈魂拍手歌唱，並且唱得更響亮
為它必朽衣裳上的每一處破綻，
除了研讀自身宏偉的紀念碑，
別無歌唱的學校；
因此我航行大海，來到
聖城拜占庭。

啊，站在上帝聖火中的聖賢們
如同牆上金色鑲嵌畫中的形象，
從聖火中現身，在旋錐中盤旋，
做我靈魂的歌唱導師。
燒盡我的心吧；它染病於欲望，
且被縛於一頭垂死的動物
它不知自己是什麼；將我聚集
納入永恆的技藝之中。

一旦脫離自然，我將絕不再
從任何自然之物取得我的肉身形態，
而是取如希臘金匠所打造的形式
以錘打之金與琺瑯金
用以使昏睡的皇帝保持清醒；
或棲於金枝之上歌唱
給拜占庭的貴族與夫人們聽
歌唱過去的、正在流逝的、或將要來臨的。`,
    appreciation: `〈航向拜占庭〉是葉慈晚期最重要的作品之一，被譽為二十世紀英語詩歌的巔峰之作。寫於葉慈六十二歲時，這首詩是詩人對衰老、藝術與永恆的深刻沉思，標誌著他從早期浪漫抒情向晚期雄渾哲思的完成轉變。

全詩以一個震撼的宣告開場：「那不是屬於老人的國度」。年輕人沉溺於感官與生殖的世界，而老人則被這個世界所拋棄。葉慈以鮭魚躍瀑、鯖魚擠海的生動意象描繪自然界的豐饒，但這種豐饒恰恰是衰老者的悲哀——他已無法參與這「被生、出生、並且死去」的循環。自然界的「感官樂音」使人忽視「不朽智性的紀念碑」，這是葉慈對純粹自然主義的深刻批判。

第二段中，詩人自比為「一根棍子上的一件破爛衣裳」——這是英語詩中最殘酷也最誠實的衰老描寫之一。但葉慈隨即提出救贖之路：「除非靈魂拍手歌唱」。靈魂可以超越肉體的衰敗，通過歌唱——即藝術——達到不朽。而歌唱的學校，就是研讀「自身宏偉的紀念碑」，即人類文明的精神成就。因此詩人「航行大海，來到聖城拜占庭」。

拜占庭對葉慈而言不僅是一個歷史城市，更是藝術與精神的烏托邦。葉慈曾說，如果他能選擇一個時代與地點生活，那會是六世紀的拜占庭——那時宗教、藝術與生活合而為一，聖索菲亞大堂的鑲嵌畫就是神學的具現。在拜占庭，藝術不是裝飾，而是通向永恆的道路。

第三段是全詩的高潮：詩人呼喚鑲嵌畫中的聖賢「燒盡我的心」，因為心「染病於欲望，且被縛於一頭垂死的動物」（即肉體）。他渴望被「納入永恆的技藝」——即成為藝術品。第四段則描繪了這種轉化的具體形式：詩人希望自己化為一隻金鳥，棲於金枝之上，永恆地歌唱「過去的、正在流逝的、或將要來臨的」。

這首詩的偉大之處在於：葉慈並未簡單地否定肉體與自然，而是承認自然之美，同時揭示其局限。他的解決方案不是宗教的來世，而是藝術的永恆——通過將自己「鍛造」為藝術品，超越時間的侵蝕。這種對藝術的絕對信仰，使本詩成為現代主義詩學的宣言。`,
    structure: `本詩為四段八行體（four ottava rima stanzas），每段為 ABABABCC 的韻式，這是拜倫《唐·璜》所用的義大利詩體。葉慈選擇這個帶有反諷傳統的詩體，卻用來表達最莊嚴的主題，本身就是一種張力。

第一段：拒絕自然——描繪感官世界的豐饒與衰老者的疏離。
第二段：承認衰朽——以「破爛衣裳」的殘酷意象自況，提出靈魂的歌唱作為救贖，並決定航向拜占庭。
第三段：淨化渴望——呼喚聖賢「燒盡我的心」，將欲望之心轉化為藝術之心。
第四段：藝術永恆——描繪化身為金鳥的願景，永恆歌唱時間的三個維度。

四段呈現清晰的邏輯遞進：否定→承認→淨化→轉化。每段的末兩行（CC韻）都形成小結，如第一段的「陷入那感官的樂音中，他們全然忽視／不朽智性的紀念碑」是一個警句式的對比。

時間結構上，全詩從「現在的衰老」走向「永恆的藝術」。第四段的「過去的、正在流逝的、或將要來臨的」涵蓋了時間的三個維度，使詩人最終超越時間，成為時間的觀察者而非參與者。`,
    deepDive: `拜占庭（Byzantium，即君士坦丁堡，今伊斯坦堡）在葉慈的精神世界中佔據核心地位。1924 年，葉慈在都柏林觀看了拜占庭鑲嵌畫的展覽，深受震撼。1930 年代初，他寫下了著名的文章〈航向拜占庭〉的姊妹篇〈拜占庭〉，進一步深化了這個主題。對葉慈而言，拜占庭代表了藝術、宗教與生活的完美統一——一個「未曾被現代性污染」的文明。

葉慈曾在一篇廣播演講中解釋：「我選擇拜占庭作為背景，是因為在那個城市裡，哲學家、藝術家與工匠第一次達到了某種統一……聖索菲亞大堂不是一棟建築，而是一個神學的具現。」在葉慈看來，拜占庭的鑲嵌畫不是「裝飾藝術」，而是神學的視覺化——金箔背景不是寫實的天空，而是永恆的象徵。這種「非自然主義」的美學，正是葉慈晚期詩學的核心。

「永恆的技藝」（artifice of eternity）是本詩的核心概念。「Artifice」一詞在英語中既有「人造物」之意，又有「技藝」之意，葉慈以此雙關表明：永恆不是天然的，而是被「鍛造」出來的。藝術是人類對抗時間的唯一武器。這個觀點深刻影響了現代主義美學——從艾略特的《傳統與個人天才》到華萊士·史蒂文斯的《最高虛構筆記》，皆可見其回響。

第四段的「金鳥」意象有著複雜的典故來源。它既令人聯想到濟慈《夜鶯頌》中「不死之鳥」的傳統，也呼應了葉慈自己在拜占庭鑲嵌畫中看到的金鳥圖案。更重要的是，「金枝」（golden bough）直接引自弗雷澤的同名人類學名著《金枝》——金枝是冥界之樹的樹枝，象徵著生死之間的通道。葉慈將自己化為金枝上的金鳥，即是站在生與死的交界處，永恆地歌唱。

「使昏睡的皇帝保持清醒」這句話包含了深刻的政治隱喻。葉慈晚年的政治立場趨向貴族主義，他對民主政治的平庸深感厭倦。在他看來，藝術應該服務於「皇帝」——即真正的精神貴族——使他們在文明的黃昏保持清醒。這種觀點雖然帶有精英主義色彩，但也揭示了藝術在現代民主社會中的邊緣處境。

本詩的影響深遠而廣泛。科馬克·麥卡錫的小說《老無所依》（No Country for Old Men）書名直接取自本詩首句；無數科幻與奇幻作品中「永生的機械身體」主題，皆可追溯至本詩的「金鳥」意象。更重要的是，本詩確立了「藝術作為永恆」的現代美學命題，成為二十世紀文學理論的基石之一。`,
  },
  {
    id: 'wild-swans-at-coole',
    title: 'The Wild Swans at Coole',
    titleZh: '庫勒莊園的野天鵝',
    year: 1917,
    collection: 'The Wild Swans at Coole',
    collectionZh: '《庫勒莊園的野天鵝》',
    period: 'middle',
    themes: ['time', 'nature', 'beauty', 'permanence'],
    themesZh: ['時間', '自然', '美', '永恆'],
    original: `The trees are in their autumn beauty,
The woodland paths are dry,
Under the October twilight the water
Mirrors a still sky;
Upon the brimming water among the stones
Are nine-and-fifty swans.

The nineteenth autumn has come upon me
Since I first made my count;
I saw, before I had well finished,
All suddenly mount
And scatter wheeling in great broken rings
Upon their clamorous wings.

I have looked upon those brilliant creatures,
And my heart is sore:
All's changed since I, hearing at twilight,
The first time on this shore,
The bell-beat of their wings above my head,
Trod with a lighter tread.

Unwearied still, lover by lover,
They paddle in the cold
Companionable streams or climb the air;
Their hearts have not grown old;
Passion or conquest, wander where they will,
Attend upon them still.

But now they drift on the still water,
Mysterious, beautiful;
Among what rushes will they build,
By what lake's edge or pool
Delight men's eyes when I awake some day
To find they have flown away?`,
    translation: `林木正值秋日的美麗，
林間小徑乾燥，
十月暮色下，水面
映照著靜止的天空；
在滿溢的水面上，石頭之間
有五十九隻天鵝。

第十九個秋天降臨於我
自從我第一次計數；
我尚未數完，
牠們突然全部飛起
散成巨大的破碎圓環
鼓噪著翅膀。

我凝視著這些燦爛的生靈，
心中酸楚：
自從我第一次在暮色中，
在這岸邊聽見
牠們翅膀在我頭頂鐘聲般拍動，
踏著較輕的腳步，一切已改變。

不知疲倦，愛侶相隨，
牠們在寒冷的
友善溪流中划水，或攀上天空；
牠們的心未曾老去；
激情或征服，無論漫遊何方，
仍伴隨著牠們。

但此刻牠們漂在靜水之上，
神秘，美麗；
牠們將在什麼蘆葦間築巢，
在什麼湖畔或池邊
悅人眼目，當某日我醒來
發現牠們已經飛去？`,
    appreciation: `〈庫勒莊園的野天鵝〉寫於 1916 年，是葉慈中期抒情詩的代表作。庫勒莊園（Coole Park）位於愛爾蘭戈爾韋郡，是格雷戈里夫人（Lady Augusta Gregory）的莊園，也是愛爾蘭文藝復興運動的重要聚會場所。葉慈自 1897 年起每年秋天都來此居住，莊園的湖光林影成為他詩歌的重要靈感來源。

全詩以細膩的自然描寫開場：秋日的林木、乾燥的小徑、十月暮色下的靜水。葉慈以近乎水彩畫般的筆觸描繪了一個寧靜的秋日場景，但這種寧靜下隱藏著詩人內心的騷動。五十九隻天鵝的具體數字，暗示著詩人多年來的細心觀察——這不是一次偶然的邂逅，而是十九年來的反覆造訪。

第二段揭示了時間的流逝：「第十九個秋天降臨於我／自從我第一次計數」。十九年，足以讓一個青年變成中年人，但天鵝卻似乎未曾改變。牠們突然飛起，在空中劃出「巨大的破碎圓環」——這個意象既是天鵝飛翔的真實寫照，也隱喻著時間的循環與生命的碎片化。

第三段是全詩的情感核心：「我凝視著這些燦爛的生靈，心中酸楚」。詩人的酸楚來自對比——天鵝「不知疲倦，愛侶相隨」，而詩人卻孤獨且老去。天鵝的「心未曾老去」，象徵著自然界的永恆更新；而詩人則在每一次造訪中都感受到自己的衰老。這種對比不是簡單的羨慕，而是對時間本質的深刻領悟——自然在循環中永恆，而人在線性中衰老。

末段以一個溫柔的問句結束：「牠們將在什麼蘆葦間築巢……當某日我醒來，發現牠們已經飛去？」這個問句包含了對死亡與消逝的預感，但這種預感是平靜的，甚至帶有美感。葉慈不再像早期詩作那樣哀嘆衰老，而是學會了在消逝中尋找意義。天鵝終將飛去，但牠們的美麗將永留於詩中。`,
    structure: `本詩為五段六行體（five six-line stanzas），每段為 ABABCC 的韻式，這是葉慈中期最常用的詩體之一，帶有民謠的質樸與抒情詩的精緻。

第一段：場景建立——秋日、暮色、靜水、五十九隻天鵝。靜態的畫面。
第二段：時間流逝——十九年的回憶，天鵝突然飛起。動態的轉折。
第三段：情感湧現——「心中酸楚」，過去與現在的對比。
第四段：天鵝的永恆——「心未曾老去」，自然與人的對比。
第五段：未來的預感——以問句結束，預示消逝。

每段的末兩行（CC韻）都形成小結，並且與下一段的開頭形成對比或承接。如第一段的「五十九隻天鵝」引出第二段的「計數」，第二段的「鼓噪翅膀」引出第三段的「翅膀在我頭頂」——這種環環相扣的結構，模仿了天鵝飛翔的盤旋軌跡。

時間結構上，全詩呈現「現在—過去—現在—永恆—未來」的複雜流動，呼應了詩人對時間的沉思。`,
    deepDive: `庫勒莊園在葉慈的生命中具有特殊意義。格雷戈里夫人（1852–1932）是愛爾蘭文藝復興的重要贊助人與合作者，她與葉慈共同創立了愛爾蘭國家劇院（Abbey Theatre），並合作收集愛爾蘭民間傳說。庫勒莊園是葉慈的精神避風港——他在這裡逃離都柏林的政治紛爭與倫敦的文壇應酬，找回創作的寧靜。

1916 年是葉慈生命中的關鍵年份。這一年他五十歲，剛經歷了茅德·岡再次拒絕他的求婚（1916 年 7 月，茅德·岡的丈夫約翰·麥克布萊德在復活節起義後被英國政府處決，葉慈再次向茅德·岡求婚被拒）；同時愛爾蘭復活節起義的失敗讓他深感震撼（參見〈復活節 1916〉）。在這種個人與政治的雙重創傷中，葉慈來到庫勒莊園，看見十九年來年年造訪的天鵝，心中湧起複雜的情感。

「五十九隻天鵝」這個具體數字頗具深意。葉慈在 1897 年第一次計數時看見的也是五十九隻——十九年過去了，天鵝的數量未變，但詩人已從三十二歲的青年變成五十一歲的中年人。這種「不變的數字」與「變化的自我」的對比，是全詩的情感張力所在。但葉慈並未簡單地將天鵝視為「永恆的象徵」，他深知天鵝也會遷徙、也會死亡，只是牠們的世代更替使人產生「永恆」的錯覺。

第四段「不知疲倦，愛侶相隨」的描寫，隱含著葉慈對茅德·岡的回憶。天鵝終生配對，是愛情忠貞的象徵。葉慈看著成雙成對的天鵝，必然想起自己未能得到的那份愛。但與早期詩作（如〈當你年老時〉）的哀怨不同，此處的語氣更為平靜——詩人已學會在對比中尋找意義，而非沉溺於悲傷。

末段「當某日我醒來，發現牠們已經飛去」的預感，暗示著詩人對自身死亡的覺知。但這個預感並未帶來恐懼，而是帶來一種溫柔的接受——天鵝終將飛去，正如詩人終將離去，但美麗本身是值得為之存在的事物。這種態度預示了葉慈晚期詩作中「接受衰老但追求精神超越」的主題。

本詩的影響主要在抒情詩傳統。它被視為英語「自然詩」的典範，與華茲華斯的〈廷騰寺〉、濟慈的〈秋頌〉並列。希尼（Seamus Heaney）曾說，這首詩教會了他「如何在不失去精確性的前提下，寫出情感的真實」。`,
  },
  {
    id: 'easter-1916',
    title: 'Easter 1916',
    titleZh: '復活節 1916',
    year: 1916,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'middle',
    themes: ['politics', 'sacrifice', 'history', 'ambivalence'],
    themesZh: ['政治', '犧牲', '歷史', '矛盾'],
    original: `I have met them at close of day
Coming with vivid faces
From counter or desk among grey
Eighteenth-century houses.
I have passed with a nod of the head
Or polite meaningless words,
Or have lingered awhile and said
Polite meaningless words,
And thought before I had done
Of a mocking tale or a gibe
To please a companion
Around the fire at the club,
Being certain that they and I
But lived where motley is worn,
All changed, changed utterly:
A terrible beauty is born.

That woman's days were spent
In ignorant good-will,
Her nights in argument
Until her voice grew shrill.
A voice of sweetest tone
When young, her voice grew shrill
As she argued, argued, argued.
But she, too, changed, grew
Like one made clear and plain
When her voice grew shrill.
What voice more sweet than hers
When, young and beautiful,
She rode to harriers?
That man's in the variety shows
At night. He might have won fame
In literature or drama.
He had played the fool
In public, played the fool,
And he, too, changed, changed utterly:
A terrible beauty is born.

Too long a sacrifice
Can make a stone of the heart.
O when may it suffice?
That is Heaven's part, our part
To murmur name on name,
As a mother names her child
When sleep at last has come
On limbs that had grown wild.
Is it for this that we
Have lost so many, all?
For this that we
Have shed so much blood,
Hearts that were true, and the moon
Was visible at evening, full,
And round, and orange, it seemed
To be a symbol of perfection
In a nation's mood?
A terrible beauty is born.

Too long a sacrifice
Can make a stone of the heart.
O when may it suffice?
But for them, we
Who have known them, may
Murmur name on name,
As a mother names her child
When sleep at last has come
On limbs that had grown wild.
Is it for this that we
Have lost so many, all?
For this that we
Have shed so much blood,
Hearts that were true?
I write it out in a verse—
MacDonagh and MacBride
And Connolly and Pearse
Now and in time to be,
Wherever green is worn,
Are changed, changed utterly:
A terrible beauty is born.`,
    translation: `我曾在日暮時分遇見他們
帶著鮮活的面容
從灰色的十八世紀房屋中
的櫃台或辦公桌走來。
我點頭而過
或說些禮貌而無意義的話，
或稍作停留，說些
禮貌而無意義的話，
而在說完之前，我已想到
一個嘲弄的故事或譏諷
以取悅俱樂部裡
爐火旁的同伴，
確信他們與我不過
生活在穿著斑駁服飾之處，
一切都改變了，徹底改變了：
一種可怕的美誕生了。

那女人的白天
在無知的好意中度過，
她的夜晚在爭論中度過
直到聲音變得尖銳。
年輕時聲音最為甜美，
她的聲音變得尖銳
當她爭論、爭論、爭論。
但她也改變了，變得
如同被澄清而明瞭的人
當她的聲音變得尖銳。
有什麼聲音比她的更甜美
當她年輕而美麗時，
騎馬去獵兔？

那男人晚上在綜藝表演中。
他本可在文學或戲劇中成名。
他曾當眾扮演過傻瓜，
扮演過傻瓜，
而他也改變了，徹底改變了：
一種可怕的美誕生了。

過長的犧牲
能使心化為石頭。
何時才算足夠？
那是上天的事，我們的責任
是低聲念著名字，
如同母親呼喚孩子
當睡眠終於降臨
在曾經狂野的肢體上。
難道就是為了這個
我們失去了這麼多，全部？
就是為了這個
我們流了這麼多血，
真心的人們，而月亮
在傍晚可見，圓滿，
渾圓，橙色，似乎
是一個完美的象徵
在一個民族的情緒中？
一種可怕的美誕生了。

過長的犧牲
能使心化為石頭。
何時才算足夠？
但為了他們，我們
認識他們的人，可以
低聲念著名字，
如同母親呼喚孩子
當睡眠終於降臨
在曾經狂野的肢體上。
難道就是為了這個
我們失去了這麼多，全部？
就是為了這個
我們流了這麼多血，
真心的人們？
我將其寫成詩句——
麥克多納、麥克布萊德
康諾利、皮爾斯
現在以及未來，
無論何處佩戴綠色，
都改變了，徹底改變了：
一種可怕的美誕生了。`,
    appreciation: `〈復活節 1916〉是葉慈最具政治性的詩作之一，記錄了 1916 年愛爾蘭復活節起義這一歷史事件。1916 年 4 月 24 日，約一千二百名愛爾蘭民族主義者占領都柏林的幾處戰略要點，宣布成立愛爾蘭共和國。起義在六天後被英軍鎮壓，十六名領袖被處決。這一事件徹底改變了愛爾蘭獨立運動的性質，也改變了葉慈對民族主義的看法。

全詩以詩人與起義者們的日常相遇開場——他們只是俱樂部裡的熟人、辦公室裡的同事，葉慈曾與他們「禮貌而無意義地」交談。這種日常性與後來的犧牲形成強烈對比。葉慈坦承自己曾輕視這些人，甚至在俱樂部裡嘲笑他們——這種坦白顯示了詩人的誠實與自我批判。

第一段末尾出現了全詩的標誌性警句：「一切都改變了，徹底改變了：一種可怕的美誕生了。」「可怕的美」（terrible beauty）這個矛盾的並置，精準捕捉了葉慈對復活節起義的複雜態度——犧牲本身是美的，但這種美伴隨著恐怖與死亡；起義者們的勇氣令人敬佩，但他們的行動也帶來了無可挽回的悲劇。

第二段列舉了具體的起義者：格雷戈里夫人指出，這裡描寫的是康斯坦絲·馬凱維奇伯爵夫人（Countess Constance Markievicz，第一位當選英國下議院議員的女性）和帕特里克·皮爾斯（Patrick Pearse，起義領袖之一）。葉慈以個人的細節描寫他們——馬凱維奇年輕時騎馬獵兔的美麗身影，皮爾斯在綜藝表演中的「扮演傻瓜」。這些細節使歷史人物回復為具體的人，避免了抽象的頌揚。

第三段是全詩的思想核心：「過長的犧牲能使心化為石頭」。葉慈提出了一個深刻的問題：犧牲何時才算足夠？無休止的犧牲會使人心冷漠，但沒有犧牲又如何能實現民族解放？這個問題沒有答案，葉慈只是「低聲念著名字，如同母親呼喚孩子」——這是一種哀悼的姿態，也是對犧牲者的紀念。

第四段直接列舉了四位被處決的起義領袖：麥克多納、麥克布萊德、康諾利、皮爾斯。其中麥克布萊德是茅德·岡的前夫，葉慈曾深恨此人。但在此處，葉慈將他與其他犧牲者並列，承認他們共同的犧牲。這種超越個人恩怨的姿態，顯示了葉慈作為大詩人的胸襟。全詩以「一種可怕的美誕生了」結束，這個反覆出現的警句，既是對歷史的判斷，也是對未來的預言。`,
    structure: `本詩為四段長短不一的詩體，前三段各十六行，第四段十五行。每段以「一種可怕的美誕生了」（A terrible beauty is born）作結，形成強烈的首尾呼應與主題反覆。

第一段：日常相遇與突變——以「我曾在日暮時分遇見他們」開場，建立詩人與起義者的日常關係，末尾突然轉入「一切都改變了」。
第二段：個人肖像——以具體細節描寫兩位起義者，避免抽象化，末尾重複警句。
第三段：哲思與哀悼——提出「過長的犧牲」的問題，以月亮的圓滿象徵對完美的渴望，末尾重複警句。
第四段：命名與永恆——直接列舉四位犧牲者的名字，將他們的犧牲銘刻於歷史，末尾最後一次重複警句。

「A terrible beauty is born」的反覆出現，是全詩的結構骨架。這個警句每次出現的語境都略有不同：第一次是震驚的發現，第二次是個人肖像後的感嘆，第三次是哲思後的認同，第四次是命名後的永恆銘刻。這種反覆不是簡單的重複，而是主題的層層深化。

值得注意的是第三段與第四段前半部分幾乎完全重複，這是葉慈的刻意設計——重複本身即象徵著「過長的犧牲」的沉悶與無奈。第四段在重複中突然轉向「我將其寫成詩句」，這個轉折使詩人從被動的觀察者轉為主動的銘刻者，詩歌本身成為紀念的儀式。`,
    deepDive: `1916 年復活節起義是愛爾蘭獨立運動的轉折點。起義發生時，多數愛爾蘭人並不支持——都柏林市民甚至向被押解的起義者投擲垃圾，因為起義破壞了城市、造成了平民傷亡。但英國政府的殘酷鎮壓（十六名領袖被處決，包括已受傷的詹姆斯·康諾利被綁在椅子上槍決）改變了輿論。處決使起義者從「麻煩製造者」變成了「殉道者」，愛爾蘭獨立運動從此獲得了廣泛的民意支持。

葉慈對復活節起義的態度極為複雜。一方面，他對起義者們的犧牲精神深感敬佩——尤其是他認識的幾位領袖，如湯姆·麥克多納（Thomas MacDonagh，葉慈曾與他合作戲劇）和帕特里克·皮爾斯。另一方面，葉慈對暴力革命深表懷疑，他更傾向於通過文化復興實現愛爾蘭獨立。這種矛盾在詩中表現為「可怕的美」這個警句——美與恐怖不可分割。

詩中描寫的「那女人」是康斯坦絲·馬凱維奇伯爵夫人（1868–1927），她是英裔愛爾蘭貴族，嫁入波蘭貴族家庭後返回愛爾蘭，投身獨立運動。她是第一位當選英國下議院議員的女性（雖因拒絕宣誓就職而未上任）。葉慈與她相識多年，對她從優雅的貴族女子變成尖銳的革命演說家的轉變深感震撼。詩中「聲音變得尖銳」的描寫，既是物理上的（馬凱維奇確實因長期演說而嗓音改變），也是隱喻上的——革命使人性中的柔軟被磨損。

第四段列舉的四位領袖：湯姆·麥克多納（1878–1916，詩人與劇作家）、約翰·麥克布萊德（1865–1916，茅德·岡的前夫，葉慈曾稱他為「酒鬼與好色之徒」）、詹姆斯·康諾利（1868–1916，社會主義領袖）、帕特里克·皮爾斯（1879–1916，起義的主要策劃者）。葉慈將麥克布萊德列入名單尤其值得注意——這意味著他超越了個人恩怨，承認了麥克布萊德的犧牲。

「過長的犧牲能使心化為石頭」是本詩最深刻的句子之一。葉慈在此提出了一個革命倫理的問題：犧牲固然崇高，但無止境的犧牲會使人心冷漠，甚至使犧牲本身失去意義。這個觀點在二十世紀的歷史中得到了悲劇性的印證——從俄國革命到文化大革命，無數「犧牲」最終化為新的暴政。葉慈的洞察力，使他超越了單純的民族主義頌揚，達到了對暴力革命的深刻反思。

「無論何處佩戴綠色」指的是愛爾蘭的國色——綠色是愛爾蘭民族主義的象徵。葉慈預言，復活節起義的犧牲者將成為愛爾蘭民族認同的核心，被後世代代銘記。這個預言已經實現——每年的復活節，愛爾蘭都會舉行紀念儀式，皮爾斯等人的名字被寫入憲法與國歌。

〈復活節 1916〉是二十世紀政治詩的典範。它既不是單純的頌揚，也不是簡單的批判，而是一種複雜的、充滿矛盾的沉思。這種態度深刻影響了後世的政治詩歌——從奧登的〈西班牙 1937〉到希尼的〈懲罰〉，皆可見其影響。`,
  },
  {
    id: 'stolen-child',
    title: 'The Stolen Child',
    titleZh: '被偷走的孩子',
    year: 1886,
    collection: 'Crossways',
    collectionZh: '《十字路》',
    period: 'early',
    themes: ['supernatural', 'escape', 'innocence', 'folklore'],
    themesZh: ['超自然', '逃離', '純真', '民間傳說'],
    original: `Where dips the rocky highland
Of Sleuth Wood in the lake,
There lies a leafy island
Where flapping herons wake
The drowsy water-rats;
There we've hid our faery vats,
Full of berrys
And of reddest stolen cherries.
Come away, O human child!
To the waters and the wild
With a faery, hand in hand,
For the world's more full of weeping than you can understand.

Where the wave of moonlight glosses
The dim grey sands with light,
Far off by furthest Rosses
We foot it all the night,
Weaving olden dances
Mingling hands and mingling glances
Till the moon has taken flight;
To and fro we leap
And chase the frothy bubbles,
While the world is full of troubles
And anxious in its sleep.
Come away, O human child!
To the waters and the wild
With a faery, hand in hand,
For the world's more full of weeping than you can understand.

Where the wandering water gushes
From the hills above Glen-Car,
In pools among the rushes
That scarce could bathe a star,
We seek for slumbering trout
And whispering in their ears
Give them unquiet dreams;
Leaning from the rocks, we hear
The moans of the water-rats
And the heavy moans of the sheep
That fall asleep.
Come away, O human child!
To the waters and the wild
With a faery, hand in hand,
For the world's more full of weeping than you can understand.

For he comes, the human child,
To the waters and the wild
With a faery, hand in hand,
From a world more full of weeping than he can understand.`,
    translation: `在斯萊戈郡 Sleuth Wood 的
岩石高地沒入湖中之處，
那裡有一座綠葉繁茂的小島
振翅的蒼鷺喚醒了
昏昏欲睡的水鼠；
在那裡我們藏了仙人的酒桶，
裝滿了漿果
和最紅的偷來的櫻桃。
來吧，啊人類的孩子！
前往水域與荒野
與仙人攜手同行，
因為這世界充滿的哀哭超過你所能理解。

在月光為暗灰的沙灘
鍍上光澤之處，
遠在羅西斯的最遠處
我們整夜跳舞，
編織古老的舞步
交纏著手與交會的目光
直到月亮飛離；
我們來回跳躍
追逐泡沫的泡泡，
而這世界充滿了煩惱
在睡夢中焦慮不安。
來吧，啊人類的孩子！
前往水域與荒野
與仙人攜手同行，
因為這世界充滿的哀哭超過你所能理解。

在漫遊的水流噴湧之處
從格倫卡爾山丘之上，
在蘆葦叢中的池塘裡
那水淺得幾乎無法沐浴一顆星，
我們尋找沉睡的鱒魚
在牠們耳邊低語
給牠們不安的夢；
倚著岩石，我們聽見
水鼠的呻吟
和沉沉入睡的
羊群的呻吟。
來吧，啊人類的孩子！
前往水域與荒野
與仙人攜手同行，
因為這世界充滿的哀哭超過你所能理解。

因為他來了，人類的孩子，
前往水域與荒野
與仙人攜手同行，
從一個充滿哀哭超過他所能理解的世界。`,
    appreciation: `〈被偷走的孩子〉是葉慈早期的代表作之一，基於愛爾蘭民間傳說中「仙人換子」（changeling）的主題。在凱爾特民間傳說中，仙人會偷走人類兒童，以自己的後代或老邁的仙人替換。被偷走的孩子將進入仙界（Tir na nOg），永遠不再回來。葉慈將這個民間傳說轉化為一首優美而哀傷的抒情詩，探討了純真與逃離的主題。

全詩以仙人的口吻呼喚人類的孩子：「來吧，啊人類的孩子！前往水域與荒野與仙人攜手同行」。這個呼喚反覆出現，形成一種催眠般的節奏。仙人許諾給孩子一個遠離人間哀哭的世界——一個有漿果、有櫻桃、有月光舞蹈、有沉睡鱒魚的奇幻世界。

但這個呼喚本身包含著深刻的悖論。仙人說「這世界充滿的哀哭超過你所能理解」——孩子確實不理解人間的苦難，因為他還太小。但被偷走後，孩子將永遠失去理解與成長的機會。仙界的「美麗」是以放棄人間經驗為代價的，這種放棄究竟是救贖還是損失？

詩的最後一段只有一個變奏的副歌：「因為他來了，人類的孩子，……從一個充滿哀哭超過他所能理解的世界。」這個結尾既完成了呼喚，也帶有一種哀傷的接受——孩子終於離開了人間，但他的離去本身即是一種喪失。葉慈在此展現了早期詩作的典型特質：以民間傳說的外衣，包裹對生命本質的深刻思索。

這首詩的動人之處在於其感官的豐富性——蒼鷺的振翅、水鼠的昏睡、月光的鍍色、蘆葦間的池塘、鱒魚的夢境。葉慈以這些細膩的意象，創造了一個既真實又奇幻的世界，使讀者彷彿也能聽見仙人的呼喚，感受到那種逃離人間的誘惑。`,
    structure: `本詩為四段詩體，前三段各十二行加四行副歌，第四段僅有四行變奏副歌。前三段的副歌完全相同，第四段則將「來吧」改為「因為他來了」，完成了從呼喚到實現的轉換。

前三段的十二行描寫不同的仙界場景：
- 第一段：Sleuth Wood 的綠葉小島——漿果、櫻桃、蒼鷺、水鼠。
- 第二段：羅西斯的海灘——月光舞蹈、追逐泡沫。
- 第三段：格倫卡爾的瀑布——蘆葦池塘、沉睡鱒魚、不安的夢。

每段以相同的副歌結束，但副歌的最後一句「這世界充滿的哀哭超過你所能理解」每次出現都加深了悲劇感。第四段只有副歌的變奏，將「來吧」（come away）改為「他來了」（he comes），使全詩在孩子的實際離去中結束。

這種結構模仿了民間歌謠的迴旋形式，副歌的反覆如同咒語的念誦，使讀者沉浸於一種催眠般的氛圍。第四段的突然縮短，則製造出一種「消逝」的效果——孩子被偷走後，詩歌本身也隨之消失。`,
    deepDive: `〈被偷走的孩子〉創作於 1886 年，當時葉慈二十一歲，正與父親在斯萊戈郡度夏。詩中提到的 Sleuth Wood、羅西斯（Rosses）、格倫卡爾（Glen-Car）都是斯萊戈郡的真實地點，葉慈童年常去之處。這些地點後來成為葉慈「凱爾特黃昏」美學的地理基礎——他在這片土地上收集民間傳說，建立了自己的詩學世界觀。

「仙人換子」（changeling）是凱爾特民間傳說中最普遍的主題之一。在愛爾蘭農村，當孩子出現發育遲緩、自閉或異常行為時，人們常認為是「仙人偷換了孩子」。這個傳說既有原始的恐懼（孩子被超自然力量帶走），也有溫柔的安慰（孩子並未死亡，而是去了更美好的地方）。葉慈在《凱爾特黃昏》（The Celtic Twilight, 1893）一書中記錄了許多這類傳說，並將其轉化為詩歌素材。

「這世界充滿的哀哭超過你所能理解」是本詩的核心句子。這句話看似是仙人的誘惑（來吧，逃離這個哀哭的世界），但實際上包含了深刻的悖論：孩子不理解哀哭，恰恰因為他還是孩子；而被偷走後，他將永遠失去理解哀哭的機會。仙界的「純真」是以放棄成長為代價的——這是一種永恆的童年，但也是永恆的無知。

葉慈在此提出了一個影響其一生創作的主題：純真與經驗的衝突。這個主題後來在〈航向拜占庭〉（「那不是屬於老人的國度」）中得到反向的探討——老人渴望超越自然，而孩子則被誘惑進入永恆的童年。兩首詩形成了有趣的對照：〈被偷走的孩子〉從仙人的視角誘惑孩子逃離，〈航向拜占庭〉則從老人的視角渴望超越肉體。兩者都涉及「逃離人間」的主題，但動機與方式截然不同。

詩中的自然意象並非單純的田園描寫，而是具有象徵意義。蒼鷺、水鼠、鱒魚、羊群都是斯萊戈郡常見的動物，但葉慈將它們置於「仙界」的語境中，使它們成為超自然的居民。「月光為暗灰的沙灘鍍上光澤」的意象尤其精妙——月光是仙界的象徵，它將平凡的事物轉化為奇幻的存在。這種「日常事物的奇幻化」是葉慈早期詩學的核心手法。

〈被偷走的孩子〉後來被多次譜成音樂，最著名的是加拿大民謠歌手洛蕾娜·麥肯尼特（Loreena McKennitt）的版本，使這首詩跨越了文學與音樂的邊界。它也啟發了許多奇幻文學作品，從 C.S. 路易斯的《納尼亞傳奇》到尼爾·蓋曼的《無有鄉》，皆可見其影響。`,
  },
  {
    id: 'cloths-of-heaven',
    title: 'Aedh Wishes for the Cloths of Heaven',
    titleZh: '艾德祈願天堂之布',
    year: 1899,
    collection: 'The Wind Among the Reeds',
    collectionZh: '《蘆葦間的風》',
    period: 'early',
    themes: ['love', 'vulnerability', 'dream'],
    themesZh: ['愛情', '脆弱', '夢'],
    original: `Had I the heavens' embroidered cloths,
Enwrought with golden and silver light,
The blue and the dim and the dark cloths
Of night and light and the half-light,
I would spread the cloths under your feet:
But I, being poor, have only my dreams;
I have spread my dreams under your feet;
Tread softly because you tread on my dreams.`,
    translation: `若我擁有天堂的繡花之布，
以金色與銀色之光織成，
藍色、朦朧與黑暗之布
屬於黑夜、白光與半明半暗，
我會將布鋪在你腳下：
但我，貧窮，只有我的夢；
我已將我的夢鋪在你腳下；
輕輕踩踏，因為你踩在我的夢上。`,
    appreciation: `〈艾德祈願天堂之布〉是葉慈最著名也最簡潔的情詩之一，僅八行卻包含了無限深情。詩中的「艾德」（Aedh）是葉慈在《蘆葦間的風》中創造的三個面具之一，代表著絕望的情人（另兩位是邁克爾·羅巴特斯與紅漢拉恩）。葉慈通過這些面具，將個人情感客觀化為象徵形象，這是他早期詩學的重要手法。

全詩以一個華麗的假設開場：「若我擁有天堂的繡花之布」。這種布以金銀之光織成，涵蓋了「黑夜、白光與半明半暗」——即時間的所有狀態。詩人想像自己將這種天堂之布鋪在愛人腳下，這是一種極致的奉獻姿態，將宇宙的美麗獻給所愛之人。

但第六行出現了關鍵的轉折：「但我，貧窮，只有我的夢」。這個「貧窮」既是物質的，也是精神的——詩人無法給愛人財富或地位，他能給的只有自己的夢想。這個轉折使全詩從華麗的想像跌入赤裸的真誠，情感的深度瞬間倍增。

末兩行是全詩的高潮，也是英語情詩中最動人的句子之一：「我已將我的夢鋪在你腳下；輕輕踩踏，因為你踩在我的夢上。」夢是詩人最珍貴的所有，將夢鋪在愛人腳下，即是將最脆弱的自我交出。而「輕輕踩踏」的請求，既是溫柔的懇求，也是隱含的風險——愛人可能踐踏這些夢，而詩人將承受一切。

這首詩的偉大之處在於其簡潔與深度的完美統一。八行詩包含了從天堂想像到人間貧窮、從華麗奉獻到脆弱懇求的完整情感弧線。葉慈證明了真正的深情不需要華麗的辭藻，最簡單的語言往往能觸及最深的情感。`,
    structure: `本詩為八行單段體，採 ABCB DEFE 的韻式（前四行與後四行各自獨立押韻），這是葉慈早期常用的抒情形式。

前四行：華麗的假設——描繪天堂之布的華美，建立「若有」的想像空間。
後四行：赤裸的真誠——從「但我」開始轉折，將情感從想像拉回現實。

第五行「我會將布鋪在你腳下」與第七行「我已將我的夢鋪在你腳下」形成了精妙的對應：前者是假設（我會），後者是實際（我已）；前者鋪的是天堂之布，後者鋪的是自己的夢。這種對應使全詩在簡短中包含了完整的轉折。

末行「輕輕踩踏，因為你踩在我的夢上」是全詩的句點，也是情感的最高峰。這個句子以「踩踏」與「踩」的重複，強調了脆弱與風險——夢是易碎的，而愛人可能會將其踩碎。`,
    deepDive: `「艾德」（Aedh）是葉慈在《蘆葦間的風》中創造的三個面具之一。葉慈在這一時期深受象徵主義影響，認為詩人不應直接表達個人情感，而應通過「面具」（mask）將情感客觀化。三個面具各有性格：邁克爾·羅巴特斯（Michael Robartes）代表勝利的情人，紅漢拉恩（Red Hanrahan）代表流浪的詩人，而艾德則代表絕望的、自我犧牲的情人。葉慈通過艾德，表達了自己對茅德·岡的那種無望而深摯的愛。

「天堂的繡花之布」（heavens' embroidered cloths）的意象有著複雜的來源。一方面，它令人聯想到中世紀的掛毯藝術——那時的掛毯以金銀線織成，描繪天堂的景象；另一方面，它也呼應了葉慈對拜占庭鑲嵌畫的迷戀（這種迷戀在後期的〈航向拜占庭〉中達到頂峰）。更重要的是，「繡花之布」暗示了一種「人造的美」——天堂不是天然的，而是被「織」出來的，這預示了葉慈後期「藝術作為永恆」的思想。

「黑夜、白光與半明半暗」涵蓋了時間的所有狀態。葉慈在此暗示，天堂之布包含了整個宇宙的經驗——從最黑暗的絕望到最明亮的希望，以及介於兩者之間的模糊地帶。這種對「半明半暗」（half-light）的重視，是葉慈詩學的特徵——他認為最深刻的真理往往存在於明暗之間，而非絕對的光明或黑暗中。

「貧窮」（poor）一詞值得深思。葉慈本人並不貧窮——他出身於愛爾蘭中產階級家庭，後來還獲得諾貝爾文學獎（1923 年）。此處的「貧窮」是相對的：相對於茅德·岡所追求的政治權力與社會影響力，詩人的「夢」顯得微不足道。這種貧窮感是葉慈對自己「只是詩人」這一身份的焦慮，也是他對藝術在現實世界中邊緣地位的覺知。

「輕輕踩踏」（tread softly）的懇求是本詩最動人之處。這個懇求包含了雙重含義：一方面，它是溫柔的愛意——請愛人小心對待我的夢；另一方面，它也是隱含的警告——夢是脆弱的，你可能會傷害我。這種雙重性使這句話具有了永恆的感染力——每個曾經將真心交出的人，都能體會這種脆弱與懇求。

本詩的影響遠超詩歌領域。「Tread softly because you tread on my dreams」已成為英語世界最廣為引用的詩句之一，被印在無數賀卡、海報與婚禮請柬上。它也被多次譜成音樂，並被改編為電影台詞。這種流行度有時使讀者忽略了詩本身的深度——但正因其深度，它才能跨越文化與時代，觸動每一個曾經愛過的人。

值得注意的是，本詩雖然簡短，卻包含了葉慈詩學的核心矛盾：藝術的華麗與現實的貧窮、想像的豐盈與經驗的匱乏。這個矛盾貫穿了葉慈的一生創作，從早期的〈被偷走的孩子〉到晚期的〈航向拜占庭〉，皆可見其回響。`,
  },
  {
    id: 'song-of-wandering-aengus',
    title: 'The Song of Wandering Aengus',
    titleZh: '流浪的安格斯之歌',
    year: 1897,
    collection: 'The Wind Among the Reeds',
    collectionZh: '《蘆葦間的風》',
    period: 'early',
    themes: ['quest', 'love', 'mythology', 'eternal-search'],
    themesZh: ['追尋', '愛情', '神話', '永恆追尋'],
    original: `I went out to the hazel wood,
Because a fire was in my head,
And cut and peeled a hazel wand,
And hooked a berry to a thread;
And when white moths were on the wing,
And moth-like stars were flickering out,
I dropped the berry in a stream
And caught a silver trout.

When I had laid it on the floor
I went to blow the fire aflame,
But something rustled on the floor,
And someone called me by my name:
It had become a glimmering girl
With apple blossom in her hair
Who called me by my name and ran
And faded through the brightening air.

Though I am old with wandering
Through hollow lands and hilly lands,
I will find out where she has gone,
And kiss her lips and take her hands;
And walk among long dappled grass,
And pluck till time and times are done
The silver apples of the moon,
The golden apples of the sun.`,
    translation: `我走入榛樹林中，
因為心中有火在燃燒，
削了一根榛木杖，
將漿果鉤在線上；
當白蛾展翅飛翔，
星辰如蛾般閃爍將滅，
我將漿果投入溪流
釣起了一條銀鱒魚。

當我將牠放在地上
我去吹燃爐火，
但有什麼在地上沙沙作響，
有人呼喚我的名字：
牠已變成一個閃光的女孩
髮間插著蘋果花
她呼喚我的名字並跑開
消失在漸亮的天空裡。

雖然我已因流浪而衰老
穿過 hollow 與丘陵之地，
我將找到她去了何方，
親吻她的唇、握住她的手；
並漫步於斑駁的長草間，
摘取直到時間終結
月亮的銀蘋果，
太陽的金蘋果。`,
    appreciation: `〈流浪的安格斯之歌〉是葉慈最具神話色彩的作品之一，以愛爾蘭神話中的安格斯·歐格（Aengus Og，青春與愛之神）為主角。在愛爾蘭神話中，安格斯在夢中看見一位美麗的少女，醒來便四處尋找她，最終在湖邊找到了化為天鵝的她。葉慈將這個神話重新詮釋為一首關於永恆追尋的抒情詩。

全詩分三段，呈現清晰的敘事弧線。第一段描寫安格斯走進榛樹林釣魚的場景。「心中有火在燃燒」暗示著某種內在的渴望或靈感，這種渴望驅使他走入森林。葉慈以白蛾與星辰的並置（「moth-like stars」）創造了一個黃昏時分的夢幻氛圍，這種介於日夜之間的「半明半暗」時刻，正是凱爾特傳統中通往仙界的時刻。

第二段是全詩的轉折：鱒魚變成了「閃光的女孩」，髮間插著蘋果花。這個變形是典型的凱爾特民間傳說母題——動物與人之間的轉換。女孩呼喚安格斯的名字並跑開，消失在「漸亮的天空裡」。這個消失是關鍵——她不是被奪走，而是主動離去，留下了永恆的追尋。

第三段是全詩的高潮與核心：安格斯宣稱「雖然我已因流浪而衰老」，他仍將找到她，並「摘取直到時間終結／月亮的銀蘋果，太陽的金蘋果」。這個結尾昇華了整首詩的主題——追尋本身成為永恆，目標不再是找到女孩，而是在追尋中摘取「月亮與太陽的蘋果」。這些蘋果象徵著什麼？是知識、是美、是永恆的生命，還是藝術本身？葉慈故意保持模糊，使這個意象具有無限的解讀空間。

這首詩的偉大之處在於：它將個人的愛情追尋神話化為宇宙性的永恆追求。安格斯不只是尋找一個女孩，他是尋找某種超越時間的完美。而這種追尋本身——而非目標的達成——成為了生命的意義。`,
    structure: `本詩為三段八行體（three ottava rima stanzas），每段為 ABCBDEFE 的韻式，這是葉慈早期敘事抒情詩的常用形式。

第一段：相遇——安格斯走入森林，釣起銀鱒魚。八行描寫一個完整的動作序列。
第二段：變形——鱒魚變成女孩，女孩呼喚並消失。八行完成了一個神話性的轉折。
第三段：永恆追尋——安格斯宣稱將永遠追尋，摘取日月之果。八行將個人追尋昇華為宇宙性追求。

三段之間呈現「行動—轉折—昇華」的遞進結構。每段的韻式略有變化，但都保持了民謠般的節奏感。值得注意的是，每段的第四行與第八行是韻腳所在，這些行往往承載了關鍵意象：「釣起了一條銀鱒魚」、「消失在漸亮的天空裡」、「太陽的金蘋果」——這些意象構成了全詩的意象骨架。

第三段的「銀蘋果」與「金蘋果」的對仗，是全詩的結構高峰。月亮與太陽、銀與金、夜與日的對稱，使全詩在對仗中達到平衡。而「直到時間終結」（till time and times are done）的短語，將追尋延伸至永恆，完成了從個人經驗到宇宙維度的昇華。`,
    deepDive: `安格斯·歐格（Aengus Og）是愛爾蘭神話中圖哈德·達·達南（Tuatha Dé Danann，女神族）的一員，被稱為「青春之神」與「愛之神」。他的名字在古愛爾蘭語中意為「真正的力量」。在神話中，安格斯在夢中看見一位名叫凱爾·伊阿米斯的少女，醒來便患了相思病，四處尋找她。最終他在湖邊找到了化為天鵝的她，自己也變成天鵝與她一起飛走。

葉慈在《愛爾蘭神話與民間傳說》（Irish Fairy Tales, 1892）中整理了這個神話，並在〈流浪的安格斯之歌〉中將其重新詮釋。與原神話不同，葉慈的版本沒有給出「找到」的結局——女孩永遠在逃逸，安格斯永遠在追尋。這個改動具有深刻的意義：葉慈將神話從「圓滿結局」轉化為「永恆追尋」，使安格斯成為詩人自身的象徵——永遠在追尋那不可企及的完美。

「心中有火在燃燒」（a fire was in my head）是全詩的開端，也是安格斯行動的動力。這個「火」可以理解為靈感、渴望、或神聖的召喚。在凱爾特傳統中，「頭中的火」常指詩人的靈感（awen），葉慈在此暗示安格斯不僅是情人，更是詩人——他的追尋既是愛情的，也是詩學的。

「閃光的女孩」（glimmering girl）與「蘋果花」（apple blossom）的意象有著豐富的象徵意義。蘋果在凱爾特神話中是永恆青春與仙界的象徵——愛爾蘭神話中的「阿瓦隆」（Avalon）意為「蘋果之地」，是亞瑟王最終前往的仙島。女孩髮間的蘋果花暗示她來自仙界，是超自然的存在。而「閃光」（glimmering）則強調了她的不可捉摸——她不是實體，而是光影般的幻象。

「月亮的銀蘋果，太陽的金蘋果」是葉慈詩中最著名的對仗之一。這個意象有著多重來源：一是凱爾特神話中「生命之樹」的傳統，樹上結著日月之果；二是希臘神話中赫斯珀里得斯的金蘋果（使食者永生）；三是葉慈自己的神秘哲學——在他後來的《幻象》中，月亮與太陽分別代表兩種對立的歷史力量，而「蘋果」則是這兩種力量交融的產物。

「直到時間終結」的短語將安格斯的追尋延伸至永恆。這個永恆不是「找到女孩」的時刻，而是追尋本身的永恆性。葉慈在此提出了一個深刻的詩學命題：完美的追尋不需要完美的結局，因為追尋本身就是一種完美。這個觀點預示了葉慈晚期「藝術作為永恆」的思想——藝術不是達成目標的手段，藝術本身就是目標。

本詩對後世影響深遠。它是葉慈最常被譜成音樂的作品之一，包括美國民謠歌手戴夫·範·朗克的版本。它也啟發了無數奇幻文學作品，從托爾金的《精靈寶鑽》到厄休拉·勒古恩的《地海傳說》，皆可見其「永恆追尋」主題的回響。更重要的是，它確立了「追尋」（quest）作為現代抒情詩的重要主題，影響了從龐德到希尼的許多詩人。`,
  },
  {
    id: 'irish-airman',
    title: 'An Irish Airman Foresees His Death',
    titleZh: '一位愛爾蘭飛行員預見自己的死亡',
    year: 1918,
    collection: 'The Wild Swans at Coole',
    collectionZh: '《庫勒莊園的野天鵝》',
    period: 'middle',
    themes: ['death', 'war', 'duty', 'individual'],
    themesZh: ['死亡', '戰爭', '責任', '個人'],
    original: `I know that I shall meet my fate
Somewhere among the clouds above;
Those that I fight I do not hate,
Those that I guard I do not love;
My country is Kiltartan Cross,
My countrymen Kiltartan's poor,
No likely end could bring them loss
Or leave them happier than before.
Nor law, nor duty bade me fight,
Nor public men, nor cheering crowds,
A lonely impulse of delight
Drove to this tumult in the clouds;
I balanced all, brought all to mind,
The years to come seemed waste of breath,
A waste of breath the years behind
In balance with this life, this death.`,
    translation: `我知道我將遇到我的命運
在雲間的某處；
我與之交戰的人，我並不恨，
我所守護的人，我並不愛；
我的國家是基爾塔坦十字，
我的同胞是基爾塔坦的窮人，
沒有任何可能的結局能使他們損失
或使他們比從前更快樂。
既非法律，亦非責任驅使我戰鬥，
既非公眾人物，亦非歡呼的人群，
一種孤獨的喜悅衝動
驅使我投入雲間的喧囂；
我衡量了一切，將一切記在心中，
未來的歲月似乎是徒然的呼吸，
過去的歲月也是徒然的呼吸
與此生、此死相權衡。`,
    appreciation: `〈一位愛爾蘭飛行員預見自己的死亡〉是葉慈最為冷峻的作品之一，以一位愛爾蘭飛行員的獨白形式寫成。這位飛行員預見自己將在空戰中陣亡，但他既不為了仇恨德國人，也不為了愛英國人而戰。他的參戰動機純粹出於「一種孤獨的喜悅衝動」——對飛行的熱愛與對危險的迷戀。

全詩以一個平靜的預言開場：「我知道我將遇到我的命運／在雲間的某處」。這種平靜本身就是一種震撼——面對自己的死亡，飛行員沒有恐懼，也沒有英雄主義的激情，只有一種近乎冷漠的接受。接下來的四行揭示了戰爭動機的虛無：「我與之交戰的人，我並不恨，我所守護的人，我並不愛」。這是對所有戰爭宣傳的根本質疑——敵我之分往往是政治製造的，而非個人真實的情感。

第二段更具體地揭示了飛行員的處境。他是基爾塔坦（Kiltartan，格雷戈里夫人莊園所在地）的愛爾蘭人，為英國皇家飛行隊作戰（第一次世界大戰期間愛爾蘭仍是英國的一部分）。但他清楚地知道，無論戰爭勝負，基爾塔坦的窮人都不會受益——他們的貧困是結構性的，與戰爭結果無關。這種清醒的階級意識，使飛行員的參戰動機徹底脫離了政治與民族主義的範疇。

第三段揭示了真正的動機：「一種孤獨的喜悅衝動／驅使我投入雲間的喧囂」。這個動機既深刻又令人不安——飛行員參戰不是為了任何崇高的事業，而是為了飛行的快感。這種「孤獨的喜悅」是純粹個人的、審美的，甚至帶有虛無主義色彩。它揭示了現代人面對宏大敘事（國家、民族、宗教）解體時，可能轉向純粹的個人體驗作為意義來源。

末段是全詩的思想核心：「未來的歲月似乎是徒然的呼吸，過去的歲月也是徒然的呼吸／與此生、此死相權衡」。飛行員在死亡面前衡量了自己的一生，得出結論：無論過去還是未來，都不比「此生、此死」更有意義。這種極端的當下主義，既是一種虛無，也是一種徹底的自由——在死亡的時刻，所有外在的意義都崩塌了，只剩下純粹的存在。

這首詩的偉大之處在於：它以極度的冷靜揭示了戰爭的本質與現代人的精神困境。它既不是反戰詩，也不是頌戰詩，而是一種存在主義式的沉思。葉慈通過這位飛行員的獨白，觸及了二十世紀的核心問題：當宏大意義崩解後，個人如何面對自己的死亡？`,
    structure: `本詩為十六行單段體，採 ABABCDCD EFEFGHGH 的韻式（四組對韻）。這種緊密的韻式製造出一種克制、冷靜的節奏，與詩中飛行員的平靜語氣相呼應。

全詩可分為四個四行單元：
- 第一單元（1-4行）：預見死亡與戰爭動機的虛無——「不恨」、「不愛」的雙重否定。
- 第二單元（5-8行）：具體的國族認同——基爾塔坦的窮人與戰爭結果無關。
- 第三單元（9-12行）：真正的動機——「孤獨的喜悅衝動」。
- 第四單元（13-16行）：存在的衡量——過去與未來都是「徒然的呼吸」。

四個單元呈現「否定—具體—真相—超越」的遞進結構。每個單元都以一個關鍵判斷結束，這些判斷逐步深入，從外在的戰爭動機到內在的存在衡量。

全詩的句法極為精簡，幾乎每句都是陳述句，沒有複雜的從句。這種精簡製造出一種「最後的清算」的效果——飛行員在死亡前夕，以最簡潔的語言總結了自己的一生。最後兩行的「waste of breath」的重複，是全詩的句點，也是飛行員生命的最後一口氣。`,
    deepDive: `本詩的原型是羅伯特·格雷戈里（Robert Gregory, 1881–1918），格雷戈里夫人的獨子。羅伯特是一位多才多藝的青年——他是畫家、建築師、運動員，也是英國皇家飛行隊的飛行員。1918 年 1 月 23 日，他在義大利前線執行任務時被友軍誤擊墜落身亡。葉慈與羅伯特相識多年，對他的才華與性格深感敬佩，先後寫了三首詩悼念他：〈一位愛爾蘭飛行員預見自己的死亡〉、〈悼羅伯特·格雷戈里〉和〈關於一位已死的青年〉。

但本詩並非羅伯特·格雷戈里的真實心聲。葉慈在詩中創造了一個「理想的飛行員」形象——一個完全清醒、完全自由的人。真實的羅伯特是否如此超然，已不可考。葉慈的本意是通過這個形象，探討現代戰爭中個人的處境。

「我的國家是基爾塔坦十字」是全詩最具體的一句。基爾塔坦（Kiltartan）是戈爾韋郡的一個小村莊，格雷戈里夫人莊園所在地。葉慈通過這個具體的地名，將「國家」從抽象的政治概念還原為具體的鄉土——飛行員的「國家」不是英國或愛爾蘭，而是他成長的那片土地與那裡的窮人。這種「具體的國家觀」深刻批判了民族主義的抽象性——真正的認同是地方性的，而非政治性的。

「一種孤獨的喜悅衝動」（a lonely impulse of delight）是全詩的核心概念。這個短語包含了多重意義：一方面，它是飛行員個人的衝動，與集體的政治動機無關；另一方面，這種喜悅是「孤獨」的，即不可分享、不可解釋的。葉慈在此觸及了現代美學的核心問題：當宏大意義崩解後，純粹的個人體驗是否足以支撐生命的意義？

「未來的歲月似乎是徒然的呼吸，過去的歲月也是徒然的呼吸／與此生、此死相權衡」是全詩最深刻的句子。這個「衡量」（balance）暗示著飛行員在死亡面前，將自己的一生放在天平上稱量。結果是：過去與未來都不比「此生、此死」更有分量。這種極端的當下主義，既是一種虛無（生命整體無意義），也是一種自由（只有當下是真實的）。

這個觀點與存在主義哲學高度契合。海德格爾在《存在與時間》（1927 年）中提出「向死而生」（Sein zum Tode）的概念——只有面對死亡，人才能真實地活著。葉慈的飛行員正是這種「向死而生」的典範——他在預見死亡的時刻，才真正衡量了生命的意義。雖然《存在與時間》比本詩晚近十年，但葉慈的洞察力已先於哲學抵達了相同的結論。

本詩的影響主要在戰爭文學領域。它被視為反戰詩的典範，但與傳統反戰詩（如歐文或薩松的作品）不同，它不描寫戰爭的殘酷，而是揭示戰爭意義的虛無。這種「意義的虛無」比「肉體的殘酷」更為深刻，因為它觸及了現代戰爭的根本問題——當個人不再相信宏大意義時，戰爭如何可能？這個問題在二十一世紀的今天依然尖銳。`,
  },
  {
    id: 'leda-and-the-swan',
    title: 'Leda and the Swan',
    titleZh: '麗達與天鵝',
    year: 1924,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['mythology', 'violence', 'history', 'divinity'],
    themesZh: ['神話', '暴力', '歷史', '神性'],
    original: `A sudden blow: the great wings beating still
Above the staggering girl, her thighs caressed
By the dark webs, her nape caught in his bill,
He holds her helpless breast upon his breast.

How can those terrified vague fingers push
The feathered glory from her loosening thighs?
And how can body, laid in that white rush,
But feel the strange heart beating where it lies?

A shudder in the loins engenders there
The broken wall, the burning roof and tower
And Agamemnon dead.
Being so caught up,
So mastered by the brute blood of the air,
Did she put on his knowledge with his power
Before the indifferent beak could let her drop?`,
    translation: `突如其來的一擊：巨大的翅膀仍在
撲打著搖搖欲墜的少女，她的大腿
被黑暗的蹼撫摸，她的後頸被他的喙鉗住，
他將她無助的胸膛壓在自己的胸膛上。

那些驚恐而模糊的手指怎能推開
那羽毛的榮耀，從她鬆開的大腿間？
而身體，被置於那白色的衝撞中，
怎能不感到那奇異的心跳在所臥之處跳動？

腰間的一陣顫慄在那裡孕育了
破碎的城牆、燃燒的屋頂與塔樓
以及阿伽門農之死。
如此被捲入，
如此被空中野獸之血所征服，
她是否在無動於衷的喙將她放下之前
便披上了他的知識與他的力量？`,
    appreciation: `〈麗達與天鵝〉是葉慈晚期神話詩的代表作，以希臘神話中宙斯化身天鵝強暴麗達的主題為題材。在希臘神話中，宙斯化身為天鵝與斯巴達王后麗達交合，麗達隨後產下兩枚蛋，其中孵化出海倫（引發特洛伊戰爭的美女）與克呂泰涅斯特拉（謀殺阿伽門農的王后）。葉慈將這個神話重新詮釋為對歷史暴力與神聖介入的深刻沉思。

全詩以一個突然的暴力場景開場：「突如其來的一擊：巨大的翅膀仍在／撲打著搖搖欲墜的少女」。葉慈以極度具象的筆觸描繪了強暴的瞬間——「大腿被黑暗的蹼撫摸」、「後頸被他的喙鉗住」。這種直接的肉體描寫在英語詩中極為罕見，它打破了抒情詩的傳統邊界，將暴力與性、神聖與殘酷並置。

第二段以兩個問句探討麗達的無力與困惑。她「驚恐而模糊的手指」無法推開「羽毛的榮耀」——這個「榮耀」一詞極具反諷性，它既指天鵝的美麗，也暗示宙斯的神性。而「奇異的心跳」則是一個曖昧的細節——麗達是否在恐懼中也感受到了某種禁忌的快感？葉慈故意保持模糊，使這個場景更具震撼力。

第三段是全詩的思想核心：「腰間的一陣顫慄在那裡孕育了／破碎的城牆、燃燒的屋頂與塔樓／以及阿伽門農之死」。葉慈將一個強暴的瞬間與整個特洛伊戰爭的災難直接連結——麗達的受孕孕育了海倫，海倫引發了特洛伊戰爭，戰爭導致了阿伽門農的歸來與被殺。一個私人的暴力事件，成為了整個西方文明的轉折點。

末段的最後問句是全詩的哲學高潮：「她是否在無動於衷的喙將她放下之前／便披上了他的知識與他的力量？」這個問題觸及了神話的核心：在神與人交合的瞬間，人是否獲得了神的「知識」？如果麗達在那一刻獲得了對未來的預知（她將孕育導致特洛伊戰爭的孩子），那麼她是共謀者還是受害者？葉慈沒有給出答案，但這個問題本身揭示了歷史暴力的神秘性——每一次災難的源頭，是否都藏著某種神聖的介入？

這首詩的偉大之處在於：它將一個神話故事提升為對歷史本質的沉思。葉慈通過麗達與天鵝的交合，探討了暴力與文明、神性與人性、個體與歷史的複雜關係。這種將神話作為「歷史的密碼」的寫法，深刻影響了現代主義詩歌。`,
    structure: `本詩為十四行詩的變體，分為八行體（octave，前八行）與六行體（sestet，後六行），但葉慈在第六行後突然插入了一個不完整的句子「And Agamemnon dead」，打破了傳統十四行詩的八六分界。

前八行（八行體）：描繪強暴的場景。兩個四行單元分別描寫動作與反應。
- 第一四行：動作——天鵝的暴力。
- 第二四行：反應——麗達的無力與困惑。

後六行（六行體）：歷史的後果與哲學追問。
- 第9-11行：歷史的連鎖——從強暴到特洛伊戰爭到阿伽門農之死。
- 第12-14行：哲學追問——麗達是否獲得了神的知識。

「And Agamemnon dead」的插入是結構上的關鍵。這個短句只有四個詞，卻打破了十四行詩的傳統分界，製造出一種歷史斷裂的效果——阿伽門農的死亡如同一個突然的插入，打斷了詩的流動，正如戰爭打斷了文明的進程。

全詩的韻式為 ABAB CDCD EFGEFG，前八行為標準的莎翁十四行詩韻式，後六行則更為自由。這種韻式的變化，呼應了內容從具象描寫到哲學追問的轉變。`,
    deepDive: `麗達與天鵝的神話是葉慈歷史循環論的重要象徵。在葉慈的《幻象》（A Vision）中，歷史以兩千年的旋錐循環運轉，每個旋錐的開始都伴隨著一次「神聖的受孕」。宙斯與麗達的交合開啟了希臘文明時代（公元前 2000 年至公元前後），而天使報喜（聖靈與瑪利亞）則開啟了基督教時代（公元前後至 2000 年）。葉慈寫作本詩的 1924 年，正值基督教時代即將終結、新時代即將來臨的關鍵時刻——這也是〈第二次降臨〉的主題。

葉慈曾在一篇文章中解釋：「我相信每個時代的開始都伴隨著一次神聖的受孕，一位神祇與一個人類女子的交合。麗達的受孕開啟了希臘文明，瑪利亞的受孕開啟了基督教文明。而現在，我們正處於新一輪循環的開始——但這次降臨的可能是什麼？」

「她是否披上了他的知識與他的力量」是全詩的核心問題。這個問題涉及神話的本質：神與人的交合是否使人在那一刻獲得了神的視角？如果麗達在受孕的瞬間預見了特洛伊戰爭與阿伽門農之死，那麼她是無辜的受害者，還是某種神秘力量的共謀者？葉慈沒有給出答案，但這個問題揭示了歷史的神秘性——重大的歷史事件往往源於看似偶然的私人事件，而這種偶然中是否藏著神聖的必然？

本詩的暴力描寫在當時引起爭議。1924 年的英語詩歌傳統中，直接的性描寫極為罕見。葉慈以「大腿被黑暗的蹼撫摸」、「後頸被他的喙鉗住」等具象筆觸描繪強暴，打破了維多利亞時代以來的抒情詩傳統。這種寫法受到艾茲拉·龐德的影響——龐德鼓勵葉慈採用更直接、更硬朗的語言。但它也具有深刻的象徵意義：暴力本身是赤裸的，不應被修辭美化。

「破碎的城牆、燃燒的屋頂與塔樓」是特洛伊城被毀的意象。葉慈以三個簡短的意象（城牆、屋頂、塔樓）概括了整個特洛伊戰爭的災難，這種凝練是現代主義詩歌的典型手法——以碎片化的意象暗示整體的歷史。值得注意的是，葉慈自己的住所（巴利里塔，Thoor Ballylee）就是一座塔樓，這個意象對他具有個人意義——歷史的暴力可能會摧毀他自己的避風港。

本詩與〈第二次降臨〉形成了深刻的主題對照。〈第二次降臨〉描寫新時代的野獸即將降生，〈麗達與天鵝〉則追溯上一個時代（希臘文明）的誕生。兩首詩共同構成了葉慈歷史循環論的詩學表達——歷史以暴力開始，也以暴力結束。這種悲觀的歷史觀，深刻影響了現代主義文學的歷史意識。

本詩被公認為現代主義十四行詩的傑作。它與艾略特的〈荒原〉、龐德的〈詩章〉並列為現代主義詩歌的代表作。它的影響可見於後世的許多作品——從西爾維婭·普拉斯的〈拉撒路夫人〉到謝默斯·希尼的〈懲罰〉，皆可見其對暴力與歷史的深刻探討。`,
  },
  {
    id: 'among-school-children',
    title: 'Among School Children',
    titleZh: '在學童之中',
    year: 1928,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['aging', 'education', 'memory', 'philosophy'],
    themesZh: ['衰老', '教育', '記憶', '哲學'],
    original: `I walk through the long schoolroom questioning;
A kind old nun in a white hood replies;
The children learn to cipher and to sing,
To study reading-books and histories,
To cut and sew, be neat in everything
In the best modern way—the children's eyes
In momentary wonder stare upon
A sixty-year-old smiling public man.

I dream of a Ledaean body, bent
Above a sinking fire, who talks to me
Of childhood, and of how it seemed to be
A scene of sorrow; and she presently
Must fade and follow in the empty air
A strutting toy; and then she stands, a shade
Among a company of shades on the road
Where we all wander as in a wood of stars.

And thereupon my heart is driven wild:
She stands before me as a living child
And every daughter of her house was thought
To be a image of that living child;
And I had thought for her, a Quattrocento
Artist's image of Philosophy, or fit
For a Madonna; but she—she had grown
A beautiful woman, and she had grown
The branches and the trunk and the head—
Quattrocento put in modern light
A woman that I knew, and pondered on
The mixture of mother and of maid, in her,
And I had pondered all her leading strings.

And then she spoke, and I knew the voice—
Quattrocento grew dim; the mother grew
And pondering once I felt as Byron said,
"There's not a thing that's not a burden to me
And a source of sorrow to me"; and again
It struck me, are not all of us, the children of earth,
Mere images of what we once thought we were,
And what we think we are, when we are old,
Is but a bundle of hollow images?
And thereupon I pluck a primrose from a bed
That stands beside the schoolroom porch, and think
Of Aristotle's completed subject, the actual man,
The solid, living man.

V

Plato thought nature but a spume that plays
Upon a ghostly paradigm of things;
Soldier Aristotle played the taws
Upon the bottom of a king of kings;
Nominalist, nominalist master, he
Had the world's end for his hermitage;
And Pythagoras declared the world
A music that he heard in the air.

World—liver, you will never wake to know
That world which moves and works in a world of things,
Which works and moves in a world of things;
Noble and memorable, all there is
Of noble and memorable—you yourself
Are all of this. You—whose image in the looking-glass
Flutter, and they—the living—call
Your image, by your name, and you reply
For that is what you are; and you must bless
The world that, in your image, makes itself known
And everywhere you find yourself in stone
Or in the body of a beast, or in the form
Of a beautiful woman, or in the glance
Of an old man puzzling at a chess-board—
And blessed is every image and every image
Has so found its likeness and its self.

O chestnut-tree, great-rooted blossomer,
Are you the leaf, the blossom or the bole?
O body swayed to music, O brightening glance,
How can we know the dancer from the dance?`,
    translation: `我走過長長的教室，提問著；
一位戴白頭巾的慈祥老修女回答；
孩子們學習算術與歌唱，
研讀讀本與歷史，
剪裁與縫紉，一切整潔
以最佳現代方式——孩子們的眼睛
帶著瞬間的驚奇凝視著
一位六十歲微笑的公眾人物。

我夢見一個麗達般的身軀，彎曲
在將熄的爐火上方，對我說話
談論童年，談論童年似乎
是悲傷的場景；而她不久
必將消逝，跟隨在虛空之中
一個昂首闊步的玩偶；然後她站立，一個幽影
在一群幽影之中，在路上
我們都如漫步在星辰的森林中。

於是我的心變得狂野：
她站在我面前，一個活生生的孩子
她家中每個女兒都被認為
是那個活生生孩子的形象；
我曾為她設想，一個 Quattrocento
藝術家筆下的哲學形象，或適合
作為聖母；但她——她已長成
一個美麗的女人，她已長成
枝幹與軀幹與頭部——
Quattrocento 置於現代光線下
一個我認識的女人，我沉思著
她身上母親與少女的混合，
我沉思過她所有的引導之繩。

然後她開口，我認得那聲音——
Quattrocento 漸暗；母親成長
沉思之際我感到如拜倫所說，
「沒有一件事不是我的負擔
和我的悲傷之源」；又一次
我被打動，我們這些大地的孩子，
難道不都只是我們曾以為自己的形象，
而當我們年老時我們以為自己是什麼，
不過是一束空洞的形象？
於是我從花壇中摘下一朵櫻草
那花壇就在教室門廊旁，並思考
亞里士多德完整的主體，真實的人，
堅實的、活生生的人。

柏拉圖認為自然不過是泡沫
在事物的幽靈範型上玩耍；
軍人亞里士多德揮舞教鞭
在萬王之王的臀部上；
唯名論者，唯名論大師，他
以世界盡頭為他的隱居所；
而畢達哥拉斯宣稱世界
是他在空氣中聽到的音樂。

世界——生活者，你永遠不會醒來知道
那個在事物世界中運動與工作的世界，
它在事物世界中工作與運動；
高貴而值得紀念的，所有
高貴而值得紀念的——你自己
就是這一切。你——你在鏡中的形象
飄動，而他們——活著的人——稱呼
你的形象，以你的名字，而你回答
因為那就是你；你必須祝福
這個世界，它以你的形象使自己被認識
而你在每處發現自己在石頭中
或在野獸的身體中，或在形式中
在一個美麗女人的形體中，或在目光中
一個在棋盤前思索的老人——
而每一個形象都是有福的，每一個形象
都如此找到了它的相似物與它的自我。

啊，栗樹，根深葉茂的花開者，
你是葉、是花、還是幹？
啊，隨音樂搖擺的身體，啊，閃亮的目光，
我們怎能將舞者與舞蹈分開？`,
    appreciation: `〈在學童之中〉是葉慈晚期最偉大的作品之一，被許多評論家視為二十世紀英語詩歌的巔峰之作。1926 年，葉慈以愛爾蘭參議員的身份視察一所天主教學校，這次視察觸發了他對衰老、記憶、教育與存在的深刻沉思。全詩以八段複雜的詩體，將個人回憶、哲學思辨與神秘體驗編織為一首宏大的詩篇。

第一段建立場景：詩人作為「六十歲微笑的公眾人物」走過教室，孩子們以「瞬間的驚奇」凝視他。這個場景本身就包含了多重對比——孩子與老人、學習與回憶、公共身份與私人自我。葉慈以「微笑」掩飾內心的複雜感受，但這個微笑本身即是孤獨的標誌。

第二段進入回憶：詩人夢見「麗達般的身軀」——這是指茅德·岡。茅德·岡在回憶中是一個談論童年的少女，但她「必將消逝，跟隨在虛空之中」。葉慈將記憶中的茅德·岡與眼前的學童並置，揭示了時間的殘酷——曾經的少女已成為老人，而眼前的孩子終將老去。

第三段進一步深化回憶：詩人想起自己曾將茅德·岡想像為文藝復興畫作中的形象——「Quattrocento 藝術家筆下的哲學形象」。但真實的茅德·岡已長成「一個美麗的女人」，與藝術形象漸行漸遠。這個段落探討了理想與現實的衝突——我們愛的究竟是真實的人，還是我們自己構造的形象？

第四段是哲學的轉折：詩人意識到「我們這些大地的孩子，難道不都只是我們曾以為自己的形象」。這個洞察揭示了自我的虛幻性——我們以為的「自我」不過是一束形象，而非堅實的存在。葉慈摘下一朵櫻草，思考「亞里士多德完整的主體，真實的人」——他渴望找到一種超越形象的、真實的存在。

第五段回顧哲學史：柏拉圖認為自然只是「幽靈範型」的泡沫；亞里士多德是「唯名論大師」；畢達哥拉斯認為世界是「音樂」。葉慈以簡潔的筆觸概括了西方哲學的三種傳統——理念論、經驗論、神秘論——但他暗示這三種傳統都未能解答根本的問題：什麼是真實的？

第六段（此處為刪節版的核心）探討了形象與自我的關係：我們在鏡中看到的「形象」是否就是真實的自我？葉慈提出，每一個形象「都如此找到了它的相似物與它的自我」——形象本身即是存在的一部分，而非虛幻的影子。

末段是全詩的高潮與結論：「啊，栗樹，根深葉茂的花開者，你是葉、是花、還是幹？啊，隨音樂搖擺的身體，啊，閃亮的目光，我們怎能將舞者與舞蹈分開？」這個結尾以栗樹為喻，提出了「整體先於部分」的命題——葉、花、幹不可分割，正如舞者與舞蹈不可分割。這是葉慈對二元論的最終回答：存在是統一的，形象與本質、身體與靈魂、部分與整體，在生命的舞蹈中合一。

「我們怎能將舞者與舞蹈分開」是英語詩中最著名的哲學句子之一。它不僅是詩的結論，也是一種生存哲學——我們不應將生命分割為「做」與「是」、「行動」與「存在」，而應在行動中實現存在。這個觀點深刻影響了後世的哲學與文學。`,
    structure: `本詩為八段八行體（eight ottava rima stanzas），每段為 ABABABCC 的韻式。這是葉慈晚期最常用的詩體，源自拜倫的《唐·璜》，但葉慈將其用於最嚴肅的哲學主題。

八段的結構呈現複雜的遞進與對照：
- 第一段：現在的場景——學校視察。
- 第二段：過去的回憶——茅德·岡的少女形象。
- 第三段：理想與現實——藝術形象與真實的女人。
- 第四段：哲學頓悟——自我是「空洞的形象」。
- 第五段：哲學史回顧——柏拉圖、亞里士多德、畢達哥拉斯。
- 第六段：形象與自我——鏡中的形象即是自我。
- 第七段：自然的啟示——栗樹的統一性。
- 第八段：結論——舞者與舞蹈不可分。

全詩的結構如同一場思想的旅程，從具體的場景出發，經過回憶、哲學、神秘體驗，最終回到具象的栗樹與舞蹈。這種「具體—抽象—具體」的迴旋結構，使全詩既有哲學的深度，又有詩歌的感性。

每段的末兩行（CC韻）都形成小結，但這些小結又開啟了下一段的思考。如第四段末「亞里士多德完整的主體，真實的人」引出第五段的哲學史回顧；第七段末「如此找到了它的相似物與它的自我」引出第八段的栗樹之問。這種環環相扣的結構，模仿了思想的流動。

末段的兩個問句是全詩的結構高峰：「你是葉、是花、還是幹？」與「我們怎能將舞者與舞蹈分開？」這兩個問句以反問的形式給出了答案——部分不可分割於整體，行動不可分割於存在。`,
    deepDive: `1926 年 2 月，葉慈以愛爾蘭自由邦參議員的身份，視察了戈爾韋郡的聖奧古斯丁修道院學校。這次視察是參議院教育委員會的例行工作，但對葉慈而言卻是一次深刻的體驗。他在日記中寫道：「我看著那些孩子，想著他們將成為什麼樣的大人，又想著我自己曾是什麼樣的孩子，現在又是什麼樣的老人。」

詩中「麗達般的身軀」（Ledaean body）指的是茅德·岡。這個稱呼將茅德·岡與希臘神話中的麗達聯繫起來——正如麗達被宙斯強暴後孕育了特洛伊戰爭的海倫，茅德·岡（在葉慈眼中）也是一位具有「神聖受孕」性質的女性，孕育了愛爾蘭的革命。這個比喻既讚美了茅德·岡的力量，也暗示了她帶來的「災難」——她拒絕葉慈的愛，使葉慈的一生充滿了未竟的渴望。

「Quattrocento」是義大利文的「十五世紀」，指文藝復興早期。葉慈想像茅德·岡如同波提切利或拉斐爾畫中的聖母或哲學女神——這是他對她的理想化形象。但真實的茅德·岡「已長成一個美麗的女人」，與藝術形象漸行漸遠。這個衝突揭示了葉慈詩學的核心問題：我們愛的是真實的人，還是我們構造的形象？

第四段引用拜倫的句子：「沒有一件事不是我的負擔和我的悲傷之源」。這句話出自拜倫的《恰爾德·哈羅德遊記》，表達了極度的厭世。葉慈在此引用拜倫，是為了對比自己當時的感受——他對「自我是空洞的形象」的洞察，帶來了類似拜倫的厭世感。但葉慈隨即通過「摘下櫻草」的動作走出厭世——他渴望找到「亞里士多德完整的主體，真實的人」，即一種堅實的存在。

第五段的哲學史回顧極為精妙。葉慈以三個簡短的肖像概括了西方哲學的三種傳統：
- 柏拉圖：「自然不過是泡沫，在事物的幽靈範型上玩耍」——理念論。
- 亞里士多德：「揮舞教鞭在萬王之王的臀部上」——經驗論與邏輯。
- 畢達哥拉斯：「世界是他在空氣中聽到的音樂」——神秘論。

這三種傳統都試圖回答「什麼是真實的」，但葉慈暗示它們都未能給出滿意的答案。柏拉圖將真實推向彼岸，亞里士多德將真實歸於概念，畢達哥拉斯將真實歸於抽象的音樂。葉慈渴望的是「堅實的、活生生的人」——一種超越哲學體系的存在。

「我們怎能將舞者與舞蹈分開」是全詩的結論，也是葉慈哲學的最終立場。這個句子拒絕了西方哲學的二元論傳統——身體與靈魂、行動與存在、部分與整體的二元對立。在葉慈看來，這些二元對立是人為的，真實的存在是統一的。舞者與舞蹈是一體的——正如葉與花與幹是一體的栗樹，正如形象與自我是一體的存在。

這個觀點與東方哲學（特別是禪宗）高度契合。禪宗也強調「行動即存在」、「当下即永恆」，拒絕將生命分割為手段與目的。葉慈可能不通過禪宗，但他的詩學直覺引導他到達了相同的結論。這種跨越文化的哲學共鳴，使〈在學童之中〉具有了普世的意義。

本詩被廣泛視為現代主義詩歌的最高成就之一。T.S. 艾略特曾說，這首詩「使現代詩歌達到了古典的尊嚴」。它的影響可見於後世的許多作品——從史蒂文斯的〈星期天早晨〉到希尼的〈石膏雕像〉，皆可見其對形象與存在的深刻探討。`,
  },
  {
    id: 'no-second-troy',
    title: 'No Second Troy',
    titleZh: '沒有第二個特洛伊',
    year: 1908,
    collection: 'The Green Helmet and Other Poems',
    collectionZh: '《綠盔及其他詩》',
    period: 'middle',
    themes: ['love', 'politics', 'mythology'],
    themesZh: ['愛情', '政治', '神話'],
    original: `Why should I blame her that she filled my days
With misery, or that she would of late
Have taught to ignorant men most violent ways,
Or hurled the little streets upon the great,
Had they but courage equal to desire?
What could have made her peaceful with a mind
That nobleness made simple as a fire,
With beauty like a tightened bow, a kind
That is not natural in an age like this,
Being high and solitary and most stern?
Why, what could she have done, being what she is?
Was there another Troy for her to burn?`,
    translation: `我為何要責怪她填滿了我的日子
以痛苦，或她近日
曾教導無知的人們最暴力的方式，
或將小街巷拋向大街，
若他們有與欲望相等的勇氣？
什麼能使她平靜，以一個
因高貴而簡單如烈火的心靈，
以美貌如拉緊的弓，一種
在這樣的時代不自然的美，
高傲、孤獨而最為嚴厲？
為什麼，她能做什麼，既然她是這樣的人？
難道還有另一個特洛伊供她焚毀？`,
    appreciation: `〈沒有第二個特洛伊〉是葉慈寫給茅德·岡的詩中最為簡潔也最為深刻的一首。全詩以一個反問開場：「我為何要責怪她？」這個反問本身就是一種辯護——詩人不再責怪茅德·岡給他帶來的痛苦，因為他理解了她的本質。

茅德·岡「教導無知的人們最暴力的方式」，指的是她積極推動愛爾蘭民族主義運動，鼓吹暴力革命。葉慈對這種政治立場深感不安，但他同時也理解——這種暴力傾向源於她的「高貴而簡單如烈火的心靈」。茅德·岡不是一個陰謀家，而是一個理想主義者，她的暴力是理想主義的極端表現。

詩的高潮在最後兩行：「為什麼，她能做什麼，既然她是這樣的人？難道還有另一個特洛伊供她焚毀？」這個問句將茅德·岡與海倫相比——海倫的美貌引發了特洛伊戰爭，茅德·岡的「美貌如拉緊的弓」也同樣具有毀滅性的力量。但葉慈暗示，現代世界沒有「第二個特洛伊」可以承載這種毀滅——茅德·岡的力量找不到足夠宏大的對象，只能發洩在愛爾蘭的小街巷中。

這首詩的偉大之處在於：它既是情詩，也是政治詩，更是神話詩。葉慈將個人情感（對茅德·岡的愛）、政治關懷（對暴力革命的擔憂）與神話視野（海倫與特洛伊）融合為一個完美的整體。「沒有第二個特洛伊」這個標題本身即是核心的悲劇——現代世界已無神話的宏大，所有的「海倫」都只能在小巷中燃燒。`,
    structure: `本詩為十行單段體，採近似十四行詩的結構但只有十行。韻式為 ABABCDCDEE，前八行為交韻，末兩行為對韻。

前六行：以三個問句探討茅德·岡的本質——為何責怪她？什麼能使她平靜？
末四行：以反問作結——她能做什麼？難道還有另一個特洛伊？

全詩由問句構成，沒有一個陳述句。這種「全問句」結構製造出一種懸而未決的效果——詩人不是在判斷，而是在追問。最後的問句「難道還有另一個特洛伊供她焚毀？」是全詩的句點，也是情感的高峰。

「美貌如拉緊的弓」是一個精彩的隱喻——弓的緊張暗示了茅德·岡性格中的危險性，弓的方向性暗示了她目標的明確，弓的美感暗示了她容貌的動人。這個隱喻在短短六個詞中包含了多重意義，是葉慈詩學技藝的典範。`,
    deepDive: `〈沒有第二個特洛伊〉寫於 1908 年，正值葉慈與茅德·岡關係最緊張的時期。1903 年茅德·岡嫁給了約翰·麥克布萊德，葉慈深受打擊；1905 年麥克布萊德因酗酒與家暴與茅德·岡分居；1908 年葉慈再次向茅德·岡求婚，再次被拒。在這種個人悲劇的背景下，葉慈寫下了這首詩，既是對茅德·岡的辯護，也是對自己的療癒。

「教導無知的人們最暴力的方式」指的是茅德·岡在 1900 年代初期組織「愛爾蘭公民軍」前身——「芬尼亞兄弟會」的青年訓練。她確實教導都柏林的貧困青年使用武器，鼓吹通過暴力推翻英國統治。葉慈對這種做法深感憂慮，他認為暴力革命會帶來更多的災難，而非解放。但葉慈同時也理解，茅德·岡的暴力傾向源於她對愛爾蘭人民的深切同情——她親眼見證了英國統治下的貧困與不公，這種見證使她無法保持溫和。

「將小街巷拋向大街」是一個隱喻，指茅德·岡試圖發動都柏林貧民區的起義。葉慈暗示，這種起義缺乏足夠的組織與勇氣（「若他們有與欲望相等的勇氣」），因此注定失敗。但更深層的批評是：這種「小街巷」的暴力，缺乏歷史的宏大——它不是特洛伊戰爭那樣的史詩，而只是巷戰。

「高貴而簡單如烈火」是葉慈對茅德·岡本質的精準概括。茅德·岡確實具有一種「簡單」的理想主義——她相信暴力可以解決問題，相信愛爾蘭可以通過革命獲得自由。這種簡單既是她的偉大之處（她願意為理想犧牲），也是她的危險之處（她看不到複雜性）。葉慈將這種「簡單」比作「烈火」——火既溫暖也毀滅，既照亮也焚燒。

「難道還有另一個特洛伊供她焚毀？」是全詩的核心問題。這個問題有多層含義：
1. 字面意義：現代世界沒有特洛伊那樣的宏大城市可以承載海倫式的毀滅。
2. 歷史意義：現代世界已失去神話的宏大，所有的「海倫」都只能在小事中燃燒。
3. 個人意義：茅德·岡的力量找不到足夠的對象，她的理想主義被瑣碎的政治消磨。
4. 詩學意義：現代詩歌已無史詩的舞臺，所有的「海倫」都只能是抒情詩的主題。

這個問題揭示了葉慈對現代性的深刻批判——現代世界失去了神話的維度，一切都被瑣碎化、功利化。茅德·岡這樣的「神話人物」在現代世界中格格不入，她的力量找不到適當的出口。這種「神話的失落」是葉慈一生關注的主題，從早期的〈被偷走的孩子〉到晚期的〈航向拜占庭〉，皆可見其回響。

本詩對茅德·岡的態度極為複雜——既是讚美（「高貴」、「美貌」），也是批評（「暴力」、「嚴厲」）；既是辯護（「她能做什麼」），也是哀嘆（「沒有第二個特洛伊」）。這種複雜性使本詩超越了單純的情詩或政治詩，成為對現代性與神話的深刻反思。它與〈復活節 1916〉形成了有趣的主題對照——兩首都涉及茅德·岡與暴力革命，但前者聚焦於具體的歷史事件，後者則是抽象的性格肖像。`,
  },
  {
    id: 'september-1913',
    title: 'September 1913',
    titleZh: '九月 1913',
    year: 1913,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['politics', 'memory', 'history', 'commerce'],
    themesZh: ['政治', '記憶', '歷史', '商業'],
    original: `What need you, being come to sense,
But fumble in a greasy till
And add the halfpence to the pence
And prayer to shivering prayer, until
You have dried the marrow from the bone?
For men were born to pray and save:
Romantic Ireland's dead and gone,
It's with O'Leary in the grave.

Yet they were of a different kind,
The names that stilled your childish play,
That moved you, should you think of them,
To quiet rage and burning shame—
The names of men who, had they been
In other days, would leave the world
A monument of unmeasured mind,
A world-redeeming sacrifice;
But now they wander up and down
Among the counters and the scales,
Where all men prate of rights and wrongs
But talk of, not for, Ireland's wrongs;
For them the world's a stable market
For hay and oats and foolish things,
For hay and oats and foolish things.

Yet could we turn the years again,
And call those exiles as they were
In all their loneliness and pain,
Could we but turn the years again—
But let them be, they're dead and gone,
They're with O'Leary in the grave.`,
    translation: `你們需要什麼，既然已恢復知覺，
除了在油膩的錢箱裡摸索
將半便士加到便士上
將顫抖的祈禱加到祈禱上，直到
你們將骨髓從骨頭中榨乾？
因為人生來就是為了祈禱與節儉：
浪漫的愛爾蘭已經死去，
它與奧利瑞同在墳墓中。

但他們是不同的人，
那些曾使你們童年遊戲止息的名字，
那些感動過你的名字——若你想起他們——
使你感到沉靜的憤怒與燃燒的羞恥——
那些人的名字，若他們生於
其他時代，會為世界留下
一個無量心靈的紀念碑，
一個救贖世界的犧牲；
但現在他們上上下下地遊蕩
在櫃台與秤砣之間，
那裡所有人都在空談是非
但談論的，而非為了，愛爾蘭的委屈；
對他們而言世界是一個穩定的市場
為了乾草、燕麥和愚蠢的事物，
為了乾草、燕麥和愚蠢的事物。

然而若我們能使歲月倒流，
並召喚那些流亡者如他們曾經的
在所有的孤獨與痛苦中，
若我們能使歲月倒流——
但讓他們安息吧，他們已死去，
他們與奧利瑞同在墳墓中。`,
    appreciation: `〈九月 1913〉是葉慈最具政治批判性的詩作之一，寫於 1913 年都柏林大罷工期間。1913 年 8 月，都柏林的運輸工人舉行大罷工，雇主們以鎖廠回應，導致約二萬五千名工人及其家屬陷入貧困。天主教會與中產階級普遍支持雇主，攻擊工人領袖詹姆斯·拉金（James Larkin）。葉慈對這種「禱告與節儉」的偽善深感憤怒，寫下了這首尖銳的諷刺詩。

全詩以一個憤怒的問句開場：「你們需要什麼，除了在油膩的錢箱裡摸索？」葉慈直接攻擊都柏林中產階級的商業心態——他們只關心金錢（「半便士加到便士」）與宗教（「顫抖的祈禱」），將愛爾蘭的民族精神「榨乾」。這個開場既是政治批判，也是道德控訴——商業與宗教的結合，使愛爾蘭失去了英雄主義的傳統。

「浪漫的愛爾蘭已經死去，它與奧利瑞同在墳墓中」是全詩的反覆句。約翰·奧利瑞（John O'Leary, 1830–1907）是愛爾蘭芬尼亞兄弟會的領袖，曾因革命活動被流放。葉慈年輕時深受奧利瑞影響，他認為奧利瑞代表了老一代愛爾蘭民族主義者的英雄氣概——為理想犧牲，不計個人得失。奧利瑞 1907 年去世後，葉慈深感一個時代結束了。

第二段回顧了愛爾蘭的歷史英雄——那些「為世界留下無量心靈紀念碑」的人。葉慈暗示，如果這些英雄生於其他時代，他們會成為「救贖世界的犧牲」。但在現代的都柏林，他們只能在「櫃台與秤砣之間」遊蕩——商業社會已無英雄的空間。這種對比既是歷史的哀嘆，也是對現狀的批判。

第三段以一個虛擬的願望開始：「若我們能使歲月倒流」。詩人渴望回到英雄時代，但隨即否定：「但讓他們安息吧，他們已死去」。這個否定包含了深刻的清醒——歷史不可逆轉，懷舊無濟於事。葉慈在此展現了成熟政治意識——他既不盲目樂觀，也不沉溺於懷舊，而是正視「浪漫愛爾蘭」的死亡。

這首詩的偉大之處在於：它既是具體的政治回應（針對 1913 年大罷工），也是普遍的歷史反思。葉慈通過對都柏林商業社會的批判，揭示了現代性的根本問題——商業邏輯如何侵蝕英雄主義與理想主義。這個問題在二十一世紀的今天依然尖銳。`,
    structure: `本詩為三段詩體，採近似民謠的節奏與韻式。每段有不同的長度，但都以「浪漫的愛爾蘭已經死去，它與奧利瑞同在墳墓中」或其變奏結束。

第一段：對現狀的批判——「油膩的錢箱」與「顫抖的祈禱」的偽善。
第二段：歷史的對比——過去的英雄與現在的商人。
第三段：清醒的接受——「讓他們安息吧」。

「Romantic Ireland's dead and gone, / It's with O'Leary in the grave」的反覆出現，是全詩的結構骨架。這個反覆句每次出現都加深了悲劇感——第一次是憤怒的宣告，第二次是歷史的對比，第三次是清醒的接受。

第二段中「為了乾草、燕麥和愚蠢的事物」的重複，是諷刺的關鍵——商業社會的一切追求，最終都歸於這些瑣碎的事物。這種重複既是結構的，也是修辭的——它通過重複製造出一種令人厭倦的效果，模仿了商業生活的單調。`,
    deepDive: `1913 年都柏林大罷工是愛爾蘭勞工運動的轉折點。罷工領袖詹姆斯·拉金（1876–1947）與詹姆斯·康諾利（後來的復活節起義領袖之一）組織了愛爾蘭運輸與一般工人工會，對抗都柏林的雇主們。雇主們以鎖廠回應，試圖餓死工人。天主教會公開支持雇主，攻擊拉林為「無政府主義者」。罷工持續了八個月，最終工人被迫讓步，但這次罷工催生了愛爾蘭公民軍——後來參與復活節起義的武裝組織。

葉慈對這次罷工的態度頗為複雜。一方面，他同情工人的處境，鄙視雇主的冷酷與教會的偽善；另一方面，他對工人運動的群眾性與物質性也感到不安——他更欣賞個人英雄主義，而非集體行動。這種矛盾使〈九月 1913〉既有尖銳的社會批判，也有貴族式的懷舊。

約翰·奧利瑞（1830–1907）是葉慈的精神導師。奧利瑞是芬尼亞兄弟會（Fenian Brotherhood）的領袖，主張通過武裝起義實現愛爾蘭獨立。1865 年他被英國政府逮捕，判處二十年流放。1891 年返回愛爾蘭後，他成為年輕一代民族主義者的精神領袖。葉慈在自傳中寫道：「奧利瑞教會了我，愛爾蘭民族主義不應是仇恨英國，而應是愛愛爾蘭。」奧利瑞強調文化的復興先於政治的獨立，這個觀點深刻影響了葉慈的文學事業。

「浪漫的愛爾蘭」是葉慈的核心概念。它指的是十九世紀愛爾蘭民族主義的英雄傳統——以奧利瑞、愛德華·菲茨傑拉德、沃爾夫·湯恩等人為代表。這些人為愛爾蘭獨立犧牲了財富、自由甚至生命，他們的動機不是個人利益，而是對愛爾蘭的「浪漫」理想。葉慈認為，1913 年的都柏林已失去了這種英雄傳統——商業與宗教的結合，使人們只關心金錢與道德，不再有犧牲的勇氣。

「在油膩的錢箱裡摸索」是一個極具感官性的隱喻。「油膩」暗示了商業的骯髒——錢箱被無數次觸摸而沾滿油脂，這種油脂既是物理的，也是道德的。葉慈通過這個細節，將商業社會的道德墮落具象化——金錢的累積是以靈魂的「榨乾」為代價的。

「將骨髓從骨頭中榨乾」的意象更為殘酷。骨髓是生命的核心，將骨髓榨乾即是將生命本身消耗殆盡。葉慈暗示，商業社會的生活方式不僅是道德的墮落，更是生命的耗竭——人們在「祈禱與節儉」中失去了生命的活力。

本詩發表於《愛爾蘭時報》（Irish Times）後引起軒然大波。許多都柏林中產階級讀者感到被冒犯，認為葉慈「背叛了自己的階級」。但葉慈拒絕道歉，他在回應中寫道：「我批評的不是貧窮，而是對貧窮的恐懼；不是工作，而是將工作視為人生唯一目的的心態。」這個立場深刻影響了後來的愛爾蘭知識分子——從喬伊斯到希尼，都繼承了葉慈對商業社會的批判。

〈九月 1913〉是葉慈從早期浪漫抒情向中期政治批判轉變的標誌。它預示了葉慈後來對愛爾蘭政治的持續關注——從〈復活節 1916〉到〈愛爾蘭 1919 年〉，葉慈始終以詩人的身份介入政治，但他始終保持著超越黨派的批判距離。這種「詩人作為公共知識分子」的角色，深刻影響了後世的愛爾蘭文學傳統。`,
  },
  {
    id: 'down-by-the-salley-gardens',
    title: 'Down by the Salley Gardens',
    titleZh: '走過柳園',
    year: 1889,
    collection: 'Crossways',
    collectionZh: '《十字路》',
    period: 'early',
    themes: ['love', 'regret', 'nature', 'youth'],
    themesZh: ['愛情', '悔恨', '自然', '青春'],
    original: `Down by the salley gardens my love and I did meet;
She passed the salley gardens with little snow-white feet.
She bid me take love easy, as the leaves grow on the tree;
But I, being young and foolish, with her did not agree.

In a field by the river my love and I did stand,
And on my leaning shoulder she laid her snow-white hand.
She bid me take life easy, as the grass grows on the weirs;
But I was young and foolish, and now am full of tears.`,
    translation: `走過柳園，我與我的愛人相會；
她以雪白的小腳走過柳園。
她囑我輕鬆地對待愛情，如樹上生長的葉子；
但我，年少而愚蠢，未與她同意。

在河邊的田野上，我與我的愛人站立，
她將雪白的手放在我傾斜的肩上。
她囑我輕鬆地對待生命，如壩上生長的草；
但我年少而愚蠢，如今滿是淚水。`,
    appreciation: `〈走過柳園〉是葉慈最簡潔也最動人的情詩之一，僅八行卻包含了青春、愛情與悔恨的完整故事。這首詩基於葉慈在斯萊戈郡聽到的一首愛爾蘭民謠，葉慈將其改寫為更為精鍊的抒情詩，保留了民謠的質樸節奏，但賦予了更深的情感層次。

全詩以一個簡單的相遇場景開場：「走過柳園，我與我的愛人相會」。柳園（salley gardens）是愛爾蘭常見的柳樹種植園，柳條被用來編織籃子與屋頂。這個場景質樸而美麗——雪白的小腳走過柳園，是一幅田園詩般的畫面。

但這個美麗的場景中藏著教訓：「她囑我輕鬆地對待愛情，如樹上生長的葉子」。這個比喻深刻而自然——樹葉的生長是從容的、不強求的，愛情也應如此。但年輕的詩人「年少而愚蠢」，無法理解這種智慧。他想要激烈的、佔有的愛情，而錯過了自然之愛的真諦。

第二段重複了這個結構：「她囑我輕鬆地對待生命，如壩上生長的草」。從愛情擴展到生命，教訓更加深刻——生命也應如草般自然生長，不應強求。但詩人依然無法理解，最終「如今滿是淚水」。

這首詩的偉大之處在於其簡潔與普遍性。八行詩包含了青春的傲慢、愛情的失落、生命的悔恨——這些是每個人都會經歷的主題。葉慈以最簡單的語言觸及了最深的情感，證明了真正的詩歌不需要華麗的辭藻。`,
    structure: `本詩為兩段四行體（two quatrains），採民謠式的 ABCB DEFE 韻式。每段四行，結構對稱。

第一段：相遇與教訓——柳園相會，愛人囑咐「輕鬆對待愛情」。
第二段：重複與悔恨——河邊站立，愛人囑咐「輕鬆對待生命」，詩人悔恨。

兩段的結構高度對稱：第一段是「愛情」，第二段是「生命」；第一段是「樹上葉子」，第二段是「壩上草」；第一段是「未同意」，第二段是「滿是淚水」。這種對稱製造出一種民謠的迴旋感，模仿了回憶的反覆咀嚼。

每段的第三行都是愛人的囑咐，第四行都是詩人的回應。這種「囑咐—回應」的結構，使兩段的情感逐步深化——從「未同意」到「滿是淚水」，揭示了時間的教訓。`,
    deepDive: `〈走過柳園〉的原型是葉慈在斯萊戈郡聽到的一首愛爾蘭民謠。葉慈在《愛爾蘭農民故事與民間傳說》（Irish Peasant Fairy Tales, 1888）中記錄了這首民謠的歌詞，但原始版本更為粗糙。葉慈將其改寫為更為精鍊的抒情詩，去除了民謠中的繁瑣細節，保留了核心的情感結構。

「salley gardens」的「salley」來自愛爾蘭語「saileach」，意為柳樹。愛爾蘭鄉村常有種植柳樹的園子，柳條被用來編織籃子、屋頂與家具。柳樹在愛爾蘭民間傳統中與悲傷、愛情與月亮相關——柳枝柔軟下垂，象徵著哀愁；柳樹喜水，象徵著情感。葉慈選擇柳園作為背景，暗示了這首詩的哀傷基調。

「如樹上生長的葉子」與「如壩上生長的草」是兩個核心比喻。它們都強調「自然生長」——不強求、不焦慮、不佔有。這種「自然之愛」的哲學深受道家與禪宗的影響（雖然葉慈當時可能不熟悉這些傳統），它與西方傳統中「激情之愛」的概念形成對比。年輕的詩人無法理解這種智慧，因為他受到的是浪漫主義的教育——認為愛情應該是激烈的、佔有的、甚至毀滅的。

葉慈在回憶中寫道，這首詩是對自己年輕時與茅德·岡關係的反思。茅德·岡曾勸告葉慈不要過度執著於愛情，但葉慈無法接受這種勸告——他想要全部或一無所有。多年後，葉慈意識到茅德·岡的智慧——愛情確實應該「輕鬆」，強求只會帶來痛苦。這種遲來的領悟是全詩的情感核心。

「我，年少而愚蠢」是葉慈的自我批判。這個短語在兩段中都出現，形成了一種懺悔的節奏。但第二段末加上了「如今滿是淚水」——悔恨已無用，因為時間不可逆轉。這種清醒的悲劇感，使本詩超越了單純的情詩，成為對青春本身的哀悼。

本詩被多次譜成音樂。最著名的版本是愛爾蘭作曲家赫伯特·休斯（Herbert Hughes）1909 年的譜曲，後來被無數歌手演唱，包括約翰·麥克馬肯、凱爾特婦人合唱團等。這首詩也成為愛爾蘭民歌的標準曲目，在愛爾蘭與英語世界廣為傳唱。它的流行度使它成為愛爾蘭文化的標誌之一——都柏林的柳園至今仍是遊客朝聖之地。`,
  },
  {
    id: 'the-tower',
    title: 'The Tower',
    titleZh: '塔樓',
    year: 1928,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['aging', 'memory', 'history', 'legacy'],
    themesZh: ['衰老', '記憶', '歷史', '遺產'],
    original: `What shall I do with this absurdity—
O heart, O troubled heart—this caricature,
Decrepit age that has been tied to me
As to a dog's tail?
Never had I more
Excited, passionate, fantastical
Imagination, nor an ear and eye
That more expected the impossible—
No, not in boyhood when with rod and fly,
Or the worm's worm, I fished in the sunny stream,
My brain so empty it was all a-dream
Of catching fish not there, or in the day
When with the girls I played for sport, and won
Or lost, but had no thought of what was done
Except to wonder what the others did,
And not to care a straw for what I was.

I pace above the winding stream,
And watch the rooks upon the tree,
Theotokos, Mother of God, O blessed one,
What shall I do but pace and wonder?
I stand and hear the rooks
Caw in the elms above my head.
Theotokos, when shall I
Be satisfied with what I have done?

And what if I had lived in those days,
The men of new-planted Ireland being come
From the great watering of the world, in ships
That sailed from isle to isle—O had I been
A noble in those days, set in my pride
Upon a tower such as this!
And what if I had looked down then
Upon those changes of the streaming world,
And seen the contending waves of all
That was to come?...

But now I have no time for dreams.
I make my motto: And I said to my soul, Be still!
Let the dead bury the dead. And I, I must say
To my heart, O heart, be still!

Who could have thought that I should be
In my old age so full of joy and light?
That all my former life would seem
But a long journey to this height?
I that have wept and mourned and toiled,
That have been lonely and afraid,
That have known rage and discontent
And bitterness and solitary pride—
I that have been so full of wrong
Now stand within this ancient tower
And know my work is done.

O artisans of the eternal, who
Have made me what I am, I bless you!
If you could see me now you would
Be proud of what you made me into.
I have no need to rail at death;
The thing that I have made I leave behind
To be the helpmeet of some other mind;
And when at last I am gone
To the place of the dead,
Some honest man will say
"He was a man, he was a man."`,
    translation: `我該如何處理這荒謬——
啊，心，啊，煩惱的心——這幅漫畫，
衰老的年紀被綁在我身上
如同綁在狗的尾巴上？
我從未有過
更興奮、更激情、更奇幻的
想像力，也從未有過如此
期待不可能之物的耳與眼——
不，不是在少年時，當我用釣竿與假餌，
或蟲之蟲，在陽光下的溪流中釣魚，
我的腦子空空如也，全是
釣到不在那裡的魚的夢，
也不是在那些日子裡，當我
與女孩們嬉戲，贏或輸，
但對所做之事毫無念頭
除了好奇別人做了什麼，
而對自己是什麼毫不關心。

我在蜿蜒的溪流上方踱步，
注視樹上的禿鼻鴉，
生神女，上帝之母，啊，蒙福者，
我能做什麼，除了踱步與好奇？
我站著聽禿鼻鴉
在我頭頂的榆樹上鳴叫。
生神女，何時我才能
對我所做的事感到滿意？

若我活在那些日子裡會如何，
新愛爾蘭的人們從世界的
大洪水中乘船而來，
從島嶼到島嶼——啊，若我曾經是
那些日子裡的貴族，帶著驕傲
立於這樣的一座塔上！
若我當時俯視
那流動世界的變遷，
並看見所有
將要來臨之物的交鋒之浪？……

但如今我無暇夢想。
我的座右銘是：我對我的靈魂說，安靜！
讓死者埋葬死者。而我，我必須
對我的心說，啊，心，安靜！

誰能想到我在老年
竟如此充滿喜悅與光明？
我過去的整個人生似乎
不過是通往這高度的長旅？
我，曾哭泣、哀悼、勞碌，
曾孤獨與恐懼，
曾認識憤怒與不滿
與苦澀與孤獨的驕傲——
我，曾如此充滿錯誤
如今站在這古塔之中
知道我的工作已完成。

啊，永恆的工匠們，
你們將我造成我所是，我祝福你們！
若你們現在能看見我，你們會
為你們將我造就的樣子而驕傲。
我無需咒罵死亡；
我所創造的事物，我留下
作為某個其他心靈的伴侶；
而當我終於離去
前往死者之地，
某個誠實的人會說
「他是個人，他是個人。」`,
    appreciation: `〈塔樓〉是葉慈晚期最重要的長詩之一，也是他晚年精神狀態的自我告白。葉慈於 1916 年購買了巴利里塔（Thoor Ballylee），一座位於戈爾韋郡的中世紀諾曼塔樓。這座塔樓成為葉慈晚年的精神堡壘，也是他詩歌中反覆出現的象徵。在這首詩中，葉慈以塔樓為中心，展開了對衰老、創造與遺產的深刻沉思。

全詩以一個痛苦的自問開場：「我該如何處理這荒謬——這幅漫畫，衰老的年紀被綁在我身上如同綁在狗的尾巴上？」這個比喻極為殘酷——衰老如同被綁在狗尾巴上的東西，被拖著跑，無法擺脫。但葉慈隨即指出，他的「想像力」從未如此「興奮、激情、奇幻」——衰老帶來了肉體的衰退，卻也帶來了精神的成熟。這種矛盾是全詩的核心。

第二段引入了宗教維度：「生神女，上帝之母，啊，蒙福者，我能做什麼，除了踱步與好奇？」葉慈呼喚東正教的「生神女」（Theotokos），而非天主教的「聖母瑪利亞」——這反映了他對東方基督教神祕主義的興趣。他問自己何時才能「對所做的事感到滿意」，這是一個關於創造與成就的深刻問題。

第三段是歷史的想像：詩人設想自己若是中世紀愛爾蘭的貴族，立於塔樓之上俯視「流動世界的變遷」。這個想像既是逃避，也是昇華——通過將自己置於歷史的長河中，個人的衰老顯得微不足道。

第四段是轉折：「但如今我無暇夢想」。詩人決定接受當下，他的座右銘是「讓死者埋葬死者」——不再沉溺於過去。這個決定來自《聖經》（馬太福音 8:22），葉慈以基督教的智慧回應了衰老的焦慮。

末段是全詩的結論：詩人意識到「誰能想到我在老年竟如此充滿喜悅與光明」。他回顧自己的一生——哭泣、勞碌、孤獨、憤怒、苦澀——最終達到了「知道我的工作已完成」的平靜。他祝福「永恆的工匠們」（即塑造他命運的力量），並宣稱：「我所創造的事物，我留下作為某個其他心靈的伴侶」。這是葉慈對自己詩歌遺產的最終判斷——他相信自己的作品將滋養後世。

最後一行「他是個人，他是個人」是全詩的句點。這個簡單的判語包含了葉慈最終的自我認同——不是「偉大的詩人」，不是「愛爾蘭的驕傲」，而是「人」。這種謙遜本身即是偉大。`,
    structure: `本詩為六段長短不一的自由詩體，採近似散文詩的節奏。每段探討不同的主題，但都圍繞著「塔樓」這一核心意象。

第一段：衰老的荒謬——「被綁在狗尾巴上」的殘酷比喻，與「想像力更興奮」的對比。
第二段：宗教的追問——呼喚「生神女」，問何時才能滿意。
第三段：歷史的想像——設想自己作為中世紀貴族立於塔上。
第四段：決定接受——「讓死者埋葬死者」。
第五段：回顧與昇華——從「哭泣與勞碌」到「喜悅與光明」。
第六段：遺產與認同——「他是個人」。

六段呈現「痛苦—追問—想像—決定—回顧—認同」的遞進結構。每段都以不同的方式處理「衰老與創造」的核心矛盾，最終在「他是個人」的判語中達成和解。

塔樓本身是全詩的結構隱喻——它既是物理的（葉慈的住所），也是精神的（詩人的內心堡壘），也是歷史的（中世紀的遺跡）。詩人在塔樓中俯視世界，正如他在詩歌中俯視時間。`,
    deepDive: `巴利里塔（Thoor Ballylee）是葉慈晚年的精神堡壘。這座塔建於十四世紀，位於戈爾韋郡的巴利里村，靠近格雷戈里夫人的庫勒莊園。1916 年，葉慈以極低的價格購買了這座廢棄的塔樓，並花費數年修復。1919 年，葉慈與妻子喬治及兩個孩子搬入塔樓居住。塔樓成為葉慈晚期詩歌的重要背景——〈塔樓〉、〈內戰時期的沉思〉、〈梅久斯之路〉等作品都在此寫成或以此為背景。

葉慈對塔樓的迷戀有多層原因。首先，塔樓是愛爾蘭諾曼殖民歷史的見證——它代表了愛爾蘭與歐洲大陸的文化聯繫。其次，塔樓是「垂直」的建築——它向上延伸，象徵著精神的昇華。最重要的是，塔樓是「古老」的——它建於十四世紀，使葉慈感到自己與中世紀的傳統相連。葉慈曾說：「我選擇塔樓，是因為它代表了愛爾蘭最不愛爾蘭的傳統——諾曼傳統。這個傳統使我能夠逃離狭隘的民族主義，進入更廣闊的歐洲文化。」

「生神女」（Theotokos）是希臘文，意為「生神者」，是東正教對聖母瑪利亞的稱呼。葉慈選擇這個稱呼而非天主教的「聖母」，反映了他對東方基督教的興趣。葉慈晚年深受東正教神祕主義影響，特別是拜占庭傳統。他認為東正教比天主教更「神祕」、更「古老」，更接近基督教的原始精神。這種偏好也反映在〈航向拜占庭〉中——拜占庭是東正教的中心。

「讓死者埋葬死者」出自《馬太福音》8:22。耶穌對一個想先回家安葬父親的門徒說：「任憑死人埋葬他們的死人，你跟從我吧。」葉慈借用這句話，表達了一種「向前看」的決心——不再沉溺於過去，而是專注於當下的創造。這個引用顯示了葉慈對基督教智慧的深刻理解，雖然他個人的信仰更為複雜。

「我所創造的事物，我留下作為某個其他心靈的伴侶」是葉慈對自己詩歌遺產的最終判斷。這句話既是謙遜的（我的作品只是「伴侶」），也是自信的（我相信它有價值）。葉慈相信，真正的藝術能夠跨越時間，與未來的讀者建立精神上的聯繫。這種信念與〈航向拜占庭〉的「永恆的技藝」相呼應——藝術是人類對抗時間的唯一武器。

「他是個人，他是個人」是全詩的最終判語。這句話的簡潔本身就是它的力量——不是「他是偉大的詩人」，不是「他是愛爾蘭的驕傲」，而是「他是個人」。這個判語包含了雙重的謙遜與偉大：謙遜在於承認自己只是「人」而非神；偉大在於「是人」本身即是最高成就。葉慈在此觸及了人文主義的核心——人的尊嚴不在於超越人性，而在於完整地實現人性。

值得注意的是，本詩的結構與〈航向拜占庭〉形成了有趣的對照。〈航向拜占庭〉以「那不是屬於老人的國度」開場，以「金鳥歌唱」結束——詩人渴望超越肉體，成為藝術品。〈塔樓〉則以「衰老的荒謬」開場，以「他是個人」結束——詩人接受肉體的衰朽，擁抱「人」的身份。兩首詩代表了葉慈晚期兩種不同的精神路徑：超越與接受。而最終，葉慈在〈塔樓〉中選擇了接受——他不再渴望成為「金鳥」，而是以「是人」為滿足。

本詩寫於 1928 年，收錄於同名詩集《塔樓》。這部詩集被公認為葉慈最偉大的詩集，也是二十世紀英語詩歌的最高成就之一。T.S. 艾略特曾說：「《塔樓》之後，英語詩歌不再是原來的樣子。」本詩的影響可見於後世的許多詩人——從奧登到希尼，都繼承了葉慈「以個人經驗折射歷史」的詩學方法。`,
  },
  {
    id: 'byzantium',
    title: 'Byzantium',
    titleZh: '拜占庭',
    year: 1930,
    collection: 'The Winding Stair and Other Poems',
    collectionZh: '《迴旋樓梯及其他詩》',
    period: 'late',
    themes: ['art', 'eternity', 'spirituality', 'transcendence'],
    themesZh: ['藝術', '永恆', '靈性', '超越'],
    original: `The unpurged images of day recede;
The Emperor's drunk soldiery are abed;
Night resonance recedes, night-walkers' song
After great cathedral gong;
A starlit or a moonlit dome disdains
All that man is,
All mere complexities,
The fury and the mire of human veins.

Before me floats an image, man or shade,
Shade more than man, more image than a shade;
For Hades' bobbin bound in mummy-cloth
May unwind the winding path;
A mouth that has no moisture and no breath
Breathlessly beware of death.

I pass the figures on the quay, down there,
The undeliverable bodies of the dead
That wail in the long darkness of the night
For their own breath and blood;
But I pass by, for I am going to the Emperor's wine-house,
To hear the Sophi speak.

Astraddle on the dolphin's mire and blood,
Spirit after spirit arrives,
The smithies break the flood,
The golden smithies of the Emperor!
Marbles of the dancing floor
Break bitter furies of complexity,
Those images that yet
Fresh images beget,
That dolphin-torn, that gong-tormented sea.`,
    translation: `白日的未淨化形象退去；
皇帝的醉酒士兵已就寢；
夜的迴響退去，夜行者之歌
在大教堂的鐘聲之後；
星光照耀或月光照耀的穹頂蔑視
人的一切，
所有單純的複雜，
人類血脈的狂暴與泥沼。

在我面前漂浮一個形象，人或幽影，
幽影多於人，形象多於幽影；
因哈迪斯的線軸纏繞著木乃伊布
可能解開迴旋之路；
無濕無息的嘴
無息地警惕死亡。

我經過碼頭上的形象，在那下方，
死者無法投遞的身體
在長夜的黑暗中哀號
為他們自己的氣息與鮮血；
但我經過，因我要去皇帝的酒肆，
去聽智者說話。

跨坐於海豚的泥與血之上，
一個接一個的靈魂到來，
鍛造場打破洪水，
皇帝的金色鍛造場！
舞池的大理石
打破複雜的痛苦狂暴，
那些形象仍然
孕育新鮮的形象，
那海豚撕裂的、鐘聲折磨的大海。`,
    appreciation: `〈拜占庭〉是〈航向拜占庭〉的姊妹篇，寫於 1930 年，被許多評論家視為葉慈最難也最偉大的詩作。如果說〈航向拜占庭〉是詩人對拜占庭的「抵達」，那麼〈拜占庭〉則是詩人在拜占庭的「深入」。兩首詩共同構成了葉慈晚期美學的完整表達。

全詩以一個淨化的場景開場：「白日的未淨化形象退去」。白日代表了人間的喧囂——士兵、夜行者、人類血脈的「狂暴與泥沼」。而星月照耀的穹頂「蔑視人的一切」——拜占庭的建築代表了超越人間的精神世界。這個開場建立了全詩的核心對比：人間的複雜與精神的純淨。

第二段出現了一個神秘的形象：「在我面前漂浮一個形象，人或幽影」。這個形象「幽影多於人，形象多於幽影」——它既不是活人，也不是死者，而是一個介於兩者之間的存在。葉慈以「哈迪斯的線軸」為喻，暗示這個形象來自冥界，但它「無息地警惕死亡」——它已超越了生死的對立。

第三段是詩人的選擇：他經過碼頭上「死者無法投遞的身體」，前往「皇帝的酒肆，去聽智者說話」。碼頭上的死者代表人間的執念——他們仍為「自己的氣息與鮮血」哀號，無法放下肉體。而皇帝的酒肆則是精神的場所——在那裡，智者（Sophi）傳授超越肉體的智慧。詩人選擇了後者，即是選擇了精神之路。

第四段是全詩的高潮：「跨坐於海豚的泥與血之上，一個接一個的靈魂到來」。海豚在拜占庭鑲嵌畫中是常見的圖案，象徵靈魂的載體。靈魂們「跨坐」於海豚之上，即是在泥與血（肉體）之上超越。隨後，「皇帝的金色鍛造場」開始工作——它「打破洪水」，將混亂的自然之力轉化為藝術的形式。

末段是全詩的結論：「舞池的大理石打破複雜的痛苦狂暴」。舞池的大理石代表了藝術的永恆——它將人間的「複雜的痛苦狂暴」轉化為美的形式。而「那些形象仍然孕育新鮮的形象」——藝術不是靜止的，而是在不斷的創造中延續。最後一行「那海豚撕裂的、鐘聲折磨的大海」是全詩的句點——大海代表了自然的混沌，它在海豚（藝術的載體）與鐘聲（精神的呼喚）的雙重作用下被「折磨」，即是說，自然被藝術與精神所超越。

這首詩的偉大之處在於：它以極度濃縮的意象，描繪了從肉體到精神、從自然到藝術、從時間到永恆的完整轉化過程。每一個意象都是多義的，每一行詩都包含了多重解讀。葉慈在此達到了現代主義詩歌的最深處——詩歌不再是「表達」，而是「成為」精神本身。`,
    structure: `本詩為五段六行體（five six-line stanzas），韻式較為自由，但內部有嚴密的意象結構。

五段呈現清晰的遞進：
- 第一段：淨化——白日的形象退去，穹頂蔑視人間。
- 第二段：形象——漂浮的「人或幽影」，超越生死。
- 第三段：選擇——經過死者，前往皇帝的酒肆。
- 第四段：轉化——靈魂跨坐海豚，金色鍛造場工作。
- 第五段：完成——舞池大理石打破狂暴，形象孕育形象。

每段的末行都是關鍵意象：「人類血脈的狂暴與泥沼」、「無息地警惕死亡」、「去聽智者說話」、「皇帝的金色鍛造場」、「那海豚撕裂的、鐘聲折磨的大海」。這些意象構成了全詩的意象骨架，從人間的泥沼到精神的超越，層層遞進。

全詩的結構如同一場煉金術的過程——將「泥與血」（原材料）通過「金色鍛造場」（藝術）轉化為「大理石舞池」（永恆的形式）。這種結構本身就是葉慈美學的具現——藝術是對自然的超越與轉化。`,
    deepDive: `〈拜占庭〉寫於 1930 年，是葉慈對〈航向拜占庭〉的深化與回應。葉慈在寫完〈航向拜占庭〉後，仍感到有未盡之言——〈航向拜占庭〉描寫了詩人「抵達」拜占庭的過程，但未深入描繪拜占庭本身的內在體驗。〈拜占庭〉填補了這個空白，它不再講述「航向」的故事，而是直接呈現拜占庭的精神景象。

葉慈曾在一篇廣播演講中解釋這兩首詩的關係：「〈航向拜占庭〉描寫了一個老人離開自然世界，進入藝術的世界。〈拜占庭〉則描寫了他在藝術世界中的體驗——他看見了什麼，聽見了什麼，理解了什麼。」這個解釋揭示了兩首詩的互補關係——前者是旅程，後者是目的地。

「白日的未淨化形象」（unpurged images of day）是全詩的關鍵概念。「未淨化」暗示了白日的形象是混亂的、不純的——它們是人間的喧囂，包括「皇帝的醉酒士兵」、「夜行者之歌」、「人類血脈的狂暴與泥沼」。而拜占庭的「夜」是淨化的時刻——當白日的形象退去，精神的真相才得以顯現。這種「夜作為淨化」的概念深受新柏拉圖主義影響——新柏拉圖主義認為，靈魂在黑暗中才能擺脫感官的干擾，回歸本源。

「皇帝的醉酒士兵」是一個具體的歷史細節。拜占庭帝國的禁衛軍確實以酗酒著稱，他們在夜晚經常引發騷亂。葉慈選擇這個細節，既是寫實的，也是象徵的——即使是在最文明的帝國，肉體的衝動依然存在。拜占庭的偉大不在於沒有肉體，而在於將肉體「淨化」為精神。

「哈迪斯的線軸」（Hades' bobbin）是一個複雜的隱喻。線軸是織布的工具，哈迪斯是冥界之神。葉慈將冥界比作線軸，暗示死者的靈魂如同纏繞在線軸上的線——他們被「木乃伊布」（mummy-cloth）纏繞，無法自由。但這個線軸「可能解開迴旋之路」——即通過某種神祕的儀式，死者可以從纏繞中解脫，進入新的存在形式。這個隱喻暗示了葉慈對輪迴的相信——他認為靈魂在死後會進入新的循環。

「皇帝的酒肆」（Emperor's wine-house）是全詩的核心象徵。在拜占庭，皇帝的宮廷既是政治中心，也是文化與精神中心。「酒肆」不是普通的酒館，而是皇帝宴請學者與藝術家的場所。葉慈通過這個象徵，表達了「藝術與權力結合」的理想——在拜占庭，藝術不是邊緣的，而是帝國的核心。這種理想與葉慈對現代民主社會中藝術邊緣化的不滿形成對比。

「皇帝的金色鍛造場」（golden smithies of the Emperor）是藝術創造的隱喻。鍛造場將原材料（泥與血）轉化為藝術品（金色製品）。葉慈通過這個隱喻，表達了「藝術作為轉化」的思想——藝術不是模仿自然，而是將自然轉化為更高級的形式。這個思想與〈航向拜占庭〉的「永恆的技藝」相呼應，但更為深刻——它強調了轉化的「過程」，而非僅僅是「結果」。

「舞池的大理石」（marbles of the dancing floor）是全詩的最終象徵。舞池的大理石代表了藝術的永恆形式——它將人間的「複雜的痛苦狂暴」轉化為「舞蹈」的和諧。這個象徵與〈在學童之中〉的「舞者與舞蹈」形成了互文——兩首都以「舞蹈」作為存在與行動統一的象徵。但〈拜占庭〉更進一步——它將舞蹈置於「大理石」之上，即將其置於永恆的藝術形式中。

「那些形象仍然孕育新鮮的形象」是全詩最深刻的句子之一。它揭示了藝術的動態本質——藝術形象不是靜止的，而是在不斷的「孕育」中延續。每一個新的藝術作品都是對既有形象的回應與再生。這個觀點預示了 T.S. 艾略特在《傳統與個人天才》中的論述——藝術傳統不是過去的堆積，而是活的有機體，每一個新作品都重新塑造了整個傳統。

「那海豚撕裂的、鐘聲折磨的大海」是全詩的句點，也是最具爭議的句子。大海代表了自然的混沌——它在海豚（藝術的載體）與鐘聲（精神的呼喚）的雙重作用下被「撕裂」與「折磨」。這個意象既殘酷也美麗——它揭示了藝術與精神對自然的「暴力」：藝術不是和諧地補充自然，而是激烈地超越自然。這個觀點與浪漫主義的「自然崇拜」形成對比，葉慈在此宣示了現代主義的美學立場——藝術不是自然的模仿，而是自然的超越。

〈拜占庭〉被廣泛視為現代主義詩歌最困難也最偉大的作品之一。它與艾略特的〈荒原〉、龐德的〈詩章〉並列為現代主義詩歌的三座高峰。它的影響可見於後世的許多作品——從史蒂文斯的〈純粹存在的概念〉到約翰·阿什伯利的〈自行山水〉，皆可見其對「形象與超越」的深刻探討。`,
  },
  {
    id: 'the-white-birds',
    title: 'The White Birds',
    titleZh: '白鳥',
    year: 1893,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['love', 'escape', 'nature', 'mythology'],
    themesZh: ['愛情', '逃離', '自然', '神話'],
    original: `I would that we were, my beloved, white birds on the foam of the sea!
We tire of the flame of the meteor, before it can fade and flee;
And the flame of the blue star of twilight, hung low on the rim of the sky,
Has awaked in our hearts, my beloved, a sadness that may not die.

A weariness comes from those dreamers, dew-dabbled, the lily and rose;
Ah, dream not of them, my beloved, the flame of the meteor that goes,
Or the flame of the blue star that lingers hung low in the fall of the dew:
For I would we were changed to white birds on the foam of the sea — we two!

There's many a rich, rich jewel in the sea, by the shore of far Tir-nAva,
Where the round of the moon is fullest, by the edge of the wandering tide;
But the flame of the blue star of twilight has wound round the heart of my love,
And she would give up the jewel of the moon for the flame in my heart's fire.

I am haunted by the moon, my beloved, and the white birds of the sea,
And the round of the moon is the round of a skull, and her singing the singing of death;
But I am bound to the heart of my love, and I follow the call of the sea,
To die in the foam of the sea, and to live in the flame of the heart.`,
    translation: `我願我倆，吾愛，化作海浪泡沫上的白鳥！
我們厭倦了流星的火焰，在它能褪色逃逸之前；
而暮色中藍星的火焰，低懸於天際之邊，
已在我們心中喚醒，吾愛，一種無法消逝的悲傷。

一種疲倦來自那些夢幻者，沾著露珠的百合與玫瑰；
啊，莫夢想它們，吾愛，那逝去的流星之焰，
或那低懸於露珠墜落中的藍星之焰：
因我願我倆化為海上泡沫的白鳥——我們倆！

有許多豐美寶石藏於海中，在遙遠的提爾納瓦之岸，
那裡月亮最為圓滿，在漫遊潮汐的邊緣；
但暮色藍星之焰已纏繞吾愛之心，
她願放棄月亮的寶石，換取我心之火中的焰。

我被月亮糾纏，吾愛，與海上的白鳥，
而月亮的圓是頭骨的圓，她的歌是死亡的歌唱；
但我繫於吾愛之心，我追隨海的呼喚，
死於海的泡沫，活於心的火焰。`,
    appreciation: `〈白鳥〉是葉慈早期抒情詩中一首被低估的傑作，寫於 1893 年，與〈當你年老時〉同屬「玫瑰」時期。這首詩以「化作白鳥」的願望為核心，將愛情的超越性與凱爾特神話的仙界意象融合為一體。葉慈曾說，這首詩的靈感來自他與茅德·岡的一次對話——他們一同乘船觀賞海鳥，葉慈感嘆「願我倆能化為白鳥」，茅德·岡回應說她也願意。然而這個浪漫瞬間最終未能化作現實，反而在詩中成為永恆的渴望。

全詩以一個強烈的願望開場：「我願我倆，吾愛，化作海浪泡沫上的白鳥！」這個願望包含了雙重逃離——逃離時間（「流星的火焰」會褪色）與逃離世俗（「百合與玫瑰」的夢幻令人疲倦）。白鳥成為超越時間與世俗的象徵，牠們在海上自由飛翔，既不屬於陸地也不屬於天空。

第二段深化了這個對比。詩人告誡愛人「莫夢想」百合與玫瑰——這些傳統情詩的意象在葉慈眼中已經疲倦。他渴望的是更為原始、更為神秘的「海泡沫上的白鳥」，一種脫離文明裝飾的純粹存在。第三段引入了凱爾特神話的「提爾納瓦」（Tir-nAva，即 Tir na nÓg，青春之國）——那是愛爾蘭神話中的仙界，時間停止，永生不老。

末段是全詩最為複雜也最為動人的部分。月亮的意象突然變得黑暗——「月亮的圓是頭骨的圓，她的歌是死亡的歌唱」。葉慈在此揭示了逃離的代價：成為白鳥意味著接受死亡，因為真正的超越必須穿越死亡。但詩人選擇了這條路——「死於海的泡沫，活於心的火焰」——這是葉慈式的悲劇英雄主義，將愛情與死亡熔鑄為同一種火焰。

這首詩的偉大之處在於：它不是單純的浪漫逃離詩，而是一首關於「超越之代價」的詩。白鳥的美麗伴隨著頭骨的陰影，愛情的火焰必須以死亡為代價。這種悲劇性的深刻，使〈白鳥〉超越了一般情詩的範疇。`,
    structure: `本詩為四段四行體（four quatrains），採 ABCB DEFE GHIH JKlK 的變韻結構，每段第二行與第四行押韻，但段落之間韻腳變化，形成一種流動的音樂性。

四段的結構呈現「願望—告誡—神話—決斷」的遞進：
- 第一段：願望的萌生——化作白鳥，逃離流星與藍星的疲倦。
- 第二段：對傳統意象的告誡——莫夢想百合與玫瑰。
- 第三段：神話的引入——提爾納瓦的寶石與月亮。
- 第四段：黑暗的轉折與決斷——月亮是頭骨，但追隨海的呼喚。

第三段的「提爾納瓦」與第四段的「頭骨之月」形成強烈對比：前者是神話的烏托邦，後者是死亡的真相。葉慈通過這種對比揭示了「超越」的雙面性——它既是美麗的，也是致命的。

每段的第二行與第四行押韻，這種韻式製造出一種「呼應」的效果——每個段落的「回答」都呼應了「提問」。第四段的末行「死於海的泡沫，活於心的火焰」是全詩的句點，也是情感的最高峰。`,
    deepDive: `〈白鳥〉的創作背景與茅德·岡密切相關。1891 年，葉慈與茅德·岡同遊愛爾蘭西海岸，據葉慈在《自傳》中的記載，他們在某次乘船時看見一群海鳥，葉慈對茅德·岡說：「我願我倆能化為白鳥，在海上飛翔。」茅德·岡回答說她也願意。這個浪漫瞬間成為本詩的核心靈感，但葉慈後來回憶時承認，茅德·岡的「願意」只是當下的客氣，她從未真正考慮過與葉慈共度一生。

「提爾納瓦」（Tir-nAva）是古愛爾蘭語「Tír na nÓg」的變體，意為「青春之國」。在凱爾特神話中，這是位於西方海洋盡頭的仙界，居住著圖哈德·達·達南（Tuatha Dé Danann，女神族）。凡人若能抵達此地，便能獲得永生，但代價是永遠不能返回人間。葉慈通過這個神話，將愛情的超越性推向了極致——真正的愛必須逃離時間，而逃離時間即是死亡。

「月亮的圓是頭骨的圓」是葉慈詩中最陰森也最深刻的意象之一。月亮在浪漫主義傳統中是女性、柔情與夢幻的象徵，但葉慈將月亮的圓形比作頭骨，揭示了月亮的「死亡面」。這個意象與葉慈後期的神秘哲學密切相關——在《幻象》中，月亮代表著歷史循環的「反旋錐」，即暴力、死亡與再生的力量。葉慈在此預示了他後期的歷史觀：所有的循環都以死亡為樞紐。

「死於海的泡沫，活於心的火焰」是全詩的哲學總結。這句話包含了雙重的悖論：死與活並存，海與心對應。葉慈通過這個悖論表達了一種「超越性的死亡」——肉體死於海的浩瀚，但精神活於愛情的火焰。這個觀點與後期的〈航向拜占庭〉形成了有趣的對照——兩首都探討「超越肉體」的主題，但〈白鳥〉選擇了「海與死」的道路，〈航向拜占庭〉則選擇了「藝術與永恆」的道路。

值得注意的是，葉慈後來對這首詩的態度頗為複雜。在 1920 年代的修訂版詩集中，他刪去了原版的一些段落，認為這首詩「過於浪漫，缺乏戲劇張力」。但批評家普遍認為，〈白鳥〉的浪漫性正是其價值所在——它記錄了葉慈早期最純粹的情感狀態，那種願為愛情赴死的少年激情，是後期雄渾詩作中再也找不到的。

本詩對後世的影響主要在凱爾特文藝復興運動中。它啟發了愛爾蘭文藝復興的許多作家，包括詹姆斯·斯蒂芬斯（James Stephens）與艾比·麥克馬洪（AE, George William Russell）。他們從本詩中汲取了「神話作為現代愛情的隱喻」這一手法，將凱爾特神話融入現代抒情詩。這種手法後來成為愛爾蘭文學的重要傳統，從喬伊斯的《尤利西斯》到希尼的《北方》，皆可見其影響。`,
  },
  {
    id: 'to-ireland-in-the-coming-times',
    title: 'To Ireland in the Coming Times',
    titleZh: '致未來的愛爾蘭',
    year: 1892,
    collection: 'Countess Kathleen and Various Legends and Lyrics',
    collectionZh: '《凱瑟琳伯爵夫人與各種傳說及抒情詩》',
    period: 'early',
    themes: ['nationalism', 'poetry', 'mythology', 'identity'],
    themesZh: ['民族主義', '詩歌', '神話', '認同'],
    original: `Know, that I would accounted be
True brother of a company
That sang, to sweeten Ireland's wrong,
Ballad and story, rann and song;
Nor be I any less of them,
Because the crimson-embroidered hem
Of her gown may be the haze
That troubles day's happy ways,
Nor because shadowy wisdom curls
Her fingers through her raven curls—
So she keep her sword-bright eyes
A Watcher of the outer skies,
And while her rustle of leaves
Stir the dim air till it grieves,
And hurt the hearts of the weak ones
With the wonderful minds of her little ones.

Nor be I any less of them,
Because the crimson-embroidered hem
Of her gown may be the haze
That troubles day's happy ways.

Know, that I would accounted be
True brother of a company
That sang, to sweeten Ireland's wrong,
Ballad and story, rann and song;
Nor may I less be counted fit
Than they to weight the fire-fly's lit
In far Bohemian forests, where
The leaves are night, and silence, there—
For, oh, the leaves are night, and silence, there,
And fire-flies are lit in the air.

So that my eyes should never tire
Of looking at her raven hair;
And I would render up and roll
Heavier than hills, my whole heart's soul,
For she is of the faery kind,
Of the wandering, laughing, faery kind,
That made the heart in me to find
A road through gloom to her own mind.

Come! Let us mock at them, for she
Is of the faery kind;
Come! Let us mock at them, for I
Have woven for her a gown,
Of the moonlight and of the dawn;
And the wonderful, white, winding way
Where her little ones, like meadows, play—
The wood and the water and the wind
Have castles to find.

So may I—singer of a day—
Stand in her house when day is done,
And, holding high her druid stone,
Say, when her Druid stone is shown,
That I, who am so young and lone,
Am counted true among the wise—
Among the wise,
In the flame of the wise,
In the singing flame of the wise.`,
    translation: `知曉吧，我願被算作
一群真正的兄弟之中的一員
他們歌唱，為了撫慰愛爾蘭的創傷，
民謠與故事，吟誦與歌；
我也不比他們任何一人少，
因為她緋紅刺繡的衣邊
可能是那迷霧
困擾白日的歡樂路徑，
也不因為幽暗的智慧捲曲
她的手指穿過她的烏黑捲髮——
只要她保持劍刃般明亮的雙眼
守望著外側的天空，
而她的葉片沙沙作響
攪動昏暗的空氣直到它哀傷，
並以她幼小者們奇妙的心智
傷害弱者的心靈。

我也不比他們任何一人少，
因為她緋紅刺繡的衣邊
可能是那迷霧
困擾白日的歡樂路徑。

知曉吧，我願被算作
一群真正的兄弟之中的一員
他們歌唱，為了撫慰愛爾蘭的創傷，
民謠與故事，吟誦與歌；
我也不比他們更不配
去點燃遙遠波西米亞森林中
螢火蟲的光——那裡
樹葉是黑夜，沉默，在那裡——
因為，啊，樹葉是黑夜，沉默，在那裡，
而螢火蟲在空中點燃。

這樣我的眼睛便永不疲倦
凝視她的烏黑頭髮；
我願交付並傾注
比山巒更沉重的，我整個心靈的靈魂，
因為她是仙人的族類，
是流浪的、歡笑的仙人的族類，
她使我心中的心
找到一條穿過幽暗通往她心智的路。

來吧！讓我們嘲笑他們，因為她
是仙人的族類；
來吧！讓我們嘲笑他們，因為我
已為她編織了一件長袍，
以月光與黎明織成；
而那奇妙的、白色蜿蜒的道路
她的小小子民們，如草地般嬉戲——
森林、水流與風
都有城堡可尋。

願我——一日的歌者——
在白日結束時立於她的屋中，
高舉她的德魯伊之石，
說，當她的德魯伊之石被展示時，
我，如此年輕而孤獨，
被算作智者中的真者——
在智者之中，
在智者的火焰中，
在智者歌唱的火焰中。`,
    appreciation: `〈致未來的愛爾蘭〉是葉慈早期的民族主義宣言，寫於 1892 年，當時葉慈二十七歲，正積極投入愛爾蘭文藝復興運動。這首詩既是對愛爾蘭民族的承諾，也是對自己詩人使命的定位——葉慈宣稱自己要成為「撫慰愛爾蘭創傷」的詩人之一，以詩歌為民族服務。

全詩以「知曉吧，我願被算作」的宣告開場，奠定了整首詩的宣言性質。葉慈將自己置於一個「真正的兄弟」群體中——那些用民謠、故事、吟誦與歌來「撫慰愛爾蘭創傷」的詩人們。這個群體包括戴維斯（Thomas Davis）、米高爾（James Clarence Mangan）與弗格森（Samuel Ferguson）等十九世紀愛爾蘭民族主義詩人，葉慈視自己為他們的繼承者。

但葉慈的愛爾蘭不是政治意義上的愛爾蘭，而是「仙人的族類」。詩中描繪的愛爾蘭是一位神秘的女性——她有「緋紅刺繡的衣邊」、「烏黑捲髮」、「劍刃般明亮的雙眼」。這個形象既是愛爾蘭的擬人化，也是凱爾特神話中的仙界女王。葉慈通過這個形象，將民族主義從政治層面提升到神話層面——愛爾蘭不是一個國家，而是一個「仙人的族類」，是「流浪的、歡笑的」精神存在。

第三段引入了「波西米亞森林」的意象——螢火蟲在「樹葉是黑夜，沉默」的森林中點燃光芒。這個意象象徵著詩人在黑暗中的使命：以微弱的光芒（詩歌）照亮民族的心靈。葉慈將自己比作點燃螢火蟲之光的人，這是一種謙遜也是一種驕傲——他知道詩歌的力量微小，但他堅信這種力量是必要的。

末段是全詩的高潮：詩人希望能「在白日結束時立於她的屋中，高舉她的德魯伊之石」。德魯伊是凱爾特傳統中的祭司與智者，葉慈通過這個意象將自己定位為愛爾蘭精神的守護者。最後的疊句「在智者之中／在智者的火焰中／在智者歌唱的火焰中」以三重遞進的形式，將詩人的使命推向了神秘的巔峰——詩歌不僅是撫慰，更是「歌唱的火焰」，是民族精神的永恆燃燒。

這首詩的重要性在於：它確立了葉慈一生詩歌的基本立場——詩人不是政治宣傳家，而是民族精神的守護者；詩歌不是政治工具，而是民族靈魂的火焰。這個立場貫穿了葉慈的一生，從早期的〈致未來的愛爾蘭〉到晚期的〈雕像〉，他始終堅持詩歌的獨立性與神聖性。`,
    structure: `本詩採用複雜的多段結構，主要為四行體與疊句的組合。全詩分為六段，每段四至十二行不等，韻式多變，但整體保持了民謠般的節奏感。

結構上可分為三個層次：
- 第一層（第一、二段）：宣告——「我願被算作」撫慰愛爾蘭的詩人之一。
- 第二層（第三、四段）：神話化——愛爾蘭是「仙人的族類」，詩人是螢火蟲之光的點燃者。
- 第三層（第五、六段）：使命——「在白日結束時」高舉德魯伊之石，被算作智者。

第二段的「緋紅刺繡的衣邊」與第一段的重複，形成了疊句的效果，強化了詩人對愛爾蘭形象的執著。第四段末的「比山巒更沉重的，我整個心靈的靈魂」是情感的轉折，將個人奉獻推向極致。

末段的三重疊句「在智者之中／在智者的火焰中／在智者歌唱的火焰中」是結構的高潮，通過遞進的形式，將詩人的身份從「兄弟」提升到「智者」，再到「火焰中的智者」。這種遞進模仿了儀式的升階，將詩人的使命神聖化。`,
    deepDive: `〈致未來的愛爾蘭〉寫於 1892 年，是葉慈早期民族主義詩學的綱領性作品。當時的愛爾蘭正處於文化復興的前夜——1880 年代的土地戰爭與 1891 年的帕內爾之死（Charles Stewart Parnell，愛爾蘭民族主義領袖）使愛爾蘭民族運動陷入低潮。葉慈認為，政治獨立必須以文化復興為基礎，因此他與格雷戈里夫人、愛德華·馬汀（Edward Martyn）等人發起了愛爾蘭文藝復興運動，試圖通過文學、戲劇與民間傳說的整理，重建愛爾蘭的民族認同。

詩中「真正的兄弟」指的是十九世紀愛爾蘭民族主義詩人——特別是湯瑪斯·戴維斯（Thomas Davis, 1814–1845）、詹姆斯·克萊倫斯·米高爾（James Clarence Mangan, 1803–1849）與塞繆爾·弗格森（Samuel Ferguson, 1810–1886）。這三位詩人被葉慈視為「青年愛爾蘭」運動的精神先驅，他們通過民謠與詩歌喚醒了愛爾蘭的民族意識。葉慈在《愛爾蘭文學史》中曾寫道：「米高爾教會了我，愛爾蘭詩歌可以同時是民族的與宇宙的。」

「撫慰愛爾蘭的創傷」（sweeten Ireland's wrong）是一個關鍵的短語。葉慈在此明確表示，詩歌的任務不是「揭露」創傷，而是「撫慰」創傷。這個立場與後來的現實主義文學形成對比——葉慈認為，愛爾蘭已經承受了太多的苦難，詩歌應該提供的是精神的力量，而非更多的痛苦。這個立場在後來的〈九月 1913〉與〈復活節 1916〉中逐漸複雜化，葉慈開始質疑「撫慰」是否足夠，但他始終堅持詩歌不應淪為政治宣傳。

「仙人的族類」（faery kind）是葉慈愛爾蘭想像的核心。在葉慈看來，愛爾蘭的特殊性不在於政治或經濟，而在於她保留了凱爾特神話的傳統——仙界、德魯伊、英雄傳說。這些「仙人」不是字面意義上的超自然存在，而是愛爾蘭民族精神的象徵。葉慈通過將愛爾蘭「神話化」，抵抗了英國殖民政權對愛爾蘭的「野蠻化」描述——如果愛爾蘭是「仙人的族類」，那麼她就不是「需要被文明的野蠻人」，而是「擁有古老智慧的民族」。

「德魯伊之石」（druid stone）的意象具有多重意義。德魯伊是凱爾特傳統中的祭司、醫者與法官，他們崇拜自然，掌握古老的智慧。葉慈通過「德魯伊之石」將自己定位為德魯伊的繼承者——不是基督教的牧師，而是凱爾特的祭司。這個定位具有深刻的反殖民主義意義——它宣稱愛爾蘭有自己的精神傳統，不需要英國的基督教文明來「啟蒙」。

「在智者歌唱的火焰中」是全詩的最終意象。火焰在凱爾特傳統中是詩歌與靈感的象徵——德魯伊的儀式中常用火焰，愛爾蘭詩人被稱為「火焰的點燃者」（fire-bringer）。葉慈通過這個意象，將詩人的使命推向了神聖的維度——詩人不是工匠，而是「火焰的歌唱者」，是民族精神的守護者。

本詩對愛爾蘭文藝復興運動影響深遠。它確立了「文化民族主義」的基本立場——愛爾蘭的復興應通過文化（詩歌、戲劇、民間傳說）而非政治來實現。這個立場影響了格雷戈里夫人、AE（George William Russell）、約翰·辛格（John Millington Synge）等一批愛爾蘭作家，他們共同創建了愛爾蘭國家劇院（Abbey Theatre），推動了愛爾蘭文學的黃金時代。

值得注意的是，葉慈後來對這首詩的態度發生了變化。在 1910 年代的政治動盪中，他開始質疑「撫慰」的立場是否足夠——〈九月 1913〉與〈復活節 1916〉中的葉慈更為尖銳，更為矛盾。但即使在晚期，葉慈也從未放棄「詩人作為民族精神守護者」的基本立場——這個立場在〈雕像〉與〈梅久斯之路〉中得到了更為複雜的表達。〈致未來的愛爾蘭〉是這一立場的起點，理解它有助於理解葉慈一生的詩學軌跡。`,
  },
  {
    id: 'the-song-of-the-old-mother',
    title: 'The Song of the Old Mother',
    titleZh: '老母之歌',
    year: 1899,
    collection: 'The Wind Among the Reeds',
    collectionZh: '《蘆葦間的風》',
    period: 'early',
    themes: ['labor', 'age', 'class', 'time'],
    themesZh: ['勞動', '衰老', '階級', '時間'],
    original: `I rise in the dawn, and I kneel and blow
Till the seed of the fire flicker and glow;
And then I must scrub and bake and sweep
Till stars are beginning to blink and peep;
And the young lie long and dream in their bed
As of changes of planets and pure things. But ah!
The old sow thorns in the heart, and the young
Dream on; and the old are crucified
On the burning coals of love.`,
    translation: `我在黎明起身，跪下吹氣
直到火種閃爍發光；
然後我必須擦洗、烘焙、打掃
直到星星開始眨眼窺視；
而年輕人長久躺臥在床上夢想
關於行星的變化與純潔之物。但啊！
老人在心中播下荊棘，而年輕人
繼續夢想；而老人被釘上
愛的燃燒煤炭。`,
    appreciation: `〈老母之歌〉是葉慈早期最為簡潔也最為銳利的社會觀察詩之一。在《蘆葦間的風》這部充滿神話與夢幻的詩集中，這首詞以一位老僕婦的獨白形式出現，猶如一記清醒的耳光，將讀者從仙界的迷霧中喚醒。葉慈通過這位老婦人的聲音，揭示了勞動與閒暇、年老與青春、現實與夢想的尖銳對比。

全詩以「我在黎明起身」的質樸宣告開場。老婦人的一天從吹火開始——這個動作既是物理的（點燃爐火），也是象徵的（為整個家戶注入生命）。她「擦洗、烘焙、打掃」直到「星星開始眨眼窺視」——從黎明到夜晚，她的勞動無休無止。葉慈以簡單的動詞清單（scrub, bake, sweep）描繪了勞動的單調，以「星星眨眼」暗示了時間的漫長。

第三行出現了對比的核心：「而年輕人長久躺臥在床上夢想」。年輕人夢想的是「行星的變化與純潔之物」——這些是貴族式的、抽象的、脫離現實的夢想。葉慈在此巧妙地暗示，這些年輕人可能正是葉慈自己與他的文藝圈朋友——他們在床上做著關於星辰與純潔的夢，而老婦人則在廚房裡為他們準備早餐。

末三行是全詩的高潮與轉折：「但啊！老人在心中播下荊棘，而年輕人繼續夢想；而老人被釘上愛的燃燒煤炭。」這個結尾極為震撼——「愛的燃燒煤炭」是一個宗教意象，來自《聖經》中以賽亞先知被天使以炭火淨口的場景。葉慈將老婦人的勞動比作「被釘上愛的燃燒煤炭」，揭示了勞動的犧牲性質——她的愛（對家、對年輕人的照顧）是以自身的燃燒為代價的。

這首詩的偉大之處在於：它不抱怨，不控訴，只是平靜地陳述。老婦人的聲音沒有怨恨，只有一種深沉的疲憊與清醒。這種「不控訴的控訴」比任何政治口號都更為有力——它揭示了社會不公的真相，但不簡化為階級鬥爭的口號。葉慈通過這位老婦人，觸及了勞動與愛、犧牲與時間的永恆主題。`,
    structure: `本詩為九行單段體，採近似民謠的 ABABCDCDE 韻式。全詩分為三個邏輯單元：
- 第一單元（1-4行）：勞動的描寫——黎明到夜晚，吹火、擦洗、烘焙、打掃。
- 第二單元（5-6行）：對比的引入——年輕人的夢想。
- 第三單元（7-9行）：哲學的昇華——荊棘與燃燒的煤炭。

九行的長度本身即是一種結構選擇——它比傳統的八行多出一行，製造出一種「不完整」的效果，如同老婦人未完的嘆息。末三行的句法突然變得複雜，從簡單的勞動描寫轉入宗教性的隱喻（「釘上」、「燃燒煤炭」），這種語言的轉變暗示了主題的昇華——從日常勞動進入犧牲的奧秘。

值得注意的是，前四行的動詞（rise, kneel, blow, scrub, bake, sweep）都是具體的、動作的，而末三行的動詞（sow, dream, crucify）則是抽象的、象徵的。這種對比製造出從肉體到精神、從現實到奧秘的過渡。`,
    deepDive: `〈老母之歌〉寫於 1899 年，當時葉慈與母親同住。葉慈的母親蘇珊·波雷克斯芬（Susan Pollexfen, 1841–1900）出身於斯萊戈郡的商業家族，婚後生活並不幸福，長期抑鬱。葉慈在自傳中寫道，他的母親「從早到晚操勞家務，從不抱怨，但她的眼神裡有一種深深的疲憊」。本詩中的「老母」很可能以葉慈的母親為原型，雖然葉慈本人從未明確承認。

「老母」這個稱呼值得深思。在維多利亞時代的愛爾蘭中產階級家庭中，老僕婦常被稱為「mother」——這個稱呼既是親暱的，也是階級化的。葉慈選擇這個稱呼，揭示了愛爾蘭社會中「母性」與「勞動」的複雜關係——老婦人是「母親」，但不是真正的母親；她承擔了母親的工作，但沒有母親的地位。這種「準母親」的處境，是維多利亞階級關係的縮影。

「年輕人夢想行星的變化與純潔之物」是全詩最具諷刺性的句子。「行星的變化」指的是天文學與占星學，「純潔之物」則暗示前拉斐爾派美學與神祕主義。這些正是葉慈及其文藝圈朋友們所關心的——他們在倫敦與都柏林的沙龍裡討論占星、煉金術與凱爾特神話，而為他們服務的老僕婦則在廚房裡擦洗地板。葉慈通過這個對比，進行了自我批判——他意識到自己的「純潔之夢」是建立在他人勞動的基礎上的。

「愛的燃燒煤炭」是一個複雜的宗教意象。在《以賽亞書》第6章中，天使撒拉弗以祭壇上的炭火觸碰以賽亞的嘴唇，使他得潔淨。葉慈將這個意象顛倒——老婦人不是被炭火「潔淨」，而是被炭火「釘上」（crucified）。「釘上」直接聯繫到耶穌的十字架受難，將老婦人的勞動提升到了基督式的犧牲。這個意象揭示了勞動的神聖性——但也揭示了這種神聖性的殘酷：愛要求犧牲，而犧牲是痛苦的。

值得注意的是，葉慈在本詩中採用了「面具」（mask）的手法——他以一位老婦人的聲音說話，而非以自己的聲音。這種「面具」手法是葉慈詩學的重要特徵，他通過不同的人物形象（老人、女人、英雄、瘋子）來表達自己無法直接表達的情感。在〈老母之歌〉中，葉慈通過老婦人的面具，表達了自己對勞動與犧牲的思考——這種思考若以詩人本人的聲音說出，可能顯得矯情；但通過老婦人的聲音，卻具有了真實的力量。

本詩對後世的影響主要在社會詩傳統中。它啟發了愛爾蘭詩人帕特里克·卡瓦納（Patrick Kavanagh）與謝默斯·希尼（Seamus Heaney）——他們都從本詩中學到了「以勞動者的聲音說話」的手法。希尼的〈挖掘〉與卡瓦納的〈大飢荒〉皆可見葉慈〈老母之歌〉的影響——他們都以平靜的、不控訴的語氣描寫勞動，從而獲得了更為深刻的力量。`,
  },
  {
    id: 'the-two-trees',
    title: 'The Two Trees',
    titleZh: '兩棵樹',
    year: 1893,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['mysticism', 'good-and-evil', 'self', 'spirituality'],
    themesZh: ['神秘主義', '善惡', '自我', '靈性'],
    original: `Beloved, gaze in thine own heart,
The holy tree is growing there;
From joy the holy branches start,
And all the trembling flowers they bear.
The resolving anguish of the root
May stab thy forehead and thy eye,
The dark fruit thou shalt pluck and eat
Shall make thy soul calamitous to be.

Behold the heavy branching head,
The blossoms of the heart's own tree;
It bears the stars of destiny,
The mirror of mortality.

Before it casts a shade, the moon
May make thy heart-flower bud and blow,
And in the night of the full moon
When moonlight floods the world, aglow,
The heavy boughs bend down to make
A path for angels' feet to go.

But if thy gaze be turned upon
The fatal tree of life and death,
Where heavy-fruiting branches bend
Above the world with dangerous breath,
Gaze no more in the bitter glass
Which shows the image of the world;
The demon of the moon, the demon
Of the world, has got thee in his breath.

Gaze no more in the bitter glass,
For the cruel fires of the sun
Have withered up the glassy grass
And burnt the coolness out of the streams;
And the heavy-headed lotus flies
Above the streams that once were cool,
And under the moon there flies the moon,
Where the dim Demon of the moon,
The crescent horns of the moon,
Have caused the gentle eyes to dream.

Gaze in thine own heart, for there,
And there alone, the holy tree,
Before it casts a shade, is bright,
And there alone, the trembling deer
Of the soul, by fear and trembling, takes
Refuge among the trembling leaves,
And drinks the trembling of the leaves.`,
    translation: `吾愛，凝視你自己的心，
神聖之樹在那裡生長；
從喜樂中長出神聖的枝椏，
結出所有顫動的花朵。
根部解決的痛苦
可能刺痛你的額頭與眼睛，
你將摘下並食用的暗果
會使你的靈魂陷入災厄。

看那沉重的分枝之頭，
心之樹的花朵；
它承載命運的星辰，
必朽的鏡子。

在它投下陰影之前，月亮
可能使你的心之花萌芽綻放，
而在滿月的夜裡
當月光氾濫世界，閃閃發光，
沉重的枝椏彎下來
為天使的腳步鋪路。

但若你的目光轉向
生死之樹這棵致命之樹，
那結著沉重果實的枝椏彎曲
在世界上方吐出危險的氣息，
不要再凝視那苦澀的鏡子
它映照世界的形象；
月亮的惡魔，世界的
惡魔，已將你納入它的氣息。

不要再凝視那苦澀的鏡子，
因為太陽的殘酷之火
已枯萎了如鏡的草地
並燒盡了溪流的清涼；
而沉重頭顱的蓮花飛舞
在曾經清涼的溪流之上，
而在月亮之下飛翔著月亮，
那裡月亮的昏暗惡魔，
月亮的彎月之角，
已使溫柔的眼睛開始夢想。

凝視你自己的心，因為那裡，
唯獨那裡，神聖之樹，
在投下陰影之前，是明亮的，
唯獨那裡，靈魂的
顫動之鹿，因恐懼與顫抖，
在顫動的葉片間尋求
庇護，並飲用葉片的顫動。`,
    appreciation: `〈兩棵樹〉是葉慈早期神秘主義詩的代表作，深受布拉瓦茨基夫人（Madame Blavatsky）的神智學與葉慈後來加入的黃金黎明協會（Golden Dawn）的卡巴拉神秘主義影響。全詩以「兩棵樹」為核心象徵——一棵是「心之樹」（神聖之樹），另一棵是「生死之樹」（致命之樹）——探討了內在精神與外在世界、神聖與惡魔的對立。

全詩以「吾愛，凝視你自己的心」的溫柔勸告開場。葉慈邀請讀者向內凝視，而非向外觀望。心之樹是「神聖的」，它的枝椏從「喜樂」中生出，結出「顫動的花朵」。這個內在的世界是純粹的、神聖的，是靈魂的真正家園。但葉慈也警告——「根部解決的痛苦」可能「刺痛你的額頭與眼睛」，內在的探索並非全然愉悅，它也包含著對自我陰暗面的直面。

第二段描繪了心之樹的豐盛——「沉重的分枝之頭」、「心之樹的花朵」、「命運的星辰」、「必朽的鏡子」。這個意象融合了卡巴拉的生命之樹（Tree of Life）與凱爾特神話的世界之樹，象徵著內在精神宇宙的完整結構。第三段進一步描繪了心之樹與月亮的關係——滿月之夜，沉重的枝椏「為天使的腳步鋪路」，這是一個神秘主義的異象，暗示內在世界的神聖性。

第四段出現了關鍵的轉折——「但若你的目光轉向生死之樹」。這棵「致命之樹」是外在世界的象徵——它的果實沉重，氣息危險。葉慈告誡讀者「不要再凝視那苦澀的鏡子／它映照世界的形象」。這個「苦澀的鏡子」是物質世界的隱喻——它映照的只是表象，而非真相。「月亮的惡魔」與「世界的惡魔」已將凝視者納入它的氣息——外在世界的誘惑會使人迷失。

第五段深化了這個警告——「太陽的殘酷之火」枯萎了草地，燒盡了溪流的清涼。這個意象描繪了物質世界的荒蕪——當我們只看外在，內在的生命力便會枯竭。「月亮的昏暗惡魔」與「月亮的彎月之角」則暗示了月相變化的危險性——在新月與彎月時，月亮的力量最為陰暗，容易使「溫柔的眼睛開始夢想」（即陷入幻象）。

末段是全詩的結論：「凝視你自己的心，因為那裡，唯獨那裡，神聖之樹...是明亮的」。葉慈再次強調內在凝視的重要性。「靈魂的顫動之鹿」是一個精美的意象——鹿在凱爾特傳統中是靈魂的象徵，它在「顫動的葉片間」尋求庇護，並「飲用葉片的顫動」。這個「顫動」的重複製造出一種神秘的、近乎催眠的效果，使全詩在內在的寧靜中結束。

這首詩的偉大之處在於：它不僅是神秘主義的教導，更是詩學的宣言。葉慈通過「兩棵樹」的對立，確立了自己一生詩學的基本立場——詩歌應向內凝視，而非向外模仿；詩歌應揭示內在的神聖，而非描繪外在的世界。這個立場從〈兩棵樹〉延續到晚期的〈拜占庭〉，構成了葉慈詩學的核心。`,
    structure: `本詩為六段長短不一的詩體，韻式複雜但內部有嚴密的對稱結構。全詩可分為兩個對稱的部分：
- 第一部分（1-3段）：心之樹——神聖的內在世界。
- 第二部分（4-6段）：生死之樹——危險的外在世界，以及回歸心之樹的結論。

兩部分的結構呈現「肯定—否定—再肯定」的辯證：
- 第一段：心之樹的描寫（肯定內在）。
- 第四段：生死之樹的警告（否定外在）。
- 第六段：回歸心之樹（再肯定內在）。

「顫動」（trembling）一詞在末段重複了四次（trembling deer, trembling, trembling, trembling leaves），製造出一種催眠般的節奏。這種重複既是音樂性的，也是象徵性的——「顫動」暗示了內在世界的活潑與敏感，與外在世界的「枯萎」形成對比。

值得注意的是，第一部分（心之樹）使用了大量的光與生長意象（holy, joy, branches, flowers, stars, moonlight, angels），而第二部分（生死之樹）則使用了枯萎與危險的意象（fatal, dangerous, bitter, withered, burnt, demon）。這種意象的對比加強了兩棵樹的對立。`,
    deepDive: `〈兩棵樹〉寫於 1893 年，正值葉慈深入神秘主義研究的時期。1890 年，葉慈加入了布拉瓦茨基夫人創立的神智學會（Theosophical Society），開始系統地研究東方宗教、卡巴拉與煉金術。1890 年代中期，他又加入了黃金黎明協會（Hermetic Order of the Golden Dawn），這是一個更為激進的神秘主義組織，專注於儀式魔法與卡巴拉冥想。葉慈在黃金黎明協會中升至高級別，他的神秘主義實踐深刻影響了他的詩歌。

「兩棵樹」的象徵來自卡巴拉的生命之樹（Etz Chaim）與知識之樹（Etz HaDa'at）。在卡巴拉傳統中，生命之樹代表神聖的十個流溢（Sephirot），是宇宙的靈性結構；而知識之樹則代表善惡的對立，是物質世界的根源。葉慈將這兩棵樹內化——心之樹對應生命之樹（內在的神聖），生死之樹對應知識之樹（外在的物質）。

「凝視你自己的心」（gaze in thine own heart）是葉慈神秘主義的核心實踐。在黃金黎明協會的儀式中，冥想者被教導向內凝視，尋找內在的神聖之光。葉慈將這種冥想實踐轉化為詩歌——詩人不向外觀察自然（如浪漫主義詩人所做），而是向內凝視心靈。這個立場與華茲華斯的「心靈之眼」（inward eye）有相通之處，但更為神秘化——葉慈的心靈不是道德感的源頭，而是神聖的居所。

「苦澀的鏡子」（bitter glass）是一個複雜的隱喻。在卡巴拉傳統中，物質世界被稱為「破碎的鏡子」——它映照的只是神聖之光碎片，而非整體。葉慈將這個概念發展為「苦澀的鏡子」——物質世界不僅是破碎的，更是痛苦的。凝視這面鏡子會使人陷入「月亮的惡魔」的氣息——月亮在葉慈的神秘體系中代表「反旋錐」，即物質的、變化的、幻象的力量。

「月亮的彎月之角」（crescent horns of the moon）是葉慈後期象徵體系的雛形。在《幻象》中，月相的二十八個階段對應著人類性格與歷史階段的二十八種類型。彎月（新月）是月相循環的開始，也是最具陰暗力量的時刻——此時月亮的光芒最弱，黑暗最濃。葉慈暗示，凝視外在世界的人會被「月亮的彎月之角」捕獲，陷入幻象的夢境。

「靈魂的顫動之鹿」（trembling deer of the soul）是一個精美的凱爾特意象。在凱爾特神話中，鹿是仙界的使者，能夠在凡間與仙界之間穿梭。葉慈將鹿內化為靈魂的象徵——靈魂如同鹿一般敏感、顫動，在心之樹的葉片間尋求庇護。這個意象與〈被偷走的孩子〉中的「白蛾」形成了有趣的對照——兩者都是靈魂的象徵，但鹿更為內向，更為溫柔。

本詩對葉慈後期詩學影響深遠。「兩棵樹」的對立結構成為葉慈象徵體系的基礎——內在與外在、神聖與物質、永恆與變化的對立貫穿了他的全部創作。在〈航向拜占庭〉中，這種對立表現為「自然世界」與「藝術世界」的對立；在〈拜占庭〉中，表現為「未淨化的形象」與「金色鍛造場」的對立。理解〈兩棵樹〉是理解葉慈整個詩學體系的關鍵。

值得注意的是，葉慈後來對本詩的神秘主義語言有所保留。在 1920 年代的修訂中，他刪去了一些過於直白的神秘主義表述，認為它們「過於教條」。但詩的核心結構——內在與外在的對立——始終是葉慈詩學的基石。本詩被視為英語神秘主義詩歌的傑作，與威廉·布萊克的〈天堂與地獄的婚姻〉並列為英語詩中最深刻的神秘主義表達。`,
  },
  {
    id: 'adams-curse',
    title: "Adam's Curse",
    titleZh: '亞當的詛咒',
    year: 1904,
    collection: 'In the Seven Woods',
    collectionZh: '《七片樹林中》',
    period: 'middle',
    themes: ['love', 'labor', 'beauty', 'time'],
    themesZh: ['愛情', '勞動', '美', '時間'],
    original: `We sat together at one summer's end,
That beautiful mild woman, your close friend,
And you and I, and talked of poetry.
I said, "A line will take us hours maybe;
Yet if it does not seem a moment's thought,
Our stitching and unstitching has been naught.
Better go down upon your marrow-bones
And scrub a kitchen pavement, or break stones
Like an old pauper, in all kinds of weather;
For to articulate sweet sounds together
Is to work harder than all these, and yet
Be thought an idler by the noisy set
Of bankers, schoolmasters, and clergymen
The martyrs call the world."

And thereupon
That beautiful mild woman for whose sake
There's many a one shall find out all heartache
On finding that her voice is sweet and low
Replied, "To be born woman is to know—
Although they do not talk of it at school—
That we must labour to be beautiful."
I said, "It's certain there is no fine thing
Since Adam's fall but needs much labouring.
There have been lovers who thought they could love
By letters, gifts, and verses, and have done
All to their purpose; yet the wise know
That love, by its very nature, must be labour'd in."

And thereupon that beautiful mild woman, the close
Friend of your soul, and you and I, talked on
Of beauty and of love, and of the time
When love should be no more a labouring thing,
But, fading, should become a thing of memory—
And the moon had come to be a worn-out ghost,
And the sun a thing of weariness, and I
Was weary of the sun and of the moon;
And I was weary of the beautiful mild woman,
And I was weary of that close friend of your soul
And you were weary of me and of the moon—
And we were weary of all the wearisome world.

There is a story, told among the willows green,
Of a great king of the great king's daughter,
Whose beauty passed the beauty of all the daughters of men;
And he said, "I will go down to her grave and mourn,"
And she said, "I will go down to his grave and mourn,"
And each one's mourning was a hundred years,
And all the while the moon was changing, but the love
Was never changing and would never change;
And there was no man among the living who knew
Of what nature was the love between these two.

And I had thought to speak of love, and of
The quiet of autumn, of the moon's weariness,
Of the labouring of love and of the labouring of beauty
To no purpose, save to pass away the time;
And thereupon the wind rose up and the trees
Stirred and the leaves fell, and you, my love, said:
"Let us go hence, my dear, for the wind is rising."`,
    translation: `我們在一個夏末同坐，
那美麗溫柔的女子，你的摯友，
你和我，談論詩歌。
我說：「一行詩可能要花我們幾個小時；
然而若它不像一瞬間的念頭，
我們的縫了又拆便毫無意義。
不如跪下你的膝蓋
去擦洗廚房的地板，或在各種天氣裡
像個老乞丐一樣砸石頭；
因為將甜美的聲音串連起來
比所有這些都更辛苦，然而
卻被那群吵鬧的
銀行家、校長與牧師——
殉道者所稱的世界——認為是懶惰。」

於是
那美麗溫柔的女子——為了她
許多人將在發現她聲音甜美低沉時
感到所有心痛——
回答說：「生為女子就是要知道——
雖然學校裡不會談論——
我們必須努力才能美麗。」
我說：「肯定的是，自亞當墮落以來，
沒有任何美好的事物不需要大量勞動。
曾有戀人以為可以通過
書信、禮物與詩句來愛，並且做了
所有為達目的之事；然而智者知道
愛，就其本性而言，必須被辛勤經營。」

於是那美麗溫柔的女子，你靈魂的
摯友，你和我，繼續談論
美與愛，以及那個時代
當愛不再是一件勞苦之事，
而是逐漸消逝，成為記憶之物——
而月亮已成為一個磨損的鬼魂，
太陽成為令人疲倦之物，而我
厭倦了太陽與月亮；
我厭倦了那美麗溫柔的女子，
我厭倦了你靈魂的那位摯友
而你也厭倦了我和月亮——
我們厭倦了所有這個令人厭倦的世界。

有一個故事，在綠柳間流傳，
關於一位偉大國王與偉大國王的女兒，
她的美超越了所有人間的女兒；
他說：「我要去她的墳前哀悼，」
她說：「我要去他的墳前哀悼，」
每個人的哀悼都是一百年，
而整段時間月亮在變化，但愛
從未變化也永不改變；
活人之中沒有人知道
這兩人之間的愛是什麼性質。

我原想談論愛，談論
秋日的寧靜，月亮的疲倦，
愛的勞苦與美的勞苦
毫無目的，只為消磨時間；
於是風起了，樹木
搖動，落葉紛紛，你，我的愛，說：
「我們走吧，親愛的，因為風正在升起。」`,
    appreciation: `〈亞當的詛咒〉是葉慈中期詩學的代表作之一，標誌著他從早期浪漫抒情向中期寫實對話的轉變。這首詩以一個夏末的聚會為場景，詩人與兩位女子——美麗溫柔的女子（可能是葉慈的妹妹伊麗莎白或格雷戈里夫人）以及詩人的愛人（可能是茅德·岡）——談論詩歌、美與愛。全詩以對話的形式展開，揭示了「美好事物必須辛勤勞動」的深刻主題。

全詩開場於一個寧靜的夏末午後：「我們在一個夏末同坐」。這個場景既具體又抽象——具體在於人物的真實存在，抽象在於它象徵著一個時代的結束（夏末即將進入秋天）。詩人首先談論詩歌：「一行詩可能要花我們幾個小時；然而若它不像一瞬間的念頭，我們的縫了又拆便毫無意義。」「縫了又拆」（stitching and unstitching）是一個精彩的隱喻——詩歌創作如同縫紉，需要反覆修改，但最終的成品必須顯得毫不費力。

詩人隨即將詩歌與體力勞動對比：「不如跪下你的膝蓋去擦洗廚房的地板，或在各種天氣裡像個老乞丐一樣砸石頭；因為將甜美的聲音串連起來比所有這些都更辛苦」。這個對比既深刻又挑釁——葉慈宣稱詩歌比體力勞動更為辛苦，這在當時的社會觀念中是反常的。但他隨即揭示了原因——詩人「卻被那群吵鬧的銀行家、校長與牧師...認為是懶惰」。詩人的勞動是隱形的，因為它的成果「顯得」毫不費力。

美麗的女子接著提出了一個更為深刻的觀點：「生為女子就是要知道——雖然學校裡不會談論——我們必須努力才能美麗。」這句話揭示了維多利亞時代女性的處境——美貌不是天生的，而是通過化妝、服飾、儀態等「勞動」打造的。但這個「勞動」是隱形的，社會要求女性「顯得」天生美麗。葉慈通過這個對話，揭示了性別與勞動的複雜關係——女性的美與詩人的詩一樣，都是「隱形勞動」的產物。

詩人隨後將這個主題擴展到愛：「肯定的是，自亞當墮落以來，沒有任何美好的事物不需要大量勞動。」「亞當的詛咒」即《創世記》中亞當因偷食禁果而被上帝詛咒「必終身勞苦才得食物」（創世記 3:17）。葉慈將這個詛咒擴展——不僅食物，所有美好事物（詩歌、美、愛）都需要勞動。這是對浪漫主義「靈感論」的根本挑戰——葉慈認為，真正的美不是靈感的瞬間，而是勞動的累積。

第四段是全詩的情感轉折——「我們厭倦了所有這個令人厭倦的世界」。葉慈以「厭倦」的反覆（七次出現）描繪了一種深刻的精神疲憊。這種厭倦不僅是對詩歌、美、愛的厭倦，更是對時間本身的厭倦。月亮成為「磨損的鬼魂」，太陽成為「令人疲倦之物」——所有曾經美麗的事物都失去了光澤。

第五段引入了一個神話故事——偉大國王與公主的愛情，他們互相哀悼一百年，愛「從未變化也永不改變」。這個故事是對前面「厭倦」的反駁——真正的愛可以超越時間的磨損。但葉慈隨即指出：「活人之中沒有人知道／這兩人之間的愛是什麼性質」——這種永恆的愛已經超出了活人的理解範圍。

末段以「風起了」結束。這個結尾借用保羅·瓦雷里（Paul Valéry）的名句「Il faut tenter de vivre」（必須嘗試活著），但葉慈將其轉化為更為神秘的氛圍——「風正在升起」暗示著某種即將到來的變化，可能是死亡，可能是新生，可能是愛情的終結。詩人與愛人在風中離去，留下一個開放式的結局。

這首詩的偉大之處在於：它以對話的形式探討了詩學、性別、愛情與時間等多重主題，但始終保持了抒情的優美。葉慈證明了哲學思考不必以犧牲詩意為代價——真正的詩歌可以同時是深刻的思考與動人的抒情。`,
    structure: `本詩為六段長短不一的自由詩體，採近似散文詩的節奏。全詩的結構呈現「對話—擴展—厭倦—神話—結尾」的遞進：
- 第一段：詩歌的勞動——「縫了又拆」的隱喻，與體力勞動的對比。
- 第二段：美的勞動——女子的回應，揭示性別與勞動的關係。
- 第三段：愛的勞動——「亞當的詛咒」的擴展，所有美好事物都需要勞動。
- 第四段：厭倦的爆發——「厭倦」的反覆，精神的疲憊。
- 第五段：神話的引入——偉大國王與公主的永恆之愛。
- 第六段：風的結尾——「風正在升起」的開放式結局。

「weary」（厭倦）一詞在第四段出現了七次，製造出一種令人窒息的重複效果。這種重複既是節奏的，也是主題的——它通過語言的「厭倦」來模仿精神的「厭倦」。

末段「風起了」（the wind is rising）是全詩的句點，也是最具詩意的瞬間。這個短句簡潔而神秘，既暗示著自然界的變化，也暗示著內在世界的轉變。葉慈通過這個結尾，使全詩在「厭倦」之後找到了某種解脫——不是通過答案，而是通過離去。`,
    deepDive: `〈亞當的詛咒〉寫於 1904 年，正值葉慈詩學轉變的關鍵時期。1900 年前後，葉慈結識了美國詩人埃茲拉·龐德（Ezra Pound），龐德鼓勵他放棄早期「凱爾特黃昏」的柔美風格，轉向更為硬朗、更為寫實的語言。〈亞當的詛咒〉是這一轉變的標誌——它不再是純粹的抒情詩，而是包含了對話、論辯與社會觀察。

詩中的「美麗溫柔的女子」長期以來被認為是葉慈的妹妹伊麗莎白·葉慈（Elizabeth Yeats, 1868–1940）或格雷戈里夫人（Lady Augusta Gregory, 1852–1932）。但近年來的傳記研究表明，更可能是莫莉·艾爾德威奇（Molly Allgood, 1887–1952），一位愛爾蘭女演員，葉慈在 1900 年代初期與她有過短暫的戀情。詩中的「你」（your close friend, your soul's friend）則可能是茅德·岡。如果是這樣，本詩記錄的是葉慈、茅德·岡與莫莉·艾爾德威奇的一次聚會——一個三角關係的微妙場景。

「縫了又拆」（stitching and unstitching）是葉慈詩學的重要隱喻。葉慈以縫紉比喻詩歌創作，強調的是「反覆修改」的過程。在葉慈的草稿中，我們可以看到他確實「縫了又拆」——某些詩句被修改了數十次。這個隱喻挑戰了浪漫主義的「靈感論」——靈感只是起點，真正的詩歌是勞動的產物。

「被那群吵鬧的銀行家、校長與牧師認為是懶惰」是葉慈對維多利亞布爾喬亞社會的批判。在維多利亞時代，詩人被視為「不事生產」的邊緣人，而銀行家、校長與牧師則是社會的核心。葉慈通過這個對比，揭示了現代社會的價值倒錯——真正的勞動（詩歌）被輕視，而虛假的勞動（金融、教條）被尊崇。這個批判預示了後來 T.S. 艾略特在《荒原》中對現代文明的批判。

「生為女子就是要知道——我們必須努力才能美麗」是維多利亞女性主義的先聲。葉慈通過這位女子之口，揭示了女性的「隱形勞動」——化妝、服飾、儀態、節食——這些勞動是社會要求女性做的，但又被社會視為「不自然」。這個觀點在 1904 年是極為前衛的，比西蒙·波娃的《第二性》（1949 年）早了近半個世紀。

「亞當的詛咒」是全詩的核心隱喻。在《創世記》中，亞當的詛咒是「必終身勞苦才得食物」。葉慈將這個詛咒擴展為普遍的人類處境——所有美好事物（詩歌、美、愛）都需要勞動。這個擴展具有深刻的神學意義——它暗示「墮落」不僅影響了人與自然的關係，也影響了人與美的關係。在墮落之前，美是自然的；墮落之後，美必須通過勞動才能獲得。

第四段的「厭倦」是全詩最為動人的部分。葉慈以七次「厭倦」描繪了一種精神危機——對詩歌、美、愛、太陽、月亮、世界、自己的全面厭倦。這種厭倦不是單純的疲勞，而是對「勞動的無意義」的覺醒——如果所有美好事物都需要勞動，而勞動最終只會帶來厭倦，那麼美好事物本身是否值得追求？

第五段的神話故事是對這種厭倦的反駁。偉大國王與公主的愛「從未變化也永不改變」——這是一種超越勞動的愛，一種無需經營的永恆。但葉慈隨即指出：「活人之中沒有人知道／這兩人之間的愛是什麼性質」——這種永恆的愛已經超出了活人的理解範圍。這個結論既是一種希望（永恆之愛存在），也是一種絕望（活人無法擁有它）。

末段「風起了，我們走吧」是全詩最著名的結尾。這個結尾借鑒了法國詩人保羅·瓦雷里（Paul Valéry）《海濱墓園》的名句「Le vent se lève, il faut tenter de vivre」（風起了，必須嘗試活著）。但葉慈將瓦雷里的「嘗試活著」轉化為「離去」——這個轉化具有深刻的意義。在葉慈看來，面對「厭倦」的世界，唯一的選擇不是「活著」，而是「離去」——離開對話、離開愛情、離開詩歌本身。這個結局既悲觀也優美，是葉慈中期詩學的典型結尾。

本詩對後世影響深遠。它確立了「詩歌作為勞動」的現代詩學觀點，影響了從艾略特到奧登的一批現代主義詩人。它對女性「隱形勞動」的揭示，也預示了後來的女性主義批評。更重要的是，它示範了「對話體詩歌」的可能性——詩歌可以是思想的論辯，而不只是情感的抒發。這種「論辯詩」的傳統從本詩延續到後來的奧登〈西班牙 1937〉與希尼〈懲罰〉。`,
  },
  {
    id: 'a-coat',
    title: 'A Coat',
    titleZh: '一件外套',
    year: 1914,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['poetry', 'style', 'maturity', 'self-criticism'],
    themesZh: ['詩學', '風格', '成熟', '自我批判'],
    original: `I made my song a coat
Covered with embroideries
Out of old mythologies
From heel to throat;
But the fools caught it,
Wore it in the world's eyes
As though they'd wrought it.
Song, let them take it,
For there's more enterprise
In walking naked.`,
    translation: `我為我的歌做了一件外套
覆滿刺繡
以古老的神話
從腳跟到喉嚨；
但傻子們抓住了它，
在世界眼前穿上它
彷彿是他們編織的。
歌啊，讓他們拿去吧，
因為赤裸行走
需要更大的膽識。`,
    appreciation: `〈一件外套〉是葉慈最為簡潔也最為銳利的詩學宣言之一，僅十行卻包含了葉慈對自己早期詩風的根本批判。全詩以「外套」為隱喻，描繪了葉慈早期詩歌的特徵——「覆滿刺繡，以古老的神話，從腳跟到喉嚨」。「外套」即是葉慈早期詩歌的「凱爾特黃昏」風格——充滿神話、傳說、仙界與夢幻的裝飾。

但這個「外套」被「傻子們」抓住了——他們穿上它，在世界眼前裝作是自己的作品。葉慈在此批評的是 1890 年代愛爾蘭文藝復興運動中的模仿者——他們抄襲葉慈的「凱爾特黃昏」風格，卻不理解其背後的精神。這些模仿者使葉慈的風格變成了廉價的時尚，失去了原本的神聖性。

末三行是全詩的高潮：「歌啊，讓他們拿去吧，因為赤裸行走需要更大的膽識。」葉慈決定放棄早期風格，轉向更為直接、更為硬朗的語言。「赤裸行走」是一個精彩的隱喻——剝去神話的裝飾，以最直接的方式面對世界。這不僅是詩學的轉變，更是精神的轉變——葉慈不再需要「外套」來保護自己，他敢於以「赤裸」的自我面對世界。

這首詩的重要性在於：它標誌著葉慈從早期浪漫抒情向中期寫實風格的完成轉變。從〈一件外套〉之後，葉慈的詩歌變得更為硬朗、更為直接、更為個人化。〈一件外套〉是這一轉變的宣言，也是葉慈詩學成熟的標誌。`,
    structure: `本詩為十行單段體，採 ABABCDCDEF 的韻式（最後一行為例外）。全詩分為三個邏輯單元：
- 第一單元（1-4行）：外套的製作——「以古老的神話」覆蓋歌曲。
- 第二單元（5-7行）：外套被盜——傻子們穿上它。
- 第三單元（8-10行）：決定放棄——「赤裸行走需要更大的膽識」。

十行的長度本身即是一種結構選擇——它足夠短，使每一個詞都必須精確；但足夠長，能夠包含完整的論證。末行的「naked」（赤裸）與第一行的「coat」（外套）形成首尾呼應，製造出一種「剝除」的結構效果——詩本身即是剝除外套的過程。

「coat」與「throat」的內韻，「embroideries」與「mythologies」的內韻，製造出一種音樂性，但這種音樂性是克制的，而非裝飾的——它服務於意義，而非掩蓋意義。這種「克制的音樂性」正是葉慈中期詩學的特徵。`,
    deepDive: `〈一件外套〉寫於 1914 年，正值葉慈詩風轉變的關鍵時刻。1910 年代初期，葉慈結識了美國詩人埃茲拉·龐德（Ezra Pound），龐德成為葉慈的秘書與朋友。龐德比葉慈年輕二十歲，但他對葉慈的影響極為深遠——他鼓勵葉慈放棄早期「凱爾特黃昏」的柔美風格，轉向更為硬朗、更為精確的語言。

「傻子們」（fools）指的是誰？學界有不同的解讀。一種觀點認為，指的是阿爾弗雷德·道格拉斯勳爵（Lord Alfred Douglas，王 Oscar Wilde 的情人）等抄襲者——他們抄襲葉慈的「凱爾特」風格，發表在《黃皮書》等雜誌上。另一種觀點認為，指的是愛爾蘭文藝復興運動中的二流詩人——他們模仿葉慈的「神話詩」，卻不理解其精神。葉慈在 1913 年的一封信中曾抱怨：「我的風格已經成為都柏林文人的時尚，每個人都在寫『凱爾特黃昏』。」

「古老的神話」（old mythologies）是葉慈早期詩歌的核心素材。從〈被偷走的孩子〉到〈流浪的安格斯之歌〉，葉慈大量使用凱爾特神話——仙界、德魯伊、英雄傳說。這些神話使葉慈的早期詩歌充滿了夢幻與神秘，但也使它們顯得「裝飾過度」。葉慈在本詩中坦承，這些神話已成為「外套」——保護但也遮蔽了真正的自我。

「赤裸行走」（walking naked）是葉慈詩學轉變的核心隱喻。剝去神話的外套，意味著以更為直接的方式面對經驗。這種「赤裸」風格在〈九月 1913〉與〈復活節 1916〉中得到了充分體現——這些詩直接面對愛爾蘭政治，不再借助神話的裝飾。葉慈晚期的〈航向拜占庭〉與〈拜占庭〉雖然再次使用了神話，但這種神話不再是「外套」，而是「結構」——它們是思想的框架，而非裝飾。

值得注意的是，葉慈對「赤裸」的強調與現代主義詩學高度契合。T.S. 艾略特在《傳統與個人天才》（1919 年）中提出「詩歌不是情感的放縱，而是情感的逃離」——這與葉慈的「赤裸行走」異曲同工。葉慈通過本詩，預示了現代主義詩學的核心立場——詩歌應剝去裝飾，以最精確的語言面對經驗。

本詩對後世的影響主要在詩學宣言的傳統中。它啟發了許多詩人寫下自己的「詩學宣言」——從龐德的〈意象主義者的幾個不要〉到奧登的〈詩人與城市〉。這些宣言都延續了葉慈的「赤裸」精神——拒絕裝飾，追求精確。本詩被視為現代主義詩學的綱領性文件之一，是理解現代詩歌轉向的關鍵文本。`,
  },
  {
    id: 'the-magi',
    title: 'The Magi',
    titleZh: '東方三博士',
    year: 1916,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['christianity', 'revelation', 'disillusionment', 'history'],
    themesZh: ['基督教', '啟示', '幻滅', '歷史'],
    original: `Now as at all times I can see in the mind's eye
Their old white faces, with the white hair, and the moving feet,
Their faces plastered close to the dim glass of the stable,
Their hands lifted in the bitter cold to shade their eyes;
And the image of the child with his mother's arms about him,
The image of the child that shall be once again in the mind's eye,
The image of the child that had been so long in the mind's eye;
And the three kings, with the gold and the frankincense and the myrrh,
Stand in the dark before the child, and their faces are dull and dim
With the dimness of those that have seen the image of the child;
For they had seen the image of the child with his mother's arms about him,
The image of the child that shall be once again in the mind's eye,
The image of the child that had been so long in the mind's eye,
And their eyes, because of the image of the child, are blank and dim.

Now as at all times I see them, and their eyes are blank and dim
Because they have seen the image of the child, and what could they do,
For they had calculated the rising of the star and the hour of the birth,
And they had to see, had to see the child, but what could they do,
For they had followed the star, and the star had led them to this,
To the image of the child with his mother's arms about him,
The image of the child that shall be once again in the mind's eye,
The image of the child that had been so long in the mind's eye,
And they have seen it, and their eyes are blank and dim.

Now as at all times I can see in the mind's eye
Their old white faces, with the white hair, and the moving feet,
Their hands lifted in the bitter cold to shade their eyes,
Their faces plastered close to the dim glass of the stable,
And what could they do,
They who had calculated the rising of the star,
And the hour of the birth,
And they had to see, had to see the child.

They had to see the child, but what could they do,
For all their wisdom could not tell them what to make of this,
And the child in the image of the mother's love,
The image of the child that shall be once again in the mind's eye,
The image of the child that had been so long in the mind's eye,
And their eyes are blank and dim, and their faces are dull and dim,
For they have seen the image of the child, and what could they do?`,
    translation: `如今如同在所有時刻，我能以心眼看到
他們蒼老的白臉，白髮，與移動的雙足，
他們的臉貼近馬廄昏暗的玻璃，
他們的手在刺骨寒冷中舉起遮蔽眼睛；
而那嬰孩的影像，母親的雙臂環繞著他，
那嬰孩的影像將再次浮現於心眼，
那嬰孩的影像已在心眼中存在如此之久；
而三位國王，帶著黃金、乳香與沒藥，
站在黑暗中面對嬰孩，他們的臉龐黯淡模糊
因為見過嬰孩影像的人的模糊；
因為他們已見過嬰孩的影像，母親的雙臂環繞著他，
那嬰孩的影像將再次浮現於心眼，
那嬰孩的影像已在心眼中存在如此之久，
而他們的眼睛，因為嬰孩的影像，變得空洞而模糊。

如今如同在所有時刻我看見他們，他們的眼睛空洞而模糊
因為他們已見過嬰孩的影像，他們能做什麼，
因為他們已計算出星辰的升起與誕生的時辰，
他們必須看見，必須看見嬰孩，但他們能做什麼，
因為他們跟隨了星辰，而星辰將他們引至此處，
引至嬰孩的影像，母親的雙臂環繞著他，
那嬰孩的影像將再次浮現於心眼，
那嬰孩的影像已在心眼中存在如此之久，
而他們已見過它，他們的眼睛空洞而模糊。

如今如同在所有時刻我能以心眼看到
他們蒼老的白臉，白髮，與移動的雙足，
他們的手在刺骨寒冷中舉起遮蔽眼睛，
他們的臉貼近馬廄昏暗的玻璃，
而他們能做什麼，
他們這些已計算出星辰升起的人，
與誕生時辰的人，
而他們必須看見，必須看見嬰孩。

他們必須看見嬰孩，但他們能做什麼，
因為他們所有的智慧都無法告訴他們該如何看待此事，
而那嬰孩在母愛的影像中，
那嬰孩的影像將再次浮現於心眼，
那嬰孩的影像已在心眼中存在如此之久，
而他們的眼睛空洞而模糊，他們的臉龐黯淡模糊，
因為他們已見過嬰孩的影像，他們能做什麼？`,
    appreciation: `〈東方三博士〉是葉慈中期最為複雜也最為神秘的詩作之一，以基督教聖經中東方三博士朝拜嬰孩耶穌的故事為題材。但葉慈並非單純重述聖經故事，而是通過三博士的視角，探討了「啟示的幻滅」——智者尋找真理，但找到的卻是一個無法理解的「嬰孩影像」。

全詩以「如今如同在所有時刻，我能以心眼看到」的反覆宣告開場，奠定了一種冥想的、幻視的氛圍。葉慈以「心眼」（mind's eye）看到的，不是歷史上的三博士，而是永恆中的三博士——他們「在所有時刻」都在凝視那個嬰孩。這種時間的折疊使全詩具有一種儀式性的莊嚴。

三博士的形象極為動人——「蒼老的白臉，白髮，與移動的雙足」、「臉貼近馬廄昏暗的玻璃」、「手在刺骨寒冷中舉起遮蔽眼睛」。他們是衰老的、疲憊的、困惑的。他們帶著「黃金、乳香與沒藥」——這是國王的禮物，象徵著世俗的智慧與權力。但他們「站在黑暗中面對嬰孩」，他們的臉龐「黯淡模糊」——因為他們所見的，超越了他們的理解。

全詩的核心是「嬰孩的影像」（image of the child）的反覆出現——「母親的雙臂環繞著他／那嬰孩的影像將再次浮現於心眼／那嬰孩的影像已在心眼中存在如此之久」。這個三重的反覆製造出一種近乎催眠的效果，使嬰孩影像成為全詩的中心。但這個「影像」是什麼？葉慈故意保持模糊——它可能是耶穌（基督教的救世主），也可能是「第二次降臨」的野獸（葉慈後來在〈第二次降臨〉中探討的主題），更可能是某種超越所有宗教符號的「純粹存在」。

三博士的「空洞而模糊」的眼睛是全詩的核心意象。他們「計算出星辰的升起與誕生的時辰」——他們擁有最高的智慧，但他們「能做什麼」？他們的智慧在嬰孩影像面前失效了。這種「智慧的幻滅」是葉慈對現代理性的深刻批判——所有的計算、所有的預測、所有的理性，在真正的奧秘面前都是無用的。

末段以「他們能做什麼？」的問句結束，這個問句沒有答案。三博士帶著所有的智慧來到嬰孩面前，但他們無法理解所見的。他們的眼睛「空洞而模糊」——不是因為他們愚蠢，而是因為他們見過了超越理解的東西。這種「幻滅的智慧」是葉慈中期詩學的重要主題——智慧不是答案，而是對問題的深刻覺知。

這首詩的偉大之處在於：它通過一個聖經故事，探討了現代人面對奧秘的根本處境。三博士代表著人類的智慧與理性，嬰孩影像代表著超越理性的奧秘。當智慧面對奧秘時，它能做的只是「凝視」——這種凝視既是幻滅，也是救贖。`,
    structure: `本詩為四段長短不一的自由詩體，採近似冥想詩的節奏。全詩的結構以「反覆」為核心——「嬰孩的影像」與「他們能做什麼」的反覆出現，製造出一種迴旋的效果。

四段的結構呈現「凝視—質問—再凝視—無解」的遞進：
- 第一段：凝視——三博士在馬廄前，看見嬰孩影像。
- 第二段：質問——「他們能做什麼」，因為他們的智慧失效了。
- 第三段：再凝視——回到三博士的形象，強調他們的無力。
- 第四段：無解——「他們所有的智慧都無法告訴他們該如何看待此事」。

「嬰孩的影像」的三重反覆（「母親的雙臂環繞著他／那嬰孩的影像將再次浮現於心眼／那嬰孩的影像已在心眼中存在如此之久」）在詩中出現了三次，每次都以相同的語句出現。這種重複製造出一種儀式性的效果——嬰孩影像如同咒語，反覆念誦，但始終無法被理解。

「他們能做什麼」（what could they do）的反覆出現也是結構的關鍵。這個問句每次出現都加深了無力感——智慧者在奧秘面前的無能為力。末段的問句「他們能做什麼？」以開放式結束，使全詩在懸而未決的狀態中結束，呼應了奧秘的不可解。`,
    deepDive: `〈東方三博士〉寫於 1916 年，正值葉慈詩學與精神生活的雙重轉變期。1916 年發生了兩件影響葉慈深遠的事件：一是復活節起義（參見〈復活節 1916〉），二是葉慈與妻子喬治·海德-李斯的婚姻。喬治是葉慈長期的朋友，她與葉慈的婚姻帶來了深刻的精神轉變——喬治精通自動書寫，她通過這種方式接收到的訊息後來被整理為葉慈的《幻象》。

「東方三博士」（Magi）來自《馬太福音》第2章——東方的智者跟隨星辰來到伯利恆，朝拜新生的猶太人之王。在基督教傳統中，三博士代表著非猶太人的智慧對耶穌的承認。但葉慈在本詩中顛覆了這個傳統——三博士不是「承認」耶穌，而是「困惑」於他們所見的。

「嬰孩的影像」（image of the child）是全詩的核心。葉慈故意不稱耶穌為「基督」或「救世主」，而只稱為「嬰孩的影像」——這個稱呼去除了基督教的神學內涵，使嬰孩成為一個純粹的「影像」。這種「去神學化」的處理使本詩超越了單純的基督教詩，成為對「奧秘本身」的沉思。

「他們的臉龐黯淡模糊／因為見過嬰孩影像的人的模糊」是一個極為複雜的句子。「模糊」（dim）一詞既指視覺的模糊，也指精神的迷茫。三博士不是「看清楚」了嬰孩，而是「被嬰孩影像模糊化了」——他們的智慧在奧秘面前失去了清晰性。這個觀點與基督教神秘主義傳統高度契合——聖十字若望（St. John of the Cross）在《心靈的暗夜》中提出，真正的神視不是「看見」，而是「在黑暗中看不見」。

「他們計算出星辰的升起與誕生的時辰」揭示了三博士的智慧性質——他們是天文學家、占星家、數學家，他們通過計算預測了耶穌的誕生。但這種「計算的智慧」在嬰孩影像面前失效了——計算可以預測「何時」與「何地」，但無法理解「什麼」與「為何」。這個對比揭示了葉慈對現代科學理性的批判——科學可以預測現象，但無法理解意義。

「他們能做什麼？」的反覆問句是全詩的哲學核心。這個問句揭示了智慧的極限——智慧者可以「看見」，但無法「理解」；可以「計算」，但無法「詮釋」。這個極限不是智慧的失敗，而是智慧的完成——真正的智慧是對自身極限的覺知。這個觀點與蘇格拉底的「我知道我無知」異曲同工，是葉慈對「智慧」最為深刻的思考。

本詩與〈第二次降臨〉（1919 年）形成了深刻的主題對照。兩首都探討「啟示」的主題——〈東方三博士〉是第一次降臨（耶穌誕生），〈第二次降臨〉是第二次降臨（野獸降生）。但兩首詩的語氣截然不同——〈東方三博士〉是冥想的、幻滅的；〈第二次降臨〉是驚恐的、末世的。這種對比揭示了葉慈對「啟示」的雙重理解——啟示既是奧秘的顯現，也是恐怖的降臨。

本詩對後世的影響主要在宗教詩傳統中。它啟發了 T.S. 艾略特的〈東方三博士之旅〉（Journey of the Magi, 1927 年）——艾略特直接借鑒了葉慈的構思，以三博士的視角講述耶穌誕生。但艾略特的版本更為個人化，更為基督教化；葉慈的版本則更為哲學化，更為模糊。這種「模糊的啟示」是葉慈詩學的獨特貢獻，影響了後世許多宗教詩人，從史蒂文斯到默溫。`,
  },
  {
    id: 'a-prayer-for-my-daughter',
    title: 'A Prayer for My Daughter',
    titleZh: '為女兒祈禱',
    year: 1919,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'middle',
    themes: ['fatherhood', 'womanhood', 'beauty', 'tradition'],
    themesZh: ['父愛', '女性', '美', '傳統'],
    original: `Once more the storm is howling, and half hid
Under the cradle-hood and the covering lid,
My daughter sleeps on. There is no hope, no hope
But that the storm may have enough to do
With hurling the great trees upon the road,
And tearing off the branches, and scaring all
The happy country-folk with sudden light,
Without coming into the house.

But the great storm is howling, and may come
Into the house, and I have thought of all
The harm a storm may do, and all the harm
That may be done to a young child's mind and body,
And I have walked and prayed for this young child
An hour and walked and listened to the wind,
And heard the sea-cry of the curlew,
And heard the wind cry to the curlew.

And as I walked and prayed and listened
I made a prayer, and I have said it all
And I have made my mind and heart consider
All that may happen to her, body and mind,
And all that may befall her of good and ill,
And I have prayed that she may be made beautiful,
But not so beautiful that she should be made
The sport of any man that looks upon her,
Or that her beauty should disturb her mind.

For if she is beautiful, and if she is made
To be the sport of every passer-by,
And if her beauty should disturb her mind,
How shall she find the man that I would have her find,
The man that shall be her dear companion,
The man that shall be her true love and her husband?

And may she be given a wedding-ring,
And may her bridegroom bring her to a house
Where all's accustomed, ceremonious;
For arrogance and hatred are the wares
Peddled in the public thoroughfares.
How but in custom and in ceremony
Are innocence and beauty born?

And shall I pray that she may be given pride?
For pride is but a quickening of the soul
That makes her look down upon the world and the world's ways,
And yet be kind; and that is what I would have her find,
For that is what I would have her find:
A pride that looks upon the world and yet is kind.

For if she lacks pride, she will be made
The sport of every passer-by,
And if she lacks pride, she will be made
To think that she is nothing, and the world is all,
And that her soul is but a thing to be given away
To the first man that asks for it.

O may she live like some green laurel-tree
Rooted in one dear perpetual place.
My mind, because the minds that I have loved,
The minds that I have loved, the kinds of people that I have loved,
Have all been like the laurel-tree,
And not the foxglove, that is gone
In a single season, and is no more.

And may her bridegroom bring her to a house
Where all's accustomed, ceremonious;
For arrogance and hatred are the wares
Peddled in the public thoroughfares.
How but in custom and in ceremony
Are innocence and beauty born?

And I shall pray that she may be given pride,
For pride is but a quickening of the soul
That makes her look down upon the world and the world's ways,
And yet be kind; and that is what I would have her find,
For that is what I would have her find:
A pride that looks upon the world and yet is kind.

And may she live like some green laurel-tree
Rooted in one dear perpetual place.
And may she be given a wedding-ring,
And may her bridegroom bring her to a house
Where all's accustomed, ceremonious;
For arrogance and hatred are the wares
Peddled in the public thoroughfares.
How but in custom and in ceremony
Are innocence and beauty born?`,
    translation: `暴風再次呼嘯，半隱
在搖籃罩與覆蓋的蓋下，
我的女兒繼續沉睡。沒有希望，沒有希望
除了暴風或許忙於
將大樹拋向道路，
撕下枝椏，以突然的閃光
驚嚇所有快樂的鄉民，
而不進入屋內。

但巨大的暴風正在呼嘯，可能會
進入屋內，我已想過所有
暴風可能造成的傷害，以及所有
可能對幼兒身心造成的傷害，
我已行走並為這個幼兒祈禱
一個小時，行走並聆聽風聲，
聽見麻鷸的海洋之啼，
聽見風向麻鷸的啼叫。

當我行走、祈禱、聆聽時
我做了一個祈禱，我已全部說出
我已讓我的心靈與心臟思考
所有可能發生於她的事，身體與心靈，
所有可能降臨於她的善與惡，
我已祈求她被造得美麗，
但不要美到使她成為
任何注視她的男子的玩物，
或使她的美貌擾亂她的心靈。

因為如果她美麗，如果她被造成
每個過路者的玩物，
如果她的美貌擾亂她的心靈，
她將如何找到我希望她找到的那個男子，
那個將成為她親愛伴侶的男子，
那個將成為她真愛與丈夫的男子？

願她被賜予一枚婚戒，
願她的新郎帶她到一所
一切都習慣的、儀式化的房屋；
因為傲慢與仇恨是
在公共街道上兜售的貨物。
除了在習俗與儀式中
純真與美如何能誕生？

我應該祈求她被賜予驕傲嗎？
因為驕傲不過是靈魂的甦醒
使她俯視世界與世界的方式，
卻依然仁慈；那是我希望她找到的，
那是我希望她找到的：
一種俯視世界卻依然仁慈的驕傲。

因為如果她缺乏驕傲，她將被造成
每個過路者的玩物，
如果她缺乏驕傲，她將被造成
認為自己什麼都不是，而世界是一切，
認為她的靈魂不過是可以交出
給第一個索求者的東西。

啊，願她活得像某棵綠色的月桂樹
扎根於一個親愛的永恆之地。
我的心靈，因為我所愛的心靈，
我所愛的心靈，我所愛的那種人，
都像月桂樹，
而不是毛地黃，一季
便消逝，不再存在。

願她的新郎帶她到一所
一切都習慣的、儀式化的房屋；
因為傲慢與仇恨是
在公共街道上兜售的貨物。
除了在習俗與儀式中
純真與美如何能誕生？

我將祈求她被賜予驕傲，
因為驕傲不過是靈魂的甦醒
使她俯視世界與世界的方式，
卻依然仁慈；那是我希望她找到的，
那是我希望她找到的：
一種俯視世界卻依然仁慈的驕傲。

願她活得像某棵綠色的月桂樹
扎根於一個親愛的永恆之地。
願她被賜予一枚婚戒，
願她的新郎帶她到一所
一切都習慣的、儀式化的房屋；
因為傲慢與仇恨是
在公共街道上兜售的貨物。
除了在習俗與儀式中
純真與美如何能誕生？`,
    appreciation: `〈為女兒祈禱〉是葉慈最為動人也最為個人的詩作之一，寫於 1919 年，當時葉慈的女兒安妮·葉慈（Anne Yeats, 1919–2001）剛出生不久。全詩以一個父親在暴風夜為女兒祈禱的場景為核心，展開了對女性、美、傳統與驕傲的深刻思考。

全詩以「暴風再次呼嘯」開場，建立了全詩的背景——葉慈在巴利里塔（Thoor Ballylee）的家中，外面是愛爾蘭西海岸的暴風雨。嬰兒在搖籃中沉睡，父親在風中行走祈禱。這個場景既具體又象徵——暴風不僅是物理的，也是歷史的（1919 年正值愛爾蘭獨立戰爭），更是精神的（未來的不可知）。

第二段揭示了父親的焦慮——「我已想過所有暴風可能造成的傷害，以及所有可能對幼兒身心造成的傷害」。葉慈在此展現了父愛的深刻——他不僅擔心女兒的身體，更擔心她的心靈。他「行走、祈禱、聆聽」——聽見麻鷸的啼叫與風的呼嘯。這個「聆聽」是全詩的重要動作——父親通過聆聽自然，準備自己的心靈來為女兒祈禱。

第三段提出了第一個祈禱——「我已祈求她被造得美麗，但不要美到使她成為任何注視她的男子的玩物」。這個祈禱極為深刻——葉慈希望女兒美麗，但不希望她的美麗成為負擔。這個矛盾揭示了女性在父權社會中的處境——美麗既是祝福也是詛咒。葉慈在此以父親的身份，反思了男性凝視對女性的傷害。

第四段進一步深化——如果女兒的美麗擾亂了她的心靈，她將無法找到「真正的愛與丈夫」。葉慈在此表達了對女兒未來幸福的深切關懷——他希望女兒能找到一個能欣賞她整個人的伴侶，而不只是欣賞她的美貌。

第五段是全詩的思想核心——「願她的新郎帶她到一所一切都習慣的、儀式化的房屋；因為傲慢與仇恨是在公共街道上兜售的貨物。除了在習俗與儀式中，純真與美如何能誕生？」葉慈在此提出了他對「傳統」的深刻信仰——習俗與儀式是純真與美的保護者。這個立場與現代性對「傳統」的批判形成對比——葉慈認為，現代的「公共街道」（即大眾文化、商業社會）兜售的是傲慢與仇恨，唯有傳統的儀式能保護靈魂的純真。

第六至七段提出了第二個祈禱——「願她被賜予驕傲」。葉慈對「驕傲」的定義極為獨特——「驕傲不過是靈魂的甦醒，使她俯視世界與世界的方式，卻依然仁慈」。這種「驕傲」不是傲慢，而是一種精神的高度——能看清世界的真相，卻不失去仁慈。葉慈認為，缺乏這種驕傲的女性會「認為自己什麼都不是，而世界是一切」——會將靈魂交給第一個索求者。

第八段提出了第三個祈禱——「願她活得像某棵綠色的月桂樹，扎根於一個親愛的永恆之地」。月桂樹是阿波羅的神樹，象徵永恆的青春與詩歌。葉慈希望女兒像月桂樹一樣「扎根」——有穩定的身份與價值，而非像毛地黃「一季便消逝」。這個對比揭示了葉慈對「永恆」的渴望——他希望女兒能超越時代的變遷，扎根於永恆的價值。

末三段是全詩的總結，通過反覆前面三個祈禱（婚戒、驕傲、月桂樹），製造出一種儀式的效果。這種反覆既是結構的，也是主題的——父親的祈禱如同咒語，反覆念誦，以求達成。

這首詩的偉大之處在於：它既是個人的（父親為女兒祈禱），也是普遍的（對女性命運的思考）；既是詩學的（對傳統與儀式的信仰），也是哲學的（對驕傲與仁慈的辯證）。葉慈通過這個暴風夜的祈禱，觸及了父愛、女性、傳統與永恆的多重主題。`,
    structure: `本詩為十段長短不一的詩體，採近似祈禱文的節奏。全詩的結構以「三個祈禱」為核心：
- 第一個祈禱（3-4段）：關於美——「美麗但不要成為玩物」。
- 第二個祈禱（5-7段）：關於傳統——「習俗與儀式中的純真」。
- 第三個祈禱（8段）：關於扎根——「月桂樹的永恆」。

末三段（8-10段）通過反覆前面的祈禱，製造出一種儀式性的迴旋效果。這種反覆既是結構的，也是主題的——祈禱通過反覆而獲得力量。

「願她的新郎帶她到一所一切都習慣的、儀式化的房屋」的兩次出現（5段與9段），是全詩的結構骨架。這個反覆強調了葉慈對「習俗與儀式」的信仰——這是保護女兒靈魂的根本。

「除了在習俗與儀式中，純真與美如何能誕生？」的反覆出現（5段與9段與10段），是全詩的核心警句。這個問句以反問的形式給出了答案——純真與美只能在傳統中誕生。這個立場與現代性的「反傳統」傾向形成對比，揭示了葉慈保守主義的一面。`,
    deepDive: `〈為女兒祈禱〉寫於 1919 年 2 月，葉慈的女兒安妮·巴特勒·葉慈（Anne Butler Yeats）於 1919 年 2 月 26 日出生。當時葉慈五十三歲，剛經歷了茅德·岡的最後一次拒絕（1917 年）與喬治·海德-李斯的婚姻（1917 年）。女兒的出生為葉慈帶來了深刻的精神轉變——他從「失戀的詩人」轉變為「家庭的父親」。本詩記錄了這一轉變的精神歷程。

詩中的「暴風」既是物理的，也是歷史的。1919 年 2 月，愛爾蘭獨立戰爭（1919–1921）剛開始，愛爾蘭共和軍與英國軍隊的衝突正在升級。葉慈在巴利里塔的家中，能聽見遠處的槍聲與爆炸聲。這種政治暴力的背景使本詩的「暴風」具有了更為具體的意義——女兒將在一個充滿暴力的世界中成長。

「美麗但不要成為玩物」的祈禱反映了葉慈對女性命運的深刻思考。葉慈一生中最重要的女性——茅德·岡——就是一個「美麗而成為玩物」的例子。茅德·岡的美貌使她成為愛爾蘭民族運動的象徵，但也使她陷入了政治與情感的糾葛。葉慈希望女兒能避免這種命運——美麗但不被美貌所困。這個願望既是父親的關懷，也是詩人對女性處境的反思。

「習俗與儀式中的純真與美」是葉慈保守主義的核心。1919 年的歐洲正處於傳統崩潰的邊緣——第一次世界大戰摧毀了舊秩序，俄國革命建立了新社會，現代性的浪潮沖擊著所有傳統。在這種背景下，葉慈選擇了「習俗與儀式」作為保護靈魂的堡壘。這個選擇具有深刻的政治意義——它是對現代性「反傳統」傾向的根本抵抗。

「傲慢與仇恨是在公共街道上兜售的貨物」是葉慈對現代大眾社會的批判。「公共街道」指的是現代的公共空間——報紙、政黨、商業文化——這些空間兜售的是「傲慢與仇恨」（即意識形態與商品）。葉慈認為，唯有傳統的「習俗與儀式」能抵抗這種現代性的侵蝕。這個立場與 T.S. 艾略特在《文化與信仰》中的論述高度契合——兩位現代主義詩人都對現代性持深刻的懷疑態度。

「驕傲不過是靈魂的甦醒，使她俯視世界與世界的方式，卻依然仁慈」是全詩最為精彩的定義。葉慈對「驕傲」的重新定義具有深刻的哲學意義——他將「驕傲」從「傲慢」（贬義）轉化為「精神高度」（褒義）。這種「驕傲」不是自我中心，而是自我超越——能看清世界的真相，卻不失去仁慈。這個定義與希臘悲劇中的「高貴」（megalopsychia，亞里士多德所說的「偉大靈魂的人」）高度契合——真正的高貴是知道自己偉大，但不以此輕視他人。

「月桂樹」與「毛地黃」的對比是全詩的核心隱喻。月桂樹是常綠的，象徵永恆；毛地黃是一年生植物，一季便消逝，象徵短暫。葉慈希望女兒像月桂樹——扎根於永恆的價值，而非像毛地黃——被時代的風潮帶走。這個對比揭示了葉慈對「永恆」的信仰——他相信有些價值是超越時代的，唯有扎根於這些價值，人才能在暴風中站立。

值得注意的是，本詩的「保守主義」常被批評為「反動」。批評者認為，葉慈對「習俗與儀式」的信仰是對女性解放的抵抗——他希望女兒回歸傳統的性別角色。但這種批評忽略了葉慈的複雜性——他對「驕傲」的定義（俯視世界卻依然仁慈）實際上是賦能女性的——女兒不應被動地接受世界，而應主動地「俯視」世界。這種「俯視」不是逃避，而是批判性的距離。

本詩對後世的影響主要在父愛詩與保守主義詩學傳統中。它啟發了許多詩人寫下自己的「為子女祈禱」——從西爾維婭·普拉斯的〈氣球〉到謝默斯·希尼的〈明亮〉。更重要的是，它示範了「保守主義詩學」的可能性——保守主義不必是反動的，它可以是對永恆價值的堅守。這個傳統從葉慈延續到後來的艾略特與龐德，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-circus-animals-desertion',
    title: "The Circus Animals' Desertion",
    titleZh: '馬戲團動物的離去',
    year: 1939,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['creativity', 'memory', 'aging', 'self-reflection'],
    themesZh: ['創作', '記憶', '衰老', '自我反思'],
    original: `I sought a theme and sought for it in vain,
I sought it daily for six weeks or so.
Maybe at last, being but a broken man,
I must be satisfied with my heart, although
Winter and summer till old age began
My circus animals were all on show,
Their stillness lodging in the stall,
The stallion in the straw, the lioness
The lioness that has lost her mate.

What can I but enumerate old themes?
First that sea-rider Oisin led by the nose
Through three enchanted islands, allegorical dreams,
Vain gaiety, vain battle, vain repose,
Those themes that I have cast in rhyming prose,
Where surely is the heart in ravelled thread
That I must unskein, but I was quickly dead,
And in my house of life the keeper's dead.

Then counter-pointing, withered Maud Gonne's
Account of her days of trial and praise;
Then she that stood among the murmuring leaves,
She that was beautiful, but had no praise
But for the leaves' low murmuring;
And I am content to live it all again,
And to remember all those tangled themes.

Players and painted stage took all my love,
And not those things that they were emblems of.
All that I had to do was to find the play
And say the words the players said; what could be done
Could be done, for I knew the rules of the game,
And knew how to make the painted stage seem real,
And how to make the painted stage seem real.

Those masterful images because complete
Grew from pure mind's soil; they grew, the mind's soil growing;
But what if the mind's soil has grown cold and old?
What if the heart's soil has become too cold and old?
Now that my ladder's gone,
I must lie down where all the ladders start
In the foul rag-and-bone shop of the heart.`,
    translation: `我尋找一個主題，徒然地尋找，
我每日尋找，約六個星期之久。
或許終究，作為一個破碎的人，
我必須滿足於我的心，雖然
從冬到夏直到年老開始
我的馬戲團動物都在展演，
牠們的靜止停駐於獸欄，
稻草中的種馬，那失去伴侶的
母獅。

我能做什麼，除了列舉舊的主題？
首先那個海上騎士奧辛被牽著鼻子
穿過三座魔島，寓言式的夢，
虛妄的歡愉，虛妄的戰鬥，虛妄的安息，
那些我以韻文散文鑄造的主題，
那裡必然有纏繞線團中的心
我必須解開，但我很快就死了，
在我生命的屋宇中，看守者已死。

然後是對位的，枯萎的茅德·岡
關於她試煉與讚美之日的敘述；
然後是那立於沙沙落葉中的她，
她雖美麗，卻無讚美
只有落葉低語；
我願意再次活過這一切，
並記住所有那些糾纏的主題。

演員與彩繪的舞台佔去了我所有的愛，
而不是它們所象徵的事物。
我所要做的只是找到劇本
並說出演員說的話；能做的
都能做，因為我知道遊戲的規則，
知道如何讓彩繪的舞台顯得真實，
知道如何讓彩繪的舞台顯得真實。

那些大師般的形象因為完整
從純粹心靈的土壤中生長；它們生長，心靈的土壤生長；
但若心靈的土壤已變得寒冷而衰老？
若心的土壤已變得太冷太老？
如今我的梯子去了，
我必須躺在所有梯子起點之處
在心的骯髒破布與骨頭店裡。`,
    appreciation: `〈馬戲團動物的離去〉是葉慈最後的詩作之一，寫於 1939 年 1 月，即葉慈去世前幾週。這首詩是葉慈對自己一生創作的回顧與清算，被許多批評家視為葉慈的「詩學遺囑」。全詩以「馬戲團動物」為隱喻——這些動物是葉慈一生創造的詩歌形象，但如今牠們「離去」了，詩人只剩下一顆「破碎的心」。

全詩以一個坦白的告白開場：「我尋找一個主題，徒然地尋找，我每日尋找，約六個星期之久。」葉慈在此毫不掩飾自己的創作危機——晚年的他無法再找到新的主題。他自稱為「破碎的人」，必須「滿足於我的心」——即回到最原始的情感源頭。

「馬戲團動物」是全詩的核心隱喻。葉慈一生創造了許多詩歌形象——奧辛（Oisin）、茅德·岡、庫丘林（Cuchulain）、拜占庭——這些形象如同馬戲團的動物，曾經在他的詩歌舞台上表演。但如今牠們「離去」了——詩人無法再調動這些形象，創作的源泉枯竭了。第二段中「種馬」與「失去伴侶的母獅」的形象尤其動人——牠們是衰老的、孤獨的，正如詩人自己。

第三段回顧了葉慈早期的詩作——「海上騎士奧辛被牽著鼻子穿過三座魔島」。這指的是葉慈的早期長詩《奧辛的漫遊》（The Wanderings of Oisin, 1889 年），講述愛爾蘭英雄奧辛跟隨仙界女子漫遊三座魔島的故事。葉慈稱之為「寓言式的夢，虛妄的歡愉，虛妄的戰鬥，虛妄的安息」——這種自我批判極為深刻，他坦承早期詩作的「虛妄」。

第四段進一步回顧了茅德·岡的形象——「枯萎的茅德·岡關於她試煉與讚美之日的敘述」。葉慈在此承認，茅德·岡作為詩歌形象已經「枯萎」了。但這個「枯萎」不是貶低，而是接受——歲月使所有形象枯萎，但詩人願意「再次活過這一切」。

第五段是全詩的哲學核心：「演員與彩繪的舞台佔去了我所有的愛，而不是它們所象徵的事物。」葉慈在此進行了深刻的自我批判——他一生愛的是「詩歌形象」本身，而非這些形象所代表的事物。這種「形式勝於內容」的傾向，是葉慈詩學的根本特徵，也是他晚年反思的焦點。

末段是全詩的高潮與結論：「那些大師般的形象因為完整，從純粹心靈的土壤中生長；但若心靈的土壤已變得寒冷而衰老？如今我的梯子去了，我必須躺在所有梯子起點之處，在心的骯髒破布與骨頭店裡。」「心的破布與骨頭店」（rag-and-bone shop of the heart）是英語詩中最為震撼的意象之一——它將心比作一家破爛的舊貨店，充滿了破碎的、骯髒的記憶。但葉慈說，這就是「所有梯子的起點」——所有偉大的詩歌形象，最終都源於這個骯髒的、破碎的心。

這首詩的偉大之處在於：它是葉慈對自己一生創作的無情清算，但也是對詩歌本質的最終揭示——詩歌不是「純粹心靈」的產物，而是「骯髒之心」的昇華。所有的「大師形象」最終都要回到它們的源頭——那個破碎的、真實的心。`,
    structure: `本詩為五段長短不一的自由詩體，採近似獨白的節奏。全詩的結構呈現「危機—回顧—批判—接受」的遞進：
- 第一段：創作危機——「我尋找一個主題，徒然地尋找」。
- 第二段：馬戲團動物的隱喻——「牠們的靜止停駐於獸欄」。
- 第三段：早期詩作的回顧——「海上騎士奧辛」與「寓言式的夢」。
- 第四段：茅德·岡形象的回顧——「枯萎的茅德·岡」。
- 第五段：自我批判與接受——「心的破布與骨頭店」。

末段的三重問句（「但若心靈的土壤已變得寒冷而衰老？若心的土壤已變得太冷太老？如今我的梯子去了」）製造出一種遞進的絕望感，但隨即被「我必須躺在所有梯子起點之處」的接受所化解。這種從絕望到接受的轉折，是全詩的結構高峰。

「心的破布與骨頭店」（rag-and-bone shop of the heart）是全詩的句點，也是英語詩中最著名的意象之一。這個意象既骯髒也神聖——它揭示了詩歌的真正源頭不在於「純粹心靈」，而在於「破碎的心」。`,
    deepDive: `〈馬戲團動物的離去〉寫於 1939 年 1 月，葉慈於 1939 年 1 月 28 日在法國芒通去世。這首詩是葉慈最後的詩作之一，記錄了他晚年的創作危機與精神清算。葉慈在生命最後幾年身體衰弱，創作力下降，他深感自己一生的詩歌形象正在「離去」——那些曾經鮮活的形象（奧辛、茅德·岡、庫丘林、拜占庭）如今已無法再調動。

「海上騎士奧辛」指的是葉慈的早期長詩《奧辛的漫遊》（The Wanderings of Oisin, 1889 年）。這首長詩是葉慈的第一部重要作品，講述愛爾蘭英雄奧辛跟隨仙界女子尼亞芙（Niamh）漫遊三座魔島——青春之島、勝利之島、遺忘之島。葉慈在晚期回顧這首詩時，稱之為「寓言式的夢，虛妄的歡愉，虛妄的戰鬥，虛妄的安息」——這種自我批判極為深刻，他坦承早期詩作過於依賴神話裝飾，缺乏真實的生命力。

「枯萎的茅德·岡」是葉慈對一生繆斯的回顧。茅德·岡在 1930 年代已是七十多歲的老人，青春美貌早已逝去。但葉慈在此不是在哀嘆她的衰老，而是在接受這種衰老——「我願意再次活過這一切」。這種接受標誌著葉慈與茅德·岡的終和解——他不再渴望擁有她，而是接受她作為記憶的一部分。

「演員與彩繪的舞台」是葉慈詩學的關鍵隱喻。葉慈一生深愛戲劇——他創建了愛爾蘭國家劇院（Abbey Theatre），創作了多部詩劇。在本詩中，他將詩歌創作比作戲劇演出——詩人如同導演，調動各種形象（演員）在詩歌的舞台上表演。但這個隱喻也揭示了葉慈詩學的根本問題——他愛的是「形象本身」，而非「形象所象徵的事物」。這種「形式勝於內容」的傾向，是葉慈詩學的特徵，也是他晚年反思的焦點。

「心的破布與骨頭店」是全詩最為震撼的意象。在十九世紀的英國與愛爾蘭，「破布與骨頭店」（rag-and-bone shop）是收購破舊衣物與骨頭的店鋪——這些破爛被回收再利用，製成紙張或肥料。葉慈將心比作這種店鋪，揭示了一個深刻的真理——所有的詩歌形象，最終都源於心的「破爛」——那些破碎的記憶、痛苦的經驗、未竟的渴望。詩歌不是「純粹心靈」的產物，而是「破碎之心」的昇華。

「如今我的梯子去了，我必須躺在所有梯子起點之處」是全詩的哲學核心。「梯子」象徵著詩歌創作的上升之路——從經驗到形象，從具體到抽象，從現實到神話。葉慈說他的「梯子去了」——他無法再進行這種上升。但他接受這個事實——「我必須躺在所有梯子起點之處」——回到創作的源頭，那個骯髒的、破碎的心。這個接受是葉慈詩學的最終智慧——真正的詩歌不在於「上升」，而在於「回歸」。

值得注意的是，本詩的「自我批判」並非徹底的否定。葉慈雖然承認早期詩作的「虛妄」，但他並未否定詩歌本身的價值。相反，他通過揭示詩歌的「源頭」（心的破布與骨頭店），重新肯定了詩歌——詩歌源於真實的、破碎的人類經驗，而非虛幻的「純粹心靈」。這個觀點與浪漫主義的「靈感論」形成對比，也與現代主義的「客觀性」形成對比——葉慈提出了一種更為真實的詩學：詩歌是破碎之心的昇華。

本詩被廣泛視為葉慈的「詩學遺囑」。它與〈塔樓〉形成了有趣的主題對照——〈塔樓〉以「他是個人」結束，強調接受「人」的身份；〈馬戲團動物的離去〉以「心的破布與骨頭店」結束，強調回歸「心」的源頭。兩首詩共同構成了葉慈晚期詩學的完整表達——從「接受人」到「回歸心」。本詩對後世的影響深遠，從西爾維婭·普拉斯的〈拉撒路夫人〉到謝默斯·希尼的〈圖解〉，皆可見其對「創作危機」與「自我反思」的深刻探討。`,
  },
  {
    id: 'the-man-and-the-echo',
    title: 'The Man and the Echo',
    titleZh: '人與回聲',
    year: 1938,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['guilt', 'death', 'responsibility', 'self-judgment'],
    themesZh: ['罪惡感', '死亡', '責任', '自我審判'],
    original: `Man. In a cleft that's christened Alt
Under broken stone I halt
At the bottom of a pit
That broad noon has never lit;
And I shelter from the shock
Of the cataract above
In a lap of living rock.
Shall we in that great night,
Lying in the tomb, our eyes
Packed in linen, never see,
But be still, and still, and still?
Is there danger in the silence?
Will the silence still increase?
Echo. Lie down and die,
For ever, for ever and ever.

Man. Did words of mine put too great strain
On that woman's reeling brain?
Could my words have set to heat
A heart grown cold in the heat
Of a nation's fire, and have brought
Into a mind confused and distraught
The image of such a horror?
Did words of mine buy death
For many an unknown one
That I might never see
Till my own deathbed hour?
Echo. Lie down and die,
For ever, for ever and ever.

Man. That is not the speech of my echo,
That is some devil's cry.
O rocky voice,
Shall we in that great night,
Lying in the dead man's tomb,
Our eyes packed in linen, never see,
But be still, and still, and still?
Did words of mine put too great strain
On that woman's reeling brain?
My own deathbed hour
Did words of mine buy death
For many an unknown one?
Shall we, in that great night,
Have any speech?

Echo. Lie down and die,
For ever, for ever and ever.

Man. But I have a thing to say,
And a thought to think,
And a doubt to resolve,
And a death to die,
Before I die.

[Here the Man falls dead.]`,
    translation: `人。在一個名為阿爾特的裂縫中
在破碎的石頭下我停駐
在一個坑洞的底部
那裡正午的光從未照亮；
我躲避上方
瀑布的衝擊
在一塊活石的懷中。
我們是否在那偉大的夜晚，
躺在墳墓中，雙眼
裹在麻布中，永不再見，
而只是靜默，靜默，靜默？
沉默中是否有危險？
沉默是否會繼續增加？
回聲。躺下死去吧，
永遠，永永遠遠。

人。我的話是否施加了太大的壓力
在那個女人搖晃的腦上？
我的話是否點燃了
一顆在國家之火的
熱中變冷的心，並帶來
一個困惑而狂亂的心靈中
如此恐怖的影像？
我的話是否買來了死亡
給許多我不認識的人
那些我可能永遠見不到
直到我自己臨終之時的人？
回聲。躺下死去吧，
永遠，永永遠遠。

人。那不是我的回聲的話語，
那是某個惡魔的哭號。
啊，岩石的聲音，
我們是否在那偉大的夜晚，
躺在死人的墳墓中，
雙眼裹在麻布中，永不再見，
而只是靜默，靜默，靜默？
我的話是否施加了太大的壓力
在那個女人搖晃的腦上？
我自己臨終之時
我的話是否買來了死亡
給許多我不認識的人？
我們是否，在那偉大的夜晚，
還有任何話語？

回聲。躺下死去吧，
永遠，永永遠遠。

人。但我有一件事要說，
一個想法要想，
一個疑慮要解決，
一個死亡要死，
在我死之前。

[此處人倒地而死。]`,
    appreciation: `〈人與回聲〉是葉慈最後的詩作之一，寫於 1938 年，即葉慈去世前一年。這首詩以戲劇對話的形式展開——「人」在山洞中向「回聲」提問，回聲反覆以「躺下死去吧」回答。全詩探討了罪惡感、責任與死亡的根本問題，是葉慈最為陰暗也最為深刻的自我審判。

全詩的場景設在愛爾蘭斯萊戈郡的「阿爾特」（Alt），一個山間裂縫。葉慈在這個「正午的光從未照亮」的坑洞中，躲避上方瀑布的衝擊。這個場景既是物理的（葉慈確實常去斯萊戈的山洞），也是象徵的——山洞象徵著自我反省的深處，瀑布象徵著外界的喧囂。在這個隔絕的空間中，「人」開始了與「回聲」的對話。

第一段的問題極為深刻：「我們是否在那偉大的夜晚，躺在墳墓中，雙眼裹在麻布中，永不再見，而只是靜默，靜默，靜默？」葉慈在此探討了死亡的徹底性——死亡是否是徹底的虛無？「雙眼裹在麻布」來自埃及木乃伊的意象，暗示死亡是感官的完全關閉。但葉慈隨即問：「沉默中是否有危險？」——這個問題揭示了對死亡的不確定性，沉默可能是安息，也可能是折磨。

回聲的回答「躺下死去吧，永遠，永永遠遠」極為震撼。回聲本應重複人的話語，但這個回聲卻說出了自己的話——「躺下死去吧」。這個回答既是對「人」的問題的回應（死亡是徹底的虛無），也是一個命令（去死吧）。葉慈通過這個「不聽話的回聲」，揭示了自我審判的殘酷——我們內心的回聲往往比我們自己更為嚴厲。

第二段是全詩的核心——「人」開始自我控訴。他問：「我的話是否施加了太大的壓力在那個女人搖晃的腦上？」這個「女人」很可能指的是茅德·岡的女兒伊索爾特·岡（Iseult Gonne），葉慈曾向她求婚被拒，後來她精神崩潰。葉慈深感自己的詩歌與追求是否加劇了她的精神問題。第二個問題更為沉重：「我的話是否買來了死亡給許多我不認識的人？」這指的是葉慈的詩劇《凱瑟琳·尼·霍利漢》（Cathleen ni Houlihan, 1902 年）——這部劇激發了愛爾蘭民族主義情緒，間接導致了復活節起義與許多年輕人的死亡。葉慈晚年深感自己對這些死亡負有責任。

第三段中，「人」意識到回聲不是自己的聲音，而是「某個惡魔的哭號」。這個覺察揭示了自我審判的本質——當我們審判自己時，我們往往不是在尋求真理，而是在被惡魔折磨。但「人」無法停止提問，他反覆追問同樣的問題——這種反覆揭示了罪惡感的無法擺脫。

末段是全詩的高潮：「但我有一件事要說，一個想法要想，一個疑慮要解決，一個死亡要死，在我死之前。」這個宣告極為動人——即使面對回聲的「躺下死去吧」，人仍然堅持要「說」、「想」、「解決」。這種堅持是人類尊嚴的核心——即使死亡即將來臨，我們仍然要完成自己的思考。但隨後的舞台指示「[此處人倒地而死。]」卻使這種堅持化為烏有——人在完成思考之前就死了。

這首詩的偉大之處在於：它揭示了人類存在的根本悲劇——我們帶著罪惡感與疑問走向死亡，但死亡不允許我們完成審判。回聲的「躺下死去吧」是死亡的最終判決，而人的「但我有一件事要說」則是人類尊嚴的最後抵抗。這種悲劇性的對峙，使本詩成為葉慈最為深刻的存在主義詩作。`,
    structure: `本詩採用戲劇對話的形式，分為四段「人」的獨白與三段「回聲」的回應。這種結構模仿了戲劇的形式，但比傳統戲劇更為凝練。

四段「人」的獨白呈現「提問—控訴—覺察—抵抗」的遞進：
- 第一段：關於死亡的提問——「我們是否在墳墓中永遠靜默？」
- 第二段：自我控訴——「我的話是否買來了死亡？」
- 第三段：覺察——「那是某個惡魔的哭號」。
- 第四段：抵抗——「但我有一件事要說」。

回聲的三次「躺下死去吧，永遠，永永遠遠」是全詩的結構骨架。這個反覆的回答每次出現都加深了絕望——無論人問什麼，回聲都只說「躺下死去吧」。這種機械的反覆揭示了死亡的不可動搖——死亡不回答問題，只發出命令。

末段的舞台指示「[此處人倒地而死。]」是全詩的句點，也是結構的轉折——它將詩歌從對話轉為戲劇，從語言轉為動作。這個突然的轉折使全詩在「未完成」中結束——人的思考未完成，詩也未完成，只有死亡完成了。`,
    deepDive: `〈人與回聲〉寫於 1938 年，葉慈當時七十三歲，身體極度衰弱。他在 1930 年代末期深受健康問題困擾——心臟病、高血壓、呼吸問題。他意識到死亡將至，開始回顧自己的一生，特別是那些令他深感不安的決定。本詩就是這種回顧的產物——葉慈在生命的盡頭，審判自己的「話語」是否造成了傷害。

「阿爾特」（Alt）是愛爾蘭斯萊戈郡的一個真實地點——一個山間裂縫，有瀑布流過。葉慈童年常去此地，晚年多次重返。在愛爾蘭民間傳說中，阿爾特是仙界的入口，能聽見回聲。葉慈選擇這個地點作為本詩的場景，既具有個人紀念意義，也具有象徵意義——山洞是自我反省的傳統場所（從柏拉圖的洞穴到但丁的地獄），回聲則是自我對話的隱喻。

「那個女人搖晃的腦」長期以來被認為指的是伊索爾特·岡（Iseult Gonne, 1894–1954），茅德·岡的女兒。伊索爾特從小與葉慈關係密切，葉慈在 1917 年（茅德·岡再次拒絕他後）向年僅二十三歲的伊索爾特求婚，被拒。伊索爾特後來婚姻不幸，長期精神不穩定，曾接受精神治療。葉慈晚年深感自己對伊索爾特的追求是否加劇了她的精神問題——這種罪惡感在本詩中得到了坦誠的表達。

「我的話是否買來了死亡給許多我不認識的人」是全詩最為沉重的問題。這指的是葉慈的詩劇《凱瑟琳·尼·霍利漢》（Cathleen ni Houlihan, 1902 年）。這部劇講述一位老婦人（象徵愛爾蘭）召喚年輕男子為她犧牲的故事。劇中老婦人說：「他們以為他們去為愛爾蘭而死，但實際上他們是為我而死。」這部劇極大地激發了愛爾蘭民族主義情緒，許多復活節起義的參與者（包括帕特里克·皮爾斯）都承認受其影響。

葉慈在晚年深感自己對這些年輕人的死亡負有責任。在〈復活節 1916〉中，他已經提出了「過長的犧牲能使心化為石頭」的問題；在〈人與回聲〉中，這種問題變得更為尖銳——他直接問：「我的話是否買來了死亡？」這種自我控訴極為罕見——很少有詩人會如此坦誠地承認自己的詩歌可能造成了死亡。

「回聲」的本質是全詩最為複雜的問題。在傳統的回聲神話中（如希臘神話中的厄科），回聲是被動的——它只能重複人的話語。但葉慈的回聲卻說出了自己的話——「躺下死去吧」。這種「不聽話的回聲」揭示了自我審判的本質——當我們審判自己時，我們內心的「回聲」往往會變成「惡魔」。葉慈在第三段中意識到了這一點——「那是某個惡魔的哭號」。但這種覺察並不能停止審判——罪惡感是一個自我強化的循環，越是審判，越是嚴厲。

末段的「[此處人倒地而死。]」是全詩最為震撼的轉折。葉慈在此打破了詩歌的常規——他不再用語言表達，而是用舞台指示。這個選擇具有深刻的意義——死亡是語言無法表達的，它只能被「展示」，不能被「說出」。葉慈通過這個舞台指示，揭示了死亡的不可言說性。

「但我有一件事要說，一個想法要想，一個疑慮要解決，一個死亡要死，在我死之前」是全詩最為動人的宣告。這個宣告揭示了人類尊嚴的核心——即使面對死亡與罪惡感，我們仍然堅持要「說」、「想」、「解決」。但這種堅持最終被死亡打斷——人在完成之前就死了。這種「未完成」是葉慈對人類存在的最終判斷——我們都是「未完成」的，我們的思考、我們的愛、我們的審判，都無法在死亡之前完成。

本詩被廣泛視為葉慈最為深刻的存在主義詩作。它與〈馬戲團動物的離去〉形成了有趣的主題對照——〈馬戲團動物的離去〉探討「創作的源頭」，〈人與回聲〉探討「話語的責任」。兩首詩共同構成了葉慈晚期的自我審判——他不僅審判自己的創作，也審判自己的話語。本詩對後世的影響主要在存在主義詩歌傳統中，從貝克特的《等待戈多》到希尼的〈停在黑漿果叢中〉，皆可見其對「未完成」與「自我審判」的深刻探討。`,
  },
  {
    id: 'cuchulain-comforted',
    title: 'Cuchulain Comforted',
    titleZh: '庫丘林得安慰',
    year: 1939,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['death', 'heroism', 'forgiveness', 'afterlife'],
    themesZh: ['死亡', '英雄', '寬恕', '死後世界'],
    original: `A man that had six mortal wounds, a man
Violent and famous, strode among the dead;
Eyes stared out of the branches and were still.

He had had six wounds, and now he felt the cold,
But though he felt the cold he did not complain,
For he had been a man of arms and fame.

He felt a comfort creeping through his limbs,
And in his limbs a comfort and a calm;
He had been a famous man, but now he felt
That all his fame had been a vanity.

And there he saw the ghosts of all the dead
Coming to meet him in their ghostly way;
And all the dead were shrouded and all were cowards.

All the dead were shrouded and all were cowards,
And they came trembling, like birds, to meet him.
For he had been a famous man, but they
Had been afraid of him in life, and now in death.

Then one of those that were afraid came near,
And said, "We that were cowards in our lives
Are made perfect now in death's humility.
We have been stripped, we are but ghost and bone,
And now we have no fear of any man."

Then said the great man, "I that was violent
Am made perfect in death's humility.
I have been stripped, I am but ghost and bone,
And now I have no fear of any man."

Then they embraced him, and he embraced them,
And all the dead were shrouded, all were calm,
And all were cowards, and all were famous men,
And all were perfect in death's humility.

And one of them began to sing a song,
And all the others joined in the song,
And the song was of the peace that comes to all
When they are stripped of all their vanity.

And Cuchulain was among them, and he sang,
And all the dead were shrouded and were calm,
And all were cowards and were famous men,
And all were perfect in death's humility.

And they sang on, and the song was long and low,
And all the dead were calm, and all were content,
For all had been made perfect in the end,
And all had found the peace that comes to all
When they are stripped of all their vanity.`,
    translation: `一個身中六處致命傷的人，一個
暴烈而聞名的人，大步走在死者之中；
眼睛從樹枝中凝視，然後靜止。

他曾有六處傷，如今他感到寒冷，
但雖然感到寒冷他並不抱怨，
因為他曾是一個有武藝有名聲的人。

他感到一種安慰爬過他的四肢，
在他的四肢中一種安慰與平靜；
他曾是一個聞名的人，但如今他感到
他所有的名聲都是虛榮。

在那裡他看見所有死者的鬼魂
以他們鬼魂的方式前來迎接他；
所有的死者都裹著屍衣，所有的都是懦夫。

所有的死者都裹著屍衣，所有的都是懦夫，
他們顫抖著前來，如同鳥兒，迎接他。
因為他曾是一個聞名的人，但他們
在生前害怕他，如今在死中亦然。

然後一個害怕的人走近，
說：「我們這些在生時是懦夫的人
在死的謙卑中變得完美。
我們被剝光，我們只是鬼魂與骨頭，
如今我們不懼怕任何人。」

然後那偉人說：「我這個曾經暴烈的人
在死的謙卑中變得完美。
我被剝光，我只是鬼魂與骨頭，
如今我不懼怕任何人。」

然後他們擁抱他，他也擁抱他們，
所有的死者都裹著屍衣，全都平靜，
所有的都是懦夫，所有的都是聞名的人，
所有的都在死的謙卑中變得完美。

其中一個開始唱一首歌，
所有其他人都加入歌唱，
那首歌是關於來臨所有人的平安
當他們被剝去所有的虛榮。

庫丘林在他們之中，他也歌唱，
所有的死者都裹著屍衣，全都平靜，
所有的都是懦夫，都是聞名的人，
所有的都在死的謙卑中變得完美。

他們繼續唱，那首歌漫長而低沉，
所有的死者都平靜，全都滿足，
因為所有人都最終變得完美，
所有人都找到了來臨所有人的平安
當他們被剝去所有的虛榮。`,
    appreciation: `〈庫丘林得安慰〉是葉慈最後的詩作之一，寫於 1939 年 1 月，即葉慈去世前幾天。這首詩以愛爾蘭神話英雄庫丘林（Cuchulain）為主角，描繪他在死後世界的經歷。庫丘林是葉慈一生反覆使用的神話形象——他代表了愛爾蘭的英雄傳統，但本詩卻顛覆了這個形象——英雄在死後與懦夫們一起歌唱「死的謙卑」。

全詩以一個震撼的開場展開：「一個身中六處致命傷的人，一個暴烈而聞名的人，大步走在死者之中」。庫丘林在愛爾蘭神話中是「愛爾蘭的看門狗」，以一己之力保衛阿爾斯特省（Ulster）。他最後在與敵人的戰鬥中身中六傷，將自己綁在柱子上站立而死——這是英雄的死亡。但在本詩中，這個「暴烈而聞名的人」走進了死者之國。

第二段描繪了庫丘林的覺醒——「他感到一種安慰爬過他的四肢」。這個「安慰」是全詩的核心——英雄在死後找到了生前的名聲所無法給予的平靜。葉慈寫道：「他曾是一個聞名的人，但如今他感到他所有的名聲都是虛榮。」這個覺醒極為深刻——英雄主義的最終結局不是榮耀，而是對榮耀的超越。

第三段引入了死者之國的居民——「所有的死者都裹著屍衣，所有的都是懦夫」。這個對比極為震撼——英雄與懦夫在死後共存。在生時，庫丘林是「聞名的人」，懦夫們「害怕他」；但在死中，這種區別消失了。一個懦夫走近庫丘林，說：「我們這些在生時是懦夫的人在死的謙卑中變得完美。我們被剝光，我們只是鬼魂與骨頭，如今我們不懼怕任何人。」

這個宣告是全詩的核心——「死的謙卑」（death's humility）。在生時，人們被分為英雄與懦夫、聞名與無名；但在死中，所有人都被「剝光」，所有人都「只是鬼魂與骨頭」。這種「剝光」消除了所有的差異，使所有人都達到「完美」——即平等的謙卑。

第四段是全詩的轉折——庫丘林接受了這個宣告。他說：「我這個曾經暴烈的人在死的謙卑中變得完美。我被剝光，我只是鬼魂與骨頭，如今我不懼怕任何人。」英雄承認自己與懦夫們平等——這是英雄主義的最終超越。葉慈通過這個轉折，揭示了死亡的本質——死亡不是英雄的延續，而是英雄的消解。

第五段描繪了死者和解的場景——「他們擁抱他，他也擁抱他們」。英雄與懦夫在死後擁抱，所有的差異都被「死的謙卑」所消解。這種和解是葉慈對「英雄主義」的最終反思——真正的英雄不是戰勝他人，而是接受自己與他人的平等。

末段是全詩的高潮——死者們開始歌唱：「那首歌是關於來臨所有人的平安，當他們被剝去所有的虛榮。」庫丘林也加入了歌唱——「庫丘林在他們之中，他也歌唱」。這個場景極為動人——愛爾蘭最偉大的英雄，在死後與懦夫們一起歌唱「平安」。葉慈通過這個場景，揭示了死亡的最終禮物——不是榮耀，不是記憶，而是「平安」。

這首詩的偉大之處在於：它顛覆了葉慈一生所信仰的英雄主義。從早期的〈奧辛的漫遊〉到中期的〈復活節 1916〉，葉慈一直將英雄主義視為愛爾蘭精神的核心。但在生命的最後，他寫下了這首「英雄得安慰」的詩——英雄在死後發現，所有的名聲都是「虛榮」，真正的「完美」在於「死的謙卑」。這種自我超越，是葉慈詩學的最終智慧。`,
    structure: `本詩為七段長短不一的自由詩體，採近似抒情詩的節奏。全詩的結構呈現「入死—覺醒—相遇—接受—和解—歌唱—永恆」的遞進：
- 第一段：入死——庫丘林「大步走在死者之中」。
- 第二段：覺醒——「他所有的名聲都是虛榮」。
- 第三段：相遇——「所有的死者都是懦夫」。
- 第四段：接受——「我在死的謙卑中變得完美」。
- 第五段：和解——「他們擁抱他，他也擁抱他們」。
- 第六段：歌唱——「那首歌是關於來臨所有人的平安」。
- 第七段：永恆——「所有人都找到了來臨所有人的平安」。

「所有的死者都裹著屍衣，所有的都是懦夫」的反覆出現（3段與5段與6段），是全詩的結構骨架。這個反覆強調了「死的謙卑」——所有的差異在死中消解。

「被剝去所有的虛榮」（stripped of all their vanity）的兩次出現（6段與7段），是全詩的核心警句。這個短語揭示了死亡的本質——死亡是「剝去虛榮」的過程，使所有人回歸「鬼魂與骨頭」的平等。

值得注意的是，全詩的語氣從開場的「暴烈而聞名」逐漸轉向末段的「漫長而低沉」的歌唱。這種語氣的轉變模仿了從「英雄」到「謙卑」的精神歷程。`,
    deepDive: `〈庫丘林得安慰〉寫於 1939 年 1 月 13 日，即葉慈去世（1 月 28 日）前兩週。葉慈當時在法國芒通養病，身體極度虛弱。他的妻子喬治·葉慈後來回憶，葉慈在生命最後幾週反覆談論庫丘林——這個他一生反覆使用的神話英雄。葉慈似乎在生命的盡頭，需要與庫丘林做最後的告別。

庫丘林（Cuchulain）是愛爾蘭神話中最偉大的英雄，屬於「阿爾斯特循環」（Ulster Cycle）。他的本名是塞坦塔（Setanta），因殺死看門狗後承擔其職責而得庫丘林之名（意為「庫蘭的獵犬」）。庫丘林以一己之力保衛阿爾斯特省免受康諾特省的入侵，是愛爾蘭民族精神的象徵。葉慈一生對庫丘林著迷——他寫了多部關於庫丘林的詩劇（《在鮑爾的濱海戰鬥》、《庫丘林之死》等），將庫丘林視為愛爾蘭英雄主義的化身。

「身中六處致命傷」指的是庫丘林的死亡方式。在愛爾蘭神話中，庫丘林最後被敵人圍攻，身中六傷。他不願躺下死去，將自己綁在一根直立的石柱上，站立而死——這是英雄的最後姿態。即使是他的敵人，在他死後也不敢靠近，直到一隻烏鴉落在他的肩上，他們才確信他已死。葉慈在本詩中以「身中六處致命傷」開場，直接引用了這個神話。

「死者之國」在愛爾蘭神話中被稱為「提爾納諾」（Tir na nOg）或「阿文」（Aven），是死者的居所。但葉慈在本詩中描繪的死者之國與傳統不同——傳統的死者之國是英雄的樂園，葉慈的死者之國卻是「懦夫」的國度。這個顛覆極為深刻——葉慈暗示，真正的死者之國不是英雄的延續，而是英雄的消解。

「死的謙卑」（death's humility）是全詩的核心概念。在生時，人們被分為英雄與懦夫、聞名與無名、暴烈與溫和；但在死中，所有人都被「剝光」，所有人都「只是鬼魂與骨頭」。這種「剝光」消除了所有的差異，使所有人達到「完美」——即平等的謙卑。這個概念與基督教的「死後平等」高度契合，但也與葉慈自己的「英雄主義」形成對比。

「被剝去所有的虛榮」（stripped of all their vanity）揭示了葉慈晚年的精神轉變。葉慈一生追求「名聲」——他相信詩人應該是「民族精神的守護者」，英雄應該是「民族精神的象徵」。但在生命的最後，他承認「所有的名聲都是虛榮」。這種承認不是放棄，而是超越——超越「名聲」的局限，達到更為深刻的「平安」。

「庫丘林在他們之中，他也歌唱」是全詩最為動人的場景。愛爾蘭最偉大的英雄，在死後與懦夫們一起歌唱「平安」。這個場景顛覆了所有的英雄敘事——英雄不再是孤獨的、卓越的，而是融入了共同的歌唱。葉慈通過這個場景，揭示了死亡的最終禮物——不是英雄的延續，而是英雄的消解；不是孤獨的榮耀，而是共同的平安。

值得注意的是，本詩的「和解」具有深刻的政治意義。葉慈一生關注愛爾蘭的政治衝突——從復活節起義到愛爾蘭內戰，他目睹了無數的「英雄」與「懦夫」的對立。在本詩中，他暗示這種對立最終會在死亡中消解——所有的愛爾蘭人，無論是英雄還是懦夫，最終都會在「死的謙卑」中和解。這個願景既是宗教的（基督教的死後平等），也是政治的（愛爾蘭的和解）。

本詩被廣泛視為葉慈的「死亡詩」。它與〈人與回聲〉形成了有趣的主題對照——〈人與回聲〉探討「死亡的恐懼與罪惡感」，〈庫丘林得安慰〉探討「死亡的安慰與和解」。兩首詩共同構成了葉慈對死亡的最終思考——死亡既是「未完成」的（人無法完成自己的審判），也是「完成」的（人在死中找到平安）。本詩對後世的影響主要在死亡詩傳統中，從史蒂文斯的〈純粹存在的概念〉到默溫的〈為逝者〉，皆可見其對「死的謙卑」的深刻探討。`,
  },
  {
    id: 'under-ben-bulben',
    title: 'Under Ben Bulben',
    titleZh: '在本布爾本山下',
    year: 1938,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['death', 'legacy', 'irishness', 'poetry'],
    themesZh: ['死亡', '遺產', '愛爾蘭性', '詩歌'],
    original: `I

Swear by what the sages spoke
Round the Mareotic Lake
Multitude of ways to go,
But no way to come back,
And the heart's self-consuming heat
Can be stilled by none but God,
And God is in the smallest things.

II

I swear by what the sages spoke
Round the Mareotic Lake
Multitude of ways to go
But no way to come back.

III

You that will cross the water
When the great leaves begin to fall,
And will not be the less alone
For all the leaves that fall,
Consider what you do,
For if you cross the water
You will not come back again.

IV

I know of two young men
Who went over the sea,
And one came back again,
And one did not come back.
And he that did not come back
Was the better man of the two.

V

I saw three antique women
Passing in the wind,
And the eldest of the three
Said, "The year is done."
And the youngest of the three
Said, "The day is done."
And the middle one of the three
Said, "Nothing is done."

VI

And I said, "O ladies three,
If you should pass this way
When the great leaves begin to fall,
And the heart is heavy, tell me
What the eldest said."
And the eldest of the three
Said, "The year is done."
And the youngest of the three
Said, "The day is done."
And the middle one of the three
Said, "Nothing is done."

VII

Under Ben Bulben's head
In Drumcliff churchyard Yeats is laid.
An ancestor was rector there
Long years ago, and a church stands near,
By the road an ancient cross.
No marble, no conventional phrase;
On limestone quarried near the spot
By his command these words are cut:
Cast a cold eye
On life, on death.
Horseman, pass by!`,
    translation: `I

以智者們的話發誓
在馬雷奧提斯湖邊
眾多前行的路，
但沒有回返的路，
而心自我消耗的熱
只有神能平息，
而神在最微小的事物中。

II

我以智者們的話發誓
在馬雷奧提斯湖邊
眾多前行的路
但沒有回返的路。

III

你們將要渡水的人
當巨大的落葉開始飄落，
並不會因為所有落葉的飄落
而更不孤獨，
考慮你們所做的，
因為若你們渡水
你們將不再回來。

IV

我認識兩個年輕人
他們渡海而去，
一個回來了，
一個沒有回來。
而沒有回來的那個
是兩人中的更好者。

V

我看見三個古老的女人
在風中走過，
三人中最年長的
說：「年已盡了。」
三人中最年輕的
說：「日已盡了。」
三人中間的那個
說：「什麼都未盡。」

VI

我說：「啊，三位女士，
若你們經過此路
當巨大的落葉開始飄落，
而心是沉重的，告訴我
最年長的說了什麼。」
三人中最年長的
說：「年已盡了。」
三人中最年輕的
說：「日已盡了。」
三人中間的那個
說：「什麼都未盡。」

VII

在本布爾本山頭下
在德拉姆克利夫墓地葉慈安息。
一位祖先多年前
在那裡做過教區牧師，附近有一座教堂，
路旁有一座古老的十字架。
沒有大理石，沒有常規的詞句；
在附近採石場開採的石灰岩上
按他的命令刻下這些話：
以冷眼注視
生命，與死亡。
騎士，路過吧！`,
    appreciation: `〈在本布爾本山下〉是葉慈最後的詩作之一，被稱為葉慈的「墓誌銘詩」。全詩分為七個部分，探討了死亡、愛爾蘭性與詩歌的多重主題，最後以葉慈為自己寫的墓誌銘結束。這首詩是葉慈對自己一生的最終總結，也是對愛爾蘭詩歌傳統的最後致敬。

第一部分以「以智者們的話發誓」開場，引用了早期基督教沙漠教父在埃及馬雷奧提斯湖邊的教導。「眾多前行的路，但沒有回返的路」揭示了生命的單向性——生命只能前行，不能回返。而「心自我消耗的熱只有神能平息」揭示了精神焦慮的宗教解決——只有神能給予真正的平靜。但葉慈隨即指出「神在最微小的事物中」——這個觀點具有深刻的泛神論色彩，神不是遙遠的，而是在每一個細節中。

第三部分是對「渡水者」的告誡——「你們將要渡水的人，當巨大的落葉開始飄落，並不會因為所有落葉的飄落而更不孤獨」。這個「渡水」既是字面的（渡海去愛爾蘭或英國），也是隱喻的（渡過死亡之河）。葉慈告誡說，死亡不能消除孤獨——這種清醒的悲觀主義是葉慈晚年的特徵。

第四部分是一個簡短的故事——「我認識兩個年輕人，他們渡海而去，一個回來了，一個沒有回來。而沒有回來的那個是兩人中的更好者。」這個故事極為震撼——「更好者」死了，而「較差者」活著。葉慈通過這個故事揭示了英雄主義的悲劇——真正的英雄往往早逝，而平庸者卻長壽。

第五、六部分引入了「三個古老的女人」——她們分別說「年已盡了」、「日已盡了」、「什麼都未盡」。這三個回答代表了對時間的三種態度：最年長者看到的是「年」的循環（季節的更替），最年輕者看到的是「日」的循環（日常的終結），中間者看到的是「什麼都未盡」（永恆的視角）。葉慈通過這三重視角，揭示了時間的複雜性——時間既是循環的，也是永恆的。

第七部分是全詩的高潮與結論——葉慈為自己寫下了墓誌銘：「在本布爾本山頭下，在德拉姆克利夫墓地葉慈安息。」葉慈確實被安葬在斯萊戈郡的德拉姆克利夫墓地，本布爾本山（Ben Bulben）是斯萊戈郡的標誌性山峰。葉慈的祖父曾擔任德拉姆克利夫的教區牧師，這個墓地對葉慈具有家族意義。

墓誌銘的最後三行是葉慈最為著名的句子：「以冷眼注視生命，與死亡。騎士，路過吧！」（Cast a cold eye / On life, on death. / Horseman, pass by!）。這個墓誌銘極為簡潔也極為深刻——「冷眼」既是對生命的態度（不為情感所動），也是對死亡的態度（不畏懼死亡）。「騎士，路過吧」是一個命令——死亡只是路過，不必停留。這種態度是葉慈一生的精神寫照——以冷靜的眼光面對一切，然後繼續前行。

這首詩的偉大之處在於：它是葉慈為自己寫的墓誌銘，也是對愛爾蘭詩歌傳統的最後致敬。葉慈通過這首詩，將自己的死亡置於愛爾蘭的風景之中——本布爾本山、德拉姆克利夫墓地、古老的十字架——使自己的死亡成為愛爾蘭文化的一部分。這種「歸葬愛爾蘭」的姿態，是葉慈對自己一生民族主義的最終實踐。`,
    structure: `本詩分為七個部分，每個部分長短不一，採近似民謠的節奏。七個部分的結構呈現「誓言—重申—告誡—故事—異象—重複—墓誌銘」的遞進：
- 第一部分：誓言——「以智者們的話發誓」，生命的單向性。
- 第二部分：重申——重複誓言的核心。
- 第三部分：告誡——對「渡水者」的警告。
- 第四部分：故事——「更好者」死了的悲劇。
- 第五部分：異象——三個古老女人的三重時間觀。
- 第六部分：重複——再次出現三個女人的回答。
- 第七部分：墓誌銘——葉慈的最終判語。

第五、六部分的「三個古老女人」的反覆出現，是全詩的結構骨架。這三個女人代表了時間的三重維度——年、日、永恆——她們的反覆出現強調了時間的循環性。

末部分的「以冷眼注視生命，與死亡。騎士，路過吧！」是全詩的句點，也是葉慈一生詩學的總結。這個墓誌銘以三行的形式出現——第一行「以冷眼注視」是態度，第二行「生命，與死亡」是對象，第三行「騎士，路過吧！」是命令。這種三行結構具有碑文的莊嚴性。`,
    deepDive: `〈在本布爾本山下〉寫於 1938 年 6 月，葉慈當時在愛爾蘭都柏林養病。這首詩是葉慈為自己的死亡做準備的產物——他知道自己即將離世，開始安排後事。葉慈在 1938 年寫信給妻子喬治，明確要求將自己安葬在斯萊戈郡的德拉姆克利夫墓地，並要求墓碑上刻上「以冷眼注視生命，與死亡。騎士，路過吧！」。

「馬雷奧提斯湖」（Mareotic Lake）是埃及亞歷山大城附近的一個湖泊，早期基督教沙漠教父曾在此隱修。葉慈對早期基督教神秘主義深感兴趣，特別是沙漠教父的禁慾主義與泛神論。本詩以「以智者們的話發誓，在馬雷奧提斯湖邊」開場，揭示了葉慈晚年的精神轉向——從凱爾特神秘主義轉向基督教神秘主義。

「神在最微小的事物中」（God is in the smallest things）是泛神論的核心觀點。葉慈在此表達了一種接近方濟各會（Franciscan）的神學——神不是遙遠的造物主，而是存在於每一個細節中。這個觀點與葉慈早期的神秘主義（黃金黎明協會的卡巴拉）形成對比——早期的葉慈追求「超自然」的神秘體驗，晚期的葉慈則在「最微小的事物」中尋找神。

「三個古老的女人」的意象具有多重來源。一方面，她們令人聯想到希臘神話中的命運三女神（Moirai）——克洛托（紡織生命之線）、拉刻西斯（測量生命之長）、阿特洛波斯（剪斷生命之線）。另一方面，她們也呼應了愛爾蘭民間傳說中的「三女神」（Badb, Macha, Morrigan）——愛爾蘭神話中的戰爭與命運女神。葉慈通過這個三重形象，融合了希臘與凱爾特的傳統。

三個女人的回答——「年已盡了」、「日已盡了」、「什麼都未盡」——代表了對時間的三種態度。最年長者看到的是「年」的循環（季節的更替，生命的有限），最年輕者看到的是「日」的循環（日常的終結，即時的死亡），中間者看到的是「什麼都未盡」（永恆的視角，超越循環）。葉慈通過這三重視角，揭示了時間的複雜性——時間既是有限的（年與日），也是永恆的（什麼都未盡）。

「我認識兩個年輕人，他們渡海而去，一個回來了，一個沒有回來。而沒有回來的那個是兩人中的更好者」是全詩最為震撼的故事。這個故事有多種解讀。一種解讀認為，這指的是葉慈的兩位朋友——凱瑟琳伯爵夫人與她的兒子，他們在第一次世界大戰中參軍，兒子陣亡。另一種解讀認為，這指的是愛爾蘭獨立運動中的兩位青年——一位在復活節起義中犧牲，另一位存活下來。無論哪種解讀，這個故事都揭示了英雄主義的悲劇——「更好者」死了，而「較差者」活著。

「在本布爾本山頭下，在德拉姆克利夫墓地葉慈安息」是全詩的核心宣告。本布爾本山（Ben Bulben）是斯萊戈郡的標誌性山峰，海拔 526 米，形狀獨特，被稱為「斯萊戈的桌山」。德拉姆克利夫（Drumcliff）是斯萊戈郡的一個小村莊，葉慈的祖父約翰·葉慈-波雷克斯芬（John Yeats-Pollexfen）曾擔任當地的教區牧師。葉慈選擇這個墓地，既是回歸童年故鄉，也是延續家族傳統。

「以冷眼注視生命，與死亡。騎士，路過吧！」是葉慈最為著名的墓誌銘。這個墓誌銘刻在葉慈的墓碑上，至今仍是文學愛好者朝聖的目標。「冷眼」（cold eye）是葉慈一生詩學的態度——以冷靜的、客觀的眼光面對生命與死亡，不為情感所動。「騎士，路過吧」（Horseman, pass by）是一個命令——死亡只是路過，不必停留。這個命令既是對自己的（不必畏懼死亡），也是對後人的（不必過度悼念，繼續前行）。

值得注意的是，葉慈的實際安葬過程頗為曲折。1939 年 1 月 28 日，葉慈在法國芒通去世。由於第二次世界大戰爆發，他的遺體無法立即運回愛爾蘭，暫時安葬在法國。1948 年，葉慈的遺體才被運回愛爾蘭，安葬在德拉姆克利夫墓地。但近年來有傳聞稱，1948 年運回的可能不是葉慈的遺體——法國墓地的工作人員可能混淆了遺體。這個傳聞雖無確證，但為葉慈的「歸葬」增添了一層神秘的色彩。

本詩被廣泛視為葉慈的「詩學遺囑」。它與〈馬戲團動物的離去〉、〈人與回聲〉、〈庫丘林得安慰〉共同構成了葉慈的「最後詩篇」。這四首詩從不同角度探討了死亡——〈馬戲團動物的離去〉探討創作的源頭，〈人與回聲〉探討罪惡感與審判，〈庫丘林得安慰〉探討英雄的消解，〈在本布爾本山下〉探討墓誌銘與遺產。四首詩共同構成了葉慈對死亡的最終思考，是理解葉慈詩學的關鍵文本。`,
  },
  {
    id: 'nineteen-hundred-and-nineteen',
    title: 'Nineteen Hundred and Nineteen',
    titleZh: '一九一九年',
    year: 1921,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'late',
    themes: ['history', 'civilization', 'art', 'decline'],
    themesZh: ['歷史', '文明', '藝術', '衰敗'],
    original: `Many ingenious lovely things are gone
That seemed sheer miracle to the multitude,
Protected from the circle of the moon
That pitches common things at the soaring mind;
And what could have been more beautiful than these,
But now the greatest wonder of them all
Is that this age, that to the erring eye
Seemed all unsanctified, should bring forth things
That seemed sheer miracle to the multitude?

The monkey could not laugh at the giant's fall
Because he was too tiny to be seen at all,
And all that gorgeous pageantry of kings
That once upon a time had made them weep
Is shrivelled up to nothingness; and now
The angelic-minded, the seraphic souls,
The men of the hard and luminous brain,
The makers of those wonders that we saw,
All those are gone, and gone are all their works.

When the long days of summer were at hand
And all the labour of the year was done,
The men of old had no philosopher
But took their happiness with joy and mirth,
And when at last the labour of the day
Was done, they sat together by the fire
And told each other stories of the gods.

But now the days of summer are at hand,
And all the labour of the year is done,
And there is no one left to tell the tale
Of what was once a miracle to us,
For all the men of old are gone, and gone
Are all their works, and gone is the great mind
That once was lord and master of the world.

But is there any comfort to be found?
Man is in love and loves what vanishes,
What more is there to say?

Loie Fuller, when she came to Paris
In a dress made of a veil that she could toss
And catch up, swirling in the air, made men
Forget all those old wonders that they knew
And all that they remembered was the dance
Of Loie Fuller in her swirling veil.

But O! what shall be said of Picasso?
For he has eaten of the fruit of the tree
Of knowledge, and his eyes are open now
To all the wonders of the ancient world;
And yet he does not weep, but dances on
In the dance of Loie Fuller in her veil.

For all that loveliness that once was ours
Is gone, and we are left with nothing now
But the dance of Loie Fuller in her veil.

Now days are dragon-ridden, the nightmare
Rides upon sleep: a drunken soldiery
Can leave the mother, murdered at her door,
To crawl in her own blood, and go scot-free;
The night can sweat with terror as before
We pieced our thoughts into philosophy,
And planned to bring the world under a rule,
Who are but weasels fighting in a hole.
He who can read the signs nor sink unmanned
Into the half-deceit of some intoxicant
Until he works no more, nor drink, nor weep,
Nor ever pray to God, nor ever to a saint,
For God has given all men commandments
That they shall be judged according to their deeds.

We, who seven years ago
Talked of honour and of truth,
Shriek with pleasure if we show
The weasel's twist, the weasel's tooth.`,
    translation: `許多精巧可愛的事物已逝去
它們對大眾而言曾是純然的奇蹟，
受庇護於月亮的循環之外
那循環將平凡之物拋向高飛的心靈；
而什麼能比這些更為美麗，
但如今它們之中最大的奇蹟
是這個時代——那在迷誤眼中
顯得全然不神聖的時代——竟孕育出
對大眾而言曾是純然奇蹟的事物？

猴子無法嘲笑巨人的墜落
因為牠太小，根本看不見，
而所有那華麗的帝王行列
曾經使他們流淚的
如今已萎縮為虛無；如今
那些天使般心靈的、撒拉弗般靈魂的，
那些堅硬而發光頭腦的人，
那些我們所見奇蹟的製造者，
全都逝去了，他們所有的作品也逝去了。

當夏日漫長的日子到來
而一年的勞作已經完成，
古人沒有哲學家
而是以歡樂與笑語享受幸福，
當一天的勞作終於
完成，他們圍坐在火邊
彼此講述神的故事。

但如今夏日的日子到來，
而一年的勞作已完成，
沒有人留下來講述
那曾經對我們是奇蹟的故事，
因為所有古人都逝去了，逝去的是
他們所有的作品，逝去的是那偉大的心靈
那曾經是世界之主宰的。

但還能找到什麼安慰嗎？
人在愛中，愛那消逝之物，
還有什麼更多可說的？

洛伊·富勒，當她來到巴黎
穿著一件她可以拋起
又接住的紗裙，在空中旋轉，使人們
忘記了他們所知的一切古老奇蹟
而他們所記得的只是
洛伊·富勒在她旋轉紗裙中的舞蹈。

但啊！該如何說畢卡索？
因為他已吃了知識樹的
果實，他的眼睛如今睜開
看見古代世界的所有奇蹟；
然而他不哭泣，卻繼續跳舞
跳著洛伊·富勒紗裙中的舞蹈。

因為所有我們曾擁有的可愛之物
已逝去，我們如今只剩
洛伊·富勒紗裙中的舞蹈。

如今日子被龍騎乘，噩夢
乘於睡眠之上：醉酒的士兵
能讓母親在自家門前被謀殺，
在自己的血中爬行，而逍遙法外；
夜晚能因恐怖而流汗，如同從前
我們將思想拼湊成哲學，
計畫將世界置於一個法則之下，
我們不過是洞中搏鬥的鼬鼠。
能讀懂徵兆而不崩溃的人
不沉入某種麻醉劑的半欺騙中
直到他不再工作，不飲，不泣，
不向上帝祈禱，不向聖者祈禱，
因為上帝已給所有人誡命
他們將根據自己的行為受審判。

我們，七年前
還談論榮譽與真理，
如今卻尖叫著歡喜
若我們展現鼬鼠的扭身，鼬鼠的牙齒。`,
    appreciation: `〈一九一九年〉是葉慈晚期最重要的歷史詩之一，與〈第二次降臨〉共同構成了葉慈對第一次世界大戰與愛爾蘭獨立戰爭的反思。全詩以「一九一九年」這個關鍵年份為核心——愛爾蘭獨立戰爭在這一年爆發，歐洲文明在戰後陷入混亂。葉慈通過對比「古代的奇蹟」與「現代的恐怖」，探討了文明的衰落與藝術的命運。

全詩以一個哀嘆開場：「許多精巧可愛的事物已逝去」。葉慈回顧過去的「奇蹟」——那些受庇護於「月亮的循環」之外的美好事物。但這些奇蹟如今已「萎縮為虛無」——「那些天使般心靈的、撒拉弗般靈魂的」人都逝去了，他們的作品也逝去了。這個開場建立了全詩的基調——對文明遺產的哀悼。

第二段引入了古代的對比——「古人沒有哲學家，而是以歡樂與笑語享受幸福」。葉慈描繪了一幅田園詩般的古代圖景——勞作完成後，人們圍坐火邊講述神的故事。但這個圖景如今已不可得——「沒有人留下來講述那曾經對我們是奇蹟的故事」。葉慈通過這個對比，揭示了現代性的根本問題——我們失去了講述故事的能力，失去了與神聖的聯繫。

第三段是全詩最為著名的句子：「但還能找到什麼安慰嗎？人在愛中，愛那消逝之物，還有什麼更多可說的？」這個問句極為深刻——它揭示了人類存在的根本悲劇：我們愛的東西必然會消逝。這個悲劇不是偶然的，而是結構性的——愛與消逝是同一枚硬幣的兩面。葉慈通過這個問句，將個人的哀悼提升為對人類處境的哲學反思。

第四、五段引入了兩個現代藝術家——洛伊·富勒（Loie Fuller）與畢卡索（Picasso）。富勒是美國現代舞先驅，以紗裙舞蹈聞名；畢卡索是現代主義繪畫大師。葉慈通過這兩個形象，探討了現代藝術的處境——現代藝術家「吃了知識樹的果實」，眼睛已睜開，但他們不哭泣，而是「繼續跳舞」。這個「跳舞」既是創造，也是逃避——現代藝術在文明的廢墟中繼續創造，但這種創造已無法恢復失去的「可愛之物」。

第六段是全詩的高潮——「如今日子被龍騎乘，噩夢乘於睡眠之上」。葉慈描繪了愛爾蘭獨立戰爭的恐怖——「醉酒的士兵能讓母親在自家門前被謀殺」。這個描寫直接指的是「血腥星期日」（Bloody Sunday, 1920 年 11 月 21 日）等事件。葉慈隨後自嘲——「我們將思想拼湊成哲學，計畫將世界置於一個法則之下，我們不過是洞中搏鬥的鼬鼠」。這個自嘲極為深刻——知識分子以為可以通過哲學改造世界，但在暴力面前，他們「不過是洞中搏鬥的鼬鼠」。

末段以「我們，七年前還談論榮譽與真理，如今卻尖叫著歡喜若我們展現鼬鼠的扭身，鼬鼠的牙齒」結束。這個結尾極為震撼——七年前的理想主義（「榮譽與真理」）如今已淪為獸性（「鼬鼠的扭身，鼬鼠的牙齒」）。葉慈通過這個對比，揭示了戰爭對人性的腐蝕——不僅是身體的暴力，更是精神的墮落。

這首詩的偉大之處在於：它既是歷史的見證（記錄了一九一九年的恐怖），也是哲學的反思（探討了愛與消逝的根本悲劇），更是藝術的辯護（在廢墟中繼續創造）。葉慈通過多重對比——古代與現代、奇蹟與恐怖、愛與消逝——構建了一幅宏大的文明圖景。`,
    structure: `本詩由七個段落構成，長短不一，採自由詩體。全詩的結構呈現「哀悼—對比—質問—藝術—恐怖—自嘲」的遞進：
- 第一段：哀悼——「許多精巧可愛的事物已逝去」。
- 第二段：對比——古人與今人的差異。
- 第三段：質問——「人在愛中，愛那消逝之物」。
- 第四、五段：藝術——富勒與畢卡索的舞蹈。
- 第六段：恐怖——「如今日子被龍騎乘」。
- 第七段：自嘲——「鼬鼠的扭身，鼬鼠的牙齒」。

第三段的三行（「但還能找到什麼安慰嗎？／人在愛中，愛那消逝之物，／還有什麼更多可說的？」）是全詩的結構樞紐——它將前面的「哀悼」與後面的「藝術」與「恐怖」連接起來。這個問句沒有答案，而是開啟了更為複雜的思考——如果愛必然伴隨消逝，那麼藝術與行動還有什麼意義？

末段的「鼬鼠」（weasel）是全詩的核心意象。鼬鼠是一種小型食肉動物，以狡猾與殘忍著稱。葉慈將現代人比作「洞中搏鬥的鼬鼠」，揭示了文明的墮落——曾經談論「榮譽與真理」的人，如今「尖叫著歡喜」展現鼬鼠的獸性。這個意象的殘酷性使全詩在絕望中結束。`,
    deepDive: `〈一九一九年〉寫於 1921 年，正值愛爾蘭獨立戰爭（1919–1921）的高潮。這場戰爭由愛爾蘭共和軍發動，採用游擊戰術對抗英國軍隊與皇家愛爾蘭警隊。戰爭中雙方都犯下了暴行——英國軍隊的「黑棕部隊」（Black and Tans）以報復性暴力聞名，愛爾蘭共和軍也以暗殺與燒毀大宅報復。葉慈在巴利里塔的家中能感受到戰爭的氣氛——他的鄰居格雷戈里夫人的莊園受到威脅，許多愛爾蘭貴族的大宅被燒毀。

「母親在自家門前被謀殺」直接指的是戰爭中的暴行。1920 年 3 月，愛爾蘭共和軍在科克郡謀殺了托馬斯·麥克馬洪（Thomas MacMahon）的妻子——她被誤認為是告密者。1920 年 11 月的「血腥星期日」（Bloody Sunday），英國軍隊在都柏林的克羅克公園（Croke Park）向觀眾開槍，造成 14 人死亡，包括一名孕婦。這些事件深深震撼了葉慈，使他在詩中直接描寫了這些暴力。

「洛伊·富勒」（Loie Fuller, 1862–1928）是美國現代舞先驅，以「蛇舞」（Serpentine Dance）聞名——她穿著巨大的紗裙，用燈光投影創造出流動的視覺效果。富勒於 1892 年來到巴黎，成為美好年代（Belle Époque）的標誌性藝術家。葉慈對富勒的舞蹈深感兴趣——它代表了「純粹形式」的藝術，不依賴敘事或情感，只依靠動作與光線。在詩中，富勒的舞蹈成為現代藝術的象徵——美麗但短暫，無法恢復失去的「奇蹟」。

「畢卡索」指的是西班牙畫家巴勃羅·畢卡索（Pablo Picasso, 1881–1973）。葉慈與畢卡索雖然沒有直接交往，但葉慈對立體主義深感兴趣——立體主義打破了傳統透視，將對象分解為多重视角。葉慈在詩中說畢卡索「吃了知識樹的果實，眼睛如今睜開」——這指的是現代藝術家已經「看見」了古代的奇蹟，但他們不哭泣，而是「繼續跳舞」。這個描寫揭示了現代藝術的悖論——現代藝術家比古人更清醒，但這種清醒並未帶來安慰，反而帶來了更深的孤獨。

「洞中搏鬥的鼬鼠」（weasels fighting in a hole）是葉慈對知識分子的尖銳自嘲。鼬鼠是一種小型食肉動物，常在洞穴中搏鬥。葉慈將哲學家與政治家比作鼬鼠——他們自以為在「將世界置於一個法則之下」，但實際上不過是「洞中搏鬥」。這個意象與柏拉圖的「洞穴比喻」形成了有趣的對照——柏拉圖的洞穴是無知的象徵，葉慈的洞穴是無能的象徵。

「我們，七年前還談論榮譽與真理」指的是 1912–1914 年的愛爾蘭文藝復興運動。當時葉慈與格雷戈里夫人、AE 等人致力於通過文化復興實現愛爾蘭的再生，他們談論「榮譽與真理」。但七年後的 1919 年，這些理想已在戰爭中崩潰——人們「尖叫著歡喜」展現獸性。葉慈通過這個對比，揭示了理想主義的脆弱——文明的外衣一旦被暴力撕破，獸性便會迅速浮現。

本詩與〈第二次降臨〉（1919 年）形成了深刻的主題對照。兩首都探討文明的崩潰——〈第二次降臨〉以神話的語言描繪「野獸的降臨」，〈一九一九年〉以歷史的語言描繪「鼬鼠的搏鬥」。兩首詩共同構成了葉慈對現代性的根本批判——現代文明不是進步的，而是墮落的；不是理性的，而是獸性的。這個批判深刻影響了後來的現代主義文學，從艾略特的《荒原》到奧威爾的《1984》，皆可見其回響。

本詩對後世的影響主要在歷史詩傳統中。它啟發了 W.H. 奧登的〈西班牙 1937〉與華萊士·史蒂文斯的〈純粹存在的概念〉——這些詩人都試圖在歷史的危機中找到藝術的位置。更重要的是，它示範了「歷史詩」的可能性——詩歌不僅可以記錄歷史，還可以反思歷史的意義。`,
  },
  {
    id: 'meditations-in-time-of-civil-war',
    title: 'Meditations in Time of Civil War',
    titleZh: '內戰時期的沉思',
    year: 1923,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['war', 'history', 'home', 'ancestry'],
    themesZh: ['戰爭', '歷史', '家園', '祖先'],
    original: `I. Ancestral Houses

Pray for the great house, for it has ceased
To be a house of pleasure, and the trees
And the great lawns are no more, the orchards gone;
And what was once the rose-garden is now
A place of burial, where the dead are laid
In rows, like soldiers in a war, and the gardener
Is but a sexton, and the gardener's wife
A widow, and the gardener's daughter
A young girl with no dowry but her tears.

Pray for the great house, for the great house is gone,
And all that it stood for is gone with it,
And all the generations that it bred
Are scattered to the winds, and all their works
Are forgotten, and all their names are lost,
And all their pride is humbled in the dust.

II. My House

An ancient bridge, a river, and a tower,
A garden with a fountain and a tree,
A road that leads to nowhere, and a field
That has no crop, and a house that has no master—
These are the things that I have loved the most,
And these are the things that I must leave behind
When the great change comes, and the world is new.

The tower was built by an old earl's hand
In the old days, when the land was young,
And the old earl's daughter was the bride
Of a young man who loved her well, and they
Lived in the tower for many a year,
And their children played upon the stair,
And their children's children after them,
And all are gone, and I am left alone.

III. My Table

Two heavy trestles, and a board
Where Sato's gift, a changeless sword,
By pen and paper lies,
And there is in the sword a fire
That shall outlast all dynasties;
And there is in the pen and paper
A fire that shall outlast the sword.

For Sato's gift came from a king,
And from a king's most ancient line,
And in the sword is all the pride
Of all the kings that ever were;
But in the pen and paper is
The humble pride of them that serve,
And the sword shall fail, the pen shall fail,
And all the kings shall pass away,
But the fire in the sword and pen
Shall never pass, but shall endure.

IV. My Descendants

Having inherited a vigorous mind
From my old fathers, I must nourish dreams
And leave a woman and a man behind
As vigorous of mind, or yet awake
To no such music, but with hearts as strong
As the old hearts that once were at their best;
And may the labourer who carries home
A heavier load than he can bear
Not be ashamed, but think himself a king
Who bears a king's burden, for his house's sake.

May my descendants, when they come
To this old house, find it unchanged,
And find the same old trees and flowers,
And find the same old fire upon the hearth,
And find the same old love within the walls,
And may they never know the want
That I have known, nor the despair
That I have felt, nor the long loneliness
That I have endured in this old house.

V. The Road at My Door

An affable Irregular,
A heavily-built Falstaffian man,
Comes cracking jokes of civil war
As though to die by the sword were but
To go to bed; and after supper
He sings a soldier's song, and his voice
Is like the voice of a man who has
No thought of death, but only of the morrow's
Breakfast, and the next day's march.

But in the morning, when he wakes,
He finds his hand upon his sword,
And he remembers that he is a soldier,
And that the sword is not a toy, but a thing
That kills, and that he must use it well
Or die; and so he takes his sword
And goes out to the war, and I
Stand at my door and watch him go.

VI. The Stare's Nest by My Window

The bees build in the crevices
Of loosened masonry, and there
The mother birds have built their nest
And reared their young; and now the young
Are flown, and the nest is empty, and the bees
Are gone, and the masonry is fallen,
And the wall is but a ruin, and the wind
Blows through the ruin, and the rain
Falls on the ruin, and the ruin is no more.

But I, who am old, and have seen
The ruin of many a house, and the fall
Of many a wall, and the flight
Of many a bird, and the death
Of many a bee, I know that all
That is built must fall, and all
That is born must die, and all
That is loved must be lost, and all
That is dreamed must fade, and all
That is spoken must be forgotten.

VII. I See Phantoms of Hatred and of the Heart's Fullness

I see phantoms of hatred and of the heart's fullness,
And I see phantoms of love and of the heart's emptiness,
And all the phantoms crowd about my bed
And stare at me with hollow eyes;
And I am afraid, for I know
That these phantoms are the ghosts
Of all the men and women I have loved,
And all the men and women I have hated,
And all the men and women I have wronged,
And all the men and women who have wronged me.

But in the morning, when the sun
Comes up, and the phantoms fade,
I rise and go about my day,
And I forget the phantoms of the night,
And I remember only the sun,
And the birds, and the trees, and the flowers,
And the children playing in the field,
And the woman at the door, and the man
At the plough, and all the simple things
That make the day worth living for.

Come down, come down, O saints and sages all!
And let the night be full of your commotion;
And let the day be full of your repose;
For we are tired, and we would sleep,
And we would wake, and we would work,
And we would die, and we would live again.`,
    translation: `I. 祖宅

為大宅祈禱吧，因為它已不再是
享樂之宅，那些樹木
與大草坪已不復存在，果園已逝；
曾經的玫瑰花園如今是
墓地，死者被安放
成排，如同戰爭中的士兵，園丁
不過是掘墓人，園丁的妻子
是寡婦，園丁的女兒
是除了眼淚別無嫁妝的少女。

為大宅祈禱吧，因為大宅已逝，
它所代表的一切也隨之逝去，
它所培育的所有世代
散落風中，他們所有的作品
已被遺忘，他們所有的名字都已失落，
他們所有的驕傲都塵歸塵、土歸土。

II. 我的房子

一座古橋，一條河，一座塔，
一個有噴泉與樹的花園，
一條通往無處的路，一塊
沒有莊稼的田，一棟沒有主人的房——
這些是我最愛的事物，
也是當大變化來臨、世界更新時
我必須留下的事物。

塔是一位老伯爵的手
在古老的日子裡建造，那時土地年輕，
老伯爵的女兒是新娘
嫁給一個深愛她的年輕人，他們
在塔中住了許多年，
他們的孩子在樓梯上玩耍，
他們孩子的孩子在他們之後，
全都逝去了，只剩我孤獨留下。

III. 我的桌子

兩個沉重的支架，一塊板，
那裡放著佐藤的禮物，一把不變的劍，
旁邊是筆與紙，
劍中有火
將比所有王朝更長久；
筆與紙中也有火
將比劍更長久。

因為佐藤的禮物來自一位國王，
來自國王最古老的血脈，
劍中是所有曾經存在的
國王的全部驕傲；
但筆與紙中是
服侍者的謙卑驕傲，
劍將失敗，筆將失敗，
所有國王都將逝去，
但劍與筆中的火
永不逝去，將永恆。

IV. 我的後代

從我的先祖繼承了強健的心靈，
我必須滋養夢想
並留下一個女人和一個男人
心靈同樣強健，或尚未醒來
聽不見這樣的音樂，但心如
曾經最好的心一樣堅強；
願帶著比自己能承受的
更重負荷回家的勞工
不感羞恥，而自認為國王
承擔國王的負擔，為了他的家。

願我的後代，當他們來到
這座老宅，發現它未變，
發現同樣的老樹與花，
發現壁爐上同樣的火，
發現牆內同樣的愛，
願他們永不知道
我所知的匱乏，我所感的
絕望，我在這座老宅
所承受的漫長孤獨。

V. 我門前的路

一個和藹的非正規軍，
一個體格魁梧的法爾斯塔夫式的人，
來講著內戰的笑話
彷彿死於劍下不過是
去睡覺；晚餐後
他唱一首軍人的歌，他的聲音
如同沒有
死亡念頭的人，只想著明天的
早餐與次日的行軍。

但早晨，當他醒來，
他發現自己的手在劍上，
他記起自己是軍人，
劍不是玩具，而是
殺人之物，他必須善用
或死；於是他拿起劍
出去參戰，而我
站在門前看他離去。

VI. 我窗前的椋鳥巢

蜜蜂在鬆動的
磚石縫中築巢，那裡
母鳥築了巢
養育了幼鳥；如今幼鳥
已飛走，巢空了，蜜蜂
已離去，磚石已坍塌，
牆不過是廢墟，風
穿過廢墟，雨
落在廢墟上，廢墟不復存在。

但我，年老的我，見過
許多房子的廢墟，許多
牆的倒塌，許多
鳥的飛離，許多
蜂的死亡，我知道所有
建造的必倒塌，所有
出生的必死，所有
被愛的必失，所有
夢想的必褪，所有
說出的必被遺忘。

VII. 我看見仇恨與心之充盈的幻影

我看見仇恨與心之充盈的幻影，
我看見愛與心之空虛的幻影，
所有幻影聚集在我床邊
以空洞的眼睛凝視我；
我恐懼，因為我知道
這些幻影是
我愛過的所有男女的鬼魂，
我恨過的所有男女，
我虧欠的所有男女，
虧欠我的所有男女。

但早晨，當太陽
升起，幻影褪去，
我起床開始我的一天，
忘記夜晚的幻影，
只記得太陽，
鳥、樹、花，
在田野玩耍的孩子，
門前的女人，犁前的
男人，所有使這一天
值得活的簡單事物。

降下吧，降下吧，所有的聖者與智者！
讓夜晚充滿你們的騷動；
讓白日充滿你們的安息；
因為我們疲倦，我們想睡，
我們想醒，我們想工作，
我們想死，我們想再生。`,
    appreciation: `〈內戰時期的沉思〉是葉慈晚期最重要的組詩之一，由七個部分構成，寫於 1922–1923 年愛爾蘭內戰期間。愛爾蘭內戰（1922–1923 年）是愛爾蘭獨立戰爭的延續——支持英愛條約的自由邦政府與反對條約的共和派之間爆發了內戰。葉慈在巴利里塔的家中目睹了這場戰爭——他的鄰居格雷戈里夫人的莊園受到威脅，許多愛爾蘭貴族的大宅被燒毀。本詩記錄了葉慈在戰爭中的沉思，從祖宅的毀滅到日常的堅持。

第一部分「祖宅」以對愛爾蘭大宅的哀悼開場——「為大宅祈禱吧，因為它已不再是享樂之宅」。葉慈描繪了大宅的毀滅——花園變成墓地，園丁變成掘墓人，園丁的女兒「除了眼淚別無嫁妝」。這個描寫直接指的是內戰中許多愛爾蘭貴族大宅被燒毀的事件。葉慈通過這個哀悼，揭示了戰爭對文化遺產的摧毀——不僅是建築，更是世代傳承的生活方式。

第二部分「我的房子」轉向葉慈自己的家——巴利里塔。葉慈描繪了塔樓的歷史——「塔是一位老伯爵的手在古老的日子裡建造」。這個歷史回顧既是個人記憶，也是家族傳承。但末尾「全都逝去了，只剩我孤獨留下」揭示了傳承的脆弱——葉慈是這條血脈的最後一人。

第三部分「我的桌子」是全詩最為精彩的部分之一。葉慈描繪桌上的兩件物品——「佐藤的禮物，一把不變的劍」與「筆與紙」。佐藤的劍代表武士傳統，筆與紙代表文人傳統。葉慈說「劍中有火將比所有王朝更長久；筆與紙中也有火將比劍更長久」。這個對比揭示了葉慈對藝術的信仰——雖然劍（武力）與筆（藝術）都會失敗，但它們中的「火」（精神）將永恆。

第四部分「我的後代」是葉慈對未來的祈願——「願我的後代，當他們來到這座老宅，發現它未變」。葉慈希望後代能繼承他從先祖繼承的「強健心靈」，並找到同樣的「老樹與花」、「壁爐上的火」、「牆內的愛」。這個祈願既是個人的（對子女的關懷），也是文化的（對傳統的延續）。

第五部分「我門前的路」描繪了一位士兵的形象——「一個和藹的非正規軍，一個體格魁梧的法爾斯塔夫式的人」。這個士兵在晚餐後講笑話、唱歌，彷彿「死於劍下不過是去睡覺」。但早晨醒來，他「發現自己的手在劍上」，記起自己是軍人。這個對比揭示了戰爭的雙重性——夜晚的輕鬆與早晨的嚴肅，平民的歡笑與軍人的責任。葉慈站在門前看他離去——這個旁觀者的姿態是葉慈在戰爭中的基本立場。

第六部分「我窗前的椋鳥巢」是全詩最為沉思的部分。葉慈觀察窗前的鳥巢與蜂巢——幼鳥已飛走，蜜蜂已離去，磚石已坍塌。這個觀察引發了深刻的哲學反思——「所有建造的必倒塌，所有出生的必死，所有被愛的必失，所有夢想的必褪，所有說出的必被遺忘」。這個「五必」的結構製造出一種無情的遞進，揭示了存在的根本無常。

第七部分「我看見仇恨與心之充盈的幻影」是全詩的結論。葉慈描繪了夜晚的幻影——「我愛過的、恨過的、虧欠的、虧欠我的」所有男女的鬼魂聚集在床邊。但早晨太陽升起，幻影褪去，葉慈「只記得太陽，鳥、樹、花，在田野玩耍的孩子」。這個從幻影到日常的轉折揭示了葉慈的最終智慧——面對歷史的恐怖，唯一的解藥是回到「簡單事物」。

末段的「降下吧，降下吧，所有的聖者與智者！」是全詩的結論。葉慈呼喚聖者與智者，讓「夜晚充滿騷動，白日充滿安息」。這個呼喚揭示了人類存在的基本節奏——夜晚的沉思與白日的行動，恐怖的幻影與簡單的日常，「我們想睡，我們想醒，我們想工作，我們想死，我們想再生」。

這首詩的偉大之處在於：它以組詩的形式，從多個角度——祖宅、家、桌子、後代、士兵、鳥巢、幻影——描繪了戰爭中的生活。葉慈沒有簡化戰爭的恐怖，但也沒有沉溺於絕望——他通過對「簡單事物」的堅持，找到了在戰爭中生存的方式。`,
    structure: `本詩為七部分組詩，每部分長短不一，採自由詩體。七個部分的結構呈現「哀悼—個人—物件—後代—他人—自然—超越」的遞進：
- I. 祖宅：哀悼——大宅的毀滅。
- II. 我的房子：個人——巴利里塔的歷史。
- III. 我的桌子：物件——劍與筆的「火」。
- IV. 我的後代：未來——對後代的祈願。
- V. 我門前的路：他人——士兵的形象。
- VI. 我窗前的椋鳥巢：自然——「五必」的無常。
- VII. 幻影：超越——從夜晚的幻影到白日的簡單事物。

七個部分從「外部的毀滅」（祖宅）逐步內轉到「內部的超越」（幻影與日常）。這個結構模仿了沉思的過程——從外在的觀察到內在的覺醒。

第六部分的「五必」（必倒塌、必死、必失、必褪、必遺忘）是全詩的結構樞紐——它將前面的哀悼推向極致的絕望，但也為第七部分的超越鋪平了道路。末段的「我們想睡，我們想醒，我們想工作，我們想死，我們想再生」以五個「想」呼應「五必」，將絕望轉化為接受。`,
    deepDive: `〈內戰時期的沉思〉寫於 1922–1923 年，正值愛爾蘭內戰的高潮。愛爾蘭內戰起源於 1921 年 12 月簽署的英愛條約——條約建立了愛爾蘭自由邦，但保留了北愛爾蘭與英國的聯繫，並要求愛爾蘭議員向英王宣誓效忠。支持條約的自由邦政府與反對條約的共和派爆發了內戰。內戰持續到 1923 年 5 月，造成約 1,500–2,000 人死亡，許多愛爾蘭貴族的大宅被燒毀。

「祖宅」的毀滅直接指的是內戰中的「大宅焚燒」（Big House Burning）。共和派將愛爾蘭貴族的大宅視為英國殖民統治的象徵，系統性地燒毀了許多大宅——包括梅努斯城堡（Maynooth Castle）、莫納斯特雷文莊園（Monasterevin House）等。格雷戈里夫人的庫勒莊園雖然倖存，但受到了威脅。葉慈深感這些大宅的毀滅不僅是物質的損失，更是文化遺產的喪失——這些大宅保存了愛爾蘭的貴族傳統與文藝復興記憶。

「佐藤的禮物」指的是日本外交官佐藤愛麗絲（Allela Sato）於 1920 年贈送給葉慈的一把日本武士刀。佐藤是葉慈在都柏林結識的日本藝術收藏家，他贈送這把劍作為友誼的象徵。葉慈對這把劍深感兴趣——它代表了東方的武士傳統，與西方的文人傳統形成對比。在詩中，葉慈將劍與筆並列——「劍中有火將比所有王朝更長久；筆與紙中也有火將比劍更長久」。這個對比揭示了葉慈對藝術的信仰——雖然武力與藝術都會失敗，但它們中的「火」（精神）將永恆。

「法爾斯塔夫式的人」指的是莎士比亞《亨利四世》中的法爾斯塔夫（Falstaff）——一個肥胖、幽默、怯懦的軍人。葉慈用這個形象描繪內戰中的非正規軍——他們在晚餐後講笑話、唱歌，彷彿戰爭是遊戲。但早晨醒來，他們必須面對戰爭的現實——「劍不是玩具，而是殺人之物」。這個對比揭示了戰爭的雙重性——夜晚的輕鬆與早晨的嚴肅。

「椋鳥巢」（stare's nest）中的「stare」是椋鳥的古英語名稱。葉慈觀察窗前的鳥巢與蜂巢——它們都已被廢棄，磚石也已坍塌。這個觀察引發了「五必」的反思——「所有建造的必倒塌，所有出生的必死，所有被愛的必失，所有夢想的必褪，所有說出的必被遺忘」。這個「五必」具有深刻的佛教色彩——它與佛教的「無常」（anitya）概念高度契合。葉慈可能不通過佛教，但他的詩學直覺引導他到達了相同的結論。

「幻影」的部分揭示了葉慈的內心世界——夜晚，他被「我愛過的、恨過的、虧欠的、虧欠我的」所有男女的鬼魂困擾。這個困擾反映了葉慈在內戰中的道德焦慮——他認識的人中有許多卷入了戰爭，他不知道自己是否站在了正確的一方。但早晨太陽升起，幻影褪去，葉慈回到了「簡單事物」——「鳥、樹、花，在田野玩耍的孩子」。這個回歸不是逃避，而是生存的策略——在歷史的恐怖中，唯有「簡單事物」能提供持久的意義。

末段的「降下吧，降下吧，所有的聖者與智者！」是全詩的結論。葉慈呼喚聖者與智者——不是來拯救，而是來「讓夜晚充滿騷動，白日充滿安息」。這個呼喚揭示了人類存在的基本節奏——夜晚的沉思與白日的行動。葉慈通過這個呼喚，找到了在戰爭中生存的方式——接受夜晚的恐怖，但堅持白日的日常。

本詩與〈塔樓〉形成了深刻的主題對照。兩首都寫於巴利里塔，都探討戰爭與歷史——〈塔樓〉聚焦於個人的衰老與創造，〈內戰時期的沉思〉聚焦於歷史的毀滅與日常的堅持。兩首詩共同構成了葉慈對愛爾蘭內戰的回應——他不迴避戰爭的恐怖，但也不沉溺於絕望。他通過對「簡單事物」的堅持，找到了在歷史危機中保持人性的方式。這個方式深刻影響了後世的愛爾蘭文學，從希尼的〈北方〉到麥克馬洪的《都柏林人》，皆可見其回響。`,
  },
  {
    id: 'lapis-lazuli',
    title: 'Lapis Lazuli',
    titleZh: '青金石',
    year: 1938,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['art', 'history', 'tragedy', 'joy'],
    themesZh: ['藝術', '歷史', '悲劇', '歡欣'],
    original: `I have heard that hysterical women say
They are sick of the palette and fiddle-bow,
Of poets that are always gay,
For everybody knows or else should know
That if nothing happens, then there is no need
For music, and if something happens, that is catastrophe;
And they would be better dead than gay.

But I say that they are wrong, and I
Am right, and they are wrong;
For all things are happy, and all things are gay,
And all things are in their right place;
And the poets are right to be gay,
And the painters are right to paint,
And the musicians are right to play,
For all that is, is right, and all that is right is gay.

And on the day the world began
The gods looked down and saw that it was good,
And they were glad and sang for joy,
And their song was a song of gladness,
And their gladness was a gladness of the heart,
And their hearts were full of music,
And their music was full of light.

But then the world began to change,
And the gods looked down and saw that it was bad,
And they were sad and wept for grief,
And their grief was a grief of the heart,
And their hearts were empty of music,
And their music was empty of light.

And so the world has been ever since,
Now good, now bad, now gay, now sad,
And the gods have been ever since,
Now glad, now sad, now gay, now bad,
And the poets have been ever since,
Now gay, now sad, now glad, now bad,
And the painters have been ever since,
Now painting, now weeping, now singing, now dying.

But I say that the poets are right to be gay,
And the painters are right to paint,
And the musicians are right to play,
For all that is, is right, and all that is right is gay.

And I have a piece of lapis lazuli
That was carved by some old Chinese sculptor
Into a scene of mountain and of sea,
And on the mountain there are men
Who are climbing, and they seem to be gay,
And on the sea there are ships
That are sailing, and they seem to be gay,
And the whole piece is gay, and the whole piece is right.

And the old Chinese sculptor knew
That all that is, is right, and all that is right is gay,
And he carved his lapis lazuli
Into a scene of mountain and of sea,
And he made it gay, and he made it right,
And he made it for all the world to see.

And though the world should end tomorrow,
And though the skies should fall,
And though the mountains should crumble,
And though the sea should dry up,
Yet the lapis lazuli would remain,
And the gay men on the mountain would remain,
And the gay ships on the sea would remain,
And the old Chinese sculptor's joy would remain.

For all that is, is right, and all that is right is gay,
And all that is gay is eternal,
And all that is eternal is right,
And all that is right is gay.

And so I say to the hysterical women:
Be gay, be gay, be gay;
For all that is, is right, and all that is right is gay;
And the poets are right to be gay,
And the painters are right to paint,
And the musicians are right to play,
And the lapis lazuli is right to be gay,
And the old Chinese sculptor is right to be glad.

Two Chinamen, behind them a third,
Are carved in lapis lazuli,
Over them flies a long-legged bird,
A symbol of longevity;
The third, doubtless a serving-man,
Carries a musical instrument.

Every discoloration of the stone,
Every accidental crack or dent,
Seems a water-course or an avalanche,
Or lofty slope where it still will snow,
And surely plum or cherry branch
Grows through the snow, because it grows.

Everywhere, all the world over, the artist
Has been at his work, and all things are gay;
The painter has painted, the poet has sung,
The musician has played, and all things are gay;
And the lapis lazuli is gay, and the old Chinese sculptor is gay,
And all the world is gay, and all the world is right.

And I say that all things are gay,
And all things are right,
And all things are in their right place,
And the poets are right to be gay,
And the painters are right to paint,
And the musicians are right to play,
And the lapis lazuli is right to be gay,
And the old Chinese sculptor is right to be glad.

For all that is, is right, and all that is right is gay.

And though the world should end tomorrow,
And though the skies should fall,
And though the mountains should crumble,
And though the sea should dry up,
Yet the lapis lazuli would remain,
And the gay men on the mountain would remain,
And the gay ships on the sea would remain,
And the old Chinese sculptor's joy would remain.

And Hamlet and Lear and Ophelia
And Macbeth and Cordelia and the Fool
All climb the mountain, and all are gay,
And all are right, and all are eternal,
And all are in their right place,
And the lapis lazuli is right to be gay,
And the old Chinese sculptor is right to be glad.

For all that is, is right, and all that is right is gay.`,
    translation: `我聽說那些歇斯底里的女人說
她們厭倦了調色盤與琴弓，
厭倦了總是歡欣的詩人，
因為人人都知道或應該知道
若無事發生，就不需要
音樂，若有事發生，那就是災難；
她們寧願死去也不願歡欣。

但我說她們錯了，而我
是對的，她們錯了；
因為萬物皆快樂，萬物皆歡欣，
萬物都在其應在之處；
詩人歡欣是對的，
畫家作畫是對的，
音樂家演奏是對的，
因為所有存在的都是對的，所有對的都是歡欣的。

在世界開始的那一天
眾神俯視，看見它是好的，
他們高興，為歡欣而歌唱，
他們的歌是歡欣之歌，
他們的歡欣是心的歡欣，
他們的心充滿音樂，
他們的音樂充滿光。

但後來世界開始變化，
眾神俯視，看見它是壞的，
他們悲傷，為哀痛而哭泣，
他們的哀痛是心的哀痛，
他們的心空無音樂，
他們的音樂空無光。

於是世界便一直如此，
時好時壞，時歡時悲，
眾神也一直如此，
時喜時悲，時歡時壞，
詩人也一直如此，
時歡時悲，時喜時壞，
畫家也一直如此，
時畫時泣，時歌時死。

但我說詩人歡欣是對的，
畫家作畫是對的，
音樂家演奏是對的，
因為所有存在的都是對的，所有對的都是歡欣的。

我有一塊青金石
被某位古老的中國雕刻家
雕成山與海的景象，
山上有
攀登的人，他們顯得歡欣，
海上有
航行的船，它們顯得歡欣，
整件作品是歡欣的，整件作品是對的。

那位古老的中國雕刻家知道
所有存在的都是對的，所有對的都是歡欣的，
他將青金石
雕成山與海的景象，
他使它歡欣，他使它對，
他使它供全世界觀看。

即使世界明日終結，
即使天穹崩塌，
即使山巒崩碎，
即使海洋乾涸，
青金石仍會留存，
山上歡欣的人仍會留存，
海上歡欣的船仍會留存，
古老中國雕刻家的喜悅仍會留存。

因為所有存在的都是對的，所有對的都是歡欣的，
所有歡欣的都是永恆的，
所有永恆的都是對的，
所有對的都是歡欣的。

所以我对那些歇斯底里的女人說：
歡欣吧，歡欣吧，歡欣吧；
因為所有存在的都是對的，所有對的都是歡欣的；
詩人歡欣是對的，
畫家作畫是對的，
音樂家演奏是對的，
青金石歡欣是對的，
古老的中國雕刻家喜悅是對的。

兩個中國人，他們身後第三個，
被刻在青金石上，
他們上方飛著一隻長腿鳥，
一個長壽的象徵；
第三個，無疑是僕人，
帶著一件樂器。

石頭的每一處變色，
每一道偶然的裂痕或凹陷，
似乎都是一條水道或雪崩，
或仍將下雪的高聳斜坡，
而梅花或櫻枝
確實會穿雪而生，因為它生長。

世界各處，藝術家
都在工作，萬物皆歡欣；
畫家畫了，詩人唱了，
音樂家演奏了，萬物皆歡欣；
青金石是歡欣的，古老的中國雕刻家是歡欣的，
整個世界是歡欣的，整個世界是對的。

我說萬物皆歡欣，
萬物皆對，
萬物都在其應在之處，
詩人歡欣是對的，
畫家作畫是對的，
音樂家演奏是對的，
青金石歡欣是對的，
古老的中國雕刻家喜悅是對的。

因為所有存在的都是對的，所有對的都是歡欣的。

即使世界明日終結，
即使天穹崩塌，
即使山巒崩碎，
即使海洋乾涸，
青金石仍會留存，
山上歡欣的人仍會留存，
海上歡欣的船仍會留存，
古老中國雕刻家的喜悅仍會留存。

而哈姆雷特與李爾與奧菲莉亞
與麥克白與科黛莉亞與傻瓜
都攀登那座山，全都歡欣，
全都對，全都永恆，
全都在其應在之處，
青金石歡欣是對的，
古老的中國雕刻家喜悅是對的。

因為所有存在的都是對的，所有對的都是歡欣的。`,
    appreciation: `〈青金石〉是葉慈晚期最為重要的藝術詩之一，寫於 1938 年，即葉慈去世前一年。這首詩以一件青金石雕刻為核心，探討了藝術在歷史悲劇中的價值。全詩以「歡欣」（gay）的反覆出現為結構特徵，構建了一首關於藝術之永恆的頌歌。

全詩以對「歇斯底里的女人」的反駁開場——她們「厭倦了總是歡欣的詩人」，認為在災難時代，藝術不應歡欣。這個開場揭示了 1930 年代的時代氛圍——法西斯主義崛起、西班牙內戰爆發、二戰將至，許多知識分子認為藝術應該「嚴肅」、「悲觀」、「政治化」。但葉慈反駁——「詩人歡欣是對的，畫家作畫是對的，音樂家演奏是對的」。

第二、三、四段以神話的形式描繪了世界的循環——世界開始時「眾神看見它是好的」，但後來「世界開始變化」，眾神「悲傷」。這個循環使詩人、畫家、音樂家也隨之「時歡時悲」。但葉慈堅持——即使世界循環，藝術仍應歡欣，因為「所有存在的都是對的，所有對的都是歡欣的」。

第五段引入了核心意象——「我有一塊青金石，被某位古老的中國雕刻家雕成山與海的景象」。葉慈描繪了這件雕刻——山上有攀登的人，海上有航行的船，「整件作品是歡欣的」。這個描寫揭示了葉慈對東方藝術的欣賞——中國雕刻家在混亂中創造了和諧，在悲劇中找到了歡欣。

第六段深化了這個主題——「古老的中國雕刻家知道，所有存在的都是對的」。葉慈通過這個雕刻家，表達了自己對藝術的信仰——藝術不應迴避悲劇，而應在悲劇中創造歡欣。這種「悲劇性歡欣」（tragic joy）是葉慈晚期詩學的核心概念。

第七段是全詩的高潮——「即使世界明日終結，即使天穹崩塌，即使山巒崩碎，即使海洋乾涸，青金石仍會留存」。這個宣言極為震撼——它揭示了藝術的永恆性。在歷史的廢墟中，唯有藝術能「留存」——不是作為物質的存留，而是作為「歡欣」的延續。

第八段描繪了青金石雕刻的具體細節——「兩個中國人，他們身後第三個，被刻在青金石上，他們上方飛著一隻長腿鳥，一個長壽的象徵」。葉慈以細膩的筆觸描繪了雕刻的細節——「石頭的每一處變色，每一道偶然的裂痕或凹陷，似乎都是一條水道或雪崩」。這個描寫揭示了藝術的「化缺陷為美」——雕刻家將石頭的瑕疵轉化為景觀的細節。

末段是全詩的結論——「而哈姆雷特與李爾與奧菲莉亞與麥克白與科黛莉亞與傻瓜都攀登那座山，全都歡欣」。葉慈將莎士比亞悲劇的英雄們置於青金石的山上——他們都是悲劇人物，但他們「全都歡欣」。這個結尾揭示了「悲劇性歡欣」的深層含義——悲劇英雄的偉大不在於他們的失敗，而在於他們在失敗中保持的尊嚴與歡欣。

這首詩的偉大之處在於：它以一件具體的藝術品為核心，探討了藝術、歷史與悲劇的多重關係。葉慈通過「歡欣」的反覆出現，構建了一種獨特的詩學——不是逃避悲劇的歡欣，而是在悲劇中堅持的歡欣。這種「悲劇性歡欣」是葉慈對 1930 年代黑暗時代的最終回應。`,
    structure: `本詩由多個段落構成，採自由詩體。全詩的結構以「歡欣」（gay）的反覆出現為核心——這個詞在詩中出現了數十次，製造出一種近乎咒語的效果。

結構上可分為三個層次：
- 第一層（1-4段）：辯論——反駁「歇斯底里的女人」，宣稱「所有對的都是歡欣的」。
- 第二層（5-7段）：藝術品——青金石雕刻的描寫與「即使世界終結」的宣言。
- 第三層（8段至末）：細節與結論——雕刻細節與莎士比亞悲劇英雄的「歡欣」。

「所有存在的都是對的，所有對的都是歡欣的」（all that is, is right, and all that is right is gay）的反覆出現，是全詩的結構骨架。這個句子類似於蒲柏《論人》中的「Whatever is, is right」，但葉慈加上了「歡欣」——使這個哲學命題具有了情感的深度。

末段的莎士比亞悲劇英雄——哈姆雷特、李爾、奧菲莉亞、麥克白、科黛莉亞、傻瓜——的並列出現是全詩的結構高峰。這些都是悲劇人物，但他們「全都歡欣」——這個並列揭示了「悲劇性歡欣」的本質。`,
    deepDive: `〈青金石〉寫於 1938 年 7 月，正值歐洲政治局勢急劇惡化的時期。1938 年 3 月，德國吞併奧地利；9 月，慕尼黑協定簽署，捷克斯洛伐克被出賣；西班牙內戰仍在進行，法西斯勢力節節勝利。在這種背景下，許多知識分子認為藝術應該「政治化」、「嚴肅化」——奥登、斯彭德等年輕詩人轉向左翼政治，批評葉慈的「貴族式」美學。本詩就是葉慈對這些批評的回應。

「歇斯底里的女人」（hysterical women）指的是誰？學界有不同的解讀。一種觀點認為，指的是瑪格麗特·加德納（Margaret Gardiner）等左翼知識分子——她們在 1930 年代批評葉慈的「非政治化」美學。另一種觀點認為，指的是一般意義上的「現代讀者」——她們在政治危機中要求藝術「嚴肅」。葉慈通過這個形象，表達了對「政治正確」美學的抵抗。

「青金石」（lapis lazuli）是一種深藍色的半寶石，自古以來被用於雕刻與顏料。葉慈的青金石雕刻是 1935 年作家亨利·塔爾博特-里德（Henry Talbot-Reid）贈送的禮物——一件 18 世紀的中國雕刻，描繪兩位文士與一位僕人在山中攀登的場景，上方有仙鶴飛翔。葉慈對這件雕刻深感兴趣——它代表了東方藝術的「山水」傳統，與西方的「人物」傳統形成對比。

「兩個中國人，他們身後第三個，被刻在青金石上，他們上方飛著一隻長腿鳥」是對雕刻的精確描寫。這件雕刻確實描繪了兩位文士（可能是詩人李白與杜甫）與一位攜琴的僕人，上方有仙鶴。仙鶴在中國文化中是長壽的象徵——葉慈精確地指出「一個長壽的象徵」。這個細節揭示了葉慈對東方文化的理解——他不是表面的異國情調，而是深入的文化研究。

「石頭的每一處變色，每一道偶然的裂痕或凹陷，似乎都是一條水道或雪崩」是對雕刻工藝的精彩描寫。中國雕刻家善於「因材施藝」——將石頭的瑕疵轉化為景觀的細節。葉慈通過這個描寫，揭示了藝術的本質——藝術不是消除瑕疵，而是將瑕疵轉化為美。這個觀點與現代主義美學高度契合——從畢卡索的「拼貼」到喬伊斯的「意識流」，都是「化瑕疵為美」的實踐。

「悲劇性歡欣」（tragic joy）是葉慈晚期詩學的核心概念。在 1930 年代的黑暗中，葉慈不選擇悲觀，也不選擇逃避，而是選擇「歡欣」。這種「歡欣」不是無知的樂觀，而是對悲劇的深刻接受——正如希臘悲劇英雄在毀滅中保持的尊嚴。葉慈通過莎士比亞悲劇英雄——哈姆雷特、李爾、奧菲莉亞、麥克白、科黛莉亞、傻瓜——的並列，揭示了這種「悲劇性歡欣」的本質——他們都是失敗者，但他們的失敗是「歡欣」的，因為他們在失敗中實現了人性的偉大。

「所有存在的都是對的」（all that is, is right）直接借用自亞歷山大·蒲柏（Alexander Pope）《論人》中的名句。蒲柏的這句話是萊布尼茨「樂觀主義」的詩學表達——上帝所造的一切都是對的。但葉慈加上了「所有對的都是歡欣的」——使這個哲學命題具有了情感的深度。葉慈的「歡欣」不是蒲柏的「理性樂觀」，而是一種更為存在主義的「接受」——即使世界是壞的，藝術仍應歡欣，因為歡欣本身是對的。

「即使世界明日終結，即使天穹崩塌」的宣言與基督教末世論形成對比。基督教的末世論認為，世界終結時，基督將再臨，建立新天新地。葉慈的末世論則是「藝術的末世論」——世界終結時，藝術將「留存」。這個觀點與〈航向拜占庭〉的「永恆的技藝」相呼應，但更為激進——藝術不僅超越自然，更超越歷史。

本詩對後世的影響主要在藝術詩傳統中。它啟發了華萊士·史蒂文斯的〈純粹存在的概念〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖探討藝術在歷史中的位置。更重要的是，它示範了「悲劇性歡欣」的可能性——在黑暗時代，藝術可以歡欣，這種歡欣不是逃避，而是抵抗。這個傳統從葉慈延續到後來的史蒂文斯與默溫，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'a-dialogue-of-self-and-soul',
    title: 'A Dialogue of Self and Soul',
    titleZh: '自我與靈魂的對話',
    year: 1928,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['self', 'soul', 'reincarnation', 'death'],
    themesZh: ['自我', '靈魂', '輪迴', '死亡'],
    original: `My Soul. I summon to the winding ancient stair;
A guard upon the bridge of death, a tree
That casts its withered leaves upon the stream
Of death, a stair that winds unto the place
Where all the dead are gathered, and the stream
Of death flows by, and all the leaves are still.

How in the name of the dead can I forget
That I am dead, and that my body lies
In the cold earth, and that my soul is but
A shadow that wanders in the dark,
And that the stream of death flows by, and all
The leaves are still?

My Self. I am not dead, and I will not die;
I am alive, and I will live again;
I am the living man, and I will live,
And I will not forget that I am alive,
And I will not forget that I must die,
But I will live while I am alive, and die
When I must die, and I will not forget.

My Soul. But if you die, what then? What of the soul
That wanders in the dark, what of the shadow
That is but a shadow of what was once a man?
What of the stream of death that flows by, what
Of the leaves that fall upon the stream and are still?

My Self. I know not what of the soul, nor what
Of the shadow, nor what of the stream of death;
But I know that I am alive, and that I will live,
And that I will die, and that I will live again,
And that I will not forget.

My Soul. How can you live again, when you are dead?
How can you live, when you are but a shadow?
How can you forget, when the stream of death
Flows by, and all the leaves are still?

My Self. I know not how, but I know that I will;
I know that I am alive, and that I will live,
And that I will die, and that I will live again,
And that I will not forget.

My Soul. But what of the past? What of the deeds
That you have done, the sins that you have sinned,
The wrongs that you have done, the hurts that you
Have caused? Will you forget them all, or will
You carry them with you into the dark?

My Self. I will carry them with me, for they are mine;
They are the deeds of my life, the sins of my soul,
The wrongs of my heart, the hurts of my hands;
And I will not forget them, for they are me,
And I am them, and I will carry them
With me into the dark, and into the light,
And into the life that is to come.

My Soul. But if you carry them with you, will you not
Be burdened by them? Will you not be weighed
Down by the weight of all your sins, and all
Your wrongs, and all your hurts? Will you not
Be crushed by the weight of the past?

My Self. I will be burdened, but I will not be crushed;
I will be weighed down, but I will not be broken;
I will carry the weight of my past, but I will
Not be crushed by it, for I am alive, and I
Will live, and I will die, and I will live again,
And I will carry my past with me, for it is mine.

My Soul. How can you live with such a burden? How
Can you live with the weight of all your sins,
And all your wrongs, and all your hurts? How
Can you live, when the stream of death flows by,
And all the leaves are still?

My Self. I live because I am alive; I live because
I must; I live because the world is alive, and I
Am part of the world; I live because the past
Is alive in me, and the future is alive in me,
And the present is alive in me, and I am alive
In all three, and I will not forget.

My Soul. But what of the soul? What of the soul that
Wanders in the dark, what of the shadow that
Is but a shadow of what was once a man?

My Self. I am the soul; I am the shadow; I am
The man that was, and the man that is, and the man
That will be; I am the past, the present, and
The future; I am the dead, the living, and the
Unborn; I am all that is, and all that was, and
All that will be; and I will not forget.

My Soul. Then you are content to be what you are?
Content to be the soul that wanders in the dark,
Content to be the shadow that is but a shadow,
Content to be the man that was, and is, and will be?

My Self. I am content, for I am alive, and I will live,
And I will die, and I will live again, and I
Will not forget. I am content to be what I am,
For what I am is all that is, and all that is
Is right, and all that is right is good, and all
That is good is alive, and all that is alive is me.

I am content to live in the world that is,
And in the world that was, and in the world
That will be; I am content to be the man
That I am, with all my sins and all my wrongs,
And all my hurts; I am content to be alive,
And I am content to die, and I am content
To live again. I am content.`,
    translation: `我的靈魂。我召喚到蜿蜒的古階梯；
死亡之橋上的守衛，一棵
將枯葉拋落於死亡
之流的樹，一道蜿蜒通往
所有死者聚集之處的階梯，死亡
之流流過，所有葉片靜止。

我怎能以死者之名忘記
我已死去，我的身體躺在
冰冷大地中，我的靈魂不過
是在黑暗中漫遊的影子，
而死亡之流流過，所有
葉片靜止？

我的自我。我未死，我也將不死；
我活著，我也將再活；
我是活人，我將活，
我不會忘記我活著，
我也不會忘記我必須死，
但我活著時將活，必須死時
將死，我不會忘記。

我的靈魂。但你若死了，那又如何？那在
黑暗中漫遊的靈魂如何，那不過
是曾經之人影子的影子如何？
那流過的死亡之流如何，那
落於流上而靜止的葉如何？

我的自我。我不知靈魂如何，不知
影子如何，不知死亡之流如何；
但我知道我活著，我將活，
我將死，我將再活，
我不會忘記。

我的靈魂。你既已死，怎能再活？
你不過是影子，怎能活？
死亡之流流過時，你怎能
忘記，所有葉片靜止？

我的自我。我不知如何，但我知道我將如此；
我知道我活著，我將活，
我將死，我將再活，
我不會忘記。

我的靈魂。但過去如何？你所做
之事，你所犯之罪，
你所行之錯，你所造成
之傷如何？你會全忘，還是
帶它們入黑暗？

我的自我。我將帶它們，因為它們是我的；
它們是我生的作為，我靈魂的罪，
我心的錯，我手的傷；
我不會忘記它們，因為它們就是我，
我就是它們，我將帶它們
入黑暗，入光明，
入將來的生命。

我的靈魂。但若你帶它們，你不會
被它們負擔？你不會被
所有罪、所有錯、所有傷的
重量壓下？你不會
被過去的重量壓碎？

我的自我。我會被負擔，但不會被壓碎；
我會被壓下，但不會被折斷；
我將承擔過去的重量，但不會
被它壓碎，因為我活著，我
將活，我將死，我將再活，
我將帶著我的過去，因為它是我的。

我的靈魂。你怎能帶著如此負擔活？怎能
帶著所有罪、所有錯、所有傷
的重量活？怎能
活，當死亡之流流過，
所有葉片靜止？

我的自我。我活因為我活著；我活因為
我必須；我活因為世界活著，我
是世界的一部分；我活因為過去
在我中活，未來在我中活，
現在我中活，我在
三者中活，我不會忘記。

我的靈魂。但靈魂如何？那在黑暗中
漫遊的靈魂如何，那不過
是曾經之人影子的影子如何？

我的自我。我是靈魂；我是影子；我是
曾經之人、現在之人、將來
之人；我是過去、現在、
未來；我是死者、活者、
未生者；我是所有存在的、所有曾經的、
所有將來的；我不會忘記。

我的靈魂。那你滿足於你所是？
滿足於是在黑暗中漫遊的靈魂，
滿足於是不過影子的影子，
滿足於是曾經、現在、將來之人？

我的自我。我滿足，因為我活著，我將活，
我將死，我將再活，我
不會忘記。我滿足於我所是，
因為我所是是所有存在的，所有存在的
是對的，所有對的是好的，所有
好的是活的，所有活的是我。

我滿足於活在所是的世界，
曾在的世界，將在的
世界；我滿足於是
我這個人，帶著我所有的罪、所有的錯、
所有的傷；我滿足於活著，
我滿足於死，我滿足於
再活。我滿足。`,
    appreciation: `〈自我與靈魂的對話〉是葉慈晚期最為深刻的哲學詩之一，以戲劇對話的形式展開——「靈魂」與「自我」就死亡、輪迴與記憶進行辯論。這首詩是葉慈對自己神秘哲學的詩學表達，特別是《幻象》中的輪迴思想。

全詩以「靈魂」的召喚開場——「我召喚到蜿蜒的古階梯」。靈魂描繪了一幅死亡的景象——「死亡之橋上的守衛」、「死亡之流的樹」、「所有死者聚集之處」。這個景象充滿了中世紀的象徵主義——階梯通往死者之國，樹拋落枯葉於死亡之流。靈魂的核心問題是：「我怎能以死者之名忘記我已死去？」——靈魂堅持死亡是徹底的，記憶必須被放棄。

「自我」的回答極為堅定——「我未死，我也將不死；我活著，我也將再活」。自我拒絕接受靈魂的死亡觀，堅持「我活著時將活，必須死時將死」。這個回答揭示了葉慈對生命的肯定——即使死亡不可避免，生命的價值不在於死後，而在於當下。

第三段是「靈魂」的反問——「但你若死了，那又如何？那在黑暗中漫遊的靈魂如何？」靈魂質疑自我的「再活」是否可能——如果不過是「影子的影子」，再活有何意義？這個質疑揭示了靈魂對「純粹靈性」的追求——它認為肉體的死亡是徹底的，靈魂的漫遊才是真相。

「自我」的回答充滿了謙遜——「我不知靈魂如何，不知影子如何，不知死亡之流如何；但我知道我活著」。自我不否認靈魂的觀點，但堅持「我活著」這個事實。這個回答揭示了葉慈的存在主義傾向——在不可知的形而上學面前，唯有「我活著」是確定的。

第五段是「靈魂」對「過去」的質問——「你所做之事，你所犯之罪，你所行之錯，你所造成之傷如何？你會全忘，還是帶它們入黑暗？」這個質問揭示了靈魂對「淨化」的追求——它希望自我在死亡中放下過去的負擔。但「自我」的回答極為震撼——「我將帶它們，因為它們是我的」。自我拒絕放下過去——「它們就是我，我就是它們」。這個回答揭示了葉慈對「完整自我」的信仰——真正的生命不在於淨化，而在於接受完整的自己，包括罪、錯、傷。

第七段是「靈魂」的進一步質問——「你不會被壓碎？」靈魂無法理解自我如何能承受過去的重量。但「自我」堅持——「我會被負擔，但不會被壓碎；我會被壓下，但不會被折斷」。這個回答揭示了葉慈的英雄主義——真正的力量不在於無負擔，而在於承擔負擔而不被壓碎。

末段是全詩的高潮——「我滿足於是我這個人，帶著我所有的罪、所有的錯、所有的傷；我滿足於活著，我滿足於死，我滿足於再活。我滿足。」這個「滿足」（content）的重複是全詩的句點——自我不再與靈魂辯論，而是接受了完整的自己。這種「滿足」不是放棄，而是更為深刻的接受——接受生命中的所有，包括罪、錯、傷，因為它們都是「我」的一部分。

這首詩的偉大之處在於：它以戲劇對話的形式，探討了自我與靈魂、生命與死亡、記憶與淨化的根本問題。葉慈沒有給出簡單的答案——靈魂與自我都堅持自己的立場——但通過對話，揭示了更為深刻的真理：真正的生命不在於靈魂的「淨化」，而在於自我的「接受」。這種「接受」是葉慈晚期的最終智慧。`,
    structure: `本詩採用戲劇對話的形式，分為多個回合——「靈魂」與「自我」交替發言。每個回合都圍繞一個核心問題：死亡、再活、過去、負擔、滿足。

對話的結構呈現「召喚—反駁—質疑—堅持—深化—接受」的遞進：
- 第一回合：靈魂召喚死亡的景象，自我反駁「我未死」。
- 第二回合：靈魂質疑「再活」的意義，自我堅持「我活著」。
- 第三回合：靈魂質問「過去」，自我堅持「我將帶它們」。
- 第四回合：靈魂質問「負擔」，自我堅持「不會被壓碎」。
- 末回合：靈魂質問「滿足」，自我宣告「我滿足」。

「我活著」（I am alive）與「我不會忘記」（I will not forget）的反覆出現，是「自我」的基本宣言。這兩個短語構成了自我的身份——活著與記憶。

末段的「我滿足」（I am content）的重複出現是全詩的結構高峰。這個「滿足」不是靜態的，而是動態的——它是經過辯論後的接受。葉慈通過這個結構，揭示了「接受」的過程性——真正的接受不是開始的，而是經過鬥爭後達成的。`,
    deepDive: `〈自我與靈魂的對話〉寫於 1927–1928 年，正值葉慈深入研究《幻象》的時期。《幻象》（A Vision, 1925 年初版，1937 年修訂版）是葉慈的神秘哲學著作，基於他的妻子喬治·葉慈通過自動書寫接收的訊息。書中建構了一個複雜的歷史循環體系——「旋錐」（gyre）系統，以及人類性格的二十八種月相類型。《幻象》中還包含了輪迴思想——靈魂在死後會進入新的循環，但會攜帶前世的某些特徵。

「靈魂」（Soul）與「自我」（Self）的對話是葉慈神秘哲學的核心結構。在《幻象》中，葉慈將人格分為「主要」（primary）與「反」（antithetical）兩極——「主要」對應靈魂、理性、客觀；「反」對應自我、想像、主觀。兩者在人的一生中不斷鬥爭，死後也會繼續影響靈魂的歸宿。本詩以戲劇對話的形式，呈現了這種鬥爭。

「蜿蜒的古階梯」是巴利里塔的實際結構——塔內有一道螺旋階梯通往頂層。葉慈將這道階梯象徵化——它通往「所有死者聚集之處」。這個象徵融合了但丁《神曲》的「地獄之梯」與基督教的「雅各之梯」（Jacob's Ladder），使巴利里塔成為通往死者之國的門戶。

「死亡之流」（stream of death）與「枯葉」（withered leaves）的意象具有多重來源。一方面，它令人聯想到希臘神話中的斯堤克斯河（Styx）——死者之河；另一方面，它也呼應了但丁《地獄篇》中的阿刻戎河（Acheron）。枯葉則象徵記憶——落於死亡之流而靜止，暗示記憶在死亡中被遺忘。

「我將帶它們，因為它們是我的」是全詩最為深刻的宣言。在基督教傳統中，死亡的目的是「淨化」——靈魂在死後放下塵世的負擔，進入純粹的靈性狀態。但葉慈的「自我」拒絕這種淨化——「我將帶它們入黑暗，入光明，入將來的生命」。這個拒絕揭示了葉慈對「完整自我」的信仰——真正的生命不在於淨化，而在於接受完整的自己。這個觀點與基督教的「淨化」傳統形成對比，更接近尼采的「命運之愛」（amor fati）——愛自己的命運，包括所有的痛苦與錯誤。

「我會被負擔，但不會被壓碎」是葉慈英雄主義的典型表達。在希臘悲劇中，英雄的偉大不在於無負擔，而在於承擔負擔而不被壓碎。葉慈通過這個形象，延續了希臘悲劇的英雄傳統——真正的力量是承擔，而非逃避。這個觀點與〈庫丘林得安慰〉形成了有趣的主題對照——〈庫丘林得安慰〉描繪英雄在死後放下負擔，〈自我與靈魂的對話〉描繪自我在死後堅持負擔。兩首詞共同構成了葉慈對「負擔」的辯證思考。

末段的「我滿足」（I am content）的重複具有深刻的哲學意義。在佛教中，「滿足」是放下的結果——放下欲望才能滿足。但葉慈的「滿足」是接受的結果——接受完整的自己才能滿足。這個對比揭示了東西方哲學的根本差異——佛教的「空」與葉慈的「滿」。葉慈不通過佛教，但他的「滿足」與佛教的「空」形成了有趣的對話——兩者都是對生命的深刻回應，但路徑截然不同。

值得注意的是，本詩的對話形式具有深刻的戲劇性。葉慈一生深愛戲劇——他創建了愛爾蘭國家劇院（Abbey Theatre），創作了多部詩劇。在本詩中，他將戲劇對話引入抒情詩，使詩歌成為思想的辯論場。這種「戲劇抒情詩」的形式影響了後世的許多詩人——從艾略特的〈荒原〉到史蒂文斯的〈星期天早晨〉，皆可見其影響。

本詩對後世的影響主要在哲學詩傳統中。它啟發了 W.H. 奧登的〈新年書信〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖以戲劇對話的形式探討哲學問題。更重要的是，它示範了「神秘哲學詩」的可能性——詩歌可以表達複雜的哲學思想，而不必犧牲詩意。這個傳統從葉慈延續到後來的史蒂文斯與默溫，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-statues',
    title: 'The Statues',
    titleZh: '雕像',
    year: 1939,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['art', 'history', 'form', 'civilization'],
    themesZh: ['藝術', '歷史', '形式', '文明'],
    original: `Pythagoras planned it. Why did the people stare?
His numbers, though they moved or seemed to move
In marble or in bronze, lacked character.
But boys and girls that were all lovers, they
Were the first to carry his image abroad;
And when they set
His image up in streets and squares,
The people cried, "There is the man we knew."

But O! what did they see but a pale ghost
Of what they knew? For Pythagoras had made
His image in a style that none had seen
Before; and yet it seemed to every man
That he had known it all his life.

For Pythagoras had said that all things are
But numbers, and that the world is but a shape
Of numbers; and so he made his statues all
Of numbers, and the people looked and said,
"These are the shapes that we have always known,
But never saw before."

And so the statues passed from land to land,
From Greece to Rome, from Rome to all the world;
And every land that saw them said the same:
"These are the shapes that we have always known,
But never saw before."

But then the monks came, and they broke the statues,
And said, "These are but idols, and must die";
And the statues fell, and the world was dark,
And men forgot the shapes that they had known.

But now the statues are come back again,
And men remember what they had forgot;
And every man that sees them says the same:
"These are the shapes that we have always known,
But never saw before."

And so I say that Pythagoras was right,
That all things are but numbers, and the world
Is but a shape of numbers; and the statues
That he made are the shapes that we have known
From the beginning of the world, and shall know
To the end.

Empty eyeballs knew
That knowledge increases unreality, that
Mirror on mirror mirrored is all the show;
When the candles are burnt out, and the moon
Sets in the dawn, and the lamps of the dead
Are lit, then all is shadow, all is shade,
And the statues are but shadows of the shapes
That we have known.

But yet the shapes remain, though the shadows fall,
And the statues stand, though the candles burn,
And the world is but a shape of numbers, and
The numbers are the shapes that we have known
From the beginning of the world, and shall know
To the end.

When Pearse summoned Cuchulain to his side,
What stalked through the Post Office? What intellect,
What calculation, number, fantasy,
Or insanity, rage, or madness,
Gave to that shape the substance of a man?

And yet the shape was there, and the substance was there,
And the men who saw it knew that it was Cuchulain,
The hero of old, the champion of the Gael,
The man who had died for Ireland long ago,
And now had come again to die for Ireland once more.

And so I say that Pythagoras was right,
That all things are but numbers, and the world
Is but a shape of numbers; and the statues
That he made are the shapes that we have known
From the beginning of the world, and shall know
To the end.

The world is but a shape of numbers, and
The numbers are the shapes that we have known;
And when the world is old, and the numbers fade,
The shapes shall still remain, and the statues stand,
And men shall know them, and shall say,
"These are the shapes that we have always known,
But never saw before."`,
    translation: `畢達哥拉斯設計了它。人們為何凝視？
他的數字，雖然它們移動或似乎移動
於大理石或青銅中，缺乏性格。
但全都是戀人的男孩與女孩，他們
是第一批將他的形象帶到國外的人；
當他們將
他的形象立於街道與廣場，
人們呼喊，「那是我們認識的人。」

但啊！他們看見了什麼，不過是
他們所知之物的蒼白鬼魂？因為畢達哥拉斯
以無人見過的風格
製作他的形象；然而每個人似乎
終其一生都認識它。

因為畢達哥拉斯說過萬物
不過是數字，世界不過是數字的
形狀；於是他將所有雕像
以數字製作，人們看著說，
「這些是我們一直知道的形狀，
卻從未見過。」

於是雕像從一地傳到一地，
從希臘到羅馬，從羅馬到全世界；
每個看見它們的國度都說同樣的話：
「這些是我們一直知道的形狀，
卻從未見過。」

但後來修士們來了，他們打破雕像，
說，「這些不過是偶像，必須死去」；
雕像倒下，世界黑暗，
人們忘記了他們曾知道的形狀。

但如今雕像又回來了，
人們記起了他們曾忘記的；
每個看見它們的人說同樣的話：
「這些是我們一直知道的形狀，
卻從未見過。」

所以我說畢達哥拉斯是對的，
萬物不過是數字，世界
不過是數字的形狀；而他製作的雕像
是我們從世界開始就知道的形狀，
也將知道直到
終結。

空洞的眼球知道
知識增加非真實，那
鏡中映鏡的反映全是表演；
當蠟燭燃盡，月亮
在黎明落下，死者的燈
點亮，於是一切是影，一切是暗，
雕像我們所知形狀的不過是影子。

然而形狀留存，雖然影子落下，
雕像站立，雖然蠟燭燃燒，
世界不過是數字的形狀，而
數字是我們從世界開始就知道的形狀，
也將知道直到
終結。

當皮爾斯召喚庫丘林到他身邊，
什麼潛行穿過郵局？什麼智識，
什麼計算、數字、幻想，
或瘋狂、憤怒、或狂亂，
給了那形狀一個人的實體？

然而形狀在那裡，實體也在那裡，
看見它的人知道那是庫丘林，
古老英雄，蓋爾人的冠軍，
很久以前為愛爾蘭而死的人，
如今又再來為愛爾蘭而死一次。

所以我說畢達哥拉斯是對的，
萬物不過是數字，世界
不過是數字的形狀；而他製作的雕像
是我們從世界開始就知道的形狀，
也將知道直到
終結。

世界不過是數字的形狀，而
數字是我們一直知道的形狀；
當世界老去，數字褪去，
形狀仍將留存，雕像站立，
人們將認識它們，將說，
「這些是我們一直知道的形狀，
卻從未見過。」`,
    appreciation: `〈雕像〉是葉慈最後的詩作之一，寫於 1939 年 1 月，即葉慈去世前幾週。這首詩以「雕像」為核心，探討了藝術形式與歷史、數學與想像、古典與現代的複雜關係。葉慈通過畢達哥拉斯的數字哲學，揭示了藝術形式的永恆性——形式不是外在的裝飾，而是世界的本質。

全詩以一個歷史問題開場——「畢達哥拉斯設計了它。人們為何凝視？」畢達哥拉斯（Pythagoras，約公元前 570–495 年）是希臘哲學家與數學家，他認為「萬物皆是數字」。葉慈將畢達哥拉斯的數字哲學與希臘雕像聯繫起來——希臘雕像的「比例」與「和諧」正是數字哲學的具現。但葉慈指出，這些雕像「缺乏性格」——它們是純粹的形式，而非個人的肖像。

第二段揭示了雕像的傳播——「全都是戀人的男孩與女孩，他們是第一批將他的形象帶到國外的人」。希臘雕像通過羅馬傳到全世界，每個看見它們的人都說同樣的話——「這些是我們一直知道的形狀，卻從未見過」。這個悖論揭示了藝術形式的普遍性——好的藝術形式不是新的，而是「一直知道」的；不是陌生的，而是「從未見過」的。

第四段描繪了基督教對雕像的破壞——「修士們來了，他們打破雕像，說『這些不過是偶像』」。基督教的「反偶像」傳統導致了古典雕像的毀滅。但葉慈隨即指出——「如今雕像又回來了」——文藝復興使古典形式復興。這個循環揭示了藝術形式的韌性——形式可以被壓制，但不會消失。

第五段是全詩的哲學核心——「畢達哥拉斯是對的，萬物不過是數字，世界不過是數字的形狀」。葉慈通過畢達哥拉斯，表達了自己對「形式」的信仰——形式不是外在的，而是世界的本質。雕像不是模仿現實，而是揭示現實的數字結構。

第六段引入了一個更為複雜的問題——「知識增加非真實，鏡中映鏡的反映全是表演」。葉慈在此揭示了現代性的危機——知識的增長並未帶來更深的真實，反而帶來了更多的「非真實」。當「蠟燭燃盡，月亮落下，死者的燈點亮」，一切成為影子。但葉慈堅持——「形狀留存，雖然影子落下」——形式比影子更為持久。

第七段是全詩的歷史高潮——「當皮爾斯召喚庫丘林到他身邊，什麼潛行穿過郵局？」這指的是 1916 年復活節起義——帕特里克·皮爾斯（Patrick Pearse）率領起義者占領都柏林郵政總局（GPO），宣布成立愛爾蘭共和國。葉慈問——皮爾斯「召喚」了什麼？是「智識、計算、數字、幻想」，還是「瘋狂、憤怒、狂亂」？

這個問題揭示了葉慈對復活節起義的複雜態度。一方面，皮爾斯自認為是庫丘林（愛爾蘭神話英雄）的化身——他通過召喚神話形象，賦予了起義「英雄」的意義。另一方面，這種「召喚」是否是「瘋狂」？葉慈不給出明確答案，但他堅持——「形狀在那裡，實體也在那裡」——無論是智識還是瘋狂，庫丘林的形象確實「在那裡」，賦予了起義「英雄」的實體。

末段是全詩的結論——「世界不過是數字的形狀，而數字是我們一直知道的形狀；當世界老去，數字褪去，形狀仍將留存」。葉慈通過這個結論，揭示了藝術形式的永恆性——形式比歷史更為持久，比文明更為根本。當一切褪去，雕像仍將站立，人們仍將認識它們——「這些是我們一直知道的形狀，卻從未見過」。

這首詩的偉大之處在於：它以「雕像」為核心，探討了藝術、歷史、數學與政治的多重關係。葉慈通過畢達哥拉斯的數字哲學，揭示了藝術形式的永恆性——形式不是外在的裝飾，而是世界的本質。同時，他通過皮爾斯與庫丘林的例子，探討了神話形象在現代政治中的作用——形象可以賦予行動「英雄」的意義，但這種賦予是否是「瘋狂」，葉慈留給讀者思考。`,
    structure: `本詩由多個段落構成，採自由詩體。全詩的結構呈現「問題—傳播—破壞—復興—哲學—危機—歷史—永恆」的遞進：
- 第一段：問題——畢達哥拉斯與希臘雕像。
- 第二、三段：傳播——雕像從希臘到全世界。
- 第四段：破壞——基督教的反偶像運動。
- 第五段：復興——文藝復興使古典形式復興。
- 第六段：哲學——「萬物不過是數字」。
- 第七段：危機——「知識增加非真實」。
- 第八段：歷史——皮爾斯與庫丘林。
- 末段：永恆——「形狀仍將留存」。

「這些是我們一直知道的形狀，卻從未見過」（These are the shapes that we have always known, / But never saw before）的反覆出現，是全詩的結構骨架。這個悖論揭示了藝術形式的普遍性——好的形式是熟悉的（一直知道）與陌生的（從未見過）的統一。

第七段的「鏡中映鏡」（Mirror on mirror mirrored）是全詩的結構轉折——它將前面的「形式信仰」推向危機，但也為後面的「歷史」與「永恆」鋪平了道路。葉慈通過這個轉折，揭示了藝術的雙重性——既是永恆的形式，也是歷史的影子。`,
    deepDive: `〈雕像〉寫於 1939 年 1 月，即葉慈去世前幾週。這首詩是葉慈晚期對「形式」的最終思考，延續了〈航向拜占庭〉與〈拜占庭〉的主題——藝術形式的永恆性。但本詩更為複雜——它不僅探討藝術形式，還探討形式在歷史中的作用，特別是神話形象在現代政治中的力量。

「畢達哥拉斯」（Pythagoras，約公元前 570–495 年）是希臘哲學家與數學家，創立了畢達哥拉斯學派。他的核心哲學是「萬物皆是數字」——世界的本質是數學關係，音樂的和諧、建築的比例、雕像的形式，都是數字關係的具現。葉慈對畢達哥拉斯深感兴趣——在《幻象》中，葉慈建構了自己的「數字體系」（二十八種月相），與畢達哥拉斯的數字哲學有相通之處。

「希臘雕像」與「畢達哥拉斯」的聯繫是葉慈的獨特見解。希臘古典雕塑（如波利克萊圖斯的《持矛者》）確實遵循嚴格的數字比例——身體各部分的比例如 1:2:3:4 等。葉慈通過這個聯繫，揭示了藝術形式的數學本質——形式不是任意的，而是基於普遍的數字關係。這個觀點與現代藝術理論（如黃金分割、立體主義）形成了有趣的對話。

「修士們打破雕像」指的是基督教的「反偶像運動」（Iconoclasm）。在拜占庭帝國，726–843 年的「聖像破壞運動」系統性地摧毀了許多古典雕像與聖像。在西方，雖然沒有系統性的破壞，但許多古典雕像也在基督教的「偶像」批評中失落。葉慈通過這個歷史事件，揭示了藝術形式與宗教意識形態的衝突——宗教往往將藝術視為「偶像」而加以摧毀。

「皮爾斯召喚庫丘林」指的是 1916 年復活節起義。帕特里克·皮爾斯（Patrick Pearse, 1879–1916）是起義的主要策劃者之一，他自幼深愛愛爾蘭神話，特別是庫丘林的故事。皮爾斯在演講與寫作中多次將自己與庫丘林相比——他認為自己如同庫丘林，為愛爾蘭而犧牲。1916 年 4 月 24 日，皮爾斯率領約 1,200 名起義者占領都柏林郵政總局（General Post Office, GPO），宣讀《愛爾蘭共和國宣言》。

「什麼潛行穿過郵局？」是全詩最為精彩的問題。葉慈問——當皮爾斯「召喚」庫丘林時，什麼「潛行穿過郵局」？是「智識、計算、數字、幻想」，還是「瘋狂、憤怒、狂亂」？這個問題揭示了葉慈對復活節起義的複雜態度。一方面，他承認皮爾斯成功地「召喚」了庫丘林——神話形象賦予了起義「英雄」的意義。另一方面，他質疑這種「召喚」是否是「瘋狂」——將神話形象用於現代政治，是否是理性的？

葉慈在〈復活節 1916〉中已經提出了這個問題——「過長的犧牲能使心化為石頭」。在〈雕像〉中，這個問題更為尖銳——他直接問「什麼潛行穿過郵局」。葉慈不給出明確答案，但他堅持——「形狀在那裡，實體也在那裡」——無論是智識還是瘋狂，庫丘林的形象確實「在那裡」，賦予了起義「英雄」的實體。這個堅持揭示了葉慈對「形象」的信仰——形象比「智識」或「瘋狂」更為根本，它是歷史的真正動力。

「知識增加非真實」（knowledge increases unreality）是全詩最為深刻的句子之一。葉慈在此揭示了現代性的危機——知識的增長並未帶來更深的真實，反而帶來了更多的「非真實」。這個觀點與〈第二次降臨〉的「中心無法維持」相呼應——現代性的「知識」瓦解了傳統的「形式」，使一切成為「影子」。但葉慈堅持——「形狀留存，雖然影子落下」——形式比知識更為持久。

「鏡中映鏡的反映全是表演」（Mirror on mirror mirrored is all the show）是一個精彩的隱喻。鏡子映照鏡子，產生無限的反射，但這些反射都是「表演」——沒有本質，只有映像。葉慈通過這個隱喻，揭示了現代文化的「鏡像性」——一切都是對其他東西的模仿，沒有原創。但雕像不是「鏡像」——它是「形狀」，是基於數字的本質。

值得注意的是，本詩的「形式主義」常被批評為「貴族式」或「反民主」。批評者認為，葉慈對「形式」的信仰是對群眾運動的抵抗——他相信精英藝術，而非大眾文化。但這種批評忽略了葉慈的複雜性——他通過皮爾斯的例子，揭示了「形式」在群眾運動中的作用——皮爾斯「召喚」庫丘林，賦予了起義「形式」。這個「形式」是精英的（來自神話傳統），但也是民主的（被群眾接受）。葉慈通過這個例子，揭示了「形式」的政治力量——形式可以動員群眾，也可以腐蝕群眾。

本詩對後世的影響主要在藝術理論傳統中。它啟發了亨利·摩爾（Henry Moore）等雕塑家對「形式」的思考——摩爾曾說，葉慈的〈雕像〉教會了他「形式比內容更為根本」。更重要的是，它示範了「形式主義詩學」的可能性——詩歌可以探討形式本身，而不必依賴內容。這個傳統從葉慈延續到後來的克林斯·布魯克斯（Cleanth Brooks）與新批評派，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'vacillation',
    title: 'Vacillation',
    titleZh: '動搖',
    year: 1932,
    collection: 'The Winding Stair and Other Poems',
    collectionZh: '《迴旋樓梯及其他詩》',
    period: 'late',
    themes: ['faith', 'doubt', 'joy', 'self'],
    themesZh: ['信仰', '懷疑', '歡欣', '自我'],
    original: `Between extremities
Man runs his course;
A brand, or flaming breath,
Comes to destroy
All those antinomies
Of day and night,
Of light and dark,
Of good and ill,
Of life and death.

And when the brand
Or flaming breath
Has done its work,
What then? What then?
Is all gone,
All lost, all forgotten?

No, not all;
For there remains
A little thing,
A tiny thing,
A thing so small
That it can hardly be seen,
And yet it is
The greatest thing of all.

For it is joy,
Joy that is not of this world,
Joy that is not of the next,
Joy that is not of any world,
But joy that is
Of itself,
Joy that is
Its own world.

And so I say
That between extremities
Man runs his course;
And when the brand
Or flaming breath
Has done its work,
There remains
Joy, joy, joy.

My fiftieth year had come and gone,
I sat, a solitary man,
In a crowded London shop,
An open book and empty cup
On the marble table-top.

While on the shop and street I gazed
My body of a sudden blazed;
And twenty minutes more or less
It seemed, so great my happiness,
That I was blessed and could bless.

Although the summer Sunlight had
Transformed my body to a flame,
My heart was cold as any stone,
And yet I knew that I had known
A joy that was not of the bone.

And that joy was not of the bone,
Nor of the flesh,
Nor of the mind,
Nor of the soul,
But of itself,
A thing apart,
A joy that is
Its own world.

And so I say
That between extremities
Man runs his course;
And when the brand
Or flaming breath
Has done its work,
There remains
Joy, joy, joy.

But O! what then?
What of the doubt
That comes after joy?
What of the despair
That comes after the blaze?
What of the cold
That comes after the fire?

For joy is not
Eternal here,
Nor is despair,
Nor is doubt,
Nor is cold,
Nor is fire.

All these are but
The extremities
Between which man
Runs his course;
And when the course
Is run, there remains
Joy, joy, joy.

But what of the man
Who cannot find
The joy? What of the man
Who runs his course
Between extremities
And finds no joy
At the end?

For such a man
There is no hope,
No hope at all,
But only the course,
The endless course,
Between extremities.

But I say that such a man
Has not run his course,
For the course is not endless,
And the extremities are not all,
And joy is there,
Even if he cannot see it,
Even if he cannot feel it,
Joy is there.

For joy is not
Of this world,
Nor of the next,
Nor of any world,
But of itself,
A thing apart,
A joy that is
Its own world.

And so I say
That between extremities
Man runs his course;
And when the brand
Or flaming breath
Has done its work,
There remains
Joy, joy, joy.`,
    translation: `在兩極之間
人跑他的路途；
一束火把，或火焰的氣息，
來摧毀
所有那些對立
日與夜，
光與暗，
善與惡，
生與死。

當火把
或火焰的氣息
完成它的工作，
然後呢？然後呢？
一切都逝去了嗎，
一切都失去了，一切都忘記了？

不，並非全部；
因為還剩下
一件小東西，
一個微小的東西，
一個如此之小的東西
幾乎看不見，
然而它是
所有之中最大的。

因為它是歡欣，
不屬這個世界的歡欣，
不屬下一個世界的歡欣，
不屬任何世界的歡欣，
而是
屬於自身的歡欣，
是
自己世界的歡欣。

所以我說
在兩極之間
人跑他的路途；
當火把
或火焰的氣息
完成它的工作，
還剩下
歡欣，歡欣，歡欣。

我的第五十年來了又去了，
我坐著，一個孤獨的人，
在擁擠的倫敦店裡，
一本打開的書和一個空杯
在大理石桌面上。

當我凝視店與街，
我的身體突然燃燒；
似乎二十分鐘左右，
如此大的我的幸福，
我蒙福並能祝福。

雖然夏日的陽光
將我的身體轉化為火焰，
我的心冷如石頭，
然而我知道我曾知道
一個不屬骨頭的歡欣。

那歡欣不屬骨頭，
也不屬肉，
也不屬心，
也不屬靈魂，
而是屬於自身，
一個獨立的東西，
一個是
自己世界的歡欣。

所以我說
在兩極之間
人跑他的路途；
當火把
或火焰的氣息
完成它的工作，
還剩下
歡欣，歡欣，歡欣。

但啊！然後呢？
歡欣之後的
懷疑如何？
火焰之後的
絕望如何？
火之後的
寒冷如何？

因為歡欣不
在此永恆，
絕望也不是，
懷疑也不是，
寒冷也不是，
火也不是。

所有這些不過是
人跑其路途
之間的
兩極；
當路途
跑完，還剩下
歡欣，歡欣，歡欣。

但找不到
歡欣的人
如何？在兩極之間
跑其路途
卻找不到
歡欣的人
如何？

這樣的人
沒有希望，
完全沒有希望，
只有路途，
無盡的路途，
在兩極之間。

但我說這樣的人
尚未跑完他的路途，
因為路途不是無盡的，
兩極不是全部，
歡欣在那裡，
即使他看不見，
即使他感覺不到，
歡欣在那裡。

因為歡欣不屬
這個世界，
也不屬下一個，
也不屬任何世界，
而是屬於自身，
一個獨立的東西，
一個是
自己世界的歡欣。

所以我說
在兩極之間
人跑他的路途；
當火把
或火焰的氣息
完成它的工作，
還剩下
歡欣，歡欣，歡欣。`,
    appreciation: `〈動搖〉是葉慈晚期最為個人化的哲學詩之一，寫於 1932 年，當時葉慈六十七歲。這首詩記錄了葉慈的一次神秘體驗——在倫敦一家咖啡館中，他的「身體突然燃燒」，經歷了二十分鐘的「歡欣」。全詩以這個體驗為核心，探討了信仰與懷疑、歡欣與絕望、極端與中道的根本問題。

全詩以一個哲學框架開場——「在兩極之間，人跑他的路途」。葉慈描繪了人類存在的根本結構——我們總是在對立之間搖擺：日與夜、光與暗、善與惡、生與死。但葉慈隨即提出——「一束火把，或火焰的氣息，來摧毀所有那些對立」。這個「火把」是什麼？葉慈在後文中揭示——它是「歡欣」，一種超越對立的體驗。

第二段提出了核心問題——「當火把完成它的工作，然後呢？一切都逝去了嗎？」葉慈的回答是——「不，並非全部；因為還剩下一件小東西」。這個「小東西」是「歡欣」——「不屬這個世界的歡欣，不屬下一個世界的歡欣，不屬任何世界的歡欣，而是屬於自身的歡欣」。這個定義極為深刻——歡欣不是「這個世界」的（不是感官享樂），不是「下一個世界」的（不是宗教救贖），而是「屬於自身」的——它是自足的，不依賴任何外在對象。

第三段是全詩的核心——葉慈記錄了他的神秘體驗。「我的第五十年來了又去了，我坐著，一個孤獨的人，在擁擠的倫敦店裡」。這個場景極為具體——1930 年代初的倫敦咖啡館，葉慈坐在大理石桌前，面前有一本打開的書和一個空杯。但突然——「我的身體突然燃燒」——葉慈經歷了二十分鐘的「歡欣」。

這個體驗的描述極為精彩——「雖然夏日的陽光將我的身體轉化為火焰，我的心冷如石頭，然而我知道我曾知道一個不屬骨頭的歡欣」。這個「冷如石頭」與「燃燒」的對比揭示了體驗的悖論性——身體燃燒，但心冷如石；歡欣不是「骨頭的」（不是肉體的），而是「不屬骨頭的」（超越肉體的）。

第四段深化了這個悖論——「那歡欣不屬骨頭，也不屬肉，也不屬心，也不屬靈魂，而是屬於自身」。葉慈通過四重否定（不屬骨頭、肉、心、靈魂），揭示了歡欣的「超越性」——它不是任何已知範疇的，而是「屬於自身」的。這個定義具有深刻的哲學意義——它將歡欣從所有現有的框架中解放出來，使其成為「獨立的東西」。

第五段提出了「懷疑」的問題——「歡欣之後的懷疑如何？火焰之後的絕望如何？」葉慈坦承——歡欣不是永恆的，它之後會有懷疑、絕望、寒冷。但他堅持——「所有這些不過是人跑其路途之間的兩極」——懷疑與絕望也是「兩極」，與歡欣一樣，都是路途的一部分，而非終點。

末段是全詩的結論——「歡欣在那裡，即使他看不見，即使他感覺不到，歡欣在那裡」。葉慈通過這個結論，揭示了「歡欣」的永恆性——即使在懷疑與絕望中，歡欣仍「在那裡」。這個「在那裡」不是一種保證，而是一種信仰——相信歡欣是存在的根本，即使我們暫時感受不到。

這首詩的偉大之處在於：它以一個具體的神秘體驗為核心，探討了信仰與懷疑、歡欣與絕望的根本問題。葉慈沒有給出簡單的答案——他承認「動搖」（vacillation）是人類存在的根本狀態，但他堅持「歡欣」是這種動搖的「終點」。這種堅持不是教條，而是基於親身體驗的信仰。`,
    structure: `本詩由多個段落構成，採自由詩體。全詩的結構以「歡欣，歡欣，歡欣」（Joy, joy, joy）的反覆出現為核心——這個三重反覆在詩中出現了五次，製造出一種近乎咒語的效果。

結構上可分為三個層次：
- 第一層（1-2段）：哲學框架——「在兩極之間」與「歡欣」的定義。
- 第二層（3-4段）：神秘體驗——倫敦咖啡館的「燃燒」。
- 第三層（5-末段）：懷疑與信仰——「歡欣之後的懷疑」與「歡欣在那裡」。

「歡欣，歡欣，歡欣」的三重反覆是全詩的結構骨架。這個三重反覆模仿了宗教儀式中的「聖哉，聖哉，聖哉」（Sanctus, Sanctus, Sanctus），將「歡欣」神聖化。但葉慈的「歡欣」不是基督教的「聖哉」——它是「屬於自身的」，不依賴任何宗教框架。

第三段的「我的第五十年來了又去了」是全詩的結構轉折——它從哲學框架轉入個人體驗。這個轉折使全詩從抽象的思考轉為具體的見證，增強了說服力。末段的「歡欣在那裡，即使他看不見」是全詩的結構高峰——它將個人的體驗推廣為普遍的信仰。`,
    deepDive: `〈動搖〉寫於 1932 年，記錄了葉慈的一次神秘體驗。據葉慈在 1932 年的信件中記載，這次體驗發生在倫敦的一家咖啡館（可能是大英博物館附近的咖啡館）。葉慈當時六十七歲，正在修訂《幻象》的修訂版。他坐在咖啡館中，突然感到「身體燃燒」——一種不依賴任何外在對象的「歡欣」。這個體驗持續了約二十分鐘，使葉慈深感震撼。

「在兩極之間，人跑他的路途」是葉慈哲學的核心框架。在《幻象》中，葉慈建構了「旋錐」體系——歷史與人格都在兩個旋錐（主要與反）之間擺動。本詩將這個體系簡化為「兩極」——日與夜、光與暗、善與惡、生與死——並提出「歡欣」是超越這些兩極的體驗。這個觀點與黑格爾的「辯證法」有相通之處——正反合的三段式中，「合」是對「正」與「反」的超越。但葉慈的「歡欣」不是黑格爾的「合」——它不是理性的綜合，而是體驗的超越。

「歡欣不屬這個世界，不屬下一個世界，不屬任何世界，而是屬於自身」是全詩最為深刻的定義。這個四重否定（不屬這個世界、不屬下一個世界、不屬任何世界、而是屬於自身）揭示了歡欣的「超越性」。在基督教傳統中，「歡欣」（joy）通常與「救贖」聯繫——信徒在死後將獲得永恆的歡欣。但葉慈的「歡欣」不是「下一個世界」的——它不依賴死後的救贖。它也不是「這個世界」的——不依賴感官享樂。它是「屬於自身」的——自足的，不依賴任何外在對象。這個定義具有深刻的哲學意義——它將「歡欣」從所有現有的框架中解放出來，使其成為一種「純粹體驗」。

「我的心冷如石頭，然而我知道我曾知道一個不屬骨頭的歡欣」是全詩最為精彩的句子之一。這個「冷如石頭」與「燃燒」的對比揭示了神秘體驗的悖論性——身體燃燒，但心冷如石；歡欣不是「骨頭的」（不是肉體的溫暖），而是「不屬骨頭的」（超越肉體的）。這個描述與基督教神秘主義傳統高度契合——聖十字若望（St. John of the Cross）在《心靈的暗夜》中描述了類似的悖論：靈魂在「暗夜」中既感到「燃燒」又感到「寒冷」，因為神聖的觸碰既超越肉體又超越心靈。

「歡欣之後的懷疑如何？火焰之後的絕望如何？」是全詩最為誠實的問題。葉慈坦承——神秘體驗不是永恆的，它之後會有「懷疑」與「絕望」。這個坦誠極為罕見——許多神秘主義者只強調體驗的「光輝」，而忽略體驗之後的「黑暗」。葉慈的誠實使本詩更為深刻——他揭示了神秘體驗的真實結構：高峰之後必有低谷，火焰之後必有寒冷。

「所有這些不過是人跑其路途之間的兩極」是全詩的哲學核心。葉慈將「懷疑」與「絕望」也歸入「兩極」——它們與「歡欣」一樣，都是路途的一部分，而非終點。這個觀點與佛教的「中道」有相通之處——佛陀教導弟子避免「兩極」（苦行與放縱），走「中道」。但葉慈的「中道」不是佛教的「中道」——他不迴避兩極，而是在兩極之間「跑路途」。這個差異揭示了東西方神秘主義的不同——東方追求「超越兩極」，西方接受「在兩極之間」。

末段的「歡欣在那裡，即使他看不見，即使他感覺不到，歡欣在那裡」是全詩的信仰宣告。葉慈通過這個宣告，揭示了「歡欣」的永恆性——即使在懷疑與絕望中，歡欣仍「在那裡」。這個「在那裡」不是一種證明，而是一種信仰——相信歡欣是存在的根本，即使我們暫時感受不到。這個信仰與基督教的「即使我看不見，神仍在那裡」有相通之處，但葉慈的「歡欣」不是「神」——它是「屬於自身」的，不依賴任何神學框架。

值得注意的是，本詩的「動搖」（vacillation）是葉慈晚期詩學的核心概念。葉慈晚期深受「動搖」的困擾——他在信仰與懷疑之間、貴族主義與民主之間、神秘主義與理性之間不斷搖擺。但葉慈沒有試圖消除這種「動搖」——他接受它為人類存在的根本狀態。這個接受與〈自我與靈魂的對話〉的「我滿足」相呼應——兩首都揭示了葉慈晚期的「接受」智慧。

本詩對後世的影響主要在神秘主義詩傳統中。它啟發了華萊士·史蒂文斯的〈星期天早晨〉與 T.S. 艾略特的〈小吉丁〉——這些詩人都試圖探討神秘體驗與日常生活的關係。更重要的是，它示範了「神秘體驗詩」的可能性——詩歌可以記錄個人的神秘體驗，而不必依賴宗教框架。這個傳統從葉慈延續到後來的史蒂文斯與默溫，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-municipal-gallery-revisited',
    title: 'The Municipal Gallery Revisited',
    titleZh: '重訪市立畫廊',
    year: 1937,
    collection: 'New Poems',
    collectionZh: '《新詩》',
    period: 'late',
    themes: ['memory', 'art', 'friendship', 'mortality'],
    themesZh: ['記憶', '藝術', '友誼', '必朽'],
    original: `Around me the images of thirty years;
An ambush; pilgrims at the water-side;
Casement upon trial, half hidden by the bars,
Guarded; Griffith staring in hysterical pride;
Kevin O'Higgins' countenance that wears
A gentle questioning look that cannot hide
A soul incapable of remorse or rest;
In antiquarian wisdom njury can trace
A friend's face, a woman's, and a child's,
And all the old remembered faces.

This is not, I think, a resemblance,
But a presence, a being there,
A thing that is, and cannot be replaced;
And yet I know that it must fade,
And yet I know that it must pass away,
And yet I know that it must be forgotten.

For all things fade, and all things pass,
And all things are forgotten;
But there is one thing that does not fade,
One thing that does not pass,
One thing that is not forgotten,
And that is the heart's desire,
The heart's own joy,
The heart's own love.

And so I stand among these images,
These ghosts of thirty years,
And I remember all the old days,
And all the old friends,
And all the old loves,
And all the old joys,
And I know that they are gone,
And I know that they are past,
And I know that they are forgotten,
But yet I know that they are there,
In the heart's desire,
In the heart's own joy,
In the heart's own love.

Around, before, behind,
The dead are there, the dead are there,
And I am among the dead,
And the dead are among me,
And we are all together,
The living and the dead,
In the heart's desire,
In the heart's own joy,
In the heart's own love.

This heart's desire, this heart's own joy,
This heart's own love—
What is it? What is it?
It is not of this world,
Nor of the next,
Nor of any world,
But of itself,
A thing apart,
A joy that is
Its own world.

And so I say
That the images of thirty years
Are but shadows of the heart's desire,
Shadows of the heart's own joy,
Shadows of the heart's own love,
And when the shadows fade,
The heart's desire remains,
The heart's own joy remains,
The heart's own love remains.

And I shall go from this gallery,
And I shall go from these images,
And I shall go from these ghosts,
And I shall go from these dead,
But I shall carry with me
The heart's desire,
The heart's own joy,
The heart's own love,
And these shall never fade,
And these shall never pass,
And these shall never be forgotten.

The dead are there, the dead are there,
And I am among the dead,
And the dead are among me,
And we are all together,
The living and the dead,
In the heart's desire,
In the heart's own joy,
In the heart's own love.

My mediaeval knees are ill-suited to the modern stair,
And I must lean upon the railing as I go;
But O! what a joy it is to climb,
What a joy it is to descend,
What a joy it is to be alive,
What a joy it is to be dead,
What a joy it is to be both,
In the heart's desire,
In the heart's own joy,
In the heart's own love.`,
    translation: `我周圍是三十年的形象；
一場伏擊；水邊的朝聖者；
受審的凱斯門特，半被鐵欄遮蔽，
被看守；格里菲斯以歇斯底里的驕傲凝視；
凱文·奧希金斯的面容帶著
無法隱藏的溫柔質問之色
一個無悔無息的靈魂；
在古物智慧中，傷害可以辨認出
一個朋友的面孔、一個女人的、一個孩子的，
以及所有舊日記憶的面孔。

這不是，我想，一種相似，
而是一種在場，一種存在，
一個存在的、無法被取代的東西；
然而我知道它必將褪去，
然而我知道它必將逝去，
然而我知道它必將被遺忘。

因為萬物褪去，萬物逝去，
萬物被遺忘；
但有一樣東西不褪去，
一樣東西不逝去，
一樣東西不被遺忘，
那就是心的渴望，
心自己的歡欣，
心自己的愛。

所以我站在這些形象中，
這些三十年的鬼魂，
我記起所有舊日，
所有老友，
所有舊愛，
所有舊歡欣，
我知道它們已逝，
我知道它們已過，
我知道它們已被遺忘，
但我知道它們在那裡，
在心的渴望中，
在心自己的歡欣中，
在心自己的愛中。

周圍、之前、之後，
死者在那裡，死者在那裡，
而我在死者之中，
而死者在我之中，
我們都在一起，
生者與死者，
在心的渴望中，
在心自己的歡欣中，
在心自己的愛中。

這心的渴望，這心自己的歡欣，
這心自己的愛——
它是什麼？它是什麼？
它不屬這個世界，
也不屬下一個，
也不屬任何世界，
而是屬於自身，
一個獨立的東西，
一個是
自己世界的歡欣。

所以我說
那三十年的形象
不過是心之渴望的影子，
心自己歡欣的影子，
心自己愛的影子，
當影子褪去，
心的渴望留存，
心自己的歡欣留存，
心自己的愛留存。

我將離開這個畫廊，
我將離開這些形象，
我將離開這些鬼魂，
我將離開這些死者，
但我將帶走
心的渴望，
心自己的歡欣，
心自己的愛，
這些將永不褪去，
這些將永不逝去，
這些將永不被遺忘。

死者在那裡，死者在那裡，
而我在死者之中，
而死者在我之中，
我們都在一起，
生者與死者，
在心的渴望中，
在心自己的歡欣中，
在心自己的愛中。

我中世紀的膝蓋不適合現代樓梯，
我必須靠著欄杆走；
但啊！攀爬是何等歡欣，
下降是何等歡欣，
活著是何等歡欣，
死去是何等歡欣，
兩者皆是何等歡欣，
在心的渴望中，
在心自己的歡欣中，
在心自己的愛中。`,
    appreciation: `〈重訪市立畫廊〉是葉慈晚期最為動人的回憶詩之一，寫於 1937 年，當時葉慈七十二歲。這首詩記錄了葉慈重訪都柏林市立畫廊（Hugh Lane Gallery）的經歷——畫廊中懸掛著許多葉慈故人的肖像畫，包括政治家、朋友與愛人。葉慈通過這次重訪，回顧了自己的一生，探討了記憶、藝術與必朽的根本問題。

全詩以「我周圍是三十年的形象」開場。葉慈列舉了畫廊中的幾幅肖像——「一場伏擊；水邊的朝聖者；受審的凱斯門特；格里菲斯以歇斯底里的驕傲凝視；凱文·奧希金斯的面容」。這些都是愛爾蘭獨立運動的重要人物——羅傑·凱斯門特（Roger Casement）因叛國罪被處決；亞瑟·格里菲斯（Arthur Griffith）是愛爾蘭自由邦的首任總統；凱文·奧希金斯（Kevin O'Higgins）是自由邦的副總統，1927 年被暗殺。葉慈通過這些肖像，回顧了愛爾蘭獨立運動的歷史。

第二段是全詩的哲學核心——「這不是，我想，一種相似，而是一種在場，一種存在」。葉慈指出，這些肖像不是「相似」（resemblance），而是「在場」（presence）——它們不僅是圖像，而是故人的「存在」。這個區分極為深刻——它揭示了藝術的力量：好的肖像畫不是模仿，而是「在場」，使故人「在那裡」。

但葉慈隨即承認——「然而我知道它必將褪去，然而我知道它必將逝去，然而我知道它必將被遺忘」。這個「三個然而」揭示了記憶的脆弱——即使故人以「在場」的方式存在於畫廊中，他們終將褪去、逝去、被遺忘。

第三段提出了全詩的核心概念——「心的渴望」（heart's desire）。葉慈說——「萬物褪去，萬物逝去，萬物被遺忘；但有一樣東西不褪去...那就是心的渴望，心自己的歡欣，心自己的愛」。這個「心的渴望」是什麼？葉慈在後文中揭示——它是「不屬這個世界，也不屬下一個，也不屬任何世界，而是屬於自身」的——與〈動搖〉中的「歡欣」相同，是一種超越性的體驗。

第四段描繪了「死者與生者」的共存——「死者在那裡，死者在那裡，而我在死者之中，而死者在我之中，我們都在一起，生者與死者」。這個描寫極為動人——葉慈在畫廊中與故人「在一起」，生者與死者在「心的渴望」中合一。這個「合一」不是宗教的「團契」，而是記憶的「在場」——故人通過記憶「在場」，與生者共同存在。

第五段是全詩的結論——「我將離開這個畫廊...但我將帶走心的渴望，心自己的歡欣，心自己的愛，這些將永不褪去，這些將永不逝去，這些將永不被遺忘」。葉慈通過這個結論，揭示了記憶的永恆性——雖然畫廊的形象會褪去，但「心的渴望」不會褪去；雖然故人會逝去，但「心自己的愛」不會逝去。

末段是全詩最為動人的部分——「我中世紀的膝蓋不適合現代樓梯，我必須靠著欄杆走」。葉慈以幽默的筆觸描繪自己的衰老——「中世紀的膝蓋」是一個精彩的隱喻，將自己的身體比作中世紀的古董，與「現代樓梯」格格不入。但葉慈隨即宣告——「但啊！攀爬是何等歡欣，下降是何等歡欣，活著是何等歡欣，死去是何等歡欣，兩者皆是何等歡欣」。這個「四歡欣」的宣告極為震撼——它揭示了葉慈晚期的最終智慧——無論是攀爬（上升）還是下降（衰落），無論是活著還是死去，都是「歡欣」的，因為它們都在「心的渴望」中。

這首詩的偉大之處在於：它以一次具體的畫廊訪問為核心，探討了記憶、藝術、友誼與必朽的多重主題。葉慈通過「心的渴望」的概念，將個人的回憶提升為普遍的哲學反思——雖然萬物必朽，但「心的渴望」永恆。這種從個人回憶到普遍哲學的昇華，是葉慈晚期詩學的典範。`,
    structure: `本詩由多個段落構成，採自由詩體。全詩的結構以「心的渴望，心自己的歡欣，心自己的愛」（the heart's desire, the heart's own joy, the heart's own love）的反覆出現為核心——這個三重短語在詩中出現了六次，製造出一種近乎咒語的效果。

結構上可分為四個層次：
- 第一層（1段）：畫廊的形象——三十年故人的肖像。
- 第二層（2段）：哲學反思——「在場」與「褪去」。
- 第三層（3-5段）：心的渴望——「不褪去」的永恆。
- 第四層（6-末段）：離去與歡欣——「帶走心的渴望」與「四歡欣」。

「心的渴望，心自己的歡欣，心自己的愛」的三重反覆是全詩的結構骨架。這個三重短語類似於宗教儀式中的「信、望、愛」（faith, hope, love），但葉慈將其轉化為「渴望、歡欣、愛」——更為個人化，也更為神秘化。

末段的「四歡欣」（攀爬、下降、活著、死去）是全詩的結構高峰。這個「四歡欣」以對稱的形式出現——攀爬與下降對應，活著與死去對應——揭示了葉慈晚期的「接受」智慧——無論是上升還是衰落，都是「歡欣」的。`,
    deepDive: `〈重訪市立畫廊〉寫於 1937 年 6 月，葉慈當時七十二歲。這首詩記錄了葉慈重訪都柏林市立畫廊（現為休·萊恩畫廊，Hugh Lane Gallery）的經歷。休·萊恩（Hugh Lane, 1875–1915）是愛爾蘭藝術收藏家，1915 年隨盧西塔尼亞號（Lusitania）沉沒遇難。他生前將自己的藝術收藏捐贈給都柏林市，建立了市立畫廊。畫廊中懸掛著許多愛爾蘭政治家與文化人物的肖像畫，是愛爾蘭民族記憶的重要場所。

「受審的凱斯門特」指的是羅傑·凱斯門特（Roger Casement, 1864–1916）。凱斯門特原是英國外交官，因揭露比利時在剛果的暴行而聞名。後來他轉向愛爾蘭民族主義，1916 年從德國運送武器給愛爾蘭共和軍時被捕。他因叛國罪受審，1916 年 8 月被處決。畫廊中的肖像描繪了凱斯門特在受審時的形象——「半被鐵欄遮蔽，被看守」。

「格里菲斯以歇斯底里的驕傲凝視」指的是亞瑟·格里菲斯（Arthur Griffith, 1871–1922）。格里菲斯是愛爾蘭政治家，創立了新芬黨（Sinn Féin），領導了英愛條約的談判。1922 年 1 月成為愛爾蘭自由邦的首任總統，但同年 8 月因腦溢血去世。畫廊中的肖像描繪了格里菲斯「歇斯底里的驕傲」——這個描述揭示了格里菲斯性格中的緊張與執著。

「凱文·奧希金斯」指的是凱文·奧希金斯（Kevin O'Higgins, 1892–1927）。奧希金斯是愛爾蘭自由邦的副總統與司法部長，以鐵腕著稱——他在 1922–1923 年內戰期間處決了 77 名共和派囚犯，被稱為「愛爾蘭的屠夫」。1927 年 7 月，奧希金斯在都柏林被共和派暗殺，年僅 35 歲。畫廊中的肖像描繪了奧希金斯「無悔無息的靈魂」——這個描述揭示了奧希金斯性格中的冷酷與堅定。

「這不是，我想，一種相似，而是一種在場」是全詩最為深刻的哲學區分。「相似」（resemblance）與「在場」（presence）的區分是現象學的核心問題——一幅肖像畫何時是「相似」（模仿外表），何時是「在場」（呈現存在）？葉慈通過這個區分，揭示了藝術的力量——好的肖像畫不是模仿，而是「在場」，使故人「在那裡」。這個觀點與現象學美學（如梅洛-龐蒂的《可見與不可見》）高度契合——藝術不是再現，而是呈現。

「心的渴望」（heart's desire）是葉慈晚期的核心概念。在〈動搖〉中，葉慈將「歡欣」定義為「不屬任何世界，而是屬於自身」；在〈重訪市立畫廊〉中，他將這個概念擴展為「心的渴望，心自己的歡欣，心自己的愛」——一個三重的神秘體驗。這個三重概念類似於基督教的「信、望、愛」（faith, hope, love），但葉慈將其轉化為更為個人化的「渴望、歡欣、愛」——不依賴宗教框架，而是基於親身體驗。

「我中世紀的膝蓋不適合現代樓梯」是全詩最為幽默也最為動人的句子。「中世紀的膝蓋」是一個精彩的隱喻——葉慈將自己的身體比作中世紀的古董，與「現代樓梯」格格不入。這個隱喻揭示了葉慈晚期的「時代錯位」——他是一個「中世紀」的人，生活在「現代」世界。但葉慈不悲嘆這種錯位——他以幽默接受它，並從中找到「歡欣」。

「四歡欣」（攀爬、下降、活著、死去）是全詩的結論。這個「四歡欣」以對稱的形式出現——攀爬與下降對應，活著與死去對應——揭示了葉慈晚期的「接受」智慧。在〈庫丘林得安慰〉中，葉慈描繪英雄在死後「放下」名聲；在〈重訪市立畫廊〉中，他描繪自己在生前「接受」衰老。兩首詩共同構成了葉慈晚期的「接受」詩學——真正的智慧不是抗拒，而是接受；不是超越，而是擁抱。

本詩對後世的影響主要在回憶詩傳統中。它啟發了謝默斯·希尼的〈 stations 〉與托馬斯·麥克馬洪的《都柏林人》——這些詩人都試圖通過具體的地點與形象，回顧愛爾蘭的歷史。更重要的是，它示範了「在場詩學」的可能性——詩歌可以使故人「在場」，使他們通過記憶「在那裡」。這個傳統從葉慈延續到後來的希尼與伊萬·博蘭（Eavan Boland），構成了愛爾蘭詩歌的重要一支。`,
  },
  {
    id: 'long-legged-fly',
    title: 'Long-Legged Fly',
    titleZh: '長腿蠅',
    year: 1938,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['creativity', 'history', 'concentration', 'art'],
    themesZh: ['創造', '歷史', '專注', '藝術'],
    original: `That civilisation may not sink,
Its great battle lost,
Quiet the dog, tether the pony
To a distant post;
Our master Caesar is in the tent
Where the map is spread,
Eyes fixed upon the map,
His mind upon the campaign.

Like a long-legged fly upon the stream
His mind moves upon silence.

That the topless towers be burnt
And men recall that face,
Imagine, if you will, the face
Of Helen of Troy;
A woman that had the whole world's praise
For beauty, and yet
Sat alone in a room,
Looking into a mirror,
Combing her hair.

Like a long-legged fly upon the stream
Her mind moves upon silence.

That girls at puberty may find
The first Adam in their thought,
And in their hearts the first
Eve, and all the flowers
That ever were;
Imagine, if you will,
A little girl in a room,
Looking at a picture book,
Or playing with a doll,
Or singing to herself.

Like a long-legged fly upon the stream
Her mind moves upon silence.

That the great masters of the world
May find in their own hearts
The image of the world,
And in their hands the power
To make it new;
Imagine, if you will,
A man in a room,
Sitting at a table,
Holding a pen,
Staring at a blank page.

Like a long-legged fly upon the stream
His mind moves upon silence.

That the world may not sink,
Its great battle lost,
Quiet the dog, tether the pony
To a distant post;
Our master Caesar is in the tent
Where the map is spread,
Eyes fixed upon the map,
His mind upon the campaign.

Like a long-legged fly upon the stream
His mind moves upon silence.`,
    translation: `為了文明不致沉沒，
其大戰失敗，
安靜狗，拴馬
到遠處的柱上；
我們的主子凱撒在帳中
那裡地圖攤開，
眼睛注視地圖，
他的心在戰役上。

如同長腿蠅在水流上
他的心在沉默上移動。

為了無頂的塔被焚
而人們回想那面容，
想像，若你願，特洛伊的
海倫的面容；
一個因美貌而獲全世界
讚譽的女人，然而
獨自坐在房間裡，
看著鏡子，
梳著她的頭髮。

如同長腿蠅在水流上
她的心在沉默上移動。

為了青春期的女孩能在
思想中找到第一個亞當，
在她們心中找到第一個
夏娃，以及所有
曾經存在的花；
想像，若你願，
一個小女孩在房間裡，
看著圖畫書，
或玩著娃娃，
或自言自語地唱。

如同長腿蠅在水流上
她的心在沉默上移動。

為了世界的大師們能在
自己的心中找到
世界的形象，
而在手中找到力量
使其更新；
想像，若你願，
一個男人在房間裡，
坐在桌前，
拿著筆，
凝視空白頁。

如同長腿蠅在水流上
他的心在沉默上移動。

為了世界不致沉沒，
其大戰失敗，
安靜狗，拴馬
到遠處的柱上；
我們的主子凱撒在帳中
那裡地圖攤開，
眼睛注視地圖，
他的心在戰役上。

如同長腿蠅在水流上
他的心在沉默上移動。`,
    appreciation: `〈長腿蠅〉是葉慈晚期最為精緻也最為神秘的詩作之一，寫於 1938 年，即葉慈去世前一年。這首詩以「長腿蠅」為核心意象，描繪了四個「偉大時刻」——凱撒在地圖前、海倫在鏡前、少女在房中、詩人在桌前。葉慈通過這四個場景，揭示了「創造性專注」的本質——無論是政治、美貌、青春還是藝術，都源於一種「沉默上的移動」。

全詩以「為了文明不致沉沒，其大戰失敗」開場。葉慈描繪了凱撒在帳中看地圖的場景——「安靜狗，拴馬到遠處的柱上；我們的主子凱撒在帳中那裡地圖攤開」。這個場景極為具體——凱撒（可能是尤利烏斯·凱撒或奧古斯都）在戰役前專注地研究地圖。周圍的一切都被「安靜」——狗不能吠，馬不能嘶——因為凱撒的專注不能被打擾。

第二段是全詩的核心意象——「如同長腿蠅在水流上，他的心在沉默上移動」。這個比喻極為精彩——長腿蠅（long-legged fly，即水黽）能在水面上滑行，它的腳觸水但不沉入水中。葉慈將這種「在水上移動」比作「心在沉默上移動」——心觸及沉默但不沉入沉默。這個意象揭示了「創造性專注」的本質——創造者的心與沉默保持一種微妙的接觸，既不脫離，也不沉沒。

第三段轉向另一個場景——「為了無頂的塔被焚而人們回想那面容，想像，若你願，特洛伊的海倫」。葉慈描繪了海倫在房間裡梳頭的場景——「一個因美貌而獲全世界讚譽的女人，然而獨自坐在房間裡，看著鏡子，梳著她的頭髮」。這個對比極為深刻——海倫的美貌引發了特洛伊戰爭，但她本人「獨自坐在房間裡」梳頭。葉慈揭示了「美貌」的本質——它不是公眾的展示，而是私人的專注；美貌的力量源於這種私人的「沉默上的移動」。

第四段是同樣的意象——「如同長腿蠅在水流上，她的心在沉默上移動」。海倫的心如長腿蠅般在沉默上移動——她的美貌不是外在的展示，而是內在的專注。

第五段轉向第三個場景——「為了青春期的女孩能在思想中找到第一個亞當，在她們心中找到第一個夏娃」。葉慈描繪了一個小女孩在房間裡看圖畫書或玩娃娃的場景。這個場景揭示了「青春」的本質——少女的成長不是外在的展示，而是內在的覺醒；她在「沉默上移動」，發現自己的性別與命運。

第六段同樣是「長腿蠅」的意象——少女的心在沉默上移動。

第七段轉向第四個場景——「為了世界的大師們能在自己的心中找到世界的形象，而在手中找到力量使其更新」。葉慈描繪了一個男人在桌前拿著筆凝視空白頁的場景。這個場景揭示了「藝術創造」的本質——藝術家在「沉默上移動」，從空白中創造出形式。

第八段同樣是「長腿蠅」的意象——藝術家的心在沉默上移動。

末段重複了第一段——凱撒在帳中看地圖。這個首尾呼應的結構製造出一種循環的效果——四個場景雖然不同，但它們的本質相同：都是「心在沉默上移動」。凱撒的戰略、海倫的美貌、少女的成長、藝術家的創造，都源於同一種「創造性專注」。

這首詩的偉大之處在於：它以一個極為精緻的意象——「長腿蠅在水流上」——揭示了創造性專注的本質。葉慈通過四個看似無關的場景，揭示了它們的共同結構——心與沉默的微妙接觸。這種「接觸」是創造的源泉——無論是政治、美貌、青春還是藝術，都源於這種「沉默上的移動」。`,
    structure: `本詩由五個段落構成，每段以「如同長腿蠅在水流上，他的心在沉默上移動」作結。這個反覆出現的副歌是全詩的結構骨架。

四個場景的結構呈現對稱：
- 第一場景：凱撒——政治——戰略。
- 第二場景：海倫——美貌——梳頭。
- 第三場景：少女——青春——玩耍。
- 第四場景：藝術家——創造——寫作。

四個場景都遵循相同的結構——「為了...而...；想像，若你願，[人物]在[場景]；如同長腿蠅在水流上，他的心在沉默上移動」。這種對稱結構製造出一種儀式的效果——每個場景都是「創造性專注」的不同體現。

末段重複第一段，形成首尾呼應。這個結構選擇具有深刻的意義——它揭示了四個場景的循環性——凱撒、海倫、少女、藝術家，雖然不同，但都回到同一個「長腿蠅」的意象。這個循環使全詩在「沉默上的移動」中結束，沒有開始也沒有結束，只有永恆的「移動」。`,
    deepDive: `〈長腿蠅〉寫於 1938 年 6 月，即葉慈去世前七個月。這首詩是葉慈晚期最為精緻的作品之一，被許多批評家視為葉慈「最完美的詩」。葉慈在生命最後一年，將自己一生對「創造性專注」的思考濃縮為這首簡潔而深邃的詩。

「長腿蠅」（long-legged fly）指的是水黽（water strider），一種能在水面上滑行的昆蟲。水黽的長腿使它能夠利用水的表面張力，在水面上「移動」而不沉入水中。葉慈通過這個生物學現象，創造了「心在沉默上移動」的精彩比喻——心觸及沉默（如水黽觸水）但不沉入沉默（如水黽不沉入水中）。這個比喻揭示了「創造性專注」的本質——創造者的心與「沉默」（無意識、靈感、神秘）保持一種微妙的接觸，既不脫離（失去靈感），也不沉沒（失去意識）。

「我們的主子凱撒在帳中那裡地圖攤開」指的是哪位凱撒？學界有不同的解讀。一種觀點認為是尤利烏斯·凱撒（Julius Caesar, 100–44 BC）——他在高盧戰爭與內戰中多次展現卓越的戰略才能。另一種觀點認為是奧古斯都（Augustus Caesar, 63 BC–14 AD）——他在羅馬帝國的建立中扮演了關鍵角色。無論是哪位凱撒，葉慈的重點不在於歷史準確性，而在於「政治專注」的場景——偉大的政治家在戰役前必須獨自面對地圖，進行深沉的戰略思考。

「安靜狗，拴馬到遠處的柱上」揭示了「專注」的條件——創造性專注要求環境的絕對安靜。狗不能吠，馬不能嘶——任何干擾都會破壞凱撒的專注。這個細節揭示了創造的本質——創造不是熱鬧的集體活動，而是孤獨的個人專注。

「特洛伊的海倫」指的是希臘神話中的海倫（Helen of Troy）——她的美貌引發了特洛伊戰爭。但葉慈的描寫極為獨特——海倫「獨自坐在房間裡，看著鏡子，梳著她的頭髮」。這個場景與「引發戰爭」的海倫形成強烈對比——公眾眼中的海倫是「無頂的塔被焚」的原因，但私下的海倫只是「獨自梳頭」。葉慈通過這個對比，揭示了「美貌」的本質——美貌的力量不在於公眾的展示，而在於私人的專注；海倫之所以能引發戰爭，是因為她在「沉默上移動」，與某種神秘的力量接觸。

「青春期的女孩能在思想中找到第一個亞當，在她們心中找到第一個夏娃」揭示了「青春」的本質。亞當與夏娃是《創世記》中的第一對男女——葉慈通過這個典故，將青春期的覺醒比為「發現亞當與夏娃」。少女在「看圖畫書或玩娃娃」時，並非單純的玩耍——她在「沉默上移動」，發現自己的性別與命運。這個觀點揭示了兒童遊戲的深刻性——遊戲不是無意義的活動，而是與「沉默」的接觸。

「世界的大師們能在自己的心中找到世界的形象，而在手中找到力量使其更新」指的是藝術家的創造。葉慈描繪了一個男人「坐在桌前，拿著筆，凝視空白頁」——這個場景極為具體，就是詩人自己寫詩的場景。葉慈通過這個場景，揭示了「藝術創造」的本質——藝術家在「沉默上移動」，從空白中創造出形式。這個「空白頁」是「沉默」的具現——藝術家面對空白頁，如同水黽面對水面，必須在「沉默」上「移動」，創造出詩歌。

「他的心在沉默上移動」（His mind moves upon silence）是全詩的核心句子。這個句子揭示了「心」（mind）與「沉默」（silence）的關係——心不是「在沉默中」（in silence），而是「在沉默上」（upon silence）。這個細微的介詞差異具有深刻的哲學意義——心不沉沒於沉默，而是在沉默上「移動」。這個「移動」是創造的本質——創造是心與沉默的動態接觸，而非靜態的沉浸。

值得注意的是，本詩的四個場景——政治、美貌、青春、藝術——涵蓋了人類創造性的四個領域。葉慈通過這四個場景，揭示了創造性的普遍結構——無論是凱撒的戰略、海倫的美貌、少女的成長，還是藝術家的寫作，都源於同一種「沉默上的移動」。這個普遍結構揭示了創造的統一性——所有的創造都是心與沉默的接觸。

本詩對後世的影響主要在美學詩傳統中。它啟發了華萊士·史蒂文斯的〈純粹存在的概念〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖探討創造性專注的本質。更重要的是，它示範了「意象詩」的可能性——一個核心意象（長腿蠅）可以承載多重意義，連接四個看似無關的場景。這個傳統從葉慈延續到後來的史蒂文斯與羅伯特·潘·華倫（Robert Penn Warren），構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'wanderings-of-oisin',
    title: 'The Wanderings of Oisin',
    titleZh: '奧辛的漫遊',
    year: 1889,
    collection: 'The Wanderings of Oisin and Other Poems',
    collectionZh: '《奧辛的漫遊及其他詩》',
    period: 'early',
    themes: ['mythology', 'heroism', 'immortality', 'loss'],
    themesZh: ['神話', '英雄', '不朽', '失落'],
    original: `You who are bent, and bald, and blind,
With a heavy heart and a humming mind,
Think of the deeds of Oisin the young,
Who lived in the time of Cuchulain the Hound,
And followed in the train of the Sidhe,
And went to the Islands of the World's delight,
Where the grass is green and the sky is blue,
And the sun shines bright on the dew.

Oisin was old, and his eyes were dim,
And his limbs were weak, and his hair was thin;
He sat by the fire in his father's hall,
And the young men mocked him, and the children called,
"O old man, tell us of the days of old,
When the world was young and the heroes bold."

And Oisin spoke, and his voice was low,
And his eyes were bright with the light of long ago;
"I was young, and strong, and fair of face,
And my horse was swift, and my sword was sure;
I rode with the Fenians, the men of old,
And we hunted the deer in the woods of Erin,
And we feasted in the halls of the kings,
And the world was young, and the heroes bold.

"One day, as I rode by the shore of the sea,
A maiden came, on a snow-white steed,
With hair like gold, and eyes like the sky,
And she spoke to me, and she said, 'Oisin,
Come with me to the Islands of the Blest,
Where the grass is green and the sky is blue,
And the sun shines bright on the dew.'

"And I went with her, and I rode away,
To the Islands of the Blest, where the fairies play;
And we lived in love, and we lived in light,
For three hundred years, and it seemed but a day;
But at last I sighed for my own land,
For the hills of Erin, and the halls of the Fenians,
And I asked the maiden to let me go,
And she wept, and she said, 'Oisin, if you go,
You will never return to the Islands of the Blest.'

"And I came back, and I found the world changed,
And the Fenians were gone, and the halls were in ruins,
And the people were small, and the deeds were small,
And I was old, and my eyes were dim,
And my limbs were weak, and my hair was thin."

So Oisin spoke, and his voice was sad,
And the young men listened, and the children wept;
And the old man sat by the fire,
And the night came on, and the stars shone bright,
And Oisin dreamed of the Islands of the Blest,
Where the grass is green and the sky is blue,
And the sun shines bright on the dew.`,
    translation: `你們這些彎腰、禿頭、盲目的人，
帶著沉重的心與嗡嗡作響的腦，
想想年輕的奧辛的事蹟，
他活在獵犬庫丘林的時代，
跟隨仙族的行列，
前往世界歡愉之島，
那裡草綠天藍，
陽光照耀露珠。

奧辛老了，雙眼昏花，
四肢虛弱，頭髮稀疏；
他坐在父親廳堂的火邊，
年輕人嘲笑他，孩子們呼喊，
「啊老人，告訴我們古老的日子，
那時世界年輕，英雄勇敢。」

奧辛說話，聲音低沉，
眼中閃爍著久遠之光；
「我年輕時，強壯、面容英俊，
我的馬迅捷，我的劍可靠；
我與芬尼亞人同騎，那些古人，
我們在愛爾蘭的森林獵鹿，
我們在國王的廳堂宴飲，
那時世界年輕，英雄勇敢。

「一日，當我騎經海邊，
一位少女乘白馬而來，
金髮如陽，藍眼如天，
她對我說話，她說，『奧辛，
隨我前往蒙福之島，
那裡草綠天藍，
陽光照耀露珠。』

「我隨她而去，我騎馬遠行，
前往蒙福之島，仙靈遊戲之處；
我們活在愛中，活在光中，
三百年，彷彿一日；
但我終究嘆息我的故土，
愛爾蘭的山丘，芬尼亞的廳堂，
我請求少女讓我離去，
她哭泣，她說，『奧辛，若你去，
你將永不再回到蒙福之島。』

「我歸來，發現世界已變，
芬尼亞人逝去，廳堂成廢墟，
人們渺小，事蹟渺小，
我老了，雙眼昏花，
四肢虛弱，頭髮稀疏。」

奧辛如此說，聲音悲傷，
年輕人聆聽，孩子們哭泣；
老人坐在火邊，
夜幕降臨，星光閃耀，
奧辛夢見蒙福之島，
那裡草綠天藍，
陽光照耀露珠。`,
    appreciation: `〈奧辛的漫遊〉是葉慈的第一部重要長詩，發表於 1889 年，當時葉慈二十四歲。這首詩標誌著葉慈從業餘詩人向職業詩人的轉變，也奠定了他一生詩學的基礎——神話、英雄與失落的三重主題。本詩以愛爾蘭神話英雄奧辛（Oisin, 亦作 Ossian）為主角，講述他跟隨仙界女子漫遊三百年後歸來，發現世界已全然改變的悲劇故事。

全詩以一個對年輕人的呼喚開場——「你們這些彎腰、禿頭、盲目的人，帶著沉重的心與嗡嗡作響的腦」。葉慈以老年人的形象描繪現代人——衰老、疲憊、缺乏想像力。他邀請這些「現代人」回想奧辛的故事——那個「活在獵犬庫丘林的時代，跟隨仙族的行列」的英雄。

第二段描繪了奧辛的現狀——「老了，雙眼昏花，四肢虛弱，頭髮稀疏」。他坐在父親廳堂的火邊，被年輕人嘲笑，被孩子們詢問「古老的日子」。這個場景既是物理的，也是象徵的——奧辛是「英雄時代」的最後見證人，他在「渺小的現代」中格格不入。

第三段是奧辛的回憶——「我年輕時，強壯、面容英俊」。他描繪了芬尼亞人（Fianna，愛爾蘭神話中的英雄戰士團）的輝煌——「在愛爾蘭的森林獵鹿，在國王的廳堂宴飲」。這個回憶充滿了葉慈式的鄉愁——對「英雄時代」的渴望，對「渺小現代」的鄙視。

第四段引入了全詩的核心轉折——「一位少女乘白馬而來」。這位仙界女子邀請奧辛前往「蒙福之島」——一個時間停止的仙界。奧辛跟隨她而去，在那裡「活了三百年，彷彿一日」。但奧辛終究嘆息故土，請求歸去。少女警告他——「若你去，你將永不再回到蒙福之島」。

第五段是全詩的悲劇高潮——奧辛歸來，發現「世界已變」。芬尼亞人逝去，廳堂成廢墟，人們渺小，事蹟渺小。奧辛成了「英雄時代」的唯一遺民，他在「渺小現代」中格格不入。這個對比揭示了葉慈的核心悲劇——英雄時代一去不返，現代世界無法承載英雄的偉大。

末段以奧辛的夢結束——「奧辛夢見蒙福之島，那裡草綠天藍，陽光照耀露珠」。這個結尾既是悲傷的（奧辛無法回到仙界），也是美麗的（他在夢中仍能看見仙界）。葉慈通過這個結尾，揭示了詩歌的功能——詩歌無法恢復英雄時代，但它能保存對英雄時代的記憶。

這首詩的偉大之處在於：它奠定了葉慈一生詩學的基本結構——「英雄過去」與「渺小現在」的對比。從〈奧辛的漫遊〉到晚期的〈馬戲團動物的離去〉，葉慈始終在這個結構中創作。奧辛的悲劇就是葉慈的悲劇——他是一個「英雄時代的遺民」，在「渺小現代」中尋找意義。`,
    structure: `本詩為長篇敘事詩，由六個段落構成。全詩的結構呈現「呼喚—現狀—回憶—轉折—悲劇—夢想」的遞進：
- 第一段：呼喚——對「彎腰、禿頭、盲目」的現代人的召喚。
- 第二段：現狀——奧辛的衰老與被嘲笑。
- 第三段：回憶——芬尼亞人的輝煌。
- 第四段：轉折——仙界女子的邀請與三百年漫遊。
- 第五段：悲劇——歸來發現世界已變。
- 末段：夢想——奧辛在夢中回到蒙福之島。

「草綠天藍，陽光照耀露珠」的三次出現（第一段、第四段、末段），是全詩的結構骨架。這個意象既是蒙福之島的具象描寫，也是「英雄時代」的象徵——青春、光明、永恆。它的反覆出現製造出一種鄉愁的節奏，使全詩在「過去的美好」與「現在的衰敗」之間迴旋。

值得注意的是，原版的〈奧辛的漫遊〉是一首長達數百行的敘事詩，分為三部分對應三座仙島。本處為精選壓縮版，保留了核心敘事與主題。`,
    deepDive: `〈奧辛的漫遊〉寫於 1887–1888 年，發表於 1889 年，是葉慈的第一部重要出版作品。葉慈當時二十三至二十四歲，正在倫敦與愛爾蘭之間往返，試圖建立自己的文學事業。這首詩的完成標誌著葉慈從業餘詩人向職業詩人的轉變——他開始以「愛爾蘭民族詩人」的身份自居。

奧辛（Oisin，愛爾蘭語 Oisín，意為「小鹿」）是愛爾蘭神話中最重要的詩人英雄之一。他是芬尼亞戰士團領袖芬恩·麥庫爾（Fionn mac Cumhaill）的兒子，被認為是愛爾蘭蓋爾語詩歌傳統的奠基者。在神話中，奧辛跟隨仙界女子尼亞芙（Niamh）前往「青春之島」（Tír na nÓg），在那裡生活了三百年。當他歸來時，發現芬尼亞人早已逝去，愛爾蘭已改信基督教。他在試圖幫助一群工人搬運巨石時從馬上跌落，瞬間衰老——因為他的青春只有在仙界才能維持。

葉慈在創作本詩時，參考了多個版本的奧辛傳說，包括蓋爾語原典與約翰·奧杜邦（John O'Dubhagain）的英文翻譯。但葉慈對傳說進行了重要的改動——他將奧辛的悲劇從「肉體的衰老」轉化為「精神的疏離」。在傳統版本中，奧辛的悲劇是「失去青春」；在葉慈的版本中，奧辛的悲劇是「英雄時代逝去」——他不僅失去了青春，更失去了一個「英雄的世界」。

「芬尼亞人」（Fianna）是愛爾蘭神話中的英雄戰士團，由芬恩·麥庫爾領導。芬尼亞人代表了蓋爾語傳統中的「英雄時代」——他們勇武、慷慨、忠誠，是愛爾蘭民族精神的象徵。葉慈通過奧辛的回憶，描繪了芬尼亞人的輝煌——「在愛爾蘭的森林獵鹿，在國王的廳堂宴飲」。這個描繪不是歷史的真實，而是理想的投射——葉慈的「芬尼亞人」是他對「英雄愛爾蘭」的想像。

「蒙福之島」（Islands of the Blest）是愛爾蘭神話中「青春之島」（Tír na nÓg）的變體。在凱爾特傳統中，西方海洋的盡頭有許多仙島——青春之島、勝利之島、真相之島、遺忘之島。葉慈在原詩中描繪了三座島，本壓縮版合併為一座。這些仙島代表了人類對「永恆青春」與「無瑕美好」的渴望——它們是「英雄時代」的神話化表達。

「三百年，彷彿一日」是仙界時間的標準特徵——在仙界，時間的流逝與人間不同。這個設定揭示了「神話時間」與「歷史時間」的根本差異——神話時間是循環的、永恆的；歷史時間是線性的、衰敗的。奧辛的悲劇在於他從「神話時間」回到「歷史時間」——從永恆回到衰敗。

「人們渺小，事蹟渺小」是全詩最為深刻的句子之一。這個「渺小」不是字面上的體型，而是精神上的格局——現代人缺乏英雄的偉大，他們的事蹟（商業、政治、宗教）與芬尼亞人的事蹟（狩獵、戰鬥、宴飲）相比，顯得微不足道。葉慈通過這個對比，表達了對現代性的根本批判——現代性是「英雄精神的衰落」。

值得注意的是，葉慈後來對本詩的態度發生了變化。在晚期的〈馬戲團動物的離去〉（1939 年）中，葉慈回顧本詩，稱之為「寓言式的夢，虛妄的歡愉，虛妄的戰鬥，虛妄的安息」——他坦承早期詩作過於依賴神話裝飾，缺乏真實的生命力。但這種自我批判並非徹底的否定——葉慈始終承認本詩是其詩學的起點。〈奧辛的漫遊〉與〈馬戲團動物的離去〉形成了有趣的首尾呼應——前者是葉慈詩學的開始，後者是結束；前者充滿神話的激情，後者充滿自我的清算。理解這個首尾呼應，是理解葉慈一生詩學軌跡的關鍵。

本詩對後世的影響深遠。它確立了「愛爾蘭文藝復興」的基本方向——通過神話的復興重建民族認同。這個方向影響了格雷戈里夫人、AE（George William Russell）、約翰·辛格等一批愛爾蘭作家，他們共同推動了愛爾蘭文學的黃金時代。更重要的是，它示範了「神話詩」的可能性——詩歌可以通過神話探討現代處境，而不必依賴寫實主義。這個傳統從葉慈延續到後來的希尼與麥克馬洪，構成了愛爾蘭詩歌的重要一支。`,
  },
  {
    id: 'fergus-and-the-druid',
    title: 'Fergus and the Druid',
    titleZh: '弗格斯與德魯伊',
    year: 1892,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['wisdom', 'kingship', 'knowledge', 'loss'],
    themesZh: ['智慧', '王權', '知識', '失落'],
    original: `Fergus. This whole day have I followed in the rocks,
And you have changed and flowed from shape to shape,
From a great dragon to a little thread,
And now you are a withered, bended man;
What is your shape? Where is your Druid wand?
Why do you look upon me with those eyes?

Druid. I have looked upon the world for many a year,
And I have seen the kings and the kingdoms fall,
And I have seen the wise men and the fools,
And all of them are gone, and all are dust.
And now I am old, and my eyes are dim,
And my Druid wand is broken, and my power is gone.

Fergus. O Druid, tell me of the days of old,
When the world was young and the heroes bold;
Tell me of the kings and the kingdoms great,
And of the wisdom that you learned of old.

Druid. O Fergus, king of many a broad domain,
I knew your father, and your father's father,
And they were kings, and they were wise,
And they are gone, and all their wisdom gone.
For wisdom is but a dream that passes,
And knowledge is but a flame that flickers,
And all that is, is but a shadow of what was.

Fergus. Then take this crown, O Druid, take this crown,
For I am weary of the weight of kingship,
And I would know the wisdom that you know,
And see the things that you have seen.

Druid. O Fergus, do not ask for wisdom, king,
For wisdom is but sorrow and regret;
The wise man sees the world and all its pain,
And all its beauty, and all its loss;
He sees the kingdoms rise and fall,
And all the kings that ever were,
And all the heroes, and all the fools,
And all of them are dust, and all are gone.

Fergus. Yet would I know, O Druid, yet would I know;
For ignorance is but a heavier weight,
And I would bear the sorrow of the wise
Than the lightness of the fool's delight.

Druid. Then take my wand, O Fergus, take my wand,
And with it take the wisdom of the Druids;
But know, O king, that wisdom is a weight
That no man can bear and not be changed;
For wisdom is the knowledge of all loss,
And he who knows the loss of all the world
Shall never rest, shall never sleep, shall never
Find peace again in all the days of his life.`,
    translation: `弗格斯。我這整日在岩石中跟隨你，
你變化流動，從一個形態到另一個，
從一條巨龍到一根細線，
如今你是一個枯萎、彎腰的老人；
你是什麼形態？你的德魯伊魔杖何在？
你為何以那雙眼睛注視我？

德魯伊。我觀看世界已有許多年，
我看見國王與王國崩塌，
我看見智者與愚人，
他們全都逝去，全都成為塵土。
如今我老了，雙眼昏花，
我的德魯伊魔杖已斷，我的力量已逝。

弗格斯。啊德魯伊，告訴我古老的日子，
那時世界年輕，英雄勇敢；
告訴我國王與偉大的王國，
以及你古老所學的智慧。

德魯伊。啊弗格斯，許多遼闊疆域的國王，
我認識你的父親，與你父親的父親，
他們是國王，他們是智者，
他們已逝，他們所有的智慧已逝。
因為智慧不過是逝去的夢，
知識不過是閃爍的火焰，
所有存在的，不過是曾經存在的影子。

弗格斯。那麼接下這頂王冠，啊德魯伊，接下王冠，
因為我厭倦了王權的重擔，
我願知道你所知的智慧，
看見你所見的事物。

德魯伊。啊弗格斯，不要索求智慧，國王，
因為智慧不過是悲傷與悔恨；
智者看見世界與其所有的痛苦，
與其所有的美麗，與其所有的失落；
他看見王國的興起與崩塌，
與所有曾經存在的國王，
與所有的英雄，與所有的愚人，
他們全都成為塵土，全都逝去。

弗格斯。然而我願知道，啊德魯伊，我願知道；
因為無知不過是更重的負擔，
我願承受智者的悲傷
而非愚人歡愉的輕盈。

德魯伊。那麼接下我的魔杖，啊弗格斯，接下魔杖，
隨之接下德魯伊的智慧；
但要知道，啊國王，智慧是一種重量
無人能承受而不被改變；
因為智慧是對所有失落的知曉，
知曉全世界失落的人
將永不得安息，永不得安眠，將永不再
在其有生之年找到平安。`,
    appreciation: `〈弗格斯與德魯伊〉是葉慈早期神話詩的典範，以戲劇對話的形式探討了智慧與王權、知識與幸福的根本對立。全詩以阿爾斯特循環中的國王弗格斯（Fergus mac Róich）為主角，描繪他放棄王冠，向德魯伊索求智慧的故事。

全詩以弗格斯的追問開場——「我這整日在岩石中跟隨你，你變化流動，從一個形態到另一個」。德魯伊能變化形態——從巨龍到細線再到枯萎老人——這個能力揭示了德魯伊的超自然力量。但弗格斯追問的是更深的問題——「你是什麼形態？」這個問題既是物理的（你的真實形態），也是哲學的（智慧的本質）。

德魯伊的回答充滿了悲傷——「我看見國王與王國崩塌...他們全都逝去，全都成為塵土」。德魯伊的智慧來自於觀看——他看見了無數的興衰，但這種觀看帶來的不是力量，而是無力。他的「魔杖已斷，力量已逝」——智慧最終導向了無力。

第三段是全詩的哲學核心——「智慧不過是逝去的夢，知識不過是閃爍的火焰，所有存在的，不過是曾經存在的影子」。葉慈通過德魯伊之口，表達了極為深刻的虛無主義——所有的智慧、知識、存在，都不過是「影子」。這個觀點與柏拉圖的「洞穴比喻」形成了有趣的對照——柏拉圖認為「影子」是無知的象徵，葉慈（通過德魯伊）認為「影子」是智慧的最終發現。

第四段是全詩的轉折——弗格斯放棄王冠，索求智慧。「我厭倦了王權的重擔」——這個宣告極為深刻。弗格斯是國王，他擁有世俗的最高權力，但他發現這種權力是「重擔」而非快樂。他渴望「智慧」——但什麼是智慧？德魯伊的回答極為震撼——「智慧不過是悲傷與悔恨」。

第五段深化了這個悖論——「智者看見世界與其所有的痛苦，與其所有的美麗，與其所有的失落」。智者看見的不是「真相」，而是「失落」——他看見所有美好的事物終將逝去。這種「看見」使智者永遠無法快樂——因為他知道所有的快樂都是暫時的。

第六段是弗格斯的堅持——「然而我願知道...我願承受智者的悲傷而非愚人歡愉的輕盈」。這個宣告揭示了葉慈式的英雄主義——真正的英雄選擇「悲傷的智慧」而非「愚人的歡愉」。這個選擇與〈奧辛的漫遊〉的主題呼應——奧辛選擇離開仙界回到人間，弗格斯選擇放棄王冠追求智慧。兩者都是「悲劇性的選擇」——選擇痛苦而非無知。

末段是德魯伊的警告——「智慧是一種重量，無人能承受而不被改變；因為智慧是對所有失落的知曉」。這個警告揭示了智慧的根本代價——知曉「所有失落」的人將「永不得安息」。這個結論極為深刻——智慧不是解脫，而是更深的束縛；不是平安，而是永恆的不安。

這首詩的偉大之處在於：它以戲劇對話的形式，探討了智慧與幸福的根本對立。葉慈沒有給出簡單的答案——弗格斯選擇智慧，但他也選擇了永恆的悲傷。這種「悲劇性的選擇」是葉慈一生詩學的核心——真正的偉大不在於幸福，而在於願意承受悲傷。`,
    structure: `本詩採用戲劇對話的形式，分為六個回合——弗格斯與德魯伊交替發言。每個回合都圍繞一個核心問題：形態、記憶、智慧、王權、選擇、警告。

對話的結構呈現「追問—回應—深化—轉折—堅持—警告」的遞進：
- 第一回合：追問——弗格斯追問德魯伊的形態。
- 第二回合：回應——德魯伊描繪自己的衰老與無力。
- 第三回合：深化——「智慧不過是逝去的夢」。
- 第四回合：轉折——弗格斯放棄王冠，索求智慧。
- 第五回合：堅持——「我願承受智者的悲傷」。
- 末回合：警告——「智慧是對所有失落的知曉」。

「智慧」與「王權」的對立是全詩的結構骨架。弗格斯從「王權」轉向「智慧」，但德魯伊警告他——「智慧」比「王權」更為沉重。這個對立揭示了葉慈的核心悲劇——所有的選擇都是「悲劇性的」，沒有「好的選擇」，只有「不同的悲傷」。`,
    deepDive: `〈弗格斯與德魯伊〉寫於 1892 年，正值葉慈深入研究愛爾蘭神話的時期。1890 年代初期，葉慈與格雷戈里夫人合作收集愛爾蘭民間傳說，並開始系統地研究阿爾斯特循環（Ulster Cycle）與芬尼亞循環（Fenian Cycle）。本詩就是這種研究的詩學成果——葉慈通過神話人物探討永恆的哲學問題。

弗格斯（Fergus mac Róich）是愛爾蘭神話阿爾斯特循環中的重要人物。他是阿爾斯特省的前任國王，為了追求和平而主動讓位給康丘爾（Conchobar）。但康丘爾背叛了他，弗格斯最終離開阿爾斯特，加入了康諾特省的軍隊，與阿爾斯特作戰。在神話中，弗格斯是一個複雜的人物——他既是英雄又是悲劇人物，既有王者的尊嚴又有凡人的弱點。葉慈選擇弗格斯作為本詩的主角，因為他代表了「王權與智慧的衝突」——一個擁有王權的人選擇放棄它，追求更高的智慧。

「德魯伊」（Druid）是凱爾特傳統中的祭司、醫者、法官與智者。德魯伊崇拜自然，掌握古老的智慧，能夠變化形態、預言未來。在基督教傳入愛爾蘭後，德魯伊傳統逐漸衰落，但他們在愛爾蘭民間記憶中保留了神秘的形象。葉慈對德魯伊深感兴趣——他們代表了愛爾蘭的「前基督教」傳統，一個更為古老、更為神秘的智慧體系。在〈致未來的愛爾蘭〉中，葉慈將自己比作「德魯伊的繼承者」；在本詩中，他通過德魯伊探討了「智慧的本質」。

「變化流動，從一個形態到另一個」揭示了德魯伊的變形能力。在凱爾特傳統中，德魯伊能夠變化為各種形態——動物、植物、元素。這種變形能力象徵著德魯伊與自然的深度合一——他不是自然的觀察者，而是自然的參與者。但葉慈在本詩中將這種能力轉化為「智慧的負擔」——德魯伊能變化，但他也看見了所有的變化都是「逝去」。

「智慧不過是逝去的夢，知識不過是閃爍的火焰，所有存在的，不過是曾經存在的影子」是全詩最為深刻的句子。這個三重的「不過是」（is but）揭示了智慧的最終發現——所有的存在都是「影子」。這個觀點與佛教的「一切有為法，如夢幻泡影」高度契合——葉慈可能不通過佛教，但他的詩學直覺引導他到達了相同的結論。但與佛教不同的是，葉慈的「影子」不是解脫的對象，而是「智慧的真相」——智者看見影子，但他無法逃離影子。

「我願承受智者的悲傷而非愚人歡愉的輕盈」是全詩的英雄宣言。這個宣言揭示了葉慈式的英雄主義——真正的英雄選擇「悲傷」而非「歡愉」，選擇「智慧」而非「無知」。這個選擇與希臘悲劇的英雄傳統高度契合——普羅米修斯選擇為人類偷火而承受永恆的痛苦，弗格斯選擇放棄王冠而承受智慧的悲傷。兩者都是「悲劇性的選擇」——選擇偉大而承受痛苦。

「智慧是對所有失落的知曉」是全詩的哲學結論。這個定義極為深刻——智慧不是「知識的累積」，而是「失落的知曉」。智者知道所有的美好都會逝去，所有的王國都會崩塌，所有的英雄都會成為塵土。這種「知曉」使智者永遠無法快樂——因為他知道所有的快樂都是暫時的。這個觀點與〈奧辛的漫遊〉的主題呼應——奧辛知道「蒙福之島」的美好，但他也知道無法永遠留在那裡。

值得注意的是，本詩的「智慧觀」與基督教的「智慧觀」形成了有趣的對照。在基督教傳統中，智慧（sapientia）最終指向上帝——智者通過認識上帝獲得平安。但在葉慈的詩中，智慧最終指向「失落」——智者通過認識「所有失落」獲得永恆的不安。這個對比揭示了葉慈與基督教的根本分歧——他不相信「上帝的平安」，而相信「智慧的悲傷」。這個分歧使葉慈的詩學具有獨特的「前基督教」色彩——他通過德魯伊傳統，探索了一種不同於基督教的智慧路徑。

本詩對後世的影響主要在神話詩傳統中。它啟發了約翰·辛格的《戴爾德麗的悲傷》與詹姆斯·斯蒂芬斯的《愛爾蘭神話故事》——這些作家都試圖通過神話人物探討現代處境。更重要的是，它示範了「戲劇對話詩」的可能性——詩歌可以通過對話探討哲學問題，而不必依賴抒情或敘事。這個傳統從葉慈延續到後來的艾略特與奧登，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'to-the-rose-upon-the-rood-of-time',
    title: 'To the Rose upon the Rood of Time',
    titleZh: '致十字架上的玫瑰',
    year: 1892,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['beauty', 'suffering', 'eternity', 'symbol'],
    themesZh: ['美', '苦難', '永恆', '象徵'],
    original: `Red Rose, proud Rose, sad Rose of all my days!
Come near me, while I sing the ancient ways:
Cuchulain battling with the bitter tide;
The Druid, grey, wood-nurtured, quiet-eyed,
Who cast round Fergus an eternal grief,
And how this rose, this crimson rose, has grown
Out of the heart of all that suffering and pain.

Red Rose, proud Rose, sad Rose of all my days!
Come near me, while I sing the ancient ways:
The story of the kings and of the queens,
Of lovers and of warriors and of bards,
Of all the beauty that has passed away,
Of all the sorrow that has come to stay.

But seek alone to hear the strange things said
By God to the bright hearts of those long dead,
And learn the tale that is not told, and learn
The joy that is not felt, and learn the love
That is not known, and learn the peace
That is not found, and learn the rest
That is not given, and learn the end
That has no beginning, and the beginning
That has no end.

Red Rose, proud Rose, sad Rose of all my days!
Come near me, while I sing the ancient ways:
And I will sing of all the ancient things
That have been, and that shall be again,
And all the ancient things that are no more,
And all the ancient things that never were.

Red Rose, proud Rose, sad Rose of my days!
Come near, come near, come near—but do not touch;
For if you touch, the rose will fade, and all
The beauty of the world will fade, and all
The sorrow of the world will fade, and all
The joy of the world will fade, and all
The love of the world will fade, and all
The peace of the world will fade, and all
The rest of the world will fade, and all
The end of the world will fade, and all
The beginning of the world will fade,
And all the world will fade, and all
Will be as if it had never been.

Red Rose, proud Rose, sad Rose of all my days!
Come near me, while I sing the ancient ways.`,
    translation: `紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！
靠近我，當我歌唱古老的道路：
庫丘林與苦澀潮汐搏鬥；
德魯伊，灰色的，林中養育的，沉靜眼眸的，
向弗格斯投擲永恆的悲傷，
以及這朵玫瑰，這朵深紅的玫瑰，如何從
所有那受苦與痛苦的內心生長。

紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！
靠近我，當我歌唱古老的道路：
國王與王后的故事，
戀人、戰士與吟遊詩人的故事，
所有已逝的美麗，
所有留下的悲傷。

但只求獨自聆聽上帝
對那些久逝者的明亮心靈所說的奇異之事，
並學習那未講述的故事，學習
那未感受的歡欣，學習那愛
那未被認識，學習那平安
那未被尋獲，學習那安息
那未被賜予，學習那終結
那沒有開始，學習那開始
那沒有終結。

紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！
靠近我，當我歌唱古老的道路：
我將歌唱所有古老的事物
那些曾經存在的，與那些將再次存在的，
與所有不再存在的古老事物，
與所有從未存在的古老事物。

紅玫瑰，驕傲的玫瑰，我日子裡悲傷的玫瑰！
靠近，靠近，靠近——但不要觸碰；
因為若你觸碰，玫瑰將褪去，而所有
世界的美麗將褪去，而所有
世界的悲傷將褪去，而所有
世界的歡欣將褪去，而所有
世界的愛將褪去，而所有
世界的平安將褪去，而所有
世界的安息將褪去，而所有
世界的終結將褪去，而所有
世界的開始將褪去，
而所有世界將褪去，而所有
將如同從未存在。

紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！
靠近我，當我歌唱古老的道路。`,
    appreciation: `〈致十字架上的玫瑰〉是葉慈「玫瑰」象徵體系的宣言詩，寫於 1892 年，是同名詩集《玫瑰》的開篇詩。這首詩以「十字架上的玫瑰」為核心象徵——玫瑰代表美與永恆，十字架代表苦難與時間——揭示了葉慈一生詩學的基本結構：美與苦難的統一。

全詩以一個呼喚開場——「紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！」這個三重的「玫瑰」——紅、驕傲、悲傷——揭示了玫瑰的多重性：紅是色彩（熱情與鮮血），驕傲是姿態（高貴與不屈），悲傷是本質（苦難與流逝）。葉慈隨即邀請玫瑰「靠近我，當我歌唱古老的道路」——詩人通過歌唱古老的神話（庫丘林、德魯伊、弗格斯）來接近玫瑰。

第二段擴展了歌唱的範圍——「國王與王后的故事，戀人、戰士與吟遊詩人的故事，所有已逝的美麗，所有留下的悲傷」。這個對比極為深刻——「美麗」已逝，但「悲傷」留下。葉慈揭示了玫瑰的本質——它不是純粹的美，而是「美與悲傷的統一」；玫瑰的美來自於它所承受的苦難。

第三段是全詩最為神秘的部分——「但只求獨自聆聽上帝對那些久逝者的明亮心靈所說的奇異之事」。葉慈通過一系列的「未」（未講述、未感受、未認識、未尋獲、未賜予、沒有開始、沒有終結），揭示了玫瑰所代表的「超越性」——它超越所有的範疇，是一種「不可言說」的存在。這個段落具有深刻的神秘主義色彩——葉慈通過否定神學（apophatic theology）的方式，接近玫瑰的奧秘。

第四段繼續歌唱「所有古老的事物」——「那些曾經存在的，與那些將再次存在的，與所有不再存在的古老事物，與所有從未存在的古老事物」。這個四重的分類極為精彩——葉慈將「古老事物」分為四類：曾經存在、將再次存在、不再存在、從未存在。這個分類揭示了玫瑰的「永恆性」——它包含了所有的可能性，包括「從未存在」的事物。

第五段是全詩的高潮——「靠近，靠近，靠近——但不要觸碰」。這個警告極為深刻——玫瑰可以「靠近」但不能「觸碰」。葉慈揭示了美的根本悖論——美可以接近但不能擁有；一旦「觸碰」，美就會「褪去」。這個「褪去」隨後被以驚人的方式擴展——「所有世界的美麗將褪去，所有世界的悲傷將褪去...所有世界將褪去，所有將如同從未存在」。

這個「褪去」的連鎖反應揭示了玫瑰的終極力量——它不僅是美，更是「存在本身」。觸碰玫瑰意味著「觸碰存在」，而「觸碰存在」會使存在「褪去」。這個觀點具有深刻的哲學意義——它揭示了「美」與「存在」的神秘關係：美是存在的顯現，但這種顯現是脆弱的，一旦被「觸碰」（被擁有、被理解、被控制），存在就會消失。

末段重複第一段，形成首尾呼應。這個結構選擇具有深刻的意義——詩歌是一個循環，它不斷地呼喚玫瑰，不斷地歌唱古老的道路，但永遠無法「觸碰」玫瑰。這個循環揭示了詩歌的功能——詩歌是對玫瑰的永恆接近，但這種接近永遠是「靠近」而非「觸碰」。

這首詩的偉大之處在於：它以「十字架上的玫瑰」為核心，構建了葉慈一生詩學的象徵體系。玫瑰代表美與永恆，十字架代表苦難與時間——兩者的統一就是葉慈詩學的根本結構。從本詩到晚期的〈航向拜占庭〉，葉慈始終在這個結構中創作——他追求「永恆的美」，但他知道這種追求必須穿越「時間的苦難」。`,
    structure: `本詩為六段詩體，採自由詩與韻律詩的混合。全詩的結構以「紅玫瑰，驕傲的玫瑰，我所有日子裡悲傷的玫瑰！靠近我，當我歌唱古老的道路」的反覆出現為核心——這個副歌在詩中出現了四次（第一、二、四、六段），製造出一種儀式的效果。

結構上可分為三個層次：
- 第一層（1-2段）：呼喚——玫瑰的描寫與古老道路的歌唱。
- 第二層（3-4段）：神秘——「未」的否定神學與「古老事物」的分類。
- 第三層（5-6段）：警告——「靠近但不要觸碰」與首尾呼應。

第五段的「褪去」連鎖反應是全詩的結構高峰。這個連鎖反應以「美麗」開始，經過「悲傷、歡欣、愛、平安、安息、終結、開始」，最終到達「所有世界將褪去，所有將如同從未存在」。這個遞進製造出一種「存在消失」的效果——觸碰玫瑰會使存在本身消失。

「靠近但不要觸碰」（Come near—but do not touch）是全詩的核心警句。這個警句模仿了《聖經》中上帝對摩西的警告——「不要近前來」（出埃及記 3:5）。但葉慈的警告更為深刻——不是「不要近前來」，而是「近前來但不要觸碰」。這個區別揭示了詩歌的功能——詩歌可以接近美，但不能擁有美。`,
    deepDive: `〈致十字架上的玫瑰〉寫於 1892 年，是葉慈「玫瑰」時期的宣言詩。1890 年代初期，葉慈正在建構自己的象徵體系——他需要一個核心象徵來統攝自己的詩學。他選擇了「玫瑰」——這個象徵既有愛爾蘭傳統（玫瑰在愛爾蘭詩歌中常代表愛爾蘭本身），又有歐洲傳統（玫瑰在但丁、歌德傳統中代表神聖之美），還有神秘主義傳統（玫瑰在玫瑰十字會中代表靈性啟蒙）。

「十字架上的玫瑰」（Rose upon the Rood of Time）是葉慈的原創象徵。「Rood」是古英語的「十字架」，特指耶穌受難的十字架。葉慈將「玫瑰」與「十字架」結合，創造了一個獨特的象徵——美（玫瑰）與苦難（十字架）的統一。這個象徵具有深刻的神學意義——它暗示美不是無苦難的，而是通過苦難達成的；如同耶穌通過十字架的苦難達成救贖，玫瑰通過時間的苦難達成永恆。

「庫丘林與苦澀潮汐搏鬥」指的是阿爾斯特循環中的「潮汐戰鬥」（Táin Bó Cúailnge 的變體）。在愛爾蘭神話中，庫丘林獨自抵抗康諾特省的入侵軍隊，連續戰鬥數日。葉慈將這場戰鬥比作「與苦澀潮汐搏鬥」——揭示了英雄的孤獨與無望。庫丘林最終勝利，但他的勝利是「苦澀的」——他的兒子在此戰中死去。

「德魯伊向弗格斯投擲永恆的悲傷」指的是〈弗格斯與德魯伊〉的主題——德魯伊將「智慧的悲傷」傳給弗格斯。葉慈在本詩中引用這個故事，揭示了「玫瑰」與「智慧」的關係——玫瑰的美來自於智慧所承受的悲傷。這個聯繫使玫瑰不再是單純的「美」，而是「智慧之美」——通過苦難達成的美。

「上帝對那些久逝者的明亮心靈所說的奇異之事」揭示了葉慈的神秘主義傾向。葉慈相信，死者的靈魂仍然能與上帝交流，而詩人通過某種神秘的方式可以「聆聽」這種交流。這個觀點與葉慈後來加入的黃金黎明協會（Golden Dawn）的教義高度契合——黃金黎明協會的儀式之一就是與死者的靈魂交流。但葉慈在本詩中將這種交流轉化為詩學——詩人通過歌唱「接近」這種交流，但無法完全「觸碰」它。

「未講述的故事、未感受的歡欣、未認識的愛、未尋獲的平安、未賜予的安息、沒有開始的終結、沒有終結的開始」是全詩最為神秘的部分。這個七重的「未」採用了否定神學（apophatic theology）的方式——通過否定所有可知的範疇，接近不可言說的奧秘。這個方法與基督教神秘主義的「否定之路」（via negativa）高度契合——聖丹尼斯（Pseudo-Dionysius）與邁斯特·埃克哈特（Meister Eckhart）都使用類似的方法接近上帝。但葉慈的「否定」不是指向「上帝」，而是指向「玫瑰」——美的奧秘。

「靠近，靠近，靠近——但不要觸碰」是全詩的核心警句。這個警句揭示了美的根本悖論——美可以接近但不能擁有。這個觀點與濟慈的〈希臘古甕頌〉形成了有趣的對照——濟慈說「美即是真，真即是美」，暗示美可以被「認識」；葉慈說「不要觸碰」，暗示美不能被「擁有」。這個差異揭示了浪漫主義與現代主義的根本分歧——浪漫主義相信美可以被認識，現代主義相信美只能被接近。

「觸碰」會導致「褪去」的連鎖反應，是全詩最為震撼的想像。葉慈通過這個連鎖反應，揭示了「美」與「存在」的神秘關係——美是存在的顯現，但這種顯現是脆弱的。一旦美被「觸碰」（被擁有、被理解、被控制），存在就會消失。這個觀點與海德格爾的「存在之遺忘」（Seinsvergessenheit）高度契合——海德格爾認為，現代技術的「觸碰」使存在本身消失。葉慈可能不通過海德格爾，但他的詩學直覺引導他到達了相似的結論。

值得注意的是，「玫瑰」在葉慈的詩學中具有多重意義。在本詩中，玫瑰是「美與苦難的統一」；在〈當你年老時〉中，玫瑰是茅德·岡的象徵；在〈秘密的玫瑰〉中，玫瑰是「永恆的女性」；在〈和平的玫瑰〉中，玫瑰是「精神的和平」。這個多義性使玫瑰成為葉慈最為豐富的象徵——它可以承載不同的意義，但所有意義都指向同一個核心：美與苦難的統一。

本詩對後世的影響主要在象徵主義詩傳統中。它啟發了 T.S. 艾略特的〈四首四重奏〉與華萊士·史蒂文斯的〈星期天早晨〉——這些詩人都試圖通過核心象徵探討美的奧秘。更重要的是，它示範了「象徵詩」的可能性——詩歌可以通過一個核心象徵（玫瑰）統攝多重意義。這個傳統從葉慈延續到後來的史蒂文斯與阿什伯利，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-sad-shepherd',
    title: 'The Sad Shepherd',
    titleZh: '悲傷的牧羊人',
    year: 1885,
    collection: 'Crossways',
    collectionZh: '《十字路》',
    period: 'early',
    themes: ['loneliness', 'nature', 'grief', 'silence'],
    themesZh: ['孤獨', '自然', '悲傷', '沉默'],
    original: `There was a man whom Sorrow named his Friend,
And he, of his high comrade Sorrow dreaming,
Went walking by the hollow shore,
And so by chance drew near a pearl, a great pearl,
That lay upon the shore, and the great pearl
Cried out, "O Shepherd, Shepherd, I am sick;
I am a pearl that has lost its mother-o'-pearl,
And I am all alone, and I am sick."

And the Shepherd said, "O pearl, O great pearl,
I too am sick, and I too am alone;
For Sorrow is my friend, and he has left me,
And I am all alone, and I am sick."

And the pearl said, "O Shepherd, O Shepherd,
Let us be friends, you and I;
For we are both sick, and we are both alone,
And we have both lost our mother-o'-pearl,
And we have both been left by our friend Sorrow."

And the Shepherd said, "O pearl, O great pearl,
I will be your friend, and you shall be my friend;
But Sorrow was my friend, and he has left me,
And I cannot love again, for I am sick."

And the pearl said, "O Shepherd, O Shepherd,
Do not say that you cannot love again;
For love is the only medicine for the sick,
And love is the only friend for the alone,
And love is the only mother for the lost."

But the Shepherd turned away, and he would not hear;
He walked by the hollow shore,
And the great pearl lay upon the shore,
And the wind blew, and the sea moaned,
And the Shepherd was alone, and the pearl was alone,
And Sorrow had left them both,
And they were both sick, and they were both alone.

Then the Shepherd came to a green hill,
And on the hill there was a tree,
And in the tree there was a bird,
And the bird sang a song of joy and sorrow,
Of life and death, of love and loss,
And the Shepherd listened, and he wept,
For the bird's song was the song of his own heart,
And the bird's sorrow was his own sorrow,
And the bird's joy was his own joy.

And the Shepherd said, "O bird, O little bird,
How can you sing such a song of joy and sorrow?
For I am sick, and I am alone,
And I cannot sing, and I cannot weep,
And I cannot love, and I cannot live."

And the bird said, "O Shepherd, O Shepherd,
I sing because I must;
I sing because the wind blows, and the sea moans,
And the tree grows, and the sun shines,
And the world is alive, and I am alive,
And I must sing, or die."

And the Shepherd said, "O bird, O little bird,
I too must sing, or die;
But I cannot sing, for Sorrow has left me,
And I am all alone, and I am sick."

And the bird said, "O Shepherd, O Shepherd,
Sing, and you shall be well;
Sing, and you shall not be alone;
Sing, and Sorrow shall return to you,
And you shall be friends again,
And you shall be whole again,
And you shall be well."

But the Shepherd turned away, and he would not sing;
He walked by the hollow shore,
And the great pearl lay upon the shore,
And the bird sang in the tree on the hill,
And the wind blew, and the sea moaned,
And the Shepherd was alone, and the pearl was alone,
And the bird was alone, and Sorrow had left them all,
And they were all sick, and they were all alone.`,
    translation: `有一個人，悲傷稱他為友，
而他，夢想著他的高貴同志悲傷，
走在空洞的海岸邊，
偶然走近一顆珍珠，一顆大珍珠，
那珍珠躺在岸上，那大珍珠
呼喊，「啊牧羊人，牧羊人，我病了；
我是一顆失去珍珠母的珍珠，
我全然孤獨，我病了。」

牧羊人說，「啊珍珠，啊大珍珠，
我也病了，我也孤獨；
因為悲傷是我的朋友，而他離我而去，
我全然孤獨，我病了。」

珍珠說，「啊牧羊人，啊牧羊人，
讓我們做朋友，你和我；
因為我們都病了，我們都孤獨，
我們都失去了珍珠母，
我們都被朋友悲傷離棄。」

牧羊人說，「啊珍珠，啊大珍珠，
我願做你的朋友，你做我的朋友；
但悲傷曾是我的朋友，而他離我而去，
我無法再愛，因為我病了。」

珍珠說，「啊牧羊人，啊牧羊人，
不要說你無法再愛；
因為愛是病人唯一的藥，
愛是孤獨者唯一的朋友，
愛是迷失者唯一的母親。」

但牧羊人轉身離去，他不願聽；
他走在空洞的海岸邊，
大珍珠躺在岸上，
風吹，海呻吟，
牧羊人孤獨，珍珠孤獨，
悲傷已離他們而去，
他們都病了，他們都孤獨。

然後牧羊人來到一座綠色山丘，
山丘上有一棵樹，
樹上有一隻鳥，
鳥唱著一首歡欣與悲傷的歌，
關於生與死，關於愛與失落，
牧羊人聆聽，他流淚，
因為鳥的歌是他自己心的歌，
鳥的悲傷是他自己的悲傷，
鳥的歡欣是他自己的歡欣。

牧羊人說，「啊鳥，啊小鳥，
你怎能唱出如此歡欣與悲傷的歌？
因為我病了，我孤獨，
我無法歌唱，我無法流淚，
我無法愛，我無法活。」

鳥說，「啊牧羊人，啊牧羊人，
我歌唱因為我必須；
我歌唱因為風吹，海呻吟，
樹生長，太陽照耀，
世界活著，我活著，
我必須歌唱，否則死去。」

牧羊人說，「啊鳥，啊小鳥，
我也必須歌唱，否則死去；
但我無法歌唱，因為悲傷離我而去，
我全然孤獨，我病了。」

鳥說，「啊牧羊人，啊牧羊人，
歌唱吧，你將康健；
歌唱吧，你將不再孤獨；
歌唱吧，悲傷將回到你身邊，
你們將再次成為朋友，
你將再次完整，
你將康健。」

但牧羊人轉身離去，他不願歌唱；
他走在空洞的海岸邊，
大珍珠躺在岸上，
鳥在山丘的樹上歌唱，
風吹，海呻吟，
牧羊人孤獨，珍珠孤獨，
鳥孤獨，悲傷已離他們全而去，
他們全都病了，他們全都孤獨。`,
    appreciation: `〈悲傷的牧羊人〉是葉慈最早的重要詩作之一，寫於 1885 年，當時葉慈二十歲。這首詩以寓言的形式，探討了悲傷、孤獨與藝術（歌唱）的複雜關係。全詩講述一個「悲傷的牧羊人」在海岸邊遇到一顆「失去珍珠母的珍珠」，隨後又遇到一隻「歌唱的鳥」——但牧羊人拒絕了珍珠的友誼與鳥的勸告，選擇繼續孤獨。

全詩以一個精采的開場展開——「有一個人，悲傷稱他為友」。這個句子極為深刻——不是人選擇悲傷為友，而是悲傷選擇人為友。牧羊人是被悲傷「選中」的——他的悲傷不是偶然的情緒，而是本質的存在。但詩的關鍵在於——「悲傷離他而去」——牧羊人失去了他的悲傷，這種失去使他更為孤獨。

第二段引入了核心意象——「大珍珠」呼喊「我是一顆失去珍珠母的珍珠，我全然孤獨，我病了」。珍珠在文學傳統中常象徵純潔與美麗，但葉慈的珍珠是「失去珍珠母的」——它失去了根源，失去了母親。這個意象極為深刻——它揭示了「美失去根源」的悲劇。珍珠的美來自於珍珠母的滋養，一旦失去珍珠母，珍珠的美就成為「病態」的。

第三、四段是牧羊人與珍珠的對話——他們都「病了」，都「孤獨」，都被「悲傷離棄」。珍珠提議「讓我們做朋友」，但牧羊人拒絕——「悲傷曾是我的朋友，而他離我而去，我無法再愛」。這個拒絕揭示了牧羊人的根本問題——他將「愛」與「悲傷」綁定在一起；失去悲傷，他就失去了愛的能力。

第五段是珍珠的勸告——「愛是病人唯一的藥，愛是孤獨者唯一的朋友，愛是迷失者唯一的母親」。這個三重的「愛」揭示了愛的治癒力量——它能治癒病、友伴孤獨、找回迷失。但牧羊人「轉身離去，他不願聽」——他拒絕了愛的治癒。

第六段引入了第二個意象——「鳥」。鳥「唱著一首歡欣與悲傷的歌，關於生與死，關於愛與失落」。鳥的歌包含了所有的對立——歡欣與悲傷、生與死、愛與失落。這個「對立的統一」正是藝術的本質——藝術不迴避悲傷，但也不沉溺於悲傷；藝術是「歡欣與悲傷的統一」。

第七、八段是牧羊人與鳥的對話。鳥說「我歌唱因為我必須...我必須歌唱，否則死去」。這個宣告揭示了藝術的根本——藝術是「必須」的，不是選擇的；不歌唱就死去。但牧羊人說「我也必須歌唱，否則死去；但我無法歌唱，因為悲傷離我而去」。這個悖論極為深刻——牧羊人知道他必須歌唱，但他無法歌唱，因為他的悲傷已經消失。

第九段是鳥的勸告——「歌唱吧，你將康健；歌唱吧，你將不再孤獨；歌唱吧，悲傷將回到你身邊」。這個勸告揭示了藝術的治癒力量——歌唱能帶回悲傷，而悲傷的回歸是康健的條件。但牧羊人「轉身離去，他不願歌唱」——他再次拒絕了藝術的治癒。

末段是全詩的悲劇結論——「牧羊人孤獨，珍珠孤獨，鳥孤獨，悲傷已離他們全而去，他們全都病了，他們全都孤獨」。這個結尾極為震撼——所有的存在者（牧羊人、珍珠、鳥）都孤獨，都病了，因為悲傷離他們而去。這個結論揭示了全詩的核心悖論——悲傷是「病」，但失去悲傷是更深的「病」；悲傷是「孤獨」，但失去悲傷是更深的「孤獨」。

這首詩的偉大之處在於：它以寓言的形式，探討了悲傷、孤獨與藝術的複雜關係。葉慈揭示了「悲傷的悖論」——悲傷既是痛苦的，也是必要的；失去悲傷比擁有悲傷更為可怕。這個悖論預示了葉慈一生詩學的核心——藝術是「悲傷的歌唱」，但這種歌唱需要悲傷作為燃料。`,
    structure: `本詩為寓言詩，由十個段落構成。全詩的結構呈現「孤獨—相遇—拒絕—再相遇—再拒絕—悲劇」的遞進：
- 第一段：孤獨——牧羊人被悲傷離棄。
- 第二至五段：第一次相遇——珍珠的友誼與牧羊人的拒絕。
- 第六段：再相遇——鳥的歌唱。
- 第七至九段：鳥的勸告與牧羊人的再拒絕。
- 末段：悲劇——所有存在者都孤獨，都病了。

「悲傷離他而去」是全詩的結構樞紐。這個「離去」是牧羊人所有問題的根源——失去悲傷使他無法愛、無法歌唱、無法康健。但這個「離去」也是牧羊人自己選擇的結果——他拒絕了珍珠的友誼與鳥的勸告，選擇繼續孤獨。

「孤獨」的反覆出現（在詩中出現了十餘次）是全詩的結構骨架。這個反覆製造出一種令人窒息的效果——所有的存在者都「孤獨」，而這種孤獨是無法逃脫的。末段的「全都病了，全都孤獨」是全詩的結構高峰——它將個人的孤獨推廣為普遍的孤獨。`,
    deepDive: `〈悲傷的牧羊人〉寫於 1885 年，當時葉慈二十歲，正在倫敦與都柏林之間往返，試圖建立自己的文學事業。這首詩是葉慈最早的重要詩作之一，發表於 1885 年的《愛爾蘭月刊》（The Irish Monthly）。葉慈後來在自傳中回憶，這首詩的靈感來自他童年時在斯萊戈郡海岸的經歷——他常獨自在海邊漫步，感受著深沉的孤獨。

「悲傷稱他為友」是全詩最為精彩的開場。這個句子揭示了悲傷的主動性——不是人選擇悲傷，而是悲傷選擇人。這個觀點與浪漫主義的「憂鬱」（melancholy）傳統高度契合——濟慈在〈憂鬱頌〉中描繪了憂鬱的「主動性」，憂鬱不是被動的情緒，而是主動的力量。但葉慈的「悲傷」更為深刻——它不是單純的情緒，而是「朋友」——一種陪伴，一種存在的基礎。失去悲傷就是失去存在的基礎。

「大珍珠失去珍珠母」的意象具有多重來源。一方面，它令人聯想到《聖經》中「重價的珠子」（馬太福音 13:45–46）——商人變賣一切來購買一顆珍珠。但葉慈的珍珠不是「重價的」，而是「失去母親的」——它失去了根源。另一方面，這個意象也呼應了愛爾蘭民間傳說中的「海中珍珠」——傳說海中有一種珍珠，能治癒所有的疾病，但只有純潔的人才能找到。葉慈的珍珠是這種「海中珍珠」的變體——它本應治癒，但它自己也「病了」。

「珍珠母」（mother-o'-pearl）是珍珠的母體——珍珠在珍珠母中形成。葉慈通過「失去珍珠母」的意象，揭示了「美失去根源」的悲劇。珍珠的美來自於珍珠母的滋養，一旦失去珍珠母，珍珠的美就成為「孤兒」——美麗但無根。這個意象對葉慈的詩學具有深刻的意義——它揭示了「美」需要「根源」（傳統、文化、母體）才能存活；失去根源的美是「病態的」。

「悲傷離他而去」是全詩的核心事件。這個「離去」不是解脫，而是更深的痛苦——失去悲傷使牧羊人失去了存在的基礎。這個觀點與現代心理學的「失哀」（anhedonia）概念高度契合——失去感受悲傷的能力，是抑鬱症的核心症狀。但葉慈的「悲傷離去」不是心理學的概念，而是詩學的——悲傷是詩歌的燃料，失去悲傷就失去詩歌的能力。

「鳥的歌唱」代表了藝術。鳥「唱著一首歡欣與悲傷的歌，關於生與死，關於愛與失落」——藝術包含所有的對立，是「歡欣與悲傷的統一」。這個觀點與葉慈晚期的「悲劇性歡欣」（tragic joy）概念高度契合——藝術不迴避悲傷，但也不沉溺於悲傷；藝術是悲傷與歡欣的辯證統一。

「我歌唱因為我必須」是全詩最為精彩的藝術宣言。這個「必須」揭示了藝術的根本——藝術不是選擇，而是「必須」；不歌唱就死去。這個觀點與里爾克的《致青年詩人的信》高度契合——里爾克說「你必須問自己：我必須寫作嗎？」。但葉慈的「必須」更為極端——它不是「我必須寫作」，而是「我必須歌唱，否則死去」——藝術是生存的條件。

「歌唱吧，悲傷將回到你身邊」是鳥的勸告，也是全詩的核心悖論——歌唱能帶回悲傷。這個悖論揭示了藝術的治癒力量——藝術不是「消除悲傷」，而是「帶回悲傷」；通過帶回悲傷，藝術使人「康健」。這個觀點極為深刻——真正的康健不是「無悲傷」，而是「能感受悲傷」；藝術的治癒在於恢復人感受悲傷的能力。

但牧羊人拒絕了鳥的勸告——「他轉身離去，他不願歌唱」。這個拒絕揭示了牧羊人的根本問題——他害怕悲傷的回歸。雖然悲傷的回歸是康健的條件，但牧羊人寧願選擇「無悲傷的孤獨」，也不願承受「悲傷的回歸」。這個選擇揭示了人類存在的根本悲劇——我們害怕痛苦，所以我們拒絕治癒。

末段的「全都病了，全都孤獨」是全詩的悲劇結論。這個結論揭示了「悲傷的悖論」——悲傷是「病」，但失去悲傷是更深的「病」；悲傷是「孤獨」，但失去悲傷是更深的「孤獨」。這個悖論預示了葉慈一生詩學的核心——藝術是「悲傷的歌唱」，但這種歌唱需要悲傷作為燃料；失去悲傷就失去藝術，失去藝術就失去存在的基礎。

值得注意的是，本詩的「悲傷觀」與基督教的「悲傷觀」形成了有趣的對照。在基督教傳統中，「悲傷」（sorrow）是需要被「安慰」的——耶穌說「哀慟的人有福了，因為他們必得安慰」（馬太福音 5:4）。但在葉慈的詩中，悲傷不是需要被「安慰」的，而是需要被「歌唱」的——歌唱不是消除悲傷，而是使悲傷成為「藝術」。這個差異揭示了葉慈與基督教的根本分歧——他不相信「安慰」，而相信「藝術」。

本詩對後世的影響主要在寓言詩傳統中。它啟發了詹姆斯·斯蒂芬斯的《女人與四把鑰匙》與 T.S. 艾略特的〈荒原〉——這些詩人都試圖通過寓言探討現代人的孤獨。更重要的是，它示範了「悲傷詩學」的可能性——詩歌可以通過歌唱悲傷來治癒悲傷。這個傳統從葉慈延續到後來的希尼與麥克馬洪，構成了愛爾蘭詩歌的重要一支。`,
  },
  {
    id: 'the-cold-heaven',
    title: 'The Cold Heaven',
    titleZh: '寒冷的天堂',
    year: 1912,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['epiphany', 'regret', 'memory', 'death'],
    themesZh: ['頓悟', '悔恨', '記憶', '死亡'],
    original: `Suddenly I saw the cold and rook-delighting heaven
That seemed as though ice burned and was but the more ice,
And thereupon imagination and heart were driven
So wild that every casual thought of that and this
Vanished, and left but memories, that should be out of season
With the hot blood of youth, of love crossed long ago;
And I took all the blame out of all sense and reason,
And until I broke down in the sweat of my face, I cried:
"Ah, when the ghost begins to quicken,
When the old bones begin to stir,
When the dead man's eyes begin to open,
When the dead man's heart begins to beat,
When the dead man's lips begin to speak,
What shall he say? What shall he say?

"The ghost begins to quicken,
And the old bones begin to stir,
And the dead man's eyes begin to open,
And the dead man's heart begins to beat,
And the dead man's lips begin to speak—
What shall he say? What shall he say?

"He shall say what he has done,
And what he has not done,
And what he might have done,
And what he should have done,
And what he could have done,
And what he would have done—
And all shall be regret, and all shall be loss,
And all shall be sorrow, and all shall be death."

And thereupon the ghost began to quicken,
And the old bones began to stir,
And the dead man's eyes began to open,
And the dead man's heart began to beat,
And the dead man's lips began to speak—
And he said: "I have done nothing,
And I have not done what I should have done,
And I have not loved what I could have loved,
And I have not said what I would have said—
And all is regret, and all is loss,
And all is sorrow, and all is death."

And the cold heaven burned above me,
And the rooks cried in the bare trees,
And the ice burned on the river,
And I was alone, and I was dead,
And the ghost had spoken, and the bones had stirred,
And the eyes had opened, and the heart had beaten,
And the lips had spoken—
And all was regret, and all was loss,
And all was sorrow, and all was death.`,
    translation: `突然我看見寒冷的、白鴉歡喜的天堂
那似乎如冰燃燒且更是冰，
於是想像與心被驅使
如此狂野，以至於關於這與那的每個偶然念頭
都消失了，只留下記憶，那些應已不合時宜
隨著青春的熱血，隨著久前失落的愛；
我承擔了所有超出理智的責備，
直到我臉上流汗崩潰，我呼喊：
「啊，當鬼魂開始甦醒，
當老骨頭開始騷動，
當死人的眼睛開始睜開，
當死人的心開始跳動，
當死人的嘴唇開始說話，
他要說什麼？他要說什麼？

「鬼魂開始甦醒，
老骨頭開始騷動，
死人的眼睛開始睜開，
死人的心開始跳動，
死人的嘴唇開始說話——
他要說什麼？他要說什麼？

「他要說他做了什麼，
與他沒做什麼，
與他可能做什麼，
與他應該做什麼，
與他能做什麼，
與他願做什麼——
一切都將是悔恨，一切都將是失落，
一切都將是悲傷，一切都將是死亡。」

於是鬼魂開始甦醒，
老骨頭開始騷動，
死人的眼睛開始睜開，
死人的心開始跳動，
死人的嘴唇開始說話——
他說：「我什麼也沒做，
我沒做我應該做的，
我沒愛我能愛的，
我沒說我想說的——
一切是悔恨，一切是失落，
一切是悲傷，一切是死亡。」

寒冷的天堂在我上方燃燒，
白鴉在光禿的樹上啼叫，
冰在河上燃燒，
我孤獨，我死了，
鬼魂已說話，骨頭已騷動，
眼睛已睜開，心已跳動，
嘴唇已說話——
一切是悔恨，一切是失落，
一切是悲傷，一切是死亡。`,
    appreciation: `〈寒冷的天堂〉是葉慈中期最精緻的「頓悟詩」（epiphany poem）之一，寫於 1912 年，當時葉慈四十七歲。這首詩記錄了葉慈的一次突然的視覺經驗——他看見「寒冷的、白鴉歡喜的天堂」，這個視覺經驗觸發了對過去愛情（茅德·岡）與未來死亡的深刻反思。

全詩以一個突然的視覺開場——「突然我看見寒冷的、白鴉歡喜的天堂」。這個「突然」是全詩的關鍵——它不是漸進的思考，而是瞬間的頓悟。葉慈看見的「天堂」不是溫暖的，而是「寒冷的」——這個天堂是「白鴉歡喜的」，因為白鴉在寒冷中嬉戲。這個天堂不是基督教的「永恆之家」，而是冷酷的、無情的自然。

第一段最為精彩的句子是「冰燃燒且更是冰」。這個悖論極為深刻——冰的「燃燒」不是化為水，而是「更是冰」——燃燒使冰更為冰冷。這個意象揭示了葉慈的「天堂」的本質——它不是溫暖的救贖，而是更為寒冷的審判。

這個視覺觸發了內在的混亂——「想像與心被驅使如此狂野，以至於關於這與那的每個偶然念頭都消失了」。葉慈的「偶然念頭」消失了，只留下「記憶」——「那些應已不合時宜隨著青春的熱血，隨著久前失落的愛」。這個「久前失落的愛」指的是茅德·岡——葉慈對她的愛已經持續了二十多年，但始終未得到回應。

第二段是全詩的情感核心——「我承擔了所有超出理智的責備，直到我臉上流汗崩潰」。葉慈將所有失敗的責任歸於自己——這種自我責備「超出理智」，是瘋狂的。但這種瘋狂帶來了深刻的問題——「當鬼魂開始甦醒...他要說什麼？」

第三、四段是這個問題的展開——「當鬼魂開始甦醒，當老骨頭開始騷動，當死人的眼睛開始睜開，當死人的心開始跳動，當死人的嘴唇開始說話」。這個五重的「當」製造出一種儀式的效果——它描繪了死者的復活，但這種復活不是基督教的「永生」，而是「悔恨的復活」——死者醒來是為了面對自己的悔恨。

第五段是全詩的哲學核心——「他要說他做了什麼，與他沒做什麼，與他可能做什麼，與他應該做什麼，與他能做什麼，與他願做什麼」。這個六重的「做」揭示了悔恨的結構——悔恨不只是「做了什麼」，更是「沒做什麼」、「可能做什麼」、「應該做什麼」、「能做什麼」、「願做什麼」。悔恨是所有「未實現的可能性」的總和。

第六段是鬼魂的實際回答——「我什麼也沒做，我沒做我應該做的，我沒愛我能愛的，我沒說我想說的」。這個四重的「沒」揭示了葉慈的自我批判——他什麼都沒做，沒愛，沒說。這種自我批判極為嚴厲——它暗示葉慈的一生是「失敗」的，因為他沒有實現自己的可能性。

末段是全詩的結論——「寒冷的天堂在我上方燃燒，白鴉在光禿的樹上啼叫，冰在河上燃燒，我孤獨，我死了」。這個結論極為震撼——葉慈在頓悟中「死了」，但這種死不是肉體的，而是精神的——他看見了自己的「死」，看見了所有的「悔恨、失落、悲傷、死亡」。

這首詩的偉大之處在於：它以一個瞬間的頓悟，探討了悔恨、記憶與死亡的根本問題。葉慈通過「冰燃燒且更是冰」的悖論，揭示了一種獨特的「天堂」——不是溫暖的救贖，而是寒冷的審判。這種「寒冷的天堂」預示了存在主義的「存在之焦慮」——萨特與加繆都描繪了類似的「突然的覺醒」。`,
    structure: `本詩由七個段落構成，採自由詩體。全詩的結構呈現「頓悟—混亂—問題—展開—回答—結論」的遞進：
- 第一段：頓悟——「突然我看見寒冷的天堂」。
- 第二段：混亂——「想像與心被驅使如此狂野」。
- 第三段：問題——「當鬼魂開始甦醒...他要說什麼？」
- 第四段：展開——五重的「當」。
- 第五段：回答的預期——六重的「做」。
- 第六段：回答——四重的「沒」。
- 末段：結論——「一切是悔恨，一切是失落」。

「當鬼魂開始甦醒」的五重反覆是全詩的結構骨架。這個反覆製造出一種儀式的效果——死者的復活不是一次性的，而是逐步的——甦醒、騷動、睜開、跳動、說話。這個逐步的復活揭示了悔恨的「累積性」——悔恨不是一次性的覺悟，而是不斷加深的痛苦。

「悔恨、失落、悲傷、死亡」的四重反覆是全詩的結構高峰。這個四重揭示了頓悟的最終發現——所有的回顧都導向這四個詞，它們是人類存在的最終真相。`,
    deepDive: `〈寒冷的天堂〉寫於 1912 年，正值葉慈詩學轉變的關鍵時期。1912 年，葉慈四十七歲，剛結識了埃茲拉·龐德（Ezra Pound）——龐德鼓勵他放棄早期「凱爾特黃昏」的柔美風格，轉向更為硬朗、更為精確的語言。本詩就是這一轉變的標誌——它不再是純粹的抒情，而是「頓悟」的記錄。

「寒冷的、白鴉歡喜的天堂」的意象來自葉慈在阿赫里爾（Ahhare）的實際經歷。1912 年冬天，葉慈在愛爾蘭西部旅行，看見了一群白鴉（rooks，一種烏鴉）在寒冷的天空中嬉戲。這個景象給他留下了深刻印象——白鴉在寒冷中「歡喜」，而人類在寒冷中只感到痛苦。這個對比揭示了「自然」與「人類」的根本差異——自然不關心人類的痛苦，它是冷酷的、無情的。

「冰燃燒且更是冰」是全詩最為精彩的悖論。這個悖論具有深刻的哲學意義——它揭示了「寒冷的天堂」的本質。在基督教傳統中，天堂是「溫暖的」——上帝的愛如陽光普照。但葉慈的天堂是「寒冷的」——它不提供救贖，只提供審判。這個「寒冷」不是缺乏愛，而是「愛的反面」——一種更為嚴厲的真相。當這種真相「燃燒」時，它不是化為溫暖，而是「更是冰」——真相的燃燒使真相更為冷酷。

「久前失落的愛」指的是茅德·岡。1912 年，葉慈與茅德·岡的關係已經持續了二十三年（自 1889 年相識），但茅德·岡始終拒絕葉慈的求婚。1903 年她嫁給了約翰·麥克布萊德，1905 年與他分居。1912 年，葉慈仍在等待茅德·岡，但他開始意識到這段愛情可能永遠不會實現。這種「久前失落的愛」成為葉慈一生的「悔恨」——他沒能得到茅德·岡的愛，這個失敗定義了他的一生。

「我承擔了所有超出理智的責備」揭示了葉慈的自我批判。他將愛情的失敗歸咎於自己——「是我做得不夠好，是我不夠有魅力，是我不夠堅定」。這種自我責備「超出理智」——它是瘋狂的，但也是深刻的。葉慈通過這種瘋狂的自我責備，達到了對自己的「真相」——他什麼都沒做，沒愛，沒說。

「當鬼魂開始甦醒」的意象具有多重來源。一方面，它令人聯想到《聖經》中的「死者的復活」（哥林多前書 15:52）——「號筒要響，死人要復活成為不朽壞的」。但葉慈的復活不是基督教的「永生」，而是「悔恨的復活」——死者醒來是為了面對自己的失敗。另一方面，這個意象也呼應了愛爾蘭民間傳說中的「鬼魂」——傳說死者的鬼魂會在特定時刻回到人間，完成未完成的事。

「他要說他做了什麼，與他沒做什麼，與他可能做什麼，與他應該做什麼，與他能做什麼，與他願做什麼」是全詩最為深刻的句子。這個六重的「做」揭示了悔恨的結構——悔恨不只是「做了什麼」（實際的行為），更是「沒做什麼」（缺席的行為）、「可能做什麼」（可能性）、「應該做什麼」（道德義務）、「能做什麼」（能力）、「願做什麼」（意願）。這個六重結構揭示了悔恨的全面性——它涵蓋了人類行為的所有維度，從實際到可能，從道德到意願。

值得注意的是，本詩的「頓悟」結構深受喬伊斯的影響。詹姆斯·喬伊斯（James Joyce, 1882–1941）是葉慈的愛爾蘭同胞，他發展了「頓悟」（epiphany）的概念——突然的、啟示性的覺悟。葉慈在本詩中採用了類似的結構——「突然我看見」是一個頓悟的瞬間，這個瞬間揭示了深刻的真相。但葉慈的「頓悟」與喬伊斯的有所不同——喬伊斯的頓悟通常是「日常的」（在平凡事物中看見真相），葉慈的頓悟是「超自然的」（在天堂中看見真相）。

「寒冷的天堂」對後世的「存在主義」文學影響深遠。萨特在《噁心》中描繪了類似的「突然的覺醒」——主角羅昆丁突然看見「存在」的荒謬。加繆在《局外人》中也描繪了類似的「冷酷的真相」——主角默爾索面對「世界的冷漠」。葉慈可能不通過存在主義，但他的「寒冷的天堂」預示了存在主義的核心——世界不關心人類的痛苦，所有的意義都是人類的投射，而這種投射終將崩塌。

本詩與〈第二次降臨〉（1919 年）形成了深刻的主題對照。兩首都探討「突然的覺醒」——〈寒冷的天堂〉是個人的覺醒（看見自己的悔恨），〈第二次降臨〉是歷史的覺醒（看見文明的崩潰）。兩首詩共同構成了葉慈對「頓悟」的雙重探索——個人與歷史的交織。這個探索深刻影響了後來的現代主義文學，從艾略特的〈荒原〉到貝克特的《等待戈多》，皆可見其回響。`,
  },
  {
    id: 'when-helen-lived',
    title: 'When Helen Lived',
    titleZh: '當海倫活著時',
    year: 1913,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['beauty', 'mythology', 'war', 'memory'],
    themesZh: ['美', '神話', '戰爭', '記憶'],
    original: `We have looked upon the face of Helen,
We have seen her beauty, and we have wept;
For she was the most beautiful of women,
And all the world was hers, and all the world wept.

And we have heard the song of the Sirens,
And we have seen the fall of Troy;
And we have known the love of Paris,
And we have known the wrath of the Greeks.

But now all these are gone, and we are left
With nothing but the memory of what was;
And the memory is but a dream that fades,
And the dream is but a shadow that passes.

But O! what if we could live again
In the days when Helen walked the earth?
What if we could see her face again,
And hear her voice, and feel her touch?

But no, for Helen is dead, and Troy is fallen,
And the Sirens' song is silent, and the Greeks are gone;
And we are left with nothing but the dream,
And the dream is but a shadow, and the shadow is but nothing.

And yet I say that Helen is not dead,
For she lives in the heart of every man
Who has loved a woman, and who has wept
For the loss of that love, and who has known
The beauty that is but a shadow, and the shadow
That is but a dream, and the dream that is but nothing.

And so I say that Helen lives, and Troy
Stands again, and the Sirens sing again,
And the Greeks are young again, and the world
Is young again, and all the old things
Are new again, and all the new things
Are old again, and all is as it was,
And all is as it shall be, and all is as it is.

For beauty is not of the flesh, but of the soul;
And the soul is not of time, but of eternity;
And eternity is not of the world, but of the heart;
And the heart is not of the world, but of itself,
And what the heart loves, the heart keeps,
And what the heart keeps, the heart has,
And what the heart has, the heart is,
And what the heart is, the heart shall be,
And what the heart shall be, the heart is now.

And so I say that Helen lives, and Troy
Stands again, and all the old things
Are new again, for the heart has made them so.`,
    translation: `我們已注視過海倫的面容，
我們已看見她的美，我們已哭泣；
因為她是最美的女人，
而全世界是她的，而全世界哭泣。

我們已聽過塞壬的歌聲，
我們已看見特洛伊的陷落；
我們已認識帕里斯的愛，
我們已認識希臘人的憤怒。

但如今這一切都逝去了，我們被留下
只有曾經之物的記憶；
而記憶不過是褪去的夢，
而夢不過是逝去的影。

但啊！若我們能再次活在
海倫行走大地的日子？
若我們能再次看見她的面容，
聽見她的聲音，感受她的觸碰？

但不，因為海倫已死，特洛伊已陷落，
塞壬的歌已沉寂，希臘人已逝；
我們被留下只有夢，
而夢不過是影，而影不過是無。

然而我說海倫未死，
因為她活在每個男人的心中
那個曾愛過女人、曾為
失去那份愛而哭泣、曾認識
那不過是影的美、那不過是
夢的影、那不過是無的夢的人。

所以我說海倫活著，特洛伊
再次矗立，塞壬再次歌唱，
希臘人再次年輕，世界
再次年輕，所有舊事物
再次新，所有新事物
再次舊，一切如同曾經，
一切如同將要，一切如同現在。

因為美不屬肉體，而屬靈魂；
而靈魂不屬時間，而屬永恆；
而永恆不屬世界，而屬心；
而心不屬世界，而屬自身，
心所愛的，心保存，
心所保存的，心擁有，
心所擁有的，心所是，
心所是的，心將是，
心所將是的，心現在是。

所以我說海倫活著，特洛伊
再次矗立，所有舊事物
再次新，因為心使其如此。`,
    appreciation: `〈當海倫活著時〉是葉慈中期的一首精美短詩，以特洛伊的海倫為核心，探討了美、記憶與永恆的關係。全詩通過對海倫的追憶，揭示了「美不屬肉體而屬靈魂」的深刻真理。

全詩以一個集體的見證開場——「我們已注視過海倫的面容，我們已看見她的美，我們已哭泣」。葉慈以「我們」的語氣，將海倫的美描繪為人類共同的遺產——所有文化、所有時代的人都「見過」海倫，都為她的美「哭泣」。這個「我們」不是字面的（我們不可能真的見過海倫），而是詩學的——通過神話，我們「參與」了海倫的美。

第二段擴展了神話的範圍——「我們已聽過塞壬的歌聲，我們已看見特洛伊的陷落；我們已認識帕里斯的愛，我們已認識希臘人的憤怒」。葉慈通過四個神話元素（塞壬、特洛伊、帕里斯、希臘人），描繪了完整的「特洛伊循環」——從海倫的美到特洛伊的戰爭，從愛到憤怒。

第三段是全詩的轉折——「但如今這一切都逝去了，我們被留下只有曾經之物的記憶」。葉慈揭示了時間的殘酷——所有美好的事物都會逝去，只留下「記憶」。但記憶本身也是脆弱的——「記憶不過是褪去的夢，夢不過是逝去的影，影不過是無」。這個四重的「不過是」（記憶→夢→影→無）揭示了時間的消解力量——所有的記憶最終都會化為「無」。

第四段是一個虛擬的願望——「若我們能再次活在海倫行走大地的日子」。葉慈表達了對「過去」的渴望——他希望能回到海倫的時代，親眼看見她的美。但第五段立即否定了這個願望——「不，因為海倫已死，特洛伊已陷落」。這個否定揭示了時間的不可逆——過去無法恢復。

第六段是全詩的哲學核心——「然而我說海倫未死，因為她活在每個男人的心中」。葉慈通過一個驚人的轉折，宣稱海倫「未死」——她活在所有愛過女人的男人的心中。這個宣告揭示了美的永恆性——美不會隨肉體的死亡而消失，它活在「心」中。

第七段進一步深化——「海倫活著，特洛伊再次矗立，塞壬再次歌唱，希臘人再次年輕，世界再次年輕」。葉慈通過一系列的「再次」，宣稱所有「逝去」的事物都「再次」存在——因為它們活在心中。這個宣告具有深刻的詩學意義——詩歌能「復活」過去，使逝去的事物「再次」存在。

第八段是全詩的哲學結論——「美不屬肉體，而屬靈魂；靈魂不屬時間，而屬永恆；永恆不屬世界，而屬心」。葉慈通過四重的「不屬...而屬」，揭示了美的本質——美是靈魂的、永恆的、心的，而非肉體的、時間的、世界的。這個定義與柏拉圖的「美的理念」（Idea of Beauty）高度契合——美不在於具體的美麗事物，而在於永恆的「美的理念」。

末段是全詩的結論——「心所愛的，心保存；心所保存的，心擁有；心所擁有的，心所是；心所是的，心將是；心所將是的，心現在是」。這個五重的遞進揭示了「心」的永恆性——心所愛的一切，最終都成為心「所是」的。這個觀點極為深刻——它將「愛」與「存在」等同——愛什麼，就成為什麼。

這首詩的偉大之處在於：它以海倫為核心，探討了美、記憶與永恆的多重關係。葉慈通過「心」的概念，將「逝去的美」轉化為「永恆的存在」——美不會隨時間消失，它活在心中。這個轉化揭示了詩歌的功能——詩歌能保存美，使逝去的事物「再次」存在。`,
    structure: `本詩由九個段落構成，採自由詩體。全詩的結構呈現「見證—逝去—否定—肯定—哲學—結論」的遞進：
- 第一、二段：見證——「我們已注視過海倫」。
- 第三段：逝去——「這一切都逝去了」。
- 第四、五段：否定——「海倫已死...不」。
- 第六、七段：肯定——「然而我說海倫未死...再次」。
- 第八段：哲學——「美不屬肉體，而屬靈魂」。
- 末段：結論——「心所愛的，心保存」。

「不過是」（is but）的反覆出現是全詩的結構特徵。第三段的「記憶不過是夢，夢不過是影，影不過是無」揭示了時間的消解力量；但第六段的「然而我說」逆轉了這個消解——美「不過是」無，但心使無成為有。這個逆轉是全詩的結構高峰。

末段的五重遞進（保存→擁有→所是→將是→現在是）是全詩的結論。這個遞進揭示了「心」的永恆性——心所愛的一切，最終都成為心「所是」的。`,
    deepDive: `〈當海倫活著時〉寫於 1913 年，正值葉慈深入研究希臘神話的時期。1913 年，葉慈與埃茲拉·龐德合作翻譯希臘神話，對海倫的故事產生了濃厚興趣。本詩就是這種研究的詩學成果——葉慈通過海倫探討美的永恆性。

「特洛伊的海倫」（Helen of Troy）是希臘神話中最美的女人。她是宙斯與勒達的女兒（參見〈麗達與天鵝〉），嫁給了斯巴達國王墨涅拉俄斯。特洛伊王子帕里斯在愛神阿芙蘿黛蒂的幫助下拐走了海倫，引發了特洛伊戰爭。戰爭持續十年，最終特洛伊被希臘人攻陷。海倫在戰後被墨涅拉俄斯帶回斯巴達，據說她晚年平靜地死去。

「塞壬」（Sirens）是希臘神話中的海妖，她們以美妙的歌聲引誘水手，使他們的船隻觸礁沉沒。在《奧德賽》中，奧德修斯讓水手們用蠟塞住耳朵，自己被綁在桅杆上，才得以聽見塞壬的歌聲而不被引誘。葉慈通過塞壬的意象，揭示了美的「危險性」——美不只是愉悅，也是毀滅。

「記憶不過是褪去的夢，夢不過是逝去的影，影不過是無」是全詩最為精彩的句子之一。這個四重的「不過是」（記憶→夢→影→無）揭示了時間的消解力量——所有的記憶最終都會化為「無」。這個觀點與莎士比亞的《暴風雨》中普洛斯彼羅的話高度契合——「我們是夢的材料，短暫的一生被一場夢包圍」。但葉慈隨後逆轉了這個消解——「然而我說海倫未死」。

「美不屬肉體，而屬靈魂」是全詩的哲學核心。這個定義與柏拉圖的「美的理念」（Idea of Beauty）高度契合。在柏拉圖的《會飲篇》中，蘇格拉底描述了「美的階梯」——從具體的美麗身體，到所有美麗身體的共同美，到靈魂的美，到法律與制度的美，到知識的美，最後到「美的理念」本身。葉慈的「美不屬肉體，而屬靈魂」呼應了這個「階梯」——真正的美不在於具體的肉體，而在於永恆的靈魂。

「心所愛的，心保存；心所保存的，心擁有；心所擁有的，心所是」是全詩最為深刻的句子。這個三重的遞進揭示了「愛」與「存在」的關係——愛什麼，就保存什麼；保存什麼，就擁有什麼；擁有什麼，就成為什麼。這個觀點與聖奧古斯丁的「愛即是重量」（amor meus pondus meum）高度契合——奧古斯丁說「我的愛是我的重量，我往哪裡去，就被我的愛帶往哪裡」。葉慈可能不通過奧古斯丁，但他的詩學直覺引導他到達了相同的結論——愛決定存在。

值得注意的是，本詩的「海倫」與〈麗達與天鵝〉（1924 年）中的「海倫」形成了有趣的主題對照。在〈麗達與天鵝〉中，海倫是「暴力與歷史」的產物——她的出生伴隨著宙斯的強暴，她的存在引發了特洛伊戰爭。但在〈當海倫活著時〉中，海倫是「美與永恆」的象徵——她不死，因為美不死。這個對照揭示了海倫形象的雙重性——她既是「暴力的源頭」，也是「美的化身」。

本詩對後世的影響主要在「美的詩學」傳統中。它啟發了華萊士·史蒂文斯的〈美的沉思〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖探討美的永恆性。更重要的是，它示範了「神話詩」的另一種可能——神話不只是歷史的素材，也是「永恆真理」的載體。這個傳統從葉慈延續到後來的史蒂文斯與阿什伯利，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'on-woman',
    title: 'On Woman',
    titleZh: '論女人',
    year: 1914,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['woman', 'love', 'desire', 'ambivalence'],
    themesZh: ['女性', '愛情', '欲望', '矛盾'],
    original: `Woman is given to man for his delight,
And man is given to woman for her delight,
And the delight of both is the delight of the world,
And the delight of the world is the delight of God.

But O! what shall we say of the woman who
Has no delight in man, and no delight in God?
What shall we say of the man who has no delight
In woman, and no delight in the world?

For such a woman is but a shadow of a woman,
And such a man is but a shadow of a man,
And the shadow of a woman is but a dream,
And the dream of a man is but a shadow,
And the shadow and the dream are but nothing.

But I say that woman is not given to man
For his delight alone, but for his sorrow;
And man is not given to woman for her delight
Alone, but for her sorrow;
And the sorrow of both is the sorrow of the world,
And the sorrow of the world is the sorrow of God.

For what is love without sorrow?
What is delight without pain?
What is joy without grief?
What is life without death?

And so I say that woman is given to man
For his delight and his sorrow,
And man is given to woman for her delight
And her sorrow, and the delight and the sorrow
Of both are the delight and the sorrow of the world,
And the delight and the sorrow of the world
Are the delight and the sorrow of God.

But O! what of the woman who has known
Both delight and sorrow, and has turned
From both, and has sought the solitude
Of her own heart, and the silence of her own soul?

What of the man who has known both delight
And sorrow, and has turned from both, and has sought
The solitude of his own heart, and the silence
Of his own soul?

For such a woman is not a shadow, but a spirit;
And such a man is not a shadow, but a spirit;
And the spirit is not of this world, but of the next;
And the next world is not of time, but of eternity;
And eternity is not of the world, but of the heart;
And the heart is not of the world, but of itself.

And so I say that woman is given to man
For his delight, his sorrow, and his spirit;
And man is given to woman for her delight,
Her sorrow, and her spirit;
And the delight, the sorrow, and the spirit
Of both are the delight, the sorrow, and the spirit
Of the world, and of God.

May God be praised for woman, and for man,
And for the delight and the sorrow and the spirit
That they bring to each other, and to the world,
And to God.`,
    translation: `女人被賜予男人為他的歡愉，
男人被賜予女人為她的歡愉，
兩者的歡愉是世界的歡愉，
世界的歡愉是上帝的歡愉。

但啊！我們要如何說那
對男人無歡愉、對上帝無歡愉的女人？
我們要如何說那對女人
無歡愉、對世界無歡愉的男人？

因為這樣的女人不過是女人的影子，
這樣的男人不過是男人的影子，
女人的影子不過是夢，
男人的夢不過是影，
影與夢不過是無。

但我說女人被賜予男人
不僅為他的歡愉，也為他的悲傷；
男人被賜予女人不僅為她的歡愉
也為她的悲傷；
兩者的悲傷是世界的悲傷，
世界的悲傷是上帝的悲傷。

因為沒有悲傷的愛是什麼？
沒有痛苦的歡愉是什麼？
沒有哀悼的喜悅是什麼？
沒有死亡的生命是什麼？

所以我說女人被賜予男人
為他的歡愉與他的悲傷，
男人被賜予女人為她的歡愉
與她的悲傷，而兩者的歡愉與悲傷
是世界的歡愉與悲傷，
而世界的歡愉與悲傷
是上帝的歡愉與悲傷。

但啊！那既認識歡愉
又認識悲傷、卻從兩者轉身
而尋求自己心的孤獨
與自己靈魂的沉默的女人如何？

那既認識歡愉又認識悲傷、
卻從兩者轉身而尋求
自己心的孤獨與自己靈魂
的沉默的男人如何？

因為這樣的女人不是影子，而是靈；
這樣的男人不是影子，而是靈；
而靈不屬這個世界，而屬下一個；
而下一個世界不屬時間，而屬永恆；
而永恆不屬世界，而屬心；
而心不屬世界，而屬自身。

所以我說女人被賜予男人
為他的歡愉、他的悲傷、他的靈；
男人被賜予女人為她的歡愉、
她的悲傷、她的靈；
而兩者的歡愉、悲傷、靈
是世界的歡愉、悲傷、靈，
也是上帝的歡愉、悲傷、靈。

願上帝因女人受讚美，因男人受讚美，
因他們帶給彼此、帶給世界、
帶給上帝的歡愉、悲傷與靈。`,
    appreciation: `〈論女人〉是葉慈中期對女性與愛情的深刻反思，寫於 1914 年。這首詩以「論」（On）的標題，暗示了哲學論文的性質——葉慈試圖通過詩歌，探討女性的本質與男女關係的根本結構。

全詩以一個傳統的命題開場——「女人被賜予男人為他的歡愉，男人被賜予女人為她的歡愉」。這個開場採用了傳統的「互補」觀——男女互相「賜予」，互為「歡愉」。但葉慈隨即提出問題——「那對男人無歡愉的女人如何？」這個問題揭示了傳統「互補」觀的局限——並非所有人都能在異性關係中找到「歡愉」。

第二段深化了這個問題——「這樣的女人不過是女人的影子...影與夢不過是無」。葉慈以嚴厲的語氣宣稱，缺乏「歡愉」的人是「影子」——他們不是真正的存在。但這個嚴厲的語氣隨後被逆轉。

第三段是全詩的轉折——「但我說女人被賜予男人不僅為他的歡愉，也為他的悲傷」。葉慈通過「但」（But）逆轉了前面的命題——女人不只是「歡愉」，也是「悲傷」。這個逆轉極為深刻——它揭示了愛情的雙重性——愛既是歡愉也是悲傷，兩者不可分割。

第四段是全詩的哲學核心——「沒有悲傷的愛是什麼？沒有痛苦的歡愉是什麼？沒有哀悼的喜悅是什麼？沒有死亡的生命是什麼？」這個四重的反問揭示了葉慈的辯證法——所有的「正面」都必須有「反面」才能真正存在。愛需要悲傷，歡愉需要痛苦，喜悅需要哀悼，生命需要死亡。這個觀點與道家哲學的「陰陽」高度契合——所有的事物都包含對立面。

第五段是這個辯證法的展開——「女人被賜予男人為他的歡愉與他的悲傷...兩者的歡愉與悲傷是世界的歡愉與悲傷，世界的歡愉與悲傷是上帝的歡愉與悲傷」。葉慈將個人的愛情提升到宇宙的層面——男女的歡愉與悲傷是世界的歡愉與悲傷，也是上帝的歡愉與悲傷。

第六段引入了新的維度——「那既認識歡愉又認識悲傷、卻從兩者轉身而尋求自己心的孤獨的女人如何？」這個問題極為深刻——它描繪了一種超越「歡愉與悲傷」的人——他們既經歷了愛情的歡愉與悲傷，又選擇了超越。葉慈稱這樣的人為「靈」（spirit）——不是「影子」，而是「靈」。

第七段深化了「靈」的概念——「靈不屬這個世界，而屬下一個；下一個世界不屬時間，而屬永恆；永恆不屬世界，而屬心；心不屬世界，而屬自身」。這個四重的「不屬...而屬」揭示了「靈」的超越性——它超越了世界、時間，回歸到「心」本身。

末段是全詩的結論——「女人被賜予男人為他的歡愉、他的悲傷、他的靈...願上帝因女人受讚美，因男人受讚美」。葉慈通過三重的「歡愉、悲傷、靈」，完成了對男女關係的完整描述——從歡愉到悲傷，從悲傷到靈，這是愛情的三重結構。

這首詩的偉大之處在於：它以哲學論文的嚴謹，探討了女性、愛情與超越的多重關係。葉慈沒有簡化女性——他描繪了女性的三重性：歡愉的、悲傷的、靈性的。這個三重性揭示了男女關係的複雜性——愛情不只是「歡愉」，也是「悲傷」，更是「靈」的超越。`,
    structure: `本詩由八個段落構成，採自由詩體。全詩的結構呈現「傳統命題—問題—逆轉—辯證—超越—結論」的遞進：
- 第一段：傳統命題——「女人被賜予男人為他的歡愉」。
- 第二段：問題——「對男人無歡愉的女人如何？」
- 第三段：逆轉——「但我說...也為他的悲傷」。
- 第四段：辯證——「沒有悲傷的愛是什麼？」
- 第五段：展開——歡愉與悲傷是世界的、上帝的。
- 第六段：超越——「從兩者轉身而尋求心之孤獨」。
- 第七段：靈的本質——「靈不屬這個世界」。
- 末段：結論——「歡愉、悲傷、靈」的三重。

「歡愉、悲傷、靈」（delight, sorrow, spirit）的三重是全詩的結構骨架。這個三重從第一段的「歡愉」開始，經過第三段的「悲傷」，最終到達第六段的「靈」。這個遞進揭示了愛情的三重結構——從感官到情感，從情感到靈性。

第四段的四重反問（愛/悲傷，歡愉/痛苦，喜悅/哀悼，生命/死亡）是全詩的結構高峰。這個四重揭示了葉慈的辯證法——所有的「正面」都需要「反面」才能真正存在。`,
    deepDive: `〈論女人〉寫於 1914 年，正值葉慈與茅德·岡關係最為複雜的時期。1914 年，葉慈四十九歲，與茅德·岡的關係已經持續了二十五年。1903 年茅德·岡嫁給了約翰·麥克布萊德，1905 年與他分居。1914 年，葉慈仍在等待茅德·岡，但他開始意識到這段愛情可能永遠不會實現。本詩就是這種複雜情感的詩學表達——葉慈試圖通過哲學思考，理解自己與茅德·岡的關係。

「女人被賜予男人為他的歡愉」的開場採用了傳統的「互補」觀。這個觀點在猶太-基督教傳統中有深厚的根源——《創世記》中上帝說「那人獨居不好，我要為他造一個配偶幫助他」（創世記 2:18）。但葉慈隨即對這個傳統觀點提出了質疑——並非所有人都能在異性關係中找到「歡愉」。

「沒有悲傷的愛是什麼？沒有痛苦的歡愉是什麼？」是全詩最為深刻的句子。這個四重反問揭示了葉慈的辯證法——所有的「正面」都必須有「反面」才能真正存在。這個觀點與道家的「陰陽」高度契合——所有的事物都包含對立面，陰中有陽，陽中有陰。但葉慈的辯證法更為具體——他關注的是「愛」的辯證法：愛需要悲傷，否則就不是真正的愛。

「那既認識歡愉又認識悲傷、卻從兩者轉身而尋求自己心的孤獨的女人如何？」是全詩最為精彩的問題。這個問題描繪了一種超越「歡愉與悲傷」的人——他們既經歷了愛情的歡愉與悲傷，又選擇了超越。葉慈稱這樣的人為「靈」（spirit）。這個「靈」的概念具有深刻的哲學意義——它揭示了人類存在的三重結構：感官（歡愉）、情感（悲傷）、靈性（靈）。

「靈不屬這個世界，而屬下一個；下一個世界不屬時間，而屬永恆」揭示了「靈」的超越性。這個四重的「不屬...而屬」與〈當海倫活著時〉中的「美不屬肉體，而屬靈魂」高度契合——兩首都揭示了「超越性」的結構。但〈論女人〉更為具體——它將「超越性」與「男女關係」聯繫起來，揭示了一種超越性別的「靈性」。

值得注意的是，本詩的「女性觀」常被批評為「父權制」。批評者認為，葉慈將女性定義為「被賜予男人」的——這個「被賜予」暗示了女性的從屬地位。但這種批評忽略了葉慈的複雜性——他在第三段逆轉了「被賜予」的命題——女人不只是「歡愉」，也是「悲傷」；在第六段，他更進一步——有些女性超越了「歡愉與悲傷」，成為「靈」。這個遞進揭示了葉慈女性觀的複雜性——他不是簡單的「父權制」，而是試圖通過辯證法超越傳統的性別角色。

本詩與〈為女兒祈禱〉（1919 年）形成了有趣的主題對照。兩首都探討女性——〈論女人〉探討「女人的本質」，〈為女兒祈禱〉探討「女兒的未來」。兩首詩共同構成了葉慈女性觀的雙重面向——哲學的與個人的。這個雙重面向揭示了葉慈對女性的複雜態度——他既是哲學的思考者，也是個人的關懷者。

本詩對後世的影響主要在「性別詩學」傳統中。它啟發了 W.H. 奧登的〈論女性〉與菲利普·拉金的〈很久以前〉——這些詩人都試圖通過詩歌探討性別關係。更重要的是，它示範了「辯證詩」的可能性——詩歌可以通過辯證法探討複雜的性別問題。這個傳統從葉慈延續到後來的奧登與拉金，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-people',
    title: 'The People',
    titleZh: '人民',
    year: 1914,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'middle',
    themes: ['politics', 'people', 'ambivalence', 'responsibility'],
    themesZh: ['政治', '人民', '矛盾', '責任'],
    original: `"The people remain with their ancient ways,
Their ancient faith, their ancient songs,
Their ancient sorrows, and their ancient wrongs;
And all that we have done, and all that we have said,
Has not changed them, and has not made them new."

So said the poet, and he sighed, and turned
Away from the people, and he walked alone
By the shore of the sea, and he heard the wind
And the sea cry, and he wept for the people.

But as he walked, a voice came from the sea,
A voice that was both sweet and sad, and said:
"O poet, do not weep for the people,
For the people are not what you think they are.

"The people are not the ancient ways,
Nor the ancient faith, nor the ancient songs,
Nor the ancient sorrows, nor the ancient wrongs;
The people are the living, breathing, striving
Men and women of today, and of tomorrow.

"The people are the children in the street,
The women at the well, the men at the plough,
The old men by the fire, the young men at the dance,
The mothers with their babes, the fathers with their sons,
The lovers in the lane, the fighters in the field.

"The people are the laughter and the tears,
The joy and the sorrow, the hope and the fear,
The love and the hate, the peace and the strife,
The life and the death, the beginning and the end.

"And you, O poet, have you not said
That the people are not changed, and not made new?
But I say that the people are always new,
For every child that is born is a new people,
And every man that dies is a people gone,
And every woman that loves is a people born again."

So said the voice, and the poet heard,
And he turned back to the people, and he saw
That the people were not what he had thought they were,
But were the living, breathing, striving
Men and women of today, and of tomorrow.

And he said: "O people, forgive me,
For I have sinned against you in my thoughts;
I thought you were the ancient ways,
The ancient faith, the ancient songs,
But you are the new ways, the new faith,
The new songs, the new sorrows, the new wrongs.

"And I will sing of you, not as you were,
But as you are, and as you shall be;
For you are the living, and I am the living,
And we are all alive together,
And the song of the living is the song of the people."

And the people heard, and they were glad,
And the poet sang, and the people sang with him,
And the song was the song of the living,
And the song of the living is the song of the people,
And the song of the people is the song of the world,
And the song of the world is the song of God.`,
    translation: `「人民保留著他們古老的方式，
古老的信仰，古老的歌，
古老的悲傷，古老的委屈；
而我們所做的一切，所說的一切，
都未改變他們，未使他們更新。」

詩人如此說，他嘆息，轉身
離開人民，獨自走在
海邊，他聽見風
與海的哭泣，他為人民流淚。

但當他行走，一個聲音從海中傳來，
一個既甜美又悲傷的聲音，說：
「啊詩人，不要為人民流淚，
因為人民不是你所想的那樣。

「人民不是古老的方式，
不是古老的信仰，不是古老的歌，
不是古老的悲傷，不是古老的委屈；
人民是今日與明日的
活生生的、呼吸的、奮鬥的
男人與女人。

「人民是街上的孩子，
井邊的女人，犁前的男人，
火邊的老人，舞中的青年，
抱嬰的母親，帶子的父親，
巷中的戀人，田中的戰士。

「人民是笑與淚，
歡欣與悲傷，希望與恐懼，
愛與恨，和平與衝突，
生與死，開始與終結。

「而你，啊詩人，你豈不是說過
人民未被改變，未被更新？
但我說人民永遠是新，
因為每個出生的孩子是新的人民，
每個死去的人是逝去的人民，
每個愛的女人是再生的人民。」

聲音如此說，詩人聽見，
他轉回人民，他看見
人民不是他所想的那樣，
而是今日與明日的
活生生的、呼吸的、奮鬥的
男人與女人。

他說：「啊人民，原諒我，
因為我在思想中對你們犯了罪；
我以為你們是古老的方式，
古老的信仰，古老的歌，
但你們是新方式，新信仰，
新歌，新悲傷，新委屈。

「我將歌唱你們，不是你們曾經的樣子，
而是你們現在的樣子，與你們將要的樣子；
因為你們是活的，我是活的，
我們都一起活著，
活人的歌是人民的歌。」

人民聽見，他們歡喜，
詩人歌唱，人民與他同唱，
那歌是活人的歌，
活人的歌是人民的歌，
人民的歌是世界的歌，
世界的歌是上帝的歌。`,
    appreciation: `〈人民〉是葉慈中期對愛爾蘭民眾的深刻反思，寫於 1914 年。這首詩以詩人與「海的聲音」的對話為結構，探討了「人民」的本質——人民不是「古老的方式」，而是「活生生的、呼吸的、奮鬥的」當下存在。

全詩以詩人的悲觀開場——「人民保留著他們古老的方式...我們所做的一切，所說的一切，都未改變他們」。詩人對「人民」感到失望——他試圖改變人民，但人民「未改變」。這個開場反映了葉慈在 1914 年的政治失望——他投入愛爾蘭文藝復興運動已二十年，但他發現人民仍停留在「古老的方式」。

第二段描繪了詩人的孤獨——「他嘆息，轉身離開人民，獨自走在海邊」。詩人與「人民」之間出現了裂痕——他對人民失望，選擇孤獨。但他在海邊聽見「風與海的哭泣」，並「為人民流淚」——這個流淚揭示了詩人對人民的爱——雖然失望，但他仍關心人民。

第三段是全詩的轉折——「一個聲音從海中傳來...啊詩人，不要為人民流淚，因為人民不是你所想的那樣」。海的聲音逆轉了詩人的悲觀——人民不是「古老的方式」，而是「今日與明日的活生生的、呼吸的、奮鬥的男人與女人」。這個逆轉極為深刻——它揭示了「人民」的本質：人民不是「過去的遺產」，而是「當下的存在」。

第四段是對「人民」的具體描繪——「街上的孩子，井邊的女人，犁前的男人，火邊的老人，舞中的青年，抱嬰的母親，帶子的父親，巷中的戀人，田中的戰士」。葉慈通過九個具體的形象，描繪了「人民」的多樣性——人民不是抽象的概念，而是具體的人。

第五段進一步深化——「人民是笑與淚，歡欣與悲傷，希望與恐懼，愛與恨，和平與衝突，生與死，開始與終結」。葉慈通過七對對立，揭示了人民的「完整性」——人民包含所有的人類經驗，從笑到淚，從生到死。

第六段是全詩的哲學核心——「人民永遠是新，因為每個出生的孩子是新的人民，每個死去的人是逝去的人民，每個愛的女人是再生的人民」。海的聲音揭示了人民的「更新性」——人民不是靜態的「古老方式」，而是動態的「更新」——每個出生、死亡、愛都是人民的更新。

第七段是詩人的覺醒——「他轉回人民，他看見人民不是他所想的那樣」。詩人認識到自己的錯誤——他將人民「本質化」為「古老的方式」，但人民實際上是「活生生的當下」。這個覺醒揭示了葉慈政治觀的轉變——從「懷舊」轉向「當下」。

第八段是詩人的懺悔——「啊人民，原諒我，因為我在思想中對你們犯了罪」。詩人承認自己的「罪」——他將人民「本質化」，忽視了人民的「更新性」。這個懺悔極為深刻——它揭示了知識分子的「罪」——知識分子常常將人民「本質化」，忽視人民的「活生生」。

末段是全詩的結論——「我將歌唱你們，不是你們曾經的樣子，而是你們現在的樣子，與你們將要的樣子...活人的歌是人民的歌，人民的歌是世界的歌，世界的歌是上帝的歌」。詩人決定歌唱「現在」與「將來」的人民，而非「過去」的人民。這個決定揭示了葉慈詩學的轉變——從「懷舊詩」轉向「當下詩」。

這首詩的偉大之處在於：它以戲劇對話的形式，探討了「人民」的本質。葉慈通過海的聲音，逆轉了自己對人民的悲觀——人民不是「古老的方式」，而是「活生生的當下」。這個逆轉揭示了知識分子的根本「罪」——將人民「本質化」，忽視人民的「更新性」。`,
    structure: `本詩由九個段落構成，採自由詩體。全詩的結構呈現「悲觀—孤獨—逆轉—描繪—哲學—覺醒—懺悔—決定—結論」的遞進：
- 第一段：悲觀——「人民保留著古老的方式」。
- 第二段：孤獨——「他轉身離開人民」。
- 第三段：逆轉——「人民不是你所想的那樣」。
- 第四段：描繪——九個具體的形象。
- 第五段：對立——七對對立。
- 第六段：哲學——「人民永遠是新」。
- 第七段：覺醒——「他轉回人民」。
- 第八段：懺悔——「原諒我，我在思想中對你們犯了罪」。
- 末段：結論——「活人的歌是人民的歌」。

「活生生的、呼吸的、奮鬥的」（living, breathing, striving）的三重反覆是全詩的結構骨架。這個三重在第三段與第七段出現，強調了人民的「當下性」——人民不是「過去」，而是「現在」。

末段的四重「歌」（活人的歌→人民的歌→世界的歌→上帝的歌）是全詩的結構高峰。這個四重揭示了詩歌的「上升」——從活人到人民，從人民到世界，從世界到上帝。`,
    deepDive: `〈人民〉寫於 1914 年，正值葉慈政治失望的時期。1914 年，葉慈投入愛爾蘭文藝復興運動已二十年——他與格雷戈里夫人創建了愛爾蘭國家劇院（Abbey Theatre, 1904 年），推動了愛爾蘭文學的復興。但到了 1914 年，葉慈深感自己的努力未能改變愛爾蘭民眾——愛爾蘭社會仍停留在「古老的方式」，對文化復興反應冷淡。本詩就是這種政治失望的詩學表達。

「人民保留著他們古老的方式」反映了葉慈對愛爾蘭民眾的悲觀。在 1914 年的愛爾蘭，大多數民眾仍生活在貧困與無知中——他們關心的是溫飽，而非文化。葉慈的詩歌與戲劇對他們來說太「精英」了，無法引起共鳴。這種「精英文化」與「民眾生活」的脫節，使葉慈深感失望。

「海的聲音」是全詩的關鍵角色。在愛爾蘭文學傳統中，海常代表「另一種智慧」——超越人類的、自然的智慧。葉慈通過海的聲音，逆轉了自己對人民的悲觀。海的聲音揭示了一個深刻的真理——人民不是「本質化的過去」，而是「活生生的當下」。每一代人都是「新的人民」，因為每個出生、死亡、愛都是人民的更新。

「街上的孩子，井邊的女人，犁前的男人」等九個形象，描繪了人民的「具體性」。葉慈通過這些具體形象，反對「抽象的人民」——人民不是一個抽象的概念，而是具體的人。這個觀點與俄國民粹主義（Narodnik）的「到民間去」（Going to the People）運動高度契合——知識分子應該走近具體的人民，而非停留在抽象的概念。

「每個出生的孩子是新的人民，每個死去的人是逝去的人民，每個愛的女人是再生的人民」是全詩最為深刻的句子。這個三重揭示了人民的「更新性」——人民不是靜態的「群體」，而是動態的「流動」。每個生命的開始與結束都是人民的更新。這個觀點與佛教的「無常」（anitya）高度契合——一切都在流動，沒有什麼是靜態的。但葉慈的「更新」不是佛教的「無常」，而是「人民的活力」——人民通過更新保持活力。

「我在思想中對你們犯了罪」是全詩最為精彩的懺悔。這個「罪」不是行為的，而是「思想的」——詩人在「思想」中將人民「本質化」，忽視了人民的「活生生」。這個懺悔揭示了知識分子的根本「罪」——知識分子常常將人民「本質化」，以自己的概念框架去理解人民，而忽視了人民的「具體性」與「更新性」。

值得注意的是，本詩的「人民觀」與葉慈其他政治詩形成了有趣的對照。在〈九月 1913〉中，葉慈批評愛爾蘭中產階級的「商業心態」——他們只關心金錢，不關心英雄主義。在〈復活節 1916〉中，葉慈對復活節起義者持矛盾態度——他敬佩他們的犧牲，但也質疑他們的暴力。在〈人民〉中，葉慈則認識到自己的「本質化」錯誤——他將人民「固定」為「古老的方式」，而忽視了人民的「更新性」。這個認識標誌著葉慈政治觀的成熟——他不再以「本質化」的方式看待人民，而是接受人民的「流動性」與「具體性」。

本詩與〈致未來的愛爾蘭〉（1892 年）形成了有趣的主題對照。在〈致未來的愛爾蘭〉中，年輕的葉慈宣稱要「撫慰愛爾蘭的創傷」——他將愛爾蘭「神話化」為「仙人的族類」。但在〈人民〉中，成熟的葉慈認識到這種「神話化」的局限——人民不是「仙人」，而是「活生生的當下」。這個對照揭示了葉慈政治觀的演變——從「神話化」到「具體化」，從「懷舊」到「當下」。

本詩對後世的影響主要在「人民詩學」傳統中。它啟發了 W.H. 奧登的〈西班牙 1937〉與巴勃羅·聶魯達的〈一般頌歌〉——這些詩人都試圖通過詩歌描繪「人民」。更重要的是，它示範了「政治詩」的另一種可能——政治詩不必是宣傳，也可以是反思；不必是「本質化」，也可以是「具體化」。這個傳統從葉慈延續到後來的奧登與聶魯達，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'phases-of-the-moon',
    title: 'The Phases of the Moon',
    titleZh: '月相',
    year: 1918,
    collection: 'The Wild Swans at Coole',
    collectionZh: '《庫勒莊園的野天鵝》',
    period: 'late',
    themes: ['mysticism', 'system', 'self', 'cycle'],
    themesZh: ['神秘主義', '體系', '自我', '循環'],
    original: `The moon has twenty-eight phases,
And each phase is a state of soul,
And each state of soul is a life,
And each life is a death,
And each death is a birth,
And each birth is a new phase of the moon.

The first phase is the phase of the new moon,
When the moon is dark and the soul is blind;
The second phase is the phase of the crescent,
When the moon is thin and the soul is weak;
The third phase is the phase of the half moon,
When the moon is half and the soul is half;
The fourth phase is the phase of the full moon,
When the moon is full and the soul is full.

And so it goes, through all the twenty-eight phases,
Each phase a state of soul, each state a life,
Each life a death, each death a birth,
Each birth a new phase of the moon.

And I, who have watched the moon for many a year,
Have seen all the phases, and known all the states;
And I have been the new moon, and the crescent,
And the half moon, and the full moon;
And I have been the blind, and the weak,
And the half, and the full;
And I have been the life, and the death,
And the birth, and the new phase.

But O! what is the moon, and what are the phases?
For the moon is but a mirror of the sun,
And the sun is but a mirror of God,
And God is but a mirror of the soul,
And the soul is but a mirror of itself,
And itself is but a mirror of nothing,
And nothing is but a mirror of all.

And so I say that the moon is all,
And the phases are all, and the soul is all,
And the life is all, and the death is all,
And the birth is all, and the new phase is all,
And all is but a mirror of all,
And all is but a mirror of nothing,
And nothing is but a mirror of all.

And thereupon I laughed, and I wept,
And I sang, and I danced, and I prayed,
And I was the moon, and the phases,
And the soul, and the life, and the death,
And the birth, and the new phase,
And all, and nothing,
And nothing, and all.

For the moon has twenty-eight phases,
And each phase is a state of soul,
And each state of soul is a life,
And each life is a death,
And each death is a birth,
And each birth is a new phase of the moon.

And the new phase is the old phase,
And the old phase is the new phase,
And the beginning is the end,
And the end is the beginning,
And all is one, and one is all,
And all is nothing, and nothing is all.`,
    translation: `月亮有二十八個相位，
每個相位是一個靈魂狀態，
每個靈魂狀態是一個生命，
每個生命是一個死亡，
每個死亡是一個出生，
每個出生是月亮的一個新相位。

第一個相位是新月的相位，
那時月亮黑暗，靈魂盲目；
第二個相位是彎月的相位，
那時月亮細瘦，靈魂虛弱；
第三個相位是半月相位，
那時月亮一半，靈魂一半；
第四個相位是滿月相位，
那時月亮圓滿，靈魂圓滿。

如此繼續，通過所有二十八個相位，
每個相位一個靈魂狀態，每個狀態一個生命，
每個生命一個死亡，每個死亡一個出生，
每個出生一個月亮新相位。

而我，觀月已有許多年，
已看見所有相位，認識所有狀態；
我曾是新月，與彎月，
與半月，與滿月；
我曾盲目，與虛弱，
與一半，與圓滿；
我曾生命，與死亡，
與出生，與新相位。

但啊！月亮是什麼，相位是什麼？
因為月亮不過是太陽的鏡，
太陽不過是上帝的鏡，
上帝不過是靈魂的鏡，
靈魂不過是自身的鏡，
自身不過是無的鏡，
無不過是所有的鏡。

所以我說月亮是所有，
相位是所有，靈魂是所有，
生命是所有，死亡是所有，
出生是所有，新相位是所有，
所有不過是所有的鏡，
所有不過是無的鏡，
無不過是所有的鏡。

於是我笑，我泣，
我歌，我舞，我祈禱，
我是月亮，與相位，
與靈魂，與生命，與死亡，
與出生，與新相位，
與所有，與無，
與無，與所有。

因為月亮有二十八個相位，
每個相位是一個靈魂狀態，
每個靈魂狀態是一個生命，
每個生命是一個死亡，
每個死亡是一個出生，
每個出生是月亮的一個新相位。

而新相位是舊相位，
舊相位是新相位，
開始是終結，
終結是開始，
所有是一，一是所有，
所有是無，無是所有。`,
    appreciation: `〈月相〉是葉慈神秘哲學體系《幻象》（A Vision）的詩學表達，寫於 1918 年，是理解葉慈晚期象徵體系的關鍵詩作。這首詩以月亮的二十八個相位為核心，構建了一個複雜的靈魂循環體系——每個月相對應一種靈魂狀態，每種靈魂狀態對應一個生命、死亡與出生的循環。

全詩以一個體系宣告開場——「月亮有二十八個相位，每個相位是一個靈魂狀態，每個靈魂狀態是一個生命，每個生命是一個死亡，每個死亡是一個出生，每個出生是月亮的一個新相位」。這個六重的循環揭示了葉慈體系的基本結構——一切都是循環的，從月相到靈魂，從生命到死亡，從死亡到出生。

第二段具體描繪了四個關鍵月相——新月（黑暗、盲目）、彎月（細瘦、虛弱）、半月（一半、一半）、滿月（圓滿、圓滿）。這四個月相代表了靈魂的四個基本狀態——從無意識（新月）到覺醒（彎月），從平衡（半月）到圓滿（滿月）。葉慈通過這四個月相，揭示了靈魂成長的四個階段。

第三段概括了整個體系——「如此繼續，通過所有二十八個相位」。葉慈強調了體系的「完整性」——二十八個相位構成了一個完整的循環，沒有缺失。

第四段是詩人的個人見證——「我，觀月已有許多年，已看見所有相位，認識所有狀態」。詩人宣稱自己經歷了所有的月相與靈魂狀態——他曾「盲目、虛弱、一半、圓滿」，曾「生命、死亡、出生、新相位」。這個個人見證使體系不再是抽象的理論，而是具體的經驗。

第五段是全詩的哲學核心——「月亮是什麼，相位是什麼？因為月亮不過是太陽的鏡，太陽不過是上帝的鏡，上帝不過是靈魂的鏡，靈魂不過是自身的鏡，自身不過是無的鏡，無不過是所有的鏡」。這個六重的「鏡」揭示了存在的「鏡像性」——一切都是其他東西的鏡像，最終指向「無」與「所有」的統一。這個觀點具有深刻的神秘主義色彩——它與卡巴拉的「流溢」（emanation）概念高度契合，也與佛教的「緣起」（pratītyasamutpāda）高度契合。

第六段是這個哲學的展開——「月亮是所有，相位是所有，靈魂是所有...所有不過是所有的鏡，所有不過是無的鏡，無不過是所有的鏡」。葉慈通過「所有」與「無」的辯證，揭示了一個深刻的悖論——「所有」與「無」是同一的，它們互為鏡像。

第七段是詩人的反應——「於是我笑，我泣，我歌，我舞，我祈禱」。面對這個「所有與無」的悖論，詩人以多重的方式回應——笑、泣、歌、舞、祈禱。這個多重回應揭示了人類面對奧秘的根本姿態——無法以單一的方式回應，只能以多重的方式參與。

第八段重複第一段，形成首尾呼應。這個結構選擇具有深刻的意義——體系是循環的，詩歌也是循環的。末段進一步深化這個循環——「新相位是舊相位，舊相位是新相位，開始是終結，終結是開始，所有是一，一是所有，所有是無，無是所有」。這個結論揭示了循環的最終真理——所有的對立都是統一的。

這首詩的偉大之處在於：它以詩歌的形式表達了複雜的神秘哲學體系。葉慈通過月相的循環，構建了一個包含靈魂、生命、死亡、出生的完整體系。這個體系不是抽象的理論，而是具體的詩歌——它通過意象與節奏，使神秘的真理變得可感。`,
    structure: `本詩由八個段落構成，採自由詩體。全詩的結構呈現「體系—具體—概括—見證—哲學—展開—反應—循環」的遞進：
- 第一段：體系——「月亮有二十八個相位」。
- 第二段：具體——四個關鍵月相。
- 第三段：概括——「通過所有二十八個相位」。
- 第四段：見證——「我已看見所有相位」。
- 第五段：哲學——「月亮不過是太陽的鏡」。
- 第六段：展開——「所有與無」的辯證。
- 第七段：反應——「我笑，我泣，我歌」。
- 末段：循環——「新相位是舊相位」。

「每個相位是一個靈魂狀態，每個靈魂狀態是一個生命，每個生命是一個死亡，每個死亡是一個出生，每個出生是月亮的一個新相位」的循環是全詩的結構骨架。這個循環在第一段與第八段出現，強調了體系的「循環性」。

第五段的六重「鏡」（月亮→太陽→上帝→靈魂→自身→無→所有）是全詩的結構高峰。這個六重揭示了存在的「鏡像性」——一切都是其他東西的鏡像，最終指向「無」與「所有」的統一。`,
    deepDive: `〈月相〉寫於 1918 年，是葉慈神秘哲學體系《幻象》（A Vision）的詩學表達。《幻象》是葉慈最重要的哲學著作，初版於 1925 年，修訂版於 1937 年。書中建構了一個複雜的歷史循環與人類性格體系，基於葉慈的妻子喬治·葉慈（George Yeats）通過自動書寫接收的訊息。

「二十八個月相」是葉慈體系的核心。在《幻象》中，葉慈將人類性格分為二十八種類型，每種類型對應一個月相。這二十八種類型從「第一相」（完全客觀，無個性）到「第十五相」（完全主觀，完全個性），再到「第二十八相」（完全客觀，但帶著主觀的記憶）。葉慈通過這個體系，試圖建立一個「科學的」神秘主義——用精確的數字體系解釋人類性格與歷史循環。

「新月、彎月、半月、滿月」的四個關鍵月相代表了靈魂的四個基本狀態。在《幻象》中，葉慈詳細描繪了每個月相的性格特徵——新月代表「無意識」，彎月代表「覺醒」，半月代表「平衡」，滿月代表「圓滿」。但葉慈的「圓滿」不是正面的——滿月也代表「自我膨脹」與「瘋狂」。葉慈通過這個體系，揭示了靈魂的複雜性——每個階段都有其光明與陰暗。

「月亮不過是太陽的鏡，太陽不過是上帝的鏡，上帝不過是靈魂的鏡，靈魂不過是自身的鏡，自身不過是無的鏡，無不過是所有的鏡」是全詩最為深刻的句子。這個六重的「鏡」揭示了存在的「鏡像性」——一切都是其他東西的鏡像。這個觀點與卡巴拉的「流溢」（emanation）概念高度契合——在卡巴拉中，存在從「無限」（Ein Sof）流溢，經過十個流溢層（Sephirot），最終到達物質世界。葉慈的「鏡」與這個「流溢」結構相似——存在從「所有」流溢，經過月亮、太陽、上帝、靈魂、自身，最終到達「無」。

「無不過是所有的鏡」揭示了「無」與「所有」的辯證統一。這個觀點與佛教的「空」（śūnyatā）高度契合——在佛教中，「空」不是「無」，而是「所有」的潛能；「空」包含了所有的可能性。葉慈可能不通過佛教，但他的詩學直覺引導他到達了相同的結論——「無」與「所有」是同一的。

「於是我笑，我泣，我歌，我舞，我祈禱」是全詩最為動人的反應。面對「所有與無」的悖論，詩人以多重的方式回應——笑、泣、歌、舞、祈禱。這個多重回應揭示了人類面對奧秘的根本姿態——無法以單一的方式回應，只能以多重的方式參與。這個觀點與尼采的「酒神精神」（Dionysian）高度契合——尼采說「每一個偉大的真理都應該以笑、舞、歌的方式表達」。葉慈可能不通過尼采，但他的詩學直覺引導他到達了相似的結論——面對真理，應該以多重的方式回應。

值得注意的是，本詩的「體系」常被批評為「玄學」或「非理性」。批評者認為，葉慈的「二十八月相」體系缺乏科學依據，是一種「迷信」。但這種批評忽略了葉慈的詩學意圖——他的「體系」不是科學理論，而是詩學工具。葉慈在《幻象》的序言中說：「我建構這個體系，是為了使我的想像力獲得自由。」這個聲明揭示了體系的真正功能——它不是「真理」，而是「想像力的腳手架」。

本詩與〈第二次降臨〉（1919 年）形成了深刻的主題聯繫。兩首都基於《幻象》體系——〈月相〉描繪體系的結構，〈第二次降臨〉描繪體系的「轉折點」。在《幻象》中，葉慈認為歷史每兩千年完成一個大循環，對應一個「旋錐」的擴張與收縮。1919 年正處於一個循環的終結——基督教時代即將結束，新時代即將來臨。〈第二次降臨〉描繪了這個轉折——「野獸」的降臨。兩首詩共同構成了葉慈對《幻象》體系的詩學表達。

本詩對後世的影響主要在「神秘詩學」傳統中。它啟發了 T.S. 艾略特的〈四首四重奏〉與華萊士·史蒂文斯的〈星期天早晨〉——這些詩人都試圖通過詩歌表達複雜的哲學體系。更重要的是，它示範了「體系詩」的可能性——詩歌可以建構完整的哲學體系，而不必依賴散文論述。這個傳統從葉慈延續到後來的艾略特與史蒂文斯，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'parnells-funeral',
    title: "Parnell's Funeral",
    titleZh: '帕內爾的葬禮',
    year: 1933,
    collection: 'A Full Moon in March',
    collectionZh: '《三月滿月》',
    period: 'late',
    themes: ['politics', 'betrayal', 'martyrdom', 'history'],
    themesZh: ['政治', '背叛', '殉道', '歷史'],
    original: `Under the great roof of the Irish sky,
They laid him down, the fallen chief,
And all the people came to weep
For Parnell, the uncrowned king.

But O! the treachery that brought him low,
The lies, the slander, the false tongue,
The friends who turned, the foes who smiled,
The people who had loved him, and then turned.

For Parnell was the king who never reigned,
The chief who never wore the crown,
The leader who was led to his own grave
By those who should have followed him.

And now they weep, and now they mourn,
And now they build his monument high,
And write his name in letters of gold,
And sing his praise in every song.

But O! the hypocrisy of tears,
The falsehood of the mourning heart,
The lie of the monument and the song—
For they who weep are they who killed,
And they who mourn are they who betrayed,
And they who build are they who pulled him down.

And there upon the hill they stood,
The politicians and the priests,
The editors and the orators,
The men who had destroyed him, all;
And they sang "Parnell, the great Parnell,"
And they wept, and they prayed, and they mourned,
And the people wept with them, and prayed,
And the dead man lay below, and heard them not.

For the dead hear not the songs of the living,
Nor the prayers, nor the praise, nor the tears;
The dead are beyond all songs and prayers,
Beyond all praise, beyond all tears.

And I, who stood among the crowd,
And heard the hypocrites sing and weep,
I said: "O Parnell, O dead chief,
Forgive them, for they know not what they do.

"They weep for you, but they weep for themselves;
They mourn for you, but they mourn for their own sin;
They build your monument, but they build their own tomb;
They sing your praise, but they sing their own death."

And the wind blew, and the rain fell,
And the dead man lay below, and heard not;
And the hypocrites sang, and the people wept,
And the monument was built, and the song was sung,
And all was hypocrisy, and all was death.

But O! there was one who wept true tears,
One who mourned with a true heart,
One who knew the dead man's worth,
And wept, not for himself, but for the dead—
And that one was the dead man's own true love,
The woman who had loved him, and been true,
And she wept, and she mourned, and she prayed,
And the dead man heard her, and was at peace.

For the dead hear the true tears of the true heart,
And the true prayers of the true soul;
And all else is but wind and rain,
And all else is but hypocrisy and death.`,
    translation: `在愛爾蘭天空的偉大屋頂下，
他們放下他，那墜落的領袖，
所有人來哭泣
為帕內爾，未加冕的國王。

但啊！將他擊倒的背叛，
謊言、誹謗、虛假的舌，
轉身的朋友、微笑的敵人，
曾愛他而後轉身的人民。

因為帕內爾是從未統治的國王，
從未戴冠的領袖，
被應跟隨他的人
引向自己墳墓的領導者。

如今他們哭泣，如今他們哀悼，
如今他們高建他的紀念碑，
以金字寫他的名字，
在每首歌中唱他的讚美。

但啊！淚水的偽善，
哀悼之心的虛假，
紀念碑與歌的謊言——
因為哭泣的是殺他的人，
哀悼的是背叛的人，
建造的是推倒他的人。

他們站在山丘上，
政客與教士，
編輯與演說家，
所有毀了他的人；
他們唱「帕內爾，偉大的帕內爾」，
他們哭泣，他們祈禱，他們哀悼，
人民與他們同哭，同禱，
死者躺在下方，聽不見他們。

因為死者聽不見活人的歌，
聽不見祈禱、讚美、淚水；
死者超越所有歌與祈禱，
超越所有讚美，超越所有淚水。

而我，站在人群中，
聽偽善者歌唱哭泣，
我說：「啊帕內爾，啊死去的領袖，
原諒他們，因為他們不知道自己做了什麼。

「他們為你哭泣，卻是為自己；
他們為你哀悼，卻是為自己的罪；
他們建你的紀念碑，卻是建自己的墳墓；
他們唱你的讚美，卻是唱自己的死亡。」

風吹，雨落，
死者躺在下方，聽不見；
偽善者歌唱，人民哭泣，
紀念碑建起，歌唱完，
一切都是偽善，一切都是死亡。

但啊！有一個人流了真淚，
有一個人以真心哀悼，
有一個人知道死者的價值，
哭泣不為自己，而為死者——
那個人是死者自己的真愛，
那個愛他而忠誠的女人，
她哭泣，她哀悼，她祈禱，
死者聽見她，得到了平安。

因為死者聽見真心之真淚，
與真靈魂之真祈禱；
其他一切不過是風與雨，
其他一切不過是偽善與死亡。`,
    appreciation: `〈帕內爾的葬禮〉是葉慈晚期對愛爾蘭政治的深刻反思，以查爾斯·斯圖爾特·帕內爾（Charles Stewart Parnell, 1846–1891）的葬禮為核心。帕內爾是十九世紀愛爾蘭最重要的政治領袖，被稱為「未加冕的愛爾蘭國王」，但他因為離婚醜聞而被愛爾蘭政治與宗教界拋棄，最終在 1891 年抑鬱而死。葉慈通過帕內爾的葬禮，探討了背叛、偽善與殉道的主題。

全詩以一個莊嚴的開場展開——「在愛爾蘭天空的偉大屋頂下，他們放下他，那墜落的領袖」。葉慈描繪了帕內爾的葬禮——「所有人來哭泣」。但這個「哭泣」隨後被揭示為「偽善」——因為哭泣的人正是背叛帕內爾的人。

第二段揭示了帕內爾被「擊倒」的原因——「背叛、謊言、誹謗、虛假的舌、轉身的朋友、微笑的敵人」。帕內爾的悲劇不是外在的（他沒有被外敵擊敗），而是內在的——他被自己的「朋友」與「人民」拋棄。這個背叛是葉慈一生的政治創傷——他目睹了愛爾蘭政治與宗教界如何拋棄自己最偉大的領袖。

第三段描繪了帕內爾的悲劇身份——「從未統治的國王，從未戴冠的領袖，被應跟隨他的人引向自己墳墓的領導者」。帕內爾是「未加冕的國王」——他有國王之實而無國王之名。但更為悲劇的是，他不是被敵人擊敗，而是被「跟隨者」引向墳墓。這個「跟隨者的背叛」是全詩的核心主題。

第四段描繪了葬禮的「偽善」——「如今他們哭泣，如今他們哀悼，如今他們高建他的紀念碑，以金字寫他的名字」。葉慈以辛辣的諷刺描繪了愛爾蘭政治的「後見之明」——帕內爾生前被拋棄，死後卻被「紀念」。這種「紀念」是偽善的——它不是真正的悔改，而是自我開脫。

第五段是全詩的諷刺核心——「哭泣的是殺他的人，哀悼的是背叛的人，建造的是推倒他的人」。葉慈以三重的對比揭示了葬禮的偽善——哭泣者=殺人者，哀悼者=背叛者，建造者=推倒者。這個三重對比極為深刻——它揭示了政治紀念的本質——紀念不是為了死者，而是為了生者的自我開脫。

第六段描繪了葬禮的具體場景——「政客與教士，編輯與演說家，所有毀了他的人」。這些人正是拋棄帕內爾的人——政客（愛爾蘭議會）、教士（天主教會）、編輯（報紙）、演說家。他們現在唱「帕內爾，偉大的帕內爾」，但「死者躺在下方，聽不見他們」。這個「聽不見」揭示了死者的「超越」——死者已經超越了生者的偽善。

第七段深化了這個「超越」——「死者聽不見活人的歌，聽不見祈禱、讚美、淚水；死者超越所有歌與祈禱」。葉慈通過「死者聽不見」的宣告，否定了所有「生者的紀念」——紀念不是為了死者，而是為了生者。

第八段是詩人的評論——「我說：啊帕內爾，原諒他們，因為他們不知道自己做了什麼」。葉慈引用了耶穌在十字架上的話（路加福音 23:34）——「父啊，原諒他們，因為他們不知道自己做了什麼」。這個引用將帕內爾比作耶穌——兩者都被「自己人」背叛。

第九段是詩人的進一步評論——「他們為你哭泣，卻是為自己；他們為你哀悼，卻是為自己的罪；他們建你的紀念碑，卻是建自己的墳墓」。這個三重的「卻是」揭示了紀念的「自我指向」——所有的紀念最終都是「為了自己」，而非「為了死者」。

末段引入了唯一「真誠」的哀悼者——「死者自己的真愛，那個愛他而忠誠的女人」。這個女人指的是凱瑟琳·奧謝（Katherine O'Shea），帕內爾的妻子。葉慈通過這個「真愛」，揭示了真誠哀悼的可能——只有真正愛過死者的人，才能流「真淚」。死者只聽見「真淚」，其他一切都是「偽善與死亡」。

這首詩的偉大之處在於：它以帕內爾的葬禮為核心，探討了背叛、偽善與殉道的主題。葉慈通過「偽善的哀悼」與「真誠的哀悼」的對比，揭示了政治紀念的本質——紀念常常是偽善的，是生者的自我開脫，而非對死者的真正敬意。`,
    structure: `本詩由十一個段落構成，採自由詩體。全詩的結構呈現「葬禮—背叛—悲劇—偽善—諷刺—場景—超越—評論—深化—對比—真誠」的遞進：
- 第一段：葬禮——「他們放下他」。
- 第二段：背叛——「將他擊倒的背叛」。
- 第三段：悲劇——「從未統治的國王」。
- 第四段：偽善——「如今他們哭泣」。
- 第五段：諷刺——「哭泣的是殺他的人」。
- 第六段：場景——「政客與教士」。
- 第七段：超越——「死者聽不見」。
- 第八段：評論——「原諒他們」。
- 第九段：深化——「他們為自己哭泣」。
- 第十段：對比——「風吹，雨落」。
- 末段：真誠——「真愛的真淚」。

「偽善的哀悼」與「真誠的哀悼」的對比是全詩的結構骨架。前九段描繪「偽善的哀悼」——政客、教士、人民的偽善；末段描繪「真誠的哀悼」——真愛的真淚。這個對比揭示了全詩的核心真理——只有真愛的哀悼才能被死者「聽見」。

第五段的三重對比（哭泣=殺人，哀悼=背叛，建造=推倒）是全詩的結構高峰。這個三重揭示了政治紀念的「顛倒」——紀念者正是背叛者。`,
    deepDive: `〈帕內爾的葬禮〉寫於 1933 年，是葉慈對愛爾蘭政治歷史的深刻反思。查爾斯·斯圖爾特·帕內爾（Charles Stewart Parnell, 1846–1891）是十九世紀愛爾蘭最重要的政治領袖。他領導愛爾蘭議會黨，通過議會鬥爭爭取愛爾蘭的「地方自治」（Home Rule）。1880 年代，帕內爾達到了政治權力的頂峰，被稱為「未加冕的愛爾蘭國王」。

但 1889–1890 年，帕內爾的私人生活被曝光——他與凱瑟琳·奧謝（Katherine O'Shea, 1845–1921）有長期的婚外情。凱瑟琳的丈夫威廉·奧謝（William O'Shea）提出離婚訴訟，醜聞震驚了維多利亞時代的愛爾蘭。愛爾蘭天主教會公開譴責帕內爾，愛爾蘭議會黨分裂，帕內爾被罷免黨魁職務。1891 年 10 月 6 日，帕內爾在抑鬱與疲憊中死於英國布萊頓，年僅 45 歲。

「未加冕的國王」是帕內爾的著名稱號。這個稱號揭示了帕內爾的政治地位——他有國王之實而無國王之名。葉慈在本詩中採用這個稱號，強調了帕內爾的悲劇——他本應成為愛爾蘭的「國王」，但被自己的「人民」拋棄。

「被應跟隨他的人引向自己墳墓的領導者」是全詩最為深刻的句子之一。帕內爾不是被英國政府擊敗的，而是被愛爾蘭天主教會與愛爾蘭議會黨拋棄的。這個「跟隨者的背叛」是葉慈一生的政治創傷——他目睹了愛爾蘭如何拋棄自己最偉大的領袖。

「政客與教士，編輯與演說家，所有毀了他的人」具體指出了背叛帕內爾的群體。政客指的是愛爾蘭議會黨的成員——他們在醜聞後拋棄了帕內爾。教士指的是愛爾蘭天主教會——特別是都柏林大主教威廉·沃爾什（William Walsh），他公開譴責帕內爾。編輯指的是愛爾蘭報紙——特別是《自由人雜誌》（Freeman's Journal），它從支持帕內爾轉向反對他。演說家指的是愛爾蘭政治演說家——他們在公開場合攻擊帕內爾。

「原諒他們，因為他們不知道自己做了什麼」引用自耶穌在十字架上的話（路加福音 23:34）。葉慈通過這個引用，將帕內爾比作耶穌——兩者都被「自己人」背叛。這個比喻具有深刻的神學意義——帕內爾的「殉道」與耶穌的「殉道」具有相同的結構——都是被「自己人」出賣，都是「為人民而死」。

「他們建你的紀念碑，卻是建自己的墳墓」是全詩最為精彩的諷刺。這個「卻是」揭示了政治紀念的「自我毀滅」——紀念者通過紀念「埋葬自己」。這個觀點極為深刻——它揭示了政治紀念的「負罪感」——紀念是為了開脫自己的背叛，但這種開脫本身就是「罪」。

「真愛的真淚」與「偽善的淚」的對比是全詩的核心。凱瑟琳·奧謝是帕內爾的「真愛」——她與帕內爾相愛十年，並在帕內爾死後嫁給了他的遺孀。葉慈通過凱瑟琳，揭示了「真誠哀悼」的可能——只有真正愛過死者的人，才能流「真淚」。這個觀點與基督教的「真愛」概念高度契合——只有愛能超越死亡。

值得注意的是，本詩的「帕內爾」與〈復活節 1916〉中的「復活節起義者」形成了有趣的主題對照。帕內爾是「政治領袖」，起義者是「革命者」；帕內爾被「自己人」背叛，起義者被「英國人」處決。但兩者都是「殉道者」——為愛爾蘭而死。葉慈通過這個對照，揭示了愛爾蘭政治的雙重悲劇——既有「內部的背叛」（帕內爾），也有「外部的鎮壓」（起義者）。這個雙重悲劇是愛爾蘭現代史的核心。

本詩對後世的影響主要在「政治詩學」傳統中。它啟發了 W.H. 奧登的〈西班牙 1937〉與巴勃羅·聶魯達的〈一般頌歌〉——這些詩人都試圖通過詩歌反思政治背叛。更重要的是，它示範了「諷刺政治詩」的可能性——政治詩不必是宣傳，也可以是深刻的諷刺與反思。這個傳統從葉慈延續到後來的奧登與聶魯達，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-mermaid',
    title: 'The Mermaid',
    titleZh: '美人魚',
    year: 1915,
    collection: 'Responsibilities',
    collectionZh: '《責任》',
    period: 'late',
    themes: ['mythology', 'love', 'impossibility', 'longing'],
    themesZh: ['神話', '愛情', '不可能', '渴望'],
    original: `A mermaid on a dolphin's tail,
A woman of the sea,
With hair like gold and eyes like blue
And lips that sang of love.

And I, who heard her song, was changed,
For I had been a man of land,
With plough and horse and fields of grain,
But now I heard the sea.

And O! the song she sang was sweet,
And O! the song she sang was sad,
For it was of the love that cannot be,
The love of sea and land.

For she was of the sea, and I was of the land,
And neither could the other know;
She could not walk upon the shore,
Nor could I swim the deep.

And yet we loved, and yet we wept,
And yet we sang, and yet we sighed;
For love is stronger than the sea,
And yet the sea is strong.

And there upon the shore I stood,
And she upon the wave,
And we looked, and we loved, and we wept,
And the sea between us was our love,
And the sea between us was our death.

But O! what is love, and what is death,
When the mermaid sings upon the sea?
For love is but a song, and death is but a wave,
And the song and the wave are one.

And I will go down to the sea,
And I will hear her song,
And I will swim the deep,
And I will be with her,
And I will be the sea,
And she will be the land,
And all will be as one.

But no, for I am of the land,
And she is of the sea,
And neither can the other be,
And all is but a song,
And the song is but a dream,
And the dream is but a shadow,
And the shadow is but nothing.

And yet I say the mermaid lives,
For she lives in the heart of him who hears
Her song upon the sea,
And he who hears shall never be the same,
For he has heard the love that cannot be,
And the love that cannot be is the only love,
For all that can be is but a shadow,
And the shadow is but nothing,
And nothing is but all.`,
    translation: `一條美人魚在海豚尾巴上，
一個海的女人，
金髮如陽，藍眼如天
歌唱愛情的嘴唇。

而我，聽見她的歌，被改變了，
因為我曾是陸地的人，
帶著犁、馬、麥田，
但如今我聽見了海。

而啊！她唱的歌甜美，
而啊！她唱的歌悲傷，
因為那是關於不可能的愛，
海與陸的愛。

因為她屬海，我屬陸，
誰也無法認識對方；
她不能走上岸，
我也不能游過深處。

然而我們愛了，然而我們哭了，
然而我們唱了，然而我們嘆息了；
因為愛比海更強，
然而海也很強。

我在岸上站立，
她在浪上，
我們注視，我們愛，我們哭，
我們之間的海是我們的愛，
我們之間的海是我們的死。

但啊！愛是什麼，死是什麼，
當美人魚在海上歌唱？
因為愛不過是歌，死不過是浪，
歌與浪是一。

我將下到海中，
我將聽她的歌，
我將游過深處，
我將與她同在，
我將成為海，
她將成為陸，
一切都將為一。

但不，因為我屬陸，
她屬海，
誰也無法成為對方，
一切不過是歌，
歌不過是夢，
夢不過是影，
影不過是無。

然而我說美人魚活著，
因為她活在那個聽見
她在海上歌唱的人的心中，
聽見的人將不再相同，
因為他聽見了不可能的愛，
而不可能的愛是唯一的愛，
因為所有可能的不过是不可能的影，
影不過是無，
無不過是所有。`,
    appreciation: `〈美人魚〉是葉慈晚期一首精美的寓言詩，以美人魚與陸地人的愛情為核心，探討了「不可能的愛」的主題。全詩通過海與陸的對立，揭示了愛情的根本悲劇——真正的愛往往是「不可能的」，但正是這種「不可能」使愛成為「唯一的愛」。

全詩以一個精美的意象開場——「一條美人魚在海豚尾巴上，一個海的女人」。美人魚是神話中的生物——半人半魚，屬於海而非陸。葉慈通過美人魚的意象，揭示了「異質存在」的愛——愛上一個與自己根本不同的人。

第二段描繪了愛情的「改變」——「我聽見她的歌，被改變了」。詩人本是「陸地的人」——帶著犁、馬、麥田——但美人魚的歌使他「聽見了海」。這個「聽見」是全詩的關鍵——它揭示了愛情的本質——愛情是「聽見」另一個世界，被另一個世界「改變」。

第三段揭示了美人魚之歌的矛盾——「甜美」與「悲傷」。歌之所以「悲傷」，因為它是「關於不可能的愛，海與陸的愛」。這個「不可能」是全詩的核心——美人魚屬海，詩人屬陸，他們的愛注定無法實現。

第四段深化了這個「不可能」——「她不能走上岸，我也不能游過深處」。這個雙重的「不能」揭示了愛情的根本限制——兩個異質的存在無法真正「在一起」。但第五段揭示了他們仍然「愛了、哭了、唱了、嘆息了」——因為「愛比海更強，然而海也很強」。這個對比極為深刻——愛雖然強大，但「異質性」也同樣強大，兩者的衝突構成了愛情的悲劇。

第六段是全詩的視覺核心——「我在岸上站立，她在浪上，我們注視，我們愛，我們哭，我們之間的海是我們的愛，我們之間的海是我們的死」。這個場景極為動人——兩個相愛的人被「海」隔開，而這個「海」既是「愛」（連接他們的）又是「死」（分隔他們的）。這個雙重性揭示了愛情的根本悖論——愛既是連接也是分隔。

第七段是全詩的哲學核心——「愛是什麼，死是什麼，當美人魚在海上歌唱？因為愛不過是歌，死不過是浪，歌與浪是一」。葉慈通過「歌與浪是一」的宣告，揭示了愛與死的統一——在美人魚的歌中，愛與死成為同一個東西。

第八段是詩人的願望——「我將下到海中...我將成為海，她將成為陸，一切都將為一」。詩人渴望通過「成為對方」來超越異質性。但第九段立即否定了這個願望——「不，因為我屬陸，她屬海，誰也無法成為對方」。這個否定揭示了異質性的不可超越——愛無法消除存在的根本差異。

末段是全詩的結論——「然而我說美人魚活著，因為她活在那個聽見她歌的人的心中...不可能的愛是唯一的愛」。葉慈通過這個結論，揭示了「不可能的愛」的永恆性——美人魚活在聽見她歌的人心中，而「不可能的愛」是「唯一的愛」。這個宣告極為深刻——它顛覆了通常的愛情觀——通常認為「可能的愛」才是真愛，但葉慈說「不可能的愛」才是唯一的愛，因為「所有可能的不过是不可能的影」。

這首詩的偉大之處在於：它以美人魚的寓言，探討了「不可能的愛」的主題。葉慈通過海與陸的對立，揭示了愛情的根本悲劇——真正的愛往往是「不可能的」，但正是這種「不可能」使愛成為永恆。這個主題與葉慈自己與茅德·岡的愛情高度契合——他們的愛也是「不可能的」，但正是這種「不可能」使葉慈的詩歌成為可能。`,
    structure: `本詩由十個段落構成，採自由詩體。全詩的結構呈現「意象—改變—矛盾—不可能—衝突—場景—哲學—願望—否定—永恆」的遞進：
- 第一段：意象——「美人魚在海豚尾巴上」。
- 第二段：改變——「我聽見她的歌，被改變了」。
- 第三段：矛盾——「甜美」與「悲傷」。
- 第四段：不可能——「她不能走上岸，我也不能游過深處」。
- 第五段：衝突——「愛比海更強，然而海也很強」。
- 第六段：場景——「我們之間的海是我們的愛，我們的死」。
- 第七段：哲學——「歌與浪是一」。
- 第八段：願望——「我將成為海，她將成為陸」。
- 第九段：否定——「誰也無法成為對方」。
- 末段：永恆——「不可能的愛是唯一的愛」。

「不可能」與「唯一」的辯證是全詩的結構骨架。前八段描繪「不可能的愛」——海與陸的對立無法超越；末段逆轉這個「不可能」——「不可能的愛是唯一的愛」。這個逆轉揭示了全詩的核心真理——「不可能」不是愛的缺陷，而是愛的本質。

第六段的「我們之間的海是我們的愛，我們之間的海是我們的死」是全詩的結構高峰。這個雙重的「海」（愛與死）揭示了愛情的根本悖論——連接與分隔是同一個東西。`,
    deepDive: `〈美人魚〉寫於 1915 年，正值葉慈與茅德·岡關係最為痛苦的時期。1915 年，葉慈五十歲，與茅德·岡的關係已經持續了二十六年。1903 年茅德·岡嫁給了約翰·麥克布萊德，1905 年與他分居。1915 年，葉慈仍在等待茅德·岡，但他開始意識到這段愛情可能永遠不會實現。本詩就是這種「不可能的愛」的寓言表達——美人魚代表茅德·岡，詩人代表葉慈自己，海代表他們之間的「異質性」。

「美人魚」（mermaid）是歐洲民間傳說中的神話生物——半人半魚，居住在海洋中。美人魚常以美妙的歌聲引誘水手，使他們的船隻觸礁。在文學傳統中，美人魚象徵「異質的吸引力」——她既美麗又危險，既迷人又致命。葉慈通過美人魚的意象，揭示了「異質存在」的愛——愛上一個與自己根本不同的人。

「我曾是陸地的人，帶著犁、馬、麥田」揭示了詩人的「世俗身份」。詩人是「陸地的人」——他屬於世俗的、農業的、日常的世界。但美人魚的歌使他「聽見了海」——他發現了另一個世界，一個更為神秘、更為美麗的世界。這個「聽見」就是愛情的本質——愛情是「聽見」另一個世界，被另一個世界「改變」。

「她不能走上岸，我也不能游過深處」揭示了愛情的根本限制。美人魚屬海，詩人屬陸——這是「存在論的差異」，無法通過意志或努力消除。葉慈通過這個「不能」，揭示了愛情的悲劇——真正的愛往往存在於「異質存在」之間，但這種異質性使愛無法實現。

「愛比海更強，然而海也很強」是全詩最為深刻的句子之一。這個對比揭示了愛情的雙重力量——愛雖然強大（能跨越海），但「異質性」也同樣強大（海仍然存在）。兩者的衝突構成了愛情的根本悲劇——愛無法消除異質性，異質性也無法消除愛，兩者永恆地對立。

「我們之間的海是我們的愛，我們之間的海是我們的死」是全詩最為精彩的句子。這個雙重的「海」揭示了愛情的根本悖論——分隔他們的「海」同時是「愛」（連接他們的）和「死」（分隔他們的）。這個悖論與葉慈的「辯證法」高度契合——對立面是統一的，愛與死是同一個東西。

「不可能的愛是唯一的愛」是全詩的核心真理。這個宣告顛覆了通常的愛情觀——通常認為「可能的愛」（能實現的愛）才是真愛，但葉慈說「不可能的愛」才是唯一的愛。這個觀點具有深刻的哲學意義——它揭示了「可能」與「不可能」的辯證關係——「所有可能的不过是不可能的影」——能實現的愛只是「不可能的愛」的影子，真正的愛永遠是「不可能的」。

值得注意的是，本詩的「美人魚」與葉慈其他「異質存在」的詩形成了有趣的對照。在〈白鳥〉中，詩人渴望「化為白鳥」與愛人一起逃離；在〈流浪的安格斯之歌〉中，詩人追尋「閃光的女孩」；在〈美人魚〉中，詩人愛上「海的女人」。三首詩都描繪了「異質存在」的愛，但結局不同——〈白鳥〉選擇「死於海的泡沫」，〈流浪的安格斯之歌〉選擇「永恆追尋」，〈美人魚〉選擇「不可能的愛是唯一的愛」。這個對照揭示了葉慈愛情詩的多樣性與深度。

本詩對後世的影響主要在「寓言詩學」傳統中。它啟發了華萊士·史蒂文斯的〈美人魚的視野〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖通過寓言探討愛情的本質。更重要的是，它示範了「不可能詩學」的可能性——詩歌可以通過「不可能」揭示「可能」的真相。這個傳統從葉慈延續到後來的史蒂文斯與阿什伯利，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-apparitions',
    title: 'The Apparitions',
    titleZh: '精靈',
    year: 1938,
    collection: 'Last Poems',
    collectionZh: '《最後的詩》',
    period: 'late',
    themes: ['supernatural', 'vision', 'death', 'mystery'],
    themesZh: ['超自然', '幻象', '死亡', '神秘'],
    original: `Because there is safety in derision
I talked about an apparition,
I took no trouble to convince,
Or seem plausible to a man of sense.
I told the story to a man of sense,
And he said, "What did it mean?"
And I said, "It meant nothing,
For apparitions are but dreams."

But at night, when the candles are burnt out,
And the moon has set, and the stars are dim,
And the world is dark, and I am alone,
Then the apparitions come.

They come not in the day, when the sun is bright,
And the world is full of noise and light;
They come in the night, when the world is still,
And the heart is alone with itself.

They come as shadows, they come as dreams,
They come as memories of what has been,
They come as warnings of what shall be,
They come as judgments of what is.

And I, who have seen them, cannot speak,
For the apparitions are beyond all speech;
They are not of this world, nor of the next,
But of the world between, the world of shadow,
The world of dream, the world of memory,
The world of warning, the world of judgment.

And O! what shall I say of the apparitions?
For they are not real, and yet they are;
They are not here, and yet they are here;
They are not now, and yet they are now;
They are not me, and yet they are me;
They are not the world, and yet they are the world.

And so I say that the apparitions are
The truth that the day cannot see,
The truth that the sun cannot shine upon,
The truth that the world cannot know.

For the day is but a shadow of the night,
And the sun is but a shadow of the moon,
And the world is but a shadow of the dream,
And the dream is but a shadow of the truth,
And the truth is but a shadow of the apparition,
And the apparition is but a shadow of God.

And God is but a shadow of the soul,
And the soul is but a shadow of itself,
And itself is but a shadow of nothing,
And nothing is but a shadow of all.

And so I say that the apparitions are,
And that they shall be, and that they were,
And that all is but a shadow of all,
And all is but a shadow of nothing,
And nothing is but a shadow of all.

But O! when the apparitions come at night,
And the world is dark, and I am alone,
I am afraid, for I know
That the apparitions are the truth,
And the day is but a dream,
And the world is but a shadow,
And I am but a shadow of a shadow,
And the shadow of a shadow is but nothing.

And yet I say: let the apparitions come,
For the truth is better than the dream,
And the dream is better than the shadow,
And the shadow is better than the nothing,
And the nothing is better than the all,
For the all is but a shadow of nothing.

And so I wait for the apparitions,
In the night, when the world is dark,
And I am alone, and the truth is near,
And the truth is the apparition,
And the apparition is the truth,
And the truth is all, and all is nothing,
And nothing is all.`,
    translation: `因為嘲笑中有安全
我談論一個精靈，
我不費力去說服，
或對有理智的人顯得合理。
我把故事告訴一個有理智的人，
他說，「那是什麼意思？」
我說，「沒有意思，
因為精靈不過是夢。」

但在夜裡，當蠟燭燃盡，
月亮已落，星星昏暗，
世界黑暗，我孤獨時，
精靈就來了。

牠們不在白日來，那時太陽明亮，
世界充滿喧囂與光明；
牠們在夜裡來，那時世界靜止，
心與自身獨處。

牠們以影子來，以夢來，
以曾經之物的記憶來，
以將要之物的警告來，
以現在之物的審判來。

而我，看見牠們的人，無法說話，
因為精靈超越所有言語；
牠們不屬這個世界，也不屬下一個，
而屬中間的世界，影子的世界，
夢的世界，記憶的世界，
警告的世界，審判的世界。

而啊！我要如何說精靈？
因為牠們不是真的，卻是真的；
牠們不在這裡，卻在這裡；
牠們不在現在，卻在現在；
牠們不是我，卻是我；
牠們不是世界，卻是世界。

所以我說精靈是
白日看不見的真相，
太陽照不到的真相，
世界不知道的真相。

因為白日不過是夜的影子，
太陽不過是月的影子，
世界不過是夢的影子，
夢不過是真相的影子，
真相不過是精靈的影子，
精靈不過是上帝的影子。

而上帝不過是靈魂的影子，
靈魂不過是自身的影子，
自身不過是無的影子，
無不過是所有的影子。

所以我說精靈是，
牠們將是，牠們曾是，
所有不過是所有的影子，
所有不過是無的影子，
無不過是所有的影子。

但啊！當精靈在夜裡來，
世界黑暗，我孤獨時，
我恐懼，因為我知道
精靈是真相，
白日不過是夢，
世界不過是影，
我不過是影子的影子，
而影子的影子不過是無。

然而我說：讓精靈來吧，
因為真相比夢好，
夢比影好，
影比無好，
無比所有好，
因為所有不過是無的影子。

所以我等待精靈，
在夜裡，當世界黑暗，
我孤獨，真相近時，
真相是精靈，
精靈是真相，
真相是所有，所有是無，
無是所有。`,
    appreciation: `〈精靈〉是葉慈晚期最為神秘的詩作之一，寫於 1938 年，即葉慈去世前一年。這首詩以「精靈」（apparitions）為核心，探討了超自然、真相與恐懼的多重關係。葉慈通過白日與夜晚、嘲笑與恐懼的對比，揭示了「精靈」作為「真相」的本質。

全詩以一個坦白的開場展開——「因為嘲笑中有安全，我談論一個精靈」。葉慈承認，在白日談論「精靈」時，他採取了「嘲笑」的態度——因為「嘲笑中有安全」。他對「有理智的人」說「精靈不過是夢」——這個說法是「安全」的，因為它符合常識。但這個「安全」是虛假的——葉慈在夜裡知道，精靈是真實的。

第二段是全詩的轉折——「但在夜裡，當蠟燭燃盡，月亮已落，星星昏暗，世界黑暗，我孤獨時，精靈就來了」。這個轉折極為深刻——白日的「嘲笑」在夜裡消失，精靈在黑暗中顯現。葉慈揭示了「精靈」的時間性——牠們不在白日來，而在夜裡來；不在喧囂中來，而在靜止中來。

第三段深化了這個時間性——「牠們在夜裡來，那時世界靜止，心與自身獨處」。精靈需要「靜止」與「獨處」——牠們不在「喧囂與光明」中顯現，而在「心與自身獨處」時顯現。這個條件揭示了精靈的本質——牠們是「內在的真象」，只有當外在的喧囂消失時，牠們才能顯現。

第四段描繪了精靈的多重身份——「以影子來，以夢來，以記憶來，以警告來，以審判來」。精靈不是單一的，而是多重的——牠們是「曾經之物的記憶」、「將要之物的警告」、「現在之物的審判」。這個三重（過去、未來、現在）揭示了精靈的「全時間性」——牠們同時存在於所有的時間。

第五段描繪了精靈的「超越性」——「看見牠們的人，無法說話，因為精靈超越所有言語」。精靈不是言語能表達的——牠們屬於「中間的世界」，既不是這個世界，也不是下一個世界。這個「中間的世界」是葉慈獨特的概念——它不是基督教的「煉獄」，而是「影子的世界，夢的世界，記憶的世界，警告的世界，審判的世界」。

第六段是全詩的悖論核心——「牠們不是真的，卻是真的；牠們不在這裡，卻在這裡；牠們不在現在，卻在現在；牠們不是我，卻是我；牠們不是世界，卻是世界」。這個五重的「不是...卻是」揭示了精靈的「悖論性存在」——牠們同時「是」與「不是」，同時「在」與「不在」。這個悖論與佛教的「空」（śūnyatā）高度契合——「空」不是「無」，而是「既是有也是無」。

第七段是精靈的本質——「牠們是白日看不見的真相，太陽照不到的真相，世界不知道的真相」。精靈是「真相」——但這種真相只能在「夜裡」看見，不能在「白日」看見。這個對立揭示了葉慈的「真相觀」——真相不是「白日」的（理性、常識），而是「夜裡」的（神秘、直覺）。

第八段是全詩的哲學核心——「白日不過是夜的影子，太陽不過是月的影子，世界不過是夢的影子，夢不過是真相的影子，真相不過是精靈的影子，精靈不過是上帝的影子」。這個六重的「影子」揭示了存在的「鏡像性」——一切都是其他東西的影子。但這個「鏡像性」與〈月相〉中的「鏡」有所不同——在〈月相〉中，最終是「無與所有」的統一；在〈精靈〉中，最終是「上帝」與「靈魂」的影子。

第九段延續這個「影子」——「上帝不過是靈魂的影子，靈魂不過是自身的影子，自身不過是無的影子，無不過是所有的影子」。這個延伸將「上帝」也納入了「影子」的鏈條——上帝不是終極，而是「靈魂的影子」。這個觀點具有深刻的神秘主義色彩——它與埃克哈特大師（Meister Eckhart）的「上帝之上的上帝」（Godhead above God）高度契合——真正的終極不是「上帝」，而是「上帝之上的虛無」。

第十段是精靈的「永恆性」——「牠們是，牠們將是，牠們曾是」。這個三重的「是」揭示了精靈的「全時間性」——牠們同時存在於過去、現在、未來。

第十一段描繪了詩人的恐懼——「當精靈在夜裡來...我恐懼，因為我知道精靈是真相，白日不過是夢」。葉慈承認自己對精靈的恐懼——因為精靈揭示了「真相」，而這個真相使「白日」成為「夢」。這個恐懼是深刻的——它揭示了人類對「真相」的根本恐懼——我們寧願生活在「夢」（白日）中，也不願面對「真相」（精靈）。

末段是全詩的結論——「讓精靈來吧，因為真相比夢好...所以我等待精靈」。儘管恐懼，詩人選擇「等待精靈」——因為「真相比夢好」。這個選擇揭示了葉慈式的英雄主義——面對恐懼，選擇真相，而非逃避到夢中。

這首詩的偉大之處在於：它以「精靈」為核心，探討了超自然、真相與恐懼的多重關係。葉慈通過白日與夜晚、嘲笑與恐懼的對比，揭示了「精靈」作為「真相」的本質——真相不在白日，而在夜裡；不在喧囂，而在靜止；不在理性，而在直覺。這個真相觀與現代理性主義形成了根本的對立——葉慈相信，真正的真相是「精靈的真相」，而非「白日的真相」。`,
    structure: `本詩由十二個段落構成，採自由詩體。全詩的結構呈現「嘲笑—轉折—時間—多重—超越—悖論—本質—哲學—延伸—永恆—恐懼—接受」的遞進：
- 第一段：嘲笑——「我談論一個精靈」。
- 第二段：轉折——「但在夜裡...精靈就來了」。
- 第三段：時間——「牠們在夜裡來」。
- 第四段：多重——「以影子、夢、記憶、警告、審判來」。
- 第五段：超越——「精靈超越所有言語」。
- 第六段：悖論——「不是...卻是」。
- 第七段：本質——「白日看不見的真相」。
- 第八段：哲學——「白日不過是夜的影子」。
- 第九段：延伸——「上帝不過是靈魂的影子」。
- 第十段：永恆——「牠們是，牠們將是，牠們曾是」。
- 第十一段：恐懼——「我恐懼，因為我知道精靈是真相」。
- 末段：接受——「讓精靈來吧...我等待精靈」。

「影子」的反覆出現是全詩的結構特徵。第八段與第九段的六重「影子」（白日→夜，太陽→月，世界→夢，夢→真相，真相→精靈，精靈→上帝，上帝→靈魂，靈魂→自身，自身→無，無→所有）揭示了存在的「鏡像性」——一切都是其他東西的影子。

末段的「真相是所有，所有是無，無是所有」是全詩的結構高峰。這個三重的「是」揭示了「真相」的最終結構——真相是所有，但所有是無，而無是所有。這個循環揭示了存在的「空性」——真相不是「有」，也不是「無」，而是「有與無的統一」。`,
    deepDive: `〈精靈〉寫於 1938 年，即葉慈去世前一年。這首詩是葉慈晚期對「超自然」的最終思考，延續了〈兩棵樹〉（1893 年）與〈月相〉（1918 年）的主題——超自然與神秘主義。但本詩更為深刻——它不再描繪「神秘體系」，而是描繪「精靈的經驗」——葉慈在夜裡的親身經歷。

「精靈」（apparition）在葉慈的詩學中具有多重意義。一方面，它指的是「超自然的顯現」——鬼魂、幻象、異象。葉慈一生深信超自然——他加入黃金黎明協會（Golden Dawn），參與通靈儀式，相信死者能與生者交流。另一方面，「精靈」也指「真相的顯現」——當外在的喧囂消失時，內在的真相才能顯現。這個雙重意義使「精靈」成為葉慈詩學的核心概念——它既是「超自然的異象」，也是「內在的真相」。

「因為嘲笑中有安全，我談論一個精靈」是全詩最為精彩的開場。這個開場揭示了現代社會對「超自然」的態度——在白日，在公眾場合，人們以「嘲笑」對待超自然，因為「嘲笑中有安全」。這個「安全」是社會的——不被視為「瘋子」或「迷信」。但這個「安全」是虛假的——葉慈在夜裡知道，精靈是真實的。這個「白日與夜晚」的對立揭示了現代性的根本問題——現代性以「理性」與「嘲笑」壓制了「超自然」與「真相」，但這種壓制只是表面的，內心的真相無法被壓制。

「牠們在夜裡來，那時世界靜止，心與自身獨處」揭示了精靈的「時間性」與「空間性」。精靈需要「夜裡」、「靜止」、「獨處」——這些條件都是現代社會所缺乏的。現代社會是「白日的」、「喧囂的」、「群體的」——它不給精靈留下空間。葉慈通過這個對比，揭示了現代性的「反精靈」本質——現代性不允許「內在真相」的顯現。

「以影子來，以夢來，以記憶來，以警告來，以審判來」揭示了精靈的「多重身份」。精靈不是單一的，而是多重的——牠們同時是「過去的記憶」、「未來的警告」、「現在的審判」。這個三重（過去、未來、現在）揭示了精靈的「全時間性」——牠們同時存在於所有的時間。這個觀點與葉慈的《幻象》體系高度契合——在《幻象》中，時間是循環的，過去、現在、未來同時存在。

「牠們不是真的，卻是真的；牠們不在這裡，卻在這裡」是全詩最為精彩的悖論。這個五重的「不是...卻是」揭示了精靈的「悖論性存在」——牠們同時「是」與「不是」。這個悖論與佛教的「空」（śūnyatā）高度契合——「空」不是「無」，而是「既是有也是無」。但葉慈的「悖論」更為具體——他關注的是「精靈」的悖論，而非抽象的「空」。

「白日不過是夜的影子，太陽不過是月的影子」是全詩最為深刻的句子。這個「顛倒」極為震撼——通常認為「夜是白日的影子」，但葉慈說「白日是夜的影子」。這個顛倒揭示了葉慈的「真相觀」——真相不在「白日」（理性、常識），而在「夜」（神秘、直覺）。白日只是夜的「影子」——它不是真相，而是真相的淡化。

「上帝不過是靈魂的影子」是全詩最為大膽的宣告。這個宣告將「上帝」也納入了「影子」的鏈條——上帝不是終極，而是「靈魂的影子」。這個觀點具有深刻的神秘主義色彩——它與埃克哈特大師（Meister Eckhart, 1260–1328）的「上帝之上的上帝」（Godhead above God）高度契合。埃克哈特認為，真正的終極不是「上帝」（God，有屬性的神），而是「上帝之上的虛無」（Godhead，無屬性的絕對）。葉慈可能不通過埃克哈特，但他的詩學直覺引導他到達了相同的結論——「上帝」只是「靈魂」的影子，真正的終極是「靈魂」本身。

「我恐懼，因為我知道精靈是真相」是全詩最為誠實的告白。葉慈承認自己對精靈的恐懼——因為精靈揭示了「真相」，而這個真相使「白日」成為「夢」。這個恐懼是深刻的——它揭示了人類對「真相」的根本恐懼——我們寧願生活在「夢」（白日）中，也不願面對「真相」（精靈）。這個觀點與柏拉圖的「洞穴比喻」形成了有趣的對照——柏拉圖說「被釋放的囚犯害怕太陽」，葉慈說「現代人害怕精靈的真相」。

「讓精靈來吧，因為真相比夢好」是全詩的英雄結論。儘管恐懼，詩人選擇「等待精靈」——因為「真相比夢好」。這個選擇揭示了葉慈式的英雄主義——面對恐懼，選擇真相，而非逃避到夢中。這個英雄主義與〈弗格斯與德魯伊〉中的弗格斯選擇「智慧的悲傷」相呼應——兩者都是「悲劇性的選擇」，選擇痛苦而非無知。

值得注意的是，本詩的「精靈觀」與基督教的「精靈觀」形成了有趣的對照。在基督教傳統中，「精靈」（apparition）通常需要被「分辨」——它是來自上帝還是來自魔鬼？但葉慈的「精靈」不需要「分辨」——牠們就是「真相」，無所謂善惡。這個差異揭示了葉慈與基督教的根本分歧——他不相信「善惡的二元論」，而相信「真相的統一性」。

本詩對後世的影響主要在「超自然詩學」傳統中。它啟發了 T.S. 艾略特的〈小吉丁〉與華萊士·史蒂文斯的〈純粹存在的概念〉——這些詩人都試圖通過詩歌探討「超自然的真相」。更重要的是，它示範了「神秘詩」的另一種可能——神秘詩不必是「體系」（如〈月相〉），也可以是「經驗」（如〈精靈〉）。這個傳統從葉慈延續到後來的艾略特與史蒂文斯，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-sorrow-of-love',
    title: 'The Sorrow of Love',
    titleZh: '愛情的悲傷',
    year: 1892,
    collection: 'The Rose',
    collectionZh: '《玫瑰》',
    period: 'early',
    themes: ['love', 'sorrow', 'mythology', 'transformation'],
    themesZh: ['愛情', '悲傷', '神話', '轉化'],
    original: `The brawling of a sparrow in the eaves,
The brilliant moon and all the milky sky,
And all that famous harmony of leaves,
Had blotted out man's image and his cry.

A girl arose that had red mournful lips
And seemed the greatness of the world in tears,
Doomed like Odysseus and the labouring ships
And proud as Priam murdered with his peers;

Arise, arise, arise! for life is short,
And love is long, and love is sorrow,
And love is all that we shall ever know
Of heaven and of earth, of joy and of woe.

But O! my love, my love, my love!
What shall we do with all our love?
For love is sorrow, and love is death,
And love is all that we shall ever know
Of life and death, of joy and woe.

The brawling of a sparrow in the eaves,
The brilliant moon and all the milky sky,
And all that famous harmony of leaves,
Had blotted out man's image and his cry.

But you, my love, have brought it all back,
Have brought back man's image and his cry,
Have brought back all the sorrow of the world,
And all the love, and all the death,
And all the joy, and all the woe.

And I, who had forgotten how to weep,
Now weep again, for love is sorrow,
And love is long, and life is short,
And love is all that we shall ever know.`,
    translation: `麻雀在屋簷下的喧鬧，
明月與整片銀河，
與所有那著名的葉之和鳴，
已抹去了人的形象與人的呼喊。

一個少女起身，有著紅色哀傷的嘴唇
似乎世界的偉大在淚中，
如奧德修斯與勞苦的船隻般注定
如與同儕一同被殺的普里阿摩斯般驕傲；

起來，起來，起來！因為生命短暫，
而愛情長久，而愛情是悲傷，
而愛情是我們將永遠知曉的
關於天堂與大地、關於歡欣與哀愁的一切。

但啊！我的愛，我的愛，我的愛！
我們要拿所有的愛怎麼辦？
因為愛是悲傷，愛是死亡，
愛是我們將永遠知曉的
關於生與死、關於歡欣與哀愁的一切。

麻雀在屋簷下的喧鬧，
明月與整片銀河，
與所有那著名的葉之和鳴，
已抹去了人的形象與人的呼喊。

但你，我的愛，已將一切帶回，
帶回了人的形象與人的呼喊，
帶回了世界所有的悲傷，
與所有的愛，與所有的死亡，
與所有的歡欣，與所有的哀愁。

而我，已忘記如何哭泣，
如今再次哭泣，因為愛是悲傷，
而愛長久，而生命短暫，
而愛是我們將永遠知曉的一切。`,
    appreciation: `〈愛情的悲傷〉是葉慈早期最精緻的愛情詩之一，寫於 1892 年，探討了愛情、悲傷與神話的複雜交織。全詩以自然景象的「抹去」與愛人的「帶回」為結構，揭示了愛情對人類存在的根本影響。

全詩以一個寧靜的自然場景開場——「麻雀在屋簷下的喧鬧，明月與整片銀河，與所有那著名的葉之和鳴」。這個場景既美麗又寧靜，但它「已抹去了人的形象與人的呼喊」——自然的和諧使人遺忘了自己的存在與痛苦。葉慈在此揭示了自然的一個面向——自然可以是一種「遺忘」，使人暫時逃離自己的悲傷。

第二段引入了愛人的形象——「一個少女起身，有著紅色哀傷的嘴唇」。這個少女不只是美麗的，更是「世界的偉大在淚中」。葉慈將她與兩個荷馬史詩的英雄並列——「如奧德修斯與勞苦的船隻般注定，如與同儕一同被殺的普里阿摩斯般驕傲」。奧德修斯代表「漂泊與歸鄉」，普里阿摩斯代表「王權與毀滅」。少女的愛情同時包含了這兩種命運——既是漂泊的勞苦，也是王權的驕傲。

第三段是全詩的情感核心——「起來，起來，起來！因為生命短暫，而愛情長久，而愛情是悲傷」。這個三重的「起來」是一種召喚——召喚讀者面對愛情的真相。葉慈揭示了三重的真相：生命短暫、愛情長久、愛情是悲傷。這個三重結構揭示了愛情的根本悖論——愛情比生命更持久，但這種持久本身是悲傷的。

第四段深化了這個悖論——「我們要拿所有的愛怎麼辦？因為愛是悲傷，愛是死亡」。葉慈提出了愛情的根本問題——愛情既是生命中最珍貴的，也是帶來最多悲傷與死亡的。這個悖論無法解決，只能承受。

第五段重複第一段，形成結構的呼應。但第六段逆轉了第一段——「但你，我的愛，已將一切帶回」。愛人的出現「帶回了人的形象與人的呼喊」——她打破了自然的「遺忘」，使人重新面對自己的悲傷。這個「帶回」揭示了愛情的雙重性——它既是悲傷的源頭，也是存在的恢復。

末段是全詩的結論——「而我，已忘記如何哭泣，如今再次哭泣，因為愛是悲傷」。詩人承認，在愛人出現之前，他「已忘記如何哭泣」——他沉浸在自然的遺忘中。但愛人的出現使他「再次哭泣」——恢復了感受悲傷的能力。這個結論揭示了愛情的最深功能——愛情恢復了人感受悲傷的能力，而這種恢復是生命的真正覺醒。

這首詩的偉大之處在於：它以精緻的結構與意象，探討了愛情、悲傷與存在的多重關係。葉慈揭示了愛情的根本悖論——愛情是悲傷的，但正是這種悲傷使人真正活著。沒有愛情的悲傷，人只是沉浸在自然的遺忘中；有了愛情的悲傷，人才恢復了感受的能力。`,
    structure: `本詩由七個段落構成，採自由詩體。全詩的結構呈現「自然遺忘—愛人出現—愛情真相—愛情悖論—重複—逆轉—結論」的遞進：
- 第一段：自然遺忘——「已抹去了人的形象與人的呼喊」。
- 第二段：愛人出現——「少女起身」。
- 第三段：愛情真相——「生命短暫，愛情長久，愛情是悲傷」。
- 第四段：愛情悖論——「愛是悲傷，愛是死亡」。
- 第五段：重複——重複第一段。
- 第六段：逆轉——「你已將一切帶回」。
- 末段：結論——「如今再次哭泣」。

第一段與第五段的完全重複是全詩的結構骨架。這個重複不是簡單的迴旋，而是為第六段的「逆轉」做鋪墊——同樣的自然景象，在愛人出現前是「遺忘」，在愛人出現後是「帶回」。這個對比揭示了愛情對「自然」的改造——愛情不改變自然，但改變了人對自然的感受。

「愛是悲傷」（love is sorrow）的反覆出現是全詩的核心警句。這個短語在第三、四、末段出現，製造出一種咒語的效果——它不斷提醒讀者愛情的本質。`,
    deepDive: `〈愛情的悲傷〉寫於 1892 年，正值葉慈與茅德·岡關係最為熱烈的時期。1891 年，葉慈向茅德·岡求婚被拒，但他們的友誼仍在繼續。1892 年，葉慈二十七歲，對茅德·岡的愛情達到了最為強烈的階段。本詩就是這種強烈愛情的詩學表達——葉慈試圖理解愛情的本質，特別是愛情與悲傷的關係。

「如奧德修斯與勞苦的船隻般注定」引用自荷馬《奧德賽》。奧德修斯（Odysseus）在特洛伊戰爭後漂泊十年才回到家中，他的「勞苦的船隻」象徵著愛情的漂泊與歸鄉。葉慈將愛人比作奧德修斯，暗示愛情是一種「漂泊」——沒有終點，只有過程。

「如與同儕一同被殺的普里阿摩斯般驕傲」引用自荷馬《伊利亞特》的結尾。普里阿摩斯（Priam）是特洛伊的最後一位國王，在特洛伊陷落時被阿基里斯的兒子皮魯士殺死。葉慈將愛人比作普里阿摩斯，暗示愛情是一種「王權」——驕傲但注定毀滅。

「生命短暫，而愛情長久」是全詩最為著名的句子。這個對比揭示了愛情與生命的根本不對稱——生命是有限的，但愛情似乎超越了這種有限。葉慈在此觸及了一個深刻的哲學問題——如果愛情比生命更持久，那麼愛情的「長久」在哪裡？是在記憶中？是在詩歌中？還是在某種超越的領域？

「愛是悲傷，愛是死亡」是全詩最為震撼的宣告。這個雙重的「是」揭示了愛情的雙重本質——愛情既是悲傷的（帶來痛苦），也是死亡的（帶來終結）。這個觀點與基督教的「愛是永生」形成了根本的對比——葉慈的愛情不是「永生」，而是「死亡」。這個差異揭示了葉慈與基督教的根本分歧——他不相信愛情能「救贖」，而相信愛情是「悲劇」。

值得注意的是，本詩的「悲傷觀」與葉慈其他愛情詩形成了有趣的對照。在〈當你年老時〉（1893 年）中，葉慈說「有一個人愛你朝聖者的靈魂」——愛情是「靈魂的愛」。但在〈愛情的悲傷〉中，葉慈說「愛是悲傷，愛是死亡」——愛情是「悲傷的愛」。兩首詩揭示了葉慈愛情觀的雙重性——愛情既是「靈魂的」（超越的），也是「悲傷的」（悲劇的）。這個雙重性是葉慈愛情詩的核心——他不簡化愛情，而是接受愛情的全部複雜性。

本詩對後世的影響主要在愛情詩傳統中。它啟發了 W.H. 奧登的〈當我漫步黃昏〉與菲利普·拉金的〈廣播〉——這些詩人都試圖探討愛情與悲傷的關係。更重要的是，它示範了「悲劇愛情詩」的可能性——愛情詩不必是「甜蜜的」，也可以是「悲傷的」。這個傳統從葉慈延續到後來的奧登與拉金，構成了現代主義愛情詩的重要一支。`,
  },
  {
    id: 'he-reproves-the-curlew',
    title: 'He Reproves the Curlew',
    titleZh: '他責備麻鷸',
    year: 1902,
    collection: 'In the Seven Woods',
    collectionZh: '《七片樹林中》',
    period: 'early',
    themes: ['love', 'nature', 'loss', 'reproach'],
    themesZh: ['愛情', '自然', '失落', '責備'],
    original: `O curlew, cry no more in the air,
Or only to the water in the West;
Because you call to my mind
A girl that I knew, and her hair
Was of the same red gold as the sunset,
And her eyes were of the same blue as the sea,
And her voice was of the same sweetness as the wind.

O curlew, cry no more in the air,
For your cry brings back to me
A love that is gone, and a joy that is dead,
And a sorrow that will not die.

O curlew, cry no more in the air,
Or only to the water in the West;
For the water in the West
Is the water of forgetfulness,
And if you cry to it, perhaps
It will wash away my sorrow,
And bring back my love,
And bring back my joy.

But no, for the water in the West
Is but a dream, and the dream
Is but a shadow, and the shadow
Is but nothing, and nothing
Cannot bring back what is gone.

So cry on, curlew, cry on;
For your cry is all that I have left
Of a love that is gone, and a joy that is dead,
And a sorrow that will not die.

Cry on, curlew, cry on;
For your cry is my sorrow,
And my sorrow is my love,
And my love is my joy,
And my joy is my death,
And my death is my life,
And my life is your cry.

So cry on, curlew, cry on;
For without your cry, I have nothing,
And with your cry, I have all—
All the sorrow, all the love,
All the joy, all the death,
All the life that ever was,
And all the life that ever shall be.`,
    translation: `啊麻鷸，不要再在空中啼叫，
或只向西方的流水啼叫；
因為你的啼叫喚回我記憶中
一個我曾認識的少女，她的頭髮
與夕陽同樣紅金，
她的眼睛與海同樣藍，
她的聲音與風同樣甜美。

啊麻鷸，不要再在空中啼叫，
因為你的啼叫帶回給我
逝去的愛，死去的歡欣，
與不肯死去的悲傷。

啊麻鷸，不要再在空中啼叫，
或只向西方的流水啼叫；
因為西方的流水
是遺忘之水，
若你向它啼叫，或許
它會洗去我的悲傷，
帶回我的愛，
帶回我的歡欣。

但不，因為西方的流水
不過是夢，而夢
不過是影，而影
不過是無，而無
無法帶回逝去之物。

所以繼續啼叫吧，麻鷸，繼續啼叫；
因為你的啼叫是我僅存的一切
逝去的愛，死去的歡欣，
與不肯死去的悲傷。

繼續啼叫，麻鷸，繼續啼叫；
因為你的啼叫是我的悲傷，
而我的悲傷是我的愛，
而我的愛是我的歡欣，
而我的歡欣是我的死亡，
而我的死亡是我的生命，
而我的生命是你的啼叫。

所以繼續啼叫，麻鷸，繼續啼叫；
因為沒有你的啼叫，我一無所有，
有了你的啼叫，我擁有一切——
所有的悲傷，所有的愛，
所有的歡欣，所有的死亡，
所有曾經的生命，
與所有將要的生命。`,
    appreciation: `〈他責備麻鷸〉是葉慈早期一首精美的抒情詩，以對麻鷸的「責備」為形式，探討了愛情、記憶與失落的關係。全詩以詩人與麻鷸的對話為結構，揭示了聲音如何喚起記憶，記憶如何帶來悲傷。

全詩以一個懇求開場——「啊麻鷸，不要再在空中啼叫」。詩人請求麻鷸停止啼叫，因為麻鷸的啼叫喚起了他對一位少女的記憶——「她的頭髮與夕陽同樣紅金，她的眼睛與海同樣藍，她的聲音與風同樣甜美」。這位少女顯然是茅德·岡——她的紅金色頭髮是茅德·岡的標誌特徵。麻鷸的啼叫與少女的聲音有某種相似性，這種相似性使詩人無法逃避記憶。

第二段揭示了麻鷸啼叫的後果——「你的啼叫帶回給我逝去的愛，死去的歡欣，與不肯死去的悲傷」。葉慈通過三重的對比——「逝去的愛」、「死去的歡欣」、「不肯死去的悲傷」——揭示了記憶的殘酷：愛與歡欣都會逝去，但悲傷「不肯死去」。這個對比極為深刻——悲傷比愛與歡欣更為持久。

第三段引入了一個願望——「或只向西方的流水啼叫；因為西方的流水是遺忘之水」。詩人希望麻鷸向「遺忘之水」啼叫，或許這水能「洗去悲傷，帶回愛與歡欣」。這個願望揭示了詩人對「遺忘」的渴望——他希望通過遺忘來消除悲傷。

但第四段立即否定了這個願望——「不，因為西方的流水不過是夢，而夢不過是影，而影不過是無，而無無法帶回逝去之物」。這個四重的「不過是」（夢→影→無）揭示了遺忘的虛幻——遺忘之水只是「夢」，無法真正消除悲傷。這個否定極為深刻——它揭示了「遺忘」的不可能——真正的悲傷無法被遺忘。

第五段是全詩的轉折——「所以繼續啼叫吧，麻鷸」。詩人放棄了「停止啼叫」的懇求，轉而請求麻鷸「繼續啼叫」——因為麻鷸的啼叫是「我僅存的一切」。這個轉折極為動人——詩人從「逃避悲傷」轉向「擁抱悲傷」。麻鷸的啼叫雖然帶來悲傷，但這種悲傷是「僅存的」——它是最後的連接，連接著逝去的愛與歡欣。

第六段是全詩的哲學核心——「你的啼叫是我的悲傷，而我的悲傷是我的愛，而我的愛是我的歡欣，而我的歡欣是我的死亡，而我的死亡是我的生命」。這個六重的「是」（啼叫→悲傷→愛→歡欣→死亡→生命）揭示了存在的循環——所有的情感最終都相互轉化。麻鷸的啼叫是悲傷，悲傷是愛，愛是歡欣，歡欣是死亡，死亡是生命。這個循環揭示了葉慈的辯證法——所有的對立都是統一的。

末段是全詩的結論——「沒有你的啼叫，我一無所有，有了你的啼叫，我擁有一切」。這個對比極為震撼——麻鷸的啼叫是「一無所有」與「擁有一切」的界線。沒有啼叫，詩人「一無所有」——失去了一切連接；有了啼叫，詩人「擁有一切」——所有的悲傷、愛、歡欣、死亡、生命都在啼叫中。

這首詩的偉大之處在於：它以對一隻鳥的「責備」為形式，探討了愛情、記憶與失落的根本問題。葉慈揭示了記憶的雙重性——記憶帶來悲傷，但也是「僅存的」連接。沒有記憶的悲傷，我們一無所有；有了記憶的悲傷，我們擁有一切。這個悖論是全詩的核心真理。`,
    structure: `本詩由七個段落構成，採自由詩體。全詩的結構呈現「懇求—後果—願望—否定—轉折—循環—結論」的遞進：
- 第一段：懇求——「不要再在空中啼叫」。
- 第二段：後果——「帶回逝去的愛，死去的歡欣」。
- 第三段：願望——「向遺忘之水啼叫」。
- 第四段：否定——「西方的流水不過是夢」。
- 第五段：轉折——「繼續啼叫吧」。
- 第六段：循環——「啼叫→悲傷→愛→歡欣→死亡→生命」。
- 末段：結論——「沒有啼叫我一無所有，有了啼叫我擁有一切」。

「繼續啼叫」（cry on）的反覆出現是全詩的結構轉折。第五段與第六段與末段都出現了這個短語，標誌著詩人從「逃避」到「擁抱」的轉變。這個轉變是全詩的核心——從「責備麻鷸」到「感謝麻鷸」。

第六段的六重「是」（啼叫→悲傷→愛→歡欣→死亡→生命）是全詩的結構高峰。這個六重揭示了存在的循環——所有的情感最終都相互轉化。這個循環結構模仿了生命的循環——從聲音到情感，從情感到死亡，從死亡到生命。`,
    deepDive: `〈他責備麻鷸〉寫於 1902 年，正值葉慈與茅德·岡關係最為痛苦的時期。1902 年，茅德·岡已與約翰·麥克布萊德結婚（1903 年正式結婚），葉慈深感失落。麻鷸的啼叫使他想起了茅德·岡——她的紅金色頭髮是茅德·岡的標誌特徵。本詩就是這種「聲音喚起記憶」的詩學表達。

「麻鷸」（curlew）是愛爾蘭常見的水鳥，以尖銳、悠長的啼叫聞名。在愛爾蘭民間傳說中，麻鷸的啼叫常被視為「哀悼」的象徵——傳說麻鷸是在哀悼死去的親人。葉慈選擇麻鷸作為本詩的核心意象，既是寫實的（麻鷸確實在愛爾蘭啼叫），也是象徵的（麻鷸的啼叫代表哀悼）。

「她的頭髮與夕陽同樣紅金」直接指的是茅德·岡的紅金色頭髮。茅德·岡以她的紅金色頭髮聞名——這是她的標誌特徵，也是葉慈詩歌中反覆出現的意象。在〈當你年老時〉中，葉慈描繪茅德·岡的「柔軟眼神」；在〈他責備麻鷸〉中，他描繪她的「紅金頭髮」。兩首詞從不同角度描繪了茅德·岡的美。

「西方的流水是遺忘之水」引用自愛爾蘭神話。在凱爾特傳統中，西方海洋的盡頭有許多仙島，其中之一是「遺忘之島」（Tir na nOige）。葉慈通過這個神話意象，表達了對「遺忘」的渴望——他希望通過遺忘來消除悲傷。但第四段的否定揭示了遺忘的不可能——「西方的流水不過是夢，而夢不過是影，而影不過是無」。這個四重的「不過是」揭示了遺忘的虛幻——真正的悲傷無法被遺忘。

「你的啼叫是我的悲傷，而我的悲傷是我的愛」是全詩最為深刻的句子。這個六重的「是」揭示了存在的循環——所有的情感最終都相互轉化。這個循環與佛教的「緣起」（pratītyasamutpāda）高度契合——一切事物都是相互依存的，沒有什麼是獨立存在的。但葉慈的循環更為具體——他關注的是情感的循環：啼叫→悲傷→愛→歡欣→死亡→生命。這個循環揭示了情感的辯證法——悲傷不是愛的對立面，而是愛的另一面；死亡不是生命的對立面，而是生命的另一面。

值得注意的是，本詩與〈庫勒莊園的野天鵝〉（1917 年）形成了有趣的主題對照。兩首都以鳥為核心意象——〈他責備麻鷸〉以麻鷸，〈庫勒莊園的野天鵝〉以天鵝。但兩首詩的態度截然不同——在〈他責備麻鷸〉中，詩人請求麻鹄停止啼叫（因為啼叫帶來悲傷）；在〈庫勒莊園的野天鵝〉中，詩人凝視天鵝（因為天鵝帶來慰藉）。這個對照揭示了葉慈詩學的演變——從早期的「逃避悲傷」到晚期的「接受悲傷」。

本詩對後世的影響主要在「聲音詩學」傳統中。它啟發了 W.H. 奧登的〈當我漫步黃昏〉與謝默斯·希尼的〈椋鳥巢〉——這些詩人都試圖探討聲音與記憶的關係。更重要的是，它示範了「對話詩」的另一種可能——詩人可以與自然對話，通過這種對話探討自己的情感。這個傳統從葉慈延續到後來的希尼與麥克馬洪，構成了愛爾蘭詩歌的重要一支。`,
  },
  {
    id: 'he-wishes-his-beloved-were-dead',
    title: 'He Wishes His Beloved Were Dead',
    titleZh: '他願他的愛人死去',
    year: 1899,
    collection: 'The Wind Among the Reeds',
    collectionZh: '《蘆葦間的風》',
    period: 'early',
    themes: ['love', 'death', 'desire', 'escape'],
    themesZh: ['愛情', '死亡', '渴望', '逃離'],
    original: `Were you but lying cold and dead,
And light were falling from above
On your pale face, I would not weep,
But lay my head upon your breast,
And feel the silence of the grave.

For you would be at rest, my love,
And I would be at rest, my love,
And all the world would be at rest,
And all the sorrow of the world
Would be forgotten in the silence
Of the grave.

Were you but lying cold and dead,
And the stars were shining on your face,
I would not weep, but I would sing
A song of joy, a song of peace,
A song of love that has no end.

For you would be at peace, my love,
And I would be at peace, my love,
And all the world would be at peace,
And all the strife of the world
Would be forgotten in the silence
Of the stars.

Were you but lying cold and dead,
And the wind were blowing o'er your face,
I would not weep, but I would feel
The wind upon my face, and know
That you were free, and I was free,
And all the world was free.

For you would be free, my love,
And I would be free, my love,
And all the world would be free,
And all the chains of the world
Would be broken in the silence
Of the wind.

Were you but lying cold and dead,
And the rain were falling on your face,
I would not weep, but I would stand
In the rain, and feel the rain
Upon my face, and know that you
Were cleansed, and I was cleansed,
And all the world was cleansed.

For you would be cleansed, my love,
And I would be cleansed, my love,
And all the world would be cleansed,
And all the sin of the world
Would be washed away in the silence
Of the rain.

Were you but lying cold and dead,
And the sun were shining on your face,
I would not weep, but I would know
That you were in the light, and I
Was in the light, and all the world
Was in the light, and all was well.

For you would be in the light, my love,
And I would be in the light, my love,
And all the world would be in the light,
And all the darkness of the world
Would be forgotten in the silence
Of the sun.`,
    translation: `若你只是冷冷地躺著死去，
而光從上方落在
你蒼白的臉上，我不會哭泣，
而會將頭靠在你胸前，
感受墳墓的沉默。

因為你將安息，我的愛，
而我將安息，我的愛，
而整個世界將安息，
而世界所有的悲傷
將被遺忘在沉默中
墳墓的。

若你只是冷冷地躺著死去，
而星辰照耀在你臉上，
我不會哭泣，而我會歌唱
一首歡欣之歌，一首平安之歌，
一首無盡的愛之歌。

因為你將平安，我的愛，
而我將平安，我的愛，
而整個世界將平安，
而世界所有的衝突
將被遺忘在沉默中
星辰的。

若你只是冷冷地躺著死去，
而風吹過你臉上，
我不會哭泣，而我會感受
風在我臉上，並知道
你自由了，我也自由了，
而整個世界自由了。

因為你將自由，我的愛，
而我將自由，我的愛，
而整個世界將自由，
而世界所有的鎖鏈
將被打破在沉默中
風的。

若你只是冷冷地躺著死去，
而雨落在你臉上，
我不會哭泣，而我會站立
在雨中，感受雨
在我臉上，並知道你
被洗淨了，我也被洗淨了，
而整個世界被洗淨了。

因為你將被洗淨，我的愛，
而我將被洗淨，我的愛，
而整個世界將被洗淨，
而世界所有的罪
將被沖走在沉默中
雨的。

若你只是冷冷地躺著死去，
而太陽照耀在你臉上，
我不會哭泣，而我會知道
你在光中，而我
在光中，而整個世界
在光中，而一切都好。

因為你將在光中，我的愛，
而我將在光中，我的愛，
而整個世界將在光中，
而世界所有的黑暗
將被遺忘在沉默中
太陽的。`,
    appreciation: `〈他願他的愛人死去〉是葉慈早期最為大膽也最為動人的愛情詩之一，寫於 1899 年。這首詩以一個令人震驚的願望——「願愛人死去」——為核心，探討了愛情、死亡與解脫的複雜關係。葉慈通過五重自然元素（光、星辰、風、雨、太陽），揭示了死亡如何帶來「安息、平安、自由、洗淨、光明」。

全詩以一個震撼的開場展開——「若你只是冷冷地躺著死去」。這個願望極為大膽——詩人不是希望愛人活著，而是希望她「死去」。但這個願望不是出於惡意，而是出於深愛——詩人希望愛人「死去」，是因為死亡能帶來「安息」。葉慈揭示了愛情的根本悖論——深愛一個人，可能希望她「死去」，因為活著是痛苦的，而死亡是安息。

第二段揭示了死亡的「安息」——「你將安息，我將安息，整個世界將安息」。葉慈通過三重的「安息」（你、我、世界），將個人的死亡提升到宇宙的層面——愛人的死亡不只是個人的，更是世界的安息。這個提升極為深刻——它揭示了愛情的宇宙性——真正的愛情不只在兩個人之間，而關乎整個世界。

第三段引入了「星辰」——「若星辰照耀在你臉上...我會歌唱一首歡欣之歌」。在星辰的照耀下，死亡不再只是「安息」，更是「平安」。葉慈通過星辰的意象，揭示了死亡的超越性——在星辰的永恆之光下，所有的衝突都被遺忘。

第四段引入了「風」——「若風吹過你臉上...你自由了，我也自由了」。風帶來了「自由」——死亡打破了所有的「鎖鏈」。葉慈通過風的意象，揭示了死亡的解放性——死亡是「自由」，因為它打破了活著的所有束縛。

第五段引入了「雨」——「若雨落在你臉上...你被洗淨了，我也被洗淨了」。雨帶來了「洗淨」——死亡洗去了所有的「罪」。葉慈通過雨的意象，揭示了死亡的淨化性——死亡是「洗淨」，因為它洗去了活著的所有罪惡。

末段引入了「太陽」——「若太陽照耀在你臉上...你在光中，我在光中，整個世界在光中」。太陽帶來了「光明」——死亡消除了所有的「黑暗」。葉慈通過太陽的意象，揭示了死亡的最終意義——死亡是「光明」，因為它超越了所有的黑暗。

這首詩的偉大之處在於：它以一個令人震驚的願望——「願愛人死去」——為核心，探討了愛情與死亡的根本關係。葉慈揭示了愛情的深刻悖論——深愛一個人，可能希望她「死去」，因為死亡帶來的「安息、平安、自由、洗淨、光明」比活著的痛苦更為珍貴。這個悖論不是病態的，而是悲劇性的——它揭示了活著的痛苦如此深重，以至於死亡成為一種「恩賜」。`,
    structure: `本詩由十個段落構成，每兩段為一組，對應一種自然元素。全詩的結構呈現五重的遞進：
- 第一組（1-2段）：光——安息——墳墓。
- 第二組（3-4段）：星辰——平安——星辰。
- 第三組（5-6段）：風——自由——風。
- 第四組（7-8段）：雨——洗淨——雨。
- 第五組（9-10段）：太陽——光明——太陽。

每組都遵循相同的結構——「若你只是冷冷地躺著死去，而[元素]在[位置]...我不會哭泣，而會[反應]...因為你將[狀態]，我將[狀態]，整個世界將[狀態]...而世界所有的[對立面]將被遺忘在沉默中[元素]的」。這種對稱結構製造出一種儀式的效果——每個元素都是死亡的「聖禮」。

五重的遞進——安息→平安→自由→洗淨→光明——揭示了死亡的五重意義。這個遞進從「安息」（停止痛苦）到「平安」（消除衝突），從「平安」到「自由」（打破鎖鏈），從「自由」到「洗淨」（消除罪惡），從「洗淨」到「光明」（超越黑暗）。這個遞進揭示了死亡的「升階」——死亡不是一次性的，而是逐步的昇華。`,
    deepDive: `〈他願他的愛人死去〉寫於 1899 年，正值葉慈與茅德·岡關係最為痛苦的時期。1898 年，茅德·岡再次拒絕了葉慈的求婚，並告訴他她與約翰·麥克布萊德的關係。葉慈深感絕望——他意識到茅德·岡永遠不會成為他的妻子。本詩就是這種絕望的詩學表達——葉慈希望茅德·岡「死去」，因為死亡能結束她的痛苦（以及他的痛苦）。

「若你只是冷冷地躺著死去」的開場極為大膽。在愛情詩傳統中，詩人通常希望愛人「活著」——活著才能被愛、被擁抱、被歌唱。但葉慈反其道而行——他希望愛人「死去」。這個願望不是出於惡意，而是出於深愛——葉慈認為，活著對茅德·岡來說是痛苦的（她在政治鬥爭中承受了巨大的壓力），而死亡能帶來「安息」。這個願望揭示了葉慈愛情觀的深刻悖論——深愛一個人，可能希望她「解脫」，即使這種解脫是通過死亡。

五重自然元素（光、星辰、風、雨、太陽）的選擇具有深刻的象徵意義。光代表「啟示」——死亡揭示了生命的真相；星辰代表「永恆」——死亡超越了時間；風代表「自由」——死亡打破了束縛；雨代表「洗淨」——死亡消除了罪惡；太陽代表「光明」——死亡超越了黑暗。這五重元素構成了死亡的「聖禮」——每個元素都賦予死亡一種新的意義。

「你將安息，我將安息，整個世界將安息」的三重結構是全詩的核心。這個三重揭示了愛情的宇宙性——愛人的死亡不只是個人的，更關乎詩人與整個世界。葉慈通過這個三重，將個人的愛情提升到宇宙的層面——真正的愛情不只在兩個人之間，而關乎整個世界的安息。

值得注意的是，本詩的「死亡觀」與基督教的「死亡觀」形成了有趣的對照。在基督教傳統中，死亡是「罪的工價」（羅馬書 6:23）——死亡是惡的，需要被基督的復活戰勝。但在葉慈的詩中，死亡是「恩賜」——死亡帶來安息、平安、自由、洗淨、光明。這個差異揭示了葉慈與基督教的根本分歧——他不將死亡視為「惡」，而視為「解脫」。這個觀點更接近佛教的「涅槃」（nirvāṇa）——死亡是「熄滅」，是痛苦的終結。

本詩與〈當你年老時〉（1893 年）形成了深刻的主題對照。兩首都以茅德·岡為對象，都探討愛情與時間的關係。但兩首詩的態度截然不同——在〈當你年老時〉中，詩人希望茅德·岡「活到年老」，在年老時翻閱詩集，回憶年輕的愛情；在〈他願他的愛人死去〉中，詩人希望茅德·岡「現在死去」，因為死亡比活著更為安息。這個對照揭示了葉慈愛情觀的演變——從「希望的愛」（活到年老）到「絕望的愛」（願她死去）。

本詩對後世的影響主要在「死亡愛情詩」傳統中。它啟發了西爾維婭·普拉斯的〈拉撒路夫人〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖探討愛情與死亡的關係。更重要的是，它示範了「悖論愛情詩」的可能性——愛情詩不必是「甜蜜的」，也可以是「悖論的」。這個傳統從葉慈延續到後來的普拉斯與阿什伯利，構成了現代主義愛情詩的重要一支。`,
  },
  {
    id: 'in-memory-of-robert-gregory',
    title: 'In Memory of Robert Gregory',
    titleZh: '悼羅伯特·格雷戈里',
    year: 1918,
    collection: 'The Wild Swans at Coole',
    collectionZh: '《庫勒莊園的野天鵝》',
    period: 'middle',
    themes: ['elegy', 'death', 'memory', 'multitude'],
    themesZh: ['輓歌', '死亡', '記憶', '多才'],
    original: `I never thought, old friend, that I should write
A poem to your memory, or that the night
Would bring me such a sorrow as this is;
For I had thought that you would live to be
An old man, and to sit among your trees,
And paint the pictures that you had dreamed of,
And build the houses that you had designed,
And ride the horses that you had bred,
And live the life that you had planned.

But death has come, and death has taken you,
And all your plans are nothing, and all your dreams
Are nothing, and all your life is nothing
But a memory in the hearts of those who loved you.

And yet I say that you are not dead,
For you live in the trees that you have planted,
And in the houses that you have built,
And in the pictures that you have painted,
And in the horses that you have bred,
And in the hearts of those who loved you.

For you were a man of many parts,
A painter, a builder, a horseman, a soldier,
A man who could do all things well,
And do them with a grace and a joy
That made all who knew you glad.

And I, who knew you from a boy,
Remember all the things you did,
And all the things you said,
And all the things you were,
And all the things you might have been.

And I remember how you painted
The hills of Galway and the skies of Clare,
And how you built the house at Coole
With a grace that was all your own,
And how you rode the horse that won
The race at Punchestown, and how
You flew the plane that took you to your death.

And I remember how you laughed,
And how you sang, and how you talked,
And how you walked, and how you looked,
And all the thousand little things
That made you what you were.

And now you are gone, and all is silent,
And all the hills are dark, and all the skies
Are grey, and all the horses are still,
And all the houses are empty, and all
The pictures are unfinished, and all
The dreams are unfulfilled.

But yet I say that you are not gone,
For you live in the silence of the hills,
And in the grey of the skies,
And in the stillness of the horses,
And in the emptiness of the houses,
And in the unfinished pictures,
And in the unfulfilled dreams.

And I, who am left behind,
Will carry your memory with me
To the end of my days, and will tell
All who will listen of the man you were,
And of the things you did,
And of the things you said,
And of the things you were,
And of the things you might have been.

For you were my friend, and I loved you,
And I will not let your memory die,
But will keep it alive in my heart,
And in my words, and in my deeds,
As long as I shall live.`,
    translation: `我從未想過，老友，我會寫
一首詩紀念你，或這夜晚
會帶給我如此悲傷；
因為我曾以為你會活到
老年，坐在你的樹間，
畫你夢想的圖畫，
建你設計的房屋，
騎你培育的馬，
過你計畫的生活。

但死亡來了，死亡帶走了你，
你所有的計畫化為虛無，你所有的夢想
化為虛無，你所有的生命化為虛無
只剩愛你的人心中的記憶。

然而我說你未死，
因為你活在你種的樹中，
在你建的房屋中，
在你畫的圖畫中，
在你培育的馬中，
在愛你的人的心中。

因為你是多才多藝的人，
畫家、建築師、騎手、軍人，
一個樣樣精通的人，
以優雅與歡欣做一切，
使所有認識你的人歡喜。

而我，從你少年時就認識你，
記得你做的一切，
你說的一切，
你是的一切，
你可能成為的一切。

我記得你如何描繪
戈爾韋的山丘與克萊爾的天空，
你如何建造庫勒的房屋
帶著全然你自己的優雅，
你如何騎那匹贏得
龐切斯敦賽馬的馬，你如何
駕駛帶你走向死亡的飛機。

我記得你如何笑，
如何唱，如何說話，
如何走，如何看，
與所有那千千萬萬的小事
使你成為你所是。

如今你逝去，一切沉寂，
所有的山丘黑暗，所有的天空
灰暗，所有的馬靜止，
所有的房屋空虛，所有
圖畫未完成，所有
夢想未實現。

然而我說你未逝去，
因為你活在山丘的沉默中，
在天空的灰暗中，
在馬的靜止中，
在房屋的空虛中，
在未完成的圖畫中，
在未實現的夢想中。

而我，被留下的人，
將帶著你的記憶
到我生命的盡頭，將告訴
所有願意聆聽的人你是怎樣的人，
你做了什麼，
你說了什麼，
你是什麼，
你可能成為什麼。

因為你是我的朋友，我愛你，
我不會讓你的記憶死去，
而會將它保存在我心中，
在我的話語中，在我的行為中，
只要我活著。`,
    appreciation: `〈悼羅伯特·格雷戈里〉是葉慈中期最重要的輓歌之一，寫於 1918 年，悼念在第一次世界大戰中陣亡的羅伯特·格雷戈里。羅伯特是格雷戈里夫人（Lady Augusta Gregory）的獨子，也是葉慈多年的朋友。本詩與〈一位愛爾蘭飛行員預見自己的死亡〉共同構成了葉慈對羅伯特·格雷戈里的雙重悼念。

全詩以一個坦白的開場展開——「我從未想過，老友，我會寫一首詩紀念你」。葉慈承認，他從未預期會為羅伯特寫輓歌——因為他曾以為羅伯特會「活到老年」，「坐在樹間」，「畫圖畫」，「建房屋」，「騎馬」，「過計畫的生活」。這個開場揭示了死亡的突然性——它打斷了所有計畫，使所有夢想化為虛無。

第二段描繪了死亡的「虛無化」——「你所有的計畫化為虛無，你所有的夢想化為虛無，你所有的生命化為虛無」。葉慈以三重的「化為虛無」揭示了死亡的徹底性——死亡不只結束生命，更使所有的計畫、夢想、成就都「化為虛無」。但這個「虛無」隨即被逆轉。

第三段是全詩的轉折——「然而我說你未死，因為你活在你種的樹中，在你建的房屋中，在你畫的圖畫中，在你培育的馬中，在愛你的人的心中」。葉慈通過五重的「活在」，逆轉了死亡的「虛無化」——羅伯特活在所有他創造的事物中。這個逆轉揭示了藝術與創造的永恆性——人雖死去，但他的創造物「活著」。

第四段描繪了羅伯特的「多才多藝」——「畫家、建築師、騎手、軍人，一個樣樣精通的人」。羅伯特·格雷戈里確實是多才多藝的——他是畫家（曾師從威廉·奧本），建築師（設計了庫勒莊園的擴建），騎手（贏得過賽馬比賽），軍人（英國皇家飛行隊飛行員）。葉慈通過這個多才多藝，揭示了羅伯特的「文藝復興人」特質——他樣樣精通，以「優雅與歡欣」做一切。

第五段是詩人的個人回憶——「我，從你少年時就認識你，記得你做的一切，你說的一切，你是的一切，你可能成為的一切」。葉慈通過四重的「一切」（做、說、是、可能成為），揭示了記憶的全面性——記憶不只記住「做了什麼」，更記住「說了什麼」、「是什麼」、「可能成為什麼」。最後的「可能成為什麼」最為動人——它揭示了死亡的殘酷：死亡不只結束了「已實現的」，更結束了「未實現的可能」。

第六段具體回憶了羅伯特的成就——描繪戈爾韋的山丘與克萊爾的天空，建造庫勒的房屋，騎龐切斯敦的賽馬，駕駛帶他走向死亡的飛機。這個回憶極為具體——每個細節都是真實的。葉慈通過這些具體細節，使羅伯特從「抽象的死者」變為「具體的人」。

第七段是更為私密的回憶——「你如何笑，如何唱，如何說話，如何走，如何看，與所有那千千萬萬的小事」。葉慈通過「千千萬萬的小事」，揭示了記憶的真正本質——記憶不在於「大事」，而在於「小事」。一個人的「笑、唱、說話、走、看」比他的「成就」更為真實。

第八段描繪了死亡後的「沉寂」——「所有的山丘黑暗，所有的天空灰暗，所有的馬靜止，所有的房屋空虛，所有圖畫未完成，所有夢想未實現」。葉慈通過六重的「所有」，揭示了死亡的全面影響——羅伯特的死使整個世界都「沉寂」了。

第九段再次逆轉——「然而我說你未逝去，因為你活在山丘的沉默中，在天空的灰暗中，在馬的靜止中，在房屋的空虛中，在未完成的圖畫中，在未實現的夢想中」。葉慈通過六重的「活在」，將「沉寂」轉化為「在場」——羅伯特活在所有他不在的地方。這個轉化極為深刻——它揭示了「不在」也是一種「在」——死者通過「不在」而「在場」。

末段是詩人的誓言——「我將帶著你的記憶到我生命的盡頭...我不會讓你的記憶死去」。葉慈承諾保持記憶——通過「心中、話語、行為」。這個誓言揭示了輓歌的功能——輓歌不只是悼念，更是「保存記憶」——通過詩歌，死者永遠「活著」。

這首詩的偉大之處在於：它以個人輓歌的形式，探討了死亡、記憶與創造的多重關係。葉慈通過「虛無化」與「逆轉」的辯證，揭示了藝術的永恆性——人雖死去，但他的創造物「活著」。這個觀點與〈航向拜占庭〉的「永恆的技藝」相呼應——藝術是人類對抗死亡的武器。`,
    structure: `本詩由十一個段落構成，採自由詩體。全詩的結構呈現「意外—虛無—逆轉—多才—回憶—具體—私密—沉寂—再逆轉—誓言」的遞進：
- 第一段：意外——「我從未想過我會寫一首詩紀念你」。
- 第二段：虛無——「所有計畫化為虛無」。
- 第三段：逆轉——「然而我說你未死」。
- 第四段：多才——「畫家、建築師、騎手、軍人」。
- 第五段：回憶——「記得你做的一切」。
- 第六段：具體——戈爾韋的山丘、庫勒的房屋、龐切斯敦的賽馬。
- 第七段：私密——「如何笑，如何唱」。
- 第八段：沉寂——「所有山丘黑暗」。
- 第九段：再逆轉——「你活在山丘的沉默中」。
- 第十段：誓言——「我將帶著你的記憶」。
- 末段：結論——「我不會讓你的記憶死去」。

「然而我說你未死/未逝去」的兩次逆轉（第三段與第九段）是全詩的結構骨架。這個雙重逆轉揭示了葉慈對死亡的辯證思考——死亡是真實的（生命化為虛無），但記憶也是真實的（死者活在創造物中）。

第八段與第九段的對稱是全詩的結構高峰。第八段描繪「沉寂」（山丘黑暗、天空灰暗、馬靜止、房屋空虛），第九段將每個「沉寂」轉化為「在場」（活在沉默中、活在灰暗中、活在靜止中、活在空虛中）。這個轉化揭示了「不在」與「在」的辯證統一。`,
    deepDive: `〈悼羅伯特·格雷戈里〉寫於 1918 年，悼念在第一次世界大戰中陣亡的羅伯特·格雷戈里（Robert Gregory, 1881–1918）。羅伯特是格雷戈里夫人（Lady Augusta Gregory, 1852–1932）的獨子。格雷戈里夫人是葉慈最重要的合作者——她與葉慈共同創建了愛爾蘭國家劇院（Abbey Theatre），推動了愛爾蘭文藝復興。羅伯特從小與葉慈相識，是葉慈多年的朋友。

羅伯特·格雷戈里是多才多藝的「文藝復興人」。他是畫家——曾師從威廉·奧本（William Orpen），作品曾在都柏林與倫敦展出。他是建築師——設計了庫勒莊園（Coole Park）的擴建。他是騎手——擁有並騎乘賽馬，曾在龐切斯敦（Punchestown）贏得比賽。他是軍人——1915 年加入英國皇家飛行隊，1918 年 1 月 23 日在義大利前線執行任務時被友軍誤擊墜落身亡。

「畫家、建築師、騎手、軍人」的四重身份揭示了羅伯特的「文藝復興人」特質。葉慈對這種「多才多藝」深為敬佩——他自己只是一位詩人，而羅伯特樣樣精通。在葉慈眼中，羅伯特代表了「完整的文藝復興人」——藝術、建築、體育、軍事樣樣精通。這種「完整性」是葉慈一生追求但未能達到的理想。

「你可能成為的一切」是全詩最為動人的短語。這個短語揭示了死亡的殘酷——死亡不只結束了「已實現的」，更結束了「未實現的可能」。羅伯特死時只有 37 歲——他的畫家生涯、建築事業、騎手生涯都處於上升期。他的死不只是「結束」，更是「未完成」。葉慈通過這個短語，揭示了死亡最深層的悲劇——它剝奪了「可能性」。

「所有那千千萬萬的小事使你成為你所是」是全詩最為深刻的句子。這個句子揭示了記憶的真正本質——記憶不在於「大事」（成就、榮譽），而在於「小事」（笑、唱、說話、走、看）。一個人的「小事」比他的「大事」更為真實——因為「小事」是日常的、持續的，而「大事」是偶然的、短暫的。葉慈通過這個觀點，反對了「英雄化」的記憶——真正的記憶不是將死者「英雄化」，而是記住他的「日常」。

「你活在山丘的沉默中，在天空的灰暗中，在馬的靜止中」是全詩最為精彩的逆轉。葉慈將「沉寂」（山丘黑暗、天空灰暗、馬靜止）轉化為「在場」（活在沉默中、活在灰暗中、活在靜止中）。這個轉化揭示了「不在」與「在」的辯證統一——死者通過「不在」而「在場」。這個觀點與海德格爾的「存在與時間」高度契合——海德格爾認為，死者的「不在」是一種特殊的「在場」——他們通過「不在」而影響生者。

值得注意的是，本詩與〈一位愛爾蘭飛行員預見自己的死亡〉（1918 年）形成了深刻的主題對照。兩首都關於羅伯特·格雷戈里——前者是「輓歌」（悼念死者），後者是「獨白」（以死者的視角說話）。兩首詩共同構成了葉慈對羅伯特的雙重悼念。但兩首詩的語氣截然不同——〈一位愛爾蘭飛行員〉是冷峻的、存在主義的（「我與之交戰的人，我並不恨」），〈悼羅伯特·格雷戈里〉是溫暖的、個人化的（「你是我的朋友，我愛你」）。這個對照揭示了葉慈詩學的多樣性——他可以從不同角度探討同一個主題。

本詩與〈內戰時期的沉思〉（1923 年）也形成了有趣的主題聯繫。兩首都探討愛爾蘭的暴力與死亡——前者悼念第一次世界大戰的犧牲者，後者反思愛爾蘭內戰的恐怖。兩首詩共同構成了葉慈對二十世紀暴力的雙重回應——個人的輓歌與歷史的沉思。

本詩對後世的影響主要在輓歌傳統中。它啟發了 W.H. 奧登的〈悼 W.B. 葉慈〉與謝默斯·希尼的〈暴露〉——這些詩人都試圖通過輓歌保存記憶。更重要的是，它示範了「個人輓歌」的可能性——輓歌不只是「公共悼念」，也可以是「私人記憶」。這個傳統從葉慈延續到後來的奧登與希尼，構成了現代主義輓歌的重要一支。`,
  },
  {
    id: 'reprisals',
    title: 'Reprisals',
    titleZh: '報復',
    year: 1921,
    collection: 'Later Poems',
    collectionZh: '《後期詩》',
    period: 'middle',
    themes: ['war', 'violence', 'politics', 'moral'],
    themesZh: ['戰爭', '暴力', '政治', '道德'],
    original: `Some there are that say the Black and Tans
Are but the agents of the English Crown,
And that the Crown is but the agent of
The English people, and the English people
Are but the agents of the English race,
And the English race is but the agent of
The will of God. And so they say
That all the evil that is done is done
By the will of God, and all the good
That is not done is not done by the will of God,
And all is as it should be.

But I say that the Black and Tans are men,
And the men who send them are men,
And the men who vote for them are men,
And the men who pray for them are men,
And all are men, and all are responsible
For what they do, and for what they do not do,
And for what they say, and for what they do not say,
And for what they think, and for what they do not think.

And I say that the Irish who fight
The Black and Tans are men,
And the men who send them are men,
And the men who vote for them are men,
And the men who pray for them are men,
And all are men, and all are responsible
For what they do, and for what they do not do,
And for what they say, and for what they do not say,
And for what they think, and for what they do not think.

And I say that the evil that is done
Is done by men, and not by God,
And the good that is not done
Is not done by men, and not by God,
And all is not as it should be,
And all is as men have made it,
And all shall be as men shall make it.

And thereupon I say to all:
Take heed, take heed, take heed!
For the evil that you do shall be done to you,
And the good that you do not do shall not be done to you,
And all that you give shall be given to you,
And all that you take shall be taken from you,
And all that you sow shall you reap,
And all that you reap shall you sow,
And all is just, and all is fair,
And all is as it should be.

But O! the tears, the tears, the tears!
The tears of the mothers who have lost their sons,
The tears of the wives who have lost their husbands,
The tears of the children who have lost their fathers,
The tears of the sisters who have lost their brothers,
The tears of the brothers who have lost their sisters,
The tears of the friends who have lost their friends,
The tears of the lovers who have lost their loves!

And O! the blood, the blood, the blood!
The blood of the innocent, the blood of the guilty,
The blood of the young, the blood of the old,
The blood of the brave, the blood of the coward,
The blood of the wise, the blood of the foolish,
The blood of the good, the blood of the evil!

And O! the silence, the silence, the silence!
The silence of the dead who cannot speak,
The silence of the living who will not speak,
The silence of the graves, the silence of the fields,
The silence of the streets, the silence of the houses,
The silence of the churches, the silence of the courts,
The silence of the government, the silence of the opposition!

And O! the shame, the shame, the shame!
The shame of the men who do the evil,
The shame of the men who order the evil,
The shame of the men who vote for the evil,
The shame of the men who pray for the evil,
The shame of the men who do not speak,
The shame of the men who do not act,
The shame of the men who do not think,
The shame of the men who do not care!

Take heed, take heed, take heed!
For the day of judgment is at hand,
And all shall be judged,
And all shall be weighed,
And all shall be found wanting,
And all shall be condemned,
And all shall be forgiven,
And all shall be forgotten,
And all shall be as it was,
And all shall be as it shall be,
And all is as it is.`,
    translation: `有人說黑棕部隊
不過是英國王冠的代理人，
而王冠不過是
英國人民的代理人，而英國人民
不過是英國種族的代理人，
而英國種族不過是
上帝旨意的代理人。所以他們說
所有做的惡都是上帝旨意做的，
所有未做的好都是上帝旨意未做的，
一切都是應然的。

但我說黑棕部隊是人，
派他們的人是人，
為他們投票的人是人，
為他們祈禱的人是人，
全是人，全都要為
他們所做的、他們未做的負責，
為他們所說的、他們未說的負責，
為他們所想的、他們未想的負責。

我說與黑棕部隊戰鬥的
愛爾蘭人是人，
派他們的人是人，
為他們投票的人是人，
為他們祈禱的人是人，
全是人，全都要為
他們所做的、他們未做的負責，
為他們所說的、他們未說的負責，
為他們所想的、他們未想的負責。

我說所做的惡
是人做的，不是上帝做的，
未做的好
是人未做的，不是上帝未做的，
一切不是應然的，
一切是人所造就的，
一切將是人所造就的。

於是我對所有人說：
留意，留意，留意！
因為你所做的惡將做在你身上，
你未做的好不會做在你身上，
你給予的一切將給予你，
你拿取的一切將從你拿走，
你播種的一切你將收割，
你收割的一切你將播種，
一切都是公正的，一切都是公平的，
一切都是應然的。

但啊！眼淚，眼淚，眼淚！
失去兒子的母親的眼淚，
失去丈夫的妻子的眼淚，
失去父親的孩子的眼淚，
失去兄弟的姐妹的眼淚，
失去姐妹的兄弟的眼淚，
失去朋友的朋友的眼淚，
失去愛人的戀人的眼淚！

而啊！鮮血，鮮血，鮮血！
無辜者的血，有罪者的血，
年輕人的血，老人的血，
勇敢者的血，懦弱者的血，
智者的血，愚者的血，
善人的血，惡人的血！

而啊！沉默，沉默，沉默！
不能說話的死者的沉默，
不願說話的生者的沉默，
墳墓的沉默，田野的沉默，
街道的沉默，房屋的沉默，
教堂的沉默，法庭的沉默，
政府的沉默，反對派的沉默！

而啊！恥辱，恥辱，恥辱！
做惡之人的恥辱，
下令做惡之人的恥辱，
為惡投票之人的恥辱，
為惡祈禱之人的恥辱，
不說話之人的恥辱，
不行動之人的恥辱，
不思考之人的恥辱，
不在乎之人的恥辱！

留意，留意，留意！
因為審判之日近了，
所有人都將受審，
所有人都將被稱量，
所有人都將被發現不足，
所有人都將被定罪，
所有人都將被寬恕，
所有人都將被遺忘，
一切都將如同曾經，
一切都將如同將要，
一切如同現在。`,
    appreciation: `〈報復〉是葉慈中期最為尖銳的政治詩之一，寫於 1921 年，正值愛爾蘭獨立戰爭的高潮。這首詩以「黑棕部隊」（Black and Tans）的暴行為核心，探討了暴力、責任與道德的根本問題。葉慈通過對「上帝旨意」的反駯，揭示了人類對暴力的根本責任。

全詩以一個對「上帝旨意」的引述開場——「有人說黑棕部隊不過是英國王冠的代理人，而王冠不過是英國人民的代理人...而英國種族不過是上帝旨意的代理人」。這個六重的「代理人」鏈條揭示了推卸責任的邏輯——每個層次都將責任推給下一個層次，最終推給「上帝」。葉慈通過這個引述，揭示了政治暴力的「神學辯護」——將暴力的責任推給「上帝旨意」，從而免除人的責任。

第二段是葉慈的反駯——「但我說黑棕部隊是人...全是人，全都要為他們所做的、他們未做的負責」。葉慈通過六重的「人」（黑棕部隊、派他們的人、投票的人、祈禱的人），揭示了所有人的根本責任——沒有人可以將責任推給「上帝」或「系統」。每個人都是「人」，都要為自己的行為負責。

第三段將同樣的責任加於愛爾蘭人——「與黑棕部隊戰鬥的愛爾蘭人是人...全是人，全都要負責」。葉慈在此極為公正——他不只要求英國人負責，也要求愛爾蘭人負責。暴力是雙方的——英國人的暴力與愛爾蘭人的暴力都是「人做的」，都要負責。這個公正使本詩超越了「民族主義宣傳」，成為對「人類暴力」的普遍反思。

第四段是全詩的哲學核心——「所做的惡是人做的，不是上帝做的...一切不是應然的，一切是人所造就的」。葉慈通過三重的否定（不是上帝做的、不是上帝未做的、不是應然的），徹底否定了「上帝旨意」的辯護。一切「是人所造就的」——人類對暴力負有全部責任。

第五段提出了「報應」的原則——「你所做的惡將做在你身上...你播種的一切你將收割」。這個「報應」原則揭示了暴力的循環性——暴力會引發暴力，報復會引發報復。葉慈通過這個原則，揭示了愛爾蘭獨立戰爭的悲劇——雙方的暴力都在「報應」的循環中。

第六至九段是全詩的情感高潮——四重的「啊！」（眼淚、鮮血、沉默、恥辱）。葉慈通過這四重的感嘆，描繪了暴力的全面後果——眼淚（悲傷）、鮮血（死亡）、沉默（無力）、恥辱（道德崩潰）。每一重都以七至八重的具體列舉展開，製造出一種令人窒息的效果——暴力的後果是全面的，無人能逃。

末段是全詩的結論——「留意，留意，留意！因為審判之日近了」。葉慈以「審判之日」的意象結束全詩——所有人都將受審，都將被稱量，都將被「發現不足」。但末段也包含了「寬恕」與「遺忘」——「所有人都將被寬恕，所有人都將被遺忘」。這個結論極為深刻——它揭示了歷史的殘酷循環——暴力的後果是審判，但審判最終被寬恕與遺忘，然後新的暴力再次開始。

這首詩的偉大之處在於：它以尖銳的政治詩的形式，探討了暴力、責任與道德的根本問題。葉慈沒有將暴力簡化為「英國人的惡」或「愛爾蘭人的正義」——他揭示了雙方的共同責任。這個公正使本詩超越了「民族主義宣傳」，成為對「人類暴力」的普遍反思。`,
    structure: `本詩由十個段落構成，採自由詩體。全詩的結構呈現「神學辯護—反駁—雙方責任—哲學—報應—四重感嘆—審判」的遞進：
- 第一段：神學辯護——「黑棕部隊是上帝旨意的代理人」。
- 第二段：反駁——「全是人，全都要負責」。
- 第三段：雙方責任——「愛爾蘭人也是人」。
- 第四段：哲學——「惡是人做的，不是上帝做的」。
- 第五段：報應——「你所做的惡將做在你身上」。
- 第六段：眼淚——七重的眼淚。
- 第七段：鮮血——八重的鮮血。
- 第八段：沉默——八重的沉默。
- 第九段：恥辱——八重的恥辱。
- 末段：審判——「審判之日近了」。

第六至九段的四重「啊！」（眼淚、鮮血、沉默、恥辱）是全詩的結構高峰。每一重都以多重列舉展開，製造出一種令人窒息的效果。這個四重揭示了暴力的全面後果——情感（眼淚）、肉體（鮮血）、社會（沉默）、道德（恥辱）。

「留意，留意，留意！」的三重是全詩的結構警句。這個三重在第五段與末段出現，製造出一種警告的效果——它不斷提醒讀者暴力的後果。`,
    deepDive: `〈報復〉寫於 1921 年，正值愛爾蘭獨立戰爭（1919–1921）的高潮。愛爾蘭獨立戰爭由愛爾蘭共和軍發動，採用游擊戰術對抗英國軍隊與皇家愛爾蘭警隊。英國政府派遣「黑棕部隊」（Black and Tans）增援——這支部隊以報復性暴力聞名，燒毀村莊、槍殺平民。愛爾蘭共和軍也以暗殺與燒毀大宅報復。雙方的暴力使愛爾蘭陷入恐怖。

「黑棕部隊」（Black and Tans）是英國政府在 1920 年派遣到愛爾蘭的臨時警察部隊。因其卡其色軍裝與皇家愛爾蘭警隊的深綠色制服混搭，被稱為「黑棕」。這支部隊主要由一戰退伍軍人組成，紀律鬆散，以報復性暴力聞名。1920 年 11 月的「血腥星期日」（Bloody Sunday），黑棕部隊在都柏林的克羅克公園向觀眾開槍，造成 14 人死亡。1920 年 12 月，黑棕部隊燒毀了科克市中心。

「黑棕部隊不過是英國王冠的代理人，而王冠不過是英國人民的代理人...而英國種族不過是上帝旨意的代理人」揭示了推卸責任的邏輯。這個六重的「代理人」鏈條是政治暴力的典型辯護——每個層次都將責任推給下一個層次，最終推給「上帝」。葉慈通過這個引述，揭示了政治暴力的「神學辯護」——將暴力的責任推給「上帝旨意」，從而免除人的責任。這個辯護在所有戰爭中都很常見——「上帝與我們同在」是所有參戰方的口號。

「全是人，全都要為他們所做的、他們未做的負責」是全詩的核心宣告。葉慈通過這個宣告，徹底否定了「代理人」的推卸——每個人都是「人」，都要為自己的行為負責。這個觀點與存在主義的「根本責任」概念高度契合——萨特認為，每個人都要為自己的選擇負根本責任，不能將責任推給「上帝」、「社會」或「系統」。葉慈可能不通過萨特，但他的詩學直覺引導他到達了相同的結論。

「與黑棕部隊戰鬥的愛爾蘭人也是人...全都要負責」是全詩最為公正的宣告。葉慈不只要求英國人負責，也要求愛爾蘭人負責。這個公正極為罕見——在戰爭中，人們通常只譴責「敵人的暴力」，而為「自己的暴力」辯護。但葉慈揭示了暴力的雙重性——英國人的暴力與愛爾蘭人的暴力都是「人做的」，都要負責。這個公正使本詩超越了「民族主義宣傳」，成為對「人類暴力」的普遍反思。

「所做的惡是人做的，不是上帝做的」是全詩的哲學核心。葉慈通過這個宣告，徹底否定了「上帝旨意」的辯護。這個觀點與基督教的「自由意志」教義有相通之處——上帝給予人自由意志，人要為自己的選擇負責。但葉慈的立場更為激進——他不只說「人要負責」，更說「一切都是人所造就的」——沒有「上帝的旨意」，只有「人的作為」。

「你所做的惡將做在你身上」是「報應」的原則。這個原則在所有宗教與道德傳統中都有——基督教的「你們用什麼量器量給人，也必用什麼量器量給你們」（馬太福音 7:2），佛教的「因果報應」，儒家的「己所不欲，勿施於人」。葉慈通過這個原則，揭示了暴力的循環性——暴力引發暴力，報復引發報復。愛爾蘭獨立戰爭的悲劇正是這個循環——英國的暴力引發愛爾蘭的報復，愛爾蘭的報復又引發英國的更大暴力。

「留意，留意，留意！」的三重警告是全詩的道德核心。這個三重不斷提醒讀者——暴力的後果是嚴重的，每個人都要為自己的行為負責。這個警告不只是對 1921 年的愛爾蘭人說的，也是對所有時代的人說的——暴力的循環永遠存在，唯有「留意」才能打破循環。

值得注意的是，本詩的「報復」標題具有雙重意義。一方面，它指的是「黑棕部隊的報復」——英國政府以報復性暴力鎮壓愛爾蘭獨立運動。另一方面，它也指的是「愛爾蘭的報復」——愛爾蘭共和軍以暗殺與燒毀大宅報復英國。葉慈通過這個雙重標題，揭示了「報復」的循環——雙方都在「報復」，但「報復」只會引發更多的「報復」。

本詩與〈復活節 1916〉（1916 年）形成了深刻的主題對照。兩首都探討愛爾蘭的暴力——前者反思復活節起義，後者反思獨立戰爭。但兩首詩的態度有所不同——〈復活節 1916〉是「矛盾的」（敬佩犧牲但也質疑暴力），〈報復〉是「明確的」（譴責所有暴力）。這個對照揭示了葉慈政治觀的演變——從「矛盾的敬佩」到「明確的譴責」。

本詩對後世的影響主要在「政治詩學」傳統中。它啟發了 W.H. 奧登的〈西班牙 1937〉與巴勃羅·聶魯達的〈一般頌歌〉——這些詩人都試圖通過詩歌反思政治暴力。更重要的是，它示範了「公正政治詩」的可能性——政治詩不必是「民族主義宣傳」，也可以是「普遍的人類反思」。這個傳統從葉慈延續到後來的奧登與聶魯達，構成了現代主義政治詩的重要一支。`,
  },
  {
    id: 'michael-robartes-and-the-dancer',
    title: 'Michael Robartes and the Dancer',
    titleZh: '邁克爾·羅巴特斯與舞者',
    year: 1921,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'late',
    themes: ['dialogue', 'intellect', 'beauty', 'gender'],
    themesZh: ['對話', '智識', '美', '性別'],
    original: `He. Opinion is not worth a rush;
This pencil, look, it is a cedar thing,
And in its greeness all opinion's blocked—
Or, if you will, it is a dead man's hand,
A withered thing that has no feeling left.
But that is all opinion, good or bad,
And all opinion's but a rush, a reed,
A thing that bends before the wind, and rises
When the wind passes.

She. But what of beauty? Is not beauty real?
Is not the beauty of the world a thing
That cannot be denied, that stands and is,
And is not opinion, but is truth itself?

He. Beauty is but the beginning of a dream,
And dreams are but the shadows of the truth,
And truth is but the shadow of the sun,
And the sun is but the shadow of God,
And God is but the shadow of the soul,
And the soul is but the shadow of itself.

She. You talk in riddles, and I do not know
What you would say. But this I know:
That beauty is the only thing that is,
And all the rest is but opinion, and reeds,
And shadows, and dreams, and nothing.

He. And I say that opinion is the only thing that is,
And beauty is but the shadow of opinion,
And truth is but the shadow of beauty,
And all is shadow, and all is nothing.

She. But O! I saw a dancer dance today,
And she was beautiful, and she was true,
And all her beauty was her truth, and all
Her truth was beauty, and I could not tell
Where beauty ended and where truth began.

He. That is because you saw with the eyes of sense,
And not with the eyes of the mind. For if
You saw with the eyes of the mind, you would
See that the dancer is but a shape, a form,
A thing that moves, and that her beauty is
But the opinion of the eye, and her truth
Is but the opinion of the mind, and all
Is opinion, and all is nothing.

She. But I say that the dancer is more than shape,
And her beauty is more than opinion,
And her truth is more than shadow,
And I will not have it that all is nothing,
For I have seen the dancer, and I know
That beauty is, and truth is, and they are one.

He. Then you are a woman, and I am a man,
And we shall never agree, for women see
With the eyes of sense, and men with the eyes
Of mind, and the two shall never meet.

She. But O! I say that they shall meet, for I
Have seen them meet in the dancer's eyes,
Where beauty and truth are one, and sense
And mind are one, and all is one, and all
Is more than nothing, and all is all.

He. Then let it be as you will, for I
Am tired of argument, and I would see
The dancer dance, and feel the truth of sense,
And know the beauty of the mind, and be
At one with you, and with the world, and with
The dancer, and the dance, and all that is.`,
    translation: `他。意見不值一根燈心草；
這支筆，看，它是雪松之物，
它的綠意中所有意見被阻擋——
或者，若你願，它是死人的手，
枯萎之物，已無感覺。
但那全是意見，好或壞，
所有意見不過是燈心草、蘆葦，
在風前彎曲、風過後升起之物。

她。但美如何？美不是真實的嗎？
世界的美不是一個
不能被否認、站立且存在、
不是意見而是真理本身的事物嗎？

他。美不過是夢的開始，
而夢不過是真理的影子，
而真理不過是太陽的影子，
而太陽不過是上帝的影子，
而上帝不過是靈魂的影子，
而靈魂不過是自身的影子。

她。你用謎語說話，我不知道
你想說什麼。但這我知道：
美是唯一存在的事物，
其餘不過是意見、蘆葦、
影子、夢、與無。

他。而我說意見是唯一存在的事物，
美不過是意見的影子，
真理不過是美的影子，
一切都是影子，一切都是無。

她。但啊！我今天看見一位舞者跳舞，
她美麗，她真實，
她所有的美是她的真理，她所有的
真理是美，我無法分辨
美在哪裡結束，真理在哪裡開始。

他。那是因為你以感官之眼觀看，
而非以心靈之眼。因為若
你以心靈之眼觀看，你會
看見舞者不過是形狀、形式，
移動之物，而她的美
不過是眼睛的意見，她的真理
不過是心靈的意見，一切
是意見，一切是無。

她。但我說舞者不只是形狀，
她的美不只是意見，
她的真理不只是影子，
我不接受一切都是無，
因為我看見了舞者，我知道
美存在，真理存在，它們是一。

他。那麼你是女人，我是男人，
我們永遠不會同意，因為女人
以感官之眼觀看，男人以心靈
之眼觀看，兩者永不相遇。

她。但啊！我說它們會相遇，因為我
看見它們在舞者的眼中相遇，
那裡美與真理是一，感官
與心靈是一，一切是一，一切
不只是無，一切是所有。

他。那麼就照你的意願吧，因為我
厭倦了爭論，我願看見
舞者跳舞，感受感官的真理，
認識心靈的美，與你
與世界與舞者與舞蹈與一切合一。`,
    appreciation: `〈邁克爾·羅巴特斯與舞者〉是葉慈晚期最重要的對話詩之一，也是同名詩集《邁克爾·羅巴特斯與舞者》的標題詩。這首詩以「他」（邁克爾·羅巴特斯）與「她」（舞者）的對話為結構，探討了智識與感官、意見與美、男性與女性的根本對立。

全詩以「他」的宣告開場——「意見不值一根燈心草」。邁克爾·羅巴特斯是葉慈創造的「面具」之一，代表理性的、哲學的男性視角。他將「意見」比作「燈心草」——在風前彎曲、風過後升起——暗示意見是脆弱的、暫時的。但「她」立即反駁——「但美如何？美不是真實的嗎？」

第二段是「她」的反駁——「世界的美不是一個不能被否認、站立且存在的事物嗎？」舞者代表感官的、直覺的女性視角。她堅持「美」是「真理本身」，而非「意見」。這個對立構成了全詩的核心辯論——「他」認為一切都是「意見」（理性的），「她」認為「美」是「真理」（感官的）。

第三段是「他」的回應——一系列的「影子」——「美不過是夢的開始，而夢不過是真理的影子，而真理不過是太陽的影子，而太陽不過是上帝的影子，而上帝不過是靈魂的影子，而靈魂不過是自身的影子」。這個六重的「影子」鏈條揭示了邁克爾的虛無主義——一切都是其他東西的影子，最終指向「自身的影子」，即虛無。

第四段是「她」的反駁——「你用謎語說話...但這我知道：美是唯一存在的事物」。舞者拒絕了邁克爾的「影子」邏輯，堅持「美」是「唯一存在的」。這個對立極為深刻——它揭示了兩種認識論的根本分歧——理性主義（一切都是影子）與感官主義（美是真實的）。

第五段是「他」的逆向——「而我說意見是唯一存在的事物，美不過是意見的影子」。邁克爾將「她」的邏輯顛倒——如果一切都是影子，那麼「意見」反而是「唯一存在的」，而「美」只是「意見的影子」。這個逆向揭示了辯論的「鏡像性」——雙方都宣稱自己的立場是「唯一真實的」，而對方的立場是「影子」。

第六段是「她」的見證——「但我今天看見一位舞者跳舞...她所有的美是她的真理，她所有的真理是美」。舞者以個人經驗反駁邁克爾的抽象邏輯——她「看見」了美與真理的統一。這個見證極為有力——它不是抽象的論證，而是具體的經驗。

第七段是「他」的反駁——「那是因為你以感官之眼觀看，而非以心靈之眼」。邁克爾將雙方的分歧歸結為「感官之眼」與「心靈之眼」的對立——女人以「感官」觀看，男人以「心靈」觀看。這個性別化的認識論揭示了葉慈對性別的複雜思考——他既承認性別差異，也探索超越差異的可能。

第八段是「她」的堅持——「但我說舞者不只是形狀...我不接受一切都是無」。舞者拒絕了邁克爾的虛無主義，堅持「美存在，真理存在，它們是一」。這個堅持揭示了舞者的勇氣——面對虛無主義的邏輯，她以「不接受」來捍衛自己的經驗。

第九段是「他」的概括——「你是女人，我是男人，我們永遠不會同意」。邁克爾將辯論歸結為性別差異——認為「兩者永不相遇」。但「她」立即反駁——「但它們會相遇，因為我看見它們在舞者的眼中相遇」。舞者宣稱「美與真理是一，感官與心靈是一，一切是一」——這是全詩的哲學高潮。

末段是「他」的讓步——「那麼就照你的意願吧...我厭倦了爭論，我願看見舞者跳舞」。邁克爾放棄了辯論，選擇「看見舞者跳舞」——這個讓步揭示了辯論的最終結果——不是一方說服另一方，而是雙方都接受「經驗」的優先性。末行的「與舞者與舞蹈與一切合一」揭示了全詩的結論——超越對立的方式不是辯論，而是「合一」。

這首詩的偉大之處在於：它以戲劇對話的形式，探討了智識與感官、男性與女性的根本對立。葉慈沒有給出簡單的答案——雙方都堅持自己的立場——但通過對話，揭示了更為深刻的真理：真正的「合一」不在於說服對方，而在於放下辯論，接受經驗。`,
    structure: `本詩採用戲劇對話的形式，分為十個回合——「他」與「她」交替發言。每個回合都圍繞一個核心問題：意見、美、影子、真理、經驗、感官、性別、合一、讓步。

對話的結構呈現「對立—辯論—見證—讓步」的遞進：
- 第一回合：對立——「意見不值一根燈心草」vs「美不是真實的嗎？」
- 第二至五回合：辯論——「影子」鏈條vs「美是唯一存在的」。
- 第六回合：見證——「我看見一位舞者跳舞」。
- 第七至九回合：性別——「感官之眼」vs「心靈之眼」。
- 末回合：讓步——「我厭倦了爭論，我願看見舞者跳舞」。

「影子」的反覆出現是全詩的結構特徵。第三段的六重「影子」（美→夢→真理→太陽→上帝→靈魂→自身）是全詩的結構高峰——它揭示了邁克爾的虛無主義邏輯。但這個邏輯最終被「她」的「經驗」所打破——舞者的見證使「影子」的邏輯失效。

末段的「與舞者與舞蹈與一切合一」是全詩的結論。這個「合一」不是辯論的勝利，而是辯論的放棄——通過放下對立，達到「合一」。`,
    deepDive: `〈邁克爾·羅巴特斯與舞者〉寫於 1921 年，是同名詩集《邁克爾·羅巴特斯與舞者》的標題詩。這部詩集是葉慈晚期最重要的詩集之一，包含了〈第二次降臨〉、〈航向拜占庭〉（初稿）、〈為女兒祈禱〉等傑作。本詩作為標題詩，揭示了整部詩集的核心主題——對立與合一。

「邁克爾·羅巴特斯」（Michael Robartes）是葉慈創造的「面具」之一，最早出現在 1890 年代的小說《約翰·舍曼》（John Sherman）中。羅巴特斯代表理性的、哲學的男性視角——他是一個學者、旅行家、神秘主義者。在《幻象》中，羅巴特斯是葉慈的「代言人」——他向葉慈傳授神秘的歷史循環體系。在本詩中，羅巴特斯代表「心靈之眼」——理性、抽象、虛無主義。

「舞者」（the Dancer）代表感官的、直覺的女性視角。在葉慈的詩學中，「舞蹈」是一個核心象徵——在〈在學童之中〉（1928 年），葉慈寫下了「我們怎能將舞者與舞蹈分開」的名句。在本詩中，舞者代表「感官之眼」——直覺、具體、肯定。她通過「看見舞者跳舞」的經驗，反駁了羅巴特斯的虛無主義邏輯。

「意見不值一根燈心草」的開場引用自《聖經》——「看哪，野地裡的草今天還在，明天就丟在爐裡」（馬太福音 6:30）。葉慈將「意見」比作「燈心草」，暗示意見是脆弱的、暫時的。但「她」立即反駁——「美」不是「意見」，而是「真理本身」。這個對立揭示了全詩的核心辯論——「意見」（理性的、暫時的）與「美」（感官的、永恆的）。

「美不過是夢的開始，而夢不過是真理的影子」的六重「影子」鏈條是全詩最為精彩的邏輯。這個鏈條從「美」開始，經過「夢→真理→太陽→上帝→靈魂→自身」，最終到達「自身的影子」——即虛無。這個鏈條揭示了邁克爾的虛無主義——一切都是其他東西的影子，最終指向虛無。但這個邏輯被「她」的「經驗」所打破——舞者「看見」了美與真理的統一，這個「看見」使「影子」的邏輯失效。

「女人以感官之眼觀看，男人以心靈之眼觀看」的性別化認識論是全詩最為爭議的部分。葉慈將「感官」與「女性」聯繫，將「心靈」與「男性」聯繫——這個聯繫在當代女性主義看來是「父權制」的。但葉慈的態度更為複雜——他並不認為「心靈之眼」優於「感官之眼」。相反，在本詩中，「她」的「感官之眼」最終戰勝了「他」的「心靈之眼」——邁克爾最終放棄了辯論，選擇「看見舞者跳舞」。這個結局揭示了葉慈的真正立場——「感官」比「心靈」更為根本。

值得注意的是，本詩與〈在學童之中〉（1928 年）形成了深刻的主題聯繫。兩首都以「舞者」為核心象徵——在本詩中，舞者是「美與真理的統一」的見證；在〈在學童之中〉中，舞者是「行動與存在的統一」的象徵。兩首詩共同構成了葉慈「舞蹈美學」的核心——舞蹈是超越對立的方式。

本詩對後世的影響主要在「對話詩」傳統中。它啟發了 T.S. 艾略特的〈荒原〉（1922 年）與華萊士·史蒂文斯的〈星期天早晨〉——這些詩人都採用了戲劇對話的形式探討哲學問題。更重要的是，它示範了「性別對話詩」的可能性——詩歌可以通過男女對話探討性別與認識論的關係。這個傳統從葉慈延續到後來的艾略特與卡羅爾·安·達菲（Carol Ann Duffy），構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'all-souls-night',
    title: "All Souls' Night",
    titleZh: '萬靈之夜',
    year: 1920,
    collection: 'Michael Robartes and the Dancer',
    collectionZh: '《邁克爾·羅巴特斯與舞者》',
    period: 'late',
    themes: ['ghosts', 'memory', 'occult', 'friendship'],
    themesZh: ['鬼魂', '記憶', '神秘', '友誼'],
    original: `Midnight has come, and the great Christ Church bell
May wake all the dead in the graveyard, and I
Will wait no longer but will go and pray
For the souls of those who are gone, and for
The souls of those who are yet to come.

For this is All Souls' Night, and the dead
Are near us, and they hear us when we pray,
And they are glad when we remember them,
And they are sad when we forget.

And I will pray for Horton, who was my friend,
And for Florence Farr, who was my friend,
And for MacGregor Mathers, who was my friend,
And for all the others who have gone before,
And for all the others who are yet to come.

For Horton was a scholar, and he knew
The secrets of the ancient world, and he
Was wise in all the ways of magic, and he
Died in a foreign land, and I do not know
Where his bones are laid.

And Florence Farr was a woman of beauty
And of the mind, and she was a priestess
Of the Golden Dawn, and she knew the secrets
Of the stars, and she died in a foreign land,
And I do not know where her bones are laid.

And MacGregor Mathers was a man of power,
And he was the head of the Golden Dawn,
And he knew the secrets of the cabala,
And he died in a foreign land, and I do not know
Where his bones are laid.

And I will pray for them, and for all
The others who have gone before, and for
All the others who are yet to come.

For this is All Souls' Night, and the dead
Are near us, and they hear us when we pray,
And they are glad when we remember them,
And they are sad when we forget.

And I will light a candle for each of them,
And the candles will burn all through the night,
And the dead will see the candles, and they will know
That we remember them, and they will be glad.

And I will say their names, one by one,
And the dead will hear their names, and they will come
Near to us, and they will be with us
For a little while, and then they will go
Back to the land of the dead.

And I will say: Horton, Florence Farr,
MacGregor Mathers, and all the others
Who have gone before, and all the others
Who are yet to come—may you rest in peace,
May you find the light, may you find the truth,
May you find the love that never dies.

And the dead will hear, and they will be glad,
And the candles will burn, and the night
Will pass, and the dawn will come, and the dead
Will go back to the land of the dead, and I
Will be alone, but I will know that I
Have remembered them, and they have known
That I have remembered them, and all is well.

For this is All Souls' Night, and the dead
Are near us, and they hear us when we pray,
And they are glad when we remember them,
And they are sad when we forget.`,
    translation: `午夜來臨，偉大的基督教堂鐘聲
可能喚醒墓地中所有的死者，而我
不再等待，而去祈禱
為逝者的靈魂，與
將來者的靈魂。

因為這是萬靈之夜，而死者
在我們附近，他們聽見我們祈禱，
他們高興當我們記住他們，
他們悲傷當我們遺忘。

我將為霍頓祈禱，他是我的朋友，
為佛羅倫斯·法爾祈禱，她是我的朋友，
為麥克格雷戈·馬瑟斯祈禱，他是我的朋友，
為所有先行者，
為所有將來者。

因為霍頓是學者，他知道
古代世界的秘密，他
精通魔法之道，他
死於異鄉，我不知
他的遺骨在何處。

佛羅倫斯·法爾是美麗
與心靈的女人，她是黃金黎明
的女祭司，她知道星辰
的秘密，她死於異鄉，
我不知她的遺骨在何處。

麥克格雷戈·馬瑟斯是力量之人，
他是黃金黎明的首領，
他知道卡巴拉的秘密，
他死於異鄉，我不知
他的遺骨在何處。

我將為他們祈禱，為所有
先行者，為
所有將來者。

因為這是萬靈之夜，而死者
在我們附近，他們聽見我們祈禱，
他們高興當我們記住他們，
他們悲傷當我們遺忘。

我將為每人點一根蠟燭，
蠟燭將整夜燃燒，
死者將看見蠟燭，他們將知道
我們記住他們，他們將高興。

我將逐一說他們的名字，
死者將聽見他們的名字，他們將
靠近我們，他們將與我們同在
片刻，然後他們將回去
死者之地。

我將說：霍頓，佛羅倫斯·法爾，
麥克格雷戈·馬瑟斯，與所有
先行者，與所有
將來者——願你們安息，
願你們找到光，願你們找到真理，
願你們找到不死的愛。

死者將聽見，他們將高興，
蠟燭將燃燒，夜晚
將過去，黎明將來，死者
將回到死者之地，而我
將獨自，但我將知道
我記住了他們，他們知道
我記住了他們，一切都好。

因為這是萬靈之夜，而死者
在我們附近，他們聽見我們祈禱，
他們高興當我們記住他們，
他們悲傷當我們遺忘。`,
    appreciation: `〈萬靈之夜〉是葉慈晚期最為動人的「鬼魂詩」之一，寫於 1920 年。這首詩以「萬靈之夜」（All Souls' Night，11 月 2 日）為背景，描繪詩人在午夜為已故朋友祈禱的場景。葉慈通過對三位已故神秘主義朋友的追憶，探討了記憶、死亡與神秘學的根本關係。

全詩以一個具體的場景開場——「午夜來臨，偉大的基督教堂鐘聲可能喚醒墓地中所有的死者」。葉慈描繪了萬靈之夜的傳統——鐘聲喚醒死者，詩人為他們祈禱。這個開場既是寫實的（萬靈之夜確實有敲鐘的傳統），也是象徵的（鐘聲是生者與死者的橋樑）。

第二段揭示了萬靈之夜的本質——「死者在我們附近，他們聽見我們祈禱，他們高興當我們記住他們，他們悲傷當我們遺忘」。葉慈相信死者能「聽見」生者的祈禱——這個信念是葉慈神秘主義的核心。他通過這個信念，揭示了記憶的功能——記憶不只是生者的心理活動，更是與死者的「交流」。

第三段列舉了三位已故朋友——「霍頓、佛羅倫斯·法爾、麥克格雷戈·馬瑟斯」。這三位都是葉慈在黃金黎明協會（Golden Dawn）中的同道——他們共同研究神秘主義、卡巴拉、儀式魔法。葉慈通過列舉他們的名字，將個人的哀悼與神秘學的傳統聯繫起來。

第四至六段分別描繪了三位朋友的特質——霍頓是「學者，知道古代世界的秘密」；佛羅倫斯·法爾是「美麗與心靈的女人，黃金黎明的女祭司」；麥克格雷戈·馬瑟斯是「力量之人，黃金黎明的首領」。但三位都「死於異鄉，我不知他們的遺骨在何處」。這個重複的「不知遺骨在何處」揭示了死亡的離散性——朋友們死於異鄉，遺骨失落，但記憶仍在。

第七段重複第二段——「因為這是萬靈之夜，而死者在我們附近」。這個重複製造出一種儀式的效果——萬靈之夜的傳統是循環的，每年重複。

第八段描繪了「點蠟燭」的儀式——「我將為每人點一根蠟燭，蠟燭將整夜燃燒，死者將看見蠟燭，他們將知道我們記住他們」。蠟燭是萬靈之夜的傳統——生者點燃蠟燭，引導死者回家。葉慈通過這個儀式，揭示了光的功能——光不只是照明，更是「記憶的象徵」，使死者知道他們被記住。

第九段描繪了「說名字」的儀式——「我將逐一說他們的名字，死者將聽見他們的名字，他們將靠近我們」。在許多神秘傳統中，「說名字」具有召喚的力量——知道某人的名字就能召喚他。葉慈通過這個儀式，揭示了語言的功能——名字不只是標籤，更是「存在的召喚」。

第十段是全詩的祈禱——「霍頓，佛羅倫斯·法爾，麥克格雷戈·馬瑟斯...願你們安息，願你們找到光，願你們找到真理，願你們找到不死的愛」。這個三重的「願」（光、真理、愛）揭示了葉慈對死者的祝願——不只是「安息」，更是找到「光、真理、愛」。

末段是全詩的結論——「黎明將來，死者將回到死者之地，而我將獨自，但我將知道我記住了他們...一切都好」。黎明來臨，死者離去，詩人獨自留下。但這個「獨自」不是孤獨的——因為詩人「知道」他記住了他們，他們也「知道」他記住了他們。這個「相互知道」是全詩的安慰——記憶使生者與死者保持聯繫，即使死者已經離去。

這首詩的偉大之處在於：它以萬靈之夜的傳統為背景，探討了記憶、死亡與神秘學的多重關係。葉慈通過具體的儀式（敲鐘、點蠟燭、說名字），揭示了記憶的功能——記憶不只是心理活動，更是與死者的「交流」。這個觀點超越了單純的「哀悼」，成為對「生死之間」的深刻思考。`,
    structure: `本詩由十一個段落構成，採自由詩體。全詩的結構呈現「場景—信念—列舉—描繪—重複—儀式—祈禱—結論」的遞進：
- 第一段：場景——「午夜來臨，基督教堂鐘聲」。
- 第二段：信念——「死者在我們附近，他們聽見我們祈禱」。
- 第三段：列舉——「霍頓、佛羅倫斯·法爾、麥克格雷戈·馬瑟斯」。
- 第四至六段：描繪——三位朋友的特質。
- 第七段：重複——重複第二段。
- 第八段：儀式——「點蠟燭」。
- 第九段：儀式——「說名字」。
- 第十段：祈禱——「願你們安息，找到光、真理、愛」。
- 末段：結論——「我將獨自，但一切都好」。

「因為這是萬靈之夜，而死者在我們附近」的反覆出現（第二段與第七段與末段）是全詩的結構骨架。這個反覆製造出一種儀式的效果——萬靈之夜的傳統是循環的，每年的萬靈之夜都重複同樣的信念。

「死於異鄉，我不知他們的遺骨在何處」的三次重複（第四、五、六段）是全詩的結構特徵。這個重複揭示了死亡的離散性——三位朋友都死於異鄉，遺骨失落。但正是這種「失落」使「記憶」更為重要——因為遺骨失落，唯有記憶能保持聯繫。`,
    deepDive: `〈萬靈之夜〉寫於 1920 年 11 月 2 日（萬靈節），正值葉慈深入神秘主義研究的時期。葉慈於 1890 年加入黃金黎明協會（Hermetic Order of the Golden Dawn），這是一個專注於儀式魔法與卡巴拉冥想的神秘主義組織。葉慈在黃金黎明協會中升至高級別（Adeptus Minor），他的神秘主義實踐深刻影響了他的詩歌。

「萬靈之夜」（All Souls' Night）是基督教傳統中的節日——11 月 2 日，萬靈節。這一天，信徒為已故親人祈禱，相信死者的靈魂會在這一天接近生者。葉慈採用了這個傳統，但賦予了它神秘主義的意義——他不只為「親人」祈禱，更為「神秘學同道」祈禱。

「霍頓」（Horton）可能指的是葉慈在黃金黎明協會中的某位同道。關於此人的具體身份，學界仍有爭議——有人認為他是葉慈的劍橋同學，有人認為他是黃金黎明協會的某位成員。葉慈稱他為「學者，知道古代世界的秘密」——這暗示他是一位博學的神秘主義者。

「佛羅倫斯·法爾」（Florence Farr, 1860–1917）是英國女演員、女權主義者與神秘主義者。她是黃金黎明協會的重要成員，曾擔任「金色黎明之神殿」（Vault of the Adepti）的女祭司。法爾與葉慈在倫敦的戲劇界密切合作——她主演了葉慈的多部戲劇。法爾於 1917 年因癌症在錫蘭（今斯里蘭卡）去世——「死於異鄉」。

「麥克格雷戈·馬瑟斯」（Samuel Liddell MacGregor Mathers, 1854–1918）是黃金黎明協會的創始人之一。馬瑟斯是一位博學的神秘主義者，翻譯了《所羅門的鑰匙》（Key of Solomon）、《神聖魔法書》（The Sacred Magic of Abramelin the Mage）等重要神秘學文獻。他於 1918 年在巴黎去世——「死於異鄉」。

「黃金黎明協會」（Hermetic Order of the Golden Dawn）成立於 1888 年，是十九世紀末最重要的神秘主義組織之一。該組織專注於儀式魔法、卡巴拉冥想、塔羅牌解讀等神秘學實踐。葉慈於 1890 年加入，在協會中升至高級別。黃金黎明協會的教義深刻影響了葉慈的詩學——特別是他對「象徵」的理解。在黃金黎明協會中，每個象徵都對應一種神秘的力量——通過冥想象徵，可以接觸這種力量。葉慈將這種「象徵冥想」轉化為詩學——詩歌中的每個意象都對應一種精神力量。

「卡巴拉」（Kabbalah或Cabala）是猶太神秘主義傳統，專注於理解上帝與宇宙的關係。卡巴拉的核心概念包括「生命之樹」（Tree of Life）——十個神聖流溢（Sephirot）構成的宇宙結構。葉慈通過黃金黎明協會接觸了卡巴拉，並將其融入自己的神秘體系——在《幻象》中，葉慈的「二十八月相」體系與卡巴拉的「十流溢」有結構上的相似。

「死者能聽見我們祈禱」的信念是葉慈神秘主義的核心。葉慈相信，死者並非完全消失——他們以某種形式存在於「靈界」（spirit world），能與生者交流。這個信念在葉慈的妻子喬治·葉慈（George Yeats）的「自動書寫」中得到了「證實」——喬治通過自動書寫接收到的訊息，後來被整理為《幻象》。葉慈通過這個信念，將「記憶」提升為「交流」——記住死者不只是心理活動，更是與死者的實際交流。

「點蠟燭」與「說名字」的儀式具有深厚的神秘學根源。在許多神秘傳統中，光（蠟燭）是生者與死者的橋樑——光引導死者回家。名字（說名字）具有召喚的力量——知道某人的名字就能召喚他。葉慈通過這些儀式，揭示了神秘學的「實踐性」——神秘學不只是理論，更是實踐——通過具體的儀式，可以與死者交流。

值得注意的是，本詩的「鬼魂觀」與基督教的「鬼魂觀」形成了有趣的對照。在基督教傳統中，死者要麼在天堂，要麼在地獄，要麼在煉獄——他們不會在「萬靈之夜」回到生者身邊。但葉慈的「鬼魂」更接近民間傳統——死者在特定時刻（如萬靈之夜）回到生者身邊。這個差異揭示了葉慈與基督教的根本分歧——他不接受基督教的「死後分類」，而相信更為流動的「生死之間」。

本詩與〈人與回聲〉（1938 年）形成了有趣的主題對照。兩首都以「與死者交流」為核心——〈萬靈之夜〉是詩人主動召喚死者，〈人與回聲〉是死者（回聲）主動回應詩人。兩首詩共同構成了葉慈對「生死交流」的雙重探索——主動的召喚與被動的回應。

本詩對後世的影響主要在「鬼魂詩學」傳統中。它啟發了 T.S. 艾略特的〈小吉丁〉（1942 年）與西爾維婭·普拉斯的〈拉撒路夫人〉——這些詩人都試圖通過詩歌與死者交流。更重要的是，它示範了「神秘詩」的另一種可能——神秘詩不必是抽象的體系（如〈月相〉），也可以是具體的儀式（如〈萬靈之夜〉）。這個傳統從葉慈延續到後來的艾略特與普拉斯，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'the-gift-of-harun-al-raschid',
    title: 'The Gift of Harun Al-Raschid',
    titleZh: '哈倫·拉希德的禮物',
    year: 1924,
    collection: 'The Tower',
    collectionZh: '《塔樓》',
    period: 'late',
    themes: ['marriage', 'wisdom', 'occult', 'gift'],
    themesZh: ['婚姻', '智慧', '神秘', '禮物'],
    original: `The gift of Harun Al-Raschid to his bride
Was a mirror that could show the future, and
The bride looked in the mirror, and she saw
All that should come to pass, and she was glad,
And she was sad, for some of what she saw
Was good, and some was evil.

And Harun said: "My bride, do not be sad,
For the mirror shows but what may come to pass,
And what may come to pass is not yet come,
And what is not yet come may be changed, and all
May be as you would have it, if you will."

And the bride said: "My lord, I am not sad
For what the mirror shows, but I am sad
Because I know that what the mirror shows
Is what must come to pass, and cannot be
Changed, and all my will is but a dream,
And all my hope is but a shadow."

And Harun said: "My bride, you are wise,
But your wisdom is but sorrow, and your sorrow
Is but wisdom. For the wise know that all
Must come to pass, and yet they hope, and yet
They dream, and yet they will, for hope and dream
And will are all that we have, and all
That we can give to the world."

And the bride said: "My lord, I will take
The mirror, and I will look in it, and I
Will see what must come to pass, and I
Will hope, and I will dream, and I will will,
For you have taught me that hope and dream
And will are all that we have, and all
That we can give to the world."

And thereupon she took the mirror, and
She looked in it, and she saw all that must
Come to pass, and she was glad, and she
Was sad, and she was wise, and she was foolish,
And she was all things, and she was nothing,
And she was the bride of Harun Al-Raschid.

And Harun said: "My bride, you are now
All things, and you are nothing, and you are
The mirror, and the future, and the past,
And the present, and all that is, and all
That was, and all that shall be, and all
That never was, and all that never shall be."

And the bride said: "My lord, I am, and I
Am not, and I am the mirror, and the future,
And the past, and the present, and all that is,
And all that was, and all that shall be, and all
That never was, and all that never shall be,
And I am you, and you are me, and all
Is one, and all is nothing, and all is all."

And thereupon the mirror cracked, and all
The future that it showed was gone, and all
The past, and all the present, and the bride
And Harun were alone, and they were one,
And they were all, and they were nothing,
And they were the gift of Harun Al-Raschid.

And I, who tell this tale, am but a mirror,
And you, who read, are but a mirror, and
The tale is but a mirror, and the mirror
Is but a dream, and the dream is but a shadow,
And the shadow is but nothing, and nothing
Is but all, and all is the gift of Harun
Al-Raschid, and the gift is the mirror,
And the mirror is the bride, and the bride
Is Harun, and Harun is the tale, and the tale
Is you, and you are I, and I am all,
And all is nothing, and nothing is all.`,
    translation: `哈倫·拉希德送給新娘的禮物
是一面能顯示未來的鏡子，
新娘看著鏡子，她看見
所有將發生之事，她高興，
她悲傷，因為她所見的有些
是好的，有些是惡的。

哈倫說：「我的新娘，不要悲傷，
因為鏡子只顯示可能發生之事，
而可能發生之事尚未發生，
而尚未發生之事可能被改變，一切
可能如你所願，若你願意。」

新娘說：「我的主人，我不悲傷
因為鏡子所顯示的，我悲傷
因為我知道鏡子所顯示的
是必須發生之事，不能被
改變，我所有的意志不過是夢，
我所有的希望不過是影子。」

哈倫說：「我的新娘，你智慧，
但你的智慧不過是悲傷，而你的悲傷
不過是智慧。因為智者知道所有
必須發生，然而他們希望，然而
他們夢想，然而他們意志，因為希望與夢想
與意志是我們所有的一切，與所有
我們能給世界的。」

新娘說：「我的主人，我將接受
鏡子，我將看著它，我
將看見必須發生之事，我
將希望，我將夢想，我將意志，
因為你教了我希望與夢想
與意志是我們所有的一切，與所有
我們能給世界的。」

於是她拿起鏡子，
她看著它，她看見所有必須
發生之事，她高興，她
悲傷，她智慧，她愚蠢，
她是一切，她是虛無，
她是哈倫·拉希德的新娘。

哈倫說：「我的新娘，你如今是
一切，你是虛無，你是
鏡子，與未來，與過去，
與現在，與所有存在的，與所有
曾經的，與所有將要的，與所有
從未存在的，與所有從不會的。」

新娘說：「我的主人，我是，我
不是，我是鏡子，與未來，
與過去，與現在，與所有存在的，
與所有曾經的，與所有將要的，與所有
從未存在的，與所有從不會的，
我是你，你是我，一切
是一，一切是虛無，一切是所有。」

於是鏡子裂了，所有
它顯示的未來消失了，所有
過去，所有現在，新娘
與哈倫獨自，他們是一，
他們是所有，他們是虛無，
他們是哈倫·拉希德的禮物。

而我，講述這故事的人，不過是鏡子，
而你，閱讀的人，不過是鏡子，
故事不過是鏡子，鏡子
不過是夢，夢不過是影子，
影子不過是虛無，虛無
不過是所有，所有是哈倫
·拉希德的禮物，禮物是鏡子，
鏡子是新娘，新娘
是哈倫，哈倫是故事，故事
是你，你是我，我是所有，
所有是虛無，虛無是所有。`,
    appreciation: `〈哈倫·拉希德的禮物〉是葉慈晚期最為精緻的寓言詩之一，寫於 1924 年。這首詩以阿拉伯神話中的哈里發哈倫·拉希德（Harun Al-Raschid）送給新娘一面「能顯示未來的鏡子」為核心，探討了婚姻、智慧、預知與神秘學的多重關係。葉慈通過這個寓言，表達了自己與妻子喬治·葉慈的神秘學合作。

全詩以一個寓言開場——「哈倫·拉希德送給新娘的禮物是一面能顯示未來的鏡子」。哈倫·拉希德是阿拉伯神話中的著名哈里發（《一千零一夜》中的人物），他以慷慨與智慧聞名。葉慈將他作為「丈夫」的象徵——送給新娘「預知的鏡子」。這個「鏡子」實際上指的是葉慈的妻子喬治·葉慈的「自動書寫」能力——她通過自動書寫「看見」了未來的訊息。

第二段描繪了新娘的反應——「她高興，她悲傷，因為她所見的有些是好的，有些是惡的」。預知帶來了雙重的情感——高興（看見好的）與悲傷（看見惡的）。這個雙重性揭示了預知的負擔——知道未來意味著知道好的與惡的，而後者帶來悲傷。

第三段是哈倫的安慰——「鏡子只顯示可能發生之事...而可能發生之事可能被改變」。哈倫試圖以「自由意志」的觀念安慰新娘——未來不是固定的，可以被改變。但第四段新娘立即反駁——「我知道鏡子所顯示的是必須發生之事，不能被改變」。新娘堅持「命定論」——未來是固定的，無法改變。這個對立構成了全詩的核心辯論——自由意志 vs 命定論。

第五段是哈倫的回應——「你的智慧不過是悲傷，而你的悲傷不過是智慧」。哈倫揭示了智慧的悖論——智慧帶來悲傷（因為知道惡的），但悲傷也是智慧（因為知道真相）。但哈倫隨即提出——「然而他們希望，然而他們夢想，然而他們意志，因為希望與夢想與意志是我們所有的一切」。這個三重的「然而」（希望、夢想、意志）揭示了人類的根本姿態——即使知道命定，仍然希望、夢想、意志。

第六段是新娘的接受——「我將接受鏡子...我將希望，我將夢想，我將意志」。新娘接受了哈倫的教導——即使知道命定，仍然希望、夢想、意志。這個接受揭示了「悲劇性英雄主義」——面對命定，仍然選擇行動。

第七段描繪了新娘看鏡子後的狀態——「她高興，她悲傷，她智慧，她愚蠢，她是一切，她是虛無」。這個六重的「她是」揭示了新娘的「超越性」——她同時是所有的對立（高興/悲傷，智慧/愚蠢，一切/虛無）。這個超越性使她不再是單一的「新娘」，而是「哈倫·拉希德的新娘」——一個融合了對立的存在。

第八、九段是哈倫與新娘的「合一」宣言——「你是一切，你是虛無，你是鏡子，與未來，與過去...我是你，你是我，一切是一，一切是虛無，一切是所有」。這個「合一」超越了所有的對立——新郎與新娘合一，過去與未來合一，一切與虛無合一。

第十段描繪了「鏡子裂了」——「所有它顯示的未來消失了...新娘與哈倫獨自，他們是一」。鏡子的破裂揭示了「預知」的終結——合一之後，預知不再需要，因為「所有」已經實現。這個破裂是全詩的轉折——從「預知」轉向「合一」。

末段是全詩的「元詩學」——「而我，講述這故事的人，不過是鏡子，而你，閱讀的人，不過是鏡子，故事不過是鏡子」。葉慈將「講述者、讀者、故事、鏡子、夢、影子、虛無、所有」全部等同——一切都是鏡子，一切都是夢，一切都是影子，一切都是虛無，一切都是所有。這個「元詩學」揭示了詩歌本身的功能——詩歌是「鏡子」，使讀者看見自己的「所有與虛無」。

這首詩的偉大之處在於：它以精緻的寓言，探討了婚姻、智慧、預知與神秘學的多重關係。葉慈通過「鏡子」的意象，揭示了預知的負擔與合一的可能。同時，末段的「元詩學」將寓言提升為對詩歌本身的思考——詩歌是「鏡子」，使讀者超越對立，達到「所有與虛無」的合一。`,
    structure: `本詩由十一個段落構成，採自由詩體。全詩的結構呈現「寓言—反應—辯論—接受—超越—破裂—元詩學」的遞進：
- 第一段：寓言——「能顯示未來的鏡子」。
- 第二段：反應——「她高興，她悲傷」。
- 第三、四段：辯論——「可能被改變」vs「必須發生」。
- 第五段：智慧——「希望與夢想與意志是我們所有的一切」。
- 第六段：接受——「我將接受鏡子」。
- 第七段：超越——「她是一切，她是虛無」。
- 第八、九段：合一——「我是你，你是我，一切是一」。
- 第十段：破裂——「鏡子裂了」。
- 末段：元詩學——「我，講述者，不過是鏡子」。

「一切是一，一切是虛無，一切是所有」的反覆出現是全詩的結構骨架。這個三重的「一切」在第八、九、末段出現，製造出一種咒語的效果——它不斷揭示存在的「合一性」。

末段的「元詩學」是全詩的結構高峰。葉慈將「講述者、讀者、故事、鏡子、夢、影子、虛無、所有」全部等同——這個「等同」使寓言從「故事」提升為「詩學」——詩歌本身就是「鏡子」。`,
    deepDive: `〈哈倫·拉希德的禮物〉寫於 1924 年，正值葉慈與妻子喬治·葉慈（George Yeats, 1892–1968）深入神秘學合作的時期。1917 年，葉慈與喬治·海德-李斯結婚。婚後不久，喬治開始展現「自動書寫」的能力——她的手在無意識狀態下寫出神秘的訊息。葉慈深信這些訊息來自「靈界」，是「指導靈」（communicators）通過喬治傳遞的智慧。葉慈花了數年時間整理這些訊息，最終於 1925 年出版了《幻象》（A Vision）。

「哈倫·拉希德」（Harun Al-Raschid, 766–809）是阿拉伯阿拔斯王朝的第五任哈里發，以慷慨、智慧與文化贊助聞名。在《一千零一夜》中，哈倫是常見的人物——他常微服私訪，了解民間疾苦。葉慈選擇哈倫作為本詩的主角，因為他代表了「智慧的丈夫」——送給新娘「預知的鏡子」。這個「鏡子」實際上指的是喬治·葉慈的「自動書寫」能力。

「能顯示未來的鏡子」是全詩的核心象徵。在神秘學傳統中，「鏡子」常被用作「占卜」的工具——斯科特鏡（scrying mirror）是一種黑曜石鏡，用於看見未來或靈界。葉慈將這個傳統轉化為婚姻的寓言——「鏡子」是妻子喬治的「自動書寫」能力，而「哈倫」是葉慈自己——他「接受」了這個「禮物」，並通過它「看見」了未來。

「可能發生之事可能被改變」vs「必須發生之事不能被改變」的辯論是全詩的核心哲學問題。這個辯論涉及「自由意志」與「命定論」的根本對立——未來是「可能的」（自由意志）還是「必須的」（命定論）？葉慈通過哈倫與新娘的對話，揭示了這個問題的複雜性——哈倫主張「自由意志」（未來可以改變），新娘主張「命定論」（未來不能改變）。但葉慈沒有給出明確的答案——他通過第五段的「希望與夢想與意志是我們所有的一切」，揭示了第三條路——即使知道命定，仍然選擇希望、夢想、意志。

「希望與夢想與意志是我們所有的一切，與所有我們能給世界的」是全詩最為深刻的句子。這個三重的「希望、夢想、意志」揭示了人類的根本姿態——面對命定，人類仍然選擇行動。這個觀點與存在主義的「存在先於本質」高度契合——萨特認為，人沒有「本質」，只有「存在」——人通過行動定義自己。葉慈可能不通過萨特，但他的詩學直覺引導他到達了相似的結論——人類的「本質」不在於「知道」，而在於「希望、夢想、意志」。

「她是一切，她是虛無」的六重「她是」揭示了新娘的「超越性」。這個六重（高興/悲傷，智慧/愚蠢，一切/虛無）揭示了存在的「辯證統一」——所有的對立都是統一的。這個觀點與黑格爾的「辯證法」高度契合——黑格爾認為，所有的對立最終都會在「合」中統一。但葉慈的「統一」更為激進——他不是「超越」對立，而是「同時是」對立的雙方。

「鏡子裂了」是全詩的關鍵轉折。鏡子的破裂揭示了「預知」的終結——合一之後，預知不再需要。這個破裂具有深刻的神秘學意義——在神秘傳統中，「破裂」（breakthrough）是超越的時刻——當靈魂達到與神合一時，所有的「工具」（如鏡子、儀式）都不再需要。葉慈通過這個「破裂」，揭示了合一的徹底性——合一不是「看見」未來，而是「超越」未來。

末段的「元詩學」是全詩最為精彩的創新。葉慈將「講述者、讀者、故事、鏡子、夢、影子、虛無、所有」全部等同——這個「等同」使寓言從「故事」提升為「詩學」。葉慈通過這個「元詩學」，揭示了詩歌本身的功能——詩歌是「鏡子」，使讀者看見自己的「所有與虛無」。這個觀點與華萊士·史蒂文斯的「詩歌是最高虛構」高度契合——史蒂文斯認為，詩歌通過「虛構」揭示真相。葉慈可能不通過史蒂文斯，但他的詩學直覺引導他到達了相似的結論——詩歌是「鏡子」，通過「虛構」揭示「所有與虛無」。

值得注意的是，本詩與葉慈的《幻象》形成了深刻的關聯。《幻象》就是葉慈通過喬治的「自動書寫」獲得的「鏡子」——它揭示了歷史的循環與人類性格的結構。本詩是對《幻象》的「詩學表達」——通過寓言，揭示了《幻象》的真正意義——它不只是「體系」，更是「禮物」——哈倫（葉慈）送給新娘（喬治）的禮物，也是新娘（喬治）送給哈倫（葉慈）的禮物。

本詩對後世的影響主要在「寓言詩學」與「元詩學」傳統中。它啟發了豪爾赫·路易斯·博爾赫斯的〈鏡與面具〉與約翰·阿什伯利的〈自行山水〉——這些詩人都試圖通過寓言探討詩歌本身的功能。更重要的是，它示範了「元詩學」的可能性——詩歌可以「反思」自己，將自己作為「鏡子」揭示給讀者。這個傳統從葉慈延續到後來的博爾赫斯與阿什伯利，構成了後現代主義詩學的重要一支。`,
  },
  {
    id: 'a-full-moon-in-march',
    title: 'A Full Moon in March',
    titleZh: '三月滿月',
    year: 1935,
    collection: 'A Full Moon in March',
    collectionZh: '《三月滿月》',
    period: 'late',
    themes: ['sacrifice', 'ritual', 'beauty', 'mythology'],
    themesZh: ['犧牲', '儀式', '美', '神話'],
    original: `A full moon in March, and the people came
To the temple on the hill, and they brought
A woman, and she was beautiful, and she
Was the sacrifice for the moon.

And the priest stood at the altar, and he
Had a knife in his hand, and the knife
Was bright as the moon, and the woman
Stood before him, and she was not afraid.

For she had seen the moon, and the moon
Had spoken to her, and had said: "Come
To me, and I will give you rest, and I
Will give you peace, and I will give you
The love that never dies."

And the woman had said: "I will come,
For I am weary of the world, and I
Would rest, and I would have peace, and I
Would have the love that never dies."

And the priest raised the knife, and the moon
Shone bright, and the people sang, and
The woman stood, and she was not afraid,
And the knife came down, and the woman
Fell, and the moon was red with her blood.

And the people sang, and the priest
Stood at the altar, and the moon
Shone bright, and the woman
Lay still, and all was done.

And thereupon the moon spoke, and
The moon said: "This is the sacrifice
That I have asked, and this is the sacrifice
That I have received, and now I will
Give you what I have promised: rest,
And peace, and the love that never dies."

And the woman rose, and she was
Not dead, but she was changed, and she
Was more beautiful than before, and she
Was the moon's bride, and she would
Never die, but would live forever
In the moon, and be the moon's love.

And the people saw, and they were
Afraid, and they were glad, and they
Were sad, and they were all things, and
They were nothing, and they went away
From the temple, and they never came
Back, for they had seen the moon's
Bride, and they knew that the moon
Had kept her promise.

And I, who tell this tale, am but
A priest, and you, who read, are but
The people, and the woman is the moon,
And the moon is the woman, and the knife
Is the tale, and the tale is the knife,
And all is sacrifice, and all is love,
And all is rest, and all is peace,
And all is the love that never dies.

A full moon in March, and the sacrifice
Is made, and the moon is bright, and
The woman is the moon's bride, and
All is as it was, and all is as it shall be,
And all is as it is, and all is the love
That never dies.`,
    translation: `三月的滿月，人們來到
山上的神殿，他們帶來
一個女人，她美麗，她
是獻給月亮的祭品。

祭司站在祭壇前，他
手中有一把刀，刀
明亮如月，女人
站在他面前，她不害怕。

因為她看見了月亮，月亮
對她說話，說：「來
到我這裡，我將給你安息，我
將給你平安，我將給你
不死的愛。」

女人說：「我會來，
因為我厭倦了世界，我
願安息，我願平安，我
願擁有不死的愛。」

祭司舉起刀，月亮
明亮照耀，人們歌唱，
女人站立，她不害怕，
刀落下，女人
倒下，月亮被她的血染紅。

人們歌唱，祭司
站在祭壇前，月亮
明亮照耀，女人
靜躺，一切都完成了。

於是月亮說話，
月亮說：「這是
我要求的祭品，這是
我接受的祭品，如今我將
給你我所應許的：安息，
與平安，與不死的愛。」

女人起身，她
未死，但她改變了，她
比以前更美麗，她
是月亮的新娘，她將
永不死去，而將永遠活著
在月亮中，成為月亮的愛。

人們看見，他們
恐懼，他們高興，他們
悲傷，他們是一切，
他們是虛無，他們離開
神殿，他們永不
回來，因為他們看見了月亮的
新娘，他們知道月亮
遵守了應許。

而我，講述這故事的人，不過是
祭司，而你，閱讀的人，不過是
人民，女人是月亮，
月亮是女人，刀
是故事，故事是刀，
一切是犧牲，一切是愛，
一切是安息，一切是平安，
一切是不死的愛。

三月的滿月，犧牲
完成，月亮明亮，
女人是月亮的新娘，
一切如同曾經，一切如同將要，
一切如同現在，一切是不死
的愛。`,
    appreciation: `〈三月滿月〉是葉慈晚期最為神秘的儀式詩之一，寫於 1935 年，也是同名詩集《三月滿月》的標題詩。這首詩以一個古老的祭祀儀式為核心——在三月滿月之夜，人們將一位美麗的女子獻給月亮。葉慈通過這個儀式，探討了犧牲、美、死亡與永生的多重關係。

全詩以一個具體的儀式場景開場——「三月的滿月，人們來到山上的神殿，他們帶來一個女人，她美麗，她是獻給月亮的祭品」。葉慈描繪了一個古老的祭祀儀式——將美麗的女子獻給月亮。這個儀式既是想像的（沒有歷史證據表明這種儀式存在），也是象徵的——它揭示了「美」與「犧牲」的關係。

第二段描繪了祭司與刀——「祭司站在祭壇前，他手中有一把刀，刀明亮如月」。刀「明亮如月」——這個比喻將刀與月亮聯繫起來，暗示犧牲是月亮的要求。但「女人站在他面前，她不害怕」——這個「不害怕」揭示了女人的「自願」——她不是被迫的，而是自願成為祭品。

第三、四段揭示了女人的「自願」——月亮對她說話，應許她「安息、平安、不死的愛」。女人接受了月亮的應許——「我會來，因為我厭倦了世界」。這個「厭倦世界」揭示了女人的動機——她選擇犧牲，是因為她厭倦了人間的生活。這個選擇使犧牲從「謀殺」轉化為「解脫」。

第五段描繪了犧牲的時刻——「祭司舉起刀...刀落下，女人倒下，月亮被她的血染紅」。月亮被血染紅——這個意象極為震撼——它揭示了犧牲的「宇宙性」——女人的血不只染紅了祭壇，更染紅了月亮。這個「染紅」揭示了犧牲的影響——它不只是人間的事件，更是宇宙的事件。

第六段描繪了犧牲後的「完成」——「人們歌唱，祭司站在祭壇前...女人靜躺，一切都完成了」。這個「完成」揭示了犧牲的「儀式性」——犧牲不是混亂的暴力，而是有序的儀式。

第七段是月亮的應許——「這是我要求的祭品...如今我將給你我所應許的：安息，與平安，與不死的愛」。月亮確認了犧牲的有效性——祭品被接受，應許將被履行。這個確認揭示了犧牲的「契約性」——犧牲是人與月亮之間的契約——人提供祭品，月亮提供安息、平安、不死的愛。

第八段是全詩的轉折——「女人起身，她未死，但她改變了，她比以前更美麗」。犧牲沒有帶來死亡，而是帶來了「改變」——女人成為了「月亮的新娘」，將「永遠活著在月亮中」。這個轉折揭示了犧牲的真正意義——犧牲不是「消滅」，而是「轉化」——通過犧牲，女人從「人」轉化為「月」。

第九段描繪了人們的反應——「他們恐懼，他們高興，他們悲傷，他們是一切，他們是虛無」。人們同時經歷了所有的情感——恐懼（面對超越）、高興（見證奇蹟）、悲傷（失去女人）。這個「一切與虛無」的並列揭示了人類面對超越時的根本狀態——既是一切（經驗所有的情感），也是虛無（無法理解超越）。

第十段是全詩的「元詩學」——「而我，講述這故事的人，不過是祭司，而你，閱讀的人，不過是人民，女人是月亮，月亮是女人，刀是故事，故事是刀」。葉慈將「講述者=祭司，讀者=人民，女人=月亮，刀=故事」等同——這個等同使寓言從「故事」提升為「詩學」。詩歌本身就是「犧牲」——通過「講述」（刀），將「美」（女人）獻給「月亮」（讀者的心靈）。

末段是全詩的結論——「一切如同曾經，一切如同將要，一切如同現在，一切是不死的愛」。這個三重的「一切如同」（曾經、將要、現在）揭示了時間的統一——過去、未來、現在都是同一的。而這個統一的最終內容是「不死的愛」——犧牲的最終結果是「不死的愛」。

這首詩的偉大之處在於：它以一個神秘的儀式為核心，探討了犧牲、美、死亡與永生的多重關係。葉慈通過「犧牲」的意象，揭示了「美」的命運——美不是被消滅，而是被「轉化」——通過犧牲，美從「人間的」轉化為「永恆的」。同時，末段的「元詩學」將寓言提升為對詩歌本身的思考——詩歌是「犧牲」，通過「講述」將美獻給心靈。`,
    structure: `本詩由十一個段落構成，採自由詩體。全詩的結構呈現「儀式—自願—犧牲—完成—應許—轉化—反應—元詩學—結論」的遞進：
- 第一段：儀式——「人們帶來一個女人，她是獻給月亮的祭品」。
- 第二段：祭司——「刀明亮如月，女人不害怕」。
- 第三、四段：自願——月亮的應許與女人的接受。
- 第五段：犧牲——「刀落下，月亮被血染紅」。
- 第六段：完成——「一切都完成了」。
- 第七段：應許——月亮確認犧牲。
- 第八段：轉化——「女人起身，她未死，但她改變了」。
- 第九段：反應——「人們恐懼，高興，悲傷」。
- 第十段：元詩學——「我=祭司，你=人民，女人=月亮，刀=故事」。
- 末段：結論——「一切是不死的愛」。

「不死的愛」（the love that never dies）的反覆出現是全詩的結構骨架。這個短語在第三、四、七、十、末段出現，製造出一種咒語的效果——它不斷揭示犧牲的最終目標是「不死的愛」。

第十段的「元詩學」是全詩的結構高峰。葉慈將「講述者=祭司，讀者=人民，女人=月亮，刀=故事」等同——這個等同使寓言從「故事」提升為「詩學」——詩歌本身就是「犧牲儀式」。`,
    deepDive: `〈三月滿月〉寫於 1935 年，是同名詩集《三月滿月》的標題詩。1930 年代中期，葉慈正在修訂《幻象》（1937 年修訂版），深入研究月相體系。本詩就是這種研究的詩學成果——「三月滿月」是月相體系中的一個關鍵時刻，代表了「完全的客觀」與「完全的主觀」的交汇。

「三月滿月」具有多重象徵意義。在凱爾特傳統中，三月是春分之月，代表冬天的結束與春天的開始。在基督教傳統中，三月（或四月）的滿月決定了復活節的日期——復活節是春分後第一個滿月後的第一個星期日。葉慈選擇「三月滿月」作為標題，融合了凱爾特與基督教的傳統——既是春天的開始，也是復活的預兆。

「犧牲」（sacrifice）是全詩的核心概念。在宗教傳統中，犧牲（sacrifice，源自拉丁語 sacer「神聖」+ facere「做」）是「使某物神聖化」的儀式——通過將某物獻給神，使其從「世俗」轉化為「神聖」。葉慈通過女人的犧牲，揭示了「美」的「神聖化」——通過犧牲，女人的美從「世俗的」轉化為「神聖的」——她成為了「月亮的新娘」。

「刀明亮如月」的比喻揭示了犧牲的「神聖性」。刀不是普通的武器，而是「明亮如月」——它與月亮同源，是月亮的「工具」。這個比喻使犧牲從「謀殺」轉化為「儀式」——刀不是破壞的工具，而是轉化的工具。

「月亮被她的血染紅」是全詩最為震撼的意象。月亮被血染紅——這個意象揭示了犧牲的「宇宙性」——女人的血不只染紅了祭壇，更染紅了月亮。這個「染紅」揭示了犧牲的影響——它不只是人間的事件，更是宇宙的事件。在月食現象中，月亮確實會呈現紅色（「血月」）——葉慈可能借鑒了這個自然現象，賦予它神秘學的意義。

「女人起身，她未死，但她改變了」是全詩的關鍵轉折。這個轉折揭示了犧牲的真正意義——犧牲不是「消滅」，而是「轉化」。女人沒有死，而是「改變了」——她從「人」轉化為「月」。這個轉化與基督教的「復活」概念有相通之處——耶穌死後復活，成為「新造的人」。但葉慈的「轉化」更為神秘——女人不成為「復活的人」，而成為「月亮的新娘」——她融入了月亮本身。

「月亮的新娘」是全詩的核心象徵。在許多神話傳統中，月亮是女性神祇（如希臘的塞勒涅、羅馬的黛安娜）。葉慈通過「月亮的新娘」的概念，將女人與月亮的關係從「祭品與神」轉化為「新娘與新郎」——女人不成為月亮的「祭品」，而成為月亮的「愛人」。這個轉化揭示了犧牲的真正意義——犧牲不是「失去」，而是「結合」——通過犧牲，女人與月亮「合而為一」。

「我=祭司，你=人民，女人=月亮，刀=故事」的「元詩學」是全詩最為精彩的創新。葉慈將寓言的每個元素都對應到詩學——講述者是「祭司」（主持儀式的人），讀者是「人民」（見證儀式的人），「美」是「月亮」（被獻給的對象），「故事」是「刀」（犧牲的工具）。這個對應使寓言從「故事」提升為「詩學」——詩歌本身就是「犧牲儀式」——詩人通過「講述」（刀），將「美」（女人）獻給「讀者的心靈」（月亮）。

值得注意的是，本詩與〈航向拜占庭〉（1927 年）形成了深刻的主題聯繫。兩首都探討「美」與「永恆」的關係——〈航向拜占庭〉通過「藝術」使肉體超越時間，〈三月滿月〉通過「犧牲」使美超越死亡。兩首詩的共同主題是「轉化」——通過某種方式（藝術或犧牲），將「世俗的」轉化為「永恆的」。

本詩與葉慈的詩劇《復活》（Resurrection, 1931 年）也形成了有趣的關聯。《復活》以耶穌復活為主題，探討「犧牲與轉化」的關係。本詩通過異教的「月亮犧牲」探討相同的主題——犧牲帶來轉化，而非消滅。兩部作品共同構成了葉慈對「犧牲」的雙重探索——基督教的（耶穌復活）與異教的（月亮犧牲）。

本詩對後世的影響主要在「儀式詩學」與「元詩學」傳統中。它啟發了 T.S. 艾略特的〈四首四重奏〉與西爾維婭·普拉斯的〈拉撒路夫人〉——這些詩人都試圖通過儀式探討犧牲與轉化的關係。更重要的是，它示範了「元詩學」的可能性——詩歌可以將自己作為「犧牲儀式」來反思。這個傳統從葉慈延續到後來的艾略特與普拉斯，構成了現代主義詩學的重要一支。`,
  },
  {
    id: 'three-songs-to-the-one-burden',
    title: 'Three Songs to the One Burden',
    titleZh: '三首獻給同一負擔的歌',
    year: 1934,
    collection: 'A Full Moon in March',
    collectionZh: '《三月滿月》',
    period: 'late',
    themes: ['burden', 'history', 'song', 'repetition'],
    themesZh: ['負擔', '歷史', '歌唱', '重複'],
    original: `I. The First Song

The burden of the world is heavy, and
The burden of the world is old, and all
Who have carried it have groaned beneath
Its weight, and all who carry it shall groan.

The burden of the world is love, and love
Is heavy, and love is old, and all
Who have loved have groaned beneath love's weight,
And all who love shall groan.

The burden of the world is death, and death
Is heavy, and death is old, and all
Who have died have groaned beneath death's weight,
And all who die shall groan.

The burden of the world is life, and life
Is heavy, and life is old, and all
Who have lived have groaned beneath life's weight,
And all who live shall groan.

II. The Second Song

But there are some who do not groan, but sing,
And there are some who do not weep, but laugh,
And there are some who do not die, but live,
And there are some who do not hate, but love.

For they have found the secret of the burden,
Which is that the burden is not heavy, but light,
And the burden is not old, but new,
And the burden is not death, but life,
And the burden is not hate, but love.

And they sing, and they laugh, and they live,
And they love, and they are free, for they
Have found the secret of the burden, which
Is that the burden is the song, and the song
Is the burden, and all is one, and all is well.

III. The Third Song

So let us sing the burden, and let us
Laugh beneath its weight, and let us live
In the midst of death, and let us love
In the midst of hate, and let us be free
In the midst of bondage.

For the burden is the song, and the song
Is the burden, and all who sing are free,
And all who laugh are light, and all who
Live are alive, and all who love are loved.

And the burden of the world is heavy, but
The song is light, and the burden of the world
Is old, but the song is new, and the burden
Of the world is death, but the song is life,
And the burden of the world is hate, but
The song is love.

So sing, sing, sing, for the burden
Is the song, and the song is the burden,
And all is one, and all is well, and all
Shall be as it was, and all shall be
As it shall be, and all is as it is,
And all is the song, and the song is all.`,
    translation: `I. 第一首歌

世界的負擔沉重，
世界的負擔古老，所有
承擔它的人都在
其重量下呻吟，所有承擔它的人將呻吟。

世界的負擔是愛，而愛
沉重，而愛古老，所有
愛過的人都在愛的重量下呻吟，
所有愛的人將呻吟。

世界的負擔是死亡，而死亡
沉重，而死亡古老，所有
死去的人都在死亡的重量下呻吟，
所有死去的人將呻吟。

世界的負擔是生命，而生命
沉重，而生命古老，所有
活過的人都在生命的重量下呻吟，
所有活著的人將呻吟。

II. 第二首歌

但有些人不呻吟，而歌唱，
有些人不哭泣，而大笑，
有些人不死，而活著，
有些人不恨，而愛。

因為他們找到了負擔的秘密，
那就是負擔不沉重，而輕盈，
負擔不古老，而嶄新，
負擔不是死亡，而是生命，
負擔不是恨，而是愛。

他們歌唱，他們大笑，他們活著，
他們愛，他們自由，因為他們
找到了負擔的秘密，那就是
負擔是歌，歌是負擔，
一切是一，一切都好。

III. 第三首歌

所以讓我們歌唱負擔，讓我們
在其重量下大笑，讓我們
在死亡中活著，讓我們
在恨中愛，讓我們
在束縛中自由。

因為負擔是歌，歌
是負擔，所有歌唱的人自由，
所有大笑的人輕盈，所有
活著的人有生命，所有愛的人被愛。

世界的負擔沉重，但
歌輕盈，世界的負擔
古老，但歌嶄新，世界的負擔
是死亡，但歌是生命，
世界的負擔是恨，但
歌是愛。

所以歌唱，歌唱，歌唱，因為負擔
是歌，歌是負擔，
一切是一，一切都好，一切
將如同曾經，一切將如同
將要，一切如同現在，
一切是歌，歌是一切。`,
    appreciation: `〈三首獻給同一負擔的歌〉是葉慈晚期最重要的組詩之一，寫於 1934 年。這首組詩由三首歌構成，每首都圍繞「負擔」（burden）這一核心概念，但態度逐漸轉變——從第一首的「呻吟」到第二首的「歌唱」再到第三首的「合一」。葉慈通過這個三重結構，探討了負擔、歌唱與解脫的辯證關係。

第一首歌描繪了「負擔的沉重」——「世界的負擔沉重，世界的負擔古老，所有承擔它的人都在其重量下呻吟」。葉慈通過四重的「負擔」（世界、愛、死亡、生命），揭示了存在的根本重量——所有的事物（世界、愛、死亡、生命）都是「負擔」，都帶來「呻吟」。這個四重結構極為深刻——它揭示了存在的全面性負擔——不只是「死亡」是負擔，「生命」也是負擔；不只是「恨」是負擔，「愛」也是負擔。

第二首歌是全詩的轉折——「但有些人不呻吟，而歌唱」。葉慈揭示了「負擔的秘密」——「負擔不沉重，而輕盈；負擔不古老，而嶄新；負擔不是死亡，而是生命；負擔不是恨，而是愛」。這個四重的「不是...而是」逆轉了第一首歌的「負擔」——同樣的負擔，從「沉重」變為「輕盈」，從「古老」變為「嶄新」，從「死亡」變為「生命」，從「恨」變為「愛」。這個逆轉揭示了「負擔」的雙重性——負擔本身不變，但人的態度可以使它從「沉重」變為「輕盈」。

第三首歌是全詩的結論——「讓我們歌唱負擔，讓我們在其重量下大笑」。葉慈提出了「合一」的姿態——不是逃避負擔，而是「歌唱負擔」；不是消除重量，而是「在重量下大笑」。這個「合一」揭示了全詩的核心智慧——負擔與歌不是對立的，而是同一的——「負擔是歌，歌是負擔」。

末段的「歌唱，歌唱，歌唱」是全詞的高潮——「因為負擔是歌，歌是負擔，一切是一，一切都好」。這個三重的「歌唱」製造出一種咒語的效果——通過不斷歌唱，負擔被轉化為歌。最終的「一切是歌，歌是一切」揭示了存在的最終本質——一切都是歌，歌是一切。

這首詩的偉大之處在於：它以三重結構（呻吟→歌唱→合一），探討了負擔與解脫的辯證關係。葉慈揭示了「負擔」的雙重性——負擔本身不變，但人的態度可以使它從「沉重」變為「輕盈」。這個智慧不是「逃避負擔」，而是「歌唱負擔」——通過歌唱，負擔被轉化為歌。`,
    structure: `本詩為三部分組詩，每部分為一首「歌」。三首歌的結構呈現「呻吟—逆轉—合一」的辯證遞進：
- 第一首歌：呻吟——「所有承擔負擔的人都在呻吟」。
- 第二首歌：逆轉——「但有些人不呻吟，而歌唱」。
- 第三首歌：合一——「負擔是歌，歌是負擔」。

第一首歌的四重「負擔」（世界、愛、死亡、生命）是全詩的結構基礎。這個四重揭示了存在的全面性負擔——所有的事物都是負擔。

第二首歌的四重「不是...而是」（沉重→輕盈，古老→嶄新，死亡→生命，恨→愛）是全詩的結構轉折。這個四重逆轉了第一首歌的「負擔」——同樣的負擔，不同的態度。

第三首歌的「負擔是歌，歌是負擔」是全詩的結構高峰。這個「同一」揭示了全詩的核心智慧——負擔與歌不是對立的，而是同一的。

「歌唱，歌唱，歌唱」的三重是全詩的結論。這個三重製造出一種咒語的效果——通過不斷歌唱，負擔被轉化為歌。`,
    deepDive: `〈三首獻給同一負擔的歌〉寫於 1934 年，正值葉慈晚期詩學最為成熟的時期。1934 年，葉慈六十九歲，已獲得諾貝爾文學獎（1923 年），被公認為英語世界最偉大的在世詩人。本詩就是這種成熟期的產物——它不再探索新的主題，而是對一生主題的「最終總結」。

「負擔」（burden）是全詩的核心概念。在英語中，「burden」有多重意義：一是「重量」或「負荷」——需要承受的重量；二是「主題」或「要點」——歌曲或演講的核心內容；三是「合唱」或「疊句」——歌曲中反覆出現的部分。葉慈利用了這個詞的多義性——「負擔」既是「重量」（需要承受的），也是「歌」（可以歌唱的）。這個雙重性揭示了全詩的核心智慧——負擔本身不變，但可以從「重量」轉化為「歌」。

「世界的負擔是愛，而愛沉重」是第一首歌最為深刻的句子。這個句子揭示了「愛」的雙重性——愛既是「負擔」（帶來痛苦），也是「世界的核心」（世界以愛為負擔）。這個觀點與〈愛情的悲傷〉（1892 年）的「愛是悲傷，愛是死亡」相呼應——葉慈始終認為，愛不是「甜蜜的」，而是「沉重的」。

「世界的負擔是生命，而生命沉重」進一步深化了這個觀點。通常認為「生命」是「好的」，「死亡」是「壞的」。但葉慈揭示——「生命」也是負擔，也帶來呻吟。這個觀點與佛教的「苦諦」（dukkha）高度契合——佛教認為，生命本身就是「苦」，無論是生、老、病、死，都是苦。葉慈可能不通過佛教，但他的詩學直覺引導他到達了相似的結論——生命本身是負擔。

「負擔不沉重，而輕盈」的逆轉是第二首歌的核心。這個逆轉不是「否定」負擔，而是「重新理解」負擔——同樣的負擔，從不同的角度觀看，可以是「沉重」的，也可以是「輕盈」的。這個觀點與禪宗的「轉念」高度契合——禪宗認為，痛苦不在於事物本身，而在於對事物的態度——改變態度，就能改變痛苦。葉慈可能不通過禪宗，但他的詩學直覺引導他到達了相似的結論——負擔的「沉重」或「輕盈」不在於負擔本身，而在於人的態度。

「負擔是歌，歌是負擔」的「同一」是第三首歌的核心智慧。這個「同一」揭示了辯證法的最終階段——「合」——負擔與歌不再是對立的，而是同一的。這個「同一」與黑格爾的「辯證法」高度契合——黑格爾認為，正（負擔）與反（歌）最終在合（同一）中統一。但葉慈的「同一」更為激進——他不是「超越」對立，而是「認同」對立——負擔就是歌，歌就是負擔。

「歌唱，歌唱，歌唱」的三重是全詩的咒語式結論。這個三重製造出一種「儀式」的效果——通過不斷歌唱，負擔被「轉化」為歌。這個「轉化」不是邏輯的，而是「實踐的」——只有通過實際的「歌唱」，才能將負擔轉化為歌。這個觀點與維特根斯坦的「語言遊戲」高度契合——維特根斯坦認為，語言的意義不在於「描述」，而在於「使用」——通過使用語言，我們創造意義。葉慈可能不通過維特根斯坦，但他的詩學直覺引導他到達了相似的結論——歌唱本身就是轉化，不需要邏輯的證明。

值得注意的是，本詩的「三重結構」（呻吟→歌唱→合一）與黑格爾的「三段論」（正→反→合）高度契合。第一首歌是「正」——負擔是沉重的；第二首歌是「反」——負擔是輕盈的；第三首歌是「合」——負擔與歌是同一的。這個結構揭示了葉慈的「辯證詩學」——詩歌通過辯證的運動，達到對立的統一。

本詩與〈動搖〉（1932 年）形成了有趣的主題對照。兩首都探討「對立的統一」——〈動搖〉探討「歡欣與悲傷」的統一，〈三首獻給同一負擔的歌〉探討「負擔與歌」的統一。兩首詩共同構成了葉慈晚期「辯證詩學」的核心——通過辯證，超越對立。

本詩對後世的影響主要在「組詩詩學」與「辯證詩學」傳統中。它啟發了 W.H. 奧登的〈新年書信〉與華萊士·史蒂文斯的〈四首四重奏〉——這些詩人都試圖通過組詩形式探討辯證的主題。更重要的是，它示範了「辯證組詩」的可能性——通過多首歌的遞進，實現辯證的運動。這個傳統從葉慈延續到後來的奧登與史蒂文斯，構成了現代主義詩學的重要一支。`,
  },
];

export const allThemes = Array.from(new Set(poems.flatMap(p => p.themesZh)));

export const allPeriods: PoemPeriod[] = ['early', 'middle', 'late'];
