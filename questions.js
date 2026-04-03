const ALL_QUESTIONS = {

  // ============================================================
  // PAST SIMPLE - POSITIVE
  // ============================================================
  past_simple: [
    {q:"She _____ to the market yesterday.",opts:["go","goes","went","going"],ans:"went"},
    {q:"I _____ my homework last night.",opts:["finish","finishes","finished","finishing"],ans:"finished"},
    {q:"They _____ football on Saturday.",opts:["play","plays","played","playing"],ans:"played"},
    {q:"He _____ a letter to his friend.",opts:["write","writes","wrote","written"],ans:"wrote"},
    {q:"We _____ pizza for dinner.",opts:["eat","eats","ate","eaten"],ans:"ate"},
    {q:"The cat _____ on the sofa all day.",opts:["sleep","sleeps","slept","sleeping"],ans:"slept"},
    {q:"Mia _____ a rainbow after the rain.",opts:["see","sees","saw","seen"],ans:"saw"},
    {q:"Tom _____ to school by bus.",opts:["go","goes","went","gone"],ans:"went"},
    {q:"She _____ a cake for her mum.",opts:["bake","bakes","baked","baking"],ans:"baked"},
    {q:"The dog _____ in the park.",opts:["run","runs","ran","running"],ans:"ran"},
    {q:"He _____ his keys on the table.",opts:["leave","leaves","left","leaving"],ans:"left"},
    {q:"We _____ a movie last night.",opts:["watch","watches","watched","watching"],ans:"watched"},
    {q:"She _____ her friend at the café.",opts:["meet","meets","met","meeting"],ans:"met"},
    {q:"The baby _____ all night.",opts:["cry","cries","cried","crying"],ans:"cried"},
    {q:"I _____ a book over the weekend.",opts:["read","reads","read","reading"],ans:"read"},
    {q:"He _____ the window by accident.",opts:["break","breaks","broke","broken"],ans:"broke"},
    {q:"They _____ to the beach last summer.",opts:["drive","drives","drove","driven"],ans:"drove"},
    {q:"She _____ her teeth before bed.",opts:["brush","brushes","brushed","brushing"],ans:"brushed"},
    {q:"The bird _____ away quickly.",opts:["fly","flies","flew","flown"],ans:"flew"},
    {q:"We _____ the answer immediately.",opts:["know","knows","knew","known"],ans:"knew"},
    {q:"He _____ his bike to school.",opts:["ride","rides","rode","ridden"],ans:"rode"},
    {q:"She _____ a song at the concert.",opts:["sing","sings","sang","sung"],ans:"sang"},
    {q:"I _____ my friend a birthday gift.",opts:["give","gives","gave","given"],ans:"gave"},
    {q:"The phone _____ three times.",opts:["ring","rings","rang","rung"],ans:"rang"},
    {q:"We _____ the first train.",opts:["take","takes","took","taken"],ans:"took"},
    {q:"He _____ the heavy box alone.",opts:["carry","carries","carried","carrying"],ans:"carried"},
    {q:"She _____ the right answer.",opts:["choose","chooses","chose","chosen"],ans:"chose"},
    {q:"The children _____ in the garden.",opts:["play","plays","played","playing"],ans:"played"},
    {q:"I _____ very tired after the trip.",opts:["feel","feels","felt","feeling"],ans:"felt"},
    {q:"He _____ his jacket at school.",opts:["forget","forgets","forgot","forgotten"],ans:"forgot"},
    {q:"They _____ a new house last year.",opts:["build","builds","built","building"],ans:"built"},
    {q:"She _____ first in the race.",opts:["come","comes","came","coming"],ans:"came"},
    {q:"We _____ the news on TV.",opts:["hear","hears","heard","hearing"],ans:"heard"},
    {q:"He _____ the door and walked in.",opts:["open","opens","opened","opening"],ans:"opened"},
    {q:"I _____ my mum with the dishes.",opts:["help","helps","helped","helping"],ans:"helped"},
    {q:"The teacher _____ the lesson well.",opts:["explain","explains","explained","explaining"],ans:"explained"},
    {q:"She _____ very happy that day.",opts:["be","is","was","were"],ans:"was"},
    {q:"They _____ early to catch the bus.",opts:["wake","wakes","woke","woken"],ans:"woke"},
    {q:"He _____ the ball into the net.",opts:["kick","kicks","kicked","kicking"],ans:"kicked"},
    {q:"I _____ my bag and left the room.",opts:["pick","picks","picked","picking"],ans:"picked"},
    {q:"She _____ a lot when she was young.",opts:["travel","travels","travelled","travelling"],ans:"travelled"},
    {q:"The sun _____ brightly all day.",opts:["shine","shines","shone","shining"],ans:"shone"},
    {q:"We _____ the whole garden yesterday.",opts:["clean","cleans","cleaned","cleaning"],ans:"cleaned"},
    {q:"He _____ the rope tightly.",opts:["hold","holds","held","holding"],ans:"held"},
    {q:"She _____ her sister the news.",opts:["tell","tells","told","telling"],ans:"told"},
    {q:"I _____ a lot at the comedy show.",opts:["laugh","laughs","laughed","laughing"],ans:"laughed"},
    {q:"They _____ the project on time.",opts:["submit","submits","submitted","submitting"],ans:"submitted"},
    {q:"The teacher _____ the students carefully.",opts:["watch","watches","watched","watching"],ans:"watched"},
    {q:"He _____ his arm while playing.",opts:["hurt","hurts","hurt","hurting"],ans:"hurt"},
    {q:"She _____ a glass of water.",opts:["drink","drinks","drank","drunk"],ans:"drank"},
  ],

  // ============================================================
  // PAST CONTINUOUS - POSITIVE
  // ============================================================
  past_continuous: [
    {q:"I _____ TV when she called.",opts:["watch","watched","was watching","am watching"],ans:"was watching"},
    {q:"They _____ in the garden all afternoon.",opts:["play","played","were playing","are playing"],ans:"were playing"},
    {q:"She _____ a letter when her friend arrived.",opts:["write","wrote","was writing","is writing"],ans:"was writing"},
    {q:"He _____ when the alarm went off.",opts:["sleep","slept","was sleeping","is sleeping"],ans:"was sleeping"},
    {q:"We _____ dinner when the lights went out.",opts:["eat","ate","were eating","are eating"],ans:"were eating"},
    {q:"The dog _____ loudly all night.",opts:["bark","barked","was barking","is barking"],ans:"was barking"},
    {q:"She _____ a song while she cooked.",opts:["sing","sang","was singing","is singing"],ans:"was singing"},
    {q:"I _____ my bike when it started raining.",opts:["ride","rode","was riding","am riding"],ans:"was riding"},
    {q:"They _____ a movie when I arrived.",opts:["watch","watched","were watching","are watching"],ans:"were watching"},
    {q:"He _____ on the phone for an hour.",opts:["talk","talked","was talking","is talking"],ans:"was talking"},
    {q:"She _____ her homework at 7 pm.",opts:["do","did","was doing","is doing"],ans:"was doing"},
    {q:"The children _____ loudly in the hall.",opts:["run","ran","were running","are running"],ans:"were running"},
    {q:"I _____ to music when you texted.",opts:["listen","listened","was listening","am listening"],ans:"was listening"},
    {q:"He _____ a painting when we visited.",opts:["make","made","was making","is making"],ans:"was making"},
    {q:"We _____ cards when the power went off.",opts:["play","played","were playing","are playing"],ans:"were playing"},
    {q:"She _____ her friend when I saw her.",opts:["help","helped","was helping","is helping"],ans:"was helping"},
    {q:"The baby _____ sweetly in its cot.",opts:["sleep","slept","was sleeping","is sleeping"],ans:"was sleeping"},
    {q:"They _____ about the game all evening.",opts:["talk","talked","were talking","are talking"],ans:"were talking"},
    {q:"I _____ my essay when the phone rang.",opts:["write","wrote","was writing","am writing"],ans:"was writing"},
    {q:"He _____ his car when I walked past.",opts:["wash","washed","was washing","is washing"],ans:"was washing"},
    {q:"She _____ to the park when it began to snow.",opts:["walk","walked","was walking","is walking"],ans:"was walking"},
    {q:"We _____ the house when guests arrived.",opts:["clean","cleaned","were cleaning","are cleaning"],ans:"were cleaning"},
    {q:"The teacher _____ when the bell rang.",opts:["speak","spoke","was speaking","is speaking"],ans:"was speaking"},
    {q:"I _____ a nap when you came home.",opts:["take","took","was taking","am taking"],ans:"was taking"},
    {q:"They _____ all night for the exam.",opts:["study","studied","were studying","are studying"],ans:"were studying"},
    {q:"He _____ on the computer at midnight.",opts:["work","worked","was working","is working"],ans:"was working"},
    {q:"She _____ her nails when the news came on.",opts:["paint","painted","was painting","is painting"],ans:"was painting"},
    {q:"The birds _____ loudly at dawn.",opts:["sing","sang","were singing","are singing"],ans:"were singing"},
    {q:"I _____ a sandwich when he knocked.",opts:["make","made","was making","am making"],ans:"was making"},
    {q:"They _____ along the beach at sunset.",opts:["walk","walked","were walking","are walking"],ans:"were walking"},
  ],

  // ============================================================
  // PAST PERFECT - POSITIVE
  // ============================================================
  past_perfect: [
    {q:"By the time we arrived, she _____ left.",opts:["has","have","had","was"],ans:"had"},
    {q:"He _____ never seen snow before last winter.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ finished dinner before the guests came.",opts:["have","has","had","were"],ans:"had"},
    {q:"She _____ already read the book when I gave it to her.",opts:["has","have","had","was"],ans:"had"},
    {q:"I _____ just fallen asleep when the alarm rang.",opts:["have","has","had","am"],ans:"had"},
    {q:"We _____ cleaned the house before Mum arrived.",opts:["have","has","had","were"],ans:"had"},
    {q:"He _____ eaten before the party started.",opts:["has","have","had","was"],ans:"had"},
    {q:"She _____ studied French before moving to Paris.",opts:["has","have","had","was"],ans:"had"},
    {q:"The film _____ already started when we sat down.",opts:["has","have","had","was"],ans:"had"},
    {q:"I _____ met her once before that day.",opts:["have","has","had","am"],ans:"had"},
    {q:"They _____ never tried sushi before that trip.",opts:["have","has","had","were"],ans:"had"},
    {q:"He _____ broken his leg twice before age ten.",opts:["has","have","had","was"],ans:"had"},
    {q:"By noon, she _____ already answered all the emails.",opts:["has","have","had","was"],ans:"had"},
    {q:"We _____ packed our bags before the taxi arrived.",opts:["have","has","had","were"],ans:"had"},
    {q:"I _____ forgotten his name by the next morning.",opts:["have","has","had","am"],ans:"had"},
    {q:"She _____ saved enough money to buy a bike.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ visited the museum before we went.",opts:["have","has","had","were"],ans:"had"},
    {q:"He _____ locked the door before leaving.",opts:["has","have","had","was"],ans:"had"},
    {q:"By the time he called, I _____ already left.",opts:["have","has","had","am"],ans:"had"},
    {q:"She _____ written three chapters before lunchtime.",opts:["has","have","had","was"],ans:"had"},
    {q:"We _____ seen that movie twice before.",opts:["have","has","had","were"],ans:"had"},
    {q:"He _____ learnt to swim before starting school.",opts:["has","have","had","was"],ans:"had"},
    {q:"I _____ never flown in a plane before that trip.",opts:["have","has","had","am"],ans:"had"},
    {q:"They _____ bought tickets before the show sold out.",opts:["have","has","had","were"],ans:"had"},
    {q:"She _____ spoken to the manager before I arrived.",opts:["has","have","had","was"],ans:"had"},
    {q:"The train _____ departed before we reached the station.",opts:["has","have","had","was"],ans:"had"},
    {q:"He _____ worked there for years before he retired.",opts:["has","have","had","was"],ans:"had"},
    {q:"We _____ already ordered when she joined us.",opts:["have","has","had","were"],ans:"had"},
    {q:"I _____ just finished my homework when Dad came home.",opts:["have","has","had","am"],ans:"had"},
    {q:"She _____ lived in three countries before she was twenty.",opts:["has","have","had","was"],ans:"had"},
  ],

  // ============================================================
  // PAST PERFECT CONTINUOUS - POSITIVE
  // ============================================================
  past_perfect_continuous: [
    {q:"She _____ been crying — her eyes were red.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ been waiting for two hours when the bus came.",opts:["have","has","had","were"],ans:"had"},
    {q:"He was tired because he _____ been working all day.",opts:["has","have","had","is"],ans:"had"},
    {q:"I _____ been studying for three hours before I took a break.",opts:["have","has","had","am"],ans:"had"},
    {q:"We _____ been living there for five years before we moved.",opts:["have","has","had","were"],ans:"had"},
    {q:"She _____ been practising piano since morning.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ been arguing for an hour when she left.",opts:["have","has","had","were"],ans:"had"},
    {q:"He _____ been running for forty minutes when he fell.",opts:["has","have","had","was"],ans:"had"},
    {q:"I _____ been looking for my cat for an hour.",opts:["have","has","had","am"],ans:"had"},
    {q:"The children _____ been playing outside all afternoon.",opts:["have","has","had","were"],ans:"had"},
    {q:"She _____ been teaching for twenty years before retiring.",opts:["has","have","had","was"],ans:"had"},
    {q:"He _____ been saving money for months to buy that gift.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ been travelling for days when they finally arrived.",opts:["have","has","had","were"],ans:"had"},
    {q:"I _____ been feeling unwell before the doctor visited.",opts:["have","has","had","am"],ans:"had"},
    {q:"We _____ been trying to fix it for hours.",opts:["have","has","had","were"],ans:"had"},
    {q:"She _____ been writing the report all morning.",opts:["has","have","had","was"],ans:"had"},
    {q:"He _____ been sleeping for twelve hours when we woke him.",opts:["has","have","had","was"],ans:"had"},
    {q:"They _____ been building the house for a year before it collapsed.",opts:["have","has","had","were"],ans:"had"},
    {q:"I _____ been dreaming when the alarm went off.",opts:["have","has","had","am"],ans:"had"},
    {q:"The dog _____ been barking all night before it finally stopped.",opts:["have","has","had","was"],ans:"had"},
  ],

  // ============================================================
  // PRESENT SIMPLE - POSITIVE
  // ============================================================
  present_simple: [
    {q:"Every day, the dog _____ in the garden.",opts:["play","plays","played","playing"],ans:"plays"},
    {q:"I _____ pizza more than pasta.",opts:["like","likes","liked","liking"],ans:"like"},
    {q:"She _____ her teeth twice a day.",opts:["brush","brushed","brushes","brushing"],ans:"brushes"},
    {q:"Birds _____ south every winter.",opts:["flys","flies","flew","fly"],ans:"fly"},
    {q:"He _____ to work by train.",opts:["go","goes","went","going"],ans:"goes"},
    {q:"The sun _____ in the east.",opts:["rise","rises","rose","rising"],ans:"rises"},
    {q:"We _____ dinner at 7 pm.",opts:["have","has","had","having"],ans:"have"},
    {q:"She _____ three languages.",opts:["speak","speaks","spoke","speaking"],ans:"speaks"},
    {q:"Cats _____ fish and meat.",opts:["eat","eats","ate","eating"],ans:"eat"},
    {q:"He _____ the piano very well.",opts:["play","plays","played","playing"],ans:"plays"},
    {q:"I _____ my homework after school.",opts:["do","does","did","doing"],ans:"do"},
    {q:"The teacher _____ clearly.",opts:["explain","explains","explained","explaining"],ans:"explains"},
    {q:"They _____ in London.",opts:["live","lives","lived","living"],ans:"live"},
    {q:"She _____ a novel every month.",opts:["read","reads","read","reading"],ans:"reads"},
    {q:"Water _____ at 100 degrees Celsius.",opts:["boil","boils","boiled","boiling"],ans:"boils"},
    {q:"He _____ very fast.",opts:["run","runs","ran","running"],ans:"runs"},
    {q:"We _____ to the park on Sundays.",opts:["walk","walks","walked","walking"],ans:"walk"},
    {q:"She _____ letters to her grandmother.",opts:["write","writes","wrote","writing"],ans:"writes"},
    {q:"The Earth _____ around the sun.",opts:["move","moves","moved","moving"],ans:"moves"},
    {q:"I _____ my bed every morning.",opts:["make","makes","made","making"],ans:"make"},
    {q:"He _____ football for the school team.",opts:["play","plays","played","playing"],ans:"plays"},
    {q:"She _____ very early every morning.",opts:["wake","wakes","woke","waking"],ans:"wakes"},
    {q:"The bus _____ at 8 o'clock.",opts:["arrive","arrives","arrived","arriving"],ans:"arrives"},
    {q:"They _____ their grandparents every Sunday.",opts:["visit","visits","visited","visiting"],ans:"visit"},
    {q:"He _____ a big breakfast every day.",opts:["eat","eats","ate","eating"],ans:"eats"},
    {q:"I _____ English lessons on Monday.",opts:["have","has","had","having"],ans:"have"},
    {q:"She _____ her dog twice a day.",opts:["walk","walks","walked","walking"],ans:"walks"},
    {q:"The library _____ at 9 am.",opts:["open","opens","opened","opening"],ans:"opens"},
    {q:"We _____ our car every weekend.",opts:["wash","washes","washed","washing"],ans:"wash"},
    {q:"He _____ the newspaper after breakfast.",opts:["read","reads","read","reading"],ans:"reads"},
  ],

  // ============================================================
  // PRESENT CONTINUOUS - POSITIVE
  // ============================================================
  present_continuous: [
    {q:"Look! The baby _____ right now.",opts:["sleep","slept","is sleeping","sleeps"],ans:"is sleeping"},
    {q:"We _____ to the beach today.",opts:["go","went","are going","goes"],ans:"are going"},
    {q:"She _____ a new language this year.",opts:["learn","learned","is learning","learns"],ans:"is learning"},
    {q:"I _____ dinner. Can you call later?",opts:["cook","cooked","am cooking","cooks"],ans:"am cooking"},
    {q:"They _____ a new house at the moment.",opts:["build","built","are building","builds"],ans:"are building"},
    {q:"He _____ his project right now.",opts:["finish","finished","is finishing","finishes"],ans:"is finishing"},
    {q:"The children _____ in the park.",opts:["play","played","are playing","plays"],ans:"are playing"},
    {q:"I _____ a letter to my friend.",opts:["write","wrote","am writing","writes"],ans:"am writing"},
    {q:"She _____ her hair this morning.",opts:["wash","washed","is washing","washes"],ans:"is washing"},
    {q:"He _____ on the phone right now.",opts:["talk","talked","is talking","talks"],ans:"is talking"},
    {q:"We _____ for the exam this week.",opts:["study","studied","are studying","studies"],ans:"are studying"},
    {q:"The dog _____ its bone.",opts:["bury","buried","is burying","buries"],ans:"is burying"},
    {q:"She _____ to music while she exercises.",opts:["listen","listened","is listening","listens"],ans:"is listening"},
    {q:"I _____ better now, thank you.",opts:["feel","felt","am feeling","feels"],ans:"am feeling"},
    {q:"They _____ a party for her birthday.",opts:["plan","planned","are planning","plans"],ans:"are planning"},
    {q:"He _____ at us and waving.",opts:["smile","smiled","is smiling","smiles"],ans:"is smiling"},
    {q:"She _____ with her mum this week.",opts:["stay","stayed","is staying","stays"],ans:"is staying"},
    {q:"I _____ my best to help.",opts:["try","tried","am trying","tries"],ans:"am trying"},
    {q:"The cat _____ on the warm mat.",opts:["sit","sat","is sitting","sits"],ans:"is sitting"},
    {q:"We _____ a film tonight.",opts:["watch","watched","are watching","watches"],ans:"are watching"},
    {q:"He _____ his bedroom right now.",opts:["clean","cleaned","is cleaning","cleans"],ans:"is cleaning"},
    {q:"She _____ for her lost cat.",opts:["look","looked","is looking","looks"],ans:"is looking"},
    {q:"The sun _____ brightly today.",opts:["shine","shone","is shining","shines"],ans:"is shining"},
    {q:"I _____ a new book at the moment.",opts:["read","read","am reading","reads"],ans:"am reading"},
    {q:"They _____ about moving to a new city.",opts:["think","thought","are thinking","thinks"],ans:"are thinking"},
    {q:"He _____ to lose some weight.",opts:["try","tried","is trying","tries"],ans:"is trying"},
    {q:"She _____ at the funny picture.",opts:["laugh","laughed","is laughing","laughs"],ans:"is laughing"},
    {q:"We _____ our homework together.",opts:["do","did","are doing","does"],ans:"are doing"},
    {q:"The baby _____ for its bottle.",opts:["cry","cried","is crying","cries"],ans:"is crying"},
    {q:"I _____ forward to the holidays.",opts:["look","looked","am looking","looks"],ans:"am looking"},
  ],

  // ============================================================
  // PRESENT PERFECT - POSITIVE
  // ============================================================
  present_perfect: [
    {q:"She _____ never tried sushi before.",opts:["have","has","had","is"],ans:"has"},
    {q:"I _____ just finished my homework!",opts:["have","has","had","am"],ans:"have"},
    {q:"They _____ already left for school.",opts:["have","has","had","are"],ans:"have"},
    {q:"He _____ lost his keys again.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ lived here for ten years.",opts:["have","has","had","are"],ans:"have"},
    {q:"She _____ visited Paris three times.",opts:["have","has","had","is"],ans:"has"},
    {q:"I _____ known her since we were five.",opts:["have","has","had","am"],ans:"have"},
    {q:"He _____ already eaten his dinner.",opts:["have","has","had","is"],ans:"has"},
    {q:"They _____ just arrived home.",opts:["have","has","had","are"],ans:"have"},
    {q:"She _____ written five books.",opts:["have","has","had","is"],ans:"has"},
    {q:"I _____ never been to Australia.",opts:["have","has","had","am"],ans:"have"},
    {q:"He _____ worked here for two years.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ seen that film already.",opts:["have","has","had","are"],ans:"have"},
    {q:"She _____ just called you.",opts:["have","has","had","is"],ans:"has"},
    {q:"I _____ always loved music.",opts:["have","has","had","am"],ans:"have"},
    {q:"They _____ built a new school in our town.",opts:["have","has","had","are"],ans:"have"},
    {q:"He _____ broken his arm twice.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ grown so tall this year.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ just moved into a new house.",opts:["have","has","had","are"],ans:"have"},
    {q:"I _____ read that book three times.",opts:["have","has","had","am"],ans:"have"},
    {q:"He _____ never met the president.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ been very busy lately.",opts:["have","has","had","is"],ans:"has"},
    {q:"They _____ won every game this season.",opts:["have","has","had","are"],ans:"have"},
    {q:"I _____ forgotten where I put my phone.",opts:["have","has","had","am"],ans:"have"},
    {q:"He _____ bought a new car.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ studied hard for the exam.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ tried every restaurant in town.",opts:["have","has","had","are"],ans:"have"},
    {q:"I _____ just seen a shooting star!",opts:["have","has","had","am"],ans:"have"},
    {q:"He _____ taught here since 2010.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ recently started a new hobby.",opts:["have","has","had","is"],ans:"has"},
  ],

  // ============================================================
  // PRESENT PERFECT CONTINUOUS - POSITIVE
  // ============================================================
  present_perfect_continuous: [
    {q:"I _____ been waiting here for twenty minutes!",opts:["have","has","had","am"],ans:"have"},
    {q:"She _____ been feeling unwell since Monday.",opts:["have","has","had","is"],ans:"has"},
    {q:"They _____ been building that house for a year.",opts:["have","has","had","are"],ans:"have"},
    {q:"How long _____ you been studying English?",opts:["have","has","had","are"],ans:"have"},
    {q:"He _____ been running every morning for months.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ been waiting for the bus for half an hour.",opts:["have","has","had","are"],ans:"have"},
    {q:"She _____ been teaching here since January.",opts:["have","has","had","is"],ans:"has"},
    {q:"I _____ been learning the guitar for six months.",opts:["have","has","had","am"],ans:"have"},
    {q:"They _____ been arguing all morning.",opts:["have","has","had","are"],ans:"have"},
    {q:"He _____ been working on this project for weeks.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ been crying — her eyes are red.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ been trying to fix this all day.",opts:["have","has","had","are"],ans:"have"},
    {q:"I _____ been thinking about you all day.",opts:["have","has","had","am"],ans:"have"},
    {q:"The kids _____ been playing outside since noon.",opts:["have","has","had","are"],ans:"have"},
    {q:"He _____ been saving up for a new phone.",opts:["have","has","had","is"],ans:"has"},
    {q:"She _____ been practising her speech all week.",opts:["have","has","had","is"],ans:"has"},
    {q:"They _____ been travelling around Europe.",opts:["have","has","had","are"],ans:"have"},
    {q:"I _____ been reading this book for a month.",opts:["have","has","had","am"],ans:"have"},
    {q:"It _____ been raining all morning.",opts:["have","has","had","is"],ans:"has"},
    {q:"We _____ been looking forward to this trip.",opts:["have","has","had","are"],ans:"have"},
  ],

  // ============================================================
  // FUTURE SIMPLE - POSITIVE
  // ============================================================
  future_simple: [
    {q:"I think she _____ win the competition.",opts:["win","wins","will win","won"],ans:"will win"},
    {q:"Don't worry — I _____ help you.",opts:["help","helps","will help","helped"],ans:"will help"},
    {q:"They _____ be at the party tonight.",opts:["are","were","will be","been"],ans:"will be"},
    {q:"It _____ snow tomorrow, I think.",opts:["snows","snowed","will snow","is snowing"],ans:"will snow"},
    {q:"She _____ call you back soon.",opts:["call","calls","will call","called"],ans:"will call"},
    {q:"We _____ visit Grandma next weekend.",opts:["visit","visits","will visit","visited"],ans:"will visit"},
    {q:"He _____ finish the work by Monday.",opts:["finish","finishes","will finish","finished"],ans:"will finish"},
    {q:"I _____ bring some snacks to the party.",opts:["bring","brings","will bring","brought"],ans:"will bring"},
    {q:"The weather _____ be better tomorrow.",opts:["is","was","will be","been"],ans:"will be"},
    {q:"She _____ study medicine when she grows up.",opts:["study","studies","will study","studied"],ans:"will study"},
    {q:"They _____ move to a new house next year.",opts:["move","moves","will move","moved"],ans:"will move"},
    {q:"I _____ always remember this day.",opts:["remember","remembers","will remember","remembered"],ans:"will remember"},
    {q:"He _____ be ten years old next month.",opts:["is","was","will be","been"],ans:"will be"},
    {q:"We _____ go camping this summer.",opts:["go","goes","will go","went"],ans:"will go"},
    {q:"She _____ make a great teacher one day.",opts:["make","makes","will make","made"],ans:"will make"},
    {q:"I _____ pick you up at the airport.",opts:["pick","picks","will pick","picked"],ans:"will pick"},
    {q:"It _____ take about an hour to get there.",opts:["take","takes","will take","took"],ans:"will take"},
    {q:"They _____ open the new shop next month.",opts:["open","opens","will open","opened"],ans:"will open"},
    {q:"He _____ probably be late again.",opts:["is","was","will be","been"],ans:"will be"},
    {q:"She _____ send you the details tonight.",opts:["send","sends","will send","sent"],ans:"will send"},
    {q:"I _____ do my best in the exam.",opts:["do","does","will do","did"],ans:"will do"},
    {q:"We _____ meet at the café at noon.",opts:["meet","meets","will meet","met"],ans:"will meet"},
    {q:"He _____ grow up to be a great man.",opts:["grow","grows","will grow","grew"],ans:"will grow"},
    {q:"She _____ not forget what you said.",opts:["forget","forgets","will forget","forgot"],ans:"will forget"},
    {q:"They _____ arrive before midnight.",opts:["arrive","arrives","will arrive","arrived"],ans:"will arrive"},
    {q:"I promise I _____ be there.",opts:["am","was","will be","been"],ans:"will be"},
    {q:"The concert _____ start at 8 pm.",opts:["start","starts","will start","started"],ans:"will start"},
    {q:"She _____ feel much better after some rest.",opts:["feel","feels","will feel","felt"],ans:"will feel"},
    {q:"We _____ know the results by Friday.",opts:["know","knows","will know","knew"],ans:"will know"},
    {q:"He _____ work harder next term.",opts:["work","works","will work","worked"],ans:"will work"},
  ],

  // ============================================================
  // FUTURE CONTINUOUS - POSITIVE
  // ============================================================
  future_continuous: [
    {q:"At midnight, we _____ sleeping.",opts:["will be","will","are","were"],ans:"will be"},
    {q:"She _____ working when you arrive.",opts:["will be","will","is","was"],ans:"will be"},
    {q:"This time next year, I _____ studying at university.",opts:["will","am","will be","was"],ans:"will be"},
    {q:"They _____ waiting for you when you land.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"He _____ playing football at 5 pm tomorrow.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"I _____ thinking of you when you give your speech.",opts:["am","was","will be","will"],ans:"will be"},
    {q:"We _____ having dinner when you call.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"She _____ travelling across Europe this time next month.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"The children _____ sleeping by 9 pm.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"He _____ running the marathon on Sunday.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"I _____ working late tomorrow, I'm afraid.",opts:["am","was","will be","will"],ans:"will be"},
    {q:"They _____ celebrating all night.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"She _____ sitting in the front row at the show.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"We _____ leaving early tomorrow morning.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"He _____ waiting outside the school at 3 pm.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"I _____ watching the match at 8 tonight.",opts:["am","was","will be","will"],ans:"will be"},
    {q:"This time tomorrow, she _____ flying to Australia.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"They _____ practising their lines for the play.",opts:["are","were","will be","will"],ans:"will be"},
    {q:"He _____ giving his presentation at noon.",opts:["is","was","will be","will"],ans:"will be"},
    {q:"We _____ looking forward to seeing you!",opts:["are","were","will be","will"],ans:"will be"},
  ],

  // ============================================================
  // FUTURE PERFECT - POSITIVE
  // ============================================================
  future_perfect: [
    {q:"By Friday, I _____ finished my project.",opts:["will","will have","have","had"],ans:"will have"},
    {q:"She _____ graduated by the time you return.",opts:["will","has","will have","had"],ans:"will have"},
    {q:"They _____ eaten before the guests arrive.",opts:["will","are","will have","have"],ans:"will have"},
    {q:"By next year, he _____ learned 1000 new words.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"I _____ finished this book by the weekend.",opts:["will","have","had","will have"],ans:"will have"},
    {q:"She _____ saved enough money by December.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"By the time you read this, I _____ left the country.",opts:["will","have","had","will have"],ans:"will have"},
    {q:"They _____ built the bridge by next spring.",opts:["will","are","have","will have"],ans:"will have"},
    {q:"He _____ retired by the time he is sixty.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"I _____ lived here for twenty years by 2030.",opts:["will","have","had","will have"],ans:"will have"},
    {q:"She _____ finished cooking before we arrive.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"We _____ visited all the museums by Thursday.",opts:["will","are","have","will have"],ans:"will have"},
    {q:"He _____ written five chapters by the end of the month.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"By next Monday, she _____ completed the course.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"I _____ eaten by the time you get here.",opts:["will","have","had","will have"],ans:"will have"},
    {q:"They _____ solved the problem before noon.",opts:["will","are","have","will have"],ans:"will have"},
    {q:"He _____ driven 500 km by evening.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"She _____ read the whole book by tonight.",opts:["will","has","had","will have"],ans:"will have"},
    {q:"We _____ arrived before the film starts.",opts:["will","are","have","will have"],ans:"will have"},
    {q:"I _____ forgotten all about it by then.",opts:["will","have","had","will have"],ans:"will have"},
  ],

  // ============================================================
  // FUTURE PERFECT CONTINUOUS - POSITIVE
  // ============================================================
  future_perfect_continuous: [
    {q:"By next March, I _____ been learning French for a year.",opts:["will have","have","will","had"],ans:"will have"},
    {q:"She _____ been working here for ten years by June.",opts:["will have","has","will","had"],ans:"will have"},
    {q:"By the time he retires, he _____ been teaching for 30 years.",opts:["will have","has","have","had"],ans:"will have"},
    {q:"They _____ been travelling for six months when they reach home.",opts:["will have","have","are","had"],ans:"will have"},
    {q:"I _____ been playing tennis for five years by my next birthday.",opts:["will have","have","am","had"],ans:"will have"},
    {q:"He _____ been studying medicine for six years by graduation.",opts:["will have","has","is","had"],ans:"will have"},
    {q:"She _____ been waiting for two hours by the time he shows up.",opts:["will have","has","is","had"],ans:"will have"},
    {q:"We _____ been living here for a decade by 2030.",opts:["will have","have","are","had"],ans:"will have"},
    {q:"By the end of this month, I _____ been exercising daily for 100 days.",opts:["will have","have","am","had"],ans:"will have"},
    {q:"They _____ been building the school for three years by then.",opts:["will have","have","are","had"],ans:"will have"},
    {q:"She _____ been singing in the choir for fifteen years by next concert.",opts:["will have","has","is","had"],ans:"will have"},
    {q:"He _____ been saving money for two years by the time he buys the car.",opts:["will have","has","is","had"],ans:"will have"},
    {q:"I _____ been reading this series for months by the time the last book comes out.",opts:["will have","have","am","had"],ans:"will have"},
    {q:"We _____ been working on this project for a year by next week.",opts:["will have","have","are","had"],ans:"will have"},
    {q:"By tomorrow, he _____ been walking for 24 hours straight.",opts:["will have","has","is","had"],ans:"will have"},
  ],

  // ============================================================
  // NEGATIVES - PAST SIMPLE
  // ============================================================
  neg_past_simple: [
    {q:"I _____ go to school yesterday. (neg)",opts:["not went","did not go","was not go","had not go"],ans:"did not go"},
    {q:"She _____ eat breakfast this morning. (neg)",opts:["not ate","did not eat","was not eat","has not eat"],ans:"did not eat"},
    {q:"They _____ finish the homework. (neg)",opts:["not finished","did not finish","were not finish","had not finish"],ans:"did not finish"},
    {q:"He _____ come to the party. (neg)",opts:["not came","did not come","was not come","has not come"],ans:"did not come"},
    {q:"We _____ see the film. (neg)",opts:["not saw","did not see","were not see","had not see"],ans:"did not see"},
    {q:"I _____ understand the question. (neg)",opts:["not understood","did not understand","was not understand","have not understand"],ans:"did not understand"},
    {q:"She _____ sleep well last night. (neg)",opts:["not slept","did not sleep","was not sleep","has not sleep"],ans:"did not sleep"},
    {q:"He _____ bring his lunch. (neg)",opts:["not brought","did not bring","was not bring","has not bring"],ans:"did not bring"},
    {q:"We _____ win the match. (neg)",opts:["not won","did not win","were not win","have not win"],ans:"did not win"},
    {q:"They _____ arrive on time. (neg)",opts:["not arrived","did not arrive","were not arrive","had not arrive"],ans:"did not arrive"},
    {q:"I _____ know the answer. (neg)",opts:["not knew","did not know","was not know","have not know"],ans:"did not know"},
    {q:"She _____ call me back. (neg)",opts:["not called","did not call","was not call","has not call"],ans:"did not call"},
    {q:"He _____ pay the bill. (neg)",opts:["not paid","did not pay","was not pay","has not pay"],ans:"did not pay"},
    {q:"We _____ visit Grandma last week. (neg)",opts:["not visited","did not visit","were not visit","have not visit"],ans:"did not visit"},
    {q:"They _____ enjoy the meal. (neg)",opts:["not enjoyed","did not enjoy","were not enjoy","had not enjoy"],ans:"did not enjoy"},
    {q:"I _____ remember her name. (neg)",opts:["not remembered","did not remember","was not remember","have not remember"],ans:"did not remember"},
    {q:"She _____ want to come. (neg)",opts:["not wanted","did not want","was not want","has not want"],ans:"did not want"},
    {q:"He _____ pass the exam. (neg)",opts:["not passed","did not pass","was not pass","has not pass"],ans:"did not pass"},
    {q:"We _____ buy the tickets. (neg)",opts:["not bought","did not buy","were not buy","have not buy"],ans:"did not buy"},
    {q:"They _____ find the keys. (neg)",opts:["not found","did not find","were not find","had not find"],ans:"did not find"},
  ],

  // ============================================================
  // NEGATIVES - PAST CONTINUOUS
  // ============================================================
  neg_past_continuous: [
    {q:"I _____ paying attention. (neg)",opts:["not was","was not","did not","am not"],ans:"was not"},
    {q:"She _____ sleeping when I arrived. (neg)",opts:["did not sleeping","was not sleeping","is not sleeping","had not sleeping"],ans:"was not sleeping"},
    {q:"They _____ playing nicely together. (neg)",opts:["did not playing","were not playing","are not playing","had not playing"],ans:"were not playing"},
    {q:"He _____ listening to the teacher. (neg)",opts:["did not listening","was not listening","is not listening","had not listening"],ans:"was not listening"},
    {q:"We _____ making any noise. (neg)",opts:["did not making","were not making","are not making","had not making"],ans:"were not making"},
    {q:"She _____ trying hard enough. (neg)",opts:["did not trying","was not trying","is not trying","had not trying"],ans:"was not trying"},
    {q:"I _____ watching the road carefully. (neg)",opts:["did not watching","was not watching","am not watching","had not watching"],ans:"was not watching"},
    {q:"The children _____ behaving well. (neg)",opts:["did not behaving","were not behaving","are not behaving","had not behaving"],ans:"were not behaving"},
    {q:"He _____ feeling well yesterday. (neg)",opts:["did not feeling","was not feeling","is not feeling","had not feeling"],ans:"was not feeling"},
    {q:"They _____ working when the boss came in. (neg)",opts:["did not working","were not working","are not working","had not working"],ans:"were not working"},
  ],

  // ============================================================
  // NEGATIVES - PAST PERFECT
  // ============================================================
  neg_past_perfect: [
    {q:"I _____ finished before the deadline. (neg)",opts:["have not finished","has not finished","had not finished","did not finish"],ans:"had not finished"},
    {q:"She _____ seen snow before last winter. (neg)",opts:["has not seen","have not seen","had not seen","did not see"],ans:"had not seen"},
    {q:"They _____ eaten before the show. (neg)",opts:["have not eaten","has not eaten","had not eaten","did not eat"],ans:"had not eaten"},
    {q:"He _____ met her before that day. (neg)",opts:["has not met","have not met","had not met","did not meet"],ans:"had not met"},
    {q:"We _____ packed our bags when the taxi came. (neg)",opts:["have not packed","has not packed","had not packed","did not pack"],ans:"had not packed"},
    {q:"I _____ realised the mistake until it was too late. (neg)",opts:["have not realised","has not realised","had not realised","did not realise"],ans:"had not realised"},
    {q:"She _____ finished cooking when the guests arrived. (neg)",opts:["has not finished","have not finished","had not finished","did not finish"],ans:"had not finished"},
    {q:"They _____ left by the time we arrived. (neg)",opts:["have not left","has not left","had not left","did not leave"],ans:"had not left"},
    {q:"He _____ studied for the test, so he failed. (neg)",opts:["has not studied","have not studied","had not studied","did not study"],ans:"had not studied"},
    {q:"We _____ been there before that trip. (neg)",opts:["have not been","has not been","had not been","did not be"],ans:"had not been"},
  ],

  // ============================================================
  // NEGATIVES - PRESENT SIMPLE
  // ============================================================
  neg_present_simple: [
    {q:"I _____ like vegetables. (neg)",opts:["am not like","not like","do not like","does not likes"],ans:"do not like"},
    {q:"She _____ eat meat. (neg)",opts:["do not eat","does not eat","is not eat","has not eat"],ans:"does not eat"},
    {q:"They _____ live nearby. (neg)",opts:["does not live","do not live","are not live","have not live"],ans:"do not live"},
    {q:"He _____ speak Spanish. (neg)",opts:["do not speak","does not speak","is not speak","has not speak"],ans:"does not speak"},
    {q:"We _____ have a dog. (neg)",opts:["does not have","do not have","are not have","have not have"],ans:"do not have"},
    {q:"She _____ know the answer. (neg)",opts:["do not know","does not know","is not know","has not know"],ans:"does not know"},
    {q:"I _____ understand this lesson. (neg)",opts:["am not understand","not understand","do not understand","does not understand"],ans:"do not understand"},
    {q:"He _____ work on Sundays. (neg)",opts:["do not work","does not work","is not work","has not work"],ans:"does not work"},
    {q:"They _____ play cricket. (neg)",opts:["does not play","do not play","are not play","have not play"],ans:"do not play"},
    {q:"She _____ go to that school. (neg)",opts:["do not go","does not go","is not go","has not go"],ans:"does not go"},
    {q:"I _____ drink coffee. (neg)",opts:["am not drink","not drink","do not drink","does not drink"],ans:"do not drink"},
    {q:"He _____ watch horror films. (neg)",opts:["do not watch","does not watch","is not watch","has not watch"],ans:"does not watch"},
    {q:"We _____ need any help. (neg)",opts:["does not need","do not need","are not need","have not need"],ans:"do not need"},
    {q:"She _____ wake up early. (neg)",opts:["do not wake","does not wake","is not wake","has not wake"],ans:"does not wake"},
    {q:"They _____ eat fast food often. (neg)",opts:["does not eat","do not eat","are not eat","have not eat"],ans:"do not eat"},
  ],

  // ============================================================
  // NEGATIVES - PRESENT CONTINUOUS
  // ============================================================
  neg_present_continuous: [
    {q:"The kids _____ playing outside now. (neg)",opts:["do not playing","are not playing","is not playing","not playing"],ans:"are not playing"},
    {q:"She _____ listening to you right now. (neg)",opts:["do not listening","is not listening","are not listening","not listening"],ans:"is not listening"},
    {q:"I _____ feeling well today. (neg)",opts:["do not feeling","is not feeling","am not feeling","not feeling"],ans:"am not feeling"},
    {q:"He _____ trying his best. (neg)",opts:["do not trying","is not trying","are not trying","not trying"],ans:"is not trying"},
    {q:"They _____ coming to dinner tonight. (neg)",opts:["does not coming","are not coming","is not coming","not coming"],ans:"are not coming"},
    {q:"She _____ wearing her uniform today. (neg)",opts:["do not wearing","is not wearing","are not wearing","not wearing"],ans:"is not wearing"},
    {q:"I _____ watching that show anymore. (neg)",opts:["do not watching","is not watching","am not watching","not watching"],ans:"am not watching"},
    {q:"He _____ sleeping — he's reading. (neg)",opts:["do not sleeping","is not sleeping","are not sleeping","not sleeping"],ans:"is not sleeping"},
    {q:"We _____ going on holiday this year. (neg)",opts:["does not going","are not going","is not going","not going"],ans:"are not going"},
    {q:"The dog _____ barking anymore. (neg)",opts:["do not barking","is not barking","are not barking","not barking"],ans:"is not barking"},
  ],

  // ============================================================
  // NEGATIVES - PRESENT PERFECT
  // ============================================================
  neg_present_perfect: [
    {q:"We _____ visited Paris before. (neg)",opts:["did not visit","had not visited","have not visited","are not visited"],ans:"have not visited"},
    {q:"She _____ finished her homework yet. (neg)",opts:["did not finish","had not finished","has not finished","is not finished"],ans:"has not finished"},
    {q:"I _____ seen that movie. (neg)",opts:["did not see","had not seen","have not seen","am not seen"],ans:"have not seen"},
    {q:"He _____ eaten breakfast yet. (neg)",opts:["did not eat","had not eaten","has not eaten","is not eaten"],ans:"has not eaten"},
    {q:"They _____ arrived yet. (neg)",opts:["did not arrive","had not arrived","have not arrived","are not arrived"],ans:"have not arrived"},
    {q:"She _____ called me back. (neg)",opts:["did not call","had not called","has not called","is not called"],ans:"has not called"},
    {q:"I _____ decided yet. (neg)",opts:["did not decide","had not decided","have not decided","am not decided"],ans:"have not decided"},
    {q:"He _____ met the new teacher yet. (neg)",opts:["did not meet","had not met","has not met","is not met"],ans:"has not met"},
    {q:"We _____ tried that restaurant. (neg)",opts:["did not try","had not tried","have not tried","are not tried"],ans:"have not tried"},
    {q:"She _____ been to Japan. (neg)",opts:["did not be","had not been","has not been","is not been"],ans:"has not been"},
  ],

  // ============================================================
  // NEGATIVES - FUTURE SIMPLE
  // ============================================================
  neg_future_simple: [
    {q:"I _____ go to the party tomorrow. (neg)",opts:["am not go","do not go","will not go","would not go"],ans:"will not go"},
    {q:"She _____ be able to come. (neg)",opts:["is not","was not","will not be","does not be"],ans:"will not be"},
    {q:"They _____ finish in time. (neg)",opts:["are not finish","were not finish","will not finish","do not finish"],ans:"will not finish"},
    {q:"He _____ forget your birthday. (neg)",opts:["does not forget","did not forget","will not forget","is not forget"],ans:"will not forget"},
    {q:"We _____ need any help. (neg)",opts:["do not need","did not need","will not need","are not need"],ans:"will not need"},
    {q:"I _____ tell anyone your secret. (neg)",opts:["do not tell","did not tell","will not tell","am not tell"],ans:"will not tell"},
    {q:"She _____ come if she's busy. (neg)",opts:["does not come","did not come","will not come","is not come"],ans:"will not come"},
    {q:"It _____ take long. (neg)",opts:["does not take","did not take","will not take","is not take"],ans:"will not take"},
    {q:"They _____ believe what happened. (neg)",opts:["do not believe","did not believe","will not believe","are not believe"],ans:"will not believe"},
    {q:"He _____ be late this time. (neg)",opts:["is not","was not","will not be","does not be"],ans:"will not be"},
  ],

  // ============================================================
  // NEGATIVES - FUTURE CONTINUOUS
  // ============================================================
  neg_future_continuous: [
    {q:"She _____ working at 9 pm. (neg)",opts:["is not working","will not be working","would not work","will not working"],ans:"will not be working"},
    {q:"I _____ sleeping at midnight. (neg)",opts:["am not sleeping","will not be sleeping","would not sleep","will not sleeping"],ans:"will not be sleeping"},
    {q:"They _____ waiting much longer. (neg)",opts:["are not waiting","will not be waiting","would not wait","will not waiting"],ans:"will not be waiting"},
    {q:"He _____ coming to school tomorrow. (neg)",opts:["is not coming","will not be coming","would not come","will not coming"],ans:"will not be coming"},
    {q:"We _____ using this room after noon. (neg)",opts:["are not using","will not be using","would not use","will not using"],ans:"will not be using"},
    {q:"She _____ living there next year. (neg)",opts:["is not living","will not be living","would not live","will not living"],ans:"will not be living"},
    {q:"I _____ working next Saturday. (neg)",opts:["am not working","will not be working","would not work","will not working"],ans:"will not be working"},
    {q:"He _____ playing in the match. (neg)",opts:["is not playing","will not be playing","would not play","will not playing"],ans:"will not be playing"},
    {q:"They _____ travelling this summer. (neg)",opts:["are not travelling","will not be travelling","would not travel","will not travelling"],ans:"will not be travelling"},
    {q:"We _____ eating out tonight. (neg)",opts:["are not eating","will not be eating","would not eat","will not eating"],ans:"will not be eating"},
  ],

  // ============================================================
  // NEGATIVES - FUTURE PERFECT
  // ============================================================
  neg_future_perfect: [
    {q:"I _____ finished by then. (neg)",opts:["have not finished","had not finished","will not have finished","do not finish"],ans:"will not have finished"},
    {q:"She _____ arrived by midnight. (neg)",opts:["has not arrived","had not arrived","will not have arrived","does not arrive"],ans:"will not have arrived"},
    {q:"They _____ completed the work in time. (neg)",opts:["have not completed","had not completed","will not have completed","do not complete"],ans:"will not have completed"},
    {q:"He _____ saved enough money by then. (neg)",opts:["has not saved","had not saved","will not have saved","does not save"],ans:"will not have saved"},
    {q:"We _____ eaten before the guests come. (neg)",opts:["have not eaten","had not eaten","will not have eaten","do not eat"],ans:"will not have eaten"},
  ],

  // ============================================================
  // QUESTIONS - PAST SIMPLE
  // ============================================================
  q_past_simple: [
    {q:"_____ she go to school yesterday?",opts:["Was she go?","Did she go?","Has she gone?","Had she go?"],ans:"Did she go?"},
    {q:"_____ they win the match?",opts:["Were they win?","Did they win?","Have they won?","Had they win?"],ans:"Did they win?"},
    {q:"_____ he eat breakfast?",opts:["Was he eat?","Did he eat?","Has he eaten?","Had he eat?"],ans:"Did he eat?"},
    {q:"_____ you see the film?",opts:["Were you see?","Did you see?","Have you seen?","Had you see?"],ans:"Did you see?"},
    {q:"_____ she finish her homework?",opts:["Was she finish?","Did she finish?","Has she finished?","Had she finish?"],ans:"Did she finish?"},
    {q:"_____ they arrive on time?",opts:["Were they arrive?","Did they arrive?","Have they arrived?","Had they arrive?"],ans:"Did they arrive?"},
    {q:"_____ he come to the party?",opts:["Was he come?","Did he come?","Has he come?","Had he come?"],ans:"Did he come?"},
    {q:"_____ you understand the lesson?",opts:["Were you understand?","Did you understand?","Have you understood?","Had you understand?"],ans:"Did you understand?"},
    {q:"_____ she bring her lunch?",opts:["Was she bring?","Did she bring?","Has she brought?","Had she bring?"],ans:"Did she bring?"},
    {q:"_____ we meet before?",opts:["Were we meet?","Did we meet?","Have we met?","Had we meet?"],ans:"Did we meet?"},
    {q:"_____ he pass the exam?",opts:["Was he pass?","Did he pass?","Has he passed?","Had he pass?"],ans:"Did he pass?"},
    {q:"_____ they enjoy the trip?",opts:["Were they enjoy?","Did they enjoy?","Have they enjoyed?","Had they enjoy?"],ans:"Did they enjoy?"},
    {q:"_____ you buy any food?",opts:["Were you buy?","Did you buy?","Have you bought?","Had you buy?"],ans:"Did you buy?"},
    {q:"_____ she call you back?",opts:["Was she call?","Did she call?","Has she called?","Had she call?"],ans:"Did she call?"},
    {q:"_____ he lock the door?",opts:["Was he lock?","Did he lock?","Has he locked?","Had he lock?"],ans:"Did he lock?"},
  ],

  // ============================================================
  // QUESTIONS - PAST CONTINUOUS
  // ============================================================
  q_past_continuous: [
    {q:"_____ they playing when you arrived?",opts:["Did they play?","Were they playing?","Are they playing?","Had they played?"],ans:"Were they playing?"},
    {q:"_____ she sleeping at 9 pm?",opts:["Did she sleep?","Was she sleeping?","Is she sleeping?","Had she slept?"],ans:"Was she sleeping?"},
    {q:"_____ he listening to music?",opts:["Did he listen?","Was he listening?","Is he listening?","Had he listened?"],ans:"Was he listening?"},
    {q:"_____ you working yesterday afternoon?",opts:["Did you work?","Were you working?","Are you working?","Had you worked?"],ans:"Were you working?"},
    {q:"_____ the children running in the hall?",opts:["Did the children run?","Were the children running?","Are they running?","Had they run?"],ans:"Were the children running?"},
    {q:"_____ it raining when you left?",opts:["Did it rain?","Was it raining?","Is it raining?","Had it rained?"],ans:"Was it raining?"},
    {q:"_____ she singing when you walked in?",opts:["Did she sing?","Was she singing?","Is she singing?","Had she sung?"],ans:"Was she singing?"},
    {q:"_____ they arguing again?",opts:["Did they argue?","Were they arguing?","Are they arguing?","Had they argued?"],ans:"Were they arguing?"},
    {q:"_____ he driving too fast?",opts:["Did he drive?","Was he driving?","Is he driving?","Had he driven?"],ans:"Was he driving?"},
    {q:"_____ you watching TV all night?",opts:["Did you watch?","Were you watching?","Are you watching?","Had you watched?"],ans:"Were you watching?"},
  ],

  // ============================================================
  // QUESTIONS - PAST PERFECT
  // ============================================================
  q_past_perfect: [
    {q:"_____ you finished before lunch?",opts:["Did you finish?","Have you finished?","Had you finished?","Were you finishing?"],ans:"Had you finished?"},
    {q:"_____ she ever been abroad before?",opts:["Did she go?","Has she been?","Had she ever been?","Was she going?"],ans:"Had she ever been?"},
    {q:"_____ they left before we arrived?",opts:["Did they leave?","Have they left?","Had they left?","Were they leaving?"],ans:"Had they left?"},
    {q:"_____ he seen that film before?",opts:["Did he see?","Has he seen?","Had he seen?","Was he seeing?"],ans:"Had he seen?"},
    {q:"_____ we met before that day?",opts:["Did we meet?","Have we met?","Had we met?","Were we meeting?"],ans:"Had we met?"},
    {q:"_____ she finished cooking before they arrived?",opts:["Did she finish?","Has she finished?","Had she finished?","Was she finishing?"],ans:"Had she finished?"},
    {q:"_____ you eaten before the party?",opts:["Did you eat?","Have you eaten?","Had you eaten?","Were you eating?"],ans:"Had you eaten?"},
    {q:"_____ he studied before the test?",opts:["Did he study?","Has he studied?","Had he studied?","Was he studying?"],ans:"Had he studied?"},
    {q:"_____ they built the house before winter?",opts:["Did they build?","Have they built?","Had they built?","Were they building?"],ans:"Had they built?"},
    {q:"_____ she packed her bag before the taxi came?",opts:["Did she pack?","Has she packed?","Had she packed?","Was she packing?"],ans:"Had she packed?"},
  ],

  // ============================================================
  // QUESTIONS - PRESENT SIMPLE
  // ============================================================
  q_present_simple: [
    {q:"_____ you like ice cream?",opts:["Are you like?","Do you like?","Does you like?","Have you liked?"],ans:"Do you like?"},
    {q:"_____ she play the piano?",opts:["Is she play?","Do she play?","Does she play?","Has she played?"],ans:"Does she play?"},
    {q:"_____ they live near here?",opts:["Are they live?","Do they live?","Does they live?","Have they lived?"],ans:"Do they live?"},
    {q:"_____ he eat meat?",opts:["Is he eat?","Do he eat?","Does he eat?","Has he eaten?"],ans:"Does he eat?"},
    {q:"_____ we need to bring anything?",opts:["Are we need?","Do we need?","Does we need?","Have we needed?"],ans:"Do we need?"},
    {q:"_____ she know the answer?",opts:["Is she know?","Do she know?","Does she know?","Has she known?"],ans:"Does she know?"},
    {q:"_____ you speak French?",opts:["Are you speak?","Do you speak?","Does you speak?","Have you spoken?"],ans:"Do you speak?"},
    {q:"_____ the bus stop here?",opts:["Is the bus stop?","Do the bus stop?","Does the bus stop?","Has the bus stopped?"],ans:"Does the bus stop?"},
    {q:"_____ they enjoy cooking?",opts:["Are they enjoy?","Do they enjoy?","Does they enjoy?","Have they enjoyed?"],ans:"Do they enjoy?"},
    {q:"_____ he understand the rules?",opts:["Is he understand?","Do he understand?","Does he understand?","Has he understood?"],ans:"Does he understand?"},
    {q:"_____ she wake up early?",opts:["Is she wake?","Do she wake?","Does she wake?","Has she woken?"],ans:"Does she wake?"},
    {q:"_____ you walk to school?",opts:["Are you walk?","Do you walk?","Does you walk?","Have you walked?"],ans:"Do you walk?"},
    {q:"_____ he work on Saturdays?",opts:["Is he work?","Do he work?","Does he work?","Has he worked?"],ans:"Does he work?"},
    {q:"_____ we have enough time?",opts:["Are we have?","Do we have?","Does we have?","Have we had?"],ans:"Do we have?"},
    {q:"_____ they visit often?",opts:["Are they visit?","Do they visit?","Does they visit?","Have they visited?"],ans:"Do they visit?"},
  ],

  // ============================================================
  // QUESTIONS - PRESENT CONTINUOUS
  // ============================================================
  q_present_continuous: [
    {q:"_____ it raining outside?",opts:["Does it rain?","Did it rain?","Is it raining?","Has it rained?"],ans:"Is it raining?"},
    {q:"_____ she coming to the party?",opts:["Does she come?","Did she come?","Is she coming?","Has she come?"],ans:"Is she coming?"},
    {q:"_____ they watching TV right now?",opts:["Do they watch?","Did they watch?","Are they watching?","Have they watched?"],ans:"Are they watching?"},
    {q:"_____ he working from home today?",opts:["Does he work?","Did he work?","Is he working?","Has he worked?"],ans:"Is he working?"},
    {q:"_____ you listening to me?",opts:["Do you listen?","Did you listen?","Are you listening?","Have you listened?"],ans:"Are you listening?"},
    {q:"_____ the children sleeping yet?",opts:["Do the children sleep?","Did they sleep?","Are the children sleeping?","Have they slept?"],ans:"Are the children sleeping?"},
    {q:"_____ she studying for the exam?",opts:["Does she study?","Did she study?","Is she studying?","Has she studied?"],ans:"Is she studying?"},
    {q:"_____ we going the right way?",opts:["Do we go?","Did we go?","Are we going?","Have we gone?"],ans:"Are we going?"},
    {q:"_____ he feeling better today?",opts:["Does he feel?","Did he feel?","Is he feeling?","Has he felt?"],ans:"Is he feeling?"},
    {q:"_____ you enjoying the trip?",opts:["Do you enjoy?","Did you enjoy?","Are you enjoying?","Have you enjoyed?"],ans:"Are you enjoying?"},
  ],

  // ============================================================
  // QUESTIONS - PRESENT PERFECT
  // ============================================================
  q_present_perfect: [
    {q:"_____ they ever seen snow?",opts:["Did they see?","Were they seeing?","Have they ever seen?","Had they seen?"],ans:"Have they ever seen?"},
    {q:"_____ she been to Japan?",opts:["Did she go?","Was she going?","Has she been?","Had she been?"],ans:"Has she been?"},
    {q:"_____ you finished your homework?",opts:["Did you finish?","Were you finishing?","Have you finished?","Had you finished?"],ans:"Have you finished?"},
    {q:"_____ he ever tried sushi?",opts:["Did he try?","Was he trying?","Has he ever tried?","Had he tried?"],ans:"Has he ever tried?"},
    {q:"_____ they arrived yet?",opts:["Did they arrive?","Were they arriving?","Have they arrived?","Had they arrived?"],ans:"Have they arrived?"},
    {q:"_____ she met the new teacher?",opts:["Did she meet?","Was she meeting?","Has she met?","Had she met?"],ans:"Has she met?"},
    {q:"_____ I done something wrong?",opts:["Did I do?","Was I doing?","Have I done?","Had I done?"],ans:"Have I done?"},
    {q:"_____ we been here before?",opts:["Did we come?","Were we coming?","Have we been?","Had we been?"],ans:"Have we been?"},
    {q:"_____ he called yet?",opts:["Did he call?","Was he calling?","Has he called?","Had he called?"],ans:"Has he called?"},
    {q:"_____ you ever won a prize?",opts:["Did you win?","Were you winning?","Have you ever won?","Had you won?"],ans:"Have you ever won?"},
  ],

  // ============================================================
  // QUESTIONS - PRESENT PERFECT CONTINUOUS
  // ============================================================
  q_present_perfect_continuous: [
    {q:"_____ you been waiting here long?",opts:["Were you?","Did you wait?","Have you been waiting?","Are you waiting?"],ans:"Have you been waiting?"},
    {q:"_____ she been feeling well?",opts:["Was she?","Did she feel?","Has she been feeling?","Is she feeling?"],ans:"Has she been feeling?"},
    {q:"_____ they been arguing again?",opts:["Were they?","Did they argue?","Have they been arguing?","Are they arguing?"],ans:"Have they been arguing?"},
    {q:"How long _____ he been learning the piano?",opts:["was","did","has","is"],ans:"has"},
    {q:"_____ it been raining long?",opts:["Was it?","Did it rain?","Has it been raining?","Is it raining?"],ans:"Has it been raining?"},
    {q:"How long _____ you been studying English?",opts:["were","did","have","are"],ans:"have"},
    {q:"_____ she been working on that project all week?",opts:["Was she?","Did she work?","Has she been working?","Is she working?"],ans:"Has she been working?"},
    {q:"_____ we been doing this right?",opts:["Were we?","Did we do?","Have we been doing?","Are we doing?"],ans:"Have we been doing?"},
    {q:"_____ he been sleeping enough lately?",opts:["Was he?","Did he sleep?","Has he been sleeping?","Is he sleeping?"],ans:"Has he been sleeping?"},
    {q:"_____ they been practising for the concert?",opts:["Were they?","Did they practise?","Have they been practising?","Are they practising?"],ans:"Have they been practising?"},
  ],

  // ============================================================
  // QUESTIONS - FUTURE SIMPLE
  // ============================================================
  q_future_simple: [
    {q:"_____ you come to my party?",opts:["Do you come?","Are you coming?","Will you come?","Would you came?"],ans:"Will you come?"},
    {q:"_____ she be there on time?",opts:["Is she?","Does she be?","Will she be?","Would she be?"],ans:"Will she be?"},
    {q:"_____ they win the match?",opts:["Are they win?","Do they win?","Will they win?","Would they win?"],ans:"Will they win?"},
    {q:"_____ he finish by tomorrow?",opts:["Is he finish?","Does he finish?","Will he finish?","Would he finish?"],ans:"Will he finish?"},
    {q:"_____ it snow tonight?",opts:["Is it snow?","Does it snow?","Will it snow?","Would it snow?"],ans:"Will it snow?"},
    {q:"_____ you help me with this?",opts:["Are you help?","Do you help?","Will you help?","Would you helped?"],ans:"Will you help?"},
    {q:"_____ she call you back?",opts:["Is she call?","Does she call?","Will she call?","Would she called?"],ans:"Will she call?"},
    {q:"_____ they join us for dinner?",opts:["Are they join?","Do they join?","Will they join?","Would they join?"],ans:"Will they join?"},
    {q:"_____ we need a reservation?",opts:["Are we need?","Do we need?","Will we need?","Would we need?"],ans:"Will we need?"},
    {q:"_____ he remember to bring it?",opts:["Is he remember?","Does he remember?","Will he remember?","Would he remember?"],ans:"Will he remember?"},
  ],

  // ============================================================
  // QUESTIONS - FUTURE CONTINUOUS
  // ============================================================
  q_future_continuous: [
    {q:"_____ he be working at midnight?",opts:["Is he working?","Will he be working?","Does he work?","Would he working?"],ans:"Will he be working?"},
    {q:"_____ she be sleeping when we arrive?",opts:["Is she sleeping?","Will she be sleeping?","Does she sleep?","Would she sleeping?"],ans:"Will she be sleeping?"},
    {q:"_____ they be waiting for us?",opts:["Are they waiting?","Will they be waiting?","Do they wait?","Would they waiting?"],ans:"Will they be waiting?"},
    {q:"_____ you be using the car tomorrow?",opts:["Are you using?","Will you be using?","Do you use?","Would you using?"],ans:"Will you be using?"},
    {q:"_____ we be having dinner together?",opts:["Are we having?","Will we be having?","Do we have?","Would we having?"],ans:"Will we be having?"},
    {q:"_____ she be studying at 8 pm?",opts:["Is she studying?","Will she be studying?","Does she study?","Would she studying?"],ans:"Will she be studying?"},
    {q:"_____ he be giving the speech?",opts:["Is he giving?","Will he be giving?","Does he give?","Would he giving?"],ans:"Will he be giving?"},
    {q:"_____ they be travelling next week?",opts:["Are they travelling?","Will they be travelling?","Do they travel?","Would they travelling?"],ans:"Will they be travelling?"},
    {q:"_____ I be missing anything?",opts:["Am I missing?","Will I be missing?","Do I miss?","Would I missing?"],ans:"Will I be missing?"},
    {q:"_____ you be watching the game tonight?",opts:["Are you watching?","Will you be watching?","Do you watch?","Would you watching?"],ans:"Will you be watching?"},
  ],

  // ============================================================
  // QUESTIONS - FUTURE PERFECT
  // ============================================================
  q_future_perfect: [
    {q:"_____ you have finished by Friday?",opts:["Have you finished?","Will you have finished?","Did you finish?","Are you finishing?"],ans:"Will you have finished?"},
    {q:"_____ she have arrived by noon?",opts:["Has she arrived?","Will she have arrived?","Did she arrive?","Is she arriving?"],ans:"Will she have arrived?"},
    {q:"_____ they have eaten before we get there?",opts:["Have they eaten?","Will they have eaten?","Did they eat?","Are they eating?"],ans:"Will they have eaten?"},
    {q:"_____ he have saved enough money by then?",opts:["Has he saved?","Will he have saved?","Did he save?","Is he saving?"],ans:"Will he have saved?"},
    {q:"_____ we have left by the time they come?",opts:["Have we left?","Will we have left?","Did we leave?","Are we leaving?"],ans:"Will we have left?"},
  ],

  // ============================================================
  // QUESTIONS - FUTURE PERFECT CONTINUOUS
  // ============================================================
  q_future_perfect_continuous: [
    {q:"_____ she have been waiting long by the time he arrives?",opts:["Has she been waiting?","Will she have been waiting?","Was she waiting?","Is she waiting?"],ans:"Will she have been waiting?"},
    {q:"_____ they have been working there for ten years by then?",opts:["Have they been working?","Will they have been working?","Were they working?","Are they working?"],ans:"Will they have been working?"},
    {q:"How long _____ you have been studying by exam day?",opts:["have","had","will","will have"],ans:"will have"},
    {q:"_____ I have been sleeping for eight hours by morning?",opts:["Have I been sleeping?","Will I have been sleeping?","Was I sleeping?","Am I sleeping?"],ans:"Will I have been sleeping?"},
    {q:"_____ he have been teaching for twenty years by retirement?",opts:["Has he been teaching?","Will he have been teaching?","Was he teaching?","Is he teaching?"],ans:"Will he have been teaching?"},
  ],

  // ============================================================
  // MIXED - ALL TENSES COMBINED
  // ============================================================
  mixed: [
    {q:"By the time you read this, I _____ already gone.",opts:["have","has","will have","had"],ans:"will have"},
    {q:"She _____ not go to school tomorrow.",opts:["does","did","will","is"],ans:"will"},
    {q:"_____ you been waiting here long?",opts:["Were","Did","Have","Are"],ans:"Have"},
    {q:"They _____ been playing for hours when Mum called.",opts:["have","had","were","are"],ans:"had"},
    {q:"I _____ not finished my dinner yet.",opts:["did","was","have","am"],ans:"have"},
    {q:"_____ she sleeping at 10 pm last night?",opts:["Did","Was","Has","Is"],ans:"Was"},
    {q:"By next year, he _____ have been teaching for 20 years.",opts:["would","will","has","had"],ans:"will"},
    {q:"I _____ not understand the question.",opts:["am","was","do","have"],ans:"do"},
    {q:"_____ they finished the project before the deadline?",opts:["Have","Did","Were","Had"],ans:"Had"},
    {q:"She _____ have gone home by the time we arrive.",opts:["would","will","has","had"],ans:"will"},
    {q:"He _____ been working here for five years.",opts:["is","was","has","had"],ans:"has"},
    {q:"_____ you go to the party last night?",opts:["Do","Did","Have","Were"],ans:"Did"},
    {q:"I _____ never eaten octopus before.",opts:["have","has","had","am"],ans:"have"},
    {q:"She _____ not sleeping — she was reading.",opts:["is","was","has","did"],ans:"was"},
    {q:"We _____ move house next month.",opts:["are","were","will","have"],ans:"will"},
    {q:"_____ they have finished by noon?",opts:["Have","Did","Will","Were"],ans:"Will"},
    {q:"He _____ been studying all night, so he was tired.",opts:["is","was","has","had"],ans:"had"},
    {q:"She _____ not know the answer.",opts:["is","was","does","did"],ans:"does"},
    {q:"_____ you be coming to dinner tonight?",opts:["Are","Were","Will","Have"],ans:"Will"},
    {q:"They _____ been living there for ten years before moving.",opts:["have","has","were","had"],ans:"had"},
    {q:"I _____ just arrived home.",opts:["have","has","had","am"],ans:"have"},
    {q:"_____ she go to bed early last night?",opts:["Does","Is","Did","Was"],ans:"Did"},
    {q:"He _____ be at work right now.",opts:["is","will","does","was"],ans:"will"},
    {q:"We _____ not visited them yet.",opts:["did","have","are","were"],ans:"have"},
    {q:"_____ it raining when you left?",opts:["Did","Was","Is","Has"],ans:"Was"},
    {q:"She _____ not finished the book yet.",opts:["did","has","is","was"],ans:"has"},
    {q:"By June, I _____ have been learning French for a year.",opts:["will","would","am","have"],ans:"will"},
    {q:"_____ they arrive before the show starts?",opts:["Do","Did","Will","Have"],ans:"Will"},
    {q:"He _____ not listening when she explained.",opts:["is","was","has","did"],ans:"was"},
    {q:"She _____ spoken to the manager yet.",opts:["did not","is not","has not","had not"],ans:"has not"},
    {q:"_____ you ever been to Australia?",opts:["Did","Were","Have","Had"],ans:"Have"},
    {q:"I _____ be watching the news at 9 tonight.",opts:["am","was","will be","have been"],ans:"will be"},
    {q:"They _____ not told anyone the news.",opts:["did","have","are","were"],ans:"have"},
    {q:"_____ he been practising every day?",opts:["Was","Did","Has","Is"],ans:"Has"},
    {q:"She _____ not go unless you ask her properly.",opts:["does","did","will","is"],ans:"will"},
    {q:"We _____ been waiting for two hours when the train finally came.",opts:["have","has","had","were"],ans:"had"},
    {q:"_____ you be free this weekend?",opts:["Are","Were","Will","Have"],ans:"Will"},
    {q:"He _____ not eaten anything all day.",opts:["did","is","has","was"],ans:"has"},
    {q:"She _____ been feeling tired all week.",opts:["is","was","has","had"],ans:"has"},
    {q:"_____ they playing football when it started raining?",opts:["Did","Were","Have","Are"],ans:"Were"},
    {q:"I _____ not believe what just happened!",opts:["do","did","am","was"],ans:"do"},
    {q:"He _____ have finished the project by Friday.",opts:["has","had","will","will have"],ans:"will have"},
    {q:"She _____ not been herself lately.",opts:["is","was","has","had"],ans:"has"},
    {q:"_____ we need to leave now?",opts:["Do","Did","Will","Are"],ans:"Do"},
    {q:"They _____ been arguing for an hour before she left.",opts:["have","has","had","were"],ans:"had"},
    {q:"I _____ not know what to do.",opts:["am","was","do","did"],ans:"do"},
    {q:"_____ she have arrived by the time we get there?",opts:["Has","Had","Will she have","Did"],ans:"Will she have"},
    {q:"He _____ be running the marathon this time next week.",opts:["is","was","will be","has been"],ans:"will be"},
    {q:"We _____ not seen each other for years.",opts:["did","are","have","were"],ans:"have"},
    {q:"_____ you doing when the power went off?",opts:["Did","Were","Have","Are"],ans:"Were"},
  ]
};

// Build quiz sets from the questions
function buildQuizSets() {
  const sets = {
    positive: [],
    negative: [],
    question: [],
    mixed: []
  };

  // Positive
  ['past_simple','past_continuous','past_perfect','past_perfect_continuous',
   'present_simple','present_continuous','present_perfect','present_perfect_continuous',
   'future_simple','future_continuous','future_perfect','future_perfect_continuous'].forEach(k => {
    if (ALL_QUESTIONS[k]) {
      ALL_QUESTIONS[k].forEach(q => sets.positive.push({...q, tense: k.replace(/_/g,' ')}));
    }
  });

  // Negative
  ['neg_past_simple','neg_past_continuous','neg_past_perfect',
   'neg_present_simple','neg_present_continuous','neg_present_perfect',
   'neg_future_simple','neg_future_continuous','neg_future_perfect'].forEach(k => {
    if (ALL_QUESTIONS[k]) {
      ALL_QUESTIONS[k].forEach(q => sets.negative.push({...q, tense: k.replace(/_/g,' ')}));
    }
  });

  // Question
  ['q_past_simple','q_past_continuous','q_past_perfect',
   'q_present_simple','q_present_continuous','q_present_perfect','q_present_perfect_continuous',
   'q_future_simple','q_future_continuous','q_future_perfect','q_future_perfect_continuous'].forEach(k => {
    if (ALL_QUESTIONS[k]) {
      ALL_QUESTIONS[k].forEach(q => sets.question.push({...q, tense: k.replace(/_/g,' ')}));
    }
  });

  // Mixed
  ALL_QUESTIONS.mixed.forEach(q => sets.mixed.push({...q, tense:'mixed'}));
  // Add some from each category to mixed
  sets.positive.slice(0,50).forEach(q => sets.mixed.push(q));
  sets.negative.slice(0,30).forEach(q => sets.mixed.push(q));
  sets.question.slice(0,30).forEach(q => sets.mixed.push(q));

  return sets;
}
