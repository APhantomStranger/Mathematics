registerSheet({
id:'times', sub:'Basic Math', custom:'times',
title:'Multiplication Tables 1–12',
blurb:'The full 12 × 12 table you can tap, quiz yourself on, and the patterns that mean you only need to memorise a handful of facts.',
intro:'Multiplication is fast counting of equal groups. 7 × 8 means "7 groups of 8." Tap the table to see each fact, then read the patterns below. Every trick here is just the distributive property in disguise, which is why they always work.',
sections:[
{h:'What multiplication means', items:[
{r:'Multiplication is repeated addition of equal groups', f:'a × b = b + b + … + b   (a copies of b)',
 ex:['4 × 3 = 3 + 3 + 3 + 3 = 12','6 × 5 = 5 + 5 + 5 + 5 + 5 + 5 = 30'],
 why:'Adding the same number over and over is so common that it got its own symbol. "4 × 3" is shorthand for "four threes." Picture it as a rectangle: 4 rows of 3 dots. Counting the dots one at a time gives 12, and so does 4 × 3.\n\nThe rectangle picture is the key to every pattern on this page. A multiplication fact is just the number of tiles in a rectangle.',
 life:'A carton holds 12 eggs. Buying 3 cartons gets you 3 × 12 = 36 eggs. You don’t count every egg; you count groups.'},
{r:'Order does not matter (the mirror rule)', f:'a × b = b × a',
 ex:['3 × 8 = 8 × 3 = 24','7 × 12 = 12 × 7 = 84'],
 why:'Take a rectangle of 3 rows of 8 and turn it on its side. Now it’s 8 rows of 3. You didn’t add or remove a single tile, so the total can’t have changed.\n\nThis is why the table is a mirror image across its diagonal. Tap "Show the mirror": half of the 144 facts are repeats, so there are really only 78 to learn.',
 life:'A parking lot with 5 rows of 20 spaces has the same 100 spaces whether you walk it row by row or column by column.'},
{r:'Times 0 and times 1', f:'a × 0 = 0     a × 1 = a',
 ex:['9 × 0 = 0','9 × 1 = 9'],
 why:'Zero groups of anything is nothing: no bags means no apples, however many apples a bag would hold. One group of 9 is just 9: the number is left unchanged, which is why 1 is called the multiplicative identity.',
 life:'0 tickets at $25 each costs $0. 1 ticket costs exactly $25.'}
]},
{h:'Patterns that do the work for you', note:'Learn these and the hard part of the table collapses to about a dozen facts: 6×7, 6×8, 7×7, 7×8, 8×8 and a few neighbours.', items:[
{r:'Twos are doubles, fours are double-doubles, eights are triple-doubles', f:'2 × n = n + n     4 × n = 2 × (2 × n)     8 × n = 2 × (4 × n)',
 ex:['4 × 7: double 7 = 14, double again = 28','8 × 6: 12 → 24 → 48'],
 why:'4 = 2 × 2, and multiplication can be done in any grouping (associative property). So 4 × 7 = 2 × (2 × 7). Doubling twice is the same as times 4. Likewise 8 = 2 × 2 × 2, so doubling three times is times 8.',
 life:'Doubling a recipe that serves 2 feeds 4; doubling again feeds 8. Each double multiplies by 2.'},
{r:'Fives are half of tens', f:'5 × n = (10 × n) ÷ 2',
 ex:['5 × 8 = 80 ÷ 2 = 40','5 × 7 = 70 ÷ 2 = 35'],
 why:'5 is half of 10, so 5 groups of anything is half of 10 groups. Times 10 is easy (stick a 0 on the end), then halve it. Fives always end in 0 or 5 because they are halves of numbers ending in 0.',
 life:'Nickels: 7 nickels is half of 7 dimes. 70¢ ÷ 2 = 35¢.'},
{r:'Tens: add a zero', f:'10 × n = n followed by 0',
 ex:['10 × 7 = 70','10 × 12 = 120'],
 why:'Our number system is base 10: each place is worth ten times the place to its right. Multiplying by 10 slides every digit one place to the left, and the empty ones place gets a 0. It’s not a trick; it’s how place value is built.',
 life:'Ten $1 bills is one $10 bill. Ten $10 bills is $100.'},
{r:'Nines: ten times, minus one group', f:'9 × n = 10 × n − n',
 ex:['9 × 7 = 70 − 7 = 63','9 × 12 = 120 − 12 = 108','Digits of 9 × n (n ≤ 10) add to 9: 63 → 6 + 3 = 9'],
 why:'9 is one less than 10, so 9 groups is 10 groups with one group taken away. That’s the distributive property: 9 × 7 = (10 − 1) × 7 = 70 − 7.\n\nThe digit pattern follows: each step up adds 10 and takes away 1, so the tens digit goes up by one while the ones digit goes down by one. The digit sum stays 9.',
 life:'A $9 item bought 6 times: think "6 tens is $60, minus $6" = $54. Stores price at $9.99 because it feels cheaper than $10.'},
{r:'Elevens (up to 9): repeat the digit', f:'11 × n = 10 × n + n',
 ex:['11 × 4 = 40 + 4 = 44','11 × 12 = 120 + 12 = 132'],
 why:'11 = 10 + 1, so 11 groups is 10 groups plus one more group. For n from 1 to 9 that puts n in the tens place and n in the ones place, so the digit repeats: 77, 88, 99. Past 9 the "repeat" breaks, but 10n + n always works.',
 life:'11 players on a soccer team; 6 teams = 60 + 6 = 66 players.'},
{r:'Twelves: ten times plus two times', f:'12 × n = 10 × n + 2 × n',
 ex:['12 × 7 = 70 + 14 = 84','12 × 12 = 120 + 24 = 144'],
 why:'Split 12 into 10 + 2 and multiply each part separately (distributive property). A 12-by-7 rectangle is a 10-by-7 piece and a 2-by-7 piece glued together, so its area is 70 + 14.',
 life:'A dozen is 12. Eight dozen donuts = 80 + 16 = 96 donuts.'},
{r:'Squares run down the diagonal', f:'n × n = n²',
 ex:['7 × 7 = 49','12 × 12 = 144','Neighbours: 7 × 8 = 7² + 7 = 56'],
 why:'n × n is a real square of tiles, n on each side, which is why we call it "n squared." Tap "Show the squares."\n\nThe neighbours come for free: 7 × 8 is a 7-by-7 square plus one more row of 7, so 49 + 7 = 56. Learn the squares and you can reach their neighbours.',
 life:'A square patio 8 tiles wide needs 8 × 8 = 64 tiles.'},
{r:'Break a hard fact into easy ones', f:'a × (b + c) = a × b + a × c',
 ex:['7 × 8 = 7 × 5 + 7 × 3 = 35 + 21 = 56','6 × 7 = 6 × 5 + 6 × 2 = 30 + 12 = 42'],
 why:'This is the distributive property, and it powers every trick above. Cut the rectangle into two smaller rectangles, count each, add. The total number of tiles doesn’t care how you cut it.\n\nSo if 7 × 8 won’t come to you, split the 8 into 5 + 3: two facts you already know.',
 life:'Tipping 15% on $40: 10% is $4, 5% is half of that, $2. Total $6. Same idea: split 15 into 10 + 5.'}
]},
{h:'Division is the table run backwards', items:[
{r:'Every multiplication fact is also two division facts', f:'If a × b = c, then c ÷ a = b and c ÷ b = a',
 ex:['7 × 8 = 56  →  56 ÷ 7 = 8  and  56 ÷ 8 = 7','To find 84 ÷ 12: look along row 12 for 84. It’s in column 7.'],
 why:'Division asks the multiplication question backwards: "how many groups?" or "how big is each group?" 56 ÷ 7 asks "7 times what is 56?" Find 56 in row 7 of the table and read off the column: 8.',
 life:'Sharing 36 cookies among 4 kids: 4 × ? = 36, so each gets 9.'}
]}
]});

