registerSheet({
id:'polynomials', sub:'Algebra',
title:'Polynomials & Factoring',
blurb:'Multiplying brackets as area, the special products, every factoring pattern, and why factoring solves equations.',
intro:'Multiplying polynomials and factoring them are the same road travelled in opposite directions. Expanding turns a product into a sum; factoring turns a sum back into a product. Picture the area of a rectangle and both directions make sense.',
sections:[
{h:'Multiplying', items:[
{r:'Every term times every term (FOIL is a special case)', f:'(a + b)(c + d) = ac + ad + bc + bd',
 ex:['(x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15','(2x − 1)(x + 4) = 2x² + 8x − x − 4 = 2x² + 7x − 4'],
 why:'Draw a rectangle (a + b) wide and (c + d) tall. Split each side at the plus sign and you get a 2-by-2 grid of four smaller rectangles with areas ac, ad, bc and bd. The big area is the sum of the four pieces.\n\nFOIL (First, Outer, Inner, Last) is just a way to make sure you visit all four boxes. For bigger polynomials the grid gets bigger, but the idea is the same.',
 life:'A 13 × 15 room: (10 + 3)(10 + 5) = 100 + 50 + 30 + 15 = 195 sq ft, which is how mental multiplication works.'},
{r:'Square of a sum or difference', f:'(a + b)² = a² + 2ab + b²      (a − b)² = a² − 2ab + b²',
 ex:['(x + 4)² = x² + 8x + 16','(3x − 2)² = 9x² − 12x + 4','51² = (50 + 1)² = 2500 + 100 + 1 = 2601'],
 why:'(a + b)² is a square of side a + b. Cut it up: one a × a square, one b × b square, and TWO a × b rectangles, one in each corner gap. The middle term is 2ab because there are two of those rectangles.',
 life:'Mental math: 99² = (100 − 1)² = 10000 − 200 + 1 = 9801.',
 trap:'(x + 4)² is not x² + 16. Don’t forget the two rectangles.'},
{r:'Sum times difference: the middle terms cancel', f:'(a + b)(a − b) = a² − b²',
 ex:['(x + 6)(x − 6) = x² − 36','21 × 19 = (20 + 1)(20 − 1) = 400 − 1 = 399'],
 why:'Expand it: a² − ab + ab − b². The two middle terms are opposites and cancel. Geometrically: cut a b × b square out of the corner of an a × a square, then slide the leftover L-shape into a rectangle (a + b) by (a − b).',
 life:'Fast products of numbers equally spaced around a round one: 48 × 52 = 50² − 2² = 2496.'}
]},
{h:'Factoring', note:'Always try these in order: 1) pull out a GCF, 2) count the terms, 3) match a pattern, 4) check by multiplying back.', items:[
{r:'Greatest common factor first', f:'ab + ac = a(b + c)',
 ex:['6x³ + 9x² = 3x²(2x + 3)','5x − 10 = 5(x − 2)'],
 why:'This is the distributive property read backwards. If every term contains a factor, it can be pulled out front. Taking out the greatest one leaves the simplest thing inside.',
 life:'Packing: 12 red and 18 blue marbles go into identical bags with no leftovers. The largest bag holds the GCF: 6 marbles (2 red + 3 blue), so 6(2 + 3).'},
{r:'Difference of squares', f:'a² − b² = (a + b)(a − b)',
 ex:['x² − 49 = (x + 7)(x − 7)','4x² − 25 = (2x + 5)(2x − 5)','x⁴ − 16 = (x² + 4)(x + 2)(x − 2)'],
 why:'It’s the sum-times-difference product run backwards. Spot two perfect squares separated by a minus sign and it factors immediately.',
 life:'A square patio with a square fountain cut out (x² − 49) has the same area as a rectangle (x + 7) by (x − 7).',
 trap:'A sum of squares, x² + 49, does NOT factor over the real numbers.'},
{r:'Trinomials x² + bx + c: find two numbers', f:'x² + bx + c = (x + p)(x + q)  where  p + q = b,  pq = c',
 ex:['x² + 7x + 12 = (x + 3)(x + 4)   (3 + 4 = 7, 3 × 4 = 12)','x² − x − 20 = (x − 5)(x + 4)   (−5 + 4 = −1, −5 × 4 = −20)'],
 why:'Expand (x + p)(x + q) = x² + (p + q)x + pq. Matching that to x² + bx + c, the two numbers must add to b and multiply to c. List the factor pairs of c and pick the pair with the right sum.\n\nSign clues: c positive means both numbers have the same sign (the sign of b); c negative means opposite signs.',
 life:'Reverse-engineering a rectangle: area x² + 7x + 12 tiles always arranges into an (x + 3)-by-(x + 4) rectangle.'},
{r:'Trinomials ax² + bx + c: the ac method (grouping)', f:'find p, q with pq = ac and p + q = b; split bx = px + qx; group',
 ex:['6x² + 11x + 4: ac = 24, use 3 and 8 → 6x² + 3x + 8x + 4 = 3x(2x + 1) + 4(2x + 1) = (3x + 4)(2x + 1)'],
 why:'When a ≠ 1, the outer and inner products of the factors are what add to b, and their product is always a × c. Splitting the middle term into those two pieces creates four terms that group into a shared factor.',
 life:'It turns a guess-and-check puzzle into a guaranteed procedure.'},
{r:'Sum and difference of cubes', f:'a³ + b³ = (a + b)(a² − ab + b²)      a³ − b³ = (a − b)(a² + ab + b²)',
 ex:['x³ − 8 = (x − 2)(x² + 2x + 4)','27x³ + 1 = (3x + 1)(9x² − 3x + 1)'],
 why:'Multiply out the right side and everything but the cubes cancels. Check the difference: (a − b)(a² + ab + b²) = a³ + a²b + ab² − a²b − ab² − b³ = a³ − b³. Memory aid: SOAP for the signs: Same, Opposite, Always Positive.',
 life:'Volume of a hollow cube: a box of side a with a cube of side b hollowed out has volume a³ − b³.'}
]},
{h:'Why factor at all', items:[
{r:'Zero product property', f:'If AB = 0, then A = 0 or B = 0',
 ex:['x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or x = 3','x² = 3x → x² − 3x = 0 → x(x − 3) = 0 → x = 0 or 3'],
 why:'If neither number is 0, their product can’t be 0. So when a product is 0, at least one factor must be 0. That’s why we move everything to one side, set it equal to 0 and factor: one hard equation becomes several easy ones.',
 life:'A ball’s height is h = t(20 − 5t). It is at ground level (h = 0) when t = 0 (thrown) or 20 − 5t = 0, at t = 4 s (lands).',
 trap:'Only works with 0. (x − 2)(x − 3) = 6 does NOT mean x − 2 = 6.'},
{r:'Never divide both sides by a variable', f:'x² = 3x  →  NOT x = 3',
 ex:['Dividing by x loses the solution x = 0'],
 why:'Dividing by x secretly assumes x ≠ 0. If x happens to be 0, you divided by zero and threw that answer away. Factoring keeps every solution.',
 life:'It’s the standard trick behind "proofs" that 1 = 2.'}
]}
]});

