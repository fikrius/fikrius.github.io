import { Journey } from "@/components/Journey";
import badge from "./photos/badge.webp";
import books from "./photos/books.webp";
import football from "./photos/football.webp";
import lecture from "./photos/lecture.webp";
import portrait from "./photos/portrait.webp";
import press from "./photos/press.webp";
import team from "./photos/team.webp";

export default function Page() {
  return (
    <Journey
      cv={`${process.env.BASE_PATH || ""}/Fikri-Ahmadi-CV.pdf`}
      photos={{
        badge: badge.src,
        books: books.src,
        football: football.src,
        lecture: lecture.src,
        portrait: portrait.src,
        press: press.src,
        team: team.src,
      }}
    />
  );
}
