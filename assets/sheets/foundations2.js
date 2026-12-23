registerSheet({
id:'fractions', sub:'Basic Math',
title:'Fractions',
blurb:'What a fraction really is, and why you need common denominators to add but not to multiply, plus the "flip and multiply" rule.',
intro:'A fraction a/b means: cut one whole into b equal pieces and take a of them. The bottom number names the size of the pieces (halves, fifths, eighths); the top counts how many you have. Almost every fraction rule comes from taking that sentence seriously.',
sections:[
{h:'What fractions are', items:[
{r:'A fraction is a division', f:'a/b = a ÷ b',
 ex:['3/4 = 3 ÷ 4 = 0.75','12/3 = 4','7/1 = 7'],
 why:'Share 3 pizzas equally among 4 people. Cut each pizza into quarters and you have 12 slices, 3 per person. Each person gets 3 quarters, which is 3/4 of a pizza. So "3 shared by 4" and "three quarters" are the same amount, which is why the fraction bar and ÷ mean the same thing.',
 life:'A recipe needs 3 cups of flour split over 4 batches: 3/4 cup per batch.'},
{r:'Equivalent fractions: multiply top and bottom by the same number', f:'a/b = (a × k)/(b × k)',
 ex:['1/2 = 2/4 = 3/6 = 50/100','3/4 = 9/12'],
 why:'Cut every piece into k smaller pieces. You now have k times as many pieces (top × k), and the whole is cut into k times as many parts (bottom × k), but you’re holding exactly the same amount of pizza.\n\nIn algebra terms, you multiplied by k/k, which equals 1, and multiplying by 1 changes nothing.',
 life:'Half a dollar is 2 quarters is 50 pennies: 1/2 = 2/4 = 50/100 of a dollar.'},
{r:'Simplifying: divide top and bottom by a common factor', f:'(a × k)/(b × k) = a/b',
 ex:['18/24 → both divisible by 6 → 3/4','45/60 = 3/4','Cancel factors only: (2 + 3)/(2 + 5) ≠ 3/5'],
 why:'This is the equivalent-fractions rule run backwards: glue groups of small pieces back into bigger ones. If 18 of 24 slices are left, glue them in sixes and it’s 3 of 4 big pieces.\n\nYou can only cancel a factor, something multiplying the whole top and the whole bottom, because the rule comes from k/k = 1.',
 life:'"18 of the 24 students passed" means 3 out of every 4 passed.',
 trap:'Never cancel across a + sign. (x + 3)/x is not 3. The x is a term there, not a factor.'}
]},
{h:'Adding and subtracting', items:[
{r:'Same denominator: add the tops, keep the bottom', f:'a/c + b/c = (a + b)/c',
 ex:['2/7 + 3/7 = 5/7','5/8 − 1/8 = 4/8 = 1/2'],
 why:'The bottom number is a unit, like "sevenths." Two sevenths plus three sevenths is five sevenths, the same way 2 apples + 3 apples = 5 apples. You don’t add the units together: apples + apples isn’t "apple-apples," so 7 + 7 doesn’t become 14.',
 life:'You ate 2/8 of a pie, your friend ate 3/8. Together you ate 5/8.',
 trap:'1/2 + 1/3 is NOT 2/5. Adding the bottoms is the most common fraction mistake there is.'},
{r:'Different denominators: rename to a common denominator first', f:'a/b + c/d = (ad)/(bd) + (bc)/(bd) = (ad + bc)/(bd)',
 ex:['1/2 + 1/3 = 3/6 + 2/6 = 5/6','3/4 + 1/6 = 9/12 + 2/12 = 11/12','5/6 − 1/4 = 10/12 − 3/12 = 7/12'],
 why:'You can’t add halves and thirds directly, just as you can’t add 3 feet + 2 yards without converting. The pieces are different sizes.\n\nSo cut both into a size that fits both: sixths. A half is 3 sixths, a third is 2 sixths, and 3 + 2 = 5 sixths. Using the least common denominator (the LCM of the bottoms) keeps the numbers small, but any common one works.',
 life:'A board is 1/2 inch thick and a sheet on top is 1/3 inch. Stacked, they’re 5/6 of an inch.'}
]},
{h:'Multiplying and dividing', items:[
{r:'Multiply straight across', f:'(a/b) × (c/d) = (a × c)/(b × d)',
 ex:['2/3 × 3/4 = 6/12 = 1/2','1/2 × 1/2 = 1/4','4 × 2/5 = 4/1 × 2/5 = 8/5'],
 why:'"×" with a fraction means "of." 1/2 × 1/2 is half of a half, which is a quarter.\n\nTo see 2/3 × 3/4, draw a square. Shade 3/4 of it with vertical cuts, then take 2/3 of that shaded part with horizontal cuts. The square is now a 3-by-4 grid of 12 little boxes (bottoms multiply), and the double-shaded region is 2 rows of 3 boxes (tops multiply): 6/12.\n\nNo common denominator is needed because you aren’t combining pieces of different sizes. You’re taking a part of a part.',
 life:'A recipe needs 3/4 cup of sugar and you’re making 2/3 of the recipe: 2/3 × 3/4 = 1/2 cup.',
 trap:'Multiplying by a fraction less than 1 makes things smaller. "Multiplication always makes bigger" is only true for whole numbers.'},
{r:'Divide by flipping and multiplying', f:'(a/b) ÷ (c/d) = (a/b) × (d/c)',
 ex:['3 ÷ 1/2 = 3 × 2 = 6','3/4 ÷ 1/8 = 3/4 × 8 = 6','2/3 ÷ 4/5 = 2/3 × 5/4 = 10/12 = 5/6'],
 why:'Division asks "how many of these fit into that?" How many halves fit into 3? Each whole holds 2 halves, so 3 wholes hold 6. That’s 3 × 2: dividing by 1/2 is multiplying by 2.\n\nIn general, dividing by c/d means asking how many c/d-sized pieces fit. Each whole holds d/c of them, so multiply by d/c.\n\nAlgebra check: (a/b ÷ c/d) × c/d should give back a/b. And (a/b × d/c) × c/d = a/b × 1 = a/b. ✓',
 life:'You have 6 cups of rice and each serving is 3/4 cup. 6 ÷ 3/4 = 6 × 4/3 = 8 servings.',
 trap:'Flip only the second fraction (the one you divide by), never the first.'},
{r:'Cross-cancel before multiplying', f:'(a/b) × (c/d): cancel a with d, or c with b',
 ex:['4/9 × 3/8 → cancel 4 with 8 (÷4), 3 with 9 (÷3) → 1/3 × 1/2 = 1/6'],
 why:'Since everything on top multiplies and everything on the bottom multiplies, it’s really one big fraction (4 × 3)/(9 × 8). Any top factor can be cancelled against any bottom factor. Doing it first keeps the numbers small.',
 life:'Saves you from multiplying 12/72 and then simplifying afterwards.'}
]},
{h:'Mixed numbers and comparing', items:[
{r:'Mixed number ↔ improper fraction', f:'a b/c = (a × c + b)/c',
 ex:['2 3/4 = (8 + 3)/4 = 11/4','17/5 = 3 2/5   (17 ÷ 5 = 3 remainder 2)'],
 why:'2 3/4 means 2 wholes and 3 quarters. Each whole is 4 quarters, so 2 wholes is 8 quarters, plus 3 more is 11 quarters. Going back, divide: how many complete wholes are in 17 fifths? 3, with 2 fifths left over.',
 life:'A 2¾-inch bolt is 11 quarter-inches long.',
 trap:'Convert mixed numbers to improper fractions before multiplying or dividing. 2½ × 2½ is NOT 4¼; it’s 5/2 × 5/2 = 25/4 = 6¼.'},
{r:'Comparing fractions: get a common denominator, or cross-multiply', f:'a/b < c/d  exactly when  a × d < b × c   (b, d > 0)',
 ex:['Which is bigger, 5/8 or 3/5? 5 × 5 = 25 vs 8 × 3 = 24, so 5/8 is bigger','Same tops: 3/7 > 3/8 because sevenths are bigger pieces'],
 why:'Cross-multiplying is a shortcut for using the common denominator b × d. Rewritten, a/b becomes (a × d)/(bd) and c/d becomes (c × b)/(bd). With equal bottoms, just compare the tops: a × d versus c × b.',
 life:'Is 5 out of 8 free throws a better rate than 3 out of 5? 5/8 = 62.5%, 3/5 = 60%. Yes, just barely.'}
]}
]});

