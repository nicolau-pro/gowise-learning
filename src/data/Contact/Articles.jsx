import Paths from 'paths';
import ContactData from 'data/Contact';
import Media from 'media';

const data = [
  {
    theme: 'primary',
    contentSide: 'left',
    image: Media.tutorTeachingDaughterAtHomeLearning,
    title: 'For Parents',
    subtitle: 'Empowering Every Child to Learn and Thrive',
    paragraphs: [
      "Tell us about your child and we'll create an individual learning plan based on their strengths, needs and goals. We'll then match your child with a tutor who fits their learning needs",
    ],
    cta: {
      link: ContactData.Calendy.link,
      openInNewTab: true,
      theme: 'primary',
      text: ContactData.Calendy.button.short,
      subtext: ContactData.Calendy.subtext,
    },
  },
  {
    theme: 'secondary',
    contentSide: 'left',
    image: Media.teacherExplainingScienceToStudents,
    title: 'For Tutors',
    subtitle: 'Join a Vision That Makes a Difference',
    paragraphs: [
      "At GoWise Learning, we're building a team of passionate educators who share our vision for inclusive, compassionate and effective education.",
      "If you believe in helping every child flourish and want to grow within a supportive and forward-thinking network, we'd love to welcome you on board.",
    ],
    cta: {
      link: Paths.FORMS.Tutors,
      openInNewTab: true,
      theme: 'secondary',
      text: 'Join Our Team',
    },
  },
  {
    theme: 'tertiary',
    contentSide: 'left',
    image: Media.teamHandsTogether,
    title: 'Schools, Local Authorities & SEND service partners',
    subtitle: 'Partnerships for SEND, SEMH & EHCP Support',
    paragraphs: [
      "If you're looking for specialist 1:1 SEND tuition, get in touch. We can talk through the learner's strengths, support needs and learning goals, including any relevant EHCP outcomes, and explore what tuition could look like for them.",
    ],
    cta: {
      link: Paths.FORMS.Schools,
      openInNewTab: true,
      theme: 'tertiary',
      text: "Let's build brighter futures together",
    },
  },
];

export default data;
