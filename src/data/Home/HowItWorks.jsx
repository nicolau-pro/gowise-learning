import Paths from 'paths';
import Media from 'media';
import ContactData from 'data/Contact';

const data = [
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.teacherHelpingChildLearning,
    title: 'Step 1:<br/>Free Consultation',
    paragraphs: [
      "Book a free 30-minute consultation to discuss your child's strengths, interests, learning needs and educational goals.",
      "Following the consultation, we'll discuss the next steps.",
    ],
    cta: {
      link: ContactData.Calendy.link,
      openInNewTab: true,
      theme: 'secondary',
      text: ContactData.Calendy.button.short,
      subtext: ContactData.Calendy.subtext,
    },
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.tutorAndChildOnlineLearning,
    title: 'Step 2:<br/>Tutor Matching & Planning',
    paragraphs: [
      "We'll prepare your child's Individual Learning Plan (ILP) and carefully select a tutor whose experience, expertise and teaching approach align with your child's individual needs.",
      "We'll share the proposed tutor match and confirm the tuition arrangements before you proceed.",
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.creativeLearningWithTutorAndChild,
    title: 'Step 3:<br/>Paid Trial Session',
    subtitle: 'We recommend starting with a trial session.',
    paragraphs: [
      'We recommend starting with a paid trial session, giving your child and their tutor an opportunity to get to know each other and explore how the teaching approach feels.',
      "Following the session, we'll discuss your feedback and agree on the next steps.",
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.woodenCountingToys,
    title: 'Step 4: Ongoing tuition',
    subtitle:
      "If you choose to continue, we'll agree on a regular tuition schedule and a suitable tuition package.",
    paragraphs: [
      'Regular tuition is typically arranged in prepaid blocks of four sessions.',
      "Through regular session feedback, written progress reports and ongoing review of individual learning goals, we'll keep you informed and involved in your child's learning journey.",
    ],
  },
];

export default data;
