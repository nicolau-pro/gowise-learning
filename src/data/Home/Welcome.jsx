import Persons from 'data/Persons';
import ContactData from 'data/Contact';

const data = {
  strip: '/media/hero-strip.jpg',
  background: false,
  theme: 'primary',
  preh1: 'Welcome to GoWise Learning: The specialist',
  h1: '1:1 SEND & SEMH Tuition Service',
  preh1Mobile: 'Welcome to',
  h1Mobile: 'The specialist 1:1 SEND & SEMH Tuition Service you can trust',
  subtitle: 'Where every child is seen, heard and supported.',
  subtitleHideMobile: true,
  h3: `<img class="hero-small-image desktop-hidden" src="/media/learning-support-interaction.webp" alt="Teacher providing one-on-one learning support to a young girl with Down syndrome using educational wooden toys at a table." />GoWise Learning is an independent SEND tuition service providing specialist one-to-one tuition for children and young people. We support learners with a range of needs, including autism, ADHD, developmental delays, anxiety and difficulties attending school. We also support learners with an Education, Health and Care Plan (EHCP).
We take time to understand what each learner is working towards, how they communicate and process information and what helps them feel comfortable and ready to learn. This guides how we teach and how we adapt each session.
Sessions are delivered by tutors with SEND experience. Where helpful, we work alongside families, schools, local authorities and SEND professionals to build on approaches that already work for the learner.


`,
  buttons: [
    {
      link: ContactData.Calendy.link,
      openInNewTab: true,
      theme: 'secondary',
      text: ContactData.Calendy.button.long,
      textMobile: ContactData.Calendy.button.shorter,
    },
    {
      link: ContactData.Phone.link,
      theme: 'primary',
      text: `...or call ${ContactData.Phone.short}`,
    },
  ],

  subtext: ContactData.Calendy.subtext,

  person: {
    ...Persons.AnamariaBlanaru,
    quote:
      'We collaborate with parents, local authorities, schools and professionals to help every child thrive academically, socially and emotionally.',
  },
};

export default data;
