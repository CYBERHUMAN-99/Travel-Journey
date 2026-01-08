import Headercomp from "./Travel-Components/Headercomp";
import EntryComp from "./Travel-Components/EntryComp";
import data from "./Travel-Components/Data";
function Props() {
  const entryElement = data.map((entry) => {
    return (
      <EntryComp
        img={entry.img}
        title={entry.title}
        country={entry.country}
        googleMapsLink={entry.googleMapsLink}
        dates={entry.dates}
        paragraph={entry.paragraph}
      />
    );
  });

  return (
    <>
      <Headercomp />
      <main>{entryElement}</main>
    </>
  );
}
export default Props;

{
  /* <EntryComp
img="/Travel-Journal/bbb.jpg"
alt="picture"
className="tiny-image"
country="Japan"
link="https://www.google.com/maps/place/Mount+Fuji/@35.3606421.138.7170637,15z/data=13m1!4b1"
header2="Mount Fuji"
dates="12 Jan 2019-24 Jan 2025"
paragraph="Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters
  (12,380 feet). Mount Fuji is the single most popular tourist site in
  Japanese and foreign toursits"
/> */
}
