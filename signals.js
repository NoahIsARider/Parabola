'use strict'
const rooms=['THE BREAKFAST ROOM','DEAD LETTER OFFICE','STUDIO B','PLATFORM ZERO']
const opening=[
 ['Person to person','The telephone rings in the pocket of a coat you gave your brother nine years ago. It is a very good fit.\n\n“Which of you is this?” says the operator.\n\nBehind her a man is teaching a roomful of men to pronounce the word voluntary on the same beat.'],
 ['Second sitting','Somebody has taken the photograph again. This time the shorter boy has a wet cuff.\n\nThere was a lawn sprinkler, you remember, a fantastically expensive little brass contraption that could describe every part of a circle except the part where your father stood.\n\nOn the back, in his hand, the price of water.'],
 ['Long distance','“It was a local call when I placed it.”\n\nThe operator agrees. In the interval the exchange has gone on wheels, the county line has moved six miles east, and interest has accrued on the quarter you put in the slot.\n\nWhich quarter? You have been holding it under your tongue.']
]
// Neither the order of accession nor the order on the dial is chronological.
const records=[
 ['The other end of May','MUNICIPAL DIRECTORY  /  1958','Under VALE, Arthur and VALE, Lewis, the printer has set the same little pointing hand. Follow the fingers across the gutter and the two boys arrive at a display ad for lawn furniture.\n\nMother used to leave the directory open there when she went out. Once I lifted it. Underneath, in a ring of cold tea, a third hand pointed down.'],
 ['Allowance for drift','PAY WINDOW  /  FRIDAY','Half a cent a mile for the distance between where a thing fell and where it ought to have fallen. In his first week Lew earned enough to buy us both bicycles.\n\nI asked him, many years later, how he had managed to ride home on two. He gave me that careful look you give a shaving mirror when the blood has appeared some distance from the cut.'],
 ['Height requirement','MIDWAY  /  LOST PROPERTY','The man at the wheel let the little fellow through on his brother’s shoulders. At the top, a photographer took the usual picture. At the bottom they were charged for two enlargements.\n\nOne showed a lawn in May. The other, which cost a dime more, showed the same lawn in May a little later, when the shadow had reached the house.'],
 ['Minutes, in duplicate','SPECIAL SESSION  /  10:41','GENERAL  How long have we got?\nCLERK  The full eleven minutes, sir.\nGENERAL  How many have we used?\nCLERK  Those come out of the other eleven.\n\nMotion to provide each town with a second eleven minutes carried unanimously. The chairman’s watch was sent downstairs to have the extra figures put on.'],
 ['A little English','RANGE NOTES  /  NO DATE','Art could put a little English on a ball and have it come back to him off a perfectly flat wall at an angle that made the other boys swear.\n\nThey kept him after school to demonstrate. In June the wall went to Nevada by rail. The boys spent the summer playing against the pale rectangle of grass it had kept from the sun.'],
 ['The margin of error','CENSUS  /  FINAL PROOF','There are eleven votes in the margin. I can almost make out the names under the gum.\n\nA girl in green sleeves lays a steel rule along the column and trims the page to fit the annual report. For a moment, before the strip curls up, the eleven of us live on a very narrow street with everybody on the same side.'],
 ['Party line','KITCHEN  /  10:52','We shared a line with a woman who bred canaries for the mines. She knew which boy was calling by how long he waited after she said hello.\n\n“Arthur always gave me time to get the kettle off.”\n\nThis morning she picked up to find the water cold and a thin, beautifully sustained whistle coming from the empty cage.'],
 ['Return postage','SORTING FLOOR  /  1956','Dear Art,\nI got the helmets. Mine fits. You say you can hear the ocean in yours. I hear a fellow walking around upstairs in his socks. Sometimes he stops to take a leak. It takes him most of Wednesday.\n\nLove, Lew\n\nEnclosed, one receipt for two helmets, to be manufactured in the spring of 1961.'],
 ['Laugh track, take 6','STUDIO B  /  LEADER TAPE','At half speed the applause resolves into a number of small hard things falling on a roof. At quarter speed somebody says, quite distinctly, “Get your brother in.”\n\nThe engineer has pencilled a breath mark before brother. The union requires a second voice to be paid from the point at which it first draws breath.'],
 ['The milk train','RAILWAY CLAIM  /  10:40','A porter remembers two boys boarding the milk train. He remembers because one tipped him a quarter, the other asked for it back, and neither could be persuaded to let go.\n\nHe still has the coin. On warm days it leaves a small brown circle in the breast pocket of his shirt, directly over the wrong lung.'],
 ['The subscriber','CROSS TALK  /  01 + 07','On the coast they bill you for the length of the conversation. Inland you pay for the silence at either end.\n\nA Mr. Vale has been buying up the silence, in small lots, under the names of his sons. In a good year, says the broker, you can stand in his backyard and hear the tide go out in Utah.'],
 ['A service entrance','CROSS TALK  /  02 + 08','On Wednesday a man in his socks came down the back stairs with two bicycles. He was careful to keep the pedals from striking the banister.\n\nAll afternoon the dog lay with his muzzle in the little patch of sun at the foot of the stairs, wagging his tail at intervals of eleven minutes. We had the dog put down in April.'],
 ['Family rate','CROSS TALK  /  03 + 09','For an extra dime the management will keep your laugh on file against the day you cannot attend in person.\n\nThe boys signed on alternate lines. A splice runs down the middle of the photograph. Tilt it toward the window. For a second you can see the photographer, waist deep in the lawn, winding a crank.'],
 ['The other eleven','CROSS TALK  /  04 + 10','The train is due at 10:40. At 10:41 the committee votes to send it. There is an excellent view of the platform from the committee room, except during the eleven minutes the train is standing there.\n\nDuring those minutes the windows give onto a kitchen. A boy at the table has been trying to get our attention with a spoon.'],
 ['Under the tongue','REVERSE SIDE  /  ALL FOUR SPLICES','The dentist says to spit. Out comes a quarter, a tooth, a perfectly dry match, a little folded timetable for the line that used to run between our house and the house in the picture.\n\nHe leans over the basin. “Now which one of you gave me this?”\n\nHis thumb is on the date. I can see the pale square on his wrist where the watch has been.']
]
const endings=[
 ['Dead air','At noon you put the receiver down. A small brass arm drops at the exchange. In the room below, eleven women who have been waiting for the signal begin addressing the envelopes.\n\nBy supper the first of them is back. It has your handwriting, your brother’s stamp and, where the town should be, a neat round hole just large enough to look through.'],
 ['Standard time','You give them the time. All over town people obediently turn their watches back eleven minutes. On the milk train a porter gets up and goes through the car collecting the fares again.\n\nThis time one of the boys pays. The other walks back along the track, stopping every few yards to listen for something in the gravel.'],
 ['Collect','You reverse the charges. The operator puts you through to a house in the photograph.\n\nFor the better part of a minute you listen to a boy trying to whistle with two fingers. You remember teaching him. You remember standing there with his large, impatient fingers in your mouth.\n\nSome distance up the line a man says, “That’ll do for both parts.”']
]
const policies=[
 ['Double Indemnity','One more heart at every checkpoint.'],
 ['Return to Sender','Reflected rounds deal double boss damage.'],
 ['Third Floor','Take a second jump in midair.'],
 ['Express Delivery','Dashes cut through guards and hurt cores.'],
 ['Local Exchange','Launch from targets up to 310 feet away.'],
 ['Paid Leave','Twice the grace time after a hit.'],
 ['Rapid Transit','Dash cooldown drops to half a second.'],
 ['Hazard Pay','Recover a heart every fifth hit in a combo.'],
 ['Long Distance','Wider punches and bullet reflections.'],
 ['Mutual Aid','Launch blasts knock out nearby guards.'],
 ['Heavy Industry','Double melee damage against guards and cores.'],
 ['Late Edition','Hostile rounds travel 25% slower.']
]
const works=[
 ['Spare lining',3,'One extra heart, starting next run.'],
 ['Carbon paper',4,'One extra retry per run, starting next run.'],
 ['Wire recorder',2,'Splice paired files and tune the third ending.'],
 ['Sunday supplement',3,'Redraw one policy offer per run.']
]
const levels=['MATINEE','PRIME TIME','GRAVEYARD']
const conditions=['Clear channel','Crosswind','Double feature','Fast-forward']

