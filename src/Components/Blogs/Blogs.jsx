import React from "react";

const Blogs = () => {
  return (
    <div className="max-w-6xl mx-auto pb-12">
      <div className="bg-white p-8  rounded-2xl mt-5">
        <h1>1.What is useState and how does it work in React?</h1>
        <p className="mt-2">
          useState is a React Hook that lets you add state to functional
          components. State is preserved between re-renders.
        </p>
      </div>
      <div className="bg-white p-8  rounded-2xl  mt-5 ">
        <h1>2.What is the purpose of useEffect in React?</h1>
        <p className="mt-2">
          The useEffect hook in React lets you perform side effects in
          functional components, such as: Fetching data (API calls), Updating
          the DOM (manually changing titles, events), Subscriptions (timers,
          WebSocket connections)
        </p>
      </div>
      <div className="bg-white p-8  rounded-2xl  mt-5">
        <h1>3.What is a custom hook in React and when should you use one?</h1>
        <p className="mt-2">
          A custom hook is a reusable JavaScript function that contains stateful
          logic, allowing you to extract and share behavior between React
          components. It always starts with use (e.g., useFetch,
          useLocalStorage).
        </p>
      </div>
      <div className="bg-white p-8  rounded-2xl mt-5">
        <h1>
          4.Difference between controlled and uncontrolled components? Which one
          is better?
        </h1>
        <p className="mt-2">
          Controlled = More React-way, state-driven, recommended for most cases.
          Uncontrolled = Closer to vanilla JS, better for performance or
          DOM-heavy tasks. Best Practice: Prefer controlled for most forms, but
          switch to uncontrolled when needed for optimization or simplicity.{" "}
        </p>
      </div>
      <div className="bg-white p-8  rounded-2xl  mt-5">
        <h1>5.Tell us something about useFormStatus() (explore and explain)</h1>
        <p className="mt-2">
          useFormStatus() is a React Hook introduced in React 19 (or available
          via React Canary/Experimental builds) that provides real-time status
          updates about an active form submission. It’s designed to simplify
          handling loading states, errors, and success feedback in forms.
        </p>
      </div>
    </div>
  );
};

export default Blogs;
