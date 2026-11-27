import Paths from 'paths';
import Media from 'media';

const data = [
  {
    theme: 'primary',
    contentSide: 'left',
    image: Media.learningTogetherSupportSession,
    title: "Where expertise meets empathy to bring out every child's best.",
    paragraphs: [
      "Your child's individual learning plan (ILP) guides how we choose their tutor. It brings together what you've shared with us about your child's strengths, interests, learning goals and the support they need.",
      'We use the plan alongside our tutor profiles to find someone whose qualifications, experience supporting children and young people with SEND, and approach to teaching suit your child. We also consider the personal qualities that will help your child feel comfortable and ready to learn.',
    ],
    cta: {
      link: Paths.FORMS.Tutors,
      openInNewTab: true,
      theme: 'secondary',
      text: 'Apply to JOIN OUR TEAM',
    },
  },
  {
    theme: 'secondary',
    contentSide: 'right',
    image: Media.learningSupportInteraction,
    title: 'Two children with the same diagnosis can experience learning very differently',
    paragraphs: [
      'We provide specialist 1:1 tuition for children and young people aged 0 to 25. We support learners with a range of needs, including autism, ADHD, anxiety and difficulties with communication, learning or sensory processing.',
      "Two children with the same diagnosis can experience learning very differently. One might need more time to process a question before answering. Another might feel more settled when they know what's coming next, or understand a new idea more easily by seeing an example and trying it out in a hands-on activity.",
      'We work with you to understand how your child takes in and makes sense of information, what can get in the way of learning and what helps them feel settled and ready to engage. This helps us adjust the pace, activities and structure of each session so your child can build confidence and make progress towards their own learning goals.',
    ],
  },
  {
    theme: 'secondary',
    contentSide: 'left',
    image: Media.happyFamilyPlayingOutdoors,
    subtitle: 'At GoWise Learning, our work is built on connection, trust and compassion.',
    paragraphs: [
      'We believe every child deserves to be understood, supported and celebrated for who they are. Our tutors take time to build meaningful relationships, creating safe, positive learning environments where children can truly thrive.',
      'Our families often tell us how much their children look forward to sessions, because at GoWise Learning, learning feels positive and full of encouragement.Every family we work with reminds us why we love what we do - helping children grow in confidence, connection and joy.',
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.thoughtfulStudentInClassroom,
    title: 'Progress with Social Skills and School Integration',
    subtitle:
      'I never imagined we would see such positive changes in such a short time  (7 months)',
    paragraphs: [
      'When we started my son struggled with routines, expectations and understanding how to connect with others. School was overwhelming and he had very limited communication.',
      "Now he's able to take part in school activities, understands what's expected of him, follows routines and even says a few words to express himself. He's eating a much wider variety of foods after being gradually introduced to new textures and tastes. He even takes part in cooking activities, which has helped him feel more confident and curious about trying new things.",
    ],
  },
  {
    theme: 'tertiary',
    contentSide: 'left',
    image: Media.tutorHelpingChildOnComputer,
    title: 'Exceptional Individualised Tutoring and Communication',
    paragraphs: [
      "From the very beginning, the communication was clear, honest and consistent.I always knew exactly how my son was progressing each week. For the first time, I felt truly involved in his learning journey and could see how much care and thought went into every session.The lessons were tailored perfectly to my son's needs, concentration and interests, which made such a difference.",
      "He was genuinely engaged and started to enjoy learning again. My son's confidence has flourished through his sessions, while his EHCP goals have been met ahead of schedule.The final report reflected just how much he had achieved and even helped him secure a school place. This is something we had been working toward for a long time.",
    ],
  },
  {
    theme: 'primary',
    contentSide: 'right',
    image: Media.teacherHelpingChildPainting,
    title: 'Overcoming Anxiety and Enjoying Learning',
    paragraphs: [
      'I am beyond happy with the progress my son has made through his one-to-one sessions. At first, he was extremely anxious, finding it hard to cope with new people and environments. But right from the start, everything was handled with so much patience, care and understanding. Before sessions began, we received a personalised social story that explained who his tutor was, what would happen and what to expect during the lessons. We went through it several times together and it made such a difference.When he finally met his tutor, he was calm, smiling and instantly comfortable.',
      "Now he absolutely loves his individualised tutoring sessions. He's starting to make marks with gentle hand-over-hand support, enjoys cooking and sensory activities and looks forward to every lesson. Communication is excellent. I always know how he's progressing and what new goals he's working on.One of the sweetest things is hearing him hum the songs his tutor sings during lessons. His eyes light up with excitement.",
    ],
  },
  {
    theme: 'tertiary',
    contentSide: 'left',
    image: Media.girlRaisingHandInClass,
    title: 'Improved Concentration and Engagement',
    paragraphs: [
      "My daughter used to have such a short attention span and struggled with following routines or doing any activity. Now she gets excited to see what's planned each day and loves helping get the activities ready. She enjoys exploring them one by one while the tutor explains everything.",
      "Her concentration has improved so much! She can focus on an activity for 10-40 minutes depending on her interest. She's also much better at listening, cooperating and joining in.",
    ],
  },
];

export default data;
