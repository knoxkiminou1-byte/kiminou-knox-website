export function BioIntroduction() {
  return (
    <p data-testid="about-intro">
      I was born in Hayward and raised in East Palo Alto. I write poetry and fiction, and much of my work deals with faith, family and the experiences of Black boys growing into men.
    </p>
  );
}

export function BioBody() {
  return (
    <div className="space-y-6">
      <p data-testid="about-literary-philosophy">I write about people who are still trying to understand themselves. Faith, family and love often find their way into those stories.</p>
      <p data-testid="about-books">
        I write poetry, fiction and children's books. <em>The Spirit of Solomon</em>, <em>Poems from a Black Boy</em>, <em>Boys Raised in Silence</em> and <em>Why Did You Ghost Me?</em> are some of them, and my cousin Matsoua Malonga and I have written children's books together. In 2026 I published <em>7.16.74: An Ode to Rashida</em>, a collection for my mother.
      </p>
      <p data-testid="about-work">
        I work with Artists and Athletes for Change. KimYaps is where I explore literature, psychology, philosophy and faith.
      </p>
      <p data-testid="about-stats">
        I studied at Ygnacio Valley High School, Cristo Rey De La Salle and Bishop O'Dowd, and I played basketball and football while I kept writing. In February 2025, the Miles Hall Foundation's Breaking Barriers Youth Summit recognized my essay on Black brotherhood.
      </p>
      <section aria-labelledby="bio-family-heading" className="space-y-6 pt-6" data-testid="about-family">
        <h2 id="bio-family-heading" className="font-serif text-3xl font-bold leading-tight md:text-4xl">Where I come from</h2>
        <p>I come from people who gave their lives to teaching, art, healing and service.</p>
        <p>My mother, RaShida Knox, sings. She also builds businesses and stands up for her community, and she pours herself into young people.</p>
        <p>My grandfather, Ronald Knox, went to UC Berkeley on a football scholarship and graduated in psychology. He rose to Senior Vice President of Diversity Policy and Strategy at Kaiser Permanente, and he served as its Chief Diversity Officer. He fought for fair hiring and for healthcare that respects the people it serves. The Bancroft Library at Berkeley holds his oral history.</p>
        <p>My grandmother, Dr. Faye McNair-Knox, earned four degrees at Stanford and served there as an assistant dean. She researched African and African American languages, and she became a Fulbright Senior Scholar in Nigeria. Then she came home and led One East Palo Alto, where she built job and education opportunities for young people. Stanford inducted her into its Multicultural Alumni Hall of Fame in 2001.</p>
        <p>Art runs through my family too. My aunt Halili Knox is an actress, an international jazz vocalist and an Emmy-nominated television host, with a stage credit at Lincoln Center Theater. My aunt Muisi-kongo Malonga, a Dance/USA Artist Fellow, directs Fua Dia Congo, the company her father started. He was the Congolese master dancer and choreographer Malonga Casquelourd, and Oakland named the Malonga Casquelourd Center for the Arts for him.</p>
        <p>My great-aunt, Reverend Teirrah McNair, writes, acts, preaches and performs. She toured the world and understudied Whoopi Goldberg. My great-uncle Joseph DeWitt McNair was a poet, a journalist and a professor at Miami Dade College, and a memorial scholarship there still carries his name. His daughter, Terra Deva, became an internationally recognized singer and recording artist. She appeared on Disney's <em>The Mickey Mouse Club</em> and later lent her voice to the video game <em>The Witness</em>. My great-aunt Estella Mavis Knox served three terms on the Ravenswood school board, and the United States Congressional Record honors her work for education and child welfare.</p>
        <p>Before all of them stood my great-grandfather, Reverend Elisha Bonaparte McNair, a United States Army chaplain. In 1949, a record of his humanitarian service in postwar Germany was published.</p>
      </section>
      <p data-testid="about-closing" className="pt-4 font-medium">
        Thanks for taking the time to learn a little about me.
      </p>
    </div>
  );
}
