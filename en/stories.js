const fables = [
  {
    "number": "01",
    "title": "The Last Ticket out of Fog Harbor",
    "field": "Pricing",
    "concept": "State prices",
    "question": "What is a hundred coins worth on the day the ships stop sailing?",
    "alt": "A clerk holds two papers on a misty waterfront.",
    "body": [
      "The people of Fog Harbor spent their lives waiting for one of two winds.",
      "An east wind polished the sea silver. Ships left on the tide, strangers asked for rooms, and the tavern ran out of chairs. A west wind brought fog so thick that the clock tower lost its face. Fruit rotted in the holds. Nobody on the docks drew a wage.",
      "Arlo copied cargo manifests. It had taken him ten years to put aside a hundred silver coins. One morning the bank offered him a choice of two slips of paper.",
      "The first paid a hundred coins next spring if the wind blew from the east. The second paid a hundred if it blew from the west. Each was worth nothing in the other wind.",
      "\u201cAbout even odds,\u201d said the banker. \u201cFifty apiece.\u201d",
      "By breakfast the next day, the queue for the west window stretched around the corner. That slip now cost seventy. At the east window the clerk sat alone under a sign that said THIRTY.",
      "An old shipwright found Arlo studying the two prices. She took him to the end of the pier, where a skipper was offering the last seat on a boat out of town. He wanted a hundred coins, payable now, whatever the weather.",
      "\u201cWould you take either of these?\u201d Arlo asked.",
      "\u201cSeventy for the west one. Thirty for the east.\u201d",
      "Arlo told him the odds.",
      "\u201cIn an east wind I'll have a boat full of paying passengers. In a west wind I'll have a crew to feed, a hull to mend and no passengers at all. Which day would you like to lend me a hundred?\u201d",
      "Arlo bought the west slip and kept thirty coins in his pocket. Spring came in on an easterly. His slip was worthless.",
      "The banker had a good laugh. Arlo was busy. Three ships had come in together, and the manifests were piling up."
    ],
    "lesson": [
      "The two slips promise the same sum with the same odds. The west slip pays precisely when work dries up. Anyone exposed to that loss has a reason to pay more for it today.",
      "A stochastic discount factor gives each possible outcome a weight, m. Multiply the payment in each outcome by that weight and its probability, then add the results. In symbols, P = E[mX]. A rare payment can command a high price if it arrives when cash is especially valuable."
    ],
    "quiz": {
      "q": "A contract pays 100 in a boom, another pays 100 in a slump. The odds are 80% and 20%. The respective discount factors are 1 and 6. Which costs more today?",
      "options": [
        "The boom contract, by a factor of four",
        "The slump contract, by a factor of 1.5",
        "They cost the same"
      ],
      "correct": 1,
      "why": "The boom payment is worth 0.8 \u00d7 1 \u00d7 100 = 80 today. The slump payment is worth 0.2 \u00d7 6 \u00d7 100 = 120. Its higher weight more than offsets its lower probability."
    }
  },
  {
    "number": "02",
    "title": "The Richest Sample",
    "field": "Markets",
    "concept": "The winner\u2019s curse",
    "question": "Who knew the most about the mine when the last paddle went down?",
    "alt": "A man holds up a silver sample before a room of bidders.",
    "body": [
      "For twenty years nobody had been down the silver mine at North Mountain. On his deathbed the owner had said there was still a vein below the last gallery. He had neglected to say how thick it was.",
      "The town put the rights up for auction. Each bidder could send a surveyor underground, but the shaft was unsafe. One chip of rock per surveyor, from one spot.",
      "Ethan\u2019s chip was threaded with silver. He turned it under the lamp and wrote 15,000 in his notebook.",
      "\u201cOther people went down there too,\u201d his bookkeeper said.",
      "The smith stopped bidding at five thousand. The jeweler lasted until seven. A merchant from the caravan lowered his paddle at ten. Ethan added five hundred and the hall broke into applause.",
      "He spent the walk home deciding what to do with the forty-five hundred he thought he had saved.",
      "For a month the ore looked just like his sample. In the second month the threads grew thin. In the third a pick went straight through the vein into ordinary stone. All the silver together brought seven thousand.",
      "Convinced that someone had tampered with the samples, Ethan called the surveyors back. An old geologist arranged their chips in a row, from the dullest to the brightest. He placed Ethan\u2019s at the far end.",
      "\u201cThat came out of the mine,\u201d Ethan protested.",
      "\u201cSo did all of these. When the last man put his paddle down, what did you learn?\u201d",
      "\u201cThat I had won.\u201d",
      "\u201cAnd that every other man who had seen a piece of this mountain was willing to let you have it at that price.\u201d",
      "The next year the town sold a copper mine. Ethan took his notebook to the auction. Under his estimate he had left room for a second figure."
    ],
    "lesson": [
      "The mine has one underlying value. The bidders each see a noisy sample of it. If generous estimates tend to produce high bids, the winning bidder has an unusually good chance of having sampled an unusually rich patch.",
      "A bidder needs an estimate conditional on winning. How much that changes the figure depends on how independent the samples are, how noisy they are and how many others bid."
    ],
    "quiz": {
      "q": "Ten buyers have independent, noisy estimates of the same oil field. Your estimate is highest and you win. What should your valuation have allowed for?",
      "options": [
        "The chance that winning selects for an unusually high estimate",
        "The cost of matching the most optimistic sample twice",
        "A guarantee that the highest estimate is the most accurate"
      ],
      "correct": 0,
      "why": "Winning reveals something about the other estimates. The same calculation before the auction can look too generous once you know that everyone else stopped bidding."
    }
  },
  {
    "number": "03",
    "title": "Two Prices for Pepper",
    "field": "Markets",
    "concept": "The bid\u2013ask spread",
    "question": "What does a spice dealer learn the moment a customer asks to buy?",
    "alt": "A spice dealer and a customer lean over sacks of pepper in a port market.",
    "body": [
      "Samuel ran the largest spice stall in the harbor. Every morning he chalked one price on a board. Buy a sack, sell a sack, it made no difference.",
      "Then a pattern began to bother him. Whenever a man in a gray hat cleared him out of pepper, word came that afternoon that the ships were late. Whenever a woman with a red basket hurried to sell him cinnamon, a fresh cargo came in before supper.",
      "He raised the price of pepper from ten silver coins to twelve. The cooks grumbled and went away. Gray Hat bought the lot. Fog rolled in, the fleet failed to appear, and by evening a sack was worth fifteen.",
      "At fourteen the next day, even Gray Hat stayed home.",
      "Samuel climbed the clock tower to consult the bookkeeper. \u201cWhat do you know,\u201d she asked, \u201cwhen a man asks you to sell him pepper?\u201d",
      "\u201cThat he wants pepper.\u201d",
      "\u201cHe may be cooking for a wedding. He may also have just come down from the lighthouse. Now that he wants to buy, how sure are you the ships are on time?\u201d",
      "Next morning Samuel rubbed out the number on his board. In its place he wrote two lines. I BUY AT NINE. I SELL AT ELEVEN.",
      "A cook paid eleven. A farmer brought in a spare sack and took nine. Later Gray Hat bought twenty sacks at eleven. Samuel still lost money on some days, but the two coins between an ordinary purchase and an ordinary sale helped cover those days.",
      "Years later the port erected a signal tower visible from every street. The gap on Samuel\u2019s board narrowed. His neighbors said he had grown generous with age."
    ],
    "lesson": [
      "An order can carry information. If a trader who knows about a delay is more likely to buy, a buy order raises the dealer\u2019s estimate of the value of pepper. A sell order can lower it. Trading at a single unconditional price leaves the dealer exposed to adverse selection.",
      "The bid is what the dealer pays. The ask is what the dealer charges. Private information can contribute to the spread between them, alongside inventory risk and operating costs."
    ],
    "quiz": {
      "q": "An asset is equally likely to be worth 80 or 120. Informed customers buy only at the high value. Other customers buy or sell at random. A buy order arrives. What happens to the dealer\u2019s estimate?",
      "options": [
        "It stays at 100",
        "It falls below 100",
        "It rises above 100"
      ],
      "correct": 2,
      "why": "Both kinds of customer may buy in the high state. Only the uninformed customers buy in the low state. Observing a buy tilts the odds toward 120."
    }
  },
  {
    "number": "04",
    "title": "A Run on the Granary",
    "field": "Banking",
    "concept": "Bank runs",
    "question": "Why did the villagers line up for grain they didn\u2019t need?",
    "alt": "A winter crowd gathers outside the granary in a mountain village.",
    "body": [
      "Winter in North Valley lasted six months. At the end of autumn each household brought grain to the granary and went home with a wooden token. Present it at the door and the keeper would hand over grain on the spot.",
      "Some sacks stayed by the entrance for families who might fall ill or run short. The rest went over the hill to the brewery. By spring the ale would buy more grain than had gone into it.",
      "One evening a traveler told the tavern he had seen the keeper carrying something out of the back door after dark.",
      "Ten families turned up with tokens the next morning. The keeper paid them as usual. Fifty came the day after.",
      "\u201cDo you think something is wrong?\u201d a woman asked the carpenter at the head of the line.",
      "\u201cI would have been quite happy to wait until spring,\u201d he said. \u201cI\u2019d just as soon avoid being last tomorrow.\u201d",
      "By noon the front room was empty. The keeper sent men to break open the first barrels. Where the finished ale would have bought a hundred sacks, the men salvaged sixty sacks of wet barley. Everyone in line could count the sacks on the cart. People sent their children to fetch the neighbors.",
      "The following autumn the village set aside an emergency store to lend grain to the keeper. If the line grew too long he could pause withdrawals and count the tokens.",
      "The sign announcing the new rules hung by the door all winter. Nobody had to read it from the back of a queue."
    ],
    "lesson": [
      "A bank can promise customers access to money today while funding projects that take time to mature. This arrangement works when withdrawals are spread out. In the Diamond\u2013Dybvig model, fear of being last can make early withdrawal individually rational even for people who could wait.",
      "Liquidating long-term assets early destroys value. That loss can make the feared shortfall real. A credible source of emergency liquidity can change what each depositor expects others to do."
    ],
    "quiz": {
      "q": "A fund offers daily withdrawals at book value against loans that take a year to sell. Which change most directly reduces the incentive to rush for the exit?",
      "options": [
        "A higher promised return in a year",
        "More loans with the same maturity",
        "A reliable cash backstop and rules that limit the advantage of leaving first"
      ],
      "correct": 2,
      "why": "The immediate problem is the cost of being late. A cash backstop and fair withdrawal rules reduce that cost. A promise of more income next year leaves the timing problem intact."
    }
  },
  {
    "number": "05",
    "title": "Into the Strait",
    "field": "Companies",
    "concept": "Risk shifting",
    "question": "Why did the owners of a struggling ship vote for the dangerous route?",
    "alt": "A captain consults a chart as a storm breaks over the sea.",
    "body": [
      "The Far Star had always taken the eastern passage. The sea there was kind, the cargoes modest, and for years the owners had paid their lenders on time.",
      "Then the railway opened. That winter the cargo was worth twelve hundred gold coins delivered safely. A thousand belonged to the lenders. Once the bills were paid there would be very little left for the merchants who owned the ship.",
      "The captain brought a second course to the meeting. Through the storm strait they might reach a market where the cargo would fetch two thousand. They might also lose the ship.",
      "The merchants voted for the strait.",
      "\u201cYou used to argue over the cost of a torn sail,\u201d said a lender. \u201cWhere did you find all this courage?\u201d",
      "The largest shareholder pushed the ledger across the table. In a safe harbor the lenders would take their thousand first. Through the strait, if things went well, the merchants would have a thousand to divide before expenses. If the ship went down, the lenders had no claim on their warehouses ashore.",
      "The lender put his finger on the empty space under the last column. \u201cYou have left my loss off your page.\u201d",
      "The Far Star sailed into the strait. The harbor records say nothing about her arrival. What survives is a new loan agreement. Halfway down the first page is a clause requiring the lenders\u2019 consent to a change of route."
    ],
    "lesson": [
      "With debt of D due, shareholders receive whatever remains after repayment. Their payoff is max(V \u2212 D, 0), where V is the firm\u2019s final value. Losses beyond their stake fall on creditors.",
      "When debt is already outstanding, a riskier project can raise the expected payoff to shareholders while reducing the expected value of the whole firm. Lenders may anticipate that incentive and negotiate limits on what the firm can do."
    ],
    "quiz": {
      "q": "A firm owes 100. A safe project pays 120. A risky project pays either 200 or zero with equal probability. Ignoring costs and discounting, which has the higher expected payoff to shareholders?",
      "options": [
        "The risky project",
        "The safe project",
        "Both pay shareholders the same amount on average"
      ],
      "correct": 0,
      "why": "Equity receives 20 for certain in the safe project. In the risky project it receives 100 half the time and zero otherwise, averaging 50. The total expected payoff falls from 120 to 100."
    }
  },
  {
    "number": "06",
    "title": "The Ninth Merchant",
    "field": "Markets",
    "concept": "Information cascades",
    "question": "How many independent judgments are there in nine sets of wheel tracks?",
    "alt": "A line of covered wagons winds through a misty mountain pass.",
    "body": [
      "Two roads crossed Mist Ridge. In the north a river sometimes rose over the track. In the south a loose cliff sometimes let go. From the valley, on a foggy morning, the two gates looked equally safe.",
      "Each salt merchant sent a scout ahead. The scouts brought back handfuls of soil, bits of stone and opinions of varying quality. Only the merchant who hired a scout heard his report. Everyone could see which way a wagon turned.",
      "Hansen went north. Roy\u2019s scout thought the northern road looked good too. Roy followed.",
      "Milo had doubts. He looked at the two fresh sets of tracks and decided that two scouts probably knew better than one. The fourth merchant had a clear report favoring the south, but now even Milo had gone north.",
      "The fifth left before his scout returned.",
      "By the time the ninth merchant reached the gate, the ruts were deep enough to guide his wheels without a hand on the reins.",
      "That afternoon the northern river flooded. Two late wagons took the southern road and reached Salt City.",
      "At the meeting afterward, the fourth merchant pointed to Milo. Milo pointed to Hansen and Roy. Roy said Hansen\u2019s turn had settled his last doubts. Hansen tipped his scout\u2019s sample onto the table.",
      "An old guide rubbed the soil between his fingers. \u201cThis didn\u2019t come from the north slope.\u201d",
      "The next year the gatekeeper collected the scouts\u2019 reports in closed wooden boxes before he let anyone see a wheel turn."
    ],
    "lesson": [
      "A choice is a compressed version of what someone knows. Once the crowd\u2019s earlier choices outweigh a person\u2019s own signal, that person may follow the crowd even when the private signal points the other way.",
      "From that moment, another identical choice can reveal very little. Collecting reports independently before revealing the group\u2019s decision preserves evidence that might otherwise disappear."
    ],
    "quiz": {
      "q": "Two investors research a business and buy. Six others see the purchases and copy them without further research. How much independent research can you infer from the eight purchases?",
      "options": [
        "Eight separate favorable assessments",
        "Two original assessments, followed by six copies",
        "One new assessment for every pair of investors"
      ],
      "correct": 1,
      "why": "The last six trades repeat the first two decisions. They are real purchases, but counting each as fresh research would count the same evidence several times."
    }
  },
  {
    "number": "07",
    "title": "Nothing Spoiled in Silver Harbor",
    "field": "Banking",
    "concept": "Liquidity spirals",
    "question": "Why did the price of spices collapse while the sacks sat untouched?",
    "alt": "Traders exchange warehouse receipts on a crowded dock.",
    "body": [
      "The warehouses of Silver Harbor issued wax-sealed receipts for the goods stacked inside. A merchant could sell a receipt or borrow against it. For spices worth a hundred silver coins, the bank would lend eighty.",
      "When the price rose to a hundred and ten, the merchant\u2019s twenty became thirty after repayment. Soon the street was full of men explaining how they had made fifty percent on a ten percent rise.",
      "One morning a passenger ship struck a reef. Its owner, Oren, needed cash for the families of the crew. He sold spice receipts at ninety-eight, then ninety-five. Just before the market closed he took ninety-two for the last few.",
      "The banker wrote the closing price on the board. The following morning every merchant who had borrowed against spices received the same letter. Bring more collateral.",
      "\u201cMy sacks are perfectly dry,\u201d one man protested.",
      "\u201cI believe you,\u201d the banker replied. \u201cI can only lend against what someone will pay for them today.\u201d",
      "The merchants\u2019 spare cash was tied up in receipts. To raise money they sold receipts. By noon the price was eighty-eight. The clerks sharpened their pens and began a second round of letters.",
      "Sophie bought some of the paper. A neighbor warned her it might fall again tomorrow.",
      "\u201cIt might,\u201d she said. \u201cThat\u2019s why I used money nobody can ask me for tomorrow.\u201d",
      "The sacks were delivered in spring. By then the receipts traded close to a hundred again. Oren\u2019s ship had hit the reef once. The bank had marked the whole harbor down every evening."
    ],
    "lesson": [
      "A price fall reduces the equity of a leveraged holder. If the lender requires a minimum equity share, the holder may have to raise cash or sell assets and repay debt. Selling into a thin market can depress the price used in everyone else\u2019s collateral calculation.",
      "This feedback links funding liquidity, the ability to borrow, with market liquidity, the ability to sell without moving the price much. The recovery in this story depends on the spices remaining sound."
    ],
    "quiz": {
      "q": "An asset bought with 20 of equity and 80 of debt falls from 100 to 90. If the required equity is 20% of the current asset price, how much cash must the owner contribute to pay down the loan and keep the asset?",
      "options": [
        "2",
        "8",
        "10"
      ],
      "correct": 1,
      "why": "Equity is now 90 \u2212 80 = 10. The lender requires 0.20 \u00d7 90 = 18. Paying down 8 of debt restores the required equity while the asset is still priced at 90."
    }
  },
  {
    "number": "08",
    "title": "One Orchard, a Hundred Tickets",
    "field": "Pricing",
    "concept": "Lottery preferences",
    "question": "How much would you pay for the chance to take home the entire harvest?",
    "alt": "A crowd gathers beneath a golden star in the orchard.",
    "body": [
      "Morrin\u2019s orchard produced about a thousand baskets in a good year. The innkeepers, confectioners and cider makers would take them at a silver coin a basket. The trees were short, the fruit ordinary and the customers reliable.",
      "His bookkeeper valued the orchard at nine hundred coins after allowing for pruning, poor seasons and the years ahead. For three months the sign hung in the market. Nobody made an offer.",
      "\u201cSpend nine hundred today,\u201d said the baker, \u201cand tomorrow I still have to open the shop.\u201d",
      "Vic, a ticket seller, paid the asking price. He dug no new channels and planted no new trees. He paid a notary to draw up a hundred numbered tickets for the next harvest.",
      "Each cost fifteen coins. One number would be drawn. Its owner would take all the fruit. Ninety-nine people would take home a scrap of paper.",
      "The baker was among the first in line. With a thousand baskets, he explained, he could open the biggest bakery in town. The tavern boy had already chosen a house by the sea.",
      "\u201cYou\u2019re paying fifteen for ten baskets on average,\u201d the bookkeeper told them.",
      "\u201cI know,\u201d said the baker. \u201cWhen did ten baskets ever buy a bakery?\u201d",
      "The tickets sold out in two days. Vic counted fifteen hundred coins. Morrin, watching from the edge of the crowd, finally understood what the six hundred extra coins had bought. Ninety-nine people had spent the same two days imagining themselves the winner."
    ],
    "lesson": [
      "The tickets concentrate the harvest in a single, unlikely payoff. A distribution with a long upper tail has positive skewness. Some buyers value that chance of a large gain enough to pay a premium for it. Others may overestimate how likely it is.",
      "For a clean comparison, hold the harvest fixed. Dividing it differently changes the shape of each buyer\u2019s payoff without adding a single basket."
    ],
    "quiz": {
      "q": "A hundred tickets sell for 15 each. One pays 1,000 and the rest pay zero. With equal odds, what could explain the price?",
      "options": [
        "Each ticket pays 15 on average",
        "Selling more tickets increases the prize",
        "Buyers put a premium on the small chance of a large win"
      ],
      "correct": 2,
      "why": "The expected payment is 1,000 divided by 100, or 10. At a price of 15 the average net payoff is \u22125. A taste for a jackpot can help explain demand at that price."
    }
  },
  {
    "number": "09",
    "title": "When the Bell Falls Due",
    "field": "Pricing",
    "concept": "Duration and convexity",
    "question": "Can a city keep every promise and still leave a bondholder out of pocket?",
    "alt": "An elderly man at a workbench measures the flow of water.",
    "body": [
      "To build an aqueduct across the dry plain, Clocktower issued two kinds of bonds. The Spring paid five coins each year and returned a hundred in the twentieth. The Bell paid nothing for nineteen years. At the last stroke of noon in year twenty, it paid two hundred.",
      "Gu the tailor liked the sound of two hundred. By then, he thought, his daughter would be ready to open her own shop.",
      "She found the right storefront fifteen years early.",
      "At the exchange the dealer offered far less for the Bell than Gu had expected. Gu pointed out that the water was flowing, the city was collecting its taxes and nobody doubted that the treasury would pay.",
      "The dealer pointed through the window. A new bank across the street offered six coins a year on every hundred deposited. When Gu had bought the Bell, banks paid two.",
      "Gu took his complaint to the man who had drafted the bonds. The man led him to the water tower. Under a pair of tanks he placed two buckets. A narrow pipe from the first tank let out a little water at a time. The second tank stayed sealed.",
      "\u201cSuppose you knew exactly how much water you\u2019d collect from each,\u201d he said. \u201cWhich bucket would you want if you were thirsty now?\u201d",
      "Gu sold enough of his holding to help with the deposit. He kept the rest. Fifteen years later the bell rang and the city paid in full.",
      "The notice on the shop door, by then faded almost white, still bore the date his daughter had opened for business."
    ],
    "lesson": [
      "Cash due sooner can be put to work sooner. When market yields rise, buyers discount distant cash flows over more years. A bond with a single payment at maturity generally loses more value than a coupon bond of the same maturity and yield.",
      "Macaulay duration is the average time to payment, weighted by the present value of each cash flow. Modified duration approximates the percentage price response to a small yield change. Convexity describes the bend in that price\u2013yield relationship as the yield moves further."
    ],
    "quiz": {
      "q": "Two default-free bonds have the same yield and mature in twenty years. One pays annual coupons. The other pays only at maturity. Which is generally more sensitive to a small rise in yield?",
      "options": [
        "The one that pays only at maturity",
        "The one with annual coupons",
        "Both have equal sensitivity"
      ],
      "correct": 0,
      "why": "The single payment has all its weight in year twenty. Coupons bring some of that weight forward and shorten duration."
    }
  },
  {
    "number": "10",
    "title": "The Fastest Horse",
    "field": "Pricing",
    "concept": "Leverage constraints",
    "question": "How could the horse on every tavern wall lose money for its owner?",
    "alt": "Bidders study the horses at the racecourse.",
    "body": [
      "Wind City ran twelve long races a year. In January the townspeople bid for a share of a horse\u2019s prize money. By December they knew what the share had earned.",
      "The gray horses usually finished. A third place here, a fourth there, and a little money nearly every month. The flame horses had longer legs. On a good day they left the field behind. On a bad day they pulled up at the first bend.",
      "Two old rules governed the auction. You could hold a share in only one horse, and you could borrow nothing to buy it.",
      "Noah wanted a year that would change his life. So, it seemed, did everyone else at the rail. Red Star, a flame horse expected to bring in about 115 coins, went for 130. Noah raised the last thirty by selling tools from the family workshop.",
      "Stonebridge, a gray expected to earn 110, sold for ninety.",
      "\u201cRed Star may win a great many races,\u201d Noah\u2019s teacher said. \u201cYou have paid for quite a few already.\u201d",
      "Red Star won twice. His picture went up in every tavern. He missed four races and paid Noah 105 at the end of the year.",
      "Noah had spent twelve afternoons counting the horses behind Red Star. He had forgotten about the people who stood beside him in January, bidding for the same chance."
    ],
    "lesson": [
      "An investor who wants more exposure to market swings can, in principle, borrow to increase the size of a quieter position. If borrowing is constrained, many investors seeking that exposure may compete for the same high-beta assets. Higher purchase prices can erode subsequent returns.",
      "Beta measures sensitivity to the market. A horse\u2019s uneven performance is an analogy for risk, not a measurement of beta. The mechanism offers one possible explanation for why taking more risk need not deliver better risk-adjusted returns."
    ],
    "quiz": {
      "q": "Many investors want more market exposure but cannot borrow. Under this explanation, which assets are most likely to attract crowded bids?",
      "options": [
        "Assets whose returns barely move with the market",
        "Every asset equally",
        "Assets with high market beta"
      ],
      "correct": 2,
      "why": "High-beta assets offer greater exposure to market moves for each unit invested. If many investors want that exposure, their bids can push up the price they pay for it."
    }
  },
  {
    "number": "11",
    "title": "The Factory That Would Not Raise Money",
    "field": "Companies",
    "concept": "Asymmetric information",
    "question": "Why would a board unanimously approve a project and then refuse to finance it?",
    "alt": "Directors meet in a dim boardroom overlooking the harbor.",
    "body": [
      "For five years the bearings factory at Pier Seven had gone without a serious accident. The bearings disappeared inside larger machines. Its customers came back. Its warehouses were almost empty.",
      "The market valued Northstar at six hundred coins. The directors, who knew the contracts, the land and the condition of the machines, put a conservative value of a thousand on what the company already owned.",
      "At the seventh board meeting the chief engineer brought in a sample of a heat-resistant material. A new line would cost a hundred and create something worth a hundred and fifty. The vote on whether to build it was unanimous.",
      "Then the treasurer took the floor. There were sixty coins in the bank and the factory needed them to operate. She proposed raising the whole hundred by issuing shares.",
      "\u201cAfter the sale,\u201d asked the chair, \u201chow much of our company will the new owners hold?\u201d",
      "\u201cOne seventh.\u201d",
      "The chair wrote 1,150 on the board. The old owners would keep six sevenths of that, a little under 986. They had arrived that morning owning a thousand.",
      "The second vote was unanimous too. No issue. No new line.",
      "The next day the market marked Northstar down to 560. Two years later the factory finally opened the line with cash it had saved. At the ceremony the chair added a sentence to the minutes of the seventh meeting.",
      "\u201cWe lost two years because we couldn\u2019t sell a stranger one seventh of the new line without selling him one seventh of the old factory.\u201d"
    ],
    "lesson": [
      "With a gap between the value insiders see and the price outsiders will pay, issuing shares can transfer value from existing owners to new ones. The transfer can outweigh the gains from a productive investment.",
      "That possibility helps explain a preference for internal funds and, in some circumstances, debt before new equity. The conclusion depends on the price of financing and what investors know."
    ],
    "quiz": {
      "q": "A firm worth 1,000 to insiders is priced at 600 before an issue. New investors pay 100 for one seventh of the firm. The investment creates an asset worth 150. What is the old owners\u2019 stake now worth on the insiders\u2019 figures?",
      "options": [
        "1,050",
        "About 986",
        "1,150"
      ],
      "correct": 1,
      "why": "The enlarged business is worth 1,150. Existing holders keep six sevenths, or 985.71. The project adds 50 overall, but the new owners receive a stake worth 164.29 for 100."
    }
  },
  {
    "number": "12",
    "title": "The Price of a Dissenting Vote",
    "field": "Markets",
    "concept": "Short-sale constraints",
    "question": "Where does a skeptic\u2019s opinion go when she has nothing left to sell?",
    "alt": "A public hearing into the market for an unusual flower.",
    "body": [
      "From the public hearing into the collapse of the everlasting flower, case forty-seven.",
      "In three months a flower certificate had climbed from nine hundred silver coins to eleven thousand. It then fell to two hundred and seventy. The question before the court was whether the exchange had been entitled to announce a citywide consensus.",
      "JUDGE. What did you count?",
      "EXCHANGE. In the last twenty days of the rise we recorded 18,400 purchases initiated by buyers and only 1,100 sales initiated by sellers.",
      "The first witness, a botanist, valued a certificate at two hundred.",
      "JUDGE. Why didn\u2019t you sell?",
      "BOTANIST. I owned none.",
      "JUDGE. Could you borrow one?",
      "She handed up seven applications. At first nobody would lend. The one offer she eventually received carried a daily fee of eight parts in a thousand and a requirement to post more collateral if prices rose.",
      "BOTANIST. I could have run out of money long before the flower reached two hundred.",
      "The second witness, a pharmacist, had sold all twenty certificates he owned. His opinion had remained the same for the next two months. His name never appeared in the ledger again.",
      "A merchant who had bought at eight thousand spoke last. He had taken the silence of botanists and pharmacists as a sign of agreement.",
      "The court found no invented trades. It did order the exchange to take down the sign that read THE PRICE IS THE JUDGMENT OF THE CITY.",
      "The new sign read THE PRICE RECORDS WHO COULD TRADE."
    ],
    "lesson": [
      "When people disagree, a buyer with cash can act on an optimistic estimate. A skeptic who owns nothing needs a way to borrow and sell, or another means of expressing a negative view. Costly or unavailable borrowing can keep that view out of the order book.",
      "Prices can then reflect optimistic valuations more heavily. Even a complete record of trades cannot tell you how many people wanted to take the other side but lacked the means."
    ],
    "quiz": {
      "q": "Potential buyers disagree sharply about a new asset. Optimists have cash. Pessimists own none of it and cannot borrow it. Which conclusion is best supported?",
      "options": [
        "Optimistic estimates may carry more weight in the traded price",
        "The price must equal the average estimate",
        "A lack of sell orders proves agreement"
      ],
      "correct": 0,
      "why": "The ability to place an order is uneven. A skeptic can decline to buy, but cannot keep supplying the market with sell orders under these constraints."
    }
  },
  {
    "number": "13",
    "title": "Three Sacks of Salt",
    "field": "Markets",
    "concept": "Price impact",
    "question": "What could a dealer learn from a buyer who never spoke to him?",
    "alt": "A port merchant keeps a ledger beside the salt market.",
    "body": [
      "Eli\u2019s notebook, first day. A drawing in the port authority\u2019s wastebasket shows the north channel opening a week early. Freight costs will halve. A salt receipt sells for twenty copper coins. I think it will be worth thirty. With two thousand coins I could buy a hundred sacks. I have written a thousand coins of profit in the margin, in pencil.",
      "Sain\u2019s quote book, first day. The fishermen sold twelve sacks. An inn bought eight. The porters sold five to cover wages. Near closing, a man in a gray hat asked for three.",
      "Eli, later that week. The number on Sain\u2019s board keeps rising. Each time I go back to the counter, a little more of the profit in my margin disappears.",
      "Sain, fourth day. The buying has quieted down. I have left the price where it was. Yesterday could have been a coincidence. Today I am less willing to stand behind a large quote.",
      "Eli, sixth day. I am finished. The figure I had written beside a hundred sacks assumed every sack was available at the price of the first.",
      "Sain, sixth day. The steady buying has stopped just as everybody else is talking about the channel. Closing quote, 25.7.",
      "Port authority, seventh day. The north channel is open.",
      "Receipts opened at 30.2 and settled near 29.8. Eli made about 368 coins. A week later he found a new sign over Sain\u2019s counter.",
      "\u201cA price reflects what the goods are worth and what the last customer may have known.\u201d",
      "It had taken six days to conduct a negotiation in which neither man had said a word to the other."
    ],
    "lesson": [
      "In a simple version of the Kyle model, a dealer sees total net order flow, Y. Some orders reflect information, while others reflect ordinary needs. The dealer updates a quote according to P = P\u2080 + \u03bbY.",
      "The slope \u03bb measures the price response to a unit of net buying or selling. A larger response means less market depth. The model explains why the price quoted for a small trade may be a poor estimate of what it costs to trade a large quantity."
    ],
    "quiz": {
      "q": "For the same net order flow, the quote now moves half as far. In this linear model, what changed?",
      "options": [
        "The price response doubled",
        "The orders must carry no information",
        "The price response halved and market depth increased"
      ],
      "correct": 2,
      "why": "For a fixed Y, halving the change in P halves \u03bb. Less movement per unit means more depth. The response can be small without being zero."
    }
  },
  {
    "number": "14",
    "title": "A Hundred Mirrors",
    "field": "Pricing",
    "concept": "Compound growth",
    "question": "How can the average player gain money while a typical account shrinks?",
    "alt": "A man at a table faces a semicircle of tall mirrors.",
    "body": [
      "White Tower laboratory, experiment fourteen. Participant, Chen Mo. Starting balance, one hundred gold coins.",
      "The director set a coin on the table. Heads would add sixty percent to the account. Tails would take away half. The coin was fair.",
      "Chen did the arithmetic. Half the time he would gain sixty, half the time lose fifty. He signed.",
      "Behind the first door stood a wall of a hundred mirrors. In each was a copy of Chen Mo with a fresh hundred coins. Each tossed once. When the technicians added up the accounts and divided by a hundred, the screen read 103.90.",
      "\u201cWith enough mirrors,\u201d the director said, \u201cwe\u2019d expect something close to 105.\u201d",
      "Behind the second door stood one table and one coin.",
      "\u201cThis time you keep going with whatever you have left.\u201d",
      "Chen won six of the first ten tosses. His balance was 104.86. In the next ten he won four times. Now the experiment had given him exactly ten heads and ten tails.",
      "The screen read 10.74.",
      "He looked for the other mirrors. In the first room every loser had started with a hundred. In this room each loss had taken half of whatever the last toss had left him.",
      "On his report he drew a row of a hundred little squares. Underneath he drew a single square with an arrow curling back into it."
    ],
    "lesson": [
      "The expected one-round multiplier is (1.6 + 0.5) \u00f7 2 = 1.05. A sequence compounds by multiplication. One gain and one loss leave 1.6 \u00d7 0.5 = 0.8 of the starting balance, whichever comes first.",
      "With ten of each, 100 \u00d7 0.8\u00b9\u2070 is about 10.74. The long-run geometric growth factor for these independent fair tosses is \u221a0.8, about 0.894 per round. A small number of exceptionally fortunate paths can pull the arithmetic average up while a typical path shrinks."
    ],
    "quiz": {
      "q": "A fresh account has a positive expected return on one toss. What happens to the typical long-run path if the entire balance is exposed on every toss?",
      "options": [
        "It grows at 5% per round",
        "It shrinks as gains and losses compound",
        "It stays at the starting balance"
      ],
      "correct": 1,
      "why": "A representative pair of one gain and one loss multiplies wealth by 0.8. The geometric factor per round is about 0.894, below one, even though the arithmetic mean is above one."
    }
  },
  {
    "number": "15",
    "title": "The Harvest in the Ledger",
    "field": "Companies",
    "concept": "Earnings and cash flow",
    "question": "Where did the profits go between the ledger and the warehouse?",
    "alt": "An auditor inspects a fruit warehouse stacked with wooden crates.",
    "body": [
      "For the third year running, Mizuho Fruit announced record profits. Its bank declined a short-term loan. The letter was one line long.",
      "\u201cIf your profits keep growing, where is the cash?\u201d",
      "The board called in Xu Qing. On Monday she went straight to the warehouse. Inventory had doubled to 420 gold coins. She asked for thirty crates at random. Ten held new fruit. Ten had been there eight months. On the last ten she peeled back the label PREMIUM NEW CROP and found last year\u2019s numbers burned into the wood.",
      "On Tuesday she opened the sales contracts. Of eight hundred coins in sales, three hundred came from a new distributor. The fruit had shipped. The buyer had put down twenty. The balance was due in a year.",
      "\u201cWhat will they pay us with?\u201d Xu asked. Nobody knew.",
      "On Wednesday she visited the new brand department. The company had spent ninety coins on packaging, distribution and a preservation process. This year sixty had been recorded as a long-term asset, to be charged against profits over five years.",
      "On Thursday she set two sheets of paper side by side. One said the company had earned 180. The other showed forty more coins leaving operations than coming in.",
      "\u201cAre you accusing us of making up our profits?\u201d the chair asked.",
      "Xu pointed to the crates, the distributor\u2019s signature and the schedule of future expenses. How much of the fruit would sell? How much would the buyer pay? How long would the new process last?",
      "When she left, the warehouse crew was peeling off the labels."
    ],
    "lesson": [
      "Accrual accounting recognizes economic activity at times that can differ from the movement of cash. A credit sale can increase earnings and receivables before a customer pays. Unsold inventory can tie up cash. Estimates of an asset\u2019s useful life affect when expenses appear.",
      "Here the gap between profit and operating cash flow is 180 \u2212 (\u221240) = 220. A gap alone does not establish wrongdoing. The next evidence comes from collections, sales of inventory and any subsequent write-downs."
    ],
    "quiz": {
      "q": "Two firms report equal profits. One collects cash from customers. The other reports growing receivables and inventory. All else equal, whose reported profit depends more on future events?",
      "options": [
        "The second firm\u2019s",
        "The first firm\u2019s",
        "Neither, because profits are identical"
      ],
      "correct": 0,
      "why": "The second firm still has to collect more from customers and sell more inventory. The next period\u2019s cash receipts and any write-downs will help test the estimates behind today\u2019s earnings."
    }
  }
];
