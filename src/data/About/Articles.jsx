import Persons from 'data/Persons';
import Media from 'media';

const data = [
  {
    theme: 'primary',
    contentSide: 'left',
    image: Media.anamariaBlanaru,
    title: 'A Word from Our Founder',
    paragraphs: [
      '“I founded GoWise Learning to give families access to specialist tuition shaped around how their child learns. I wanted to create a service where families feel listened to and children have time to settle, build trust and enjoy learning. For me, understanding the whole child means discovering what learning feels like for them and what we can do to help them take part. That might mean learning to recognise the gesture a child uses to show enjoyment, noticing when noise makes it hard for them to focus, or starting with a familiar activity so they feel confident enough to try something new.When we take time to understand those things, we can choose tools and adapt our teaching in ways that make sense to the child. I want each learner to feel safe, understood and celebrated for who they are and to have the support they need to build on their strengths and make progress. That’s still what matters to me in every tutor match we make and every session we plan.”',
      `<strong>${Persons.AnamariaBlanaru.name}</strong><br/>${Persons.AnamariaBlanaru.title}`,
    ],
  },
];

export default data;