registerSheet({
id:'quadratics', sub:'Algebra',
title:'Quadratics',
blurb:'The three forms of a parabola, completing the square, where the quadratic formula comes from, and what the discriminant tells you.',
intro:'A quadratic has an x² in it, so its graph is a parabola: the path of a thrown ball, the shape of a satellite dish. There are three ways to write one, and each makes a different feature easy to read.',
sections:[
{h:'The three forms', items:[
{r:'Standard form', f:'y = ax² + bx + c',
 ex:['y = 2x² − 8x + 6','c is the y-intercept: here (0, 6)','a > 0 opens up, a < 0 opens down'],
 why:'Set x = 0 and every term vanishes except c, so the graph crosses the y-axis at c. The sign of a decides the shape: for huge x, the ax² term overwhelms everything else, so a > 0 sends both ends up (a cup) and a < 0 sends them down (a cap). A bigger |a| makes it narrower, because y grows faster.',
 life:'Physics: a thrown ball’s height is h = −16t² + v₀t + h₀ (in feet). a = −16 is negative, so it opens down and comes back to the ground.'},
{r:'Vertex form', f:'y = a(x − h)² + k   vertex (h, k)',
 ex:['y = 2(x − 2)² − 2 has vertex (2, −2)','y = −(x + 3)² + 5 has vertex (−3, 5), a maximum'],
 why:'(x − h)² is never negative and equals 0 exactly when x = h. So with a > 0, y is smallest (equal to k) at x = h: that’s the bottom of the cup. With a < 0 it’s the top.\n\nThe "x − h" moves the graph right by h. To get the same y as the basic parabola, x has to be h bigger, which shifts everything right.',
 life:'A company’s profit P = −5(x − 40)² + 2000 peaks at $2000 when it charges $40.',
 trap:'y = (x + 3)² has its vertex at x = −3, not +3. The sign inside is the opposite of the shift.'},
{r:'Factored (intercept) form', f:'y = a(x − r)(x − s)   x-intercepts r and s',
 ex:['y = 2(x − 1)(x − 3) crosses the x-axis at 1 and 3','Vertex is halfway: x = (1 + 3)/2 = 2'],
 why:'If x = r, the factor (x − r) is 0, so the product is 0 (zero product property). The parabola is symmetric, so its vertex sits exactly midway between the two roots.',
 life:'A ball launched from the ground at t = 0 that lands at t = 4: h = −16t(t − 4). Its highest point comes at t = 2.'}
]},
{h:'Solving ax² + bx + c = 0', items:[
{r:'Square root method (no x term)', f:'x² = k  →  x = ±√k',
 ex:['x² = 25 → x = ±5','(x − 3)² = 16 → x − 3 = ±4 → x = 7 or −1'],
 why:'Both √k and −√k square to k, so both are solutions. The ± is easy to forget.',
 life:'A square photo with area 64 sq in: side = 8 (the negative solution makes no physical sense here).'},
{r:'Completing the square', f:'x² + bx = (x + b/2)² − (b/2)²',
 ex:['x² + 6x + 5 = 0 → (x + 3)² − 9 + 5 = 0 → (x + 3)² = 4 → x = −1 or −5'],
 why:'Picture x² + 6x as tiles: an x-by-x square and a 6-by-x strip. Cut the strip in half and put one 3-by-x piece on each of two sides of the square. It’s almost a bigger square of side x + 3, but the 3-by-3 corner is missing. So x² + 6x = (x + 3)² − 9. Literally completing the square.',
 life:'It turns standard form into vertex form, and it’s how the quadratic formula is derived.'},
{r:'The quadratic formula', f:'x = (−b ± √(b² − 4ac)) / (2a)',
 ex:['2x² + 3x − 2 = 0: x = (−3 ± √(9 + 16))/4 = (−3 ± 5)/4 → x = 1/2 or −2','x² − 2x − 1 = 0: x = (2 ± √8)/2 = 1 ± √2'],
 why:'It’s completing the square done once, with letters, so you never have to do it again.\nax² + bx + c = 0 → divide by a: x² + (b/a)x = −c/a → add (b/2a)²: (x + b/2a)² = (b² − 4ac)/(4a²) → square root: x + b/2a = ±√(b² − 4ac)/(2a) → subtract b/2a.\n\nIt always works, even when factoring is impossible.',
 life:'Finding when a projectile hits the ground, or the break-even price in a profit model.'},
{r:'The discriminant tells you how many solutions', f:'D = b² − 4ac:  D > 0 two real,  D = 0 one,  D < 0 none (real)',
 ex:['x² − 4x + 4: D = 16 − 16 = 0 → one root, x = 2','x² + x + 1: D = 1 − 4 = −3 → no real roots'],
 why:'D is the thing under the square root in the formula. Positive gives ± two different values; zero makes ± add nothing, leaving one value; negative has no real square root. Geometrically: the parabola crosses the x-axis twice, touches it once, or misses it.',
 life:'Will a ball thrown at 20 m/s reach a 25 m ledge? Check the discriminant of −4.9t² + 20t − 25 = 0: 400 − 490 < 0, so no.'},
{r:'Vertex x-coordinate', f:'x = −b / (2a)',
 ex:['y = 2x² − 8x + 6: x = 8/4 = 2, y = 8 − 16 + 6 = −2 → vertex (2, −2)'],
 why:'The two roots from the formula are −b/(2a) ± (something), so they’re placed symmetrically around −b/(2a). The vertex is on the axis of symmetry, so it’s at −b/(2a), even when there are no real roots.',
 life:'Maximum area: a farmer with 100 m of fence makes a rectangle with area A = x(50 − x) = −x² + 50x. Max at x = 25, a square.'}
]}
]});

