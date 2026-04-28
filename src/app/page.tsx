"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="The Dwelling"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="The Dwelling Coffee Shop"
      description="Crafting community, one cup at a time. Experience flavorful specialty drinks in a space designed for connection, study, and soul."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Visit Us",
          href: "#contact",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cup_74190-1516.jpg",
          imageAlt: "cozy artisan coffee shop interior warm lighting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cup-wooden-table-with-gradient-photo-style_53876-14314.jpg",
          imageAlt: "Coffee cup on the wooden table with gradient photo style",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-sitting-table-holding-fresh-juice-bottle_23-2148784272.jpg",
          imageAlt: "Young woman sitting at table holding fresh juice bottle",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/trendy-coffee-shop-city_53876-30213.jpg",
          imageAlt: "A trendy coffee shop in the city",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/coffee-cup_74190-2673.jpg",
          imageAlt: "Coffee cup",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="A Community Space"
      description="Inspired by values, The Dwelling is more than just a coffee shop—it's a sanctuary for friends, family, and hard-working souls. From our specialty matcha to our signature lattes, every drink is poured with love."
      bulletPoints={[
        {
          title: "Artisan Craft",
          description: "Hand-crafted specialty drinks using high-quality ingredients.",
        },
        {
          title: "Cozy Vibe",
          description: "The perfect aesthetic for working, reading, or connecting with friends.",
        },
        {
          title: "Warm Service",
          description: "Our friendly staff is here to make your day a little brighter.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/person-cafe-enjoying-book_23-2150064692.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      features={[
        {
          title: "Premium Ingredients",
          description: "We source the finest beans and milks for unmatched flavor.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-man-making-coffee_23-2150354566.jpg",
        },
        {
          title: "Designed for Connection",
          description: "Whether solo or social, our shop is built for comfort.",
          imageSrc: "http://img.b2bpic.net/free-photo/old-vase-with-stone-angels_53876-18208.jpg",
        },
        {
          title: "Community First",
          description: "A place where friends become family.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-having-coffee_23-2148395337.jpg",
        },
      ]}
      title="Why You'll Love Us"
      description="We blend premium quality with a welcoming heart, creating an experience you won't find anywhere else."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "prod1",
          name: "Strawberry Matcha",
          price: "$6.50",
          imageSrc: "http://img.b2bpic.net/free-photo/ice-herbal-tea-wooden-surface_1150-44400.jpg",
        },
        {
          id: "prod2",
          name: "Banana Cream Latte",
          price: "$6.25",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-drinks-coffee-with-cream-eats-christmas-macarons-cafe-outside_169016-55264.jpg",
        },
        {
          id: "prod3",
          name: "Vanilla Bean Latte",
          price: "$5.75",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-morning-coffee-bed-with-milk-kettle_23-2148797007.jpg",
        },
        {
          id: "prod4",
          name: "House Blend Beans",
          price: "$18.00",
          imageSrc: "http://img.b2bpic.net/free-photo/geyser-coffee-maker-sackcloth_23-2148180228.jpg",
        },
        {
          id: "prod5",
          name: "Artisan Pastry",
          price: "$4.50",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-different-creamy-cakes-fruity-cakes-with-lemon-cherries-tea-white-desk-cake-bake-biscuit-sweet-sugar-fruit_140725-40152.jpg",
        },
        {
          id: "prod6",
          name: "Cinnamon Oat Latte",
          price: "$6.00",
          imageSrc: "http://img.b2bpic.net/free-photo/glass-coffee-with-chocolate-book-coffee-beans-burlap_114579-57889.jpg",
        },
      ]}
      title="Our Signature Menu"
      description="Discover your new favorite drink. From refreshing matchas to sweet, creamy lattes."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Leonard AK",
          handle: "@LocalGuide",
          testimonial: "This place delivers flavorful drinks. The shop is clean and decorated so nice. Christian inspired vibes!",
          imageSrc: "http://img.b2bpic.net/free-photo/image-smiling-woman-talking-phone-cafe_197531-33569.jpg",
        },
        {
          id: "t2",
          name: "Selvi Fusiana",
          handle: "@LocalGuide",
          testimonial: "I’m a matcha lover and was so surprised the matcha is not too sweet. The atmosphere is quiet and I love the interior.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-waitress-standing-with-cup-coffee_107420-12309.jpg",
        },
        {
          id: "t3",
          name: "Katie Hwang",
          handle: "@LocalGuide",
          testimonial: "Super cute coffee shop! Great place to do work/study, love the Christian aspects. Staff is super friendly.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-woman-with-cup-coffee_23-2147925425.jpg",
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "@LocalGuide",
          testimonial: "Highly recommended for anyone seeking a quality coffee experience in the area!",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-people-outdoors_23-2149535696.jpg",
        },
        {
          id: "t5",
          name: "Sarah Miller",
          handle: "@Regular",
          testimonial: "Truly a sanctuary. Best lattes in town and the friendliest baristas I've met.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-shy-pensive-woman-knitted-sweater-enjoying-coffee-looking-street-indoor-photo-romantic-young-woman-yellow-attire-dreaming-about-something-lunch-cafe_197531-1498.jpg",
        },
      ]}
      title="Voices of The Dwelling"
      description="Hear what our wonderful community has to say about their experience."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "33+",
          title: "Reviews",
          description: "Highly rated by local coffee enthusiasts.",
          icon: Star,
        },
        {
          id: "m2",
          value: "4.5",
          title: "Avg Rating",
          description: "Consistently providing great service.",
          icon: Award,
        },
        {
          id: "m3",
          value: "17+",
          title: "Community Voices",
          description: "Shared experiences from our patrons.",
          icon: Users,
        },
      ]}
      title="A Community of 4.5 Stars"
      description="Join our growing family of satisfied coffee lovers."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Where are you located?",
          content: "We are located at 515 W Arrow Hwy, San Dimas, CA 91773.",
        },
        {
          id: "q2",
          title: "What are your hours?",
          content: "We are open Tuesday through Sunday. Please check our socials for daily updates!",
        },
        {
          id: "q3",
          title: "Do you offer delivery?",
          content: "Yes, we provide dine-in, takeout, and delivery services for your convenience.",
        },
      ]}
      title="Questions?"
      description="Here is everything you need to know about The Dwelling."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Visit Us"
      title="Come Say Hello"
      description="Join us for a cup of coffee or reach out for inquiries. We'd love to see you soon!"
      buttons={[
        {
          text: "(909) 596-2517",
          href: "tel:9095962517",
        },
        {
          text: "Get Directions",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navigate",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          title: "Visit",
          items: [
            {
              label: "515 W Arrow Hwy",
              href: "#",
            },
            {
              label: "San Dimas, CA",
              href: "#",
            },
          ],
        },
      ]}
      logoText="The Dwelling Coffee Shop"
      copyrightText="© 2025 | The Dwelling Coffee Shop"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
