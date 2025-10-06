import BusinessImg from "../../../Images/Business.jpg";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function ContactUs() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 py-20 bg-[#F9EAE6]">

      <div>
        <h2 className="text-4xl font-bold mb-4 text-foreground">Contact Us</h2>
        <p className="text-gray-700 leading-relaxed mb-6">
          We’d love to hear from you! Whether you have a question about our
          services, need support, or just want to say hello, feel free to reach
          out. Our team is always here to help and will get back to you as soon
          as possible.
        </p>

        <Dialog>
          <DialogTrigger className="px-6 py-3 bg-primary text-primary-foreground rounded shadow hover:opacity-90">
            Open Contact Form
          </DialogTrigger>

          <DialogContent className="sm:max-w-[425px] bg-white">
            <DialogHeader>
              <DialogTitle>Contact Us</DialogTitle>
              <DialogDescription>
                Fill in your details and we’ll get back to you shortly.
              </DialogDescription>
            </DialogHeader>

            <form className="flex flex-col gap-4 mt-4">
              <input
                type="text"
                placeholder="Your Name"
                className="border rounded p-2 bg-background text-foreground" />
              <input
                type="email"
                placeholder="Your Email"
                className="border rounded p-2 bg-background text-foreground" />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="border rounded p-2 bg-background text-foreground" />
              <button
                type="submit"
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md shadow hover:opacity-90">
                Send Message
              </button>
            </form>
          </DialogContent>
        </Dialog>
      </div>


      <div className="flex justify-center md:justify-end">
        <img
          src={BusinessImg}
          alt="Contact Us"
          className="w-full max-w-md h-auto object-contain rounded-xl shadow-md"
        />
      </div>
    </section>
  );
}

export default ContactUs;