registerSheet({
id:'decimals-percents', sub:'Basic Math',
title:'Decimals & Percents',
blurb:'Place value past the decimal point, why you count decimal places when multiplying, and the percent traps that fool almost everyone.',
intro:'Decimals are fractions whose denominators are 10, 100, 1000… and percents are fractions whose denominator is always 100. The same number can wear all three outfits: 3/4 = 0.75 = 75%.',
sections:[
{h:'Decimals', items:[
{r:'Place value continues past the decimal point', f:'0.1 = 1/10,  0.01 = 1/100,  0.001 = 1/1000',
 ex:['3.47 = 3 + 4/10 + 7/100','0.5 = 5/10 = 1/2','0.3 > 0.25 because 0.30 > 0.25'],
 why:'Each place to the left is worth 10 times more, so each place to the right is worth 10 times less. After the ones place comes tenths, then hundredths. The decimal point just marks where the ones place is.',
 life:'$3.47 is 3 dollars, 4 dimes and 7 pennies.',
 trap:'Longer is not bigger. 0.3 beats 0.25. Pad with zeros to compare: 0.30 vs 0.25.'},
{r:'Add and subtract by lining up the decimal points', f:'Align the points, fill gaps with 0',
 ex:['12.5 + 3.75 → 12.50 + 3.75 = 16.25'],
 why:'Lining up the points lines up matching place values: tenths with tenths, hundredths with hundredths. Same idea as adding apples to apples.',
 life:'Adding up prices at a register.'},
{r:'Multiply as whole numbers, then count decimal places', f:'decimal places in answer = total decimal places in the factors',
 ex:['0.3 × 0.2 = 0.06   (6, with 2 places)','1.5 × 2.4 = 3.60   (15 × 24 = 360, 2 places)'],
 why:'0.3 × 0.2 = 3/10 × 2/10 = 6/100 = 0.06. The tenths times tenths made hundredths. In general each decimal place is a factor of 1/10, and when you multiply those factors pile up. So the places add.',
 life:'1.5 pounds of cheese at $2.40/lb: 15 × 24 = 360, with 2 places, so $3.60.'},
{r:'Divide by moving both decimal points the same way', f:'a ÷ b = (a × 10ⁿ) ÷ (b × 10ⁿ)',
 ex:['4.8 ÷ 0.6 = 48 ÷ 6 = 8','2 ÷ 0.05 = 200 ÷ 5 = 40'],
 why:'A division is a fraction, and multiplying top and bottom by the same number (here a power of 10) doesn’t change a fraction’s value. So shift both points until the divisor is a whole number.',
 life:'How many 5¢ stickers can $2 buy? 2 ÷ 0.05 = 40.'}
]},
{h:'Percents', items:[
{r:'Percent means "per hundred"', f:'p% = p/100',
 ex:['45% = 0.45 = 45/100','7% = 0.07','150% = 1.5','0.5% = 0.005'],
 why:'"Per cent" is Latin for per hundred. Using a fixed denominator of 100 lets you compare things that have different totals: 18 out of 24 and 30 out of 40 are both 75%.\n\nTo turn a percent into a decimal, divide by 100, which moves the point two places left.',
 life:'A 6% sales tax means 6 cents for every 100 cents (every dollar).'},
{r:'"Percent of" means multiply', f:'p% of N = (p/100) × N',
 ex:['20% of 80 = 0.2 × 80 = 16','15% tip on $40 = 10% ($4) + 5% ($2) = $6','x% of y = y% of x: 8% of 50 = 50% of 8 = 4'],
 why:'"Of" with a fraction means multiply, as in "half of." 20% is 20/100 = 1/5, so 20% of 80 is a fifth of 80.\n\nThe swap trick works because x/100 × y = y/100 × x: multiplication doesn’t care about order. 8% of 50 is awkward, but 50% of 8 is easy.',
 life:'A $60 jacket at 30% off saves you 0.3 × 60 = $18.'},
{r:'Finding the percent, or the whole', f:'part = percent × whole   →   percent = part ÷ whole,   whole = part ÷ percent',
 ex:['18 is what % of 24? 18 ÷ 24 = 0.75 = 75%','12 is 30% of what? 12 ÷ 0.3 = 40'],
 why:'All three questions are the same equation, part = rate × whole, with a different piece missing. Solve for whichever one you need.',
 life:'You paid $12 in tip, which was 15%. The bill was 12 ÷ 0.15 = $80.'},
{r:'Percent increase and decrease use multipliers', f:'up p%: × (1 + p/100)      down p%: × (1 − p/100)',
 ex:['$50 up 20% = 50 × 1.2 = $60','$50 down 20% = 50 × 0.8 = $40','Percent change = (new − old)/old × 100%'],
 why:'An increase of 20% keeps the original (100%) and adds 20% more, so you end with 120% of it, or × 1.2. A decrease of 20% leaves 80%, or × 0.8. Thinking in multipliers turns a two-step problem into one step.',
 life:'A price of $80 with 6% tax: 80 × 1.06 = $84.80 in one step.'},
{r:'Successive percents multiply; they don’t add', f:'up p% then down p% ≠ back to start',
 ex:['$100 up 50% = $150, then down 50% = $75 (not $100!)','30% off, then another 20% off = 0.7 × 0.8 = 0.56: that’s 44% off, not 50%'],
 why:'Each percent is taken of a different amount. The 50% drop is taken of $150, a bigger number than the $100 the 50% rise was taken of, so you fall further than you rose. With multipliers it’s obvious: 1.5 × 0.5 = 0.75.',
 life:'A stock that falls 50% needs to rise 100% to get back to even. A store’s "extra 20% off sale prices" is less than it sounds.',
 trap:'Never add percent changes that happen one after another. Multiply the multipliers.'}
]}
]});

