import React, { useEffect } from 'react';
import { useAppState } from 'appState';

import Row from 'layout/Row';
import Col from 'layout/Col';
import Section from 'layout/Section';
import MetaTags from 'metaTags';
import Paths from 'paths';

import HeroSection from 'components/Hero';
import ArticleSection from 'components/Article';
import TestimonialSection from 'components/Testimonial';

import WelcomeData from 'data/About/Welcome';
import ArticlesData from 'data/About/Articles';
import TestimonialsData from 'data/About/Testimonials';

function Page() {
  const { setOutletReady } = useAppState();

  useEffect(() => {
    setOutletReady(true);
  }, [setOutletReady]);

  return (
    <>
      <MetaTags
        section="About Us"
        description="We focus on the whole child. Academic progress is always linked with wellbeing, confidence and social-emotional growth. By combining holistic support with professional expertise, we help children grow in resilience, self-esteem and motivation - skills that carry them far beyond the classroom."
        url={`${Paths.ROOT}/${Paths.ABOUT}`}
        image="/social/GoWise-Learning.jpg"
      />

      <main>
        <HeroSection data={WelcomeData} />

        <ArticleSection data={ArticlesData[0]} />

        <Section>
          <Row>
            <Col>
              <h2>The story behind GoWise Learning</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                As a child, I would look forward to having the house to myself so I could gather my
                toys and teach them. The inside of the wardrobe doors became my blackboard, covered
                in chalk. Looking back, I realise my parents must have been pretending they hadn't
                noticed!
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                That love of teaching has stayed with me to this day. For over ten years, I've
                taught and supported children and young people with SEND and SEMH needs in early
                years settings, schools and colleges, as well as through one-to-one tuition.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                I'll never forget how I felt during a home SEND tuition session with a young,
                non-verbal learner who had complex sensory, emotional and social needs. There was
                something special about being fully present with him, paying attention to what he
                was communicating and finding a way to connect through learning.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                To me, there is a little magic in those moments. I truly believe that teaching
                learners with SEND and SEMH needs takes a love for the work and the ability to be
                fully present. Your whole attention belongs to the learner. You notice their
                responses and constantly adjust your pace, communication and teaching strategies to
                create learning experiences that make sense to them.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Sometimes that means starting with something they love, using visuals to show what
                comes next or giving them more time to respond. You keep learning about the child as
                you teach.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                My background in teaching, psychology and educational leadership helped me bring
                this approach into GoWise Learning. We listen to families, choose tutors whose
                experience and approach suit each learner and plan sessions around goals that matter
                to the learner and their family. As sessions progress, we review what's helping and
                adjust how we teach.
              </p>
            </Col>
          </Row>
        </Section>

        <TestimonialSection data={TestimonialsData[0]} theme={'tertiary'} />
      </main>
    </>
  );
}

export default Page;
