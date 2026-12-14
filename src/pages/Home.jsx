import React, { useEffect } from 'react';
import { useAppState } from 'appState';
import MetaTags from 'metaTags';
import Paths from 'paths';
import ContactData from 'data/Contact';

import { Section, Row, Col } from 'layout';
// import { JoinClasses } from "utils";
import Button from 'atoms/Button';
// import Icon from "icons";

import HeroSection from 'components/Hero';
import HeroQuoteSection from 'components/HeroQuote';
import ArticleSection from 'components/Article';
import TestimonialSection from 'components/Testimonial';
import Card from 'components/Card';
import Step from 'components/Step';
import BulletsRow from 'components/BulletsRow';

import WelcomeData from 'data/Home/Welcome';
import ArticlesData from 'data/Home/Articles';
import HowItWorksData from 'data/Home/HowItWorks';
import CardsData from 'data/Home/Cards';
import StepsData from 'data/Home/Steps';
import TestimonialsData from 'data/Home/Testimonials';
import BulletsData from 'data/Home/Bullets';

function Page() {
  const { setOutletReady } = useAppState();

  useEffect(() => {
    setOutletReady(true);
  }, [setOutletReady]);

  return (
    <>
      <MetaTags
        section="GoWise Learning"
        description="Specialist SEND Tutoring That Puts Every Child First"
        url={Paths.ROOT}
        image="/social/GoWise-Learning.jpg"
      />

      <main>
        <HeroSection data={WelcomeData} />

        <HeroQuoteSection data={WelcomeData.person} />

        <Section className="gap-xl">
          <Row className="tight-mobile text-centered">
            <h2>A Professional Service. A Personal Approach.</h2>
          </Row>
          <Row className="tight-mobile text-centered">
            <p className="h4 color-primary-highlight">
              Qualified Teacher-Led Service • Enhanced DBS & Safer Recruitment
            </p>
          </Row>
          <Row className="tight-mobile text-centered">
            <p className="h4 color-primary-highlight">
              Safeguarding & Risk Assessment • Ongoing Educational Oversight
            </p>
          </Row>
          <Row className="tight-mobile text-centered">
            <p className="h4 color-primary-highlight">
              Professional Indemnity, Public and Products Liability and Employer's Liability
              Insurance
            </p>
          </Row>
        </Section>

        <Section className="gap-xl">
          <Row>
            {CardsData.map((item) => (
              <Col key={item.title}>
                <Card data={item} />
              </Col>
            ))}
          </Row>
        </Section>

        <Section className="gap-xl">
          <Row className="tight-mobile text-centered">
            <h2>The GoWise Learning Approach</h2>
          </Row>
          <Row className="tight-mobile text-centered">
            <h3 className="h4 color-primary-highlight">
              Our approach combines educational expertise with a strong focus on emotional
              wellbeing.
            </h3>
          </Row>
          <Row className="tight-mobile text-centered">
            <h4>We follow three key principles that guide every session:</h4>
          </Row>
          <Row>
            {StepsData.map((item) => (
              <Col key={item.number}>
                <Step data={item} />
              </Col>
            ))}
          </Row>
        </Section>

        <Section className="gap-xl">
          <Row className="tight-mobile text-centered">
            <h2>Specialist GoWise Tutors, Chosen with Care</h2>
          </Row>
        </Section>

        <ArticleSection data={ArticlesData[0]} />

        <Section className="gap-xl">
          <Row className="tight-mobile mobile-centered">
            <h2 className="h2 color-primary">Who We Support</h2>
          </Row>
          <Row>
            <Col>
              <h3 className="h4 color-primary-highlight">
                Learners who need additional academic support
              </h3>

              <p className="large">
                Individualised teaching for children who benefit from a different pace, structure or
                approach to learning.
              </p>
            </Col>
            <Col>
              <h3 className="h4 color-primary-highlight">
                Learners experiencing difficulties attending school
              </h3>

              <p className="large">
                Support for children experiencing anxiety, emotionally based school avoidance,
                reduced timetables or difficulties engaging with their education.
              </p>
            </Col>
            <Col>
              <h3 className="h4 color-primary-highlight">
                Learners with additional and complex SEND & SEMH needs
              </h3>

              <p className="large">
                Adapted educational activities supporting communication, engagement, academic
                development and independence.
              </p>
            </Col>
            <Col>
              <h3 className="h4 color-primary-highlight">
                Learners requiring individually commissioned tuition
              </h3>

              <p className="large">
                Specialist one-to-one educational support available to families, schools and local
                authorities, with the flexibility to form part of agreed EOTAS or Section 19
                arrangements, subject to individual commissioning requirements.
              </p>
            </Col>
          </Row>
        </Section>

        <Section className="gap-xl">
          <Row className="tight-mobile mobile-centered">
            <h2 className="h3">
              How We Support Children and Young People with SEND and SEMH Needs
            </h2>
          </Row>
        </Section>

        <ArticleSection data={ArticlesData[1]} />

        <Section>
          <Row>
            <Col>
              <h3>Our holistic, child-centred approach</h3>
              <p className="large">
                In our specialist 1:1 tuition sessions, we consider how your child communicates,
                processes information and responds to their surroundings. This helps us choose SEND
                teaching strategies that make learning more accessible.
              </p>
              <p className="large">
                We draw on PACE to build trust with your child and use structured teaching
                strategies informed by TEACCH to make activities and routines clearer.
              </p>
              <p className="large">
                Depending on your child's needs, we might use a visual timetable to show what's
                coming next, pair spoken instructions with Makaton signs or use Social Stories to
                help them understand an unfamiliar situation. We can also break tasks into smaller
                steps or give your child more time to respond. Activities from The Zones of
                Regulation can help your child notice how they're feeling and explore what helps
                them feel ready to learn.
              </p>
              <p className="large">
                We work with you to understand what helps your child feel settled and ready to
                learn. This guides how we adapt sessions so your child can build confidence, develop
                independence and make progress towards their learning goals.
              </p>
            </Col>
          </Row>
        </Section>

        <Section>
          <Row className="mt-3 tight tight-mobile">
            <Col>
              <h2 className="color-primary mobile-centered">More Than One-to-One Tuition</h2>
            </Col>
          </Row>
          <Row>
            <Col>
              <h4 className="color-primary-highlight mobile-centered">
                A personalised, professionally managed tuition service.
              </h4>
            </Col>
          </Row>
          <BulletsRow data={{ bullets: BulletsData[0], theme: 'primary', max: 3 }} />
          <BulletsRow data={{ bullets: BulletsData[1], theme: 'primary' }} />
          <Row>
            <Col>
              <h4 className="color-primary-highlight mobile-centered">
                One dedicated tutor. An ongoing commitment to quality.
              </h4>
            </Col>
          </Row>
        </Section>

        <TestimonialSection className="mt-12" data={TestimonialsData[0]} theme={'tertiary'} />

        <Section className="gap-xl">
          <Row>
            <h2>Parent Testimonials</h2>
          </Row>
        </Section>

        <ArticleSection data={ArticlesData[2]} />

        <TestimonialSection className="mt-5" data={TestimonialsData[2]} theme={'secondary'} />

        <TestimonialSection className="mt-2" data={TestimonialsData[3]} theme={'secondary'} />

        <ArticleSection className="mt-6" data={ArticlesData[3]} />
        <TestimonialSection className="mt-0" data={TestimonialsData[4]} theme={'primary'} />

        <ArticleSection className="mt-6" data={ArticlesData[4]} />
        <TestimonialSection className="mt-0" data={TestimonialsData[5]} theme={'tertiary'} />

        <ArticleSection className="mt-6" data={ArticlesData[5]} />
        <TestimonialSection className="mt-0" data={TestimonialsData[6]} theme={'primary'} />

        <ArticleSection className="mt-6" data={ArticlesData[6]} />
        <TestimonialSection className="mt-0" data={TestimonialsData[7]} theme={'tertiary'} />

        <Section className="gap-xl">
          <Row className="tight-mobile text-centered">
            <h2>Tuition Fees & Packages</h2>
          </Row>
          <Row className="tight-mobile text-centered" nogap>
            <Col />
            <Col className="span-3">
              <h3 className="h4">
                Specialist tuition tailored to your child's individual learning needs, strengths and
                educational goals.
              </h3>
            </Col>
            <Col />
          </Row>
          <Row>
            <Col>
              <h3 className="mt-1 color-primary">Specialist one-to-one tuition</h3>
              <p className="h3">£95-£130 per hour</p>
              <p className="large">
                Tuition fees reflect the specialist expertise and qualifications required, the
                nature and scope of educational support, the tuition location and the level of
                ongoing planning, oversight and collaboration involved.
              </p>
              <h4 className="mt-1">What's Included in Your Tuition Fee</h4>
              <ul>
                <li>Careful tutor selection and matching</li>
                <li>An Individual Learning Plan (ILP)</li>
                <li>Personalised session planning and delivery</li>
                <li>Ongoing educational oversight</li>
                <li>Regular session feedback</li>
                <li>Monthly written progress reports</li>
                <li>Review and adaptation of individual learning goals</li>
                <li>Ongoing communication with families</li>
                <li>
                  Multi-agency collaboration, where appropriate and agreed, to support consistency
                  in learning
                </li>
              </ul>
              <p className="large">
                A one-off £35 matching and setup fee applies to new private tuition arrangements.
              </p>
            </Col>
          </Row>
          <Row>
            <Col>
              <h3 className="mt-1 color-primary">Extended & Funded Tuition</h3>
              <p className="large">
                Individual quotations are available for learners requiring multiple weekly sessions,
                school or local authority-funded tuition, and support forming part of an agreed
                EOTAS package. All fees are confirmed in writing before you commit to tuition.
              </p>
            </Col>
          </Row>
        </Section>

        <Section className="gap-xl">
          <Row className="tight-mobile text-centered">
            <h2>How It Works</h2>
          </Row>
          <Row className="tight-mobile text-centered" nogap>
            <Col />
            <Col className="span-8">
              <h3 className="h4">
                At GoWise Learning, we believe that the right support begins with understanding your
                child's needs. Our process is simple, personal and designed to make every family
                feel confident from the very first step.
              </h3>
            </Col>
            <Col />
          </Row>
          <Row className="tight-mobile text-centered" nogap>
            <Col />
            <Col className="span-3">
              <h4 className="color-primary-highlight">
                Help your child find their happy place in learning - where growth, confidence and
                curiosity come together.
              </h4>
            </Col>
            <Col />
          </Row>
        </Section>

        <ArticleSection data={HowItWorksData[0]} />

        <ArticleSection data={HowItWorksData[1]} />

        <ArticleSection data={HowItWorksData[2]} />

        <ArticleSection data={HowItWorksData[3]} />

        <TestimonialSection data={TestimonialsData[8]} theme={'tertiary'} />

        <Row nogap>
          <Col>
            <Button
              link={ContactData.Calendy.link}
              theme="primary"
              text={ContactData.Calendy.button.long}
              className="mt-3 px-1 mb-1"
              openInNewTab
            />
            <h2 className="large text-centered h4">
              or call <a href={ContactData.Phone.link}>{ContactData.Phone.short}</a>
            </h2>
          </Col>
        </Row>

        <Section>
          <Row nogap>
            <Col>
              <h3 className="large text-centered h5">{ContactData.Calendy.subtext}</h3>
            </Col>
          </Row>
        </Section>
      </main>
    </>
  );
}

export default Page;