registerSheet({
id:'arithmetic', sub:'Basic Math',
title:'Properties of Arithmetic & Order of Operations',
blurb:'The rules that let you rearrange, regroup and split numbers, plus why PEMDAS is the order it is.',
intro:'These properties are the quiet machinery under every calculation and every line of algebra. Each one comes from something you can picture with real objects. They’re less "rules someone made up" and more "facts about counting."',
sections:[
{h:'Moving things around', items:[
{r:'Commutative property: order doesn’t matter (for + and ×)', f:'a + b = b + a      a × b = b × a',
 ex:['8 + 5 = 5 + 8 = 13','4 × 9 = 9 × 4 = 36','But 8 − 5 ≠ 5 − 8 and 8 ÷ 4 ≠ 4 ÷ 8'],
 why:'Addition is combining piles. Pouring pile A into pile B or B into A ends with the same pile. Multiplication is a rectangle of tiles; turning it 90° doesn’t change the count.\n\nSubtraction and division are not commutative because they aren’t symmetric actions. Taking 5 away from 8 is not the same as taking 8 away from 5, just as giving away $5 of your $8 is not giving away $8 of $5.',
 life:'Adding up a receipt, you can add the items in any order and get the same total.',
 trap:'Subtraction and division don’t commute. Whenever you rearrange, rewrite subtraction as adding a negative first: 8 − 5 = 8 + (−5) = (−5) + 8.'},
{r:'Associative property: grouping doesn’t matter (for + and ×)', f:'(a + b) + c = a + (b + c)      (a × b) × c = a × (b × c)',
 ex:['(17 + 25) + 75 = 17 + (25 + 75) = 17 + 100 = 117','(25 × 7) × 4 = 7 × (25 × 4) = 7 × 100 = 700'],
 why:'With three piles, it doesn’t matter which two you combine first. Everything ends up together either way. For multiplication picture a box of cubes, a by b by c: count it layer by layer or column by column and it’s the same box.\n\nThe practical use: hunt for pairs that make friendly numbers (25 + 75, 25 × 4) and group those first.',
 life:'Three bills, $17, $25 and $75. Add $25 and $75 first to get $100, then $117. Mental math gets much easier.'},
{r:'Distributive property: multiplication spreads over addition', f:'a × (b + c) = a × b + a × c',
 ex:['6 × 47 = 6 × 40 + 6 × 7 = 240 + 42 = 282','3(x + 4) = 3x + 12','8 × 99 = 8 × 100 − 8 × 1 = 792'],
 why:'Picture a rectangle a tall and (b + c) wide. Draw a line splitting the width into b and c. Now there are two rectangles, a × b and a × c, and together they’re the whole thing. So the areas must add up.\n\nIn plain words: 6 bags each holding 40 red and 7 blue marbles hold 6 × 40 red plus 6 × 7 blue. This one property is behind long multiplication, factoring and expanding brackets.',
 life:'Buying 4 meals at $8.99: think 4 × $9 = $36, minus 4 × 1¢ = 4¢. That’s $35.96.',
 trap:'It spreads over + and −, not over ×: 3 × (4 × 5) is NOT (3 × 4) × (3 × 5). Here the 3 multiplies once.'}
]},
{h:'The special numbers 0 and 1', items:[
{r:'Identities: adding 0 or multiplying by 1 changes nothing', f:'a + 0 = a      a × 1 = a',
 ex:['57 + 0 = 57','57 × 1 = 57','3/4 × (2/2) = 6/8, still the same amount'],
 why:'Adding nothing leaves a pile alone. One group of something is that something. These look trivial, but "multiply by a clever form of 1" is one of the most-used moves in math: 2/2, 100 cm/1 m and (√2)/(√2) are all equal to 1, so they change how a number looks without changing its value.',
 life:'Converting 3 feet to inches is multiplying by 1: 3 ft × (12 in / 1 ft) = 36 in. Same length, new units.'},
{r:'Inverses: every number has an undo', f:'a + (−a) = 0      a × (1/a) = 1   (a ≠ 0)',
 ex:['7 + (−7) = 0','7 × 1/7 = 1','To undo "+ 5" add −5; to undo "× 3" multiply by 1/3'],
 why:'The opposite −a is the number that cancels a back to 0: walk 7 steps forward, then 7 back. The reciprocal 1/a cancels a back to 1: split something into 7 equal parts, then take 7 of those parts and you have the whole again.\n\nSolving equations is nothing but applying these undo buttons.',
 life:'A $20 charge and a $20 refund cancel to $0.'},
{r:'Multiplying by zero gives zero', f:'a × 0 = 0',
 ex:['1,000,000 × 0 = 0','If a × b = 0, then a = 0 or b = 0'],
 why:'Zero groups of anything is nothing. Algebraically: a × 0 = a × (0 + 0) = a × 0 + a × 0. Something that equals itself plus itself must be 0.\n\nThe second line, the zero product property, is the reverse: the only way to multiply to zero is for one of the factors to be zero. That’s how quadratics get solved.',
 life:'Zero hours worked at any hourly rate earns $0.'},
{r:'You cannot divide by zero', f:'a ÷ 0 is undefined',
 ex:['12 ÷ 3 = 4 because 3 × 4 = 12','12 ÷ 0 = ? would need 0 × ? = 12, and nothing works','0 ÷ 0 = ? : every number works, so no single answer'],
 why:'Division is defined by multiplication: 12 ÷ 3 is "the number that, times 3, gives 12." Try 12 ÷ 0: you need a number that times 0 gives 12. Anything times 0 is 0, so no such number exists.\n\nFor 0 ÷ 0 the problem flips: every number times 0 is 0, so there’s no one answer. Either way the operation can’t give a single value, so it’s left undefined.',
 life:'Split 12 pizzas among 0 people. How many does each person get? The question doesn’t make sense, and that is what "undefined" means.'}
]},
{h:'Order of operations', items:[
{r:'PEMDAS: Parentheses, Exponents, Multiply/Divide (left to right), Add/Subtract (left to right)', f:'( )  →  xⁿ  →  × ÷  →  + −',
 ex:['3 + 4 × 2 = 3 + 8 = 11   (not 14)','(3 + 4) × 2 = 14','2 × 3² = 2 × 9 = 18   (not 36)','20 − 6 + 2 = 16   (left to right, not 20 − 8)'],
 why:'The order follows the strength of each operation. Exponents are repeated multiplication, multiplication is repeated addition. So 4 × 2 is really one quantity, "four twos," and has to be counted up before it can join an addition. Writing 3 + 4 × 2 means "3, plus four 2s."\n\nParentheses exist to override this when you mean something else. M/D and A/S tie because division is multiplying by a reciprocal and subtraction is adding a negative. Same strength, so you go left to right.',
 life:'A bill is a $5 cover charge plus 3 drinks at $4: 5 + 3 × 4 = $17. Nobody would charge (5 + 3) × 4 = $32.',
 trap:'"MD" doesn’t mean multiply before divide: 12 ÷ 3 × 2 = 4 × 2 = 8, not 12 ÷ 6 = 2. Work left to right.'}
]}
]});

