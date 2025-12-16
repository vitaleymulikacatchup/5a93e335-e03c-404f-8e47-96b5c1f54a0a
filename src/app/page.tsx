"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroShowcaseSplitOverlay from '@/components/sections/hero/HeroShowcaseSplitOverlay';
import TagMediaSplitAbout from '@/components/sections/about/TagMediaSplitAbout';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import TestimonialCardThree from '@/components/sections/testimonial/TestimonialCardThree';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterSplit from '@/components/sections/footer/FooterSplit';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="smallSizeLargeTitles"
      background="none"
      cardStyle="elevated"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Dokole"
          button={{
            text: "Reserve Table",
            href: "contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroShowcaseSplitOverlay
          title="Experience Culinary Excellence at Dokole"
          description="Discover an exceptional dining journey where tradition meets innovation. Every plate tells a story of passion, quality ingredients, and masterful technique."
          tags={["Fine Dining", "Farm to Table", "Chef's Selection", "Intimate Setting"]}
          buttons={[
            { text: "Reserve Your Table", href: "contact" },
            { text: "View Menu", href: "features" }
          ]}
          showcaseImageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890096816-9hwn1cbl.jpg"
          showcaseImageAlt="Dokole restaurant elegant dining setting"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890096816-9hwn1cbl.jpg"
          imageAlt="Fine dining experience at Dokole"
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about">
        <TagMediaSplitAbout
          variant="card"
          title="Our Story"
          description="Dokole is more than just a restaurant. It's a celebration of culinary artistry and warm hospitality."
          tag="About Us"
          textboxLayout="default"
          contentTag="OUR PHILOSOPHY"
          contentTitle="Crafted with Passion"
          contentDescription="Founded by award-winning chef Marcus Dokole, our restaurant brings together decades of international culinary expertise with locally-sourced ingredients. We believe that exceptional dining begins with respect for the ingredients, skill in preparation, and genuine care for every guest."
          contentButtons={[
            { text: "Learn More", href: "#" }
          ]}
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890099234-gogyzbtp.jpg"
          imageAlt="Chef preparing signature dishes"
          imagePosition="right"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardEight
          features={[
            {
              id: 1,
              title: "Signature Cuisine",
              description: "Innovative dishes that blend traditional techniques with contemporary flavors, creating unforgettable taste experiences.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890098044-g9pm0ytg.jpg"
            },
            {
              id: 2,
              title: "Intimate Ambiance",
              description: "Carefully designed dining spaces with soft lighting and elegant décor that enhance every moment of your visit.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890100173-6jxdp1lt.jpg"
            },
            {
              id: 3,
              title: "Attentive Service",
              description: "Our expertly trained staff anticipates your needs, ensuring seamless service throughout your dining experience.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890101371-tuzdfx3k.jpg"
            },
            {
              id: 4,
              title: "Premium Ingredients",
              description: "Sourced from trusted local producers and international suppliers, ensuring only the finest quality on your plate.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890102661-1b9ovv12.jpg"
            }
          ]}
          title="What Makes Dokole Special"
          description="Discover the elements that set our dining experience apart"
          tag="Our Offerings"
          textboxLayout="default"
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThree
          testimonials={[
            {
              id: "1",
              name: "Sarah Mitchell",
              handle: "@sarahdines",
              testimonial: "An absolutely unforgettable evening. The food was exquisite, the service impeccable, and the atmosphere was perfect. Dokole is now my favorite restaurant.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890103820-iy1tuepp.jpg",
              imageAlt: "Sarah Mitchell"
            },
            {
              id: "2",
              name: "James Chen",
              handle: "@jamesexplores",
              testimonial: "Incredible culinary artistry. Every dish was a masterpiece. Chef Dokole truly understands how to balance flavors and presentation.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890105125-m1ctopnh.jpg",
              imageAlt: "James Chen"
            },
            {
              id: "3",
              name: "Elena Rodriguez",
              handle: "@foodieelena",
              testimonial: "The best fine dining experience I've had in years. Worth every penny. The attention to detail is remarkable.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890106086-2pp10eev.jpg",
              imageAlt: "Elena Rodriguez"
            },
            {
              id: "4",
              name: "Michael Thompson",
              handle: "@diningcritics",
              testimonial: "A hidden gem. The menu changes seasonally, which keeps everything fresh and exciting. Highly recommended for special occasions.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890107120-pqugfwcc.jpg",
              imageAlt: "Michael Thompson"
            },
            {
              id: "5",
              name: "Alexis Laurent",
              handle: "@luxurydiner",
              testimonial: "Outstanding in every way. The sommelier's wine pairings elevated the entire meal to another level. Pure excellence.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890108227-9bsv8b71.jpg",
              imageAlt: "Alexis Laurent"
            },
            {
              id: "6",
              name: "Patricia Kim",
              handle: "@patkims",
              testimonial: "Celebrated my anniversary here and it was perfect. The staff made us feel special, and the food was divine.",
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890109080-fg80d5n3.jpg",
              imageAlt: "Patricia Kim"
            }
          ]}
          title="Guest Reviews"
          description="Hear from our satisfied diners who have experienced Dokole"
          tag="Testimonials"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          containerStyle="default"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          title="Reserve Your Table"
          description="Secure your dining experience at Dokole. We look forward to welcoming you for an exceptional meal."
          useInvertedBackground="noInvert"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_359Uh0VXrxxSKLlnHl6PZg7ckgh/uploaded-1765890110088-2sui23sm.jpg"
          imageAlt="Fine dining table setting"
          mediaPosition="right"
          inputPlaceholder="Your email address"
          buttonText="Reserve Now"
          termsText="We'll contact you shortly to confirm your reservation and discuss any dietary preferences."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSplit
          logoText="Dokole"
          title="Experience the art of exceptional dining"
          columns={[
            {
              title: "Restaurant",
              items: [
                { label: "Our Story", href: "#about" },
                { label: "Menu", href: "#features" },
                { label: "Reservations", href: "#contact" },
                { label: "Events", href: "#" }
              ]
            },
            {
              title: "Dining",
              items: [
                { label: "Dinner", href: "#" },
                { label: "Wine Selection", href: "#" },
                { label: "Private Events", href: "#" },
                { label: "Catering", href: "#" }
              ]
            },
            {
              title: "Connect",
              items: [
                { label: "Contact Us", href: "#contact" },
                { label: "Feedback", href: "#" },
                { label: "Gallery", href: "#" },
                { label: "Blog", href: "#" }
              ]
            }
          ]}
          contactItems={[
            { icon: Phone, text: "(555) 123-4567" },
            { icon: Mail, text: "reservations@dokole.com" },
            { icon: MapPin, text: "Culinary District, Metropolitan City" }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}