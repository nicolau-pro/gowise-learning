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
      "Book a free 30-minute consultation to tell us about your child's strengths, interests and support needs, and what you'd like them to gain from specialist one-to-one tuition.",
      'Our <strong>standard rate is £95 per hour</strong>. At this rate, the <strong>total to get started is £130</strong>, which covers the one-off £35 matching and setup fee and a one-hour trial session. Ongoing tuition costs <strong>£380 for a block of four one-hour sessions</strong>.',
      "Some assignments are quoted individually based on the specialist teaching experience needed, the session location and tutor travel. After your consultation, we'll send you a written estimate for the trial and ongoing tuition before you decide whether to begin matching.",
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
      "When you're ready for us to begin, you'll pay the £35 matching and setup fee. We'll use the information you share to prepare your child's individual learning plan (ILP) and look for a tutor whose experience and teaching approach suit the way your child learns. We'll keep you updated along the way.",
      "If we haven't found a suitable tutor within <strong>14 calendar days of receiving your payment</strong>, you can request a full refund of the £35 or stay on our waiting list while we continue looking. If you choose to wait, you can still request a refund before accepting a match.",
      "Once we've found a suitable tutor, we'll share the proposed match and your child's learning plan. We'll confirm the final hourly rate and the full cost of the trial and first block in writing. If you decide against the proposed match or final quote, you can request a full refund of the £35.",
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.creativeLearningWithTutorAndChild,
    title: 'Step 3:<br/>Paid Trial Session',
    subtitle: 'We recommend starting with a trial session.',
    paragraphs: [
      "Once you've accepted the match and final quote, we'll arrange a trial session. The trial is paid in full before it takes place. It gives your child and their tutor a chance to get to know each other and helps you see how the approach feels for your child.",
      "We'll get in touch afterwards to hear your feedback and answer any questions. If you decide against ongoing tuition, we'll refund the £35 matching and setup fee in full. You'll pay only for the trial session your child attended.",
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.woodenCountingToys,
    title: 'Step 4: Ongoing tuition',
    subtitle:
      "If you choose to continue, we'll help you select the tutoring package that best suits your child and your family.",
    paragraphs: [
      "If you decide to continue, we'll agree to a regular tuition slot and invoice you for your first block of four sessions. Each block is paid in advance.",
      "Alongside regular session updates, you'll receive a written monthly progress report covering your child's learning goals, achievements, engagement, approaches that have helped and next steps. It will highlight where they're becoming more independent and where they still need support.",
      "This helps you follow your child's progress and understand what supports their learning. You're welcome to share the report with their school or other professionals involved.",
    ],
  },
];

export default data;
