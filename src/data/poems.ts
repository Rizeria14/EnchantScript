export interface Poem {
  id: number;
  title: string;
  content: string;
  theme?: 'eldritch' | 'love' | 'war' | 'youth';
}

export const poems: Poem[] = [
  {
    id: 1,
    title: "The Abyss That Learned to Stand",
    theme: 'eldritch',
    content: `They say he was not shaped so much as released
a fracture in reality that learned the posture of a beast.
When he entered the world, the air caved inward,
as though recognizing an authority older
than the concept of form.

His body was a cathedral of wrong geometry:
limbs bending at angles that defied memory,
joints clicking like ancient doors unlocking,
skin shifting in slow tidal motions
as if something larger inside him
was trying to surface.

Where eyes should have been,
there were only depths
hollow pits spiraling into distances
that planets would fear to orbit.
To look into them was to feel continents peel away
from the idea of safety.

His spine jutted like the exposed root
of a planet long since burned,
each vertebra etched with marks
older than language
sigils that pulsed faintly,
breathing in rhythms that did not match time.

He carried with him a gravity
that bent sound before it reached him,
silencing birds, winds, and even the memory of noise.
Not out of malice.
Nothing so human.
It was simply the consequence
of a presence incompatible with life.

Legends say he was the first creature
the void attempted to forget
and failed.
That he wandered the early cosmos
not as predator or judge,
but as observation
a witness to stars igniting,
to gods forming their brittle kingdoms,
to matter desperately learning
how to pretend it was stable.

When he moves, the ground does not shake
it recoils.
Mountains bow inward,
oceans tilt as though trying to retreat
from the inevitability of him.

He is neither god nor monster,
but the space between those definitions
where language fractures and bleeds.
The unspoken interval
between existence and the thing
that quietly questions it.

And when the final star stutters,
when creation collapses back
into the unlit womb that first disowned it,
he will still be there
head tilted slightly,
as if listening to the last silence
in order to understand
how to break it.`
  },
  {
    id: 2,
    title: "The God-Eater Who Outlived the First Universe",
    theme: 'eldritch',
    content: `There are stories whispered only by dying stars
stories of a being who was not born,
not shaped,
but exhumed
from the first failed attempt at existence.
A primordial error that refused erasure.

They say he emerged from a tear
in the fabric of the unreal,
dragging himself out on limbs
that looked borrowed from species
that never survived long enough
to be named.

His flesh was a shifting map
of discarded realities:
eyes opening and closing
where no eyelids should be,
ribcages forming, rupturing, reforming,
as if his body were searching endlessly
for a configuration
that the universe would finally accept.
None ever satisfied it.

From his back grew structures
not quite wings, not quite spines
towering, skeletal fans of bone
etched with constellations
that do not appear in any sky
that still exists.
Sometimes they vibrated,
producing a low resonance
that caused nearby matter
to forget its own density.

His mouth—when it chose to appear
split across his head vertically,
unzipping like a wound
remembering how to open.
Inside were not teeth,
but spiraling segments of obsidian plates
meant for grinding celestial bodies
into obedient darkness.

He did not hunt gods.
He found them
and that was enough.
Even deities, for all their vanity,
know when they are not apex creatures.
He swallowed pantheons as curiosities,
picked apart their halos
to examine the soft machinery inside,
chewed suns to study the texture of fusion.
Creation was simply meat
that dared to organize itself.

He moved with movements
that reality struggled to render
stuttering frames,
angles that broke perspective,
footfalls that landed half a second
before his limbs reached the ground.
Physics bent itself
into prayer or panic
depending on who was watching.

Some say he once walked
into a newborn galaxy
and the stars dimmed themselves
to avoid being perceived.
Others claim he is the reason
black holes learned to feed
trying desperately
to mimic the master
so the void might spare them.

He was not cruel.
Cruelty is a luxury of the conscious.
He was inevitability wearing a corpse.
Entropy shaped into a titan.
A question the universe could not answer
so it simply pretended not to hear.

And when the first universe collapsed,
its last sound was not an explosion
but a quiet chime
the echo of him cracking its core
to see what lay beneath.

He walked out of the ruins
untouched,
dragging the husk of a dead cosmos
behind him like a shed skin.

Now he wanders the dark between worlds,
patient, unhurried,
waiting for this universe
to grow ripe enough
to taste.`
  },
  {
    id: 3,
    title: "A Love That Grew Quietly",
    theme: 'love',
    content: `He loved her with the kind of devotion
that did not ask to be noticed.
It lived in small gestures
the way he listened when she spoke,
the way his eyes softened
whenever she entered a room,
as though a lantern had been lit
somewhere in his chest.

She loved him in return
with a gentleness
that felt centuries old,
the sort of affection
that did not rush or demand,
but unfolded like a page
meant to be read slowly.

When they walked together,
their steps found the same rhythm
without effort
a quiet testament
to how naturally two hearts
can learn each other.

He would glance at her sometimes
as though trying to memorize
every fleeting expression,
as if he feared time itself
would try to steal them away.
She'd catch him,
smile softly,
and in that moment
the whole world felt hushed
as though even the wind
did not wish to interrupt.

Their love was certainty,
not spectacle.
Not a fire that blazed,
but a hearth that endured
steady, warm,
a place one returns to
at the end of every storm.

In the evenings
she would rest beside him,
reading or dreaming or simply existing,
and he would feel a quiet fullness
just knowing she was near.
Not passion, not desire
something deeper,
something that asked for nothing
but allowed everything.

And though life carried its usual weight—
days of doubt, moments of distance
their bond never wavered.
For they had chosen each other
not in a burst of passion,
but in the stillness
where truth reveals itself.

She was his calm.
He was her home.
And their love,
in its gentle persistence,
felt like something written long before
either of them had learned to breathe
a story rediscovered,
continued by two souls
who recognized one another
the instant they met.

Not fate.
Not magic.
Just two hearts,
finally in the right place.`
  },
  {
    id: 4,
    title: "The Things We Destroy to Call Ourselves Human",
    theme: 'war',
    content: `War has never begun on a battlefield.
It begins quietly
in the small corners of the human mind
where fear grows roots
and pride learns to sharpen itself.

Before the first shot is fired,
there is a man who convinces himself
that another man is less than him.
Before the first city falls,
there is a word spoken
with just enough hate
to echo into generations.

We call it conflict,
strategy,
defense
but underneath the uniforms
and banners and speeches,
it is simply this:
humans forgetting
that other humans bleed
in the same color.

While armies march,
the land remembers.
Fields that once held harvest
now cradle broken metal.
Rivers learn the taste of ash.
Mountains listen to the cries
of those who once believed
they were immortal.

War does not choose its heroes.
It creates them from children
who never asked to hold a weapon.
It shapes them from mothers
who wait for a door that never opens,
from fathers who carry ghosts
where their sons should be.

And when the dust begins to settle,
when the noise dulls
into a silence too heavy to bear,
war leaves behind its final truth:
that victory is always temporary,
but loss is permanent.

Yet humanity
fragile, stubborn,
dangerous and beautiful
continues.

Because even in the ruins,
a hand will reach out
to lift another.
Even in despair,
a voice will whisper hope.
Even in a world that forgets itself,
someone will remember
what compassion feels like
and teach it again.

Perhaps that is our tragedy.
Perhaps that is our miracle.
That we are capable
of both breaking the world
and rebuilding it
over and over
as if searching endlessly
for the version of ourselves
that finally learns tenderness.

And maybe one day,
when history grows weary
of repeating its own wounds,
we will understand
that the greatest victory
is not surviving war
but choosing never
to create it again.`
  },
  {
    id: 5,
    title: "The Years We Grew Without Noticing",
    theme: 'youth',
    content: `Teenage life is a strange kind of halfway
too old for dreaming without consequence,
too young to understand
why everything suddenly feels
like it matters forever.

It's waking up one morning
and realizing your reflection
has started to look back at you
with questions you're not ready to answer.

It's laughing too loudly
with people you're not sure you trust,
loving too deeply
those who might forget you tomorrow,
and hiding pieces of yourself
in fears you pretend aren't there.

Some days feel electric
music too loud,
friends too close,
the world expanding faster
than your heart can hold.
You taste freedom in every breath,
like the sky might split open
just to let you through.

And then there are the quiet days
the ones where your chest feels heavy
without knowing why,
where the mirror looks unfamiliar,
where every choice feels like
a test you weren't told would count.

Teenage life is the art of pretending:
pretending you don't care,
pretending you're fearless,
pretending their opinions
don't shape you more than they should.
But it's also the art of becoming:
learning the weight of your own voice,
the comfort of people who stay,
the way small joys
can stitch your heart together
without fanfare.

It's staying up too late
because night feels safer than day.
It's wanting to grow up tomorrow
and wanting to go back to yesterday
in the same breath.

It's heartbreak
the kind that feels like the end
because you haven't lived long enough
to know it isn't.
It's hope
the fragile kind,
the reckless kind,
the kind that keeps you dreaming
even when the world feels too sharp.

Teenage life is learning
that you are not finished,
that the edges of who you are
are still soft,
still shifting,
still learning how to hold themselves steady.

And one day,
without noticing,
you realize the storms aren't as loud,
the questions aren't as cruel,
and somewhere along the way
you grew into someone
your younger self would finally recognize.

Not complete.
Not perfect.
Just becoming
and that was always enough.`
  }
];

export const backCoverText = `Enchant is a quiet book of extremes.
It holds monsters that outlived universes,
wars that never truly end,
teenage years that stretch like unanswered questions,
and a love so gentle it feels older than speech.

These poems are pages for the parts of us
that are too loud to say out loud—
the fears we dress as stories,
the tenderness we hide behind jokes,
the memories that never learned how to fade.

This is not a book about perfection.
It is a book about being human:
hungry, haunted, hopeful, and still reaching
for something softer in the dark.

Welcome to Enchant.
Read slowly.`;
