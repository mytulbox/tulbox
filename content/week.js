/* EDIT HERE: the setups people can choose between.
   With one setup the toggle is hidden. To bring the toggle back, add a second entry, e.g.
   floor: {label:'Bare floor', kit:'Dumbbells, a band, a pull-up bar, a floor'} */
var TIERS = {
  garage: {label:'Garage', kit:'Dumbbells, kettlebells, barbell, a pull-up bar, a floor'}
};
/* EDIT HERE: this week's workouts.
   Each day has either:
   - floor:[...] and garage:[...]  (a different list for each setup), or
   - moves:[...]                   (one list shared by both setups)
   Each move is ['Exercise', 'Instructions', 'Sets x Reps'].
   Spell check before committing. */
var WEEK_LABEL = 'Week 1 · Jan 4-10';
var WEEK = [
  {day:'Mon', name:'Push Day', focus:'Upper push', mins:40,
   note:'Start with the primer circuit, then press heavy, then finish on the rings.',
   moves:[
    ['Primer: Bird dogs','Primer circuit. Complete all four moves, 5 rounds.','15 reps'],
    ['Primer: Hand release push-up','Chest to the floor, hands off, then press.','15 reps'],
    ['Primer: Overhead arm claps','Primer circuit.','15 reps'],
    ['Primer: Bend and reach','Primer circuit.','15 reps'],
    ['Barbell push press','Primary lift. Drive with the legs, finish overhead.','3 × 8'],
    ['Barbell bench press','Primary lift. Controlled lowering.','3 × 8'],
    ['Ring push-up','Auxiliary.','3 × 15'],
    ['Ring skull crusher','Auxiliary.','3 × 15']]},
  {day:'Tue', name:'Pull Day', focus:'Pull', mins:40,
   note:'Open up the spine, then pull heavy and finish with upper back and grip work.',
   moves:[
    ['Primer: Spine openers','Primer circuit. Complete all four moves, 5 rounds.','15 reps'],
    ['Primer: PVC pass through','Primer circuit.','15 reps'],
    ['Primer: PVC high pull','Primer circuit.','15 reps'],
    ['Primer: Swimmers','Primer circuit.','15 reps'],
    ['Dead hang pull-ups','Primary lift. Start from a full hang each rep.','3 × 8'],
    ['Barbell rows','Primary lift. Flat back.','3 × 8'],
    ['Face pulls','Auxiliary.','3 × 20'],
    ['Farmer carry shrugs','Auxiliary. Hold heavy, shrug and squeeze.','3 × 20']]},
  {day:'Wed', name:'Recovery', focus:'Recover', mins:30,
   note:'Move easy, open up the hips, and let the body recover.',
   moves:[
    ['Primer: Bird dogs','Primer circuit. Complete all four moves, 3 rounds.','10 reps'],
    ['Primer: 90-90 hip rotation','Primer circuit.','10 reps'],
    ['Primer: Butterfly stretch','Primer circuit.','10 reps'],
    ['Primer: Pikes','Primer circuit.','10 reps'],
    ['Ab roller','Primary movement. Stay long and controlled.','3 × 20'],
    ['Alternating lat stretch','Primary movement.','10 reps'],
    ['Military extend and flex','Auxiliary.','5 × 5'],
    ['Foam roller','Slow passes. Pause on tight spots.','At your pace']]},
  {day:'Thu', name:'Leg Day', focus:'Legs', mins:40,
   note:'Warm up the hips and legs, then squat and lunge, then finish with single-leg work.',
   moves:[
    ['Primer: PVC squats','Primer circuit. Complete all four moves, 5 rounds.','10 reps'],
    ['Primer: Walking lunges','Primer circuit.','20 reps'],
    ['Primer: Half jacks','Primer circuit.','20 reps'],
    ['Primer: Mountain climbers','Primer circuit.','20 reps'],
    ['Barbell squats','Primary lift.','3 × 8'],
    ['Barbell lunges','Primary lift.','3 × 8'],
    ['Alternating lateral squats','Auxiliary.','3 × 10'],
    ['Jumping Bulgarians','Auxiliary. Explosive on the way up.','3 × 8']]},
  {day:'Fri', name:'Full Body', focus:'Full body', mins:40,
   note:'Core primer, a five-round conditioning circuit, and 100-rep arm finishers.',
   moves:[
    ['Primer: Butterfly sit-ups','Primer circuit. Complete all four moves, 5 rounds.','20 reps'],
    ['Primer: 90-90 hip rotations','Primer circuit.','20 reps'],
    ['Primer: Scissor kicks','Primer circuit.','20 reps'],
    ['Primer: Swimmers','Primer circuit.','10 reps'],
    ['Primary: Jump rope','5 rounds. Complete all four moves each round.','1 min'],
    ['Primary: Kettlebell swings','5 rounds.','25 reps'],
    ['Primary: Alternating kettlebell halos','5 rounds.','20 reps'],
    ['Primary: Incline mountain climbers','5 rounds.','20 reps'],
    ['Hammer curls','Auxiliary. Break it up however you need to.','100 total reps'],
    ['Skull crushers','Auxiliary. Break it up however you need to.','100 total reps']]}
];
