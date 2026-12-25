// TODO (YOUR WORK): rewrite these descriptions and materials in your own words.
// You may also add one more topic to each subject (the brief asks for at least 3 topics).

export const subjects = [
  {
    id: "mathematics",
    title: "Mathematics",
    description: "Algebra, shapes and statistics for national examination practice.",
    topics: [
      {
        title: "Algebra",
        summary: "Letters stand for unknown numbers.",
        material:
          "To solve x + 6 = 11, subtract 6 from both sides: x = 5. Always do the same operation to both sides of the equation so it stays balanced.",
      },
      {
        title: "Geometry",
        summary: "Angles, rectangles and triangles.",
        material:
          "The area of a rectangle is length × width. The three inside angles of any triangle add up to 180 degrees.",
      },
      {
        title: "Statistics",
        summary: "Mean, median and mode of a data set.",
        material:
          "The mean is the sum of all values divided by how many values there are. For 4, 8, 10, 6, 2 the mean is 30 ÷ 5 = 6.",
      },
    ],
  },
  {
    id: "physics",
    title: "Physics",
    description: "Motion, energy and simple electric circuits.",
    topics: [
      {
        title: "Motion",
        summary: "Speed, distance and time.",
        material:
          "Average speed = distance ÷ time. If a body travels 20 m in 4 s, its average speed is 5 m/s. Speed has no direction, while velocity does.",
      },
      {
        title: "Energy",
        summary: "Kinetic energy and conservation of energy.",
        material:
          "Kinetic energy is ½ × mass × speed². Energy cannot be created or destroyed; it only changes from one form to another.",
      },
      {
        title: "Electricity",
        summary: "Current, voltage and resistance.",
        material:
          "Ohm's law says V = I × R. In a series circuit there is only one path, so removing one bulb breaks the whole circuit.",
      },
    ],
  },
  {
    id: "computer-science",
    title: "Computer Science",
    description: "Programming basics and how the web works.",
    topics: [
      {
        title: "Variables and data types",
        summary: "Storing numbers, text and booleans.",
        material:
          "In JavaScript, use const for a value that will not change and let for a value that will change. Strings are text inside quotes.",
      },
      {
        title: "Control flow",
        summary: "Making decisions with if and loops.",
        material:
          "An if statement runs code only when a condition is true. A loop repeats code while a condition is true.",
      },
      {
        title: "Web basics",
        summary: "HTML, CSS and JavaScript.",
        material:
          "HTML gives a page its structure, CSS styles it, and JavaScript adds behaviour such as reacting to a button click.",
      },
    ],
  },
];
