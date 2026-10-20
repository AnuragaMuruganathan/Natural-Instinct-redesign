import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import BookGrid, { type Book } from "@/components/pages/resources/BookGrid";
import CTABand from "@/components/sections/CTABand";

export const metadata: Metadata = {
  title: "Books & DVDs",
  description:
    "Educational, inspiring and empowering books and DVDs we recommend to expand your knowledge and inspire a healthy lifestyle.",
};

const C = "/images/2013/11";

const books: Book[] = [
  { title: "The Power of Now", author: "Eckhart Tolle", cover: `${C}/The-Power-of-Now.jpg`, text: "Leave the analytical mind and ego behind, and connect to the essence of your Being.", href: "http://www.eckharttolle.com/books/now/" },
  { title: "You Can Heal Your Life", author: "Louise Hay", cover: `${C}/You-Can-Heal-Your-Life.jpg`, text: "“If we are willing to do the mental work, almost anything can be healed.”" },
  { title: "The 21-Day Consciousness Cleanse", author: "Debbie Ford", cover: `${C}/The-21-Day-Consciousness-Cleanse.jpg`, text: "A three-part process to let go of toxic thoughts and destructive behaviours.", href: "http://www.thefordinstitute.com/The_21_Day_Consciousness_Cleanse_Hard_Cover_Book_p/df-018.htm" },
  { title: "The Monk Who Sold His Ferrari", author: "Robin Sharma", cover: `${C}/The-Monk-Who-Sold-His-Ferrari.gif`, text: "A fable offering a step-by-step approach to living with courage, balance and joy.", href: "http://www.robinsharma.com/store/books/HardcoverandPaperback/the-monk-who-sold-his-ferrari" },
  { title: "The 7 Habits of Highly Effective People", author: "Stephen Covey", cover: `${C}/The-7-Habits-of-Highly-Effective-People.jpg`, text: "Proven principles of fairness, integrity, honesty and human dignity.", href: "https://www.stephencovey.com/7habits/7habits.php" },
  { title: "The Alchemist", author: "Paulo Coelho", cover: `${C}/The-Alchemist-2.jpg`, text: "On listening to our hearts, reading life’s omens and following our dreams.", href: "http://paulocoelhoblog.com/" },
  { title: "Hungry for Change", author: "James Colquhoun & Laurentine ten Bosch", cover: `${C}/Hungry-for-Change.jpg`, text: "Break free from the diet trap: lose weight, prevent disease, optimise health.", href: "http://www.hungryforchange.tv/product/hungry-for-change-book" },
  { title: "Dying to Be Me", author: "Anita Moorjani", cover: `${C}/Dying-to-Be-Me.jpg`, text: "A memoir of cancer, a near-death experience and a remarkable recovery.", href: "http://www.anitamoorjani.com/" },
  { title: "The Gabriel Method", author: "Jon Gabriel", cover: `${C}/The-Gabriel-Method.jpg`, text: "Lose weight by working with your body’s internal logic, not against it.", href: "http://www.thegabrielmethod.com/free-chapter4" },
  { title: "Ishmael", author: "Daniel Quinn", cover: `${C}/Ishmael.jpg`, text: "An adventure of the mind and spirit, told by a gorilla of immense wisdom.", href: "http://www.amazon.com/Ishmael-Adventure-Spirit-Daniel-Quinn/dp/0553375407" },
];

export default function BooksPage() {
  return (
    <>
      <PageHero
        size="short"
        image="/images/2013/07/resources-3-web.jpg"
        title="Books & DVDs"
        text="Educational, inspiring and empowering reads to expand your knowledge and inspire a healthy lifestyle."
        ctas={[{ label: "All resources", href: "/resources" }]}
      />
      <BookGrid
        title="Our reading list"
        intro="We’re always on the hunt for new books, films and documentaries. Share your favourites and we’ll add them to the list."
        books={books}
      />
      <CTABand
        image="/images/2013/12/retreat-4-web.jpg"
        title="Share your favourites"
        text="Loved a book, film or documentary? Tell us about it."
        cta={{ label: "Send a suggestion", href: "/contact-us-enquiries" }}
        secondary={{ label: "Partners & projects", href: "/resources/partners-projects" }}
      />
    </>
  );
}
