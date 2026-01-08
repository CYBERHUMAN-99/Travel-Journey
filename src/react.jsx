// import { createRoot } from "react-dom/client";

// // create root
// const root = createRoot(document.getElementById("root"))

// // Render some markup to the text
// root.render(<h1> Hello, React!</h1>)
// import { createRoot } from "react-dom/client";

/* <OR></OR> */

// const root = createRoot = document.querySelector("#root")
// root.render(<P>Hello from the world of react</P>)

// FIRST REACT CHALLENGE ---------------------------------
// SET UP A REACT APP FROM SCRATCH
// THIS TIME, TRY RENDERING AN UNORDERED LIST WITH 2-3 ITEMS INSIDE
// createRoot(document.querySelector("#root"))
// root.render(<ul>
//     <li>Html</li>
//     <li>Css</li>
//     <li>React</li>
//     </ul>)

//  REACT USING CREATE ELEMENT-------------------------------
// import { createElement } from "react";
// import { createRoot } from "react-dom/client";

//  const root = createRoot(document.getElementById("root"))
//  const reactElement = createElement("h1", null, "Hello from createElement")
//  console.log(reactElement);

//  root.render (
//     reactElement
// )

//JSX --------------------------------------------------------------------------
// import {createRoot} from "react-dom/client";

// const root = createRoot(document.getElementById("root"))
// const reactElement = <h1>Hello from JSX!</h1>
// console.log(reactElement);

// root.render(
//   reactElement
// )

/**---------------------------------------------
 * challenge
 * create your very first custom component
 * call it "MainContent" an have it returns a simple
 * hi elemnt that says "React is great"
 *
 * afterward, render it on the line below MyAwesomeNavbar
 */

// function MainContent(params) {
//   return(<h1>React is great!</h1>)
// }

// root.render(
//   <div>
//     <MainContent />
//   </div>
// )

/**              IMPERATIVE CODING-----------------------------------------------
 * Challenge- append and create h1 to div root without using innerHtml
 * create a new h1 element (createElement)
 * give it some textContent
 * give it a  class name of "header"
 * append it as a child ( usimg 'appendchild) of thr <div id="root"></div>(div#root)
 * 
//  */
// const h1 = document.createElement("h1")
// h1.textContent = "This is imperative coding"
// h1.className = "header"
// document.getElementById("root").appendChild(h1)

// Creating from scratch
// import { createRoot } from "react-dom/client";
// const root = createRoot (document.getElementById("root"))
// root.render(
// <main>
//   <img src="/src/assets/react.svg" alt="" />
//   <h1>This is another element</h1>
// </main>
// )

// root.render(
//   TemporaryName()
// )
// function TemporaryName() {
//   return (
//   <main>
//     <img src= "/src/assets/react.svg" alt= "React.svg" width="40px" />
//     <h1>Fun facts about React!</h1>
//       <ul>
//       <li>Was first released in 2013</li>
//       <li>Was originally created by Jordan Walker</li>
//       <li>Has well over 200k stars on Github</li>
//       <li>Is maintained by Meta</li>
//       <li>Powers thousands of enterprises apps, including mobile apps</li>
//     </ul>
//   </main>

// )

//  }

// COMBINING MULTIPLE COMPONENTS TO MAKE A WEBPAGE
// create three components: Header, MainContent, Footer
// create a fourth component called Page that combines the three components above
// render the Page component to the DOM
// import {  createRoot} from "react-dom/client";
// import ReactApp from "./ReactApp";
// import Header from "./Header";
// import MainContent from "./MainContent";
// import FunFacts from "./FunFacts";
// import Footer from "./Footer";
// // import "./style.css"
//  const root = createRoot(document.getElementById("root"))

// /// App component that combines the Header, MainContent, and Footer components
// function Page() {
//   return(
//     <>
//       <Header />
//       <MainContent />
//       <FunFacts />
//       <Footer />
//   </>
//   )
// }
// root.render(
//   <ReactApp/>
// )

console.log(<h1>Hello world</h1>);

import { createRoot } from "react-dom/client";
import ReactApp from "./ReactApp";
const root = createRoot(document.getElementById("root"));
root.render(<ReactApp />);
