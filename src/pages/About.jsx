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

        <Section className="my-5">
          <Row>
            <Col>
              <h2>About GoWise Learning</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                GoWise Learning is an independent, teacher-led specialist tuition service supporting
                children and young people with Special Educational Needs and Disabilities (SEND),
                Social, Emotional and Mental Health (SEMH) needs and barriers to accessing
                education.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                We bring together specialist educational expertise, personalised teaching, ongoing
                educational oversight and collaborative working to provide meaningful learning
                experiences tailored to each individual.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Our approach recognises that every learner has a unique combination of strengths,
                interests, abilities and support needs.
              </p>
            </Col>
          </Row>
        </Section>

        <Section className="mb-5 color-primary">
          <Row>
            <Col>
              <h2 className="color-primary">Our tuition approach</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <h3 className="h4 color-primary">Connect. Support. Empower.</h3>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                We believe that effective teaching begins with understanding the learner.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Every child brings a unique combination of strengths, interests, experiences and
                support needs. Our role is to understand these differences and use them to inform
                how learning is planned, delivered and reviewed.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">Our approach is guided by three core principles:</p>
              <p>
                <strong>Connect</strong> - Build trusting relationships and create emotionally safe
                learning environments.
              </p>
              <p>
                <strong>Support</strong> - Adapt teaching, communication and learning experiences to
                individual needs.
              </p>
              <p>
                <strong>Empower</strong> - Develop knowledge, confidence, independence and
                meaningful participation in education.
              </p>
            </Col>
          </Row>
        </Section>

        <Section className="mb-5">
          <Row>
            <Col>
              <h2>Educational Leadership</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                GoWise Learning was founded by Anamaria Blanaru, a qualified teacher with a
                background in psychology, educational leadership and over ten years of experience
                teaching and supporting children and young people with SEND and SEMH needs.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                As Founder and Educational Lead, Anamaria oversees the educational approach at
                GoWise Learning, including tutor selection, individual learning planning, quality
                oversight and progress monitoring.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Her professional background informs our understanding of how communication,
                emotional wellbeing, sensory processing and individual learning needs can influence
                a child's ability to access education.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <h3 className="h4">Qualifications and professional experience</h3>
              <ul>
                <li>Qualified Teacher Status (QTS)</li>
                <li>Bachelor's Degree in Psychology</li>
                <li>
                  Level 5 Diploma in Management and Leadership - Chartered Management Institute
                  (CMI)
                </li>
                <li>
                  Over ten years of experience teaching and supporting learners with SEND and SEMH
                  needs
                </li>
                <li>Designated Safeguarding Lead (DSL) training</li>
                <li>Safer Recruitment in Education training</li>
                <li>RIDDOR training</li>
                <li>Ongoing professional development in SEND teaching approaches</li>
              </ul>
            </Col>
          </Row>
        </Section>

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

        <Section className="mt-6 color-primary">
          <Row>
            <Col>
              <h2 className="color-primary">Our Commitment to Quality</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Our tutors are carefully selected based on their qualifications, relevant
                experience, professional suitability and ability to respond to individual learning
                needs.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Through individual learning plans, regular feedback, progress monitoring and
                educational oversight, we aim to maintain a consistent and purposeful approach to
                every learner's tuition.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                We recognise the importance of working collaboratively and, where appropriate and
                agreed, liaise with families, schools and relevant professionals to support
                continuity.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                At GoWise Learning, our commitment is to provide specialist tuition that is
                personal, professional and centred on the learner.
              </p>
            </Col>
          </Row>
        </Section>

        <Section className="mt-6">
          <Row>
            <Col>
              <h2>Our Professional Standards</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                At GoWise Learning, we are committed to maintaining high standards of educational
                practice, safeguarding, professional integrity and accountability across all aspects
                of our tuition service.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <ul>
                <li>Qualified teacher-led tuition service</li>
                <li>Enhanced DBS and safer recruitment checks</li>
                <li>Designated Safeguarding Lead</li>
                <li>Safeguarding, child protection and Prevent procedures</li>
                <li>Risk assessment and management procedures</li>
                <li>Accident and incident reporting procedures</li>
                <li>RIDDOR reporting, where applicable</li>
                <li>
                  Professional Indemnity, Public Liability Insurance and Employer’s Liability
                  Insurance
                </li>
                <li>Data protection procedures and ICO registration</li>
                <li>Ongoing educational oversight and quality assurance</li>
                <li>Commitment to continuing professional development (CPD)</li>
                <li>Registration with the UK Register of Learning Providers (UKPRN: 10102324)</li>
              </ul>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                At GoWise Learning, we believe that meaningful SEND and SEMH tuition begins with
                taking the time to truly understand each learner - how they think, communicate,
                experience emotions, respond to sensory information and make sense of the world
                around them.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                By understanding what helps each learner feel safe, connected, understood and ready
                to learn, we can better recognise and respond to their individual barriers to
                learning, creating meaningful opportunities for academic progress and personal
                development.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <p className="large">
                Through personalised teaching, professional integrity and collaborative working, we
                aim to nurture each learner's strengths, celebrate their achievements and support
                them in becoming more confident and independent.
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