const echoes=[
 ['The kettle','She says she never owned a bird. The whistling was the boy at the door, wet to the knees, keeping his thumb on the bell so the brass button wouldn’t fly off.'],
 ['The postman','The envelope arrived empty, apart from two small depressions in the paper where a boy might have rested his elbows for a very long time.'],
 ['Room tone','They tried to sell the silence between takes to the electric company. On examination it was found to contain a faint but commercially significant amount of applause.'],
 ['Left luggage','The porter has retired to the coast. Twice a day he takes the coin out of his pocket, stands on the beach and waits for the little wet hand to come up out of the sand.']
]
const instructions=[
 ['No forwarding address','Leave every guard alive.'],
 ['Postage due','Return three enemy rounds.'],
 ['Frequent flyer','Launch three times with L.'],
 ['Safety first','Reach the exit without losing a heart.'],
 ['Air mail','Launch four times on the way up.'],
 ['Last collection','Return two enemy rounds.']
]


const airwaves=[
 ['WVALE    /    Two boys have been found. Would their owner please come forward.','MOTHER    /    If you see your brother, ask him which one I sent out.'],
 ['PERSONNEL    /    Boys on the night shift will be paid in daylight.','LEW    /    Hold it to your ear. That little cough is the foreman.'],
 ['MIDWAY    /    Last call for the first ride of the day.','ART    /    See the fellow down there waving? Keep both hands where I can see them.'],
 ['CHAIR    /    Shall we take a minute of silence?','CLERK    /    I have a minute here from last April, if that would suit.'],
 ['RANGE    /    Ten. Nine. Eight. Seven. Six. Five. Four. Three. Two.','RANGE    /    We have a gentleman on the line who disputes the two.'],
 ['OPERATOR    /    Will the party breathing on the line please identify the tune?','OPERATOR    /    I have your brother, sir. Do you still have mine?']
]

