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
                For over ten years, I've taught and supported children and young people with SEND
                and SEMH needs in early years settings, schools and colleges, as well as through
                one-to-one tuition. That work has taught me to pay close attention to how each
                learner responds and to keep adapting my teaching so that learning feels meaningful
                to the person in front of me.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Sometimes that means starting with something they love, using visuals to show what
                comes next or giving them more time to respond. A change like that can help a child
                join in, communicate what they need or feel ready to try something unfamiliar.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                My background in teaching, psychology and educational leadership helped me bring
                that approach into GoWise Learning. We listen to families, choose tutors whose
                experience and approach suit each learner and plan sessions around goals that matter
                to the child and their family. As sessions progress, we review what's helping and
                adjust how we teach.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                <strong>
                  Our mission is simple. We help each learner feel understood, take part in learning
                  and make progress that matters in their everyday life.
                </strong>{' '}
                For one child, that might mean finding a way to ask for help. For another, it might
                mean reading a sentence with greater confidence or using a skill they've practised
                in a session at home or at school.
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
