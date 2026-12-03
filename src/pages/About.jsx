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

        <Section className="color-primary gap-xl">
          <Row>
            <Col>
              <h2 className="color-primary">Behind Every GoWise Learning Session</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                GoWise Learning is led by Anamaria Blanaru, a qualified teacher (QTS) with a degree
                in Psychology and over 10 years of experience teaching and supporting learners with
                SEND and SEMH needs. Her experience informs how tutors are selected and supported,
                how individual learning plans are developed and how sessions are reviewed.
                Understanding each learner's communication, emotional and sensory needs alongside
                their academic development is central to this work.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <h3 className="color-primary h4">
                Qualifications
                <br />
                and Experience
              </h3>
              <ul>
                <li>Qualified Teacher Status (QTS)</li>
                <li>
                  Level 5 Diploma in Management and Leadership - Chartered Management Institute
                  (CMI), Ofqual regulated
                </li>
                <li>
                  Over 10 years of experience teaching and supporting learners with SEND and SEMH
                  needs
                </li>
                <li>Bachelor's degree in Psychology</li>
              </ul>
            </Col>
            <Col className="span-4">
              <h3 className="color-primary h4">
                Selected Training
                <br />
                and Professional Development
              </h3>
              <ul>
                <li>Designated Safeguarding Lead (DSL)</li>
                <li>Safer Recruitment in Education</li>
                <li>Health &amp; Safety - RIDDOR Training</li>
                <li>
                  Build Resilience and Post-Traumatic Growth in Kids &amp; Community: Mindfulness
                  Practices for Therapists, Educators and Families
                </li>
                <li>
                  Compassion Fatigue Certification Training for Healthcare, Mental Health and Caring
                  Professionals
                </li>
                <li>
                  Trauma-Informed Course for School-Based Professionals: Strategies to Recognize
                  Trauma, Respond &amp; Create Resilience in Students
                </li>
                <li>Understanding and Supporting PDA Learners in Education</li>
                <li>Challenging Behaviour Training</li>
                <li>Makaton Training</li>
                <li>Level 3 Paediatric First Aid</li>
              </ul>
            </Col>
          </Row>
          <Row>
            <Col>
              <p>
                Ongoing professional development helps us reflect on our teaching, adapt our
                approach and improve the support each learner receives.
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
