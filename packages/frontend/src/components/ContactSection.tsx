
import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import DynamicFormPage from "../pages/DynamicFormPage";
import NewsletterSubscription from "./NewsletterSubscription";
const ContactSection = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Ready to join the B2C legal technology revolution? Get in touch with our team.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <DynamicFormPage type="contact" />
          <ContactInfo />
        </div>
      </div>
      <div className="max-w-md mx-auto">
        <NewsletterSubscription />
      </div>
    </section>
  );
};

export default ContactSection;