registerSheet({
id:'ratios', sub:'Basic Math',
title:'Ratios, Rates & Unit Conversions',
blurb:'Proportions, unit rates, converting any unit by multiplying by 1, and why doubling a size quadruples the area.',
intro:'A ratio compares two amounts; a rate is a ratio with units, like miles per hour. Proportional reasoning is probably the most useful math in everyday life: recipes, maps, prices, speed, medicine doses.',
sections:[
{h:'Ratios and proportions', items:[
{r:'A ratio compares parts', f:'a : b  =  a/b',
 ex:['3 boys : 5 girls → boys are 3/8 of the class','Ratios simplify like fractions: 12 : 8 = 3 : 2'],
 why:'A ratio says "for every a of this, there are b of that." In a class with a 3 : 5 ratio, every group of 8 students has 3 boys and 5 girls, so boys are 3 of every 8, or 3/8. Simplifying works because scaling both parts by the same factor keeps the "for every" the same.',
 life:'Concrete mixed 1 : 2 : 3 (cement : sand : gravel) stays the same mix whether you make a bucket or a truckload.'},
{r:'Solving a proportion by cross-multiplying', f:'a/b = c/d   ⟺   a × d = b × c',
 ex:['3/4 = x/20 → 4x = 60 → x = 15','5 apples cost $3; 12 apples cost? 5/3 = 12/x → 5x = 36 → x = $7.20'],
 why:'Multiply both sides of a/b = c/d by b × d (doing the same to both sides keeps them equal). The b cancels on the left and the d on the right, leaving ad = bc. Cross-multiplying is that two-step move done in one.',
 life:'A map scale says 1 inch = 15 miles. A 4.5-inch route is 4.5 × 15 = 67.5 miles.'},
{r:'Unit rate: find the amount for 1', f:'rate = quantity ÷ (number of units)',
 ex:['$4.80 for 12 eggs = $0.40 per egg','150 miles in 2.5 hours = 60 mph'],
 why:'Once you know the value for one unit, everything else is multiplication. Dividing shares the total out evenly over the units, which is exactly what "per" means.',
 life:'Comparing a 24-oz jar for $5.04 ($0.21/oz) with a 32-oz jar for $6.40 ($0.20/oz): the big jar is the better deal.'}
]},
{h:'Converting units', items:[
{r:'Multiply by a fraction that equals 1', f:'value × (new unit / old unit) with top = bottom',
 ex:['5 ft × (12 in / 1 ft) = 60 in','90 km/h × (1000 m/1 km) × (1 h/3600 s) = 25 m/s'],
 why:'12 inches and 1 foot are the same length, so (12 in)/(1 ft) equals 1. Multiplying by 1 never changes a value, only how it’s written. Units cancel like factors: feet on top and feet on the bottom leave inches.\n\nPick each fraction so the unit you’re getting rid of ends up on the opposite side, and chain as many as you need.',
 life:'Nurses use this ("dimensional analysis") to compute medicine doses, because the cancelling units catch mistakes.'},
{r:'Speed, distance and time', f:'distance = rate × time',
 ex:['60 mph for 2.5 h = 150 miles','150 miles at 50 mph takes 150 ÷ 50 = 3 h'],
 why:'"60 miles per hour" means every hour adds 60 miles. After t hours you’ve added 60 t times. The units confirm it: (miles/hour) × hours = miles.',
 life:'Driving 210 miles at 70 mph takes 3 hours. Leave by 9 to arrive at noon.'},
{r:'Average speed is total distance ÷ total time', f:'average speed = total distance / total time',
 ex:['Go 60 miles at 30 mph (2 h), return at 60 mph (1 h): 120 miles / 3 h = 40 mph, NOT 45'],
 why:'You spend more time at the slower speed, so it counts for more. Averaging the two speeds would pretend you spent equal time at each.',
 life:'A slow first half of a commute can’t be fully "made up" by speeding later.',
 trap:'Averaging two speeds only works if you drove each one for the same amount of time.'}
]},
{h:'Scaling', items:[
{r:'Scale lengths by k: area scales by k², volume by k³', f:'length × k  →  area × k²  →  volume × k³',
 ex:['Double a square’s side (k = 2): area × 4','Double a cube’s side: volume × 8','A 16-inch pizza has (16/8)² = 4 times the area of an 8-inch'],
 why:'Area is length × width, and both get multiplied by k, so the area gets k × k. Volume has three lengths, so it gets k × k × k. A square with doubled sides can be cut into exactly 4 of the original squares; a doubled cube holds 8 of the originals.',
 life:'Pizza deals: one 16" pizza beats two 8" pizzas (4 vs 2 times the area). It’s also why giant insects can’t exist: weight grows like k³ but leg strength only like k².'}
]}
]});
