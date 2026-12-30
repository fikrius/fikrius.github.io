import { Journey } from "@/components/Journey";
import books from "./photos/books.webp";
import football from "./photos/football.webp";
import lecture from "./photos/lecture.webp";
import portrait from "./photos/portrait.webp";
import press from "./photos/press.webp";

export default function Page() {
  return (
    <Journey
      photos={{
        books: books.src,
        football: football.src,
        lecture: lecture.src,
        portrait: portrait.src,
        press: press.src,
      }}
    />
  );
}