registerSheet({
id:'lines', sub:'Algebra',
title:'Lines, Slope & Graphing',
blurb:'Slope as a rate, the three equations of a line, parallel and perpendicular, and why the distance formula is Pythagoras.',
intro:'A line is the graph of something changing at a constant rate. Slope is that rate. Once you see slope as "change in y per one unit of x," every formula on this sheet reads like a sentence.',
sections:[
{h:'Slope', items:[
{r:'Slope is rise over run', f:'m = (y₂ − y₁)/(x₂ − x₁)',
 ex:['Through (1, 2) and (4, 11): m = 9/3 = 3','Through (0, 5) and (2, 1): m = −4/2 = −2'],
 why:'Slope measures how much y changes for each one-step change in x. Divide the total change in y by the total change in x and you get the change per step. On a straight line this ratio is the same between any two points; that’s what makes it straight.',
 life:'A road that climbs 6 m over 100 m has slope 0.06, a "6% grade" on the sign.',
 trap:'Keep the order consistent: if y₂ is on top first, x₂ goes first on the bottom.'},
{r:'Reading the sign and size', f:'m > 0 rises, m < 0 falls, m = 0 flat, vertical = undefined',
 ex:['y = 5 is horizontal (m = 0)','x = 3 is vertical (run = 0, can’t divide)'],
 why:'A horizontal line has rise 0, so 0/run = 0. A vertical line has run 0, and dividing by zero is undefined: it changes y without any change in x, so "change per unit of x" is meaningless.',
 life:'Flat ground has slope 0; a cliff face is undefined.'}
]},
{h:'Equations of a line', items:[
{r:'Slope-intercept form', f:'y = mx + b',
 ex:['y = 2x + 3: starts at 3, goes up 2 for every 1 across','A plumber: $75 call-out + $50/hour → C = 50h + 75'],
 why:'b is where you start (the value of y when x = 0, the y-intercept). Each step of x adds m more. After x steps you’ve added m, x times: mx. So y = (start) + (rate × steps).',
 life:'A phone plan of $20/month plus $10 per GB: cost = 10g + 20.'},
{r:'Point-slope form', f:'y − y₁ = m(x − x₁)',
 ex:['Slope 3 through (2, 5): y − 5 = 3(x − 2) → y = 3x − 1'],
 why:'It’s the slope formula with one point left general. For any point (x, y) on the line, the slope from (x₁, y₁) to it must equal m: (y − y₁)/(x − x₁) = m. Multiply both sides by (x − x₁) and there it is.',
 life:'"At 2 hours we’d driven 120 miles, going 60 mph": d − 120 = 60(t − 2).'},
{r:'Standard form', f:'Ax + By = C',
 ex:['3x + 2y = 12: intercepts (4, 0) and (0, 6)'],
 why:'Setting x = 0 or y = 0 kills one term, so the intercepts pop out instantly. It also handles vertical lines (B = 0), which y = mx + b cannot.',
 life:'Budget lines: pizzas at $3 and drinks at $2 with $12 to spend: 3p + 2d = 12.'},
{r:'Parallel lines have equal slopes', f:'m₁ = m₂',
 ex:['y = 2x + 1 and y = 2x − 4 never meet'],
 why:'Same slope means they climb at the same rate, so the vertical gap between them never changes. They never close in and never cross.',
 life:'Two cars at the same speed, one starting 10 miles ahead, stay 10 miles apart.'},
{r:'Perpendicular lines have negative reciprocal slopes', f:'m₁ × m₂ = −1   (m₂ = −1/m₁)',
 ex:['Slope 2 ⟂ slope −1/2','Slope −3/4 ⟂ slope 4/3'],
 why:'Rotate a slope triangle 90°. Run 1, rise m becomes run m, rise −1 (the horizontal and vertical legs swap and one changes direction). The new slope is −1/m. The swap gives the reciprocal; the turn gives the minus.',
 life:'Laying out a square corner for a deck or a wall.'}
]},
{h:'Distance and midpoint', items:[
{r:'Distance formula is the Pythagorean theorem', f:'d = √((x₂ − x₁)² + (y₂ − y₁)²)',
 ex:['(1, 2) to (4, 6): √(9 + 16) = 5'],
 why:'Draw the horizontal and vertical legs between the two points: a right triangle with legs |x₂ − x₁| and |y₂ − y₁|. The straight-line distance is the hypotenuse, so a² + b² = c². Squaring removes any negative signs, so the order of the points doesn’t matter.',
 life:'A phone’s GPS computing straight-line distance on a city grid map.'},
{r:'Midpoint is the average', f:'M = ((x₁ + x₂)/2, (y₁ + y₂)/2)',
 ex:['Midpoint of (2, 3) and (8, 11) = (5, 7)'],
 why:'Halfway between two numbers is their average, and you can treat the x and y directions separately because they don’t affect each other.',
 life:'Meeting a friend halfway between your two locations.'}
]}
]});