registerSheet({
id:'integers', sub:'Basic Math',
title:'Negative Numbers & Signs',
blurb:'Adding, subtracting, multiplying and dividing with negatives, and why a negative times a negative really is positive.',
intro:'A negative number is an amount in the opposite direction: below zero, owed rather than owned, behind rather than ahead. Keep that picture (a number line, or money owed) and every sign rule becomes common sense.',
sections:[
{h:'Adding and subtracting', items:[
{r:'Adding a negative is subtracting', f:'a + (−b) = a − b',
 ex:['10 + (−3) = 7','−4 + (−6) = −10','−8 + 5 = −3'],
 why:'On a number line, adding means "move right by that amount." A negative amount means move the other way, left. So adding −3 is moving 3 to the left, which is exactly what subtracting 3 does.\n\nMoney: you have $10 and receive a $3 debt. You’re now worth $7.',
 life:'It’s 5° and the temperature changes by −8°. Now it’s −3°.'},
{r:'Subtracting a negative is adding', f:'a − (−b) = a + b',
 ex:['5 − (−3) = 8','−2 − (−7) = 5','0 − (−4) = 4'],
 why:'Subtraction undoes addition. Adding −3 moves you 3 left, so subtracting −3 must undo that and move you 3 right. That’s adding 3.\n\nMoney: someone cancels a $3 debt you owe. Taking away a debt makes you $3 richer.\n\nAnother way: subtraction measures distance. 5 − (−3) asks "how far is 5 above −3?" Count it: 3 steps up to 0, then 5 more. That’s 8.',
 life:'The high was 5°, the low was −3°. The swing is 5 − (−3) = 8 degrees.'},
{r:'Same signs add up; opposite signs fight', f:'(−a) + (−b) = −(a + b)      a + (−b): the bigger size wins',
 ex:['−7 + (−2) = −9','−7 + 2 = −5   (7 beats 2, result negative)','7 + (−2) = 5'],
 why:'Two debts make a bigger debt. A debt and a credit cancel as far as they can, and whatever is left over has the sign of the larger one. With $2 cash and a $7 bill, you’re still $5 short.',
 life:'A football team loses 7 yards, then gains 2. Net: −5 yards.'}
]},
{h:'Multiplying and dividing', items:[
{r:'Positive × negative is negative', f:'a × (−b) = −(a × b)',
 ex:['3 × (−4) = −12','−5 × 6 = −30'],
 why:'3 × (−4) means three groups of −4: (−4) + (−4) + (−4) = −12. Three debts of $4 is a debt of $12. And since order doesn’t matter, (−4) × 3 is the same thing.',
 life:'Losing 2 pounds a week for 5 weeks is a change of 5 × (−2) = −10 pounds.'},
{r:'Negative × negative is positive', f:'(−a) × (−b) = a × b',
 ex:['(−3) × (−4) = 12','(−1) × (−1) = 1','(−2)³ = −8 but (−2)⁴ = 16'],
 why:'Reason 1, the pattern. Watch the products as the second number goes down by 1:\n3 × −4 = −12,  2 × −4 = −8,  1 × −4 = −4,  0 × −4 = 0. Each step adds 4. Keep going: −1 × −4 = 4,  −2 × −4 = 8,  −3 × −4 = 12. Stopping the pattern would break arithmetic.\n\nReason 2, the proof. (−3)(4 + (−4)) = (−3)(0) = 0. Distribute: (−3)(4) + (−3)(−4) = 0, so −12 + (−3)(−4) = 0. The only number that cancels −12 is +12.\n\nReason 3, the story. A video of water draining out of a tank (−4 litres a minute), played in reverse (−3 minutes): you see the tank gaining 12 litres.',
 life:'You lose $5 a day. Three days ago (time = −3) you had 3 × 5 = $15 more than now: (−3) × (−5) = +15.',
 trap:'−3² means −(3²) = −9, because the exponent binds tighter than the minus sign. Only (−3)² = 9.'},
{r:'Division follows the same sign rules', f:'(−a) ÷ (−b) = a ÷ b      (−a) ÷ b = −(a ÷ b)',
 ex:['−12 ÷ 4 = −3','−12 ÷ (−4) = 3','12 ÷ (−4) = −3'],
 why:'Division is multiplication run backwards. −12 ÷ (−4) asks "what times −4 gives −12?" From the multiplication rules, 3 × (−4) = −12, so the answer is 3. The signs work out exactly as they do for multiplying.',
 life:'A $60 debt split evenly over 4 months is −60 ÷ 4 = −$15 per month.'},
{r:'Count the negatives', f:'even number of negatives → positive     odd number → negative',
 ex:['(−1)(−2)(−3) = −6   (three negatives)','(−1)(−2)(−3)(−4) = 24   (four)','(−1)¹⁰⁰ = 1'],
 why:'Negatives cancel in pairs, since each pair multiplies to a positive. With an even count, every negative has a partner. With an odd count, one is left over and makes the answer negative.',
 life:'Turning around twice faces you forward again. Three turns and you’re facing backwards.'}
]},
{h:'Absolute value', items:[
{r:'Absolute value is distance from zero', f:'|a| = a if a ≥ 0,   |a| = −a if a < 0',
 ex:['|−7| = 7','|7| = 7','|3 − 10| = 7: the distance between 3 and 10'],
 why:'Distance is never negative: −7 and 7 are both 7 steps from 0, just in opposite directions. The odd-looking "−a" in the definition only makes a negative a positive: if a = −7 then −a = 7.\n\n|a − b| is the distance between a and b on the number line, whichever is bigger.',
 life:'A thermostat set to 70° that reads 66° or 74° is |reading − 70| = 4 degrees off either way.'}
]}
]});
